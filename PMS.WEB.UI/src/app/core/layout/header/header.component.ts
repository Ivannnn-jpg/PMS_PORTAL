import { Component, Output, EventEmitter, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { AuthService }    from '../../../shared/services/auth.service';
import { ProfileService }  from '../../../shared/services/profile.service';
import { NotificationService, AppNotification } from '../../../shared/services/notification.service';
import { TokenService }    from '../../../shared/services/token.service';
import { UserProfile } from '../../../shared/models/user-profile.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent implements OnInit, OnDestroy {
  @Output() toggleSidebar = new EventEmitter<void>();

  profile: UserProfile | null = null;
  avatarUrl: string | null = null;

  notifications: AppNotification[] = [];
  showNotifDropdown = false;

  private subs = new Subscription();

  constructor(
    private authService:    AuthService,
    private profileService: ProfileService,
    readonly notifService:  NotificationService,
    private tokenService:   TokenService,
    private router:         Router,
  ) {}

  ngOnInit(): void {
    this.profileService.profile$.subscribe(p => (this.profile = p));
    this.profileService.avatar$.subscribe(url => (this.avatarUrl = url));
    this.profileService.load().subscribe();

    // Subscribe to the reactive notification stream
    this.subs.add(
      this.notifService.notifications$.subscribe(n => (this.notifications = n))
    );

    // Connect SSE (no-op if already connected)
    const token = this.tokenService.get();
    if (token) this.notifService.connect(token);
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  get unreadCount(): number { return this.notifService.unreadCount; }
  get isLoadingNotifs(): boolean { return false; } // kept for template compat
  get displayName(): string { return this.profileService.fullName(this.profile) || this.profile?.email || 'Member'; }
  get initials(): string { return this.profileService.initials(this.profile); }
  get specialty(): string { return this.profile?.specialty || 'Member'; }
  get memberStatus(): string { return this.profile?.status === 'active' ? 'Active Member' : 'Inactive Member'; }

  toggleNotifDropdown(): void {
    this.showNotifDropdown = !this.showNotifDropdown;
  }

  markAllRead(): void {
    this.notifService.markAllRead().subscribe();
  }

  markRead(notifId: string): void {
    this.notifService.markRead(notifId).subscribe();
  }

  onNotifClick(n: AppNotification): void {
    // Mark read
    if (!n.is_read) {
      this.notifService.markRead(n.notifId).subscribe();
    }
    this.showNotifDropdown = false;

    // Navigate based on type + title keywords
    const route = this.getNotifRoute(n);
    this.router.navigate([route.path], route.extras ?? {});
  }

  private getNotifRoute(n: AppNotification): { path: string; extras?: any } {
    const title = (n.title ?? '').toLowerCase();
    const msg   = (n.message ?? '').toLowerCase();
    const text  = title + ' ' + msg;

    if (n.type === 'announcement') {
      return { path: '/member/announcements' };
    }

    // Activity — match by keyword
    if (/cpd|credit|unit|continuing/.test(text)) {
      if (/submit|request|pending|approv/.test(text)) {
        return { path: '/member/cpd', extras: { queryParams: { tab: 'submissions' } } };
      }
      return { path: '/member/cpd' };
    }
    if (/event|seminar|register|attendance|scan/.test(text)) {
      return { path: '/member/events' };
    }
    if (/mission|volunteer|medical/.test(text)) {
      return { path: '/member/medical-missions' };
    }
    if (/dues|payment|fee|billing/.test(text)) {
      return { path: '/member/dues' };
    }
    if (/certificate|cert/.test(text)) {
      return { path: '/member/certificates' };
    }
    if (/profile|account|settings/.test(text)) {
      return { path: '/member/account-settings' };
    }
    if (/membership.card|digital.id/.test(text)) {
      return { path: '/member/membership-card' };
    }

    return { path: '/member/dashboard' };
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(e: MouseEvent): void {
    if (!(e.target as HTMLElement).closest('.notif-wrapper')) {
      this.showNotifDropdown = false;
    }
  }

  logout(): void {
    this.notifService.disconnect();
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
}
