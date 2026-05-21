import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ToastService } from '../../../shared/services/toast.service';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import {
  MEDICAL_SPECIALTIES,
  Member,
  MemberForm,
  MembersService,
} from '../../../shared/services/member.service';
import { getAvatarByUserId, resolvePhotoUrl } from '../../../shared/services/profile.service';
import { ReputationService, LeaderboardEntry } from '../../../shared/services/reputation.service';

@Component({
  selector: 'app-members',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, ConfirmDialogComponent],
  templateUrl: './members.html',
  styleUrls: ['./members.css'],
})
export class MembersComponent implements OnInit, OnDestroy {
  members: Member[] = [];
  filteredMembers: Member[] = [];
  paginatedMembers: Member[] = [];
  distinctSpecialties: string[] = MEDICAL_SPECIALTIES;

  searchTerm = '';
  statusFilter = 'all';
  specialtyFilter = 'all';
  cpdFilter = 'all';
  healthFilter = 'all';

  currentPage = 1;
  pageSize = 10;
  totalPages = 1;

  showModal = false;
  isEdit = false;
  form: MemberForm = {};
  isSubmitting = false;
  formTouched = false;

  showConfirm = false;
  pendingDeleteId: number | null = null;

  // ── Bulk Select ─────────────────────────────────────────────────
  selectedIds = new Set<number>();
  isExporting = false;

  // ── View mode ────────────────────────────────────────────────────
  viewMode: 'grid' | 'list' = 'grid';

  // ── Reputation / Rankings ────────────────────────────────────────
  leaderboard: LeaderboardEntry[] = [];
  leaderboardMap = new Map<number, LeaderboardEntry>();
  qualifiedCount   = 0;
  unqualifiedCount = 0;

  readonly TIER_COLORS: Record<string, string> = {
    'Bronze':   '#CD7F32',
    'Silver':   '#94A3B8',
    'Gold':     '#D97706',
    'Platinum': '#7C3AED',
    'Diamond':  '#0EA5E9',
  };

  readonly TIER_ORDER: Record<string, number> = {
    'Bronze': 1, 'Silver': 2, 'Gold': 3, 'Platinum': 4, 'Diamond': 5,
  };

  // ── Analytics Modal ─────────────────────────────────────────────
  showAnalytics = false;
  analyticsTarget: Member | null = null;

  stats = {
    totalMembers: 0,
    activeMembers: 0,
    avgCpdCompletion: 0,
    specialtyCount: 0,
    activePercentage: 0,
  };

  // Extra computed stats
  onTrackCount  = 0;
  cautionCount  = 0;
  atRiskCount   = 0;

  constructor(
    private membersService: MembersService,
    private reputationService: ReputationService,
    private toast: ToastService,
    private router: Router,
  ) {}

  viewMember(member: Member): void {
    this.router.navigate(['/admin/members', member.user_id]);
  }

  ngOnInit(): void {
    this.loadMembers();
    this.loadLeaderboard();
  }

  ngOnDestroy(): void {}

  loadMembers(): void {
    this.membersService.getMembers().subscribe({
      next: (res) => {
        this.members = res.data || [];
        this.stats = this.membersService.calculateStats(this.members);
        this.recalcHealthCounts();
        this.applyFilters();
      },
      error: (err) => {
        this.toast.show('Failed to load members', 'danger');
        console.error(err);
      },
    });
  }

  recalcHealthCounts(): void {
    this.onTrackCount = this.members.filter(m => this.getCpdHealthLabel(m) === 'on-track').length;
    this.cautionCount  = this.members.filter(m => this.getCpdHealthLabel(m) === 'caution').length;
    this.atRiskCount   = this.members.filter(m => this.getCpdHealthLabel(m) === 'at-risk').length;
    this.recalcQualifiedCounts();
  }

  // ── Reputation helpers ───────────────────────────────────────────
  loadLeaderboard(): void {
    this.reputationService.getLeaderboard(500).subscribe({
      next: res => {
        this.leaderboard = res.data || [];
        this.leaderboardMap.clear();
        this.leaderboard.forEach(e => this.leaderboardMap.set(e.user_id, e));
        this.recalcQualifiedCounts();
      },
      error: () => { /* silently ignore — ranking is supplemental */ }
    });
  }

  recalcQualifiedCounts(): void {
    this.qualifiedCount   = this.members.filter(m => this.isQualified(m)).length;
    this.unqualifiedCount = this.members.length - this.qualifiedCount;
  }

  /** A member is "qualified" when they are active AND have met their CPD requirement (≥ 100%). */
  isQualified(member: Member): boolean {
    return member.status === 'active' && this.getCpdPercentage(member) >= 100;
  }

  getMemberRep(member: Member): LeaderboardEntry | null {
    return this.leaderboardMap.get(member.user_id) ?? null;
  }

  getTierColor(tier: string): string {
    return this.TIER_COLORS[tier] ?? '#7B9085';
  }

  applyFilters(): void {
    let filtered = [...this.members];
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(m =>
        m.first_name?.toLowerCase().includes(term) ||
        m.last_name?.toLowerCase().includes(term) ||
        m.middle_name?.toLowerCase().includes(term) ||
        m.license_number?.toLowerCase().includes(term) ||
        m.specialty?.toLowerCase().includes(term) ||
        m.email?.toLowerCase().includes(term)
      );
    }
    if (this.statusFilter !== 'all') filtered = filtered.filter(m => m.status === this.statusFilter);
    if (this.specialtyFilter !== 'all') filtered = filtered.filter(m => m.specialty === this.specialtyFilter);
    if (this.cpdFilter !== 'all') {
      filtered = filtered.filter(m => this.cpdFilter === 'complete'
        ? this.getCpdPercentage(m) >= 100
        : this.getCpdPercentage(m) < 100);
    }
    if (this.healthFilter !== 'all') {
      filtered = filtered.filter(m => this.getCpdHealthLabel(m) === this.healthFilter);
    }
    this.filteredMembers = filtered;
    this.totalPages = Math.ceil(this.filteredMembers.length / this.pageSize) || 1;
    this.currentPage = 1;
    this.selectedIds.clear();
    this.updatePaginatedMembers();
  }

  updatePaginatedMembers(): void {
    const start = (this.currentPage - 1) * this.pageSize;
    this.paginatedMembers = this.filteredMembers.slice(start, start + this.pageSize);
  }

  changePage(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    this.updatePaginatedMembers();
  }

  getCpdPercentage(member: Member): number {
    return this.membersService.getCpdPercentage(member);
  }

  /** Returns 'on-track' | 'caution' | 'at-risk' */
  getCpdHealthLabel(member: Member): string {
    const pct = this.getCpdPercentage(member);
    if (pct >= 75) return 'on-track';
    if (pct >= 50) return 'caution';
    return 'at-risk';
  }

  getMemberAvatar(member: Member): string | null {
    return resolvePhotoUrl(member.photo_url) ?? getAvatarByUserId(member.user_id);
  }

  getInitials(member: Member): string {
    const f = member.first_name?.[0] ?? '';
    const l = member.last_name?.[0] ?? '';
    return (f + l).toUpperCase() || '?';
  }

  getFullName(member: Member): string {
    return [member.first_name, member.middle_name, member.last_name].filter(Boolean).join(' ');
  }

  // ── Bulk Select ─────────────────────────────────────────────────
  get allPageSelected(): boolean {
    return this.paginatedMembers.length > 0 &&
           this.paginatedMembers.every(m => this.selectedIds.has(m.user_id));
  }

  toggleSelectAll(): void {
    if (this.allPageSelected) {
      this.paginatedMembers.forEach(m => this.selectedIds.delete(m.user_id));
    } else {
      this.paginatedMembers.forEach(m => this.selectedIds.add(m.user_id));
    }
  }

  toggleSelect(userId: number): void {
    this.selectedIds.has(userId) ? this.selectedIds.delete(userId) : this.selectedIds.add(userId);
  }

  clearSelection(): void { this.selectedIds.clear(); }

  // ── CSV Export ───────────────────────────────────────────────────
  exportCsv(subset: 'selected' | 'filtered' | 'all' = 'all'): void {
    let rows: Member[];
    if (subset === 'selected' && this.selectedIds.size > 0) {
      rows = this.members.filter(m => this.selectedIds.has(m.user_id));
    } else if (subset === 'filtered') {
      rows = this.filteredMembers;
    } else {
      rows = this.members;
    }

    this.isExporting = true;
    const headers = ['ID','First Name','Middle Name','Last Name','Email','Phone','License No','Specialty','CPD Earned','CPD Required','CPD %','CPD Health','Status','Joined'];
    const escape = (v: any): string => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const csvRows = [
      headers.join(','),
      ...rows.map(m => [
        m.user_id, m.first_name, m.middle_name ?? '', m.last_name, m.email,
        m.phone_number ?? '', m.license_number ?? '', m.specialty ?? '',
        m.cpd_points_earned ?? 0, m.cpd_required ?? 0,
        this.getCpdPercentage(m), this.getCpdHealthLabel(m), m.status,
        m.created_at ? new Date(m.created_at).toLocaleDateString() : ''
      ].map(escape).join(','))
    ];
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pms_members_${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    this.isExporting = false;
    this.toast.show(`Exported ${rows.length} member(s) to CSV`, 'success');
  }

  // ── Analytics Modal ─────────────────────────────────────────────
  openAnalytics(member: Member): void {
    this.analyticsTarget = member;
    this.showAnalytics = true;
  }
  closeAnalytics(): void { this.showAnalytics = false; this.analyticsTarget = null; }

  get analyticsCompliancePct(): number {
    return this.analyticsTarget ? this.getCpdPercentage(this.analyticsTarget) : 0;
  }

  get analyticsDaysLeft(): number {
    const deadline = new Date('2026-12-31');
    return Math.max(0, Math.ceil((deadline.getTime() - Date.now()) / 86_400_000));
  }

  isFormValid(): boolean {
    this.formTouched = true;
    if (this.isSubmitting) return false;
    if (!this.form.first_name?.trim()) return false;
    if (!this.form.last_name?.trim()) return false;
    if (!this.form.email?.trim()) return false;
    if (!this.isEdit && (!this.form.password?.trim() || this.form.password.length < 8)) return false;
    return true;
  }

  deleteMember(userId: number): void {
    if (!userId) return;
    this.pendingDeleteId = userId;
    this.showConfirm = true;
  }

  confirmDelete(): void {
    if (!this.pendingDeleteId) return;
    this.membersService.deleteMember(this.pendingDeleteId).subscribe({
      next: () => {
        this.toast.show('Member deactivated successfully', 'success');
        this.loadMembers();
      },
      error: (err) => {
        this.toast.show(err.error?.message || 'Failed to delete member', 'danger');
      },
    });
    this.pendingDeleteId = null;
    this.showConfirm = false;
  }

  cancelDelete(): void {
    this.pendingDeleteId = null;
    this.showConfirm = false;
  }
}