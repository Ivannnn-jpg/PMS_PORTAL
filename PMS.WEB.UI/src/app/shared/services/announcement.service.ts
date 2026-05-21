import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environment/environment';

export interface Announcement {
  id?: number;
  title: string;
  preview: string;
  full_content: string;
  priority: 'urgent' | 'high' | 'normal' | 'info';
  date: string;
  author: string;
  tags: string[];
  is_pinned: boolean;
  status: 'active' | 'inactive';
  audience?: 'all' | 'active' | 'new' | 'admin';
}

export interface AnnouncementListResponse {
  success: boolean;
  data: Announcement[];
  total: number;
  page: number;
  limit: number;
}

@Injectable({ providedIn: 'root' })
export class AnnouncementService {
  private base = `${environment.apiUrl}/announcements`;

  constructor(private http: HttpClient) {}

  // Admin: all announcements with filters
  getAll(params: { search?: string; priority?: string; status?: string; pinnedOnly?: boolean; page?: number; limit?: number } = {}): Observable<AnnouncementListResponse> {
    let p = new HttpParams();
    if (params.search)    p = p.set('search', params.search);
    if (params.priority)  p = p.set('priority', params.priority);
    if (params.status)    p = p.set('status', params.status);
    if (params.pinnedOnly) p = p.set('pinnedOnly', 'true');
    if (params.page)      p = p.set('page', String(params.page));
    if (params.limit)     p = p.set('limit', String(params.limit));
    return this.http.get<AnnouncementListResponse>(this.base, { params: p });
  }

  // Member: only active announcements
  getActive(): Observable<{ success: boolean; data: Announcement[] }> {
    return this.http.get<{ success: boolean; data: Announcement[] }>(`${this.base}/active`);
  }

  getById(id: number): Observable<{ success: boolean; data: Announcement }> {
    return this.http.get<{ success: boolean; data: Announcement }>(`${this.base}/${id}`);
  }

  create(data: Omit<Announcement, 'id'>): Observable<{ success: boolean; data: Announcement }> {
    return this.http.post<{ success: boolean; data: Announcement }>(this.base, data);
  }

  update(id: number, data: Announcement): Observable<{ success: boolean; data: Announcement }> {
    return this.http.put<{ success: boolean; data: Announcement }>(`${this.base}/${id}`, data);
  }

  togglePin(id: number): Observable<{ success: boolean; data: Announcement }> {
    return this.http.patch<{ success: boolean; data: Announcement }>(`${this.base}/${id}/pin`, {});
  }

  toggleStatus(id: number): Observable<{ success: boolean; data: Announcement }> {
    return this.http.patch<{ success: boolean; data: Announcement }>(`${this.base}/${id}/status`, {});
  }

  delete(id: number): Observable<{ success: boolean; message: string }> {
    return this.http.delete<{ success: boolean; message: string }>(`${this.base}/${id}`);
  }
}
