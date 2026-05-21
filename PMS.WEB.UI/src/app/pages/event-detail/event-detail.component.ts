import { Component, OnInit, OnDestroy, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ApiService } from '../../shared/services/api.service';
import { ToastService } from '../../shared/services/toast.service';
import { resolvePhotoUrl } from '../../shared/services/profile.service';
import { TokenService } from '../../shared/services/token.service';
import { EventsService } from '../../shared/services/events.service';
import { AuthUser } from '../../shared/models/auth-response.model';
import { environment } from '../../../environment/environment';
import { Html5Qrcode } from 'html5-qrcode';

interface EventDetail {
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
  event_date: string;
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
  eventQrData?: string | null;
  imageUrl?: string | null;
}

@Component({
  selector: 'app-event-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './event-detail.component.html',
  styleUrls: ['./event-detail.component.scss'],
})
export class EventDetailComponent implements OnInit, OnDestroy {
  event: EventDetail | null = null;
  isLoading = true;
  isActionLoading = false;
  notFound = false;
  showQr = false;

  attendees: any[] = [];
  isLoadingAttendees = false;

  // ── Scanner state ──
  private memberScanner: Html5Qrcode | null = null;
  memberScannerOpen = false;
  memberScannerActive = false;
  memberScannerStatus = '';
  memberScanResult: { action: string; cpdUnits: number } | null = null;
  readonly scanMode = 'camera';
  isUploadingQr = false;
  private lastScanText = '';
  private lastScanTime = 0;

  /** iOS Safari requires HTTPS for getUserMedia — use native capture input instead */
  readonly isIOS = typeof navigator !== 'undefined' &&
    /iPhone|iPad|iPod/i.test(navigator.userAgent);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private eventsService: EventsService,
    private api: ApiService,
    private toast: ToastService,
    private tokenService: TokenService,
    private http: HttpClient,
    private zone: NgZone,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) { this.notFound = true; this.isLoading = false; return; }
    this.loadEvent(id);
  }

  ngOnDestroy(): void {
    this.destroyScanner();
  }

  private loadEvent(id: number): void {
    this.eventsService.getById(id).subscribe({
      next: (res: any) => {
        this.event = this.mapEvent(res.data ?? res);
        this.loadRegistration(id);
        this.loadAttendees(id);
      },
      error: () => { this.notFound = true; this.isLoading = false; }
    });
  }

  private loadAttendees(id: number): void {
    this.isLoadingAttendees = true;
    this.api.get(`events/${id}/attendance`).subscribe({
      next: (res: any) => {
        this.attendees = res.data || [];
        this.isLoadingAttendees = false;
      },
      error: () => { this.isLoadingAttendees = false; }
    });
  }

  private loadRegistration(id: number): void {
    this.api.get('events/user/registrations').subscribe({
      next: (res: any) => {
        // Use Number() to guard against JSON string/number mismatch
        const reg = (res.data as any[]).find(
          (r: any) => Number(r.id) === id || Number(r.event_id) === id
        );
        if (reg && this.event) {
          this.event.isRegistered = true;
          this.event.registrationId = reg.registration_id;
          this.event.checkInTime = reg.check_in_time;
          this.event.checkOutTime = reg.check_out_time;
          this.event.receiptGenerated = !!reg.receipt_generated;
        }
        this.isLoading = false;
      },
      error: () => { this.isLoading = false; }
    });
  }

  /** Re-fetch registration state after a scan — does NOT touch isLoading */
  private refreshRegistration(): void {
    if (!this.event) return;
    const id = this.event.id;
    this.api.get('events/user/registrations').subscribe({
      next: (res: any) => {
        const reg = (res.data as any[]).find(
          (r: any) => Number(r.id) === id || Number(r.event_id) === id
        );
        if (reg && this.event) {
          this.event.isRegistered = true;
          this.event.registrationId = reg.registration_id;
          this.event.checkInTime    = reg.check_in_time;
          this.event.checkOutTime   = reg.check_out_time;
          this.event.receiptGenerated = !!reg.receipt_generated;
        }
      },
      error: () => {}
    });
  }

  private mapEvent(e: any): EventDetail {
    const date = new Date(e.event_date);
    return {
      id: e.id,
      title: e.title,
      description: e.description || '',
      fullDescription: e.full_description || e.description || '',
      type: (e.type || 'seminar').toLowerCase(),
      typeLabel: e.type || 'Event',
      status: e.status,
      month: date.toLocaleString('en-US', { month: 'long' }),
      day: date.getDate(),
      year: date.getFullYear(),
      event_date: e.event_date,
      time: e.event_time || 'TBD',
      venue: e.location || 'TBD',
      cpdUnits: e.cpd_units || 0,
      fee: e.fee || 0,
      organizer: e.organizer || 'PMS',
      enrolled: e.enrolled || 0,
      slots: e.max_slots || 0,
      isRegistered: false,
      eventQrData: e.event_qr_data || null,
      imageUrl: e.image_url || null,
    };
  }

  get checkInQrUrl(): string {
    if (!this.event) return '';
    const token = this.event.eventQrData || `EVENT:${this.event.id}`;
    const origin = window.location.origin;
    const url = `${origin}/member/checkin?token=${encodeURIComponent(token)}`;
    return `https://api.qrserver.com/v1/create-qr-code/?size=220x220&ecc=H&data=${encodeURIComponent(url)}`;
  }

  get qrImageUrl(): string {
    if (!this.event) return '';
    const user = this.tokenService.getUser<AuthUser>();
    const memberId = user?.id ?? 0;
    return `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(`${memberId}:${this.event.id}`)}`;
  }

  // ── Attendee helpers ──
  getAttendeePhoto(reg: any): string | null {
    return resolvePhotoUrl(reg.photo_url);
  }

  getAttendeeInitials(reg: any): string {
    const name: string = (reg.user_name || reg.email || '??').trim();
    const parts = name.split(' ').filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    return name.substring(0, 2).toUpperCase();
  }

  getAttendeeStatusLabel(reg: any): string {
    if (reg.check_out_time || reg.attendance_status === 'completed') return 'Completed';
    if (reg.check_in_time  || reg.attendance_status === 'checked_in') return 'Checked In';
    return 'Registered';
  }

  getAttendeeStatusClass(reg: any): string {
    if (reg.check_out_time || reg.attendance_status === 'completed') return 'att-done';
    if (reg.check_in_time  || reg.attendance_status === 'checked_in') return 'att-in';
    return 'att-registered';
  }

  get checkedInCount(): number  { return this.attendees.filter(r => r.check_in_time && !r.check_out_time).length; }
  get completedCount(): number  { return this.attendees.filter(r => !!r.check_out_time).length; }
  get pendingCount(): number    { return this.attendees.filter(r => !r.check_in_time).length; }

  get enrollmentPct(): number {
    if (!this.event?.slots) return 0;
    return Math.min(100, (this.event.enrolled / this.event.slots) * 100);
  }

  get slotsLeft(): number {
    if (!this.event?.slots) return 0;
    return Math.max(0, this.event.slots - this.event.enrolled);
  }

  register(): void {
    if (!this.event || this.isActionLoading) return;
    this.isActionLoading = true;
    this.api.post(`events/${this.event.id}/register`, {}).subscribe({
      next: (res: any) => {
        if (this.event) {
          this.event.isRegistered = true;
          this.event.enrolled++;
          this.event.registrationId = res.data?.id;
        }
        this.toast.show('Successfully registered!', 'success');
        this.isActionLoading = false;
      },
      error: (err: any) => {
        this.toast.show(err.error?.message || 'Registration failed', 'danger');
        this.isActionLoading = false;
      }
    });
  }

  unregister(): void {
    if (!this.event || this.isActionLoading) return;
    this.isActionLoading = true;
    this.http.delete(`${environment.apiUrl}/events/${this.event.id}/unregister`).subscribe({
      next: () => {
        if (this.event) {
          this.event.isRegistered = false;
          this.event.enrolled--;
          this.event.registrationId = undefined;
          this.event.checkInTime = null;
          this.event.checkOutTime = null;
        }
        this.toast.show('Unregistered successfully', 'success');
        this.isActionLoading = false;
      },
      error: (err: any) => {
        this.toast.show(err.error?.message || 'Failed to unregister', 'danger');
        this.isActionLoading = false;
      }
    });
  }

  downloadReceipt(): void {
    if (!this.event) return;
    this.http.get<any>(`${environment.apiUrl}/events/${this.event.id}/my-receipt`).subscribe({
      next: (res) => this.openReceiptWindow(res.data),
      error: (err) => this.toast.show(err.error?.message || 'Failed to load receipt', 'danger')
    });
  }

  private openReceiptWindow(r: any): void {
    const win = window.open('', '_blank', 'width=700,height=800');
    if (!win) return;
    const checkIn  = r.checkInTime  ? new Date(r.checkInTime).toLocaleString()  : '—';
    const checkOut = r.checkOutTime ? new Date(r.checkOutTime).toLocaleString() : '—';
    const evDate   = r.eventDate    ? new Date(r.eventDate).toLocaleDateString('en-PH', { year:'numeric', month:'long', day:'numeric' }) : '—';
    win.document.write(`<!DOCTYPE html><html><head><title>CPD Receipt</title>
      <style>body{font-family:'Segoe UI',sans-serif;max-width:640px;margin:40px auto;color:#222;}
      .header{text-align:center;border-bottom:2px solid #14362D;padding-bottom:16px;margin-bottom:24px;}
      .header h1{color:#14362D;margin:0;}
      .badge{display:inline-block;background:#14362D;color:#fff;padding:4px 12px;border-radius:20px;font-size:.8rem;margin-top:8px;}
      table{width:100%;border-collapse:collapse;margin:20px 0;}td{padding:10px 12px;border-bottom:1px solid #eee;}
      td:first-child{color:#666;width:45%;}td:last-child{font-weight:600;}
      .cpd-box{background:#f0faf5;border:2px solid #14362D;border-radius:8px;text-align:center;padding:16px;margin:20px 0;}
      .cpd-box .units{font-size:2.5rem;font-weight:800;color:#14362D;}
      .footer{text-align:center;font-size:.8rem;color:#999;margin-top:32px;border-top:1px solid #eee;padding-top:16px;}
      .print-btn{display:block;margin:24px auto;padding:10px 28px;background:#14362D;color:#fff;border:none;border-radius:6px;cursor:pointer;}
      @media print{.print-btn{display:none;}}</style>
    </head><body>
      <div class="header"><h1>Pampanga Medical Society</h1><p>CPD Attendance Receipt</p><span class="badge">${r.receiptNumber}</span></div>
      <table>
        <tr><td>Member Name</td><td>${r.memberName}</td></tr>
        <tr><td>Event</td><td>${r.eventTitle}</td></tr>
        <tr><td>Date</td><td>${evDate}</td></tr>
        <tr><td>Venue</td><td>${r.venue||'—'}</td></tr>
        <tr><td>Check-In</td><td>${checkIn}</td></tr>
        <tr><td>Check-Out</td><td>${checkOut}</td></tr>
      </table>
      <div class="cpd-box"><div class="units">${r.cpdUnits}</div><small>CPD Units Earned</small></div>
      <div class="footer"><p>Receipt No: ${r.receiptNumber} | Generated: ${new Date().toLocaleString()}</p></div>
      <button class="print-btn" onclick="window.print()">Print / Save as PDF</button>
    </body></html>`);
    win.document.close();
  }

  goBack(): void {
    this.router.navigate(['/member/events']);
  }

  // ── QR Scanner ─────────────────────────────────────────────────────────

  openScanner(): void {
    this.memberScannerOpen = true;
    this.memberScanResult = null;
    this.memberScannerStatus = 'Starting camera…';
    // Let Angular render the panel, then start scanner with DOM-ready retry
    setTimeout(() => this.startScanner(), 50);
  }

  closeScanner(): void {
    this.destroyScanner();
    this.memberScannerOpen = false;
    this.memberScanResult = null;
    this.isUploadingQr = false;
  }


  private async startScanner(): Promise<void> {
    // iOS uses native capture input — no streaming scanner needed
    if (this.isIOS) {
      this.zone.run(() => {
        this.memberScannerActive = false;
        this.memberScannerStatus = 'Tap "Open Camera" to scan';
      });
      return;
    }

    // Poll until the element is in the DOM (max 1 s, every 50 ms)
    let el: HTMLElement | null = null;
    for (let i = 0; i < 20; i++) {
      el = document.getElementById('event-detail-qr-reader');
      if (el) break;
      await new Promise<void>(r => setTimeout(r, 50));
    }
    if (!el) {
      this.zone.run(() => {
        this.memberScannerActive = false;
        this.memberScannerStatus = 'Camera could not initialize — try Upload tab';
      });
      return;
    }

    try {
      el.innerHTML = '';
      this.memberScanner = new Html5Qrcode('event-detail-qr-reader');
      const config = { fps: 15, qrbox: { width: 250, height: 250 } };
      const onScan = (text: string) => this.zone.run(() => this.onScanText(text));
      try {
        await this.memberScanner.start({ facingMode: 'environment' }, config, onScan, () => {});
      } catch {
        await this.memberScanner.start({ facingMode: 'user' }, config, onScan, () => {});
      }
      this.zone.run(() => {
        this.memberScannerActive = true;
        this.memberScannerStatus = 'Camera live — point at the event QR code';
      });
    } catch (err: any) {
      this.zone.run(() => {
        this.memberScannerActive = false;
        this.memberScannerStatus = err?.name === 'NotAllowedError'
          ? 'Camera permission denied — switch to Upload tab'
          : 'No camera found — switch to Upload tab';
      });
    }
  }

  async onQrFileSelected(fileInput: HTMLInputElement): Promise<void> {
    const file = fileInput.files?.[0];
    if (!file) return;
    this.isUploadingQr = true;
    this.memberScannerStatus = 'Reading QR code…';

    // ── Strategy 1: BarcodeDetector (iOS 17+ Safari, Chrome 83+) ──
    // Much more reliable for photos taken of screens
    if ('BarcodeDetector' in window) {
      try {
        const bd = new (window as any).BarcodeDetector({ formats: ['qr_code'] });
        const bitmap = await createImageBitmap(file);
        const codes: any[] = await bd.detect(bitmap);
        if (codes.length > 0) {
          this.zone.run(() => {
            this.isUploadingQr = false;
            this.onScanText(codes[0].rawValue);
          });
          fileInput.value = '';
          return;
        }
      } catch { /* fall through to html5-qrcode */ }
    }

    // ── Strategy 2: html5-qrcode scanFile fallback ──
    const tmpId = '__pms_ed_qr_tmp__';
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
        this.onScanText(text);
      });
    } catch {
      this.zone.run(() => {
        this.isUploadingQr = false;
        this.memberScannerStatus = 'Could not read QR code — try a clearer image.';
        this.toast.show('QR code not found in image', 'danger');
      });
    } finally {
      fileInput.value = '';
      document.getElementById(tmpId)?.remove();
    }
  }

  private onScanText(text: string): void {
    const now = Date.now();
    if (text === this.lastScanText && now - this.lastScanTime < 4000) return;
    this.lastScanText = text;
    this.lastScanTime = now;
    this.memberScannerStatus = 'Processing…';

    this.api.post('events/scan', { qrData: text }).subscribe({
      next: (res: any) => {
        this.memberScanResult = { action: res.action, cpdUnits: res.cpdUnits || 0 };
        if (this.event) {
          this.event.isRegistered = true;
          if (res.checkInTime)  this.event.checkInTime  = res.checkInTime;
          if (res.checkOutTime) this.event.checkOutTime = res.checkOutTime;
          if (res.receiptGenerated) this.event.receiptGenerated = true;
        }
        this.destroyScanner();
        this.memberScannerStatus = '';
        // Re-fetch from server so a page refresh shows consistent state
        this.refreshRegistration();
        const msgs: Record<string, string> = {
          REGISTERED_AND_CHECKED_IN: '✓ Registered & Checked In!',
          CHECK_IN:  '✓ Checked in successfully!',
          CHECK_OUT: `✓ Checked out — ${res.cpdUnits} CPD units awarded!`,
        };
        this.toast.show(msgs[res.action] || 'Attendance recorded', 'success');
      },
      error: (err: any) => {
        this.memberScannerStatus = 'Camera live — aim at event QR code';
        this.toast.show(err.error?.message || 'QR scan failed', 'danger');
      }
    });
  }

  saveEventQr(): void {
    if (!this.event) return;
    fetch(this.checkInQrUrl)
      .then(r => r.blob())
      .then(blob => {
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `Event-QR-${this.event!.title.replace(/\s+/g, '_')}.png`;
        link.click();
        URL.revokeObjectURL(link.href);
      })
      .catch(() => this.toast.show('Could not download QR image', 'danger'));
  }

  private destroyScanner(): void {
    if (this.memberScanner) {
      this.memberScanner.stop().catch(() => {});
      this.memberScanner = null;
    }
    this.memberScannerActive = false;
  }
}
