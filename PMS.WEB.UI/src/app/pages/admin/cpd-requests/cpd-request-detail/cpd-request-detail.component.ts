import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CpdRequestsService, CpdSubmission } from '../../../../shared/services/cpd-requests.service';
import { ToastService } from '../../../../shared/services/toast.service';

@Component({
  selector: 'app-cpd-request-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './cpd-request-detail.component.html',
  styleUrls: ['./cpd-request-detail.component.scss'],
})
export class CpdRequestDetailComponent implements OnInit {
  request: CpdSubmission | null = null;
  isLoading = true;
  isProcessing = false;

  showRejectForm = false;
  rejectNotes = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private svc: CpdRequestsService,
    private toast: ToastService,
  ) {}

  ngOnInit(): void {
    // Try navigation state first (fast), fallback to API
    const state = history.state as any;
    if (state?.request) {
      this.request = state.request;
      this.isLoading = false;
    } else {
      const id = this.route.snapshot.paramMap.get('id');
      if (!id) { this.router.navigate(['/admin/cpd-requests']); return; }
      this.svc.getById(+id).subscribe({
        next: (res: any) => { this.request = res.data ?? res; this.isLoading = false; },
        error: () => {
          this.toast.show('Failed to load CPD request', 'danger');
          this.router.navigate(['/admin/cpd-requests']);
        },
      });
    }
  }

  approve(): void {
    if (!this.request) return;
    this.isProcessing = true;
    this.svc.approve(this.request.id).subscribe({
      next: () => {
        this.toast.show('CPD request approved', 'success');
        this.router.navigate(['/admin/cpd-requests']);
      },
      error: (err: any) => {
        this.toast.show(err.error?.message || 'Failed to approve', 'danger');
        this.isProcessing = false;
      },
    });
  }

  openRejectForm(): void { this.showRejectForm = true; this.rejectNotes = ''; }
  cancelReject(): void { this.showRejectForm = false; }

  confirmReject(): void {
    if (!this.request || !this.rejectNotes.trim()) {
      this.toast.show('Please provide rejection notes', 'warning');
      return;
    }
    this.isProcessing = true;
    this.svc.reject(this.request.id, this.rejectNotes.trim()).subscribe({
      next: () => {
        this.toast.show('CPD request rejected', 'info');
        this.router.navigate(['/admin/cpd-requests']);
      },
      error: (err: any) => {
        this.toast.show(err.error?.message || 'Failed to reject', 'danger');
        this.isProcessing = false;
      },
    });
  }

  goBack(): void { this.router.navigate(['/admin/cpd-requests']); }

  openDoc(): void {
    if (this.request?.supporting_doc) {
      window.open(this.request.supporting_doc, '_blank');
    }
  }
}
