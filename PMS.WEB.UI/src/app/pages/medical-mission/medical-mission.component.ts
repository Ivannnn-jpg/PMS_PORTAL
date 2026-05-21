import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MissionService, Mission } from '../../shared/services/mission.service';
import { ToastService } from '../../shared/services/toast.service';
import { TokenService } from '../../shared/services/token.service';

@Component({
  selector: 'app-medical-missions',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './medical-mission.component.html',
  styleUrls: ['./medical-mission.component.scss']
})
export class MedicalMissionComponent implements OnInit {
  isAdmin = false;
  isLoading = true;
  activeTab = 'All';
  tabs = ['All', 'Upcoming', 'Completed'];
  selectedMission: Mission | null = null;
  showCreateMission = false;
  isSaving = false;

  newMission: Partial<Mission> = {
    title: '',
    type: 'medical_mission',
    mission_date: '',
    location: '',
    description: '',
    full_description: '',
    organizer: '',
    services: [],
    volunteers_target: 0,
  };

  missions: Mission[] = [];
  myEnrolledIds = new Set<number>();

  constructor(
    private missionService: MissionService,
    private toast: ToastService,
    private tokenService: TokenService,
  ) {}

  ngOnInit(): void {
    const user = this.tokenService.getUser<{ role: string }>();
    this.isAdmin = user?.role === 'admin';
    this.loadMissions();
  }

  loadMissions(): void {
    this.isLoading = true;
    this.missionService.getAll().subscribe({
      next: (res) => {
        this.missions = res.data;
        this.isLoading = false;
        this.loadMyEnrollments();
      },
      error: () => { this.toast.show('Failed to load missions', 'danger'); this.isLoading = false; }
    });
  }

  loadMyEnrollments(): void {
    this.missionService.getMyEnrollments().subscribe({
      next: (res) => {
        this.myEnrolledIds = new Set(res.data.map(m => m.id));
        this.missions.forEach(m => m.is_enrolled = this.myEnrolledIds.has(m.id));
      },
      error: () => {}
    });
  }

  get totalMissions(): number { return this.missions.filter(m => m.status === 'completed').length; }
  get totalPatients(): number { return this.missions.reduce((s, m) => s + (m.patients_served || 0), 0); }
  get totalVolunteers(): number { return this.missions.reduce((s, m) => s + (m.enrolled_count || 0), 0); }

  get filteredMissions(): Mission[] {
    if (this.activeTab === 'Upcoming') return this.missions.filter(m => m.status === 'upcoming' || m.status === 'ongoing');
    if (this.activeTab === 'Completed') return this.missions.filter(m => m.status === 'completed');
    return this.missions;
  }

  toggleEnroll(m: Mission): void {
    if (m.status === 'completed' || m.status === 'cancelled') return;
    if (m.is_enrolled) {
      this.missionService.unenroll(m.id).subscribe({
        next: () => { m.is_enrolled = false; m.enrolled_count--; this.toast.show('Withdrawn from mission', 'success'); },
        error: (err) => this.toast.show(err.error?.message || 'Failed to withdraw', 'danger')
      });
    } else {
      this.missionService.enroll(m.id).subscribe({
        next: () => { m.is_enrolled = true; m.enrolled_count++; this.toast.show('Enrolled as volunteer!', 'success'); },
        error: (err) => this.toast.show(err.error?.message || 'Failed to enroll', 'danger')
      });
    }
  }

  viewMission(m: Mission): void { this.selectedMission = m; }
  closeModal(): void { this.selectedMission = null; }

  getTypeLabel(type: string): string {
    return { medical_mission: 'Medical Mission', community_service: 'Community Service', awareness_drive: 'Awareness Drive' }[type] || type;
  }

  getTypeClass(type: string): string {
    return { medical_mission: 'mission', community_service: 'community', awareness_drive: 'awareness' }[type] || 'mission';
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'upcoming': return 'status-upcoming';
      case 'ongoing': return 'status-ongoing';
      case 'completed': return 'status-completed';
      case 'cancelled': return 'status-cancelled';
      default: return '';
    }
  }

  createMission(): void {
    if (!this.newMission.title || !this.newMission.mission_date) {
      this.toast.show('Title and date are required', 'danger');
      return;
    }
    this.isSaving = true;
    this.missionService.create(this.newMission).subscribe({
      next: () => {
        this.isSaving = false;
        this.showCreateMission = false;
        this.newMission = { title: '', type: 'medical_mission', mission_date: '', location: '', description: '', services: [], volunteers_target: 0 };
        this.loadMissions();
        this.toast.show('Mission created!', 'success');
      },
      error: (err) => { this.isSaving = false; this.toast.show(err.error?.message || 'Failed to create', 'danger'); }
    });
  }
}