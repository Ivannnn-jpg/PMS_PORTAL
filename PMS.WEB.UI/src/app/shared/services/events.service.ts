import { Injectable }  from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable }  from 'rxjs';
import { environment } from '../../../environment/environment';

export interface PmsEvent {
  id: number;
  title: string;
  description?: string;
  event_date: string;
  event_time?: string;
  location?: string;
  max_slots?: number;
  cpd_units: number;
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  created_by?: number;
  enrolled?: number;
}

export interface EventForm {
  id?: number;
  title: string;
  description?: string;
  event_date: string;
  event_time?: string;
  location?: string;
  max_slots?: number;
  cpd_units?: number;
  status?: string;
}

@Injectable({ providedIn: 'root' })
export class EventsService {
  private base = `${environment.apiUrl}/events`;

  constructor(private http: HttpClient) {}

  getAll(params: { search?: string; status?: string; page?: number; limit?: number } = {}): Observable<any> {
    let p = new HttpParams();
    if (params.search) p = p.set('search', params.search);
    if (params.status) p = p.set('status', params.status);
    if (params.page)   p = p.set('page',   String(params.page));
    if (params.limit)  p = p.set('limit',  String(params.limit));
    return this.http.get<any>(this.base, { params: p });
  }

  getById(id: number): Observable<any>       { return this.http.get<any>(`${this.base}/${id}`); }
  create(data: EventForm): Observable<any>   { return this.http.post<any>(this.base, data); }
  update(id: number, data: EventForm): Observable<any> { return this.http.put<any>(`${this.base}/${id}`, data); }
  delete(id: number): Observable<any>        { return this.http.delete<any>(`${this.base}/${id}`); }
}
