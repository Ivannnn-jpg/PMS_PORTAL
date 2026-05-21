import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CpdService, CpdSubmission } from '../../shared/services/cpd.service';

type StatusFilter = 'all' | 'pending' | 'approved' | 'rejected';

@Component({
  selector: 'app-cpd-submissions',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cpd-submissions.component.html',
  styleUrls: ['./cpd-submissions.component.scss'],
})
export class CpdSubmissionsComponent implements OnInit {
  isLoading = true;
  submissions: CpdSubmission[] = [];
  statusFilter: StatusFilter = 'all';
  selectedItem: CpdSubmission | null = null;

  readonly tabs: { key: StatusFilter; label: string; icon: string }[] = [
    { key: 'all',      label: 'All',      icon: 'bi-list-ul' },
    { key: 'pending',  label: 'Pending',  icon: 'bi-hourglass-split' },
    { key: 'approved', label: 'Approved', icon: 'bi-patch-check-fill' },
    { key: 'rejected', label: 'Rejected', icon: 'bi-x-circle-fill' },
  ];

  readonly navLinks = [
    { label: 'CPD Progress',   icon: 'bi-graph-up-arrow',   route: '/member/cpd' },
    { label: 'My Submissions', icon: 'bi-send-check-fill',  route: '/member/cpd', active: true },
    { label: 'Events',         icon: 'bi-calendar-event',   route: '/member/events' },
    { label: 'Certificates',   icon: 'bi-award-fill',       route: '/member/certificates' },
    { label: 'CPD Guidelines', icon: 'bi-journal-bookmark', route: '/member/cpd-guidelines' },
  ];

  constructor(private cpdService: CpdService) {}

  ngOnInit(): void {
    this.cpdService.getMySubmissions().subscribe({
      next: (res) => {
        this.submissions = res.data;
        this.isLoading = false;
      },
      error: () => { this.isLoading = false; },
    });
  }

  get filtered(): CpdSubmission[] {
    if (this.statusFilter === 'all') return this.submissions;
    return this.submissions.filter(s => s.status === this.statusFilter);
  }

  get pendingCount():  number { return this.submissions.filter(s => s.status === 'pending').length; }
  get approvedCount(): number { return this.submissions.filter(s => s.status === 'approved').length; }
  get rejectedCount(): number { return this.submissions.filter(s => s.status === 'rejected').length; }
  get approvedUnits(): number {
    return this.submissions.filter(s => s.status === 'approved').reduce((sum, s) => sum + s.units, 0);
  }

  openDetail(item: CpdSubmission): void { this.selectedItem = item; }
  closeDetail(): void { this.selectedItem = null; }

  formatDate(dateStr: string | undefined): string {
    if (!dateStr) return '—';
    return new Date(dateStr).toLocaleDateString('en-PH', { year: 'numeric', month: 'long', day: 'numeric' });
  }
}
