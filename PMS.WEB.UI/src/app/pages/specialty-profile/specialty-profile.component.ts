import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfileService } from '../../shared/services/profile.service';

@Component({
  selector: 'app-specialty-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './specialty-profile.component.html',
  styleUrls: ['./specialty-profile.component.scss']
})
export class SpecialtyProfileComponent implements OnInit {
  editMode = false;
  showToast = false;
  toastMessage = '';

  showInterestInput = false;
  newInterestInput = '';

  constructor(private profileService: ProfileService) {}

  ngOnInit(): void {
    this.profileService.profile$.subscribe(p => {
      if (!p) return;
      if (p.specialty) {
        this.profile.specialty = p.specialty;
        this.updateSpecialtyIcon(p.specialty);
      }
      if (p.license_number) {
        this.profile.prcLicense = p.license_number;
      }
    });

    if (!this.profileService.snapshot) {
      this.profileService.load().subscribe();
    }
  }

  private updateSpecialtyIcon(specialty: string): void {
    const icons: Record<string, string> = {
      'Cardiology': '❤️', 'Neurology': '🧠', 'Pediatrics': '👶',
      'Surgery': '🔪', 'OB-GYN': '🤱', 'Ophthalmology': '👁️',
      'Dermatology': '🧴', 'Orthopedics': '🦴', 'Psychiatry': '🧘',
      'Radiology': '🩻', 'Anesthesiology': '💉', 'Family Medicine': '🏠',
      'Emergency Medicine': '🚑', 'Internal Medicine': '🫀',
      'Infectious Disease': '🦠', 'Endocrinology': '🔬',
      'Nephrology': '🫘', 'Pulmonology': '🫁', 'Rheumatology': '💊',
      'Oncology': '🎗️', 'Urology': '🩺', 'ENT': '👂', 'Pathology': '🔭',
    };
    this.profile.specialtyIcon = icons[specialty] ?? '🏥';
  }

  specialties = [
    'Internal Medicine', 'Cardiology', 'Pediatrics', 'Surgery', 'OB-GYN',
    'Ophthalmology', 'Dermatology', 'Neurology', 'Orthopedics', 'Psychiatry',
    'Radiology', 'Anesthesiology', 'Family Medicine', 'Emergency Medicine',
    'Infectious Disease', 'Endocrinology', 'Nephrology', 'Pulmonology',
    'Rheumatology', 'Oncology', 'Urology', 'ENT', 'Pathology'
  ];

  profile = {
    specialty: 'Internal Medicine',
    subSpecialty: 'Endocrinology',
    specialtyIcon: '🫀',
    prcLicense: '0-12345',
    boardCertYear: '2016',
    boardExam: 'Nov 2016',
    licenseExpiry: 'Dec 31, 2025',
    licenseExpiryRaw: '2025-12-31',
    trainingInstitution: 'University of Santo Tomas Hospital',
    isVerified: true,
    cpdEarned: 45,
    licenseRenewalFeePaid: false,
    goodStanding: true,
    yearsInPractice: 8,
    medicalSchool: 'University of the Philippines College of Medicine',
    residency: 'UST Hospital - Internal Medicine',
    hospitalAffiliations: ['St. Luke\'s Medical Center', 'The Medical City', 'UST Hospital'],
    languages: ['English', 'Filipino', 'Cebuano'],
    consultationModes: ['In-Person', 'Telehealth'],
    memberships: [
      { name: 'Philippine College of Physicians', role: 'Fellow', icon: '🎖️', active: true },
      { name: 'Philippine Society of Endocrinology', role: 'Member', icon: '🔬', active: true },
      { name: 'American Association of Clinical Endocrinologists', role: 'Member', icon: '🌎', active: false }
    ],
    fellowships: [
      { name: 'Fellow, Philippine College of Physicians', organization: 'PCP', year: '2018', icon: '🎖️', isActive: true },
      { name: 'Fellow, Philippine Society of Endocrinology', organization: 'PSEM', year: '2020', icon: '🔬', isActive: true },
      { name: 'ACLS Certification', organization: 'Philippine Heart Association', year: '2024', icon: '❤️', isActive: true }
    ],
    clinicalInterests: [
      'Diabetes Management', 'Thyroid Disorders', 'Metabolic Syndrome',
      'Hypertension', 'Lipid Disorders', 'Osteoporosis'
    ]
  };

  specialtyDistribution = [
    { name: 'Internal Medicine', icon: '🫀', count: 65, percentage: 65, isYours: true },
    { name: 'Cardiology', icon: '❤️', count: 38, percentage: 38, isYours: false },
    { name: 'Surgery', icon: '🔪', count: 52, percentage: 52, isYours: false },
    { name: 'Pediatrics', icon: '👶', count: 47, percentage: 47, isYours: false },
    { name: 'OB-GYN', icon: '🤱', count: 34, percentage: 34, isYours: false },
    { name: 'Ophthalmology', icon: '👁️', count: 22, percentage: 22, isYours: false },
    { name: 'Dermatology', icon: '🧴', count: 18, percentage: 18, isYours: false }
  ];

  cpdRequired = 50;

  get licenseDaysLeft(): number {
    const expiry = new Date(this.profile.licenseExpiryRaw);
    return Math.ceil((expiry.getTime() - Date.now()) / (1000 * 3600 * 24));
  }

  get remainingCpdForRenewal(): number {
    return Math.max(0, this.cpdRequired - this.profile.cpdEarned);
  }

  get cpdProgressPercent(): number {
    return Math.min(100, (this.profile.cpdEarned / this.cpdRequired) * 100);
  }

  get isEligibleForRenewal(): boolean {
    return this.remainingCpdForRenewal === 0 && this.profile.licenseRenewalFeePaid && this.profile.goodStanding;
  }

  toggleEditMode(): void {
    if (this.editMode) {
      if (this.profile.licenseExpiryRaw) {
        const date = new Date(this.profile.licenseExpiryRaw);
        this.profile.licenseExpiry = date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
      }
      this.profileService.update({
        specialty: this.profile.specialty,
        license_number: this.profile.prcLicense,
      }).subscribe({
        next: () => this.showToastMessage('Specialty profile updated successfully'),
        error: () => this.showToastMessage('Failed to save — please try again'),
      });
    }
    this.editMode = !this.editMode;
  }

  requestRenewal(): void {
    if (this.isEligibleForRenewal) {
      this.showToastMessage('Redirecting to renewal payment gateway...');
    } else {
      this.showToastMessage('Complete all requirements first (CPD, fee, good standing).');
    }
  }

  toggleFeePaid(): void {
    this.profile.licenseRenewalFeePaid = !this.profile.licenseRenewalFeePaid;
  }

  editExperience(): void {
    this.showToastMessage('Full experience editor coming soon.');
  }

  addFellowship(): void {
    this.profile.fellowships.push({
      name: 'New Fellowship', organization: '', year: new Date().getFullYear().toString(), icon: '🏆', isActive: true
    });
  }

  removeFellowship(index: number): void {
    this.profile.fellowships.splice(index, 1);
  }

  addMembership(): void {
    this.profile.memberships.push({ name: 'New Organization', role: 'Member', icon: '🏛️', active: true });
  }

  removeMembership(index: number): void {
    this.profile.memberships.splice(index, 1);
  }

  confirmAddInterest(): void {
    const trimmed = this.newInterestInput.trim();
    if (trimmed) {
      this.profile.clinicalInterests.push(trimmed);
    }
    this.newInterestInput = '';
    this.showInterestInput = false;
  }

  cancelAddInterest(): void {
    this.newInterestInput = '';
    this.showInterestInput = false;
  }

  removeInterest(index: number): void {
    this.profile.clinicalInterests.splice(index, 1);
  }

  syncLinkedIn(): void {
    this.showToastMessage('Specialty synced to LinkedIn successfully!');
  }

  private showToastMessage(msg: string): void {
    this.toastMessage = msg;
    this.showToast = true;
    setTimeout(() => { this.showToast = false; }, 3000);
  }
}
