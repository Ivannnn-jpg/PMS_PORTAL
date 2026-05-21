import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MissionService, Mission } from '../../../shared/services/mission.service';
import { ToastService } from '../../../shared/services/toast.service';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-missions',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, ConfirmDialogComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA], // avoids custom element errors
  templateUrl: './missions.html',
  styleUrls: ['./missions.css']
})
export class MissionsComponent implements OnInit {
  isLoading = false;
  isSaving = false;

  missions: Mission[] = [];
  searchTerm = '';
  statusFilter = '';
  viewMode: 'list' | 'calendar' = 'list';

  stats = { totalMissions: 0, totalVolunteers: 0, totalPatients: 0, upcomingCount: 0 };

  currentPage = 1;
  pageSize = 6;

  calendarMonth = new Date();
  weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  calendarDays: { date: Date; dayOfMonth: number; isCurrentMonth: boolean }[] = [];

  showConfirm = false;
  pendingDeleteId: number | null = null;

  modalVisible = false;
  isEdit = false;
  form: Partial<Mission> & { services_str?: string } = {};
  detailModalVisible = false;
  selectedMission: Mission | null = null;

  constructor(
    private missionService: MissionService,
    private toast: ToastService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadMissions();
    this.buildCalendar();
  }

  loadMissions(): void {
    this.isLoading = true;
    this.missionService.getAll().subscribe({
      next: (res) => {
        this.missions = res.data;
        this.isLoading = false;
        this.updateStats();
        this.buildCalendar();
      },
      error: () => { this.toast.show('Failed to load missions', 'danger'); this.isLoading = false; }
    });
  }

  updateStats(): void {
    const volunteers = this.missions.reduce((s, m) => s + (m.enrolled_count || 0), 0);
    const patients = this.missions.reduce((s, m) => s + (m.patients_served || 0), 0);
    const upcoming = this.missions.filter(m => m.status === 'upcoming' || m.status === 'ongoing').length;
    this.stats = { totalMissions: this.missions.length, totalVolunteers: volunteers, totalPatients: patients, upcomingCount: upcoming };
  }

  // ---------- Filters ----------
  get filteredMissions(): Mission[] {
    let f = [...this.missions];
    if (this.searchTerm) {
      const q = this.searchTerm.toLowerCase();
      f = f.filter(m => m.title.toLowerCase().includes(q) || (m.location ?? '').toLowerCase().includes(q));
    }
    if (this.statusFilter) f = f.filter(m => m.status === this.statusFilter);
    return f;
  }

  applyFilters(): void {
    this.currentPage = 1;
  }

  get totalPages(): number { return Math.max(1, Math.ceil(this.filteredMissions.length / this.pageSize)); }

  get paginatedMissions(): Mission[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredMissions.slice(start, start + this.pageSize);
  }

  changePage(p: number): void { this.currentPage = p; }

  // ---------- Navigate to form page (create/edit) ----------
  openModal(mission?: Mission): void {
    if (mission) {
      this.router.navigate(['/admin/missions', mission.id, 'edit']);
    } else {
      this.router.navigate(['/admin/missions/new']);
    }
  }

  closeModal(): void { this.modalVisible = false; }
  closeModalOnBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.closeModal();
  }
  saveMission(): void { /* handled by MissionFormComponent */ }

  // ---------- Delete ----------
  deleteMission(id: number): void { this.pendingDeleteId = id; this.showConfirm = true; }

  confirmDelete(): void {
    if (!this.pendingDeleteId) return;
    this.missionService.delete(this.pendingDeleteId).subscribe({
      next: () => { this.loadMissions(); this.toast.show('Mission removed', 'success'); },
      error: () => this.toast.show('Failed to delete', 'danger'),
    });
    this.pendingDeleteId = null;
    this.showConfirm = false;
  }

  cancelDelete(): void { this.pendingDeleteId = null; this.showConfirm = false; }

  // ---------- Detail modal ----------
  viewDetails(mission: Mission): void { this.selectedMission = mission; this.detailModalVisible = true; }
  closeDetailModal(): void { this.detailModalVisible = false; this.selectedMission = null; }
  closeDetailModalOnBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.closeDetailModal();
  }

  // ---------- Helpers ----------
  getTypeLabel(type: string): string {
    return {
      medical_mission: 'Medical Mission',
      community_service: 'Community Service',
      awareness_drive: 'Awareness Drive'
    }[type] ?? type;
  }

  // ---------- Calendar ----------
  buildCalendar(): void {
    const year = this.calendarMonth.getFullYear();
    const month = this.calendarMonth.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    this.calendarDays = [];
    for (let i = 0; i < firstDay; i++) {
      const d = new Date(year, month, 1 - (firstDay - i));
      this.calendarDays.push({ date: d, dayOfMonth: d.getDate(), isCurrentMonth: false });
    }
    for (let i = 1; i <= daysInMonth; i++) {
      this.calendarDays.push({ date: new Date(year, month, i), dayOfMonth: i, isCurrentMonth: true });
    }
    const remaining = 42 - this.calendarDays.length;
    for (let i = 1; i <= remaining; i++) {
      this.calendarDays.push({ date: new Date(year, month + 1, i), dayOfMonth: i, isCurrentMonth: false });
    }
  }

  shiftMonth(delta: number): void {
    this.calendarMonth = new Date(this.calendarMonth.getFullYear(), this.calendarMonth.getMonth() + delta, 1);
    this.buildCalendar();
  }

  hasMissionOn(date: Date): boolean {
    return this.missions.some(m => {
      const d = new Date(m.mission_date);
      return d.toDateString() === date.toDateString();
    });
  }
}