import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AnnouncementService, Announcement } from '../../../../shared/services/announcement.service';
import { ToastService } from '../../../../shared/services/toast.service';
@Component({
  selector: 'app-announcement-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './announcement-form.component.html',
  styleUrls: ['./announcement-form.component.scss'],
})
export class AnnouncementFormComponent implements OnInit {
  isEdit = false;
  editId: number | null = null;
  isSaving   = false;
  isLoading  = false;

  tagsString = '';
  charCount = 0;

  form: Announcement = this.blank();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private svc: AnnouncementService,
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
          this.tagsString = (res.data.tags ?? []).join(', ');
          this.charCount = (res.data.full_content ?? '').length;
          this.isLoading = false;
        },
        error: () => {
          this.toast.show('Failed to load announcement', 'danger');
          this.isLoading = false;
          this.router.navigate(['/admin/announcements']);
        },
      });
    }
  }

  blank(): Announcement {
    return {
      title: '', preview: '', full_content: '',
      priority: 'normal', date: new Date().toISOString().slice(0, 10),
      author: 'Admin', tags: [], is_pinned: false,
      status: 'active', audience: 'all',
    };
  }

  onContentChange(): void {
    this.charCount = (this.form.full_content ?? '').length;
  }

  autoPreview(): void {
    if (!this.form.preview && this.form.full_content) {
      this.form.preview = this.form.full_content.slice(0, 120).trim() + '…';
    }
  }

  get isValid(): boolean {
    return !!(this.form.title?.trim() && this.form.preview?.trim() && this.form.full_content?.trim());
  }

  save(): void {
    if (!this.isValid) {
      this.toast.show('Title, preview, and content are required', 'danger');
      return;
    }
    this.isSaving = true;
    const payload: Announcement = {
      ...this.form,
      tags: this.tagsString.split(',').map(t => t.trim()).filter(Boolean),
    };

    const obs$ = this.isEdit && this.editId
      ? this.svc.update(this.editId, payload)
      : this.svc.create(payload);

    obs$.subscribe({
      next: () => {
        this.toast.show(this.isEdit ? 'Announcement updated' : 'Announcement published', 'success');
        this.router.navigate(['/admin/announcements']);
      },
      error: () => {
        this.toast.show('Failed to save announcement', 'danger');
        this.isSaving = false;
      },
    });
  }

  cancel(): void { this.router.navigate(['/admin/announcements']); }
}
