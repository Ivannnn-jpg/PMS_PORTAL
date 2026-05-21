import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../shared/services/api.service';
import { ProfileService } from '../../shared/services/profile.service';
import { ToastService } from '../../shared/services/toast.service';
import { TokenService } from '../../shared/services/token.service';
import { DuesService } from '../../shared/services/dues.service';
import { AuthUser } from '../../shared/models/auth-response.model';
import { UserProfile } from '../../shared/models/user-profile.model';

@Component({
  selector: 'app-membership-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './membership-card.component.html',
  styleUrls: ['./membership-card.component.scss'],
})
export class MembershipCardComponent implements OnInit, OnDestroy {

  isLoading = true;
  profile: UserProfile | null = null;
  profilePictureUrl: string | null = null;

  digitalIdRequest: any = null;
  isLoadingDigitalId = false;
  isRequestingId = false;
  showMcBack = false;

  duesStatus: 'unpaid' | 'pending' | 'paid' | 'rejected' | null = null;

  memberQrUrl = '';
  isLoadingQr = false;

  constructor(
    private api: ApiService,
    private profileService: ProfileService,
    private tokenService: TokenService,
    private toast: ToastService,
    private duesSvc: DuesService,
  ) {}

  get fullName(): string {
    if (!this.profile) return '—';
    return [this.profile.first_name, this.profile.middle_name, this.profile.last_name]
      .filter(Boolean).join(' ');
  }

  get initials(): string {
    if (!this.profile) return '??';
    return ((this.profile.first_name?.[0] ?? '') + (this.profile.last_name?.[0] ?? '')).toUpperCase() || '??';
  }

  get specialty(): string {
    return this.profile?.specialty || 'General Practice';
  }

  get prcLicense(): string {
    return this.profile?.license_number || 'N/A';
  }

  get memberId(): string {
    return this.profile?.license_number
      ? `PRC-${this.profile.license_number}`
      : `PMS-${this.profile?.user_id ?? '—'}`;
  }

  get memberSince(): string {
    if (!this.profile?.created_at) return '—';
    return new Date(this.profile.created_at).getFullYear().toString();
  }

  get isActive(): boolean {
    return this.profile?.status === 'active';
  }

  get cpdProgressPercent(): number {
    return 0;
  }

  ngOnInit(): void {
    this.hideGlobalFooter();

    this.profileService.avatar$.subscribe(url => (this.profilePictureUrl = url));
    this.loadDuesStatus();

    if (this.profileService.snapshot) {
      this.profile = this.profileService.snapshot;
      this.profilePictureUrl = this.profileService.avatarSnapshot;
      this.isLoading = false;
      this.loadDigitalId();
    } else {
      this.profileService.load().subscribe({
        next: (res) => {
          this.profile = res.data ?? null;
          this.isLoading = false;
          this.loadDigitalId();
        },
        error: () => {
          this.isLoading = false;
          this.loadDigitalId();
        },
      });
    }
  }

  ngOnDestroy(): void {
    this.showGlobalFooter();
  }

  private hideGlobalFooter(): void {
    const footer = document.querySelector('footer, .site-footer, .app-footer');
    if (footer) {
      footer.classList.add('hidden-footer');
    }
  }

  private showGlobalFooter(): void {
    const footer = document.querySelector('footer, .site-footer, .app-footer');
    if (footer) {
      footer.classList.remove('hidden-footer');
    }
  }

  loadDigitalId(): void {
    this.isLoadingDigitalId = true;
    this.api.get('digital-id/my').subscribe({
      next: (res: any) => {
        this.digitalIdRequest = res.data || null;
        this.isLoadingDigitalId = false;
        if (this.digitalIdRequest?.status === 'approved') {
          this.loadMemberQr();
        }
      },
      error: () => { this.isLoadingDigitalId = false; },
    });
  }

  requestDigitalId(): void {
    if (this.isRequestingId) return;
    this.isRequestingId = true;
    this.api.post('digital-id/request', {}).subscribe({
      next: () => {
        this.toast.show('Membership card request submitted!', 'success');
        this.isRequestingId = false;
        this.loadDigitalId();
      },
      error: (err: any) => {
        const msg = err.error?.message || 'Request failed. Please try again.';
        this.toast.show(msg, 'danger');
        this.isRequestingId = false;
      },
    });
  }

  loadMemberQr(): void {
    this.isLoadingQr = true;
    this.api.get('members/profile/membership-qr').subscribe({
      next: (res: any) => {
        this.memberQrUrl = res.data?.qrCode || this.buildFallbackQr();
        this.isLoadingQr = false;
      },
      error: () => {
        this.memberQrUrl = this.buildFallbackQr();
        this.isLoadingQr = false;
      },
    });
  }

  private buildFallbackQr(): string {
    const data = `PMS:${this.profile?.user_id}:${this.prcLicense}`;
    return `https://api.qrserver.com/v1/create-qr-code/?size=180x180&ecc=H&data=${encodeURIComponent(data)}`;
  }

  loadDuesStatus(): void {
    this.duesSvc.getMyDues().subscribe({
      next: (res) => { this.duesStatus = res.data.status; },
      error: () => {}
    });
  }

  printCard(): void { window.print(); }

  downloadQr(): void {
    if (!this.memberQrUrl) return;
    const a = document.createElement('a');
    a.href = this.memberQrUrl;
    a.download = `PMS-Membership-QR-${this.fullName.replace(/\s+/g, '_')}.png`;
    a.click();
  }

  printMemberCard(): void {
    const el = document.getElementById('printable-card');
    if (!el) return;
    const w = window.open('', '_blank');
    if (w) {
      w.document.write(`<html><head><style>
        body { margin: 0; display: flex; justify-content: center; align-items: center;
               min-height: 100vh; background: #f4f4f4; font-family: sans-serif; }
      </style></head><body>${el.outerHTML}</body></html>`);
      w.document.close();
      w.print();
    }
  }
}