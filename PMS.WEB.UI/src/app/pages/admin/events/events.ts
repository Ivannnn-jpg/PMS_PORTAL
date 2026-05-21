import { Component, OnInit, OnDestroy, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { ApiService } from '../../../shared/services/api.service';
import { ToastService } from '../../../shared/services/toast.service';
import { resolvePhotoUrl } from '../../../shared/services/profile.service';
import { Html5Qrcode } from 'html5-qrcode';

type PageView = 'calendar' | 'list';

interface CalendarDay {
  date: Date;
  dateStr: string;
  day: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  isWeekend: boolean;
  events: any[];
}

interface ScanBanner {
  type: 'success' | 'error';
  title: string;
  name: string;
  email: string;
  attendanceNote?: string;
}

@Component({
  selector: 'app-admin-events',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './events.html',
  styleUrls: ['./events.css'],
})
export class EventsComponent implements OnInit, OnDestroy {
  // ── View ──
  currentView: PageView = 'calendar';

  // ── Calendar State ──
  calendarYear: number = new Date().getFullYear();
  calendarMonth: number = new Date().getMonth();
  calendarDays: CalendarDay[] = [];
  selectedDate: string | null = null;
  selectedDateEvents: any[] = [];
  weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  get currentMonthLabel(): string {
    return `${this.months[this.calendarMonth]} ${this.calendarYear}`;
  }

  get calendarStats() {
    const evs = this.eventsInCurrentMonth();
    return {
      total: evs.length,
      upcoming: evs.filter((e) => e.status === 'upcoming').length,
      ongoing: evs.filter((e) => e.status === 'ongoing').length,
      cpd: evs.reduce((s, e) => s + (e.cpd_units || 0), 0),
    };
  }

  // ── Events List ──
  events: any[] = [];
  filteredEvents: any[] = [];
  paginatedEvents: any[] = [];
  searchTerm = '';
  statusFilter = 'all';
  typeFilter = 'all';
  monthFilter = 'all';
  currentPage = 1;
  pageSize = 10;
  totalPages = 1;
  distinctTypes: string[] = [];
  monthNames = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];

  // ── Attendance Modal ──
  showAttendanceModal = false;
  selectedEvent: any = null;
  registrations: any[] = [];
  scannerActive = false;
  isGeneratingQr: { [regId: number]: boolean } = {};

  // ── Scan Banner ──
  scanBanner: ScanBanner | null = null;
  scannerStatus = 'Starting camera…';
  private bannerTimer: any = null;
  private attendancePollTimer: any = null;

  // ── QR Expand ──
  expandedQrUrl: string | null = null;
  expandedQrName = '';

  // ── Member Preview ──
  previewReg: any = null;

  // ── Scanner ──
  private liveScanner: Html5Qrcode | null = null;
  private fileScanner: Html5Qrcode | null = null;
  private lastScanned = '';
  private lastScannedTime = 0;
  private readonly scanCooldown = 3000;

  // ── Innovation 2: Timed QR ──
  timedQrCode: string | null = null;        // base64 data URL
  timedQrCountdown = 30;                    // seconds remaining
  timedQrDashOffset = 0;                    // SVG stroke-dashoffset for ring
  timedQrLoading = false;
  private timedQrExpiresAt = 0;             // Unix ms when current code expires
  private timedQrWindowSec = 30;
  private timedQrTickTimer: any = null;     // setInterval for countdown tick
  private timedQrRefreshTimer: any = null;  // setTimeout for auto-refresh
  private readonly TQR_CIRCUMFERENCE = 2 * Math.PI * 46; // r=46 in SVG

  constructor(
    private api: ApiService,
    private toast: ToastService,
    private http: HttpClient,
    private zone: NgZone,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadEvents();
  }

  ngOnDestroy(): void {
    this.destroyScanner();
    this.stopTimedQR();
    if (this.attendancePollTimer) clearInterval(this.attendancePollTimer);
  }

  // ── Calendar ──────────────────────────────────────────────────────

  buildCalendar(): void {
    const today = new Date();
    const todayStr = this.toDateStr(today);
    const firstDay = new Date(this.calendarYear, this.calendarMonth, 1);
    const lastDay = new Date(this.calendarYear, this.calendarMonth + 1, 0);
    const startPad = firstDay.getDay();
    const days: CalendarDay[] = [];

    // Previous month padding
    for (let i = startPad - 1; i >= 0; i--) {
      const d = new Date(this.calendarYear, this.calendarMonth, -i);
      const ds = this.toDateStr(d);
      days.push({
        date: d,
        dateStr: ds,
        day: d.getDate(),
        isCurrentMonth: false,
        isToday: ds === todayStr,
        isWeekend: [0, 6].includes(d.getDay()),
        events: this.eventsOnDate(ds),
      });
    }

    // Current month
    for (let d = 1; d <= lastDay.getDate(); d++) {
      const date = new Date(this.calendarYear, this.calendarMonth, d);
      const ds = this.toDateStr(date);
      days.push({
        date,
        dateStr: ds,
        day: d,
        isCurrentMonth: true,
        isToday: ds === todayStr,
        isWeekend: [0, 6].includes(date.getDay()),
        events: this.eventsOnDate(ds),
      });
    }

    // Next month padding to fill 6 rows
    let next = 1;
    while (days.length % 7 !== 0) {
      const date = new Date(this.calendarYear, this.calendarMonth + 1, next++);
      const ds = this.toDateStr(date);
      days.push({
        date,
        dateStr: ds,
        day: date.getDate(),
        isCurrentMonth: false,
        isToday: ds === todayStr,
        isWeekend: [0, 6].includes(date.getDay()),
        events: this.eventsOnDate(ds),
      });
    }

    this.calendarDays = days;
  }

  toDateStr(d: Date): string {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  eventsOnDate(ds: string): any[] {
    return this.events.filter((e) => {
      if (!e.event_date) return false;
      return e.event_date.slice(0, 10) === ds;
    });
  }

  eventsInCurrentMonth(): any[] {
    const prefix = `${this.calendarYear}-${String(this.calendarMonth + 1).padStart(2, '0')}`;
    return this.events.filter((e) => e.event_date?.startsWith(prefix));
  }

  prevMonth(): void {
    if (this.calendarMonth === 0) {
      this.calendarMonth = 11;
      this.calendarYear--;
    } else this.calendarMonth--;
    this.selectedDate = null;
    this.selectedDateEvents = [];
    this.buildCalendar();
  }

  nextMonth(): void {
    if (this.calendarMonth === 11) {
      this.calendarMonth = 0;
      this.calendarYear++;
    } else this.calendarMonth++;
    this.selectedDate = null;
    this.selectedDateEvents = [];
    this.buildCalendar();
  }

  goToday(): void {
    this.calendarYear = new Date().getFullYear();
    this.calendarMonth = new Date().getMonth();
    this.selectDate(this.toDateStr(new Date()));
    this.buildCalendar();
  }

  selectDate(ds: string): void {
    this.selectedDate = ds;
    this.selectedDateEvents = this.eventsOnDate(ds);
    this.buildCalendar();
  }

  createOnDate(ds: string): void {
    this.router.navigate(['/admin/events/new'], { queryParams: { date: ds } });
  }

  getEventPillClass(status: string): string {
    if (status === 'upcoming') return 'pill-upcoming';
    if (status === 'ongoing') return 'pill-ongoing';
    return 'pill-completed';
  }

  getStatusBadgeClass(status: string): string {
    if (status === 'upcoming') return 'badge-upcoming';
    if (status === 'ongoing') return 'badge-ongoing';
    return 'badge-completed';
  }

  getStatusDotClass(status: string): string {
    return `dot-${status}`;
  }

  getSelectedDateLabel(): string {
    if (!this.selectedDate) return '';
    const d = new Date(this.selectedDate + 'T12:00:00');
    return d.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  }

  // ── Navigation ──
  setView(v: PageView): void {
    this.currentView = v;
  }
  goToCreate(): void {
    this.router.navigate(['/admin/events/new']);
  }
  goToEdit(event: any): void {
    this.router.navigate(['/admin/events', event.id, 'edit']);
  }
  goToList(): void {
    this.router.navigate(['/admin/events']);
  }

  getEventDotClass(status: string): string {
    if (status === 'upcoming') return 'dot-upcoming';
    if (status === 'ongoing') return 'dot-ongoing';
    return 'dot-completed';
  }

  // ── Events ──
  loadEvents(): void {
    this.api.get('events').subscribe({
      next: (res: any) => {
        this.events = res.data;
        this.applyFilters();
        this.buildCalendar();
        this.distinctTypes = [
          ...new Set<string>(this.events.map((e) => e.type).filter(Boolean)),
        ].sort();
      },
      error: () => this.toast.show('Failed to load events', 'danger'),
    });
  }

  applyFilters(): void {
    let f = [...this.events];
    if (this.searchTerm) {
      const t = this.searchTerm.toLowerCase();
      f = f.filter(
        (e) =>
          e.title?.toLowerCase().includes(t) ||
          e.location?.toLowerCase().includes(t),
      );
    }
    if (this.statusFilter !== 'all')
      f = f.filter((e) => e.status === this.statusFilter);
    if (this.typeFilter !== 'all')
      f = f.filter((e) => e.type === this.typeFilter);
    if (this.monthFilter !== 'all') {
      f = f.filter(
        (e) =>
          new Date(e.event_date).toLocaleString('en-US', { month: 'short' }) ===
          this.monthFilter,
      );
    }
    this.filteredEvents = f;
    this.totalPages = Math.ceil(f.length / this.pageSize) || 1;
    this.currentPage = 1;
    this.updatePaginated();
  }

  updatePaginated(): void {
    const start = (this.currentPage - 1) * this.pageSize;
    this.paginatedEvents = this.filteredEvents.slice(
      start,
      start + this.pageSize,
    );
  }

  changePage(page: number): void {
    this.currentPage = page;
    this.updatePaginated();
  }

  getEnrollmentPct(event: any): number {
    return event.max_slots
      ? Math.min((event.enrolled / event.max_slots) * 100, 100)
      : 0;
  }

  deleteEvent(id: number): void {
    if (!confirm('Delete this event permanently?')) return;
    this.api.delete(`events/${id}`).subscribe({
      next: () => {
        this.loadEvents();
        this.toast.show('Event deleted', 'danger');
      },
      error: () => this.toast.show('Delete failed', 'danger'),
    });
  }

  // ── Attendance Modal ──
  openAttendanceModal(event: any): void {
    this.selectedEvent = event;
    this.showAttendanceModal = true;
    this.registrations = [];
    this.lastScanned = '';
    this.lastScannedTime = 0;
    this.scanBanner = null;
    this.scannerStatus = 'Starting camera…';
    this.expandedQrUrl = null;
    this.isGeneratingQr = {};
    this.loadRegistrations(event.id);
    setTimeout(() => this.startLiveScanner(), 800);
    this.attendancePollTimer = setInterval(() => {
      if (this.selectedEvent) this.loadRegistrations(this.selectedEvent.id);
    }, 30_000);
  }

  closeAttendanceModal(): void {
    this.destroyScanner();
    this.stopTimedQR();
    this.scanBanner = null;
    this.expandedQrUrl = null;
    this.showAttendanceModal = false;
    this.selectedEvent = null;
    this.registrations = [];
    if (this.bannerTimer) clearTimeout(this.bannerTimer);
    if (this.attendancePollTimer) clearInterval(this.attendancePollTimer);
    this.attendancePollTimer = null;
  }

  loadRegistrations(eventId: number): void {
    this.api.get(`events/${eventId}/attendance`).subscribe({
      next: (res: any) => (this.registrations = res.data),
      error: () => this.toast.show('Failed to load attendees', 'danger'),
    });
  }

  async startLiveScanner(): Promise<void> {
    try {
      if (this.liveScanner) await this.stopLiveScanner();
      const element = document.getElementById('qr-live-reader');
      if (!element) return;
      element.innerHTML = '';
      this.scannerStatus = 'Opening camera...';
      this.liveScanner = new Html5Qrcode('qr-live-reader');
      const devices = await Html5Qrcode.getCameras();
      if (!devices || devices.length === 0) {
        this.scannerStatus = 'No camera found';
        return;
      }
      let cameraId = devices[0].id;
      const backCam = devices.find(
        (d) =>
          d.label.toLowerCase().includes('back') ||
          d.label.toLowerCase().includes('rear') ||
          d.label.toLowerCase().includes('environment'),
      );
      if (backCam) cameraId = backCam.id;
      const config = {
        fps: 15,
        qrbox: (w: number, h: number) => {
          const s = Math.floor(Math.min(w, h) * 0.75);
          return { width: s, height: s };
        },
        aspectRatio: 1,
        disableFlip: false,
        rememberLastUsedCamera: true,
      };
      await this.liveScanner.start(
        cameraId,
        config,
        (text: string) => {
          this.zone.run(() => this.onScanSuccess(text));
        },
        () => {},
      );
      this.zone.run(() => {
        this.scannerActive = true;
        this.scannerStatus = 'Camera live — scan QR';
      });
      setTimeout(() => {
        const video = document.querySelector(
          '#qr-live-reader video',
        ) as HTMLVideoElement;
        if (video) {
          video.setAttribute('playsinline', 'true');
          video.setAttribute('muted', 'true');
          video.autoplay = true;
          video.muted = true;
          video.style.width = '100%';
          video.style.height = '100%';
          video.style.objectFit = 'cover';
        }
      }, 500);
    } catch (err: any) {
      this.zone.run(() => {
        this.scannerActive = false;
        if (
          err?.name === 'NotAllowedError' ||
          err?.message?.includes('Permission')
        )
          this.scannerStatus = 'Camera permission denied';
        else if (err?.message?.includes('Requested device not found'))
          this.scannerStatus = 'No usable camera found';
        else this.scannerStatus = 'Unable to start camera';
      });
    }
  }

  async stopLiveScanner(): Promise<void> {
    try {
      if (this.liveScanner) {
        await this.liveScanner.stop();
        await this.liveScanner.clear();
      }
    } catch (e) {}
    this.liveScanner = null;
    this.scannerActive = false;
  }

  private destroyScanner(): void {
    if (this.liveScanner) {
      this.liveScanner.stop().catch(() => {});
      this.liveScanner = null;
    }
    if (this.fileScanner) {
      try {
        this.fileScanner.clear();
      } catch (_) {}
      this.fileScanner = null;
    }
    this.scannerActive = false;
  }

  onScanSuccess(decodedText: string): void {
    const now = Date.now();
    if (
      decodedText === this.lastScanned &&
      now - this.lastScannedTime < this.scanCooldown
    )
      return;
    this.lastScanned = decodedText;
    this.lastScannedTime = now;
    this.scannerStatus = 'Processing QR…';
    this.api
      .post(`events/${this.selectedEvent.id}/attendance/scan`, {
        qrData: decodedText,
      })
      .subscribe({
        next: (res: any) => {
          this.scannerStatus = 'Camera live — scan QR';
          const member = res.member || {};
          let actionLabel = '',
            bannerTitle = '';
          switch (res.action) {
            case 'CHECK_IN':
              bannerTitle = 'Checked In ✓';
              actionLabel = `Checked in at ${new Date().toLocaleTimeString()}`;
              break;
            case 'CHECK_OUT':
              bannerTitle = 'Checked Out ✓';
              actionLabel = `Checked out — ${member.cpd_units ?? this.selectedEvent?.cpd_units ?? 0} CPD unit(s) awarded`;
              break;
            case 'COMPLETED':
              bannerTitle = 'Already Completed';
              actionLabel = 'Attendance already fully recorded';
              break;
            default:
              bannerTitle = 'Scan Processed ✓';
              actionLabel = '';
          }
          this.showScanBanner({
            type: 'success',
            title: bannerTitle,
            name: member.user_name || 'Member',
            email: member.email || '',
            attendanceNote: actionLabel,
          });
          this.loadRegistrations(this.selectedEvent.id);
        },
        error: (err: any) => {
          this.scannerStatus = 'Camera live — scan QR';
          let msg = err.error?.message || 'Invalid or unrecognized QR';
          if (
            msg === 'Route not found' ||
            msg === 'Not Found' ||
            err.status === 0
          )
            msg = 'Server unreachable — check backend';
          this.showScanBanner({
            type: 'error',
            title: 'Scan Failed ✗',
            name: msg,
            email: '',
          });
        },
      });
  }

  private showScanBanner(banner: ScanBanner): void {
    if (this.bannerTimer) clearTimeout(this.bannerTimer);
    this.scanBanner = banner;
    this.bannerTimer = setTimeout(() => {
      this.scanBanner = null;
    }, 4500);
  }

  onQrFileUpload(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.scannerStatus = 'Reading QR from image…';
    if (!this.fileScanner) {
      const div = document.getElementById('qr-file-reader');
      if (div) this.fileScanner = new Html5Qrcode('qr-file-reader');
    }
    this.fileScanner
      ?.scanFile(file, true)
      .then((text: string) => {
        this.onScanSuccess(text);
        (event.target as HTMLInputElement).value = '';
        this.scannerStatus = 'Camera live — scan QR';
      })
      .catch(() => {
        this.scannerStatus = 'Camera live — scan QR';
        this.toast.show('Could not read QR. Try a clearer image.', 'danger');
        (event.target as HTMLInputElement).value = '';
      });
  }

  generateMissingQr(reg: any): void {
    this.isGeneratingQr[reg.id] = true;
    this.api
      .post(
        `events/${this.selectedEvent.id}/attendance/${reg.id}/generate-qr`,
        {},
      )
      .subscribe({
        next: (res: any) => {
          reg.qr_code = res.qrCode;
          reg.qr_data = res.qrData;
          delete this.isGeneratingQr[reg.id];
          this.toast.show('QR generated successfully', 'success');
        },
        error: (err: any) => {
          delete this.isGeneratingQr[reg.id];
          this.toast.show(
            err.error?.message || 'QR generation failed',
            'danger',
          );
        },
      });
  }

  expandQr(reg: any): void {
    this.expandedQrUrl = reg.qr_code || null;
    this.expandedQrName = reg.user_name || 'Member';
  }
  closeExpandQr(): void {
    this.expandedQrUrl = null;
  }
  openMemberPreview(reg: any): void {
    this.previewReg = reg;
  }
  closeMemberPreview(): void {
    this.previewReg = null;
  }

  /** Generate / regenerate the event-level QR for the currently open event */
  regenerateEventQR(): void {
    if (!this.selectedEvent) return;
    this.api
      .post(`events/${this.selectedEvent.id}/generate-event-qr`, {})
      .subscribe({
        next: (res: any) => {
          if (this.selectedEvent) {
            this.selectedEvent.event_qr_code = res.qrCode;
            this.selectedEvent.event_qr_data = res.qrData;
          }
          this.toast.show('Event QR generated successfully', 'success');
        },
        error: (err: any) =>
          this.toast.show(
            err.error?.message || 'Failed to generate event QR',
            'danger',
          ),
      });
  }

  downloadQr(reg: any): void {
    if (!reg.qr_code) {
      this.toast.show('No QR available for this member', 'warning');
      return;
    }
    const link = document.createElement('a');
    link.href = reg.qr_code;
    link.download = `QR-${(reg.user_name || 'member').replace(/\s+/g, '_')}-event${this.selectedEvent?.id || ''}.png`;
    link.click();
  }

  get checkedOutCount(): number {
    return this.registrations.filter((r) => r.check_out_time).length;
  }
  get checkedInCount(): number {
    return this.registrations.filter(
      (r) => r.check_in_time && !r.check_out_time,
    ).length;
  }
  get pendingCount(): number {
    return this.registrations.filter((r) => !r.check_in_time).length;
  }

  getAttendanceStatus(reg: any): string {
    if (reg.check_out_time) return 'Completed';
    if (reg.check_in_time) return 'Checked In';
    return 'Pending';
  }

  getRegPhoto(reg: any): string | null {
    return resolvePhotoUrl(reg.photo_url);
  }

  getStatusClass(reg: any): string {
    if (reg.check_out_time) return 'badge-done';
    if (reg.check_in_time) return 'badge-in';
    return 'badge-pending';
  }

  downloadReceipt(reg: any): void {
    this.api
      .post(`events/${this.selectedEvent.id}/attendance/receipt`, {
        registrationId: reg.id,
      })
      .subscribe({
        next: (res: any) => this.openReceiptWindow(res.data),
        error: (err) =>
          this.toast.show(
            err.error?.message || 'Failed to generate receipt',
            'danger',
          ),
      });
  }

  openReceiptWindow(r: any): void {
    const win = window.open('', '_blank', 'width=700,height=800');
    if (!win) return;
    const checkIn = r.checkInTime
      ? new Date(r.checkInTime).toLocaleString()
      : '—';
    const checkOut = r.checkOutTime
      ? new Date(r.checkOutTime).toLocaleString()
      : '—';
    const evDate = r.eventDate
      ? new Date(r.eventDate).toLocaleDateString('en-PH', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
      : '—';
    win.document.write(`<!DOCTYPE html><html><head>
      <title>CPD Attendance Receipt – ${r.receiptNumber}</title>
      <style>body{font-family:'Segoe UI',sans-serif;max-width:640px;margin:40px auto;color:#222;}.header{text-align:center;border-bottom:2px solid #14362D;padding-bottom:16px;margin-bottom:24px;}.header h1{color:#14362D;font-size:1.4rem;margin:0;}.header p{margin:4px 0;color:#555;}.badge{display:inline-block;background:#14362D;color:#fff;padding:4px 12px;border-radius:20px;font-size:.8rem;margin-top:8px;}table{width:100%;border-collapse:collapse;margin:20px 0;}td{padding:10px 12px;border-bottom:1px solid #eee;}td:first-child{color:#666;width:45%;}td:last-child{font-weight:600;}.cpd-box{background:#f0faf5;border:2px solid #14362D;border-radius:8px;text-align:center;padding:16px;margin:20px 0;}.cpd-box .units{font-size:2.5rem;font-weight:800;color:#14362D;}.footer{text-align:center;font-size:.8rem;color:#999;margin-top:32px;border-top:1px solid #eee;padding-top:16px;}.print-btn{display:block;margin:24px auto;padding:10px 28px;background:#14362D;color:#fff;border:none;border-radius:6px;cursor:pointer;}@media print{.print-btn{display:none;}}</style>
      </head><body>
      <div class="header"><h1>Pampanga Medical Society</h1><p>CPD Attendance Receipt</p><span class="badge">${r.receiptNumber}</span></div>
      <table><tr><td>Member Name</td><td>${r.memberName}</td></tr><tr><td>Email</td><td>${r.email}</td></tr><tr><td>Event</td><td>${r.eventTitle}</td></tr><tr><td>Date</td><td>${evDate}</td></tr><tr><td>Venue</td><td>${r.venue || '—'}</td></tr><tr><td>Check-In</td><td>${checkIn}</td></tr><tr><td>Check-Out</td><td>${checkOut}</td></tr></table>
      <div class="cpd-box"><div class="units">${r.cpdUnits}</div><small>CPD Units Earned</small></div>
      <div class="footer"><p>Official receipt issued by Pampanga Medical Society.</p><p>Receipt No: ${r.receiptNumber} | Generated: ${new Date().toLocaleString()}</p></div>
      <button class="print-btn" onclick="window.print()">Print / Save as PDF</button>
    </body></html>`);
    win.document.close();
  }

  // ────────────────────────────────────────────────────────────────────────────
  // Innovation 2 — Timed / HMAC-signed QR helpers
  // ────────────────────────────────────────────────────────────────────────────

  /** Fetch a fresh timed QR from the backend and start the countdown ticker. */
  fetchTimedQR(): void {
    if (!this.selectedEvent) return;
    this.timedQrLoading = true;
    this.api.get(`events/${this.selectedEvent.id}/timed-qr`).subscribe({
      next: (res: any) => {
        this.timedQrCode      = res.qrCode;
        this.timedQrExpiresAt = res.expiresAt;
        this.timedQrWindowSec = res.windowSeconds ?? 30;
        this.timedQrLoading   = false;
        this._startCountdown();
      },
      error: (err: any) => {
        this.timedQrLoading = false;
        this.toast.show(err.error?.message || 'Failed to fetch timed QR', 'danger');
      },
    });
  }

  /** Called when admin clicks "Start Live QR". */
  startTimedQR(): void {
    this.fetchTimedQR();
  }

  /** Stop all timed-QR timers and reset state. */
  stopTimedQR(): void {
    if (this.timedQrTickTimer)    clearInterval(this.timedQrTickTimer);
    if (this.timedQrRefreshTimer) clearTimeout(this.timedQrRefreshTimer);
    this.timedQrTickTimer    = null;
    this.timedQrRefreshTimer = null;
    this.timedQrCode         = null;
    this.timedQrCountdown    = 30;
    this.timedQrDashOffset   = 0;
  }

  private _startCountdown(): void {
    // Clear any previous timers
    if (this.timedQrTickTimer)    clearInterval(this.timedQrTickTimer);
    if (this.timedQrRefreshTimer) clearTimeout(this.timedQrRefreshTimer);

    const window = this.timedQrWindowSec;
    const circumference = this.TQR_CIRCUMFERENCE;

    // Tick every 100 ms for smooth ring animation
    this.timedQrTickTimer = setInterval(() => {
      const remaining = Math.max(0, this.timedQrExpiresAt - Date.now());
      this.timedQrCountdown  = Math.ceil(remaining / 1000);
      // Stroke-dashoffset goes from 0 (full circle) → circumference (empty)
      const fraction = remaining / (window * 1000);
      this.timedQrDashOffset = circumference * (1 - Math.min(1, fraction));
    }, 100);

    // Auto-fetch a new code 1 second before expiry
    const msUntilRefresh = Math.max(0, this.timedQrExpiresAt - Date.now() - 1000);
    this.timedQrRefreshTimer = setTimeout(() => {
      clearInterval(this.timedQrTickTimer);
      this.fetchTimedQR();
    }, msUntilRefresh);
  }
}
