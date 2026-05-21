import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as QRCode from 'qrcode';
import {
  CertificateService,
  Certificate,
  TYPE_LABEL,
  TYPE_COLOR,
  verificationUrl,
} from '../../../shared/services/certificate.service';
import { MembersService } from '../../../shared/services/member.service';
import { ToastService } from '../../../shared/services/toast.service';

interface Member { id: number; full_name: string; membership_id: string; email: string; }

@Component({
  selector: 'app-certificates',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './certificates.html',
  styleUrls: ['./certificates.css'],
})
export class CertificatesComponent implements OnInit {
  @ViewChild('qrImage') qrImageElement!: ElementRef<HTMLImageElement>;

  certificates:         Certificate[] = [];
  filteredCertificates: Certificate[] = [];

  membersList:    Member[] = [];
  membersLoading  = false;
  loading         = false;

  filters = { search: '', type: 'all', status: 'all' };
  currentPage = 1;
  pageSize    = 8;
  totalPages  = 1;

  statsCards = [
    { label: 'Total Certificates', value: 0, icon: 'bi bi-award',        bgColor: '#14362D' },
    { label: 'Active',             value: 0, icon: 'bi bi-check-circle',  bgColor: '#10B981' },
    { label: 'Expiring Soon',      value: 0, icon: 'bi bi-hourglass',     bgColor: '#F59E0B' },
    { label: 'Revoked',            value: 0, icon: 'bi bi-slash-circle',  bgColor: '#DC2626' },
  ];

  showIssueModal   = false;
  showQRModal      = false;
  showDetailsModal = false;
  showConfirm      = false;
  pendingDeleteId: number | null = null;

  form: any = {};
  currentCertificate:  Certificate | null = null;
  selectedCertificate: Certificate | null = null;
  qrCodeDataUrl: string | null = null;
  isSubmitting = false;

  constructor(
    private certService:    CertificateService,
    private membersService: MembersService,
    private toast:          ToastService,
  ) {}

  ngOnInit(): void {
    this.loadCertificates();
    this.loadMembers();
  }

  // ── Data loading ──────────────────────────────────────────────────

  loadCertificates(): void {
    this.loading = true;
    this.certService.getAll().subscribe({
      next: (res) => {
        this.certificates = (res.data || []).map(c => this.enrich(c));
        this.applyFilters();
        this.updateStats();
        this.loading = false;
      },
      error: () => {
        this.toast.show('Failed to load certificates', 'danger');
        this.loading = false;
      },
    });
  }

  private enrich(c: Certificate): Certificate & { typeLabel: string; colorClass: string; verification_url: string } {
    return {
      ...c,
      typeLabel:        TYPE_LABEL[c.type] ?? c.type,
      colorClass:       TYPE_COLOR[c.type] ?? 'cert-blue',
      verification_url: verificationUrl(c),
      membership_id:    c.membership_id ?? `PMS-${String(c.user_id).padStart(4, '0')}`,
    };
  }

  loadMembers(): void {
    this.membersLoading = true;
    this.membersService.getMembers().subscribe({
      next: (res) => {
        const raw = res.data || [];
        this.membersList = raw
          .filter((m: any) => m.status === 'active')
          .map((m: any) => ({
            id:           m.user_id,
            full_name:    [m.first_name, m.middle_name, m.last_name].filter(Boolean).join(' '),
            membership_id: `PMS-${String(m.user_id).padStart(4, '0')}`,
            email:        m.email,
          }));
        this.membersLoading = false;
      },
      error: () => {
        this.toast.show('Could not load members list', 'warning');
        this.membersLoading = false;
      },
    });
  }

  // ── Stats ──────────────────────────────────────────────────────────

  updateStats(): void {
    const now = new Date();
    const expiringSoon = this.certificates.filter(c => {
      if (!c.expiry_date || c.status !== 'active') return false;
      const diff = (new Date(c.expiry_date).getTime() - now.getTime()) / 86_400_000;
      return diff <= 30 && diff > 0;
    }).length;

    this.statsCards[0].value = this.certificates.length;
    this.statsCards[1].value = this.certificates.filter(c => c.status === 'active').length;
    this.statsCards[2].value = expiringSoon;
    this.statsCards[3].value = this.certificates.filter(c => c.status === 'revoked').length;
  }

  // ✅ Helper for preview (used in template)
  getMemberName(memberId: number): string {
    const member = this.membersList.find(m => m.id === memberId);
    return member ? member.full_name : '';
  }

  // ── Filtering / Pagination ────────────────────────────────────────

  applyFilters(): void {
    let list = [...this.certificates];
    const q = this.filters.search.toLowerCase();
    if (q) list = list.filter(c =>
      (c.member_name  ?? '').toLowerCase().includes(q) ||
      c.title.toLowerCase().includes(q) ||
      c.certificate_no.toLowerCase().includes(q)
    );
    if (this.filters.type   !== 'all') list = list.filter(c => c.type   === this.filters.type);
    if (this.filters.status !== 'all') list = list.filter(c => c.status === this.filters.status);

    this.filteredCertificates = list.sort(
      (a, b) => new Date(b.issue_date).getTime() - new Date(a.issue_date).getTime()
    );
    this.totalPages  = Math.max(1, Math.ceil(this.filteredCertificates.length / this.pageSize));
    this.currentPage = 1;
  }

  get paginatedCertificates(): Certificate[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredCertificates.slice(start, start + this.pageSize);
  }

  changePage(page: number): void { this.currentPage = page; }

  resetFilters(): void {
    this.filters = { search: '', type: 'all', status: 'all' };
    this.applyFilters();
  }

  // ── Issue Modal ───────────────────────────────────────────────────

  openIssueModal(): void {
    this.form = {
      member_id:   null,
      title:       '',
      type:        'cpd',
      issue_date:  new Date().toISOString().slice(0, 10),
      expiry_date: '',
      description: '',
    };
    this.showIssueModal = true;
  }

  closeIssueModal(): void { this.showIssueModal = false; }
  closeIssueModalOnBackdrop(e: MouseEvent): void {
    if ((e.target as HTMLElement).classList.contains('modal')) this.closeIssueModal();
  }

  issueCertificate(): void {
    if (!this.form.member_id || !this.form.title || !this.form.issue_date) {
      this.toast.show('Please fill all required fields', 'danger');
      return;
    }
    this.isSubmitting = true;
    this.certService.issue({
      user_id:     +this.form.member_id,
      title:       this.form.title,
      type:        this.form.type,
      issue_date:  this.form.issue_date,
      expiry_date: this.form.expiry_date || null,
      description: this.form.description || undefined,
    }).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.toast.show(`Certificate "${this.form.title}" issued`, 'success');
        this.closeIssueModal();
        this.loadCertificates();
      },
      error: (err) => {
        this.isSubmitting = false;
        this.toast.show(err.error?.message || 'Failed to issue certificate', 'danger');
      },
    });
  }

  // ── Revoke / Delete ───────────────────────────────────────────────

  revokeCertificate(id: number): void {
    this.certService.revoke(id).subscribe({
      next: () => {
        this.toast.show('Certificate revoked', 'warning');
        this.loadCertificates();
      },
      error: () => this.toast.show('Failed to revoke certificate', 'danger'),
    });
  }

  deleteCertificate(id: number): void {
    this.pendingDeleteId = id;
    this.showConfirm = true;
  }

  confirmDelete(): void {
    if (this.pendingDeleteId == null) return;
    this.certService.delete(this.pendingDeleteId).subscribe({
      next: () => {
        this.toast.show('Certificate deleted', 'danger');
        this.loadCertificates();
      },
      error: () => this.toast.show('Failed to delete certificate', 'danger'),
    });
    this.pendingDeleteId = null;
    this.showConfirm = false;
  }

  cancelDelete(): void { this.pendingDeleteId = null; this.showConfirm = false; }

  // ── QR Code ───────────────────────────────────────────────────────

  async showQRCode(cert: any): Promise<void> {
    this.currentCertificate = cert;
    try {
      this.qrCodeDataUrl = await QRCode.toDataURL(JSON.stringify({
        cert_no:    cert.certificate_no,
        member:     cert.member_name,
        title:      cert.title,
        issue_date: cert.issue_date,
        verify_url: cert.verification_url,
      }), { width: 300, margin: 2 });
    } catch {
      this.qrCodeDataUrl = null;
      this.toast.show('Failed to generate QR code', 'danger');
    }
    this.showQRModal = true;
  }

  closeQRModal(): void { this.showQRModal = false; this.qrCodeDataUrl = null; this.currentCertificate = null; }
  closeQRModalOnBackdrop(e: MouseEvent): void {
    if ((e.target as HTMLElement).classList.contains('modal')) this.closeQRModal();
  }

  downloadQR(): void {
    if (!this.qrCodeDataUrl) return;
    const a = document.createElement('a');
    a.download = `qr_${(this.currentCertificate as any)?.certificate_no ?? 'cert'}.png`;
    a.href = this.qrCodeDataUrl;
    a.click();
    this.toast.show('QR code downloaded', 'success');
  }

  // ── Details Modal ─────────────────────────────────────────────────

  openDetailsModal(cert: Certificate): void { this.selectedCertificate = cert; this.showDetailsModal = true; }
  closeDetailsModal(): void                 { this.showDetailsModal = false; this.selectedCertificate = null; }
  closeDetailsModalOnBackdrop(e: MouseEvent): void {
    if ((e.target as HTMLElement).classList.contains('modal')) this.closeDetailsModal();
  }

  // ── PIN Management ────────────────────────────────────────────────

  regeneratePin(cert: Certificate): void {
    if (!confirm(`Regenerate PIN for certificate "${cert.title}"?\nThe new PIN will be derived from the member's current PRC license number.`)) return;
    this.certService.regeneratePin(cert.id).subscribe({
      next: (res) => this.toast.show(res.message ?? 'PIN regenerated successfully', 'success'),
      error: (err) => this.toast.show(err.error?.message ?? 'Failed to regenerate PIN', 'danger'),
    });
  }

  // ── Download PDF ──────────────────────────────────────────────────

  downloadPDF(cert: any): void {
    const blob = new Blob(
      [`Certificate: ${cert.title}\nMember: ${cert.member_name}\nCert No: ${cert.certificate_no}\nIssued: ${cert.issue_date}`],
      { type: 'application/pdf' }
    );
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${cert.certificate_no}.pdf`;
    a.click();
    URL.revokeObjectURL(a.href);
    this.toast.show(`Downloading ${cert.certificate_no}`, 'info');
  }
}