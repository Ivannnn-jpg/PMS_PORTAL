import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SurveyService, Survey, SurveyQuestion, CompletedSurvey } from '../../shared/services/survey.service';
import { ToastService } from '../../shared/services/toast.service';

@Component({
  selector: 'app-module-survey',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './module-survey.component.html',
  styleUrls: ['./module-survey.component.scss']
})
export class ModuleSurveyComponent implements OnInit {
  activeTab: 'available' | 'history' = 'available';
  isLoading = true;

  availableSurveys: Survey[] = [];
  completedSurveys: CompletedSurvey[] = [];

  selectedSurvey: Survey | null = null;
  answers: any[] = [];
  isSubmitting = false;
  submitted = false;

  constructor(
    private surveySvc: SurveyService,
    private toast: ToastService,
  ) {}

  ngOnInit(): void {
    this.loadAvailable();
    this.loadCompleted();
  }

  loadAvailable(): void {
    this.isLoading = true;
    this.surveySvc.getAvailable().subscribe({
      next: (res) => { this.availableSurveys = res.data; this.isLoading = false; },
      error: () => { this.toast.show('Failed to load surveys', 'danger'); this.isLoading = false; }
    });
  }

  loadCompleted(): void {
    this.surveySvc.getCompleted().subscribe({
      next: (res) => { this.completedSurveys = res.data; },
      error: () => {}
    });
  }

  openSurvey(survey: Survey): void {
    this.surveySvc.getSurveyForTaking(survey.id).subscribe({
      next: (res) => {
        this.selectedSurvey = res.data;
        this.answers = new Array(res.data.questions?.length ?? 0).fill('');
        this.submitted = false;
      },
      error: (err) => {
        this.toast.show(err.error?.message || 'Could not load survey', 'danger');
      }
    });
  }

  closeSurvey(): void {
    if (confirm('Cancel survey? Your progress will be lost.')) {
      this.selectedSurvey = null;
      this.answers = [];
    }
  }

  get answeredCount(): number {
    return this.answers.filter(a => a !== null && a !== undefined && a.toString().trim() !== '').length;
  }

  get surveyProgress(): number {
    if (!this.selectedSurvey?.questions?.length) return 0;
    return Math.round((this.answeredCount / this.selectedSurvey.questions.length) * 100);
  }

  get isSurveyComplete(): boolean {
    if (!this.selectedSurvey?.questions?.length) return false;
    return this.selectedSurvey.questions.every((_, idx) => {
      const a = this.answers[idx];
      return a !== null && a !== undefined && a.toString().trim() !== '';
    });
  }

  submitSurvey(): void {
    if (!this.isSurveyComplete || !this.selectedSurvey) return;
    this.isSubmitting = true;

    const answersPayload = this.selectedSurvey.questions!.map((q, i) => ({
      question_id: q.id,
      question_text: q.question_text,
      answer: this.answers[i],
    }));

    this.surveySvc.submitResponse(this.selectedSurvey.id, answersPayload).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.submitted = true;
        this.selectedSurvey = null;
        this.answers = [];
        this.loadAvailable();
        this.loadCompleted();
      },
      error: (err) => {
        this.isSubmitting = false;
        this.toast.show(err.error?.message || 'Failed to submit survey', 'danger');
      }
    });
  }

  getTypeClass(type: string): string {
    const map: Record<string, string> = {
      'CPD Feedback': 'cpd',
      'General Survey': 'general',
      'Event Feedback': 'event',
    };
    return map[type] ?? 'general';
  }
}
