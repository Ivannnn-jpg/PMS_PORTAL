import { Component, OnInit, OnDestroy, Pipe, PipeTransform } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ElectionHistoryComponent } from './election-history/election-history.component';
import { ElectionService, Election, Position, Candidate } from '../../shared/services/election.service';
import { ToastService } from '../../shared/services/toast.service';
import { TokenService } from '../../shared/services/token.service';

@Pipe({ name: 'sortByVote', standalone: true })
export class SortByVotePipe implements PipeTransform {
  transform(candidates: any[]): any[] {
    return [...candidates].sort((a, b) => (b.votes ?? 0) - (a.votes ?? 0));
  }
}

@Component({
  selector: 'app-voting',
  standalone: true,
  imports: [CommonModule, SortByVotePipe, ElectionHistoryComponent],
  templateUrl: './voting.component.html',
  styleUrls: ['./voting.component.scss'],
})
export class VotingComponent implements OnInit, OnDestroy {
  isLoading = true;
  activeTab = 'ballot';
  timeRemaining = '—';
  private timerInterval: any;

  tabs = [
    { key: 'ballot', label: '📋 Ballot' },
    { key: 'results', label: '📊 Live Results' },
    { key: 'history', label: '🕐 History' },
  ];

  activeElection: (Election & { ballot?: any[] }) | null = null; // ballot enriched with frontend flags
  ballot: any[] = []; // positions with candidates having isSelected, votePercent, isLeading, initials, etc.

  // Computed properties from activeElection
  get hasLiveElection(): boolean { return !!this.activeElection; }
  get votescast(): number { return this.activeElection?.votes_cast ?? 0; }
  get votersCount(): number { return this.activeElection?.total_voters ?? 0; }
  get turnout(): number {
    if (!this.votersCount) return 0;
    return Math.round((this.votescast / this.votersCount) * 100);
  }

  currentMember: { isEligible: boolean; name: string; memberId: string; hasVoted: boolean; votedAt: string | null; ineligibleReason: string } = {
    isEligible: true,
    name: 'Member',
    memberId: '—',
    hasVoted: false,
    votedAt: null,
    ineligibleReason: ''
  };

  get selectedCount(): number {
    return this.ballot.filter(p => p.candidates.some((c: any) => c.isSelected)).length;
  }

  get allPositionsSelected(): boolean {
    return this.ballot.length > 0 && this.selectedCount === this.ballot.length;
  }

  isSubmitting = false;

  constructor(
    private electionService: ElectionService,
    private toast: ToastService,
    private tokenService: TokenService,
  ) {}

  ngOnInit(): void {
    // Load identity from stored token
    const user = this.tokenService.getUser<any>();
    if (user) {
      const fullName = [user.first_name, user.middle_name, user.last_name].filter(Boolean).join(' ');
      const memberId = user.user_id ? `PMS-${String(user.user_id).padStart(4, '0')}` : '—';
      this.currentMember = {
        ...this.currentMember,
        name: fullName || user.email || 'Member',
        memberId,
        isEligible: user.status === 'active',
        ineligibleReason: user.status !== 'active' ? 'Your membership is not active.' : '',
      };
    }

    this.electionService.getActive().subscribe({
      next: (res) => {
        this.activeElection = res.data;
        if (res.data) {
          this.ballot = this.enrichBallot(res.data.ballot ?? []);
          this.startTimer();
          this.currentMember.hasVoted = res.data.has_voted ?? false;
          if (this.currentMember.hasVoted) {
            this.currentMember.votedAt = new Date().toLocaleString();
          }
        }
        this.isLoading = false;
      },
      error: () => { this.isLoading = false; this.toast.show('Failed to load election data', 'danger'); }
    });
  }

  ngOnDestroy(): void {
    if (this.timerInterval) clearInterval(this.timerInterval);
  }

  private enrichBallot(positions: Position[]): any[] {
    return positions.map(pos => ({
      ...pos,
      max_votes: pos.max_votes, // keep original
      candidates: (pos.candidates || []).map(c => ({
        ...c,
        isSelected: false,
        initials: this.getInitials(c.name),
        specialty: c.specialty || 'General Medicine',
        track: c.track || 'General Track',
        votePercent: 0,
        isLeading: false,
      }))
    }));
  }

  private getInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  }

  private startTimer(): void {
    if (!this.activeElection) return;
    const end = new Date(this.activeElection.end_date);
    end.setHours(23, 59, 59, 999);

    const tick = () => {
      const diff = Math.max(0, end.getTime() - Date.now());
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      this.timeRemaining = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    };
    tick();
    this.timerInterval = setInterval(tick, 1000);
  }

  selectCandidate(position: any, candidate: any): void {
    if (this.currentMember.hasVoted) return;
    // Deselect other candidates in the same position
    position.candidates.forEach((c: any) => (c.isSelected = false));
    candidate.isSelected = true;
  }

  // Called from template to compute real-time vote percentages for results
  updateCandidateStats(): void {
    for (const position of this.ballot) {
      const totalVotes = position.candidates.reduce((sum: number, c: any) => sum + (c.votes ?? 0), 0);
      for (const candidate of position.candidates) {
        candidate.votePercent = totalVotes ? Math.round(((candidate.votes ?? 0) / totalVotes) * 100) : 0;
        const maxVotes = Math.max(...position.candidates.map((c: any) => c.votes ?? 0));
        candidate.isLeading = (candidate.votes ?? 0) === maxVotes && maxVotes > 0;
      }
    }
  }

  submitVote(): void {
    if (!this.allPositionsSelected || !this.activeElection) return;
    const votes = this.ballot.map(pos => {
      const selected = pos.candidates.find((c: any) => c.isSelected);
      return { position_id: pos.id, candidate_id: selected!.id };
    });
    this.isSubmitting = true;
    this.electionService.castVote(this.activeElection.id, { votes }).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.currentMember.hasVoted = true;
        this.currentMember.votedAt = new Date().toLocaleString();
        if (this.activeElection) {
          this.activeElection.has_voted = true;
          this.activeElection.votes_cast = (this.activeElection.votes_cast ?? 0) + 1;
        }
        this.toast.show('Your vote has been recorded!', 'success');
      },
      error: (err) => {
        this.isSubmitting = false;
        this.toast.show(err.error?.message || 'Failed to submit vote', 'danger');
      }
    });
  }
}