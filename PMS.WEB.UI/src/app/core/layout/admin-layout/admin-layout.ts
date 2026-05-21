import { Component, OnDestroy, HostListener } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AdminSidebarComponent } from './admin-sidebar/admin-sidebar';
import { AdminHeaderComponent } from './admin-header/admin-header';
import { AdminFooterComponent } from '../admin-footer/admin-footer.component';
import { ToastService } from '../../../shared/services/toast.service';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, AdminSidebarComponent, AdminHeaderComponent, AdminFooterComponent],
  templateUrl: './admin-layout.html',
  styleUrls: ['./admin-layout.css'],
})
export class AdminLayoutComponent implements OnDestroy {
  isSidebarCollapsed = false;
  isMobileOpen = false;
  isMobile = window.innerWidth < 768;

  toastMessage: string | null = null;
  toastType = 'success';
  private subscription: any;

  constructor(private toast: ToastService) {
    this.subscription = this.toast.toast$.subscribe((msg: any) => {
      if (msg?.message) {
        this.toastMessage = msg.message;
        this.toastType = msg.type;
        setTimeout(() => (this.toastMessage = null), 3000);
      }
    });
  }

  @HostListener('window:resize')
  onResize(): void {
    this.isMobile = window.innerWidth < 768;
    if (!this.isMobile) this.isMobileOpen = false;
  }

  toggleSidebar(): void {
    if (this.isMobile) {
      this.isMobileOpen = !this.isMobileOpen;
    } else {
      this.isSidebarCollapsed = !this.isSidebarCollapsed;
    }
  }

  closeOverlay(): void {
    this.isMobileOpen = false;
  }

  ngOnDestroy(): void {
    if (this.subscription) this.subscription.unsubscribe();
  }
}
