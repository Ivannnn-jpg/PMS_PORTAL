import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AnnouncementService, Announcement } from '../../shared/services/announcement.service';

interface MemberAnnouncement extends Announcement {
  isRead: boolean;
}

@Component({
  selector: 'app-announcements',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './announcement.component.html',
  styleUrls: ['./announcement.component.scss'],
})
export class AnnouncementsComponent implements OnInit {
  isLoading = false;
  activeTab = 'all';
  searchTerm = '';
  selectedAnnouncement: MemberAnnouncement | null = null;
  allAnnouncements: MemberAnnouncement[] = [];

  stats = { active: 0, urgent: 0, pinned: 0, unread: 0 };

  filterTabs = [
    { key: 'all',    label: 'All',            count: 0 },
    { key: 'urgent', label: 'Urgent',          count: 0 },
    { key: 'events', label: 'Events',          count: 0 },
    { key: 'dues',   label: 'Dues & Payments', count: 0 },
    { key: 'general',label: 'General',         count: 0 },
  ];

  constructor(private announcementService: AnnouncementService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.isLoading = true;
    this.announcementService.getActive().subscribe({
      next: (res) => {
        this.allAnnouncements = res.data.map(a => ({ ...a, isRead: false }));
        this.updateStatsAndCounts();
        this.isLoading = false;
      },
      error: () => { this.isLoading = false; }
    });
  }

  private updateStatsAndCounts(): void {
    const all = this.allAnnouncements;
    this.stats = {
      active:  all.length,
      urgent:  all.filter(a => a.priority === 'urgent' || a.priority === 'high').length,
      pinned:  all.filter(a => a.is_pinned).length,
      unread:  all.filter(a => !a.isRead).length,
    };
    this.filterTabs = [
      { key: 'all',    label: 'All',            count: all.length },
      { key: 'urgent', label: 'Urgent',          count: all.filter(a => a.priority === 'urgent' || a.priority === 'high').length },
      { key: 'events', label: 'Events',          count: all.filter(a => a.tags.some(t => ['Events','CPD','Seminar'].includes(t))).length },
      { key: 'dues',   label: 'Dues & Payments', count: all.filter(a => a.tags.some(t => ['Dues','Finance'].includes(t))).length },
      { key: 'general',label: 'General',         count: all.filter(a => a.priority === 'info' || a.priority === 'normal').length },
    ];
  }

  get filteredAnnouncements(): MemberAnnouncement[] {
    let list: MemberAnnouncement[];
    switch (this.activeTab) {
      case 'urgent':  list = this.allAnnouncements.filter(a => a.priority === 'urgent' || a.priority === 'high'); break;
      case 'events':  list = this.allAnnouncements.filter(a => a.tags.some(t => ['Events','CPD','Seminar'].includes(t))); break;
      case 'dues':    list = this.allAnnouncements.filter(a => a.tags.some(t => ['Dues','Finance'].includes(t))); break;
      case 'general': list = this.allAnnouncements.filter(a => a.priority === 'info' || a.priority === 'normal'); break;
      default:        list = this.allAnnouncements; break;
    }
    if (this.searchTerm.trim()) {
      const q = this.searchTerm.toLowerCase();
      list = list.filter(a =>
        a.title.toLowerCase().includes(q) ||
        a.preview.toLowerCase().includes(q) ||
        a.full_content.toLowerCase().includes(q)
      );
    }
    return list;
  }

  get pinnedAnnouncements(): MemberAnnouncement[] {
    return this.filteredAnnouncements.filter(a => a.is_pinned);
  }

  get regularAnnouncements(): MemberAnnouncement[] {
    return this.filteredAnnouncements.filter(a => !a.is_pinned);
  }

  setTab(key: string): void { this.activeTab = key; }

  viewAnnouncement(ann: MemberAnnouncement): void {
    if (!ann.isRead) {
      ann.isRead = true;
      this.updateStatsAndCounts();
    }
    this.selectedAnnouncement = ann;
  }

  closeModal(): void { this.selectedAnnouncement = null; }

  markAllRead(): void {
    this.allAnnouncements.forEach(a => a.isRead = true);
    this.updateStatsAndCounts();
  }

  priorityIcon(priority: string): string {
    const icons: Record<string, string> = { urgent: '⚠️', high: '📣', normal: '📋', info: 'ℹ️' };
    return icons[priority] || '📋';
  }
}
