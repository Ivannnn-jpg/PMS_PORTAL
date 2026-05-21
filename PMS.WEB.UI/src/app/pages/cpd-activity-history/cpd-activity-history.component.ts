// src/app/pages/cpd-activity-history/cpd-activity-history.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { CpdService, CpdHistoryItem } from '../../shared/services/cpd.service';

@Component({
  selector: 'app-cpd-activity-history',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './cpd-activity-history.component.html',
  styleUrls: ['./cpd-activity-history.component.scss'],
})
export class CpdActivityHistoryComponent implements OnInit {
  isLoading = true;
  historyItems: CpdHistoryItem[] = [];
  required = 45;
  searchTerm = '';
  sourceFilter: 'all' | 'participation' | 'submission' = 'all';
  statusFilter: 'all' | 'pending' | 'approved' | 'rejected' = 'all';

  get totalEarned(): number {
    return this.historyItems
      .filter(item =>
        item.source === 'participation' ||
        (item.source === 'submission' && item.request_status === 'approved')
      )
      .reduce((sum, item) => sum + item.units, 0);
  }

  get remaining(): number {
    return Math.max(0, this.required - this.totalEarned);
  }

  get compliance(): number {
    if (this.required === 0) return 100;
    return Math.round((this.totalEarned / this.required) * 100);
  }

  get percentComplete(): number {
    return Math.min(100, (this.totalEarned / this.required) * 100);
  }

  get filteredItems(): CpdHistoryItem[] {
    let items = this.historyItems;

    if (this.sourceFilter !== 'all') {
      items = items.filter(i => i.source === this.sourceFilter);
    }

    if (this.statusFilter !== 'all') {
      items = items.filter(i =>
        i.source === 'submission' && i.request_status === this.statusFilter
      );
    }

    if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase();
      items = items.filter(i =>
        i.title.toLowerCase().includes(term) ||
        (i.provider && i.provider.toLowerCase().includes(term)) ||
        (i.category && i.category.toLowerCase().includes(term))
      );
    }

    return items;
  }

  constructor(private cpdService: CpdService, private router: Router) {}

  viewDetail(item: CpdHistoryItem): void {
    this.router.navigate(['/member/cpd/history', item.id], { state: { item } });
  }

  ngOnInit(): void {
    forkJoin({
      history: this.cpdService.getCpdHistory(),
      requirements: this.cpdService.getRequirements(),
    }).subscribe({
      next: ({ history, requirements }) => {
        this.historyItems = history.data;
        const currentYear = new Date().getFullYear();
        const req = requirements.data.find((r: any) => r.year === currentYear);
        if (req) this.required = req.required_units;
        this.isLoading = false;
      },
      error: () => { this.isLoading = false; },
    });
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.sourceFilter = 'all';
    this.statusFilter = 'all';
  }

  getItemIcon(item: CpdHistoryItem): string {
    if (item.source === 'participation') return 'bi-patch-check-fill';
    if (item.request_status === 'approved') return 'bi-check-circle-fill';
    if (item.request_status === 'rejected') return 'bi-x-circle-fill';
    return 'bi-clock-history';
  }

  getItemIconClass(item: CpdHistoryItem): string {
    if (item.source === 'participation') return 'icon-event';
    if (item.request_status === 'approved') return 'icon-approved';
    if (item.request_status === 'rejected') return 'icon-rejected';
    return 'icon-pending';
  }
}
