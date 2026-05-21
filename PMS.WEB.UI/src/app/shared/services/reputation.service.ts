import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environment/environment';

export interface ReputationSummary {
  user_id: number;
  total_points: number;
  event_streak: number;
  longest_streak: number;
  tier: string;
  rank_position: number | null;
  last_updated: string;
}

export interface Badge {
  slug: string;
  label: string;
  description: string;
  icon: string;
  color: string;
  category: string;
  earned_at?: string;
}

export interface LedgerEntry {
  id: number;
  action: string;
  points: number;
  ref_id: number | null;
  note: string | null;
  created_at: string;
}

export interface LeaderboardEntry {
  user_id: number;
  full_name: string;
  specialty: string | null;
  avatar_url: string | null;
  total_points: number;
  event_streak: number;
  tier: string;
  rank_position: number;
}

export interface MyReputation {
  summary: ReputationSummary;
  badges: Badge[];
  ledger: LedgerEntry[];
}

@Injectable({ providedIn: 'root' })
export class ReputationService {
  private base = `${environment.apiUrl}/reputation`;

  constructor(private http: HttpClient) {}

  getMyReputation(): Observable<{ success: boolean; data: MyReputation }> {
    return this.http.get<{ success: boolean; data: MyReputation }>(`${this.base}/my`);
  }

  getLeaderboard(limit = 20): Observable<{ success: boolean; data: LeaderboardEntry[] }> {
    const params = new HttpParams().set('limit', String(limit));
    return this.http.get<{ success: boolean; data: LeaderboardEntry[] }>(`${this.base}/leaderboard`, { params });
  }

  getAllBadges(): Observable<{ success: boolean; data: Badge[] }> {
    return this.http.get<{ success: boolean; data: Badge[] }>(`${this.base}/badges`);
  }
}
