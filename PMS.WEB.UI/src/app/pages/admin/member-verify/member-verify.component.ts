// admin/member-verify/member-verify.component.ts
import { Component, OnDestroy, NgZone } from '@angular/core';
import { CommonModule }  from '@angular/common';
import { RouterModule }  from '@angular/router';
import { ApiService } from '../../../shared/services/api.service';
import { resolvePhotoUrl } from '../../../shared/services/profile.service';
import { Html5Qrcode } from 'html5-qrcode';

interface VerifiedMember {
  id: number;
  full_name: string;
  email: string;
  prc_number: string;
  specialty: string;
  membership_type: string;
  membership_status: string;
  membership_since: string;
  expiry_date: string;
  photo_url: string;
  chapter: string;
  is_active: boolean;
}

@Component({
  selector: 'app-member-verify',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './member-verify.component.html',
  styleUrls: ['./member-verify.component.scss'],
})
export class MemberVerifyComponent implements OnDestroy {
  // Scanner state
  scannerActive = false;
  scannerStatus = 'Click "Start Scanner" to begin';
  private scanner: Html5Qrcode | null = null;
  private lastScanned = '';
  private lastScannedTime = 0;
  private readonly cooldown = 4000;

  // Verification result
  isVerifying = false;
  verifiedMember: VerifiedMember | null = null;
  cpdInfo: { earned: number; required: number; compliance: number } | null = null;
  verifyError = '';
  isSigned = false;   // true = new signed QR, false = legacy
  photoError = false; // true when photo_url fails to load

  // Scan history (session)
  scanHistory: { name: string; status: string; time: Date }[] = [];

  constructor(private api: ApiService, private zone: NgZone) {}

  ngOnDestroy(): void { this.stopScanner(); }

 async startScanner(): Promise<void> {

  try {

    // prevent duplicate scanner
    if (this.scanner) {
      await this.stopScanner();
    }

    const element = document.getElementById('mv-qr-reader');

    if (!element) {
      console.error('Scanner container not found');
      return;
    }

    // clear old injected html
    element.innerHTML = '';

    this.scannerStatus = 'Opening camera...';

    // create scanner
    this.scanner = new Html5Qrcode('mv-qr-reader');

    // get available cameras
    const devices = await Html5Qrcode.getCameras();

    if (!devices || devices.length === 0) {
      this.scannerStatus = 'No camera found';
      return;
    }

    // prefer back camera
    let cameraId = devices[0].id;

    const backCam = devices.find(
      (d) =>
        d.label.toLowerCase().includes('back') ||
        d.label.toLowerCase().includes('rear') ||
        d.label.toLowerCase().includes('environment')
    );

    if (backCam) {
      cameraId = backCam.id;
    }

    const config = {

      fps: 15,

      qrbox: (w: number, h: number) => {

        const size = Math.floor(
          Math.min(w, h) * 0.75
        );

        return {
          width: size,
          height: size,
        };
      },

      aspectRatio: 1,
      disableFlip: false,
      rememberLastUsedCamera: true,
    };

    // START SCANNER
    await this.scanner.start(

      cameraId,

      config,

      // SUCCESS
      (decodedText: string) => {

        this.zone.run(() => {
          this.onScan(decodedText);
        });

      },

      // ERROR
      () => {}

    );

    // scanner started
    this.zone.run(() => {

      this.scannerActive = true;

      this.scannerStatus =
        'Scanner live — point at membership QR';

    });

    // mobile video fixes
    setTimeout(() => {

      const video = document.querySelector(
        '#mv-qr-reader video'
      ) as HTMLVideoElement;

      if (video) {

        video.setAttribute(
          'playsinline',
          'true'
        );

        video.setAttribute(
          'muted',
          'true'
        );

        video.autoplay = true;
        video.muted = true;

        video.style.width = '100%';
        video.style.height = '100%';
        video.style.objectFit = 'cover';
      }

    }, 500);

  } catch (err: any) {

    console.error(
      '[Member Verify Scanner Error]',
      err
    );

    this.zone.run(() => {

      this.scannerActive = false;

      if (
        err?.name === 'NotAllowedError' ||
        err?.message?.includes('Permission')
      ) {

        this.scannerStatus =
          'Camera permission denied';

      } else if (
        err?.message?.includes(
          'Requested device not found'
        )
      ) {

        this.scannerStatus =
          'No usable camera found';

      } else {

        this.scannerStatus =
          'Unable to start camera';
      }
    });
  }
}

 async stopScanner(): Promise<void> {

  try {

    if (this.scanner) {

      await this.scanner.stop();

      await this.scanner.clear();
    }

  } catch (e) {

    console.warn(
      'Scanner stop error',
      e
    );
  }

  this.scanner = null;

  this.scannerActive = false;

  this.scannerStatus =
    'Scanner stopped';
}
  onScan(qrData: string): void {
    const now = Date.now();
    if (qrData === this.lastScanned && now - this.lastScannedTime < this.cooldown) return;
    this.lastScanned = qrData;
    this.lastScannedTime = now;

    this.isVerifying = true;
    this.verifiedMember = null;
    this.cpdInfo = null;
    this.verifyError = '';
    this.photoError = false;
    this.scannerStatus = 'Verifying membership QR…';

    this.api.post('members/verify-qr', { qrData }).subscribe({
      next: (res: any) => {
        this.isVerifying = false;
        this.verifiedMember = res.member;
        this.cpdInfo = res.cpd;
        this.isSigned = res.verified;
        this.scannerStatus = 'Scanner live — point at membership QR';
        this.scanHistory.unshift({
          name: res.member.full_name,
          status: res.member.membership_status,
          time: new Date(),
        });
        if (this.scanHistory.length > 10) this.scanHistory.pop();
      },
      error: (err: any) => {
        this.isVerifying = false;
        this.verifyError = err.error?.message || 'Verification failed';
        this.scannerStatus = 'Scanner live — point at membership QR';
      },
    });
  }

  clearResult(): void {
    this.verifiedMember = null;
    this.cpdInfo = null;
    this.verifyError = '';
    this.lastScanned = '';
    this.photoError = false;
  }

  onPhotoError(): void {
    this.photoError = true;
  }

  get resolvedPhotoUrl(): string | null {
    return resolvePhotoUrl(this.verifiedMember?.photo_url);
  }

  getRemainingCpd(): number {
    if (!this.cpdInfo) return 0;
    return Math.max(0, this.cpdInfo.required - this.cpdInfo.earned);
  }

  getStatusClass(status: string): string {
    const s = (status || '').toLowerCase();
    if (s === 'active') return 'status-active';
    if (s === 'expired') return 'status-expired';
    return 'status-pending';
  }

  getComplianceClass(pct: number): string {
    if (pct >= 75) return 'cpd-good';
    if (pct >= 50) return 'cpd-warn';
    return 'cpd-low';
  }
}
