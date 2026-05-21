import { Injectable }  from '@angular/core';
import { HttpClient }  from '@angular/common/http';
import { Observable }  from 'rxjs';
import { environment } from '../../../environment/environment';

export interface DashboardStats {
  totalMembers: number;
  activeMembers: number;
  pendingCpd: number;
  activeEvents: number;
  totalIncome: number;
}

export interface GrowthPoint { month: string; count: number; }
export interface RevenuePoint { month: string; revenue: number; }
export interface RecentMember { full_name: string; membership_id: string; email: string; status: string; created_at: string; }
export interface ActivityEntry { action: string; timestamp: string; email: string; }

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private base = `${environment.apiUrl}/dashboard`;

  constructor(private http: HttpClient) {}

  getStats(): Observable<{ success: boolean; data: DashboardStats }>               { return this.http.get<any>(`${this.base}/stats`); }
  getMembershipGrowth(): Observable<{ success: boolean; data: GrowthPoint[] }>     { return this.http.get<any>(`${this.base}/growth`); }
  getRevenueByMonth(): Observable<{ success: boolean; data: RevenuePoint[] }>      { return this.http.get<any>(`${this.base}/revenue`); }
  getRecentMembers(): Observable<{ success: boolean; data: RecentMember[] }>       { return this.http.get<any>(`${this.base}/members`); }
  getRecentActivity(): Observable<{ success: boolean; data: ActivityEntry[] }>     { return this.http.get<any>(`${this.base}/activity`); }
}
