import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';

const PAGE_SEQUENCE: { route: string; label: string }[] = [
  { route: '/member/dashboard',       label: 'Dashboard' },
  { route: '/member/announcement',    label: 'Announcements' },
  { route: '/member/member-profile',  label: 'My Profile' },
  { route: '/member/upload',          label: 'Documents' },
  { route: '/member/events',          label: 'Events' },
  { route: '/member/cpd',             label: 'CPD Tracking' },
  { route: '/member/certificates',    label: 'Certificates' },
  { route: '/member/survey',          label: 'Survey' },
  { route: '/member/voting',          label: 'Voting' },
  { route: '/member/missions',        label: 'Missions & Volunteering' },
  { route: '/member/track',           label: 'Professional Track' },
  { route: '/member/specialty',       label: 'Specialty Profile' },
  { route: '/member/account-settings', label: 'Account Settings' },
];

@Component({
  selector: 'app-member-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, SidebarComponent, HeaderComponent, FooterComponent],
  templateUrl: './member-layout.html',
  styleUrls: ['./member-layout.scss']
})
export class MemberLayoutComponent implements OnInit {
  isSidebarCollapsed = false;
  isMobileOpen = false;
  isMobile = window.innerWidth < 768;

  currentIndex = -1;
  currentLabel = '';

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.updateIndex(this.router.url);
    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe((e: any) => this.updateIndex(e.urlAfterRedirects));
  }

  private updateIndex(url: string): void {
    const clean = url.split('?')[0].split('#')[0];
    this.currentIndex = PAGE_SEQUENCE.findIndex(p => clean.startsWith(p.route));
    this.currentLabel = this.currentIndex >= 0 ? PAGE_SEQUENCE[this.currentIndex].label : '';
  }

  get hasPrev(): boolean { return this.currentIndex > 0; }
  get hasNext(): boolean { return this.currentIndex >= 0 && this.currentIndex < PAGE_SEQUENCE.length - 1; }
  get prevLabel(): string { return this.hasPrev ? PAGE_SEQUENCE[this.currentIndex - 1].label : ''; }
  get nextLabel(): string { return this.hasNext ? PAGE_SEQUENCE[this.currentIndex + 1].label : ''; }

  goBack(): void  { if (this.hasPrev) this.router.navigate([PAGE_SEQUENCE[this.currentIndex - 1].route]); }
  goNext(): void  { if (this.hasNext) this.router.navigate([PAGE_SEQUENCE[this.currentIndex + 1].route]); }

  @HostListener('window:resize')
  onResize(): void {
    this.isMobile = window.innerWidth < 768;
    if (!this.isMobile) this.isMobileOpen = false;
  }

  toggleSidebar(): void {
    if (this.isMobile) this.isMobileOpen = !this.isMobileOpen;
    else this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }

  closeOverlay(): void { this.isMobileOpen = false; }
}
