// src/app/pages/cpd-request/cpd-request.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CpdService, CpdSubmitRequest } from '../../shared/services/cpd.service';

@Component({
  selector: 'app-cpd-request',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './cpd-request.component.html',
  styleUrls: ['./cpd-request.component.scss'],
})
export class CpdRequestComponent {
  // Multi-step wizard: 0=Details, 1=Evidence, 2=Review, 3=Done
  wizardStep = 0;
  readonly wizardSteps = ['Details', 'Evidence', 'Review'];

  isSubmitting = false;
  submitError = '';

  requestForm: CpdSubmitRequest = {
    title: '',
    provider: '',
    category: '',
    activity_date: '',
    units: 1,
    supporting_doc: '',
  };

  constructor(private cpdService: CpdService, private router: Router) {}

  wizardNext(): void {
    this.submitError = '';
    if (this.wizardStep === 0) {
      if (!this.requestForm.title.trim())    { this.submitError = 'Activity title is required.'; return; }
      if (!this.requestForm.category)         { this.submitError = 'Please select a CPD category.'; return; }
      if (!this.requestForm.activity_date)    { this.submitError = 'Activity date is required.'; return; }
      if (this.requestForm.units <= 0 || this.requestForm.units > 50) {
        this.submitError = 'Units must be between 1 and 50.'; return;
      }
    }
    this.wizardStep++;
  }

  wizardBack(): void {
    if (this.wizardStep > 0) this.wizardStep--;
    this.submitError = '';
  }

  submitRequest(): void {
    this.isSubmitting = true;
    this.submitError = '';
    this.cpdService.submitRequest(this.requestForm).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.wizardStep = 3; // Done step
      },
      error: (err) => {
        this.isSubmitting = false;
        this.submitError = err.error?.message || 'Failed to submit request. Please try again.';
      },
    });
  }

  goBack(): void {
    this.router.navigate(['/member/cpd'], { queryParams: { tab: 'overview' } });
  }

  goToSubmissions(): void {
    this.router.navigate(['/member/cpd'], { queryParams: { tab: 'submissions' } });
  }

  startNew(): void {
    this.wizardStep = 0;
    this.submitError = '';
    this.requestForm = {
      title: '',
      provider: '',
      category: '',
      activity_date: '',
      units: 1,
      supporting_doc: '',
    };
  }
}
