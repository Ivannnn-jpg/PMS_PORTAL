import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environment/environment';

export interface Mission {
  id: number;
  title: string;
  description?: string;
  full_description?: string;
  type: 'medical_mission' | 'community_service' | 'awareness_drive';
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  mission_date: string;
  location?: string;
  organizer?: string;
  services?: string[];
  volunteers_target: number;
  patients_served: number;
  enrolled_count: number;
  is_enrolled?: boolean;
}

@Injectable({ providedIn: 'root' })
export class MissionService {
  private base = `${environment.apiUrl}/missions`;

  constructor(private http: HttpClient) {}

  getAll(params: { status?: string; type?: string } = {}): Observable<{ success: boolean; data: Mission[] }> {
    let p = new HttpParams();
    if (params.status) p = p.set('status', params.status);
    if (params.type)   p = p.set('type',   params.type);
    return this.http.get<{ success: boolean; data: Mission[] }>(this.base, { params: p });
  }

  getById(id: number): Observable<{ success: boolean; data: Mission }> {
    return this.http.get<{ success: boolean; data: Mission }>(`${this.base}/${id}`);
  }

  getMyEnrollments(): Observable<{ success: boolean; data: Mission[] }> {
    return this.http.get<{ success: boolean; data: Mission[] }>(`${this.base}/my`);
  }

  enroll(id: number): Observable<{ success: boolean; message: string }> {
    return this.http.post<{ success: boolean; message: string }>(`${this.base}/${id}/enroll`, {});
  }

  unenroll(id: number): Observable<{ success: boolean; message: string }> {
    return this.http.delete<{ success: boolean; message: string }>(`${this.base}/${id}/enroll`);
  }

  create(data: Partial<Mission>): Observable<{ success: boolean; id: number }> {
    return this.http.post<{ success: boolean; id: number }>(this.base, data);
  }

  update(id: number, data: Partial<Mission>): Observable<{ success: boolean; data: Mission }> {
    return this.http.put<{ success: boolean; data: Mission }>(`${this.base}/${id}`, data);
  }

  delete(id: number): Observable<{ success: boolean; message: string }> {
    return this.http.delete<{ success: boolean; message: string }>(`${this.base}/${id}`);
  }

  getVolunteers(id: number): Observable<{ success: boolean; data: any[] }> {
    return this.http.get<{ success: boolean; data: any[] }>(`${this.base}/${id}/volunteers`);
  }
}
