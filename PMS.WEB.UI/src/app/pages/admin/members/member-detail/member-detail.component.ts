import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MembersService, Member, MEDICAL_SPECIALTIES } from '../../../../shared/services/member.service';
import { resolvePhotoUrl } from '../../../../shared/services/profile.service';
import { ToastService } from '../../../../shared/services/toast.service';

@Component({
  selector: 'app-member-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './member-detail.component.html',
  styleUrls: ['./member-detail.component.scss'],
})
export class MemberDetailComponent implements OnInit {
  memberId!: number;
  member: any = null;
  isLoading = true;
  isSaving = false;
  isEditMode = false;

  form: any = {};
  specialties = MEDICAL_SPECIALTIES;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private svc: MembersService,
    private toast: ToastService,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) { this.router.navigate(['/admin/members']); return; }
    this.memberId = +id;
    this.loadMember();
  }

  loadMember(): void {
    this.isLoading = true;
    this.svc.getMemberById(this.memberId).subscribe({
      next: (res: any) => {
        this.member = res.data ?? res;
        this.form = { ...this.member };
        this.isLoading = false;
      },
      error: () => {
        this.toast.show('Failed to load member profile', 'danger');
        this.isLoading = false;
        this.router.navigate(['/admin/members']);
      },
    });
  }

  get photoUrl(): string | null {
    return resolvePhotoUrl(this.member?.photo_url);
  }

  get memberId4Digit(): string {
    return `PMS-${String(this.member?.user_id).padStart(4, '0')}`;
  }

  get cpdPct(): number {
    const req = this.member?.cpd_required || 0;
    const earned = this.member?.cpd_points_earned || 0;
    return req > 0 ? Math.min(100, Math.round((earned / req) * 100)) : 0;
  }

  get healthLabel(): 'on-track' | 'caution' | 'at-risk' {
    if (this.cpdPct >= 75) return 'on-track';
    if (this.cpdPct >= 50) return 'caution';
    return 'at-risk';
  }

  get cpdRemaining(): number {
    const rem = (this.member?.cpd_required || 0) - (this.member?.cpd_points_earned || 0);
    return Math.max(0, rem);
  }

  enterEdit(): void {
    this.form = { ...this.member };
    this.isEditMode = true;
  }

  cancelEdit(): void {
    this.isEditMode = false;
    this.form = { ...this.member };
  }

  save(): void {
    this.isSaving = true;
    this.svc.updateMember(this.memberId, this.form).subscribe({
      next: () => {
        this.toast.show('Member profile updated', 'success');
        this.isEditMode = false;
        this.isSaving = false;
        this.loadMember();
      },
      error: (err: any) => {
        this.toast.show(err.error?.message || 'Failed to update member', 'danger');
        this.isSaving = false;
      },
    });
  }

  goBack(): void { this.router.navigate(['/admin/members']); }
}
