import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Observable } from 'rxjs';
import { MissionService, Mission } from '../../../../shared/services/mission.service';
import { ToastService } from '../../../../shared/services/toast.service';

@Component({
  selector: 'app-mission-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './mission-form.component.html',
  styleUrls: ['./mission-form.component.scss'],
})
export class MissionFormComponent implements OnInit {
  isEdit = false;
  editId: number | null = null;
  isSaving = false;
  isLoading = false;

  servicesString = '';

  form: Partial<Mission> = this.blank();

  missionTypes = [
    { value: 'medical_mission',    label: 'Medical Mission',    icon: 'bi-heart-pulse' },
    { value: 'community_service',  label: 'Community Service',  icon: 'bi-people' },
    { value: 'awareness_drive',    label: 'Awareness Drive',    icon: 'bi-megaphone' },
  ];

  statusOptions = [
    { value: 'upcoming',   label: 'Upcoming',   color: '#3B82F6' },
    { value: 'ongoing',    label: 'Ongoing',    color: '#10B981' },
    { value: 'completed',  label: 'Completed',  color: '#6B7280' },
    { value: 'cancelled',  label: 'Cancelled',  color: '#DC2626' },
  ];

  presetServices = ['General Check-up', 'Dental', 'Optical', 'Medicines', 'Blood Pressure', 'Blood Sugar', 'Counseling', 'Nutrition'];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private svc: MissionService,
    private toast: ToastService,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id && id !== 'new') {
      this.isEdit = true;
      this.editId = +id;
      this.isLoading = true;
      this.svc.getById(this.editId).subscribe({
        next: (res) => {
          this.form = { ...res.data };
          this.servicesString = (res.data.services ?? []).join(', ');
          this.isLoading = false;
        },
        error: () => {
          this.toast.show('Failed to load mission', 'danger');
          this.isLoading = false;
          this.router.navigate(['/admin/missions']);
        },
      });
    }
  }

  blank(): Partial<Mission> {
    return {
      title: '',
      type: 'medical_mission',
      mission_date: new Date().toISOString().slice(0, 10),
      location: '',
      description: '',
      full_description: '',
      organizer: 'PMS Admin',
      volunteers_target: 10,
      status: 'upcoming',
      services: [],
    };
  }

  get isValid(): boolean {
    return !!(this.form.title?.trim() && this.form.mission_date && this.form.location?.trim());
  }

  addPresetService(s: string): void {
    const current = this.servicesString ? this.servicesString + ', ' + s : s;
    this.servicesString = current;
  }

  save(): void {
    if (!this.isValid) {
      this.toast.show('Title, date and location are required', 'danger');
      return;
    }
    this.isSaving = true;
    const payload: Partial<Mission> = {
      ...this.form,
      services: this.servicesString.split(',').map(s => s.trim()).filter(Boolean),
    };

    const obs$: Observable<any> = this.isEdit && this.editId
      ? this.svc.update(this.editId, payload)
      : this.svc.create(payload);

    obs$.subscribe({
      next: () => {
        this.toast.show(this.isEdit ? 'Mission updated' : 'Mission created', 'success');
        this.router.navigate(['/admin/missions']);
      },
      error: (err: any) => {
        this.toast.show(err.error?.message || 'Failed to save mission', 'danger');
        this.isSaving = false;
      },
    });
  }

  cancel(): void { this.router.navigate(['/admin/missions']); }
}
