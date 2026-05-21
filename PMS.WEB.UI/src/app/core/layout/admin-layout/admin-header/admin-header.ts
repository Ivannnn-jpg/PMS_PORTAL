import { Component, OnInit, OnDestroy, Output, EventEmitter, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { AuthService } from '../../../../shared/services/auth.service';
import { NotificationService, AppNotification } from '../../../../shared/services/notification.service';
import { TokenService } from '../../../../shared/services/token.service';

@Component({
  selector: 'app-admin-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-header.html',
  styleUrls: ['./admin-header.css'],
})
export class AdminHeaderComponent implements OnInit, OnDestroy {
  @Output() toggleSidebar = new EventEmitter<void>();

  showNotifications = false;
  showProfile       = false;

  notifications: AppNotification[] = [];
  adminName = 'Admin';

  private subs = new Subscription();

  constructor(
    private authService:   AuthService,
    readonly notifService: NotificationService,
    private tokenService:  TokenService,
    private router:        Router,
  ) {}

  ngOnInit(): void {
    const user = this.tokenService.getUser<{ name?: string; email?: string }>();
    this.adminName = user?.name || user?.email?.split('@')[0] || 'Admin';

    // Subscribe to the reactive notification stream
    this.subs.add(
      this.notifService.notifications$.subscribe(n => (this.notifications = n))
    );

    // Connect SSE
    const token = this.tokenService.get();
    if (token) this.notifService.connect(token);
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  get unreadCount(): number { return this.notifService.unreadCount; }
  get isLoadingNotifs(): boolean { return false; }

  toggleNotifications(): void {
    this.showNotifications = !this.showNotifications;
    this.showProfile = false;
  }

  toggleProfile(): void {
    this.showProfile = !this.showProfile;
    this.showNotifications = false;
  }

  markAllRead(): void {
    this.notifService.markAllRead().subscribe();
  }

  markRead(notifId: string): void {
    this.notifService.markRead(notifId).subscribe();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.dropdown')) {
      this.showNotifications = false;
      this.showProfile = false;
    }
  }

  logout(): void {
    this.notifService.disconnect();
    this.authService.logout();
    this.router.navigate(['/admin/login']);
  }
}
