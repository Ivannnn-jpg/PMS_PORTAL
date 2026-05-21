import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environment/environment';

export interface DuesPayment {
  id: number;
  user_id: number;
  year: number;
  amount: number;
  method: 'gcash' | 'bank' | 'cash';
  reference_no: string | null;
  notes: string | null;
  status: 'pending' | 'verified' | 'rejected';
  submitted_at: string;
  verified_at: string | null;
  // joined from accounting_transactions
  accounting_tx_id: number | null;
  posted_date: string | null;
  posted_amount: number | null;
  full_name?: string;
  email?: string;
  membership_id?: string;
}

export interface DuesStatus {
  year: number;
  dues_amount: number;
  status: 'unpaid' | 'pending' | 'paid' | 'rejected';
  latest_payment: DuesPayment | null;
  history: DuesPayment[];
}

@Injectable({ providedIn: 'root' })
export class DuesService {
  private base = `${environment.apiUrl}/dues`;

  constructor(private http: HttpClient) {}

  getMyDues(): Observable<{ success: boolean; data: DuesStatus }> {
    return this.http.get<{ success: boolean; data: DuesStatus }>(`${this.base}/my`);
  }

  submitPayment(payload: { method: string; reference_no?: string; notes?: string }): Observable<{ success: boolean; message: string }> {
    return this.http.post<{ success: boolean; message: string }>(`${this.base}/pay`, payload);
  }

  // Admin
  getAllPayments(params?: { status?: string; year?: number }): Observable<{ success: boolean; data: any[] }> {
    const qs = new URLSearchParams();
    if (params?.status) qs.set('status', params.status);
    if (params?.year) qs.set('year', String(params.year));
    return this.http.get<{ success: boolean; data: any[] }>(`${this.base}?${qs}`);
  }

  verifyPayment(id: number, status: 'verified' | 'rejected'): Observable<{ success: boolean; message: string }> {
    return this.http.put<{ success: boolean; message: string }>(`${this.base}/${id}/verify`, { status });
  }

  fixPending(): Observable<{ success: boolean; message: string; fixed: number }> {
    return this.http.post<{ success: boolean; message: string; fixed: number }>(`${this.base}/fix-pending`, {});
  }
}
