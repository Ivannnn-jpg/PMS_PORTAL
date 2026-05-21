import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { DuesService } from '../../shared/services/dues.service';
import { ProfileService } from '../../shared/services/profile.service';
import { ToastService } from '../../shared/services/toast.service';

export type Step = 'method' | 'confirm' | 'pin' | 'bank_form' | 'processing' | 'success' | 'already_paid';
export type PayMethod = 'gcash' | 'bank' | 'cash';

@Component({
  selector: 'app-pay-dues',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './pay-dues.component.html',
  styleUrls: ['./pay-dues.component.scss'],
})
export class PayDuesComponent implements OnInit {
  step: Step = 'method';

  // ── Method selection ───────────────────────────────────────────────
  selectedMethod: PayMethod | null = null;

  // ── GCash PIN ─────────────────────────────────────────────────────
  pin: string[] = ['', '', '', '', '', ''];
  activePinIdx = 0;
  pinError = '';

  // ── Bank form ─────────────────────────────────────────────────────
  bankRef = '';
  bankNotes = '';
  bankRefError = '';

  // ── Shared state ──────────────────────────────────────────────────
  amount = 500;
  currentYear = new Date().getFullYear();
  memberName = '';
  referenceNo = '';
  transactionDate = new Date();

  isLoading = true;
  isSubmitting = false;
  duesStatus: string | null = null;

  // Stepper definition
  readonly steps: { key: Step; label: string }[] = [
    { key: 'method',  label: 'Method'  },
    { key: 'confirm', label: 'Review'  },
    { key: 'pin',     label: 'Payment' },
    { key: 'success', label: 'Done'    },
  ];

  constructor(
    private duesSvc: DuesService,
    private profileService: ProfileService,
    private router: Router,
    private toast: ToastService,
  ) {}

  ngOnInit(): void {
    if (this.profileService.snapshot) {
      const p = this.profileService.snapshot;
      this.memberName = [p.first_name, p.last_name].filter(Boolean).join(' ');
    }

    this.duesSvc.getMyDues().subscribe({
      next: (res) => {
        this.duesStatus = res.data.status;
        this.isLoading = false;
        if (res.data.status === 'paid' || res.data.status === 'pending') {
          this.step = 'already_paid';
        }
      },
      error: () => { this.isLoading = false; }
    });
  }

  // ── Stepper helpers ────────────────────────────────────────────────
  get stepperIndex(): number {
    const map: Record<Step, number> = {
      method: 0, confirm: 1, pin: 2, bank_form: 2, processing: 2, success: 3, already_paid: -1
    };
    return map[this.step] ?? 0;
  }

  selectMethod(m: PayMethod): void {
    this.selectedMethod = m;
  }

  proceedToConfirm(): void {
    if (!this.selectedMethod) return;
    this.step = 'confirm';
  }

  goBack(): void {
    if (this.step === 'confirm')   { this.step = 'method'; }
    else if (this.step === 'pin')  { this.step = 'confirm'; this.resetPin(); }
    else if (this.step === 'bank_form') { this.step = 'confirm'; }
  }

  proceedToPayment(): void {
    if (this.selectedMethod === 'gcash') { this.step = 'pin'; }
    else if (this.selectedMethod === 'bank') { this.step = 'bank_form'; }
    else if (this.selectedMethod === 'cash') { this.submitCash(); }
  }

  // ── GCash PIN ─────────────────────────────────────────────────────
  pressKey(key: string): void {
    if (this.activePinIdx >= 6) return;
    this.pin[this.activePinIdx] = key;
    this.activePinIdx = Math.min(6, this.activePinIdx + 1);
    this.pinError = '';
  }

  backspace(): void {
    if (this.activePinIdx === 0) return;
    this.activePinIdx--;
    this.pin[this.activePinIdx] = '';
    this.pinError = '';
  }

  resetPin(): void {
    this.pin = ['', '', '', '', '', ''];
    this.activePinIdx = 0;
    this.pinError = '';
  }

  get pinFilled(): boolean { return this.pin.every(d => d !== ''); }

  get keypad(): string[] {
    return ['1','2','3','4','5','6','7','8','9','','0','⌫'];
  }

  submitPin(): void {
    if (!this.pinFilled) { this.pinError = 'Enter all 6 digits'; return; }
    const ref = `GC${Date.now().toString().slice(-8)}`;
    this.referenceNo = ref;
    this.transactionDate = new Date();
    this.step = 'processing';

    this.duesSvc.submitPayment({
      method: 'gcash',
      reference_no: ref,
      notes: `GCash MPIN payment — ${this.currentYear} Membership Renewal`,
    }).subscribe({
      next: () => { setTimeout(() => { this.step = 'success'; }, 2000); },
      error: (err) => {
        const msg = err.error?.message || 'Payment failed';
        if (msg.includes('already')) { this.step = 'already_paid'; }
        else { this.pinError = msg; this.step = 'pin'; }
      }
    });
  }

  // ── Bank transfer ─────────────────────────────────────────────────
  submitBankTransfer(): void {
    if (!this.bankRef.trim()) { this.bankRefError = 'Reference number is required'; return; }
    this.bankRefError = '';
    this.referenceNo = this.bankRef.trim();
    this.transactionDate = new Date();
    this.isSubmitting = true;
    this.step = 'processing';

    this.duesSvc.submitPayment({
      method: 'bank',
      reference_no: this.referenceNo,
      notes: this.bankNotes || `Bank transfer — ${this.currentYear} Membership Renewal`,
    }).subscribe({
      next: () => { setTimeout(() => { this.step = 'success'; this.isSubmitting = false; }, 1500); },
      error: (err) => {
        const msg = err.error?.message || 'Submission failed';
        if (msg.includes('already')) { this.step = 'already_paid'; }
        else { this.toast.show(msg, 'danger'); this.step = 'bank_form'; }
        this.isSubmitting = false;
      }
    });
  }

  // ── Cash at office ────────────────────────────────────────────────
  submitCash(): void {
    this.referenceNo = `CASH-${Date.now().toString().slice(-6)}`;
    this.transactionDate = new Date();
    this.step = 'processing';

    this.duesSvc.submitPayment({
      method: 'cash',
      notes: `Cash payment at office — ${this.currentYear} Membership Renewal`,
    }).subscribe({
      next: () => { setTimeout(() => { this.step = 'success'; }, 1500); },
      error: (err) => {
        const msg = err.error?.message || 'Submission failed';
        if (msg.includes('already')) { this.step = 'already_paid'; }
        else { this.toast.show(msg, 'danger'); this.step = 'method'; }
      }
    });
  }

  // ── Helpers ───────────────────────────────────────────────────────
  get methodLabel(): string {
    return { gcash: 'GCash', bank: 'Bank Transfer', cash: 'Cash at Office' }[this.selectedMethod!] ?? '';
  }

  get methodIcon(): string {
    return { gcash: 'bi-phone-fill', bank: 'bi-bank2', cash: 'bi-buildings-fill' }[this.selectedMethod!] ?? '';
  }

  goHome(): void { this.router.navigate(['/member/dashboard']); }
  viewStatus(): void { this.router.navigate(['/member/accounting']); }
}
