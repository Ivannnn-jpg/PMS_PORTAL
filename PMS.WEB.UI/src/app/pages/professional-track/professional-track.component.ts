import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { CpdService, CpdRecord, CpdParticipation, CpdSubmission } from '../../shared/services/cpd.service';
import { ToastService } from '../../shared/services/toast.service';

interface Milestone {
  step: number;
  title: string;
  description: string;
  date: Date;
  completed: boolean;
}

interface Competency {
  name: string;
  status: 'completed' | 'in-progress' | 'pending';
  progress: number;
}

interface Deadline {
  title: string;
  description: string;
  daysLeft: number;
}

@Component({
  selector: 'app-professional-track',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './professional-track.component.html',
  styleUrls: ['./professional-track.component.scss']
})
export class ProfessionalTrackComponent implements OnInit {
  isLoading = true;

  selectedTrack = 'clinical';
  trackOptions = [
    { value: 'clinical', label: '👨‍⚕️ Clinical Track' },
    { value: 'research', label: '🔬 Research Track' },
    { value: 'academic', label: '📚 Academic Track' },
    { value: 'leadership', label: '🏛️ Leadership Track' }
  ];

  tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'cpd', label: 'CPD Activities' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'personal', label: 'Personal Growth' }
  ];
  activeTab = 'overview';

  // Real data from API
  cpdRecord: CpdRecord | null = null;
  participations: CpdParticipation[] = [];
  submissions: CpdSubmission[] = [];

  cpdSearch = '';
  cpdStatusFilter = 'all';

  // Static track-specific data
  trackMilestones: Milestone[] = [];
  competencies: Competency[] = [];
  upcomingDeadlines: Deadline[] = [];

  careerPath = [
    { title: 'Junior Resident', year: '2022', current: false },
    { title: 'Senior Resident', year: '2023', current: false },
    { title: 'Chief Resident', year: '2024', current: true },
    { title: 'Fellow', year: '2025', current: false },
    { title: 'Consultant', year: '2027', current: false }
  ];

  skillGaps = [
    { name: 'Advanced ECG Interpretation', status: 'in-progress', progress: 40, note: 'Enrolled in online course' },
    { name: 'Pediatric Emergencies', status: 'pending', progress: 0, note: 'Workshop available next month' },
    { name: 'Quality Improvement', status: 'completed', progress: 100, note: 'Completed hospital QI project' }
  ];

  personalRecommendations = [
    { icon: '📘', title: 'Complete ACLS Recertification', description: 'Expiring in 3 months — book now' },
    { icon: '🎤', title: 'Submit Abstract to APMC 2025', description: 'Deadline: June 30 — share your case study' },
    { icon: '🤝', title: 'Join Mentorship Program', description: 'Get paired with a senior consultant' }
  ];

  get cpdRequired(): number { return 45; }
  get cpdEarned(): number { return this.cpdRecord?.total_units ?? 0; }
  get cpdProgressPercent(): number { return Math.min(100, Math.round((this.cpdEarned / this.cpdRequired) * 100)); }
  get completedMilestones(): number { return this.trackMilestones.filter(m => m.completed).length; }
  get totalMilestones(): number { return this.trackMilestones.length; }
  get completionRate(): number { return this.totalMilestones ? Math.round((this.completedMilestones / this.totalMilestones) * 100) : 0; }
  get pendingSubmissions(): number { return this.submissions.filter(s => s.status === 'pending').length; }

  get filteredActivities(): CpdParticipation[] {
    let list = [...this.participations];
    if (this.cpdSearch) {
      const q = this.cpdSearch.toLowerCase();
      list = list.filter(a => a.title.toLowerCase().includes(q));
    }
    return list;
  }

  get filteredSubmissions(): CpdSubmission[] {
    let list = [...this.submissions];
    if (this.cpdStatusFilter !== 'all') list = list.filter(s => s.status === this.cpdStatusFilter);
    if (this.cpdSearch) {
      const q = this.cpdSearch.toLowerCase();
      list = list.filter(s => s.title.toLowerCase().includes(q));
    }
    return list;
  }

  constructor(
    private cpdService: CpdService,
    public toast: ToastService,
  ) {}

  ngOnInit(): void {
    forkJoin({
      record: this.cpdService.getMyRecord(),
      participation: this.cpdService.getMyParticipation(),
      submissions: this.cpdService.getMySubmissions(),
    }).subscribe({
      next: ({ record, participation, submissions }) => {
        this.cpdRecord = record.data;
        this.participations = participation.data;
        this.submissions = submissions.data;
        this.isLoading = false;
        this.loadTrackData(this.selectedTrack);
      },
      error: () => {
        this.toast.show('Failed to load CPD data', 'danger');
        this.isLoading = false;
        this.loadTrackData(this.selectedTrack);
      }
    });
  }

  onTrackChange(): void {
    this.loadTrackData(this.selectedTrack);
  }

  loadTrackData(track: string): void {
    if (track === 'clinical') {
      this.trackMilestones = [
        { step: 1, title: 'Internship Completion', description: 'Complete 12-month rotating internship', date: new Date(2022, 5, 30), completed: true },
        { step: 2, title: 'Residency Entry', description: 'Enroll in accredited residency program', date: new Date(2022, 8, 1), completed: true },
        { step: 3, title: 'Board Exam Eligibility', description: 'Complete required clinical hours', date: new Date(2024, 2, 15), completed: false },
        { step: 4, title: 'Specialty Certification', description: 'Pass specialty board exams', date: new Date(2025, 5, 1), completed: false }
      ];
      this.competencies = [
        { name: 'Patient Management', status: 'completed', progress: 100 },
        { name: 'Diagnostic Procedures', status: 'completed', progress: 100 },
        { name: 'Surgical Skills', status: 'in-progress', progress: 65 },
        { name: 'Emergency Response', status: 'in-progress', progress: 40 },
        { name: 'Research Methodology', status: 'pending', progress: 0 }
      ];
    } else if (track === 'research') {
      this.trackMilestones = [
        { step: 1, title: 'Good Clinical Practice', description: 'Complete GCP certification', date: new Date(2023, 5, 1), completed: true },
        { step: 2, title: 'First Author Publication', description: 'Publish in peer-reviewed journal', date: new Date(2024, 3, 15), completed: false },
        { step: 3, title: 'Grant Proposal', description: 'Submit research grant application', date: new Date(2024, 8, 30), completed: false }
      ];
      this.competencies = [
        { name: 'Study Design', status: 'completed', progress: 100 },
        { name: 'Data Analysis', status: 'in-progress', progress: 70 },
        { name: 'Bioethics', status: 'completed', progress: 100 },
        { name: 'Scientific Writing', status: 'in-progress', progress: 50 }
      ];
    } else if (track === 'academic') {
      this.trackMilestones = [
        { step: 1, title: 'Teaching Certificate', description: 'Complete medical education training', date: new Date(2023, 8, 1), completed: true },
        { step: 2, title: 'Curriculum Design', description: 'Develop module for residents', date: new Date(2024, 4, 1), completed: false },
        { step: 3, title: 'Professor Eligibility', description: 'Pass academic board interview', date: new Date(2025, 1, 1), completed: false }
      ];
      this.competencies = [
        { name: 'Lecture Delivery', status: 'completed', progress: 100 },
        { name: 'Assessment Design', status: 'in-progress', progress: 60 },
        { name: 'Mentorship', status: 'in-progress', progress: 40 }
      ];
    } else if (track === 'leadership') {
      this.trackMilestones = [
        { step: 1, title: 'Leadership Essentials', description: 'Complete hospital management course', date: new Date(2024, 1, 1), completed: true },
        { step: 2, title: 'Committee Chair', description: 'Lead departmental committee for 1 year', date: new Date(2024, 6, 1), completed: false },
        { step: 3, title: 'Executive Program', description: 'Enroll in healthcare leadership program', date: new Date(2025, 8, 1), completed: false }
      ];
      this.competencies = [
        { name: 'Strategic Planning', status: 'completed', progress: 100 },
        { name: 'Financial Management', status: 'in-progress', progress: 55 },
        { name: 'Conflict Resolution', status: 'in-progress', progress: 30 }
      ];
    }

    this.upcomingDeadlines = [
      { title: 'CPD Compliance Deadline', description: 'Submit CPD units for current 3-year cycle', daysLeft: Math.max(0, this.cpdRequired - this.cpdEarned) > 0 ? 45 : 0 },
      { title: 'Board Exam Registration', description: 'Specialty board application window', daysLeft: 14 },
      { title: 'Fellowship Application', description: 'Submit documents for fellowship program', daysLeft: 60 }
    ].filter(d => d.daysLeft > 0);
  }

  getStatusClass(status: string): string {
    return { completed: 'status-done', approved: 'status-done', pending: 'status-pending', rejected: 'status-rejected', 'in-progress': 'status-progress' }[status] ?? '';
  }

  getStatusLabel(status: string): string {
    return { completed: 'Completed', approved: 'Approved', pending: 'Pending', rejected: 'Rejected', 'in-progress': 'In Progress' }[status] ?? status;
  }

  showComingSoon(): void { this.toast.show('Feature coming soon', 'warning'); }
}
