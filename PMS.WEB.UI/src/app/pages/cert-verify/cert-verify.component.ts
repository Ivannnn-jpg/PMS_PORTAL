// cert-verify/cert-verify.component.ts
import {
  Component,
  OnInit,
  ElementRef,
  QueryList,
  ViewChildren,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import {
  CertificateService,
  CertPreview,
  PinSession,
} from '../../shared/services/certificate.service';

type Stage = 'loading' | 'preview' | 'pin' | 'verified' | 'error' | 'noPinVerified';

@Component({
  selector: 'app-cert-verify',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cert-verify.component.html',
  styleUrls: ['./cert-verify.component.scss'],
})
export class CertVerifyComponent implements OnInit {
  @ViewChildren('pinInput') pinInputs!: QueryList<ElementRef<HTMLInputElement>>;

  certNo = '';
  stage: Stage = 'loading';

  // Data
  preview: CertPreview | null = null;
  fullCert: any | null = null;
  errorMsg = '';

  // PIN
  pinDigits: string[] = ['', '', '', ''];
  pinError = '';
  isSubmittingPin = false;
  pinShake = false;
  sessionToken = '';
  sessionExpiresIn = 0;

  // TYPE helpers
  readonly TYPE_LABEL: Record<string, string> = {
    membership:   'Membership',
    cpd:          'CPD Certificate',
    specialty:    'Specialty',
    goodstanding: 'Good Standing',
    attendance:   'Attendance',
    service:      'Service',
  };

  constructor(
    private route: ActivatedRoute,
    private certSvc: CertificateService,
  ) {}

  ngOnInit(): void {
    this.certNo = this.route.snapshot.paramMap.get('certNo') ?? '';
    if (!this.certNo) {
      this.stage = 'error';
      this.errorMsg = 'No certificate number provided.';
      return;
    }
    this.loadPreview();
  }

  // ── Step 1: Load masked preview ───────────────────────────────────────────────
  private loadPreview(): void {
    this.stage = 'loading';
    this.certSvc.getCertPreview(this.certNo).subscribe({
      next: (data) => {
        this.preview = data;
        if (!data.has_pin) {
          // Event attendance cert — no PIN required, load full data directly
          this.loadPublicCert();
        } else if (data.is_locked) {
          this.stage = 'preview'; // will show lock notice
        } else {
          this.stage = 'preview';
        }
      },
      error: (err) => {
        this.stage = 'error';
        this.errorMsg = err.error?.message || 'Certificate not found or could not be loaded.';
      },
    });
  }

  // ── For event certs (no PIN): load full cert publicly ─────────────────────────
  private loadPublicCert(): void {
    this.certSvc.getPublicCert(this.certNo).subscribe({
      next: (data) => {
        this.fullCert = data;
        this.stage = 'noPinVerified';
      },
      error: (err) => {
        this.stage = 'error';
        this.errorMsg = err.error?.message || 'Failed to load certificate data.';
      },
    });
  }

  // ── Enter PIN stage ───────────────────────────────────────────────────────────
  goToPin(): void {
    this.stage = 'pin';
    this.pinDigits = ['', '', '', ''];
    this.pinError = '';
    setTimeout(() => this.focusPinBox(0), 50);
  }

  backToPreview(): void {
    this.stage = 'preview';
    this.pinDigits = ['', '', '', ''];
    this.pinError = '';
  }

  // ── PIN digit handling ────────────────────────────────────────────────────────
  onPinKeydown(event: KeyboardEvent, index: number): void {
    const inputs = this.pinInputs.toArray();
    const key = event.key;

    if (key === 'Backspace') {
      event.preventDefault();
      if (this.pinDigits[index]) {
        this.pinDigits[index] = '';
      } else if (index > 0) {
        this.pinDigits[index - 1] = '';
        inputs[index - 1]?.nativeElement.focus();
      }
      return;
    }

    if (key === 'ArrowLeft' && index > 0) {
      inputs[index - 1]?.nativeElement.focus();
      return;
    }
    if (key === 'ArrowRight' && index < 3) {
      inputs[index + 1]?.nativeElement.focus();
      return;
    }

    if (/^\d$/.test(key)) {
      event.preventDefault();
      this.pinDigits[index] = key;
      if (index < 3) {
        inputs[index + 1]?.nativeElement.focus();
      } else {
        // Last digit filled — auto-submit
        if (this.pinComplete) this.submitPin();
      }
    }
  }

  onPinPaste(event: ClipboardEvent): void {
    event.preventDefault();
    const text = event.clipboardData?.getData('text') ?? '';
    const digits = text.replace(/\D/g, '').slice(0, 4);
    for (let i = 0; i < 4; i++) {
      this.pinDigits[i] = digits[i] ?? '';
    }
    if (this.pinComplete) this.submitPin();
  }

  private focusPinBox(index: number): void {
    this.pinInputs.toArray()[index]?.nativeElement.focus();
  }

  get pinComplete(): boolean {
    return this.pinDigits.every((d) => d !== '');
  }

  get pinValue(): string {
    return this.pinDigits.join('');
  }

  // ── Submit PIN ────────────────────────────────────────────────────────────────
  submitPin(): void {
    if (!this.pinComplete || this.isSubmittingPin) return;
    this.isSubmittingPin = true;
    this.pinError = '';

    this.certSvc.verifyPin(this.certNo, this.pinValue).subscribe({
      next: (session: PinSession) => {
        this.sessionToken = session.token;
        this.sessionExpiresIn = session.expires_in;
        this.isSubmittingPin = false;
        this.loadFullCert();
      },
      error: (err) => {
        this.isSubmittingPin = false;
        this.pinError = err.error?.message || 'Incorrect PIN. Please try again.';
        this.pinDigits = ['', '', '', ''];
        this.pinShake = true;
        setTimeout(() => {
          this.pinShake = false;
          this.focusPinBox(0);
        }, 450);
      },
    });
  }

  // ── Load full cert after PIN ──────────────────────────────────────────────────
  private loadFullCert(): void {
    this.certSvc.getFullCertificate(this.certNo, this.sessionToken).subscribe({
      next: (data) => {
        this.fullCert = data;
        this.stage = 'verified';
      },
      error: (err) => {
        this.stage = 'error';
        this.errorMsg = err.error?.message || 'Failed to load certificate after verification.';
      },
    });
  }

  // ── Download ──────────────────────────────────────────────────────────────────
  downloadCert(): void {
    if (!this.sessionToken) return;
    this.certSvc.authorizeDownload(this.certNo, this.sessionToken).subscribe({
      next: () => {
        // Trigger browser PDF download of the verify page
        window.print();
      },
      error: () => {
        alert('Download failed. Your session may have expired.');
      },
    });
  }

  verifyAgain(): void {
    this.fullCert = null;
    this.sessionToken = '';
    this.pinDigits = ['', '', '', ''];
    this.pinError = '';
    this.loadPreview();
  }

  // ── Helpers ───────────────────────────────────────────────────────────────────
  typelabel(type: string): string {
    return this.TYPE_LABEL[type] ?? type;
  }

  sessionMinutes(): number {
    return Math.round(this.sessionExpiresIn / 60);
  }
}
