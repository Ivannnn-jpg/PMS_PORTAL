import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environment/environment';

export interface SurveyQuestion {
  id: number;
  survey_id?: number;
  question_text: string;
  question_type: 'rating' | 'multiple_choice' | 'text' | 'yes_no' | 'likert';
  options: string[] | null;
  rating_max: number;
  sort_order: number;
  required: boolean;
}

export interface Survey {
  id: number;
  title: string;
  description: string;
  type: string;
  due_date: string | null;
  duration_minutes: number;
  status: 'draft' | 'active' | 'closed';
  created_at: string;
  questions_count?: number;
  responses?: number;
  questions?: SurveyQuestion[];
}

export interface CompletedSurvey {
  id: number;
  title: string;
  type: string;
  submitted_at: string;
}

export interface QuestionResultOption {
  label: string;
  count: number;
  pct: number;
}

export interface RatingResult {
  average: number;
  distribution: { value: number; count: number; pct: number }[];
}

export interface QuestionResult {
  id: number;
  question_text: string;
  question_type: 'rating' | 'multiple_choice' | 'text' | 'yes_no' | 'likert';
  responses_count: number;
  /** multiple_choice / yes_no / likert → QuestionResultOption[]
   *  rating → RatingResult
   *  text   → string[] */
  answers: QuestionResultOption[] | RatingResult | string[];
}

export interface SurveyResultsData {
  survey: Survey;
  total_responses: number;
  questions: QuestionResult[];
}

@Injectable({ providedIn: 'root' })
export class SurveyService {
  private base = `${environment.apiUrl}/surveys`;

  constructor(private http: HttpClient) {}

  // Admin
  getAll(): Observable<{ success: boolean; data: Survey[] }> {
    return this.http.get<{ success: boolean; data: Survey[] }>(this.base);
  }

  create(data: { title: string; description: string; type: string; due_date: string; duration_minutes: number; questions: any[] }): Observable<{ success: boolean; id: number }> {
    return this.http.post<{ success: boolean; id: number }>(this.base, data);
  }

  getById(id: number): Observable<{ success: boolean; data: Survey }> {
    return this.http.get<{ success: boolean; data: Survey }>(`${this.base}/${id}`);
  }

  setStatus(id: number, status: string): Observable<{ success: boolean; message: string }> {
    return this.http.put<{ success: boolean; message: string }>(`${this.base}/${id}/status`, { status });
  }

  delete(id: number): Observable<{ success: boolean; message: string }> {
    return this.http.delete<{ success: boolean; message: string }>(`${this.base}/${id}`);
  }

  getResults(id: number): Observable<{ success: boolean; data: SurveyResultsData }> {
    return this.http.get<{ success: boolean; data: SurveyResultsData }>(`${this.base}/${id}/results`);
  }

  // Member
  getAvailable(): Observable<{ success: boolean; data: Survey[] }> {
    return this.http.get<{ success: boolean; data: Survey[] }>(`${this.base}/available`);
  }

  getCompleted(): Observable<{ success: boolean; data: CompletedSurvey[] }> {
    return this.http.get<{ success: boolean; data: CompletedSurvey[] }>(`${this.base}/completed`);
  }

  getSurveyForTaking(id: number): Observable<{ success: boolean; data: Survey }> {
    return this.http.get<{ success: boolean; data: Survey }>(`${this.base}/${id}/take`);
  }

  submitResponse(id: number, answers: any[]): Observable<{ success: boolean; message: string }> {
    return this.http.post<{ success: boolean; message: string }>(`${this.base}/${id}/respond`, { answers });
  }
}
