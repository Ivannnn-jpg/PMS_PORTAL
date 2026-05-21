import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { ApiService } from '../../../shared/services/api.service';
import { ToastService } from '../../../shared/services/toast.service';
import { resolvePhotoUrl, getAvatarByUserId } from '../../../shared/services/profile.service';

interface IdRequest {
  id: number;
  user_id: number;
  status: 'pending' | 'approved' | 'rejected';
  id_number: string | null;
  valid_from: string | null;
  valid_until: string | null;
  reject_reason: string | null;
  requested_at: string;
  reviewed_at: string | null;
  // joined from users
  first_name: string;
  last_name: string;
  middle_name: string | null;
  email: string;
  license_number: string | null;
  specialty: string | null;
  photo_url: string | null;
  phone_number: string | null;
  member_status: string;
  full_name: string;
  // local-only flag for renewal detection
  _isRenewal?: boolean;
}

@Component({
  selector: 'app-admin-digital-id',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './digital-id.component.html',
  styleUrls: ['./digital-id.component.scss'],
})
export class AdminDigitalIdComponent implements OnInit {
  requests: IdRequest[] = [];
  total = 0;
  isLoading = false;

  statusFilter = 'all';
  searchTerm = '';
  page = 1;
  pageSize = 20;

  // Detail panel
  selected: IdRequest | null = null;
  showRejectModal = false;
  rejectReason = '';
  isSubmitting = false;

  // Preview modal
  showPreview = false;
  previewReq: IdRequest | null = null;

  // ── History Modal ────────────────────────────────────────────────
  showHistory = false;
  historyRecords: IdRequest[] = [];
  historyLoading = false;
  historySearch = '';
  historyFilter: 'all' | 'approved' | 'rejected' | 'renewed' = 'all';

  get filteredHistoryRecords(): IdRequest[] {
    let records = this.historyRecords;
    if (this.historyFilter === 'approved') {
      records = records.filter(r => r.status === 'approved' && !r._isRenewal);
    } else if (this.historyFilter === 'rejected') {
      records = records.filter(r => r.status === 'rejected');
    } else if (this.historyFilter === 'renewed') {
      records = records.filter(r => r._isRenewal);
    }
    if (this.historySearch.trim()) {
      const term = this.historySearch.toLowerCase();
      records = records.filter(r =>
        r.first_name?.toLowerCase().includes(term) ||
        r.last_name?.toLowerCase().includes(term) ||
        r.email?.toLowerCase().includes(term) ||
        r.id_number?.toLowerCase().includes(term) ||
        r.license_number?.toLowerCase().includes(term)
      );
    }
    return records;
  }

  get historyApprovedCount(): number {
    return this.historyRecords.filter(r => r.status === 'approved' && !r._isRenewal).length;
  }
  get historyRejectedCount(): number {
    return this.historyRecords.filter(r => r.status === 'rejected').length;
  }
  get historyRenewedCount(): number {
    return this.historyRecords.filter(r => r._isRenewal).length;
  }

  constructor(private api: ApiService, private toast: ToastService) {}

  ngOnInit(): void { this.load(); }

  load(): void {
    this.isLoading = true;
    const params: any = { page: this.page, limit: this.pageSize };
    if (this.statusFilter !== 'all') params.status = this.statusFilter;
    if (this.searchTerm.trim()) params.search = this.searchTerm.trim();

    this.api.get('digital-id', params).subscribe({
      next: (res: any) => {
        this.requests = res.data || [];
        this.total = res.total || 0;
        this.isLoading = false;
      },
      error: () => { this.toast.show('Failed to load requests', 'danger'); this.isLoading = false; },
    });
  }

  onFilter(): void { this.page = 1; this.load(); }

  getAvatar(r: IdRequest): string | null {
    return resolvePhotoUrl(r.photo_url) || getAvatarByUserId(r.user_id);
  }
  getInitials(r: IdRequest): string {
    return ((r.first_name?.[0] ?? '') + (r.last_name?.[0] ?? '')).toUpperCase() || '?';
  }
  getFullName(r: IdRequest): string {
    return [r.first_name, r.middle_name, r.last_name].filter(Boolean).join(' ');
  }

  select(r: IdRequest): void { this.selected = r; }
  deselect(): void { this.selected = null; }

  openPreview(r: IdRequest): void { this.previewReq = r; this.showPreview = true; }
  closePreview(): void { this.showPreview = false; this.previewReq = null; }

  approve(r: IdRequest): void {
    if (this.isSubmitting) return;
    this.isSubmitting = true;
    this.api.put(`digital-id/${r.id}/approve`, {}).subscribe({
      next: (res: any) => {
        this.toast.show('Digital ID approved!', 'success');
        r.status = 'approved';
        r.id_number = res.idNumber;
        r.valid_from = res.validFrom;
        r.valid_until = res.validUntil;
        if (this.selected?.id === r.id) { this.selected = { ...r }; }
        this.isSubmitting = false;
      },
      error: (err: any) => {
        this.toast.show(err.error?.message || 'Approve failed', 'danger');
        this.isSubmitting = false;
      },
    });
  }

  openReject(r: IdRequest): void {
    this.selected = r;
    this.rejectReason = '';
    this.showRejectModal = true;
  }
  closeRejectModal(): void { this.showRejectModal = false; this.rejectReason = ''; }

  confirmReject(): void {
    if (!this.selected || !this.rejectReason.trim()) return;
    this.isSubmitting = true;
    this.api.put(`digital-id/${this.selected.id}/reject`, { reason: this.rejectReason }).subscribe({
      next: () => {
        this.toast.show('Request rejected', 'warning');
        if (this.selected) {
          this.selected.status = 'rejected';
          this.selected.reject_reason = this.rejectReason;
        }
        this.showRejectModal = false;
        this.rejectReason = '';
        this.isSubmitting = false;
        this.load();
      },
      error: (err: any) => {
        this.toast.show(err.error?.message || 'Reject failed', 'danger');
        this.isSubmitting = false;
      },
    });
  }

  // ── History Methods ──────────────────────────────────────────────
  openHistory(): void {
    this.showHistory = true;
    this.historyFilter = 'all';
    this.historySearch = '';
    if (this.historyRecords.length === 0) {
      this.loadHistory();
    }
  }

  closeHistory(): void {
    this.showHistory = false;
  }

  loadHistory(): void {
    this.historyLoading = true;
    forkJoin({
      approved: this.api.get('digital-id', { status: 'approved', limit: 200 }),
      rejected: this.api.get('digital-id', { status: 'rejected', limit: 200 }),
    }).subscribe({
      next: (res: any) => {
        const approved: IdRequest[] = res.approved?.data || [];
        const rejected: IdRequest[] = res.rejected?.data || [];

        // Detect renewals: any user_id appearing more than once in approved records
        const approvalsByUser = new Map<number, IdRequest[]>();
        approved.forEach(r => {
          const existing = approvalsByUser.get(r.user_id) || [];
          existing.push(r);
          approvalsByUser.set(r.user_id, existing);
        });
        // Sort each user's approvals by reviewed_at ASC; mark all but first as renewals
        approved.forEach(r => {
          const userRecords = approvalsByUser.get(r.user_id)!;
          if (userRecords.length > 1) {
            userRecords.sort((a, b) =>
              new Date(a.reviewed_at || a.requested_at).getTime() -
              new Date(b.reviewed_at || b.requested_at).getTime()
            );
            // First approval is the original; the rest are renewals
            userRecords.slice(1).forEach(rec => { rec._isRenewal = true; });
          }
        });

        // Merge and sort by reviewed_at DESC (fall back to requested_at)
        const all = [...approved, ...rejected].sort((a, b) =>
          new Date(b.reviewed_at || b.requested_at).getTime() -
          new Date(a.reviewed_at || a.requested_at).getTime()
        );
        this.historyRecords = all;
        this.historyLoading = false;
      },
      error: () => {
        this.toast.show('Failed to load history', 'danger');
        this.historyLoading = false;
      },
    });
  }

  refreshHistory(): void {
    this.historyRecords = [];
    this.loadHistory();
  }

  getHistoryActionLabel(r: IdRequest): string {
    if (r._isRenewal) return 'Renewed';
    if (r.status === 'approved') return 'Approved';
    return 'Rejected';
  }

  getHistoryActionClass(r: IdRequest): string {
    if (r._isRenewal) return 'action-renewed';
    if (r.status === 'approved') return 'action-approved';
    return 'action-rejected';
  }

  get totalPages(): number { return Math.ceil(this.total / this.pageSize) || 1; }
  prevPage(): void { if (this.page > 1) { this.page--; this.load(); } }
  nextPage(): void { if (this.page < this.totalPages) { this.page++; this.load(); } }

  get pendingCount(): number { return this.requests.filter(r => r.status === 'pending').length; }
  get approvedCount(): number { return this.requests.filter(r => r.status === 'approved').length; }
  get rejectedCount(): number { return this.requests.filter(r => r.status === 'rejected').length; }
}
