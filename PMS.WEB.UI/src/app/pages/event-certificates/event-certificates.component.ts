import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import * as QRCode from 'qrcode';
import {
  CertificateService,
  Certificate,
  TYPE_LABEL,
  TYPE_COLOR,
  verificationUrl,
} from '../../shared/services/certificate.service';
import { ApiService } from '../../shared/services/api.service';
import { environment } from '../../../environment/environment';

export interface MemberCert extends Certificate {
  certNo: string;
  issuedBy: string;
  issuedDate: string;
  validUntil: string;
  holder: string;
  typeLabel: string;
  colorClass: string;
  verification_url: string;
  // for event-attendance certs only
  isEventCert?: boolean;
  eventId?: number;
  checkInTime?: string | null;
  checkOutTime?: string | null;
  eventDate?: string;
  venue?: string;
  eventTime?: string;
  receiptNumber?: string;
}

@Component({
  selector: 'app-event-certificates',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './event-certificates.component.html',
  styleUrls: ['./event-certificates.component.scss'],
})
export class EventCertificatesComponent implements OnInit {
  activeFilter = 'all';
  previewCert: MemberCert | null = null;
  qrCert: MemberCert | null = null;
  loading = true;
  certQrMap: Map<number | string, string> = new Map();

  filterDefs = [
    { value: 'all', label: 'All Certificates' },
    { value: 'Membership', label: 'Membership' },
    { value: 'CPD Certificate', label: 'CPD' },
    { value: 'Attendance', label: 'Attendance' },
    { value: 'Service', label: 'Service' },
    { value: 'Specialty', label: 'Specialty' },
  ];
  get filters() {
    return this.filterDefs;
  }

  certificates: MemberCert[] = [];
  eventCerts: MemberCert[] = [];

  get allCerts(): MemberCert[] {
    return [...this.eventCerts, ...this.certificates];
  }

  constructor(
    private certService: CertificateService,
    private api: ApiService,
    private http: HttpClient,
  ) {}

  async ngOnInit(): Promise<void> {
    await Promise.all([this.loadStaticCerts(), this.loadEventCerts()]);
    this.loading = false;
  }

  // ── Static society certificates (membership, specialty, etc.) ───────
  private loadStaticCerts(): Promise<void> {
    return new Promise((resolve) => {
      this.certService.getMy().subscribe({
        next: async (certs) => {
          this.certificates = certs
            .filter((c) => c.status === 'active')
            .map((c) => this.toView(c));
          await this.generateQRsFor(this.certificates);
          resolve();
        },
        error: () => resolve(),
      });
    });
  }

  // ── Event attendance certificates (from completed registrations) ─────
  private loadEventCerts(): Promise<void> {
    return new Promise((resolve) => {
      this.api.get('events/user/registrations').subscribe({
        next: async (res: any) => {
          const regs: any[] = res.data ?? [];
          // Only those with a check-out (attendance completed)
          const completed = regs.filter((r: any) => r.check_out_time);
          this.eventCerts = completed.map((r: any) => this.regToMemberCert(r));
          await this.generateQRsFor(this.eventCerts);
          resolve();
        },
        error: () => resolve(),
      });
    });
  }

  // Convert a registration row → MemberCert shape
  private regToMemberCert(r: any): MemberCert {
    const eventDate = r.event_date ? new Date(r.event_date) : null;
    const year = eventDate ? eventDate.getFullYear() : new Date().getFullYear();
    const regId = r.registration_id ?? r.id;
    const receiptNo = `PMS-${year}-${String(regId).padStart(6, '0')}`;
    const issuedDate = eventDate
      ? eventDate.toLocaleDateString('en-PH', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
      : '—';

    const origin = typeof window !== 'undefined' ? window.location.origin : '';

    return {
      // Certificate base fields (use synthetic id to avoid collision with real certs)
      id: `event-${regId}` as any,
      certificate_no: receiptNo,
      type: 'attendance' as any,
      title: r.title ?? 'Event Attendance',
      status: 'active' as any,
      issue_date: r.event_date ?? '',
      expiry_date: null as any,
      member_name: r.member_name ?? '',
      // View-model extras
      certNo: receiptNo,
      issuedBy: 'Pampanga Medical Society',
      issuedDate,
      validUntil: 'No expiry',
      holder: r.member_name ?? '',
      typeLabel: 'Attendance',
      colorClass: 'cert-green',
      // Public verify URL using certificate_no so QR code is a clickable link
      verification_url: `${origin}/cert/verify/${receiptNo}`,
      // Event-specific
      isEventCert: true,
      eventId: r.id,
      checkInTime: r.check_in_time ?? null,
      checkOutTime: r.check_out_time ?? null,
      eventDate: r.event_date,
      venue: r.location ?? '—',
      eventTime: r.event_time ?? '',
      receiptNumber: receiptNo,
      // CPD info via description field (optional)
      specialty: r.cpd_units ? `${r.cpd_units} CPD Units` : undefined,
    } as MemberCert;
  }

  private toView(c: Certificate): MemberCert {
    return {
      ...c,
      certNo: c.certificate_no,
      issuedBy: this.resolveIssuer(c),
      issuedDate: c.issue_date,
      validUntil: c.expiry_date ?? 'No expiry',
      holder: c.member_name ?? '',
      typeLabel: TYPE_LABEL[c.type] ?? c.type,
      colorClass: TYPE_COLOR[c.type] ?? 'cert-blue',
      verification_url: verificationUrl(c),
    };
  }

  private resolveIssuer(c: Certificate): string {
    const map: Record<string, string> = {
      membership: 'Pampanga Medical Society',
      cpd: 'Pampanga Medical Society',
      attendance: 'Pampanga Medical Society',
      service: 'PMS Medical Mission Committee',
      specialty: 'Philippine Medical Specialty Board',
      goodstanding: 'Pampanga Medical Society',
    };
    return map[c.type] ?? 'Pampanga Medical Society';
  }

  // ── QR generation ────────────────────────────────────────────────────

  private async generateQRsFor(certs: MemberCert[]): Promise<void> {
    for (const cert of certs) {
      if (!this.certQrMap.has(cert.id)) await this.buildQR(cert);
    }
  }

  private async buildQR(cert: MemberCert): Promise<void> {
    // Encode only the verification URL so scanning opens the verify page directly
    const url = await QRCode.toDataURL(cert.verification_url, {
      width: 300,
      margin: 2,
      color: { dark: '#14362D', light: '#FFFFFF' },
    });
    this.certQrMap.set(cert.id, url);
  }

  // ── Stats ─────────────────────────────────────────────────────────────

  get stats() {
    const all = this.allCerts;
    return {
      total: all.length,
      valid: all.filter(
        (c) => !c.expiry_date || new Date(c.expiry_date) > new Date(),
      ).length,
      cpdCerts: all.filter((c) => c.typeLabel === 'CPD Certificate').length,
      membershipCerts: all.filter((c) => c.typeLabel === 'Membership').length,
      attendanceCerts: all.filter((c) => c.typeLabel === 'Attendance').length,
    };
  }

  get filteredCerts(): MemberCert[] {
    const src = this.allCerts;
    if (this.activeFilter === 'all') return src;
    return src.filter((c) => c.typeLabel === this.activeFilter);
  }

  getFilterCount(value: string): number {
    if (value === 'all') return this.allCerts.length;
    return this.allCerts.filter((c) => c.typeLabel === value).length;
  }

  setFilter(value: string): void {
    this.activeFilter = value;
  }

  // ── Modal controls ────────────────────────────────────────────────────

  openPreview(cert: MemberCert): void {
    this.previewCert = cert;
  }
  previewCertificate(cert: MemberCert): void {
    this.previewCert = cert;
  }
  closeModal(): void {
    this.previewCert = null;
  }
  closeQRModal(): void {
    this.qrCert = null;
  }

  showQR(cert: MemberCert): void {
    this.qrCert = cert;
    if (!this.certQrMap.has(cert.id)) this.buildQR(cert);
  }

  // ── Download / share ──────────────────────────────────────────────────

  downloadQrCode(): void {
    if (!this.qrCert) return;
    const url = this.certQrMap.get(this.qrCert.id);
    if (url) {
      const a = document.createElement('a');
      a.download = `QR_${this.qrCert.certNo}.png`;
      a.href = url;
      a.click();
    }
  }

  downloadCertificate(cert: MemberCert): void {
    if (cert.isEventCert) {
      // For event certs, fetch the real receipt and open a print window
      this.http
        .get<any>(
          `${environment.apiUrl}/events/${this.extractEventId(cert)}/my-receipt`,
        )
        .subscribe({
          next: (res) => this.openReceiptWindow(res.data),
          error: () => alert('Receipt not available yet.'),
        });
      return;
    }
    // Fallback for non-event certs
    const content =
      `${cert.title}\nHolder: ${cert.holder}\nCertificate No: ${cert.certNo}` +
      `\nIssued by: ${cert.issuedBy}\nIssued: ${cert.issuedDate}\nValid until: ${cert.validUntil}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${cert.certNo}.txt`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  shareCertificate(cert: MemberCert): void {
    if (navigator.share) {
      navigator
        .share({ title: cert.title, url: cert.verification_url })
        .catch(() => {});
    } else {
      navigator.clipboard?.writeText(cert.verification_url);
      alert(`Verification link copied!\n${cert.verification_url}`);
    }
  }

  // ── Receipt print window (reused from events component) ──────────────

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
      <style>
        body{font-family:'Segoe UI',sans-serif;max-width:640px;margin:40px auto;color:#222;}
        .header{text-align:center;border-bottom:2px solid #14362D;padding-bottom:16px;margin-bottom:24px;}
        .header h1{color:#14362D;font-size:1.4rem;margin:0;}
        .badge{display:inline-block;background:#14362D;color:#fff;padding:4px 12px;border-radius:20px;font-size:.8rem;margin-top:8px;}
        table{width:100%;border-collapse:collapse;margin:20px 0;}
        td{padding:10px 12px;border-bottom:1px solid #eee;}
        td:first-child{color:#666;width:45%;}td:last-child{font-weight:600;}
        .cpd-box{background:#f0faf5;border:2px solid #14362D;border-radius:8px;text-align:center;padding:16px;margin:20px 0;}
        .cpd-box .units{font-size:2.5rem;font-weight:800;color:#14362D;}
        .footer{text-align:center;font-size:.8rem;color:#999;margin-top:32px;border-top:1px solid #eee;padding-top:16px;}
        .print-btn{display:block;margin:24px auto;padding:10px 28px;background:#14362D;color:#fff;border:none;border-radius:6px;cursor:pointer;}
        @media print{.print-btn{display:none;}}
      </style></head><body>
      <div class="header"><h1>Pampanga Medical Society</h1><p>CPD Attendance Receipt</p><span class="badge">${r.receiptNumber}</span></div>
      <table>
        <tr><td>Member Name</td><td>${r.memberName}</td></tr>
        <tr><td>Email</td><td>${r.email}</td></tr>
        <tr><td>Event</td><td>${r.eventTitle}</td></tr>
        <tr><td>Date</td><td>${evDate}</td></tr>
        <tr><td>Venue</td><td>${r.venue || '—'}</td></tr>
        <tr><td>Check-In</td><td>${checkIn}</td></tr>
        <tr><td>Check-Out</td><td>${checkOut}</td></tr>
      </table>
      <div class="cpd-box"><div class="units">${r.cpdUnits}</div><small>CPD Units Earned</small></div>
      <div class="footer"><p>Official receipt issued by Pampanga Medical Society.</p><p>Receipt No: ${r.receiptNumber} | Generated: ${new Date().toLocaleString()}</p></div>
      <button class="print-btn" onclick="window.print()">Print / Save as PDF</button>
    </body></html>`);
    win.document.close();
  }

  // Extract real event id from synthetic cert id ("event-42" → 42)
  private extractEventId(cert: MemberCert): number {
    return cert.eventId ?? Number(String(cert.id).replace('event-', ''));
  }
}
