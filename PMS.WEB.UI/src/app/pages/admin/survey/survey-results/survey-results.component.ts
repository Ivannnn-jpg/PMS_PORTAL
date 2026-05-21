import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import {
  SurveyService,
  Survey,
  QuestionResult,
  QuestionResultOption,
  RatingResult,
} from '../../../../shared/services/survey.service';
import { ToastService } from '../../../../shared/services/toast.service';

@Component({
  selector: 'app-survey-results',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './survey-results.component.html',
  styleUrls: ['./survey-results.component.scss'],
})
export class SurveyResultsComponent implements OnInit {
  survey: Survey | null = null;
  questions: QuestionResult[] = [];
  totalResponses = 0;
  isLoading = true;
  isUpdating = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private surveySvc: SurveyService,
    private toast: ToastService,
  ) {}

  ngOnInit(): void {
    const id = +this.route.snapshot.paramMap.get('id')!;
    if (!id) { this.router.navigate(['/admin/surveys']); return; }
    this.load(id);
  }

  load(id: number): void {
    this.isLoading = true;
    this.surveySvc.getResults(id).subscribe({
      next: (res) => {
        this.survey       = res.data.survey;
        this.questions    = res.data.questions;
        this.totalResponses = res.data.total_responses;
        this.isLoading    = false;
      },
      error: () => {
        this.toast.show('Failed to load survey results', 'danger');
        this.isLoading = false;
      },
    });
  }

  setStatus(status: 'draft' | 'active' | 'closed'): void {
    if (!this.survey || this.isUpdating) return;
    this.isUpdating = true;
    this.surveySvc.setStatus(this.survey.id, status).subscribe({
      next: () => {
        this.survey!.status = status;
        this.toast.show(`Survey marked as "${status}"`, 'success');
        this.isUpdating = false;
      },
      error: (err) => {
        this.toast.show(err.error?.message || 'Failed to update status', 'danger');
        this.isUpdating = false;
      },
    });
  }

  // ── Type helpers ─────────────────────────────────────────────────
  getTypeClass(type: string): string {
    const map: Record<string, string> = {
      'CPD Feedback':   'cpd',
      'General Survey': 'general',
      'Event Feedback': 'event',
    };
    return map[type] ?? 'general';
  }

  isOptionList(q: QuestionResult): boolean {
    return ['multiple_choice', 'yes_no', 'likert'].includes(q.question_type);
  }

  getOptions(q: QuestionResult): QuestionResultOption[] {
    return Array.isArray(q.answers) && typeof (q.answers as any[])[0] === 'object'
      ? (q.answers as QuestionResultOption[])
      : [];
  }

  getRating(q: QuestionResult): RatingResult {
    const a = q.answers as RatingResult;
    return a?.distribution ? a : { average: 0, distribution: [] };
  }

  getTextAnswers(q: QuestionResult): string[] {
    return Array.isArray(q.answers) && typeof (q.answers as any[])[0] === 'string'
      ? (q.answers as string[])
      : [];
  }

  starArray(max: number): number[] {
    return Array.from({ length: max }, (_, i) => i + 1);
  }

  /** Likert colour ramp */
  likertColor(idx: number, total: number): string {
    const colors = ['#EF4444', '#F97316', '#EAB308', '#22C55E', '#16A34A'];
    const step = Math.floor((idx / Math.max(total - 1, 1)) * (colors.length - 1));
    return colors[step];
  }

  // ── CSV export ────────────────────────────────────────────────────
  exportCsv(): void {
    if (!this.survey) return;
    const escape = (v: string) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows: string[] = ['Question,Type,Responses,Results'];

    this.questions.forEach(q => {
      let result = '';
      if (q.question_type === 'text') {
        result = this.getTextAnswers(q).join(' | ');
      } else if (q.question_type === 'rating') {
        const r = this.getRating(q);
        result = `Average: ${r.average} | ` +
          r.distribution.map(d => `${d.value}★: ${d.count} (${d.pct}%)`).join(' | ');
      } else {
        result = this.getOptions(q).map(o => `${o.label}: ${o.count} (${o.pct}%)`).join(' | ');
      }
      rows.push([q.question_text, q.question_type, String(q.responses_count), result].map(escape).join(','));
    });

    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = `survey-${this.survey.id}-results.csv`;
    a.click();
    URL.revokeObjectURL(url);
    this.toast.show('Results exported to CSV', 'success');
  }

  goBack(): void { this.router.navigate(['/admin/surveys']); }
}
