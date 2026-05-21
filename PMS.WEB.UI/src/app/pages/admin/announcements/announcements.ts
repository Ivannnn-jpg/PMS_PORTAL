import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ToastService } from '../../../shared/services/toast.service';
import { AnnouncementService, Announcement } from '../../../shared/services/announcement.service';

@Component({
  selector: 'app-announcements',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './announcements.html',
  styleUrls: ['./announcements.css']
})
export class AnnouncementsComponent implements OnInit {
  announcements: Announcement[] = [];
  filteredAnnouncements: Announcement[] = [];
  isLoading = false;

  showConfirm = false;
  pendingDeleteId: number | null = null;

  filters = {
    search: '',
    priority: 'all',
    status: 'all',
    pinnedOnly: false
  };

  currentPage = 1;
  pageSize = 6;
  totalPages = 1;

  showModal = false;
  showDetailsModal = false;
  isEditMode = false;
  form: Announcement = this.getEmptyForm();
  tagsString = '';
  selectedAnnouncement: Announcement | null = null;

  statsCards = [
    { label: 'Total',  value: 0, icon: 'bi bi-megaphone',                bgColor: '#14362D' },
    { label: 'Pinned', value: 0, icon: 'bi bi-pin-fill',                  bgColor: '#2C5F53' },
    { label: 'Urgent', value: 0, icon: 'bi bi-exclamation-triangle-fill', bgColor: '#E8A735' },
    { label: 'Active', value: 0, icon: 'bi bi-check-circle-fill',         bgColor: '#1B7C5E' }
  ];

  constructor(
    private toast: ToastService,
    private announcementService: AnnouncementService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.isLoading = true;
    this.announcementService.getAll({ limit: 200 }).subscribe({
      next: (res) => {
        this.announcements = res.data;
        this.applyFilters();
        this.updateStats();
        this.isLoading = false;
      },
      error: () => {
        this.toast.show('Failed to load announcements', 'danger');
        this.isLoading = false;
      }
    });
  }

  updateStats(): void {
    this.statsCards[0].value = this.announcements.length;
    this.statsCards[1].value = this.announcements.filter(a => a.is_pinned).length;
    this.statsCards[2].value = this.announcements.filter(a => a.priority === 'urgent').length;
    this.statsCards[3].value = this.announcements.filter(a => a.status === 'active').length;
  }

  applyFilters(): void {
    let filtered = [...this.announcements];

    // Search
    if (this.filters.search.trim()) {
      const term = this.filters.search.toLowerCase();
      filtered = filtered.filter(a =>
        a.title.toLowerCase().includes(term) ||
        a.preview.toLowerCase().includes(term) ||
        a.full_content.toLowerCase().includes(term)
      );
    }
    // Priority dropdown
    if (this.filters.priority !== 'all') {
      filtered = filtered.filter(a => a.priority === this.filters.priority);
    }
    // Status dropdown
    if (this.filters.status !== 'all') {
      filtered = filtered.filter(a => a.status === this.filters.status);
    }
    // Pinned only checkbox
    if (this.filters.pinnedOnly) {
      filtered = filtered.filter(a => a.is_pinned);
    }

    // Sort: pinned first, then by date desc
    filtered.sort((a, b) => {
      if (a.is_pinned !== b.is_pinned) return a.is_pinned ? -1 : 1;
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });

    this.filteredAnnouncements = filtered;
    this.totalPages = Math.ceil(filtered.length / this.pageSize);
    this.currentPage = 1;
  }

  get paginatedAnnouncements(): Announcement[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredAnnouncements.slice(start, start + this.pageSize);
  }

  changePage(page: number): void { this.currentPage = page; }

  resetFilters(): void {
    this.filters = { search: '', priority: 'all', status: 'all', pinnedOnly: false };
    this.applyFilters();
  }

  getEmptyForm(): Announcement {
    return {
      title: '',
      preview: '',
      full_content: '',
      priority: 'normal',
      date: new Date().toISOString().slice(0, 10),
      author: 'Admin',
      tags: [],
      is_pinned: false,
      status: 'active',
      audience: 'all',
    };
  }

  openCreateModal(): void {
    this.router.navigate(['/admin/announcements/new']);
  }

  openEditModal(ann: Announcement): void {
    this.router.navigate(['/admin/announcements', ann.id, 'edit']);
  }

  closeModal(): void { this.showModal = false; }
  closeModalOnBackdrop(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('modal')) this.closeModal();
  }

  saveAnnouncement(): void { /* handled by AnnouncementFormComponent */ }

  togglePin(ann: Announcement): void {
    this.announcementService.togglePin(ann.id!).subscribe({
      next: (res) => {
        const idx = this.announcements.findIndex(a => a.id === ann.id);
        if (idx !== -1) this.announcements[idx] = res.data;
        this.updateStats();
        this.applyFilters();
      },
      error: () => this.toast.show('Failed to update pin', 'danger')
    });
  }

  toggleStatus(ann: Announcement): void {
    this.announcementService.toggleStatus(ann.id!).subscribe({
      next: (res) => {
        const idx = this.announcements.findIndex(a => a.id === ann.id);
        if (idx !== -1) this.announcements[idx] = res.data;
        this.updateStats();
        this.applyFilters();
      },
      error: () => this.toast.show('Failed to update status', 'danger')
    });
  }

  deleteAnnouncement(id: number): void {
    this.pendingDeleteId = id;
    this.showConfirm = true;
  }

  confirmDelete(): void {
    if (!this.pendingDeleteId) return;
    this.announcementService.delete(this.pendingDeleteId).subscribe({
      next: () => {
        this.toast.show('Announcement deleted', 'danger');
        this.pendingDeleteId = null;
        this.showConfirm = false;
        this.load();
      },
      error: () => this.toast.show('Failed to delete announcement', 'danger')
    });
  }

  cancelDelete(): void {
    this.pendingDeleteId = null;
    this.showConfirm = false;
  }
  cancelDeleteOnBackdrop(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('modal')) this.cancelDelete();
  }

  openDetailsModal(ann: Announcement): void {
    this.selectedAnnouncement = ann;
    this.showDetailsModal = true;
  }
  closeDetailsModal(): void {
    this.showDetailsModal = false;
    this.selectedAnnouncement = null;
  }
  closeDetailsModalOnBackdrop(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('modal')) this.closeDetailsModal();
  }
}