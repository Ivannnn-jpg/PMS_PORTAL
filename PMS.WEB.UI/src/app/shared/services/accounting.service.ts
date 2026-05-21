import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environment/environment';

export interface Transaction {
  id?: number;
  transaction_date: string;
  description: string;
  category: string;
  type: 'income' | 'expense';
  amount: number;
  reference_no?: string;
  recorded_by?: string;
}

export interface AccountingSummary {
  income: number;
  expenses: number;
  balance: number;
  dues_collected: number;
  total_members: number;
  paid_members: number;
}

export interface MonthlyData {
  month: number;
  income: number;
  expenses: number;
}

@Injectable({ providedIn: 'root' })
export class AccountingService {
  private apiUrl = `${environment.apiUrl}/accounting`;

  constructor(private http: HttpClient) {}

  getAll(params: { year?: number; type?: string; category?: string; search?: string; page?: number; limit?: number }): Observable<{ data: Transaction[]; total: number; page: number; limit: number }> {
    let httpParams = new HttpParams();
    if (params.year) httpParams = httpParams.set('year', params.year.toString());
    if (params.type && params.type !== 'all') httpParams = httpParams.set('type', params.type);
    if (params.category) httpParams = httpParams.set('category', params.category);
    if (params.search) httpParams = httpParams.set('search', params.search);
    if (params.page) httpParams = httpParams.set('page', params.page.toString());
    if (params.limit) httpParams = httpParams.set('limit', params.limit.toString());
    return this.http.get<any>(this.apiUrl, { params: httpParams });
  }

  getSummary(year: number): Observable<{ success: boolean; data: AccountingSummary }> {
    return this.http.get<any>(`${this.apiUrl}/summary?year=${year}`);
  }

  getMonthlyBreakdown(year: number): Observable<{ success: boolean; data: MonthlyData[] }> {
    return this.http.get<any>(`${this.apiUrl}/monthly?year=${year}`);
  }

  create(transaction: Partial<Transaction>): Observable<any> {
    return this.http.post(this.apiUrl, transaction);
  }

  update(id: number, transaction: Partial<Transaction>): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, transaction);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}