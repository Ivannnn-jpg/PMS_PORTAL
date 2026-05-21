import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Subject, debounceTime, takeUntil, forkJoin } from 'rxjs';
import { ToastService } from '../../../shared/services/toast.service';
import { CpdRequestsService, CpdSubmission } from '../../../shared/services/cpd-requests.service';

interface FilterState {
  status: string;
  search: string;
  page: number;
  limit: number;
}

@Component({
  selector: 'app-cpd-requests',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './cpd-requests.html',
  styleUrls: ['./cpd-requests.css'],
})
export class CpdRequestsComponent implements OnInit, OnDestroy {
  requests: CpdSubmission[] = [];
  isLoading = false;
  processingId: number | null = null;

  filters: FilterState = {
    status: 'all',
    search: '',
    page: 1,
    limit: 10
  };

  totalCount = 0;
  totalPages = 1;

  private searchSubject = new Subject<string>();
  private destroy$ = new Subject<void>();

  statsCards = [
    { label: 'Total', value: 0, icon: 'bi-files', color: '#14362D' },
    { label: 'Pending', value: 0, icon: 'bi-hourglass-split', color: '#F59E0B' },
    { label: 'Approved', value: 0, icon: 'bi-check-circle', color: '#10B981' },
    { label: 'Rejected', value: 0, icon: 'bi-x-circle', color: '#DC2626' }
  ];

  selectedIds = new Set<number>();

  showDetailsModal = false;
  selectedRequest: CpdSubmission | null = null;
  showRejectModal = false;
  rejectNotes = '';
  pendingRejectId: number | null = null;

  constructor(
    private cpdSvc: CpdRequestsService,
    private toast: ToastService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadRequests();
    this.setupSearchDebounce();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private setupSearchDebounce(): void {
    this.searchSubject
      .pipe(debounceTime(400), takeUntil(this.destroy$))
      .subscribe(() => {
        this.filters.page = 1;
        this.loadRequests();
      });
  }

  onSearchChange(): void {
    this.searchSubject.next(this.filters.search);
  }

  onFilterChange(): void {
    this.filters.page = 1;
    this.loadRequests();
  }

  resetFilters(): void {
    this.filters = { status: 'all', search: '', page: 1, limit: 10 };
    this.loadRequests();
  }

  changePage(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.filters.page = page;
    this.loadRequests();
  }

  loadRequests(): void {
    this.isLoading = true;
    this.cpdSvc.getAll(this.filters).subscribe({
      next: (res) => {
        this.requests = res.data || [];
        this.totalCount = res.total || 0;
        this.totalPages = Math.ceil(this.totalCount / this.filters.limit);
        this.updateStats(res);
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to load CPD requests:', err);
        this.toast.show('Failed to load CPD requests', 'danger');
        this.isLoading = false;
      }
    });
  }

  private updateStats(res: any): void {
    // Use totals from API response if available, otherwise compute from current page
    this.statsCards[0].value = res.total || this.totalCount;
    this.statsCards[1].value = res.pendingCount ?? this.requests.filter(r => r.status === 'pending').length;
    this.statsCards[2].value = res.approvedCount ?? this.requests.filter(r => r.status === 'approved').length;
    this.statsCards[3].value = res.rejectedCount ?? this.requests.filter(r => r.status === 'rejected').length;
  }

  approve(id: number): void {
    this.processingId = id;
    this.cpdSvc.approve(id).subscribe({
      next: () => {
        this.toast.show('CPD request approved', 'success');
        this.processingId = null;
        this.loadRequests();
        if (this.selectedRequest?.id === id) this.closeDetailsModal();
      },
      error: (err) => {
        console.error('Approve error:', err);
        this.toast.show(err.error?.message || 'Failed to approve', 'danger');
        this.processingId = null;
      }
    });
  }

  openRejectModal(id: number): void {
    this.pendingRejectId = id;
    this.rejectNotes = '';
    this.showRejectModal = true;
  }

  confirmReject(): void {
    if (!this.pendingRejectId || !this.rejectNotes.trim()) {
      this.toast.show('Please provide rejection notes', 'warning');
      return;
    }
    this.processingId = this.pendingRejectId;
    this.cpdSvc.reject(this.pendingRejectId, this.rejectNotes.trim()).subscribe({
      next: () => {
        this.toast.show('CPD request rejected', 'info');
        this.processingId = null;
        this.showRejectModal = false;
        this.pendingRejectId = null;
        this.loadRequests();
        if (this.selectedRequest?.id === this.pendingRejectId) this.closeDetailsModal();
      },
      error: (err) => {
        console.error('Reject error:', err);
        this.toast.show(err.error?.message || 'Failed to reject', 'danger');
        this.processingId = null;
      }
    });
  }

  cancelReject(): void {
    this.showRejectModal = false;
    this.pendingRejectId = null;
  }

  bulkApprove(): void {
    const ids = Array.from(this.selectedIds);
    if (ids.length === 0) return;
    this.isLoading = true; // optional: show loading indicator for bulk action
    const approvals = ids.map(id => this.cpdSvc.approve(id));
    forkJoin(approvals).subscribe({
      next: () => {
        this.toast.show(`Successfully approved ${ids.length} request(s)`, 'success');
        this.selectedIds.clear();
        this.loadRequests();
      },
      error: (err) => {
        console.error('Bulk approve error:', err);
        this.toast.show('Some requests failed to approve', 'warning');
        this.loadRequests();
      }
    });
  }

  toggleSelectAll(): void {
    const allIds = this.requests.map(r => r.id);
    if (this.selectedIds.size === this.requests.length) {
      this.selectedIds.clear();
    } else {
      allIds.forEach(id => this.selectedIds.add(id));
    }
  }

  toggleSelect(id: number): void {
    if (this.selectedIds.has(id)) {
      this.selectedIds.delete(id);
    } else {
      this.selectedIds.add(id);
    }
  }

  isAllSelected(): boolean {
    return this.requests.length > 0 && this.selectedIds.size === this.requests.length;
  }

  openDetailsModal(req: CpdSubmission): void {
    this.router.navigate(['/admin/cpd-requests', req.id], { state: { request: req } });
  }

  closeDetailsModal(): void {
    this.showDetailsModal = false;
    this.selectedRequest = null;
  }

  closeDetailsModalOnBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.closeDetailsModal();
  }
}