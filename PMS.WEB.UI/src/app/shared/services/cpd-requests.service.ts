import { Injectable }  from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable }  from 'rxjs';
import { environment } from '../../../environment/environment';

export interface CpdSubmission {
  id: number;
  user_id: number;
  full_name: string;
  membership_id: string;
  specialty?: string;
  email: string;
  title: string;
  category?: string;
  provider?: string;
  activity_date?: string;
  units: number;
  status: 'pending' | 'approved' | 'rejected';
  supporting_doc?: string;
  notes?: string;
  reviewed_by?: number;
  reviewed_at?: string;
  created_at: string;
}

@Injectable({ providedIn: 'root' })
export class CpdRequestsService {
  private base = `${environment.apiUrl}/cpd/submissions`;

  constructor(private http: HttpClient) {}

  getById(id: number): Observable<any> {
    return this.http.get<any>(`${this.base}/${id}`);
  }

  getAll(params: { status?: string; search?: string; page?: number; limit?: number } = {}): Observable<any> {
    let p = new HttpParams();
    if (params.status) p = p.set('status', params.status);
    if (params.search) p = p.set('search', params.search);
    if (params.page)   p = p.set('page',   String(params.page));
    if (params.limit)  p = p.set('limit',  String(params.limit));
    return this.http.get<any>(this.base, { params: p });
  }

  approve(id: number, notes?: string): Observable<any> {
    return this.http.put<any>(`${this.base}/${id}/review`, { status: 'approved', notes });
  }

  reject(id: number, notes: string): Observable<any> {
    return this.http.put<any>(`${this.base}/${id}/review`, { status: 'rejected', notes });
  }
}
