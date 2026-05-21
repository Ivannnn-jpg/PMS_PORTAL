import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ElectionService, Election } from '../../../shared/services/election.service';
import { ToastService } from '../../../shared/services/toast.service';

@Component({
  selector: 'app-elections',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './elections.html',
  styleUrls: ['./elections.css']
})
export class ElectionsComponent implements OnInit, OnDestroy {
  isLoading = true;
  isSaving = false;

  elections: any[] = [];
  searchTerm = '';
  currentPage = 1;
  pageSize = 5;

  summaryStats = [
    { label: 'Active Elections',  value: 0, icon: 'bi bi-calendar-check', color: '#14362D' },
    { label: 'Total Voters',      value: 0, icon: 'bi bi-people',          color: '#2C5F53' },
    { label: 'Avg. Turnout',      value: '0%', icon: 'bi bi-graph-up',     color: '#E8A735' },
    { label: 'Total Candidates',  value: 0, icon: 'bi bi-person-badge',    color: '#1B7C5E' },
  ];

  showModal = false;
  isEdit = false;
  editId: number | null = null;
  form: any = { title: '', start_date: '', end_date: '', positions: [] };

  showResultsModal = false;
  results: any[] = [];
  selectedElection: any = null;
  isRefreshingResults = false;
  private resultsPollTimer: any = null;

  showConfirm = false;
  pendingStatusChange: { id: number; status: string } | null = null;

  constructor(
    private electionService: ElectionService,
    private toast: ToastService,
    private router: Router,
  ) {}

  ngOnInit(): void { this.loadElections(); }

  ngOnDestroy(): void { this.stopResultsPoll(); }

  loadElections(): void {
    this.isLoading = true;
    this.electionService.getAll().subscribe({
      next: (res) => {
        this.elections = res.data;
        this.isLoading = false;
        this.updateStats();
      },
      error: () => { this.toast.show('Failed to load elections', 'danger'); this.isLoading = false; }
    });
  }

  updateStats(): void {
    const active = this.elections.filter(e => e.status === 'active').length;
    const totalVoters = this.elections.reduce((s, e) => s + (e.total_voters ?? 0), 0);
    const avgTurnout = this.elections.length
      ? Math.round(this.elections.reduce((s, e) => {
          const pct = e.total_voters ? ((e.votes_cast ?? 0) / e.total_voters) * 100 : 0;
          return s + pct;
        }, 0) / this.elections.length)
      : 0;
    this.summaryStats[0].value = active;
    this.summaryStats[1].value = totalVoters;
    this.summaryStats[2].value = avgTurnout + '%';
    this.summaryStats[3].value = 0;
  }

  get filteredElections(): any[] {
    const q = this.searchTerm.toLowerCase();
    return this.elections.filter(e => e.title.toLowerCase().includes(q));
  }

  get paginatedElections(): any[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredElections.slice(start, start + this.pageSize);
  }

  get totalPages(): number { return Math.max(1, Math.ceil(this.filteredElections.length / this.pageSize)); }

  changePage(p: number): void { this.currentPage = p; }

  getTurnout(e: any): number {
    if (!e.total_voters) return 0;
    return Math.round(((e.votes_cast ?? 0) / e.total_voters) * 100);
  }

  openModal(election?: any): void {
    if (election) {
      this.router.navigate(['/admin/elections', election.id, 'edit'], { state: { election } });
    } else {
      this.router.navigate(['/admin/elections/new']);
    }
  }

  closeModal(): void { this.showModal = false; }

  addPosition(): void { this.form.positions.push({ name: '', candidates: [{ name: '', specialty: '' }] }); }
  removePosition(i: number): void { this.form.positions.splice(i, 1); }
  addCandidate(pi: number): void { this.form.positions[pi].candidates.push({ name: '', specialty: '' }); }
  removeCandidate(pi: number, ci: number): void { this.form.positions[pi].candidates.splice(ci, 1); }

  saveElection(): void {
    if (!this.form.title || !this.form.start_date || !this.form.end_date) {
      this.toast.show('Title, start date and end date are required', 'danger'); return;
    }
    this.isSaving = true;

    if (this.isEdit && this.editId) {
      this.electionService.setStatus(this.editId, 'draft').subscribe({
        next: () => { this.isSaving = false; this.closeModal(); this.loadElections(); this.toast.show('Election updated', 'success'); },
        error: (err) => { this.isSaving = false; this.toast.show(err.error?.message || 'Failed', 'danger'); }
      });
      return;
    }

    this.electionService.create(this.form).subscribe({
      next: async (res) => {
        const electionId = res.id;
        for (const pos of this.form.positions) {
          if (!pos.name) continue;
          const posRes = await this.electionService.addPosition(electionId, { name: pos.name, max_votes: 1, sort_order: 0 }).toPromise();
          const posId = (posRes as any).id;
          for (const cand of pos.candidates) {
            if (!cand.name) continue;
            await this.electionService.addCandidate(posId, cand).toPromise();
          }
        }
        this.isSaving = false;
        this.closeModal();
        this.loadElections();
        this.toast.show('Election created', 'success');
      },
      error: (err) => { this.isSaving = false; this.toast.show(err.error?.message || 'Failed to create', 'danger'); }
    });
  }

  toggleStatus(election: any): void {
    const newStatus = election.status === 'active' ? 'closed' : 'active';
    this.pendingStatusChange = { id: election.id, status: newStatus };
    this.showConfirm = true;
  }

  confirmStatusChange(): void {
    if (!this.pendingStatusChange) return;
    const { id, status } = this.pendingStatusChange;
    this.electionService.setStatus(id, status).subscribe({
      next: () => {
        this.loadElections();
        this.toast.show(`Election ${status}`, status === 'active' ? 'success' : 'info');
        this.showConfirm = false;
        this.pendingStatusChange = null;
      },
      error: (err) => { this.toast.show(err.error?.message || 'Failed', 'danger'); this.showConfirm = false; }
    });
  }

  cancelConfirm(): void { this.showConfirm = false; this.pendingStatusChange = null; }

  viewResults(election: any): void {
    this.selectedElection = election;
    this.fetchResults(election.id);
    this.showResultsModal = true;
    // Auto-refresh every 15s if election is active
    if (election.status === 'active') {
      this.startResultsPoll(election.id);
    }
  }

  private fetchResults(electionId: number): void {
    this.isRefreshingResults = true;
    this.electionService.getResults(electionId).subscribe({
      next: (res) => {
        const positions: any[] = res.data?.ballot ?? [];
        this.results = positions.map((pos: any) => {
          const total = pos.candidates?.reduce((s: number, c: any) => s + (c.votes ?? 0), 0) ?? 0;
          return {
            ...pos,
            candidates: (pos.candidates ?? []).map((c: any) => ({
              ...c,
              percentage: total ? +((c.votes ?? 0) / total * 100).toFixed(1) : 0,
              isWinner: total > 0 && (c.votes ?? 0) === Math.max(...pos.candidates.map((x: any) => x.votes ?? 0)),
            })),
            totalVotes: total,
          };
        });
        this.isRefreshingResults = false;
      },
      error: () => { this.toast.show('Failed to load results', 'danger'); this.isRefreshingResults = false; }
    });
  }

  private startResultsPoll(electionId: number): void {
    this.stopResultsPoll();
    this.resultsPollTimer = setInterval(() => {
      if (this.showResultsModal) {
        this.fetchResults(electionId);
      }
    }, 15_000);
  }

  private stopResultsPoll(): void {
    if (this.resultsPollTimer) {
      clearInterval(this.resultsPollTimer);
      this.resultsPollTimer = null;
    }
  }

  closeResultsModal(): void {
    this.stopResultsPoll();
    this.showResultsModal = false;
    this.results = [];
  }

  confirmDelete(id: number): void {
    if (!confirm('Delete this election permanently?')) return;
    this.electionService.delete(id).subscribe({
      next: () => { this.loadElections(); this.toast.show('Election deleted', 'success'); },
      error: () => this.toast.show('Failed to delete election', 'danger')
    });
  }

  getStatusClass(status: string): string {
    return { active: 'badge-active', closed: 'badge-closed', draft: 'badge-draft' }[status] ?? 'badge-draft';
  }
}
