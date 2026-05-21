import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ElectionService, Election } from '../../../shared/services/election.service';

@Component({
  selector: 'app-election-history',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="history-wrap">
      <div class="history-loading" *ngIf="isLoading">
        <span class="spinner-sm"></span> Loading past elections…
      </div>

      <div class="history-empty" *ngIf="!isLoading && elections.length === 0">
        <i class="bi bi-inbox"></i>
        <p>No past elections found.</p>
      </div>

      <div class="history-card" *ngFor="let e of elections">
        <div class="hc-left">
          <div class="hc-title">{{ e.title }}</div>
          <div class="hc-meta">
            <span><i class="bi bi-calendar3"></i> {{ e.start_date | date:'MMM d, y' }} – {{ e.end_date | date:'MMM d, y' }}</span>
            <span *ngIf="e.votes_cast != null"><i class="bi bi-people"></i> {{ e.votes_cast }} voters</span>
          </div>
        </div>
        <div class="hc-right">
          <span class="hc-badge completed">Completed</span>
          <button class="btn-ghost" (click)="viewResults(e)">
            View Results <i class="bi bi-arrow-right"></i>
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .history-wrap { display: flex; flex-direction: column; gap: 14px; }

    .history-loading, .history-empty {
      text-align: center; padding: 32px; color: #7B9085;
      font-size: 14px;
    }
    .history-empty i { font-size: 36px; display: block; margin-bottom: 8px; }
    .spinner-sm {
      display: inline-block; width: 16px; height: 16px; border-radius: 50%;
      border: 2px solid #E2E8E6; border-top-color: #14362D;
      animation: spin .7s linear infinite; margin-right: 8px;
    }
    @keyframes spin { to { transform: rotate(360deg); } }

    .history-card {
      display: flex; justify-content: space-between; align-items: center;
      background: #fff; border: 1px solid #E2E8E6; border-radius: 14px;
      padding: 16px 20px; gap: 12px;
      transition: box-shadow 200ms ease;
    }
    .history-card:hover { box-shadow: 0 4px 12px rgba(0,0,0,.08); }

    .hc-title { font-size: 15px; font-weight: 600; color: #0F2018; margin-bottom: 4px; }
    .hc-meta  { font-size: 12px; color: #7B9085; display: flex; gap: 16px; flex-wrap: wrap; }
    .hc-meta span { display: flex; align-items: center; gap: 4px; }

    .hc-right { display: flex; align-items: center; gap: 12px; flex-shrink: 0; }
    .hc-badge {
      font-size: 11px; font-weight: 700; padding: 3px 12px; border-radius: 30px;
      text-transform: uppercase; letter-spacing: .3px;
    }
    .hc-badge.completed { background: #DCFCE7; color: #16A34A; }

    .btn-ghost {
      background: none; border: 1px solid #14362D; color: #14362D;
      padding: 6px 14px; border-radius: 8px; font-size: 12px; font-weight: 600;
      cursor: pointer; display: flex; align-items: center; gap: 6px;
      transition: 200ms ease;
    }
    .btn-ghost:hover { background: #14362D; color: #fff; }
  `]
})
export class ElectionHistoryComponent implements OnInit {
  elections: Election[] = [];
  isLoading = true;

  constructor(private electionService: ElectionService) {}

  ngOnInit(): void {
    this.electionService.getHistory().subscribe({
      next: (res) => {
        this.elections = (res.data ?? []).filter(e => e.status === 'closed');
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  viewResults(election: Election): void {
    this.electionService.getResults(election.id).subscribe({
      next: (res) => {
        const e = res.data;
        const lines = (e.ballot ?? []).map((pos: any) => {
          const winner = (pos.candidates ?? []).sort((a: any, b: any) => b.votes - a.votes)[0];
          return `${pos.name}: ${winner ? winner.name + ' (' + winner.votes + ' votes)' : 'No candidates'}`;
        });
        alert(`Results — ${e.title}\n\n${lines.join('\n') || 'No results yet.'}`);
      },
      error: () => alert('Could not load results for this election.')
    });
  }
}
