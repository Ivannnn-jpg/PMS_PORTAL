import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../../shared/services/auth.service';

@Component({
  selector: 'app-admin-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-sidebar.html',
  styleUrls: ['./admin-sidebar.css'],
})
export class AdminSidebarComponent {
  @Input() collapsed   = false;
  @Input() mobileOpen  = false;

  /** Emit close request when a nav link is clicked on mobile */
  @Output() closeMobile = new EventEmitter<void>();

  constructor(
    private auth:   AuthService,
    private router: Router,
  ) {}

  onNavClick(): void {
    if (this.mobileOpen) this.closeMobile.emit();
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/admin/login']);
  }
}
