import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ToastService } from '../../../../shared/services/toast.service';
import { SurveyService } from '../../../../shared/services/survey.service';
import { QuestionType, SurveyQuestion } from '../survey';

interface SurveyForm {
  title: string;
  description: string;
  type: string;
  dueDate: string;
  duration: number;
  questions: SurveyQuestion[];
}

@Component({
  selector: 'app-survey-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './survey-form.component.html',
  styleUrls: ['./survey-form.component.scss'],
})
export class SurveyFormComponent {
  isSaving = false;

  form: SurveyForm = {
    title: '',
    description: '',
    type: 'CPD Feedback',
    dueDate: new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10),
    duration: 5,
    questions: [],
  };

  questionTypes: { value: QuestionType; label: string; icon: string; color: string }[] = [
    { value: 'multiple_choice', label: 'Multiple Choice', icon: 'bi-list-check',   color: '#3B82F6' },
    { value: 'rating',          label: 'Rating Scale',    icon: 'bi-star-fill',     color: '#F59E0B' },
    { value: 'text',            label: 'Open Text',        icon: 'bi-textarea-t',    color: '#10B981' },
    { value: 'yes_no',          label: 'Yes / No',         icon: 'bi-toggle-on',     color: '#8B5CF6' },
    { value: 'likert',          label: 'Likert Scale',     icon: 'bi-sliders',       color: '#EC4899' },
  ];

  typeOptions = ['CPD Feedback', 'General Survey', 'Event Feedback'];

  typeClassMap: Record<string, string> = {
    'CPD Feedback':   'cpd',
    'General Survey': 'general',
    'Event Feedback': 'event',
  };

  constructor(
    private router: Router,
    private toast: ToastService,
    private surveySvc: SurveyService,
  ) {}

  get isValid(): boolean {
    return !!(this.form.title.trim() && this.form.dueDate);
  }

  addQuestion(type: QuestionType): void {
    const q: SurveyQuestion = {
      id: Date.now() + Math.random(),
      type,
      text: '',
      required: true,
      options:    type === 'multiple_choice' ? ['Option A', 'Option B'] : undefined,
      ratingMax:  type === 'rating' ? 5 : undefined,
    };
    this.form.questions.push(q);
  }

  removeQuestion(idx: number): void { this.form.questions.splice(idx, 1); }

  moveQuestion(idx: number, dir: -1 | 1): void {
    const t = idx + dir;
    if (t < 0 || t >= this.form.questions.length) return;
    [this.form.questions[idx], this.form.questions[t]] = [this.form.questions[t], this.form.questions[idx]];
  }

  addOption(q: SurveyQuestion): void { q.options = [...(q.options ?? []), 'New Option']; }
  removeOption(q: SurveyQuestion, oi: number): void { q.options?.splice(oi, 1); }

  getQIcon(type: QuestionType): string {
    return this.questionTypes.find(t => t.value === type)?.icon ?? 'bi-question';
  }
  getQLabel(type: QuestionType): string {
    return this.questionTypes.find(t => t.value === type)?.label ?? type;
  }
  getQColor(type: QuestionType): string {
    return this.questionTypes.find(t => t.value === type)?.color ?? '#6B7280';
  }

  countByType(type: QuestionType): number {
    return this.form.questions.filter(q => q.type === type).length;
  }

  save(): void {
    if (!this.isValid) {
      this.toast.show('Title and due date are required', 'danger');
      return;
    }
    this.isSaving = true;

    const payload = {
      title:            this.form.title.trim(),
      description:      this.form.description.trim(),
      type:             this.form.type,
      due_date:         this.form.dueDate,
      duration_minutes: this.form.duration,
      questions: this.form.questions.map(q => ({
        text:      q.text,
        type:      q.type,
        options:   q.options ?? null,
        ratingMax: q.ratingMax ?? 5,
        required:  q.required,
      })),
    };

    this.surveySvc.create(payload).subscribe({
      next: () => {
        this.isSaving = false;
        this.toast.show(`Survey "${payload.title}" created`, 'success');
        this.router.navigate(['/admin/surveys']);
      },
      error: (err) => {
        this.isSaving = false;
        this.toast.show(err.error?.message || 'Failed to create survey', 'danger');
      }
    });
  }

  cancel(): void { this.router.navigate(['/admin/surveys']); }
}
