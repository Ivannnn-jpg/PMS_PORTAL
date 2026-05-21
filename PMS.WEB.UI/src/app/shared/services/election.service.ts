import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environment/environment';

export interface Candidate {
  id: number;
  position_id: number;
  name: string;
  specialty?: string;
  track?: string;
  bio?: string;
  photo_url?: string;
  votes: number;
}

export interface Position {
  id: number;
  election_id: number;
  name: string;
  max_votes: number;
  candidates: Candidate[];
}

export interface Election {
  id: number;
  title: string;
  description?: string;
  start_date: string;
  end_date: string;
  status: 'draft' | 'active' | 'closed';
  ballot?: Position[];
  has_voted?: boolean;
  votes_cast?: number;
  total_voters?: number;
}

export interface VotePayload {
  votes: { position_id: number; candidate_id: number }[];
}

@Injectable({ providedIn: 'root' })
export class ElectionService {
  private base = `${environment.apiUrl}/elections`;

  constructor(private http: HttpClient) {}

  getActive(): Observable<{ success: boolean; data: Election | null }> {
    return this.http.get<{ success: boolean; data: Election | null }>(`${this.base}/active`);
  }

  getHistory(): Observable<{ success: boolean; data: Election[] }> {
    return this.http.get<{ success: boolean; data: Election[] }>(`${this.base}/history`);
  }

  getResults(id: number): Observable<{ success: boolean; data: Election }> {
    return this.http.get<{ success: boolean; data: Election }>(`${this.base}/${id}/results`);
  }

  castVote(electionId: number, payload: VotePayload): Observable<{ success: boolean; message: string }> {
    return this.http.post<{ success: boolean; message: string }>(`${this.base}/${electionId}/vote`, payload);
  }

  getAll(): Observable<{ success: boolean; data: Election[] }> {
    return this.http.get<{ success: boolean; data: Election[] }>(this.base);
  }

  create(data: Partial<Election>): Observable<{ success: boolean; id: number }> {
    return this.http.post<{ success: boolean; id: number }>(this.base, data);
  }

  setStatus(id: number, status: string): Observable<{ success: boolean; message: string }> {
    return this.http.put<{ success: boolean; message: string }>(`${this.base}/${id}/status`, { status });
  }

  addPosition(electionId: number, data: { name: string; max_votes?: number; sort_order?: number }): Observable<{ success: boolean; id: number }> {
    return this.http.post<{ success: boolean; id: number }>(`${this.base}/${electionId}/positions`, data);
  }

  addCandidate(positionId: number, data: Partial<Candidate>): Observable<{ success: boolean; id: number }> {
    return this.http.post<{ success: boolean; id: number }>(`${this.base}/positions/${positionId}/candidates`, data);
  }

  delete(id: number): Observable<{ success: boolean; message: string }> {
    return this.http.delete<{ success: boolean; message: string }>(`${this.base}/${id}`);
  }
}
