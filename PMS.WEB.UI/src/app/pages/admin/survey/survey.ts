import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { SurveyService, Survey } from '../../../shared/services/survey.service';
import { ToastService } from '../../../shared/services/toast.service';

export type QuestionType = 'multiple_choice' | 'rating' | 'text' | 'yes_no' | 'likert';

export interface SurveyQuestion {
  id: number;
  type: QuestionType;
  text: string;
  required: boolean;
  options?: string[];
  ratingMax?: number;
}

export interface AdminSurvey extends Survey {
  typeClass: string;
  questionsCount: number;
}

@Component({
  selector: 'app-admin-survey',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './survey.html',
  styleUrls: ['./survey.scss']
})
export class AdminSurveyComponent implements OnInit {
  activeTab: 'all' | 'active' | 'draft' | 'closed' = 'all';
  isLoading = true;
  surveys: Survey[] = [];
  searchQuery = '';

  showViewModal = false;
  selectedSurvey: Survey | null = null;

  constructor(
    private surveySvc: SurveyService,
    private toast: ToastService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadSurveys();
  }

  loadSurveys(): void {
    this.isLoading = true;
    this.surveySvc.getAll().subscribe({
      next: (res) => { this.surveys = res.data; this.isLoading = false; },
      error: () => { this.toast.show('Failed to load surveys', 'danger'); this.isLoading = false; }
    });
  }

  get typeOptions(): string[] {
    return ['CPD Feedback', 'General Survey', 'Event Feedback'];
  }

  getTypeClass(type: string): string {
    const map: Record<string, string> = {
      'CPD Feedback': 'cpd',
      'General Survey': 'general',
      'Event Feedback': 'event',
    };
    return map[type] ?? 'general';
  }

  get filtered(): Survey[] {
    let list = this.surveys;
    if (this.activeTab !== 'all') list = list.filter(s => s.status === this.activeTab);
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      list = list.filter(s => s.title.toLowerCase().includes(q) || (s.description || '').toLowerCase().includes(q));
    }
    return list;
  }

  get totalResponses(): number { return this.surveys.reduce((a, s) => a + (s.responses ?? 0), 0); }
  get activeCount(): number    { return this.surveys.filter(s => s.status === 'active').length; }
  get closedCount(): number    { return this.surveys.filter(s => s.status === 'closed').length; }

  openCreate(): void {
    this.router.navigate(['/admin/surveys/new']);
  }

  viewSurvey(survey: Survey): void {
    this.surveySvc.getById(survey.id).subscribe({
      next: (res) => { this.selectedSurvey = res.data; this.showViewModal = true; },
      error: () => this.toast.show('Failed to load survey', 'danger')
    });
  }

  closeViewModal(): void { this.showViewModal = false; this.selectedSurvey = null; }

  setStatus(survey: Survey, status: 'draft' | 'active' | 'closed'): void {
    this.surveySvc.setStatus(survey.id, status).subscribe({
      next: () => {
        survey.status = status;
        this.toast.show(`Survey marked as "${status}"`, 'success');
        this.closeViewModal();
      },
      error: (err) => this.toast.show(err.error?.message || 'Failed to update status', 'danger')
    });
  }

  deleteSurvey(survey: Survey): void {
    if (!confirm(`Delete "${survey.title}"? This cannot be undone.`)) return;
    this.surveySvc.delete(survey.id).subscribe({
      next: () => {
        this.surveys = this.surveys.filter(s => s.id !== survey.id);
        this.toast.show('Survey deleted', 'success');
        this.closeViewModal();
      },
      error: (err) => this.toast.show(err.error?.message || 'Failed to delete', 'danger')
    });
  }
}
