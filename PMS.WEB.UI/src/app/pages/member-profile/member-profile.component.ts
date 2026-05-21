import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import * as QRCode from 'qrcode';
import { forkJoin } from 'rxjs';
import { ProfileService } from '../../shared/services/profile.service';
import { ApiService } from '../../shared/services/api.service';
import {
  CpdService,
  CpdRecord,
  CpdParticipation,
} from '../../shared/services/cpd.service';
import { DuesService, DuesStatus } from '../../shared/services/dues.service';
import { ToastService } from '../../shared/services/toast.service';
import { UserProfile } from '../../shared/models/user-profile.model';

interface CpdActivity {
  name: string;
  org: string;
  date: string;
  units: number;
  type: string;
}

interface Document {
  name: string;
  date: string;
  size: string;
  status: 'verified' | 'pending';
}

interface PaymentHistory {
  date: string;
  desc: string;
  amount: number;
  ref: string;
  status: 'paid' | 'pending';
}

interface Certificate {
  id: string;
  title: string;
  type:
    | 'membership'
    | 'cpd'
    | 'attendance'
    | 'service'
    | 'license'
    | 'goodstanding';
  issueDate: Date;
  expiryDate?: Date;
  status: 'active' | 'expired' | 'revoked';
  verificationUrl: string;
  units?: number;
  issuer?: string;
}

interface Member {
  initials: string;
  name: string;
  email: string;
  specialty: string;
  subSpecialty: string;
  memberId: string;
  since: Date;
  licExpiry: Date;
  prcLicense: string;
  address: string;
  phoneNumber: string;
  bloodType: string;
  emergencyContact: string;
  isActive: boolean;
  isCpdCompliant: boolean;
  linkedinConnected: boolean;
  track: string;
  tier: 'Gold' | 'Silver' | 'Regular';
  cpdUnits: number;
  cpdRequired: number;
  eventsAttended: number;
  certsEarned: number;
  cpdActivities: CpdActivity[];
  paymentStatus: 'paid' | 'unpaid' | 'partial';
  paymentStatusLabel: string;
  paymentNote: string;
  paymentHistory: PaymentHistory[];
  documents: Document[];
  certificates: Certificate[];
}

function buildMemberFromProfile(
  p: UserProfile,
  record?: CpdRecord,
  participation?: CpdParticipation[],
  cpdRequired = 45,
): Member {
  const fullName = [p.first_name, p.middle_name, p.last_name]
    .filter(Boolean)
    .join(' ');
  const initials =
    ((p.first_name?.[0] ?? '') + (p.last_name?.[0] ?? '')).toUpperCase() ||
    '??';
  const memberId = p.license_number
    ? `PRC-${p.license_number}`
    : `PMS-${p.user_id}`;
  return {
    initials,
    name: fullName,
    email: p.email,
    specialty: p.specialty || 'General Practice',
    subSpecialty: '',
    memberId,
    since: new Date(p.created_at),
    licExpiry: new Date(new Date().getFullYear() + 2, 11, 31),
    prcLicense: p.license_number || 'N/A',
    address: p.address || 'N/A',
    phoneNumber: p.phone_number || 'N/A',
    bloodType: 'N/A',
    emergencyContact: 'N/A',
    isActive: p.status === 'active',
    isCpdCompliant: record?.compliance_status === 'compliant',
    linkedinConnected: false,
    track: 'Regular Track',
    tier: 'Regular',
    cpdUnits: record?.total_units ?? 0,
    cpdRequired,
    eventsAttended: participation?.length ?? 0,
    certsEarned: 0,
    cpdActivities: (participation ?? []).map((a) => ({
      name: a.title,
      org: a.location || '—',
      date: a.date_attended,
      units: a.cpd_units,
      type: 'Activity',
    })),
    paymentStatus: 'unpaid',
    paymentStatusLabel: `${fullName} — ${p.status === 'active' ? 'ACTIVE' : 'INACTIVE'}`,
    paymentNote: 'Annual dues status pending',
    paymentHistory: [],
    documents: [],
    certificates: [],
  };
}

interface SpecialtyMembership {
  name: string;
  role: string;
  icon: string;
  active: boolean;
}
interface SpecialtyFellowship {
  name: string;
  organization: string;
  year: string;
  icon: string;
  isActive: boolean;
}

@Component({
  selector: 'app-member-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './member-profile.component.html',
  styleUrls: ['./member-profile.component.scss'],
})
export class MemberProfileComponent implements OnInit {
  tabIndex = 0;
  get activeTab(): string { return this.tabs[this.tabIndex]; }
  currentIndex = 0;
  showBack = false;
  tabs = [
    'Overview',
    'CPD / Training',
    'Specialty',
  ];

  profilePictureUrl: string | null = null;
  showPhotoLightbox = false;

  certSearch = '';
  certTypeFilter = 'all';
  selectedCert: Certificate | null = null;

  qrCodeDataUrl = '';
  certQrDataUrls: Map<string, string> = new Map();

  isLoading = true;
  members: Member[] = [];

  // ── Dues state ──
  duesData: DuesStatus | null = null;
  isDuesLoading = true;

  // ── QR state ──
  isGeneratingQr = false;
  qrAlreadySaved = false;

  // ── Event Registrations (for QR display) ──
  myEventRegistrations: any[] = [];
  activeEventQr: any | null = null;   // expanded registration QR
  isLoadingRegs = false;

  // ── Specialty tab state ──
  specialtyEditMode = false;
  showInterestInput = false;
  newInterestInput = '';
  showSpecialtyToast = false;
  specialtyToastMsg = '';

  specialties = [
    'Internal Medicine',
    'Cardiology',
    'Pediatrics',
    'Surgery',
    'OB-GYN',
    'Ophthalmology',
    'Dermatology',
    'Neurology',
    'Orthopedics',
    'Psychiatry',
    'Radiology',
    'Anesthesiology',
    'Family Medicine',
    'Emergency Medicine',
    'Infectious Disease',
    'Endocrinology',
    'Nephrology',
    'Pulmonology',
    'Rheumatology',
    'Oncology',
    'Urology',
    'ENT',
    'Pathology',
  ];

  specialtyIcons: Record<string, string> = {
    Cardiology: '❤️',
    Neurology: '🧠',
    Pediatrics: '👶',
    Surgery: '🔪',
    'OB-GYN': '🤱',
    Ophthalmology: '👁️',
    Dermatology: '🧴',
    Orthopedics: '🦴',
    Psychiatry: '🧘',
    Radiology: '🩻',
    Anesthesiology: '💉',
    'Family Medicine': '🏠',
    'Emergency Medicine': '🚑',
    'Internal Medicine': '🫀',
    'Infectious Disease': '🦠',
    Endocrinology: '🔬',
    Nephrology: '🫘',
    Pulmonology: '🫁',
    Rheumatology: '💊',
    Oncology: '🎗️',
    Urology: '🩺',
    ENT: '👂',
    Pathology: '🔭',
  };

  specialtyProfile = {
    specialty: '',
    subSpecialty: '',
    specialtyIcon: '🏥',
    prcLicense: '',
    boardCertYear: '',
    boardExam: '',
    licenseExpiry: 'Dec 31, 2027',
    licenseExpiryRaw: '2027-12-31',
    trainingInstitution: '',
    isVerified: true,
    yearsInPractice: 0,
    medicalSchool: '',
    residency: '',
    hospitalAffiliations: [] as string[],
    languages: ['English', 'Filipino'],
    consultationModes: ['In-Person', 'Telehealth'],
    memberships: [] as SpecialtyMembership[],
    fellowships: [] as SpecialtyFellowship[],
    clinicalInterests: [] as string[],
    licenseRenewalFeePaid: false,
    goodStanding: true,
  };

  cpdRequired = 45; // will be updated from DB on load

  specialtyDistribution = [
    {
      name: 'Internal Medicine',
      icon: '🫀',
      count: 65,
      percentage: 65,
      isYours: false,
    },
    {
      name: 'Cardiology',
      icon: '❤️',
      count: 38,
      percentage: 38,
      isYours: false,
    },
    { name: 'Surgery', icon: '🔪', count: 52, percentage: 52, isYours: false },
    {
      name: 'Pediatrics',
      icon: '👶',
      count: 47,
      percentage: 47,
      isYours: false,
    },
    { name: 'OB-GYN', icon: '🤱', count: 34, percentage: 34, isYours: false },
    {
      name: 'Ophthalmology',
      icon: '👁️',
      count: 22,
      percentage: 22,
      isYours: false,
    },
    {
      name: 'Dermatology',
      icon: '🧴',
      count: 18,
      percentage: 18,
      isYours: false,
    },
  ];

  get current(): Member {
    return this.members[this.currentIndex % this.members.length];
  }

  get licenseDaysLeft(): number {
    if (!this.current) return 0;
    return Math.ceil(
      (this.current.licExpiry.getTime() - new Date().getTime()) /
        (1000 * 3600 * 24),
    );
  }

  get specialtyLicenseDaysLeft(): number {
    return Math.ceil(
      (new Date(this.specialtyProfile.licenseExpiryRaw).getTime() -
        Date.now()) /
        (1000 * 3600 * 24),
    );
  }

  get remainingCpdForRenewal(): number {
    return Math.max(0, this.cpdRequired - (this.current?.cpdUnits ?? 0));
  }

  get cpdProgressPercent(): number {
    if (!this.current) return 0;
    return Math.min(
      100,
      Math.round((this.current.cpdUnits / this.cpdRequired) * 100),
    );
  }

  get isEligibleForRenewal(): boolean {
    return (
      this.remainingCpdForRenewal === 0 &&
      this.specialtyProfile.licenseRenewalFeePaid &&
      this.specialtyProfile.goodStanding
    );
  }

  get filteredCertificates(): Certificate[] {
    if (!this.current) return [];
    let f = this.current.certificates;
    if (this.certSearch)
      f = f.filter((c) =>
        c.title.toLowerCase().includes(this.certSearch.toLowerCase()),
      );
    if (this.certTypeFilter !== 'all')
      f = f.filter((c) => c.type === this.certTypeFilter);
    return f;
  }

  constructor(
    private profileService: ProfileService,
    private cpdService: CpdService,
    private api: ApiService,
    private toast: ToastService,
    private duesSvc: DuesService,
  ) {}

  // ─────────────────────────────────────────────
  // Lifecycle
  // ─────────────────────────────────────────────
  async ngOnInit(): Promise<void> {
    const build = async (p: UserProfile) => {
      forkJoin({
        record: this.cpdService.getMyRecord(),
        participation: this.cpdService.getMyParticipation(),
        requirements: this.cpdService.getRequirements(),
      }).subscribe({
        next: async ({ record, participation, requirements }) => {
          const currentYear = new Date().getFullYear();
          const reqRow = (requirements.data ?? []).find((r) => r.year === currentYear)
            ?? (requirements.data ?? [])[0];
          const cpdRequired = reqRow?.required_units ?? 45;
          this.cpdRequired = cpdRequired;

          this.members = [
            buildMemberFromProfile(p, record.data, participation.data, cpdRequired),
          ];
          this.syncSpecialty(p, record.data);
          this.isLoading = false;
          // Load QR from DB first; only generate cert QRs (no auto member QR)
          this.tryLoadExistingQr(p);
          await this.generateCertQrCodes();
          this.loadMyEventRegistrations();
        },
        error: async () => {
          this.members = [buildMemberFromProfile(p)];
          this.syncSpecialty(p);
          this.isLoading = false;
          this.tryLoadExistingQr(p);
          await this.generateCertQrCodes();
          this.loadMyEventRegistrations();
        },
      });
    };

    this.profileService.avatar$.subscribe(
      (url) => (this.profilePictureUrl = url),
    );

    this.loadDues();

    if (this.profileService.snapshot) {
      this.profilePictureUrl = this.profileService.avatarSnapshot;
      await build(this.profileService.snapshot);
    } else {
      this.profileService.load().subscribe(async (res) => {
        if (res.data) await build(res.data);
      });
    }
  }

  // ─────────────────────────────────────────────
  // QR — load existing token from DB via profile
  // ─────────────────────────────────────────────
  private tryLoadExistingQr(p: UserProfile): void {
    const token = (p as any).qr_token as string | null | undefined;
    if (token) {
      QRCode.toDataURL(token, { width: 90, margin: 1 }).then((url) => {
        this.qrCodeDataUrl = url;
        this.qrAlreadySaved = true;
      });
    }
    // If no token: qrCodeDataUrl stays '' → template shows the "Generate QR" button
  }

  // ─────────────────────────────────────────────
  // QR — user clicks "Generate QR" button
  // ─────────────────────────────────────────────
  async onGenerateQr(): Promise<void> {
    this.isGeneratingQr = true;
    this.profileService.generateQr().subscribe({
      next: async (res) => {
        if (res.success && res.data?.qr_token) {
          this.qrCodeDataUrl = await QRCode.toDataURL(res.data.qr_token, {
            width: 90,
            margin: 1,
          });
          this.qrAlreadySaved = true;
          this.showSpecialtyMsg('QR code generated and saved!');
        }
        this.isGeneratingQr = false;
      },
      error: () => {
        this.showSpecialtyMsg('Failed to generate QR. Try again.');
        this.isGeneratingQr = false;
      },
    });
  }

  // ─────────────────────────────────────────────
  // QR — only for certificates (member QR is now DB-driven)
  // ─────────────────────────────────────────────
  async generateCertQrCodes(): Promise<void> {
    if (!this.current) return;
    this.certQrDataUrls.clear();
    for (const cert of this.current.certificates) {
      this.certQrDataUrls.set(
        cert.id,
        await QRCode.toDataURL(cert.verificationUrl, { width: 80, margin: 1 }),
      );
    }
  }

  async onMemberChange(): Promise<void> {
    await this.generateCertQrCodes();
  }

  loadDues(): void {
    this.duesSvc.getMyDues().subscribe({
      next: (res) => { this.duesData = res.data; this.isDuesLoading = false; },
      error: () => { this.isDuesLoading = false; },
    });
  }

  get duesStatusClass(): string {
    const m: Record<string, string> = { paid: 'paid', pending: 'pending', unpaid: 'unpaid', rejected: 'rejected' };
    return m[this.duesData?.status ?? 'unpaid'] ?? 'unpaid';
  }

  get duesStatusLabel(): string {
    const m: Record<string, string> = { paid: 'Paid', pending: 'Pending Verification', unpaid: 'Unpaid', rejected: 'Rejected — Resubmit' };
    return m[this.duesData?.status ?? 'unpaid'] ?? 'Unpaid';
  }

  get canPayDues(): boolean {
    return this.duesData?.status === 'unpaid' || this.duesData?.status === 'rejected';
  }

  setTab(i: number): void   { this.tabIndex = i; }
  prevTab(): void           { if (this.tabIndex > 0) this.tabIndex--; }
  nextTab(): void           { if (this.tabIndex < this.tabs.length - 1) this.tabIndex++; }

  prevMember(): void {
    this.currentIndex = (this.currentIndex - 1 + this.members.length) % this.members.length;
    this.tabIndex = 0;
    this.showBack = false;
    this.onMemberChange();
  }

  nextMember(): void {
    this.currentIndex = (this.currentIndex + 1) % this.members.length;
    this.tabIndex = 0;
    this.showBack = false;
    this.onMemberChange();
  }

  // ─────────────────────────────────────────────
  // Specialty
  // ─────────────────────────────────────────────
  private syncSpecialty(p: UserProfile, record?: CpdRecord): void {
    const specialty = p.specialty || 'Internal Medicine';
    this.specialtyProfile.specialty = specialty;
    this.specialtyProfile.prcLicense = p.license_number || '';
    this.specialtyProfile.specialtyIcon =
      this.specialtyIcons[specialty] ?? '🏥';
    this.specialtyDistribution.forEach(
      (d) => (d.isYours = d.name === specialty),
    );
    this.specialtyProfile.memberships = [
      {
        name: 'Pampanga Medical Society',
        role: 'Member',
        icon: '🏥',
        active: true,
      },
      {
        name: 'Philippine Medical Association',
        role: 'Member',
        icon: '🩺',
        active: true,
      },
    ];
    this.specialtyProfile.clinicalInterests = [
      'Patient Care',
      'Community Health',
    ];
  }

  toggleSpecialtyEdit(): void {
    if (this.specialtyEditMode) {
      this.specialtyProfile.specialtyIcon =
        this.specialtyIcons[this.specialtyProfile.specialty] ?? '🏥';
      this.profileService
        .update({
          specialty: this.specialtyProfile.specialty,
          license_number: this.specialtyProfile.prcLicense,
        })
        .subscribe({
          next: () => {
            this.showSpecialtyMsg('Specialty profile saved');
            if (this.current)
              this.current.specialty = this.specialtyProfile.specialty;
          },
          error: () => this.showSpecialtyMsg('Save failed — try again'),
        });
    }
    this.specialtyEditMode = !this.specialtyEditMode;
  }

  requestRenewal(): void {
    if (this.isEligibleForRenewal)
      this.showSpecialtyMsg('Redirecting to PRC renewal portal…');
    else this.showSpecialtyMsg('Complete all requirements first.');
  }

  // ─────────────────────────────────────────────
  // Certificates / docs / license
  // ─────────────────────────────────────────────
  renewLicense(): void {
    if (this.remainingCpdForRenewal === 0)
      alert('Redirecting to PRC online renewal portal...');
    else alert(`You need ${this.remainingCpdForRenewal} more CPD units first.`);
  }

  viewCertificate(cert: Certificate): void {
    this.selectedCert = cert;
  }
  closeModal(): void {
    this.selectedCert = null;
  }
  downloadCertificate(cert: Certificate): void {
    alert(`Downloading: ${cert.title}`);
  }
  shareCertificate(cert: Certificate): void {
    navigator.share?.({ title: cert.title, url: cert.verificationUrl });
  }
  printCertificate(cert: Certificate): void {
    const w = window.open('', '_blank');
    if (w) {
      w.document.write(
        `<html><body style="font-family:sans-serif;padding:40px;text-align:center"><h1>${cert.title}</h1><p>${this.current.name}, M.D.</p><p>PRC: ${this.current.prcLicense}</p><p>${cert.issueDate.toDateString()}</p></body></html>`,
      );
      w.document.close();
      w.print();
    }
  }

  viewDoc(doc: Document): void {
    alert(`Viewing: ${doc.name}`);
  }

  getCertIcon(type: string): string {
    return (
      (
        {
          membership: '🆔',
          cpd: '📘',
          license: '📜',
          goodstanding: '⭐',
          attendance: '📋',
          service: '🤝',
        } as any
      )[type] ?? '📄'
    );
  }

  // ─────────────────────────────────────────────
  // Memberships / fellowships / interests
  // ─────────────────────────────────────────────
  addMembership(): void {
    this.specialtyProfile.memberships.push({
      name: 'New Organization',
      role: 'Member',
      icon: '🏛️',
      active: true,
    });
  }
  removeMembership(i: number): void {
    this.specialtyProfile.memberships.splice(i, 1);
  }
  addFellowship(): void {
    this.specialtyProfile.fellowships.push({
      name: 'New Fellowship',
      organization: '',
      year: new Date().getFullYear().toString(),
      icon: '🏆',
      isActive: true,
    });
  }
  removeFellowship(i: number): void {
    this.specialtyProfile.fellowships.splice(i, 1);
  }
  confirmAddInterest(): void {
    const t = this.newInterestInput.trim();
    if (t) this.specialtyProfile.clinicalInterests.push(t);
    this.newInterestInput = '';
    this.showInterestInput = false;
  }
  cancelAddInterest(): void {
    this.newInterestInput = '';
    this.showInterestInput = false;
  }
  removeInterest(i: number): void {
    this.specialtyProfile.clinicalInterests.splice(i, 1);
  }

  // ─────────────────────────────────────────────
  // Event Registrations / QR
  // ─────────────────────────────────────────────
  loadMyEventRegistrations(): void {
    this.isLoadingRegs = true;
    this.api.get('events/user/registrations').subscribe({
      next: (res: any) => {
        // Only keep events that have a QR code stored
        this.myEventRegistrations = (res.data || [])
          .filter((r: any) => r.qr_code)
          .sort((a: any, b: any) =>
            new Date(b.event_date).getTime() - new Date(a.event_date).getTime()
          );
        this.isLoadingRegs = false;
      },
      error: () => { this.isLoadingRegs = false; },
    });
  }

  openPhotoLightbox(): void  { this.showPhotoLightbox = true; }
  closePhotoLightbox(): void { this.showPhotoLightbox = false; }

  openEventQr(reg: any): void  { this.activeEventQr = reg; }
  closeEventQr(): void          { this.activeEventQr = null; }

  downloadEventQr(reg: any): void {
    if (!reg.qr_code) return;
    const link = document.createElement('a');
    link.href = reg.qr_code;
    link.download = `QR-${(reg.title || 'event').replace(/\s+/g, '_')}.png`;
    link.click();
  }

  getAttStatusLabel(reg: any): string {
    if (reg.check_out_time) return 'Completed';
    if (reg.check_in_time)  return 'Checked In';
    return 'Awaiting Check-in';
  }

  getAttStatusClass(reg: any): string {
    if (reg.check_out_time) return 'att-done';
    if (reg.check_in_time)  return 'att-in';
    return 'att-pending';
  }

  private showSpecialtyMsg(msg: string): void {
    this.specialtyToastMsg = msg;
    this.showSpecialtyToast = true;
    setTimeout(() => {
      this.showSpecialtyToast = false;
    }, 3000);
  }

}
