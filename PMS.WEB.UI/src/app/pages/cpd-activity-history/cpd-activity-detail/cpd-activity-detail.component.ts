import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CpdService, CpdHistoryItem } from '../../../shared/services/cpd.service';

@Component({
  selector: 'app-cpd-activity-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cpd-activity-detail.component.html',
  styleUrls: ['./cpd-activity-detail.component.scss'],
})
export class CpdActivityDetailComponent implements OnInit {
  item: CpdHistoryItem | null = null;
  isLoading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private cpdService: CpdService,
  ) {}

  ngOnInit(): void {
    // Try navigation state first (passed from list row click)
    const state = history.state as any;
    if (state?.item) {
      this.item = state.item;
      this.isLoading = false;
      return;
    }

    // Fallback: load full history and find by id
    const id = +(this.route.snapshot.paramMap.get('id') || 0);
    this.cpdService.getCpdHistory().subscribe({
      next: (res) => {
        this.item = (res.data as CpdHistoryItem[]).find(i => i.id === id) || null;
        this.isLoading = false;
        if (!this.item) this.router.navigate(['/member/cpd']);
      },
      error: () => {
        this.isLoading = false;
        this.router.navigate(['/member/cpd']);
      },
    });
  }

  get statusLabel(): string {
    if (!this.item) return '';
    if (this.item.source === 'participation') return 'Completed';
    return this.item.request_status ?? 'pending';
  }

  get statusClass(): string {
    if (!this.item) return '';
    if (this.item.source === 'participation') return 'status-approved';
    const s = this.item.request_status;
    if (s === 'approved') return 'status-approved';
    if (s === 'rejected') return 'status-rejected';
    return 'status-pending';
  }

  get icon(): string {
    if (!this.item) return 'bi-circle';
    if (this.item.source === 'participation') return 'bi-patch-check-fill';
    if (this.item.request_status === 'approved') return 'bi-check-circle-fill';
    if (this.item.request_status === 'rejected') return 'bi-x-circle-fill';
    return 'bi-clock-history';
  }

  goBack(): void { this.router.navigate(['/member/cpd'], { queryParams: { tab: 'history' } }); }
}
