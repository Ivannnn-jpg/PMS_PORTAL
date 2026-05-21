import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ApiService } from '../../../../shared/services/api.service';
import { ToastService } from '../../../../shared/services/toast.service';
import { environment } from '../../../../../environment/environment';

@Component({
  selector: 'app-event-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './event-form.component.html',
  styleUrls: ['./event-form.component.scss'],
})
export class EventFormComponent implements OnInit {
  isEdit = false;
  editId: number | null = null;
  isSaving = false;
  isLoading = false;
  showPreview = false;
  dateFromCalendar = false;

  form: any = this.blank();
  agendaItems: { time: string; activity: string }[] = [];
  cpdBreakdown: { category: string; units: number }[] = [];
  imagePreview: string | null = null;
  imageFile: File | null = null;

  eventTypes = [
    'Seminar',
    'Webinar',
    'Workshop',
    'Convention',
    'Ethics',
    'Mission',
    'Research',
    'Training',
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private api: ApiService,
    private toast: ToastService,
    private http: HttpClient,
  ) {}

  ngOnInit(): void {
    // ── Read date from calendar query param (new event only) ──
    const dateParam = this.route.snapshot.queryParamMap.get('date');
    if (dateParam) {
      this.form.event_date = dateParam;
      this.dateFromCalendar = true;
    }

    const id = this.route.snapshot.paramMap.get('id');
    if (id && id !== 'new') {
      this.isEdit = true;
      this.editId = +id;
      this.isLoading = true;
      this.api.get<any>(`events/${this.editId}`).subscribe({
        next: (res: any) => {
          const evt = res.data ?? res;
          this.form = {
            ...evt,
            event_date: evt.event_date ? evt.event_date.slice(0, 10) : '',
          };
          this.agendaItems = evt.agenda_json ? JSON.parse(evt.agenda_json) : [];
          this.cpdBreakdown = evt.breakdown_json
            ? JSON.parse(evt.breakdown_json)
            : [];
          this.imagePreview = evt.image_url || null;
          this.isLoading = false;
        },
        error: () => {
          this.toast.show('Failed to load event', 'danger');
          this.isLoading = false;
          this.router.navigate(['/admin/events']);
        },
      });
    }
  }

  blank(): any {
    return {
      title: '',
      event_date: '',
      event_time: '',
      location: '',
      organizer: 'Pampanga Medical Society',
      description: '',
      full_description: '',
      type: 'Seminar',
      speaker: '',
      status: 'upcoming',
      cpd_units: 1,
      fee: 0,
      max_slots: 50,
      waitlist_enabled: false,
    };
  }

  get isValid(): boolean {
    return !!(
      this.form.title?.trim() &&
      this.form.event_date &&
      this.form.max_slots
    );
  }

  // ── Agenda ──
  addAgendaItem(): void {
    this.agendaItems.push({ time: '', activity: '' });
  }
  removeAgendaItem(i: number): void {
    this.agendaItems.splice(i, 1);
  }

  // ── CPD Breakdown ──
  addCpdBreakdown(): void {
    this.cpdBreakdown.push({ category: 'Live Activities', units: 0 });
  }
  removeCpdBreakdown(i: number): void {
    this.cpdBreakdown.splice(i, 1);
  }

  // ── Image ──
  onImageSelect(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      this.toast.show('Image must be under 4 MB', 'warning');
      return;
    }
    this.imageFile = file;
    const reader = new FileReader();
    reader.onload = (e: any) => { this.imagePreview = e.target.result; };
    reader.readAsDataURL(file);
  }

  clearImage(): void {
    this.imagePreview = null;
    this.imageFile = null;
    this.form.image_url = '';
  }

  /** Upload the selected image file and return a Promise<url|null> */
  private uploadImage(): Promise<string | null> {
    if (!this.imageFile) return Promise.resolve(this.form.image_url || null);

    return new Promise((resolve, reject) => {
      const fd = new FormData();
      fd.append('image', this.imageFile as File);
      // Auth interceptor adds the Bearer token automatically
      this.http
        .post<{ success: boolean; url: string }>(
          `${environment.apiUrl}/upload/event-image`,
          fd
        )
        .subscribe({
          next: (res) => resolve(`${environment.apiBase}${res.url}`),
          error: (err) => reject(err),
        });
    });
  }

  save(): void {
    if (!this.isValid) {
      this.toast.show('Title, date and max slots are required', 'danger');
      return;
    }
    this.isSaving = true;

    this.uploadImage()
      .then((imageUrl) => {
        const payload = {
          ...this.form,
          agenda_json: this.agendaItems.length ? JSON.stringify(this.agendaItems) : null,
          breakdown_json: this.cpdBreakdown.length ? JSON.stringify(this.cpdBreakdown) : null,
          image_url: imageUrl,
        };
        delete payload.id;
        delete payload.enrolled;
        delete payload.created_by;

        const obs = this.isEdit
          ? this.api.put(`events/${this.editId}`, payload)
          : this.api.post('events', payload);

        obs.subscribe({
          next: () => {
            this.toast.show(this.isEdit ? 'Event updated' : 'Event created', 'success');
            this.router.navigate(['/admin/events']);
          },
          error: (err: any) => {
            this.toast.show(err.error?.message || 'Save failed', 'danger');
            this.isSaving = false;
          },
        });
      })
      .catch((err) => {
        this.toast.show('Image upload failed — ' + (err.error?.message || 'try again'), 'danger');
        this.isSaving = false;
      });
  }

  cancel(): void {
    this.router.navigate(['/admin/events']);
  }
}
