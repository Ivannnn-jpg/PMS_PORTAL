import { Component, OnInit, OnDestroy, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { ApiService } from '../../shared/services/api.service';
import { ToastService } from '../../shared/services/toast.service';
import { TokenService } from '../../shared/services/token.service';
import { AuthUser } from '../../shared/models/auth-response.model';
import { environment } from '../../../environment/environment';
import { Html5Qrcode } from 'html5-qrcode';

interface UserEvent {
  id: number;
  title: string;
  description: string;
  fullDescription: string;
  type: string;
  typeLabel: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  month: string;
  day: number;
  year: number;
  dateStr: string;
  time: string;
  venue: string;
  cpdUnits: number;
  fee: number;
  organizer: string;
  enrolled: number;
  slots: number;
  isRegistered: boolean;
  registrationId?: number;
  checkInTime?: string | null;
  checkOutTime?: string | null;
  receiptGenerated?: boolean;
  qrCode?: string | null;
  qrData?: string | null;
  eventQrCode?: string | null;
  eventQrData?: string | null;
  speaker?: string;
  isMission?: boolean;
  missionSlotsLeft?: number;
  colleaguesGoing?: number;
  waitlistEnabled?: boolean;
  isWaitlisted?: boolean;
  waitlistPosition?: number | null;
  checkedInCount?: number;
  imageUrl?: string | null;
}

interface CalendarDay {
  date: Date;
  dateStr: string;
  day: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  isWeekend: boolean;
  events: UserEvent[];
}

const MISSION_SESSION_KEY = 'pms_mission_alerts_seen';

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './events.component.html',
  styleUrls: ['./events.component.scss']
})
export class EventsComponent implements OnInit, OnDestroy {
  // View modes
  currentView: 'calendar' | 'grid' = 'grid';
  calendarViewMode: 'month' | 'week' = 'month';
  weekHours: string[] = [];

  // Calendar state
  calendarYear: number = new Date().getFullYear();
  calendarMonth: number = new Date().getMonth();
  calendarDays: CalendarDay[] = [];
  selectedCalDate: string | null = null;
  selectedCalEvents: UserEvent[] = [];
  weekDays = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  months = ['January','February','March','April','May','June','July','August','September','October','November','December'];

  // List / filter
  activeTab: 'all' | 'upcoming' | 'registered' | 'completed' = 'all';
  searchQuery = '';
  typeFilter = 'all';
  filterTabs = [
    { key: 'all',        label: 'All Events',      icon: 'bi-calendar3' },
    { key: 'upcoming',   label: 'Upcoming',        icon: 'bi-clock' },
    { key: 'registered', label: 'My Registrations',icon: 'bi-bookmark-check-fill' },
    { key: 'completed',  label: 'Completed',       icon: 'bi-patch-check-fill' }
  ];
  distinctTypes: string[] = [];

  // Data
  events: UserEvent[] = [];
  isLoading = true;

  // Mission alert
  showMissionAlert = false;
  missionEvent: UserEvent | null = null;

  // Recommendations
  recommendations: UserEvent[] = [];
  recommendedBecause = '';

  // QR modal
  qrEvent: UserEvent | null = null;

  // Member scanner
  private memberScanner: Html5Qrcode | null = null;
  memberScannerEventId: number | null = null;
  memberScannerActive = false;
  memberScannerStatus = '';
  scanMode: 'camera' | 'upload' = 'camera';
  isUploadingQr = false;
  memberScanResult: { action: string; cpdUnits: number } | null = null;

  // Certificate
  showCertificate = false;
  certificateData: any = null;
  isLoadingCertificate = false;

  // Time slots for manual check‑in/out
  timeSlots: string[] = [];

  constructor(
    private api: ApiService,
    private toast: ToastService,
    private tokenService: TokenService,
    private http: HttpClient,
    private router: Router,
    private zone: NgZone
  ) {
    this.generateTimeSlots();
    this.generateWeekHours();
  }

  ngOnInit(): void {
    this.loadEvents();
    this.loadRecommendations();
    setInterval(() => this.refreshAttendanceCounts(), 30000);
  }

  ngOnDestroy(): void {
    this.destroyMemberScanner();
  }

  private generateTimeSlots(): void {
    for (let h = 6; h <= 22; h++) {
      this.timeSlots.push(`${String(h).padStart(2, '0')}:00`);
      if (h < 22) this.timeSlots.push(`${String(h).padStart(2, '0')}:30`);
    }
  }

  generateWeekHours(): void {
    this.weekHours = [];
    for (let h = 8; h <= 18; h++) {
      this.weekHours.push(`${h}:00`);
    }
  }

  getEventsAt(dayName: string, hour: string): UserEvent[] {
    const dayIndex = this.weekDays.indexOf(dayName);
    if (!this.selectedCalDate) return [];
    const baseDate = new Date(this.selectedCalDate);
    const targetDate = new Date(baseDate);
    targetDate.setDate(baseDate.getDate() + (dayIndex - baseDate.getDay()));
    const dateStr = this.toDateStr(targetDate);
    return this.eventsOnDate(dateStr).filter(ev => ev.time?.includes(hour));
  }

  trackByDateStr(index: number, day: CalendarDay): string {
    return day.dateStr;
  }

  loadEvents(): void {
    this.isLoading = true;
    this.api.get('events').subscribe({
      next: (res: any) => {
        this.events = res.data.map((e: any) => this.mapApiEvent(e));
        this.buildDistinctTypes();
        this.loadMyRegistrations();
        this.triggerMissionAlert();
        this.buildCalendar();
      },
      error: () => {
        this.toast.show('Failed to load events', 'danger');
        this.isLoading = false;
      }
    });
  }

  loadMyRegistrations(): void {
    this.api.get('events/user/registrations').subscribe({
      next: (res: any) => {
        const regs = res.data;
        this.events.forEach(ev => {
          const reg = regs.find((r: any) => r.id === ev.id);
          if (reg) {
            ev.isRegistered = true;
            ev.registrationId = reg.registration_id;
            ev.checkInTime = reg.check_in_time;
            ev.checkOutTime = reg.check_out_time;
            ev.receiptGenerated = !!reg.receipt_generated;
            ev.qrCode = reg.qr_code || null;
            ev.qrData = reg.qr_data || null;
          }
        });
        this.buildCalendar();
        this.isLoading = false;
      },
      error: () => {
        this.toast.show('Could not load your registrations', 'danger');
        this.isLoading = false;
      }
    });
  }

  refreshAttendanceCounts(): void {
    const eventIds = this.events.map(e => e.id);
    if (!eventIds.length) return;
    this.api.post('events/attendance/summary', { eventIds }).subscribe((res: any) => {
      const counts = res.data;
      this.events = this.events.map(ev => ({
        ...ev,
        checkedInCount: counts[ev.id]?.checkedIn || 0
      }));
      this.buildCalendar();
    });
  }

  mapApiEvent(e: any): UserEvent {
    const date = new Date(e.event_date);
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return {
      id: e.id,
      title: e.title,
      description: e.description || '',
      fullDescription: e.full_description || e.description || '',
      type: (e.type || 'seminar').toLowerCase(),
      typeLabel: e.type || 'Event',
      status: e.status,
      month: date.toLocaleString('en-US', { month: 'short' }).toUpperCase(),
      day: date.getDate(),
      year: date.getFullYear(),
      dateStr: `${y}-${m}-${d}`,
      time: e.event_time || 'TBD',
      venue: e.location || 'TBD',
      cpdUnits: e.cpd_units || 0,
      fee: e.fee || 0,
      organizer: e.organizer || 'PMS',
      enrolled: e.enrolled || 0,
      slots: e.max_slots || 0,
      isRegistered: false,
      eventQrCode: e.event_qr_code || null,
      eventQrData: e.event_qr_data || null,
      speaker: e.speaker || '',
      isMission: (e.type || '').toLowerCase().includes('mission'),
      missionSlotsLeft: e.max_slots ? Math.max(0, (e.max_slots || 0) - (e.enrolled || 0)) : undefined,
      colleaguesGoing: e.colleagues_going || Math.floor(Math.random() * 8),
      waitlistEnabled: !!e.waitlist_enabled,
      isWaitlisted: false,
      waitlistPosition: null,
      imageUrl: e.image_url || null,
    };
  }

  private buildDistinctTypes(): void {
    this.distinctTypes = [...new Set(this.events.map(e => e.typeLabel))];
  }

  private triggerMissionAlert(): void {
    if (sessionStorage.getItem(MISSION_SESSION_KEY)) return;
    const mission = this.events.find(e => e.isMission && e.status === 'upcoming');
    if (mission) {
      this.missionEvent = mission;
      this.showMissionAlert = true;
      sessionStorage.setItem(MISSION_SESSION_KEY, '1');
    }
  }

  closeMissionAlert(): void { this.showMissionAlert = false; }
  registerFromMission(): void {
    if (this.missionEvent) this.toggleRegister(this.missionEvent);
    this.showMissionAlert = false;
  }

  toggleRegister(event: UserEvent): void {
    if (event.status === 'completed') return;
    if (!event.isRegistered) {
      if (event.slots && event.enrolled >= event.slots) {
        this.toast.show('Event is fully booked', 'danger');
        return;
      }
      this.api.post(`events/${event.id}/register`, {}).subscribe({
        next: (res: any) => {
          event.isRegistered = true;
          event.enrolled++;
          event.registrationId = res.data?.id;
          this.toast.show('Registration successful! QR code is being generated.', 'success');
          setTimeout(() => this.loadMyRegistrations(), 800);
        },
        error: (err) => this.toast.show(err.error?.message || 'Registration failed', 'danger')
      });
    } else {
      this.http.delete(`${environment.apiUrl}/events/${event.id}/unregister`).subscribe({
        next: () => {
          event.isRegistered = false;
          event.enrolled--;
          event.registrationId = undefined;
          event.checkInTime = null;
          event.checkOutTime = null;
          event.qrCode = null;
          event.qrData = null;
          this.toast.show('Unregistered successfully', 'success');
        },
        error: (err) => this.toast.show(err.error?.message || 'Unregistration failed', 'danger')
      });
    }
  }

  viewEvent(event: UserEvent): void {
    this.router.navigate(['/member/events', event.id]);
  }

  // QR Modal
  openQrModal(event: UserEvent): void { this.qrEvent = event; }
  closeQrModal(): void { this.qrEvent = null; }

  get qrImageUrl(): string {
    if (!this.qrEvent) return '';
    if (this.qrEvent.qrCode) return this.qrEvent.qrCode;
    const user = this.tokenService.getUser<AuthUser>();
    const data = this.qrEvent.qrData || `${this.qrEvent.registrationId ?? '?'}:${user?.id ?? 0}:${this.qrEvent.id}`;
    return `https://api.qrserver.com/v1/create-qr-code/?size=260x260&data=${encodeURIComponent(data)}`;
  }

  downloadQr(event: UserEvent): void {
    const src = event.qrCode;
    if (!src) { this.toast.show('QR not available yet', 'warning'); return; }
    const link = document.createElement('a');
    link.href = src;
    link.download = `QR-${event.title.replace(/\s+/g, '_')}.png`;
    link.click();
  }

  downloadReceipt(event: UserEvent): void {
    this.http.get<any>(`${environment.apiUrl}/events/${event.id}/my-receipt`).subscribe({
      next: (res) => this.openReceiptWindow(res.data),
      error: (err) => this.toast.show(err.error?.message || 'Failed to load receipt', 'danger')
    });
  }

  private openReceiptWindow(r: any): void {
    const win = window.open('', '_blank', 'width=700,height=800');
    if (!win) return;
    win.document.write(`<!DOCTYPE html><html><head><title>CPD Attendance Receipt – ${r.receiptNumber}</title><style>body{font-family:'Segoe UI',sans-serif;max-width:640px;margin:40px auto;} .cpd-box{background:#f0faf5;border:2px solid #14362D;border-radius:8px;padding:16px;text-align:center;} .cpd-box .units{font-size:2.5rem;font-weight:800;color:#14362D;} .print-btn{display:block;margin:24px auto;padding:10px 28px;background:#14362D;color:#fff;border:none;border-radius:6px;cursor:pointer;} @media print{.print-btn{display:none;}}</style></head><body>
      <h2>Pampanga Medical Society – CPD Attendance Receipt</h2>
      <p><strong>Receipt #:</strong> ${r.receiptNumber}</p><p><strong>Member:</strong> ${r.memberName}</p>
      <p><strong>Event:</strong> ${r.eventTitle}</p><p><strong>Date:</strong> ${new Date(r.eventDate).toLocaleDateString()}</p>
      <p><strong>Venue:</strong> ${r.venue || '—'}</p><p><strong>Check‑In:</strong> ${r.checkInTime ? new Date(r.checkInTime).toLocaleString() : '—'}</p>
      <p><strong>Check‑Out:</strong> ${r.checkOutTime ? new Date(r.checkOutTime).toLocaleString() : '—'}</p>
      <div class="cpd-box"><div class="units">${r.cpdUnits}</div><div>CPD Units Earned</div></div>
      <button class="print-btn" onclick="window.print()">Save as PDF</button>
    </body></html>`);
    win.document.close();
  }

  // Stats
  get upcomingCount(): number { return this.events.filter(e => e.status === 'upcoming').length; }
  get registeredCount(): number { return this.events.filter(e => e.isRegistered).length; }
  get totalCpdAvailable(): number { return this.events.filter(e => e.status === 'upcoming').reduce((s, e) => s + e.cpdUnits, 0); }
  get thisMonthCount(): number {
    const m = new Date().toLocaleString('en-US', { month: 'short' }).toUpperCase();
    return this.events.filter(e => e.month === m && e.status === 'upcoming').length;
  }
  get earnedCpdUnits(): number {
    return this.events.filter(e => e.isRegistered && e.checkOutTime).reduce((s, e) => s + e.cpdUnits, 0);
  }

  get filteredEvents(): UserEvent[] {
    let f = [...this.events];
    if (this.activeTab === 'upcoming') f = f.filter(e => e.status === 'upcoming');
    if (this.activeTab === 'registered') f = f.filter(e => e.isRegistered);
    if (this.activeTab === 'completed') f = f.filter(e => e.status === 'completed' || (e.isRegistered && !!e.checkOutTime));
    if (this.typeFilter !== 'all') f = f.filter(e => e.typeLabel === this.typeFilter);
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      f = f.filter(e => e.title.toLowerCase().includes(q) || e.description.toLowerCase().includes(q) || e.venue.toLowerCase().includes(q));
    }
    return f;
  }

  applyFilters(): void {}
  setTab(key: string): void { this.activeTab = key as any; }
  resetFilters(): void { this.activeTab = 'all'; this.searchQuery = ''; this.typeFilter = 'all'; }
  setView(v: 'calendar' | 'grid'): void { this.currentView = v; }

  // Calendar helpers
  toDateStr(d: Date): string {
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  }

  eventsOnDate(ds: string): UserEvent[] {
    return this.events.filter(e => {
      if (e.dateStr === ds) return true;
      if (e.eventQrData?.startsWith('EVENT:')) return false;
      return false;
    });
  }

  buildCalendar(): void {
    const today = new Date();
    const todayStr = this.toDateStr(today);
    const firstDay = new Date(this.calendarYear, this.calendarMonth, 1);
    const lastDay = new Date(this.calendarYear, this.calendarMonth + 1, 0);
    const startPad = firstDay.getDay();
    const days: CalendarDay[] = [];

    for (let i = startPad - 1; i >= 0; i--) {
      const d = new Date(this.calendarYear, this.calendarMonth, -i);
      const ds = this.toDateStr(d);
      days.push({ date: d, dateStr: ds, day: d.getDate(), isCurrentMonth: false,
        isToday: ds === todayStr, isWeekend: [0,6].includes(d.getDay()), events: this.eventsOnDate(ds) });
    }
    for (let d = 1; d <= lastDay.getDate(); d++) {
      const date = new Date(this.calendarYear, this.calendarMonth, d);
      const ds = this.toDateStr(date);
      days.push({ date, dateStr: ds, day: d, isCurrentMonth: true,
        isToday: ds === todayStr, isWeekend: [0,6].includes(date.getDay()), events: this.eventsOnDate(ds) });
    }
    let next = 1;
    while (days.length % 7 !== 0) {
      const date = new Date(this.calendarYear, this.calendarMonth + 1, next++);
      const ds = this.toDateStr(date);
      days.push({ date, dateStr: ds, day: date.getDate(), isCurrentMonth: false,
        isToday: ds === todayStr, isWeekend: [0,6].includes(date.getDay()), events: this.eventsOnDate(ds) });
    }
    this.calendarDays = days;
  }

  prevMonth(): void {
    if (this.calendarMonth === 0) { this.calendarMonth = 11; this.calendarYear--; }
    else this.calendarMonth--;
    this.selectedCalDate = null;
    this.selectedCalEvents = [];
    this.buildCalendar();
  }

  nextMonth(): void {
    if (this.calendarMonth === 11) { this.calendarMonth = 0; this.calendarYear++; }
    else this.calendarMonth++;
    this.selectedCalDate = null;
    this.selectedCalEvents = [];
    this.buildCalendar();
  }

  goToday(): void {
    this.calendarYear = new Date().getFullYear();
    this.calendarMonth = new Date().getMonth();
    this.selectCalDate(this.toDateStr(new Date()));
    this.buildCalendar();
  }

  selectCalDate(ds: string): void {
    this.selectedCalDate = ds;
    this.selectedCalEvents = this.eventsOnDate(ds);
    this.buildCalendar();
  }

  // Member scanner
  openMemberScanner(event: UserEvent): void {
    this.memberScannerEventId = event.id;
    this.memberScanResult = null;
    this.memberScannerStatus = '';
    this.memberScannerActive = false;
    this.scanMode = 'camera';
    setTimeout(() => this.startMemberScanner(), 300);
  }

  setScanMode(mode: 'camera' | 'upload'): void {
    if (mode === this.scanMode) return;
    this.scanMode = mode;
    this.destroyMemberScanner();
    if (mode === 'camera') setTimeout(() => this.startMemberScanner(), 200);
  }

  closeMemberScanner(): void {
    this.destroyMemberScanner();
    this.memberScannerEventId = null;
    this.memberScanResult = null;
  }

  async onQrFileSelected(fileInput: HTMLInputElement): Promise<void> {
    const file = fileInput.files?.[0];
    if (!file) return;
    this.isUploadingQr = true;
    this.memberScannerStatus = 'Reading QR code…';
    const tmpId = '__pms_qr_tmp__';
    let tmpEl = document.getElementById(tmpId);
    if (!tmpEl) {
      tmpEl = document.createElement('div');
      tmpEl.id = tmpId;
      tmpEl.style.display = 'none';
      document.body.appendChild(tmpEl);
    }
    try {
      const scanner = new Html5Qrcode(tmpId);
      const text = await scanner.scanFile(file, false);
      this.zone.run(() => {
        this.isUploadingQr = false;
        this.onMemberScanText(text);
      });
    } catch {
      this.zone.run(() => {
        this.isUploadingQr = false;
        this.memberScannerStatus = 'Could not read QR code – try a clearer image.';
        this.toast.show('QR code not found in image', 'danger');
      });
    } finally {
      fileInput.value = '';
      document.getElementById(tmpId)?.remove();
    }
  }

  directCheckIn(event: UserEvent | undefined): void {
    if (!event) return;
    const qrData = event.eventQrData || `EVENT:${event.id}`;
    this.memberScannerStatus = 'Processing…';
    this.api.post('events/scan', { qrData }).subscribe({
      next: (res: any) => {
        this.memberScanResult = { action: res.action, cpdUnits: res.cpdUnits || 0 };
        const ev = this.events.find(e => e.id === event.id);
        if (ev) {
          ev.isRegistered = true;
          ev.checkInTime = res.checkInTime || ev.checkInTime;
          ev.checkOutTime = res.checkOutTime || ev.checkOutTime;
          ev.receiptGenerated = !!res.receiptGenerated;
        }
        this.destroyMemberScanner();
        this.memberScannerEventId = null;
        const msgMap: Record<string, string> = {
          REGISTERED_AND_CHECKED_IN: '✓ Registered & Checked In!',
          CHECK_IN: '✓ Checked in successfully!',
          CHECK_OUT: `✓ Checked out – ${res.cpdUnits} CPD units awarded!`
        };
        this.toast.show(msgMap[res.action] || 'Attendance recorded', 'success');
        setTimeout(() => this.loadMyRegistrations(), 500);
      },
      error: (err) => {
        this.memberScannerStatus = '';
        this.toast.show(err.error?.message || 'Check-in failed', 'danger');
      }
    });
  }

  getEventById(id: number | null): UserEvent | undefined {
    return this.events.find(e => e.id === id);
  }

  private async startMemberScanner(): Promise<void> {
    try {
      if (this.memberScanner) {
        await this.memberScanner.stop().catch(() => {});
        this.memberScanner = null;
      }
      const el = document.getElementById('member-qr-reader');
      if (!el) return;
      el.innerHTML = '';
      this.memberScanner = new Html5Qrcode('member-qr-reader');
      const config = { fps: 15, qrbox: { width: 250, height: 250 } };
      const onScan = (text: string) => this.zone.run(() => this.onMemberScanText(text));
      try {
        await this.memberScanner.start({ facingMode: 'environment' }, config, onScan, () => {});
      } catch {
        await this.memberScanner.start({ facingMode: 'user' }, config, onScan, () => {});
      }
      this.zone.run(() => {
        this.memberScannerActive = true;
        this.memberScannerStatus = 'Camera live – point at event QR code';
      });
    } catch (err: any) {
      this.zone.run(() => {
        this.memberScannerActive = false;
        this.memberScannerStatus = err?.name === 'NotAllowedError'
          ? 'Camera permission denied – switch to Upload tab'
          : 'No camera found – switch to Upload tab';
      });
    }
  }

  private lastMemberScan = '';
  private lastMemberScanTime = 0;

  private onMemberScanText(text: string): void {
    const now = Date.now();
    if (text === this.lastMemberScan && now - this.lastMemberScanTime < 4000) return;
    this.lastMemberScan = text;
    this.lastMemberScanTime = now;
    this.memberScannerStatus = 'Processing…';
    this.api.post('events/scan', { qrData: text }).subscribe({
      next: (res: any) => {
        this.memberScanResult = { action: res.action, cpdUnits: res.cpdUnits || 0 };
        const ev = this.events.find(e => e.id === this.memberScannerEventId);
        if (ev) {
          ev.isRegistered = true;
          ev.checkInTime = res.checkInTime || ev.checkInTime;
          ev.checkOutTime = res.checkOutTime || ev.checkOutTime;
          ev.receiptGenerated = !!res.receiptGenerated;
        }
        this.destroyMemberScanner();
        this.memberScannerStatus = '';
        let msg = '';
        switch (res.action) {
          case 'REGISTERED_AND_CHECKED_IN': msg = '✓ Registered & Checked In!'; break;
          case 'CHECK_IN': msg = '✓ Checked in successfully!'; break;
          case 'CHECK_OUT': msg = `✓ Checked out – ${res.cpdUnits} CPD units awarded!`; break;
          default: msg = 'Attendance recorded';
        }
        this.toast.show(msg, 'success');
        setTimeout(() => this.loadMyRegistrations(), 500);
      },
      error: (err) => {
        this.memberScannerStatus = 'Camera live – aim at event QR code';
        this.toast.show(err.error?.message || 'QR scan failed', 'danger');
      }
    });
  }

  private destroyMemberScanner(): void {
    if (this.memberScanner) {
      this.memberScanner.stop().catch(() => {});
      this.memberScanner = null;
    }
    this.memberScannerActive = false;
    this.memberScannerStatus = '';
  }

  getEnrollmentPct(event: UserEvent): number {
    if (!event.slots) return 0;
    return Math.min(100, (event.enrolled / event.slots) * 100);
  }

  getAttStep(event: UserEvent): number {
    if (event.checkOutTime || event.receiptGenerated) return 2;
    if (event.checkInTime) return 1;
    return 0;
  }

  openCertificate(event: UserEvent): void {
    this.isLoadingCertificate = true;
    this.showCertificate = true;
    this.api.get(`events/${event.id}/my-receipt`).subscribe({
      next: (res: any) => {
        this.certificateData = res.data;
        this.isLoadingCertificate = false;
      },
      error: () => {
        this.isLoadingCertificate = false;
        this.toast.show('Could not load certificate data', 'danger');
        this.showCertificate = false;
      }
    });
  }

  closeCertificate(): void {
    this.showCertificate = false;
    this.certificateData = null;
  }

  printCertificate(): void { window.print(); }

  loadRecommendations(): void {
    this.api.get('events/recommended').subscribe({
      next: (res: any) => {
        this.recommendations = (res.events || []).map((e: any) => this.mapApiEvent(e));
        this.recommendedBecause = res.weakCategory || '';
      },
      error: () => {}
    });
  }

  isEventFull(event: UserEvent): boolean {
    return !!event.slots && event.enrolled >= event.slots;
  }

  joinWaitlist(event: UserEvent): void {
    this.api.post(`events/${event.id}/waitlist`, {}).subscribe({
      next: (res: any) => {
        event.isWaitlisted = true;
        event.waitlistPosition = res.data?.position ?? null;
        this.toast.show(`Added to waitlist at position #${res.data?.position}`, 'success');
      },
      error: (err) => this.toast.show(err.error?.message || 'Could not join waitlist', 'danger')
    });
  }

  leaveWaitlist(event: UserEvent): void {
    this.http.delete(`${environment.apiUrl}/events/${event.id}/waitlist`).subscribe({
      next: () => {
        event.isWaitlisted = false;
        event.waitlistPosition = null;
        this.toast.show('Removed from waitlist', 'success');
      },
      error: (err) => this.toast.show(err.error?.message || 'Could not leave waitlist', 'danger')
    });
  }
}