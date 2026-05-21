import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProfileService } from '../../../shared/services/profile.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {
  @Input()  collapsed    = false;
  @Input()  mobileOpen   = false;
  @Output() closeMobile  = new EventEmitter<void>();

  displayName = 'PMS Member';
  displayRole = 'Member';
  initials    = 'PM';
  avatarUrl: string | null = null;

  isOpen = {
    overview:   false,
    member:     false,
    events:     false,
    operations: false,
  };

  constructor(private profileService: ProfileService) {}

  ngOnInit(): void {
    // Use snapshot if already loaded
    this.applyProfile();

    // Also subscribe in case it loads after sidebar init
    this.profileService.profile$.subscribe(() => this.applyProfile());
    this.profileService.avatar$.subscribe(url => this.avatarUrl = url);
  }

  private applyProfile(): void {
    const p = this.profileService.snapshot;
    if (!p) return;
    const first  = p.first_name  ?? '';
    const last   = p.last_name   ?? '';
    this.displayName = [first, last].filter(Boolean).join(' ') || 'PMS Member';
    this.displayRole = p.specialty || 'Member';
    this.initials    = ((first[0] ?? '') + (last[0] ?? '')).toUpperCase() || 'PM';
    this.avatarUrl   = this.profileService.avatarSnapshot;
  }

  toggleMenu(menu: keyof typeof this.isOpen): void {
    this.isOpen[menu] = !this.isOpen[menu];
  }

  onSubLinkClick(): void {
    if (this.mobileOpen) this.closeMobile.emit();
  }
}
