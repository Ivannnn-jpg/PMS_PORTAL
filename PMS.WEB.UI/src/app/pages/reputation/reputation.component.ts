import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { forkJoin, catchError, of } from 'rxjs';
import {
  ReputationService,
  MyReputation,
  LeaderboardEntry,
  Badge,
} from '../../shared/services/reputation.service';

type Tab = 'overview' | 'badges' | 'leaderboard' | 'history';

@Component({
  selector: 'app-reputation',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './reputation.component.html',
  styleUrls: ['./reputation.component.scss'],
})
export class ReputationComponent implements OnInit {
  activeTab: Tab = 'overview';

  reputation: MyReputation | null = null;
  allBadges: Badge[] = [];
  leaderboard: LeaderboardEntry[] = [];
  loading = true;
  error = '';

  readonly ACTION_LABELS: Record<string, string> = {
    event_attended: 'Event Attended',
    cpd_approved:   'CPD Approved',
    dues_paid:      'Dues Paid',
    mission_joined: 'Mission Joined',
  };

  readonly TIER_COLORS: Record<string, string> = {
    Legend:      '#fcd34d',
    Champion:    '#60a5fa',
    Achiever:    '#6ee7c0',
    Contributor: '#a78bfa',
    Newcomer:    '#9ca3af',
  };

  constructor(private reputationSvc: ReputationService) {}

  ngOnInit(): void {
    forkJoin({
      my:          this.reputationSvc.getMyReputation().pipe(catchError(() => of(null))),
      allBadges:   this.reputationSvc.getAllBadges().pipe(catchError(() => of(null))),
      leaderboard: this.reputationSvc.getLeaderboard(20).pipe(catchError(() => of(null))),
    }).subscribe({
      next: ({ my, allBadges, leaderboard }) => {
        if (my)          this.reputation  = my.data;
        if (allBadges)   this.allBadges   = allBadges.data;
        if (leaderboard) this.leaderboard = leaderboard.data;
        this.loading = false;
      },
      error: () => {
        this.error   = 'Failed to load reputation data.';
        this.loading = false;
      },
    });
  }

  setTab(tab: Tab) { this.activeTab = tab; }

  get earnedSlugs(): Set<string> {
    return new Set(this.reputation?.badges.map(b => b.slug) ?? []);
  }

  get tierColor(): string {
    return this.TIER_COLORS[this.reputation?.summary.tier ?? ''] ?? '#9ca3af';
  }

  get tierProgress(): number {
    const pts = this.reputation?.summary.total_points ?? 0;
    const thresholds = [0, 50, 100, 200, 500];
    for (let i = thresholds.length - 1; i >= 0; i--) {
      if (pts >= thresholds[i]) {
        const next = thresholds[i + 1];
        if (!next) return 100;
        return Math.round(((pts - thresholds[i]) / (next - thresholds[i])) * 100);
      }
    }
    return 0;
  }

  get nextTierLabel(): string {
    const tier = this.reputation?.summary.tier ?? 'Newcomer';
    const map: Record<string, string> = {
      Newcomer:    'Contributor',
      Contributor: 'Achiever',
      Achiever:    'Champion',
      Champion:    'Legend',
      Legend:      'Max Tier',
    };
    return map[tier] ?? 'Contributor';
  }

  get nextTierPoints(): number | null {
    const pts = this.reputation?.summary.total_points ?? 0;
    const thresholds = [50, 100, 200, 500];
    for (const t of thresholds) { if (pts < t) return t - pts; }
    return null;
  }

  badgesByCategory(category: string): Badge[] {
    return this.allBadges.filter(b => b.category === category);
  }

  readonly CATEGORIES = ['general', 'events', 'streaks', 'cpd', 'dues', 'missions', 'ranking'];
  readonly CATEGORY_LABELS: Record<string, string> = {
    general:  'General',
    events:   'Events',
    streaks:  'Streaks',
    cpd:      'CPD',
    dues:     'Dues',
    missions: 'Missions',
    ranking:  'Rankings',
  };

  actionLabel(action: string): string {
    return this.ACTION_LABELS[action] ?? action;
  }

  rankLabel(i: number): string {
    if (i === 0) return '🥇';
    if (i === 1) return '🥈';
    if (i === 2) return '🥉';
    return `#${i + 1}`;
  }
}
