import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MissionService, Mission } from '../../shared/services/mission.service';
import { ToastService } from '../../shared/services/toast.service';

@Component({
  selector: 'app-voluntary-activities',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './voluntary-activities.component.html',
  styleUrls: ['./voluntary-activities.component.scss'],
})
export class VoluntaryActivitiesComponent implements OnInit {
  isLoading = false;
  activeTab = 'All';
  readonly tabs = ['All', 'Upcoming', 'Completed'];

  searchTerm = '';
  activities: Mission[] = [];

  constructor(
    private missionService: MissionService,
    private toast: ToastService,
  ) {}

  ngOnInit(): void {
    this.loadActivities();
  }

  loadActivities(): void {
    this.isLoading = true;
    this.missionService.getAll().subscribe({
      next: (res) => {
        this.activities = res.data;
        this.isLoading = false;
      },
      error: () => {
        this.toast.show('Failed to load activities', 'danger');
        this.isLoading = false;
      }
    });
  }

  get filteredActivities(): Mission[] {
    let list = [...this.activities];

    if (this.searchTerm.trim()) {
      const q = this.searchTerm.toLowerCase();
      list = list.filter(a =>
        a.title.toLowerCase().includes(q) ||
        (a.location ?? '').toLowerCase().includes(q) ||
        (a.description ?? '').toLowerCase().includes(q)
      );
    }

    if (this.activeTab === 'Upcoming') {
      list = list.filter(a => a.status === 'upcoming' || a.status === 'ongoing');
    } else if (this.activeTab === 'Completed') {
      list = list.filter(a => a.status === 'completed');
    }

    return list;
  }

  get totalJoined(): number {
    return this.activities.filter(a => a.is_enrolled).length;
  }

  get upcomingCount(): number {
    return this.activities.filter(a => a.status === 'upcoming' || a.status === 'ongoing').length;
  }

  get completedCount(): number {
    return this.activities.filter(a => a.status === 'completed').length;
  }

  get totalPatientsServed(): number {
    return this.activities.reduce((sum, a) => sum + (a.patients_served || 0), 0);
  }

  getTypeClass(type: string): string {
    const map: Record<string, string> = {
      medical_mission:   'type-medical',
      community_service: 'type-community',
      awareness_drive:   'type-awareness',
    };
    return map[type] ?? '';
  }

  getTypeLabel(type: string): string {
    const map: Record<string, string> = {
      medical_mission:   'Medical Mission',
      community_service: 'Community Service',
      awareness_drive:   'Awareness Drive',
    };
    return map[type] ?? type;
  }

  getStatusClass(status: string): string {
    return `status-${status}`;
  }

  getCapacityPct(activity: Mission): number {
    if (!activity.volunteers_target) return 0;
    return Math.min(100, Math.round((activity.enrolled_count / activity.volunteers_target) * 100));
  }

  isCapacityFull(activity: Mission): boolean {
    return activity.enrolled_count >= activity.volunteers_target;
  }

  toggleJoin(activity: Mission): void {
    if (activity.status === 'completed' || activity.status === 'cancelled') return;
    if (activity.is_enrolled) {
      this.missionService.unenroll(activity.id).subscribe({
        next: () => {
          activity.is_enrolled = false;
          activity.enrolled_count = Math.max(0, (activity.enrolled_count || 1) - 1);
          this.toast.show(`Left "${activity.title}"`, 'info');
        },
        error: (err) => this.toast.show(err.error?.message || 'Failed to leave activity', 'danger')
      });
    } else {
      if (this.isCapacityFull(activity)) {
        this.toast.show('Activity is full — no spots available', 'warning');
        return;
      }
      this.missionService.enroll(activity.id).subscribe({
        next: () => {
          activity.is_enrolled = true;
          activity.enrolled_count = (activity.enrolled_count || 0) + 1;
          this.toast.show(`Joined "${activity.title}"!`, 'success');
        },
        error: (err) => this.toast.show(err.error?.message || 'Failed to join activity', 'danger')
      });
    }
  }
}
