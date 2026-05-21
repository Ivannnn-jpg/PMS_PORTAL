import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { forkJoin, catchError, of } from 'rxjs';
import { ProfileService } from '../../shared/services/profile.service';
import { AnnouncementService, Announcement } from '../../shared/services/announcement.service';
import { EventsService, PmsEvent } from '../../shared/services/events.service';
import { CpdService, CpdRecord, CpdParticipation } from '../../shared/services/cpd.service';
import { ElectionService, Election } from '../../shared/services/election.service';
import { CertificateService, Certificate } from '../../shared/services/certificate.service';
import { DuesService, DuesStatus } from '../../shared/services/dues.service';
import { MissionService, Mission } from '../../shared/services/mission.service';
import { UserProfile } from '../../shared/models/user-profile.model';
import { ToastService } from '../../shared/services/toast.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  profile: UserProfile | null = null;

  recentActivities: CpdParticipation[] = [];
  upcomingEvents: PmsEvent[] = [];
  announcements: Announcement[] = [];
  cpdRecord: CpdRecord | null = null;
  required = 45;

  activeElection: Election | null = null;
  isLoadingElection = true;

  myCertificates: Certificate[] = [];
  myMissions: Mission[] = [];
  duesStatus: DuesStatus | null = null;

  isLoadingCpd          = true;
  isLoadingEvents       = true;
  isLoadingAnnouncements = true;
  isLoadingCerts        = true;
  isLoadingMissions     = true;
  isLoadingDues         = true;

  daysLeft: number;

  constructor(
    private profileService: ProfileService,
    private announcementService: AnnouncementService,
    private eventsService: EventsService,
    private cpdService: CpdService,
    private electionService: ElectionService,
    private certService: CertificateService,
    private duesService: DuesService,
    private missionService: MissionService,
    private toast: ToastService,
    private router: Router,
  ) {
    // PRC 3-year license cycle ends Dec 2026
    const expiry = new Date(2026, 11, 31);
    this.daysLeft = Math.ceil((expiry.getTime() - Date.now()) / (1000 * 3600 * 24));
  }

  ngOnInit(): void {
    this.profileService.profile$.subscribe(p => (this.profile = p));
    if (!this.profileService.snapshot) {
      this.profileService.load().subscribe();
    }

    this.electionService.getActive()
      .pipe(catchError(() => of({ success: false, data: null })))
      .subscribe({
        next: res => { this.activeElection = res.data; this.isLoadingElection = false; },
        error: ()  => { this.isLoadingElection = false; }
      });

    this.announcementService.getActive().subscribe({
      next: res => { this.announcements = res.data.slice(0, 5); this.isLoadingAnnouncements = false; },
      error: ()  => { this.isLoadingAnnouncements = false; }
    });

    this.eventsService.getAll({ status: 'upcoming', limit: 5 }).subscribe({
      next: res => { this.upcomingEvents = (res.data ?? res).slice(0, 5); this.isLoadingEvents = false; },
      error: ()  => { this.isLoadingEvents = false; }
    });

    forkJoin({
      record:        this.cpdService.getMyRecord(),
      participation: this.cpdService.getMyParticipation(),
      requirements:  this.cpdService.getRequirements(),
    }).subscribe({
      next: ({ record, participation, requirements }) => {
        this.cpdRecord        = record.data;
        this.recentActivities = participation.data.slice(0, 4);
        const currentYear = new Date().getFullYear();
        const req = requirements.data.find((r: any) => r.year === currentYear);
        if (req) this.required = req.required_units;
        this.isLoadingCpd = false;
      },
      error: () => { this.isLoadingCpd = false; }
    });

    this.certService.getMy().subscribe({
      next: certs => { this.myCertificates = certs.slice(0, 3); this.isLoadingCerts = false; },
      error: ()    => { this.isLoadingCerts = false; }
    });

    this.missionService.getMyEnrollments().subscribe({
      next: res => { this.myMissions = res.data; this.isLoadingMissions = false; },
      error: ()  => { this.isLoadingMissions = false; }
    });

    this.duesService.getMyDues().subscribe({
      next: res => { this.duesStatus = res.data; this.isLoadingDues = false; },
      error: ()  => { this.isLoadingDues = false; }
    });
  }

  // ── CPD ────────────────────────────────────────────────────────────────────
  get totalEarned(): number   { return this.cpdRecord?.total_units ?? 0; }
  get cpdCompliance(): number { return Math.min(100, Math.round((this.totalEarned / this.required) * 100)); }
  get cpdRemaining(): number  { return Math.max(0, this.required - this.totalEarned); }
  get isCompliant(): boolean  { return this.cpdRecord?.compliance_status === 'compliant'; }

  // ── Profile ────────────────────────────────────────────────────────────────
  get displayName(): string {
    return this.profileService.fullName(this.profile) || this.profile?.email || 'Doctor';
  }
  get initials(): string  { return this.profileService.initials(this.profile); }
  get memberStatus(): string {
    return this.profile?.status === 'active' ? 'Active Member' : 'Inactive Member';
  }
  get membershipId(): string {
    return this.profile?.user_id ? `PMS-${String(this.profile.user_id).padStart(4, '0')}` : 'PMS-0000';
  }
  get specialty(): string {
    return this.profile?.specialty || 'No specialty listed';
  }
  get memberSince(): number {
    return this.profile?.created_at ? new Date(this.profile.created_at).getFullYear() : new Date().getFullYear();
  }
  get yearsAsMember(): number {
    return new Date().getFullYear() - this.memberSince;
  }

  // ── Elections ──────────────────────────────────────────────────────────────
  get hasActiveElection(): boolean {
    return !!this.activeElection && !this.isLoadingElection;
  }

  // ── Dues ───────────────────────────────────────────────────────────────────
  get duesPaid(): boolean  { return this.duesStatus?.status === 'paid'; }
  get duesAmount(): number { return this.duesStatus?.dues_amount ?? 500; }

  // ── Helpers ────────────────────────────────────────────────────────────────
  getAnnouncementIcon(priority: string): string {
    switch (priority) {
      case 'urgent': return '🚨';
      case 'high':   return '📢';
      case 'normal': return '📌';
      default:       return '💡';
    }
  }

  formatEventDate(dateStr: string): { month: string; day: number } {
    const d = new Date(dateStr);
    return {
      month: d.toLocaleString('en-US', { month: 'short' }).toUpperCase(),
      day:   d.getDate()
    };
  }

  payDues(): void {
    this.router.navigate(['/member/dues']);
  }
}
