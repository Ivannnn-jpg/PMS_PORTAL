import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ElectionService } from '../../../../shared/services/election.service';
import { ToastService } from '../../../../shared/services/toast.service';

interface PositionDraft {
  name: string;
  max_votes: number;
  candidates: { name: string; specialty: string; bio: string }[];
}

@Component({
  selector: 'app-election-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './election-form.component.html',
  styleUrls: ['./election-form.component.scss'],
})
export class ElectionFormComponent implements OnInit {
  isEdit = false;
  editId: number | null = null;
  isSaving = false;
  isLoading = false;

  form = {
    title: '',
    description: '',
    start_date: new Date().toISOString().slice(0, 10),
    end_date: '',
    status: 'draft' as 'draft' | 'active' | 'closed',
  };

  positions: PositionDraft[] = [
    { name: '', max_votes: 1, candidates: [{ name: '', specialty: '', bio: '' }] }
  ];

  commonPositions = [
    'President', 'Vice President', 'Secretary', 'Treasurer',
    'Auditor', 'PRO', 'Board Member', 'Director',
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private svc: ElectionService,
    private toast: ToastService,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id && id !== 'new') {
      this.isEdit = true;
      this.editId = +id;
      // Edit: pre-fill from list data passed via history state (or just basics)
      const state = history.state as any;
      if (state?.election) {
        const e = state.election;
        this.form = {
          title: e.title ?? '',
          description: e.description ?? '',
          start_date: e.start_date?.slice(0, 10) ?? '',
          end_date: e.end_date?.slice(0, 10) ?? '',
          status: e.status ?? 'draft',
        };
      }
    }
  }

  get isValid(): boolean {
    return !!(this.form.title.trim() && this.form.start_date && this.form.end_date);
  }

  // ── Position management ──
  addPosition(): void {
    this.positions.push({ name: '', max_votes: 1, candidates: [{ name: '', specialty: '', bio: '' }] });
  }
  removePosition(i: number): void { this.positions.splice(i, 1); }

  addPresetPosition(name: string): void {
    this.positions.push({ name, max_votes: 1, candidates: [{ name: '', specialty: '', bio: '' }] });
  }

  // ── Candidate management ──
  addCandidate(pi: number): void {
    this.positions[pi].candidates.push({ name: '', specialty: '', bio: '' });
  }
  removeCandidate(pi: number, ci: number): void {
    this.positions[pi].candidates.splice(ci, 1);
  }

  async save(): Promise<void> {
    if (!this.isValid) {
      this.toast.show('Title, start date and end date are required', 'danger');
      return;
    }

    this.isSaving = true;

    if (this.isEdit && this.editId) {
      // Edit: only status/dates can be changed via setStatus
      this.svc.setStatus(this.editId, this.form.status).subscribe({
        next: () => {
          this.toast.show('Election updated', 'success');
          this.router.navigate(['/admin/elections']);
        },
        error: (err: any) => {
          this.toast.show(err.error?.message || 'Failed to update', 'danger');
          this.isSaving = false;
        },
      });
      return;
    }

    // Create: election → positions → candidates (sequential)
    this.svc.create({
      title: this.form.title,
      description: this.form.description,
      start_date: this.form.start_date,
      end_date: this.form.end_date,
    }).subscribe({
      next: async (res) => {
        const electionId = res.id;
        try {
          for (const pos of this.positions) {
            if (!pos.name.trim()) continue;
            const posRes = await this.svc.addPosition(electionId, { name: pos.name, max_votes: pos.max_votes, sort_order: 0 }).toPromise() as any;
            const posId = posRes.id;
            for (const cand of pos.candidates) {
              if (!cand.name.trim()) continue;
              await this.svc.addCandidate(posId, { name: cand.name, specialty: cand.specialty, bio: cand.bio }).toPromise();
            }
          }
          this.toast.show('Election created successfully', 'success');
          this.router.navigate(['/admin/elections']);
        } catch {
          this.toast.show('Election created but some positions/candidates may have failed', 'warning');
          this.router.navigate(['/admin/elections']);
        }
      },
      error: (err: any) => {
        this.toast.show(err.error?.message || 'Failed to create election', 'danger');
        this.isSaving = false;
      },
    });
  }

  cancel(): void { this.router.navigate(['/admin/elections']); }
}
