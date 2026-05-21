// src/app/shared/services/cpd.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environment/environment';

// Used by dashboard (unchanged)
export interface CpdRecord {
  user_id: number;
  total_units: number;
  compliance_status: 'compliant' | 'non-compliant';
}

export interface CpdParticipation {
  id: number;
  cpd_activity_id: number;
  title: string;
  cpd_units: number;
  start_date: string;
  location: string;
  date_attended: string;
  attendance_status: string;
}

export interface CpdSubmitRequest {
  title: string;
  provider?: string;
  category?: string;
  activity_date?: string;
  units: number;
  supporting_doc?: string;
}

export interface CpdSubmission {
  id: number;
  title: string;
  provider?: string;
  category?: string;
  activity_date?: string;
  units: number;
  status: 'pending' | 'approved' | 'rejected';
  notes?: string;
  created_at: string;
}

// NEW: Combined history item for tracking component
export interface CpdHistoryItem {
  id: number;
  title: string;
  units: number;
  activity_date: string;
  source: 'participation' | 'submission';
  request_status?: 'pending' | 'approved' | 'rejected';
  provider?: string;
  category?: string;
  location?: string;
}

@Injectable({ providedIn: 'root' })
export class CpdService {
  private base = `${environment.apiUrl}/cpd`;

  constructor(private http: HttpClient) {}

  // Dashboard uses this – returns only participations (backend endpoint unchanged)
  getMyParticipation(): Observable<{ success: boolean; data: CpdParticipation[] }> {
    return this.http.get<{ success: boolean; data: CpdParticipation[] }>(`${this.base}/participation/my`);
  }

  // NEW: Tracking component uses this – returns combined history (participations + submissions)
  // Backend must provide this endpoint. If not, you can modify the existing one with a query param.
  getCpdHistory(): Observable<{ success: boolean; data: CpdHistoryItem[] }> {
    return this.http.get<{ success: boolean; data: CpdHistoryItem[] }>(`${this.base}/participation/history`);
  }

  // Other methods unchanged
  getMyRecord(): Observable<{ success: boolean; data: CpdRecord }> {
    return this.http.get<{ success: boolean; data: CpdRecord }>(`${this.base}/records/my`);
  }

  submitRequest(data: CpdSubmitRequest): Observable<{ success: boolean; message: string; id: number }> {
    return this.http.post<{ success: boolean; message: string; id: number }>(`${this.base}/submissions/request`, data);
  }

  getMySubmissions(): Observable<{ success: boolean; data: CpdSubmission[] }> {
    return this.http.get<{ success: boolean; data: CpdSubmission[] }>(`${this.base}/submissions/my`);
  }

  getRequirements(): Observable<{ success: boolean; data: { year: number; required_units: number }[] }> {
    return this.http.get<{ success: boolean; data: { year: number; required_units: number }[] }>(`${this.base}/requirements`);
  }
}