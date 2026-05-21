import { Component, ElementRef, OnInit, QueryList, ViewChildren } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environment/environment';

@Component({
  selector: 'app-verify-code',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule
  ],
  templateUrl: './verify-code.component.html',
  styleUrls: ['./verify-code.component.scss']
})
export class VerifyCodeComponent implements OnInit {

  @ViewChildren('otpInput')
  otpInputs!: QueryList<ElementRef<HTMLInputElement>>;

  otp: string[] = ['', '', '', '', '', ''];
  otpArray = Array(6).fill(0);

  registeredEmail = '';

  countdown = 55;
  timer: any;

  isVerifying = false;
  isResending = false;

  errorMessage = '';
  successMessage = '';

  currentYear = new Date().getFullYear();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient
  ) {}

  ngOnInit(): void {

    this.registeredEmail =
      this.route.snapshot.queryParamMap.get('email') || '';

    if (!this.registeredEmail) {
      this.router.navigate(['/auth/register']);
      return;
    }

    this.startCountdown();
  }

  // ================================
  // OTP INPUT
  // ================================

  onOtpInput(event: any, index: number): void {

    const input = event.target as HTMLInputElement;

    input.value = input.value.replace(/[^0-9]/g, '');

    this.otp[index] = input.value;

    // Move next
    if (input.value && index < 5) {
      this.focusInput(index + 1);
    }

    // Auto verify
    const code = this.otp.join('');

    if (code.length === 6) {
      this.verifyCode();
    }
  }

  onOtpKeydown(event: KeyboardEvent, index: number): void {

    const input = event.target as HTMLInputElement;

    // Backspace previous
    if (
      event.key === 'Backspace' &&
      !input.value &&
      index > 0
    ) {
      this.focusInput(index - 1);
    }

    // Arrow left
    if (event.key === 'ArrowLeft' && index > 0) {
      this.focusInput(index - 1);
    }

    // Arrow right
    if (event.key === 'ArrowRight' && index < 5) {
      this.focusInput(index + 1);
    }
  }

  onPaste(event: ClipboardEvent): void {

    event.preventDefault();

    const pastedData =
      event.clipboardData?.getData('text') || '';

    const numbers =
      pastedData.replace(/\D/g, '').slice(0, 6);

    if (numbers.length === 6) {

      this.otp = numbers.split('');

      setTimeout(() => {
        this.focusInput(5);
      });

      this.verifyCode();
    }
  }

  focusInput(index: number): void {

    const input =
      this.otpInputs.toArray()[index];

    input?.nativeElement.focus();
  }

  // ================================
  // VERIFY CODE
  // ================================

  verifyCode(): void {

    if (this.isVerifying) return;

    const code = this.otp.join('');

    if (code.length !== 6) {
      return;
    }

    this.isVerifying = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.http.post<any>(
      `${environment.apiUrl}/auth/verify-code`,
      {
        email: this.registeredEmail,
        code
      }
    )
    .subscribe({

      next: (response) => {

        this.isVerifying = false;

        this.successMessage =
          response.message ||
          'Email verified successfully!';

        setTimeout(() => {

          this.router.navigate(['/auth/login'], {
            queryParams: {
              verified: 'true'
            }
          });

        }, 1500);
      },

      error: (err) => {

        this.isVerifying = false;

        this.errorMessage =
          err.error?.message ||
          'Invalid or expired verification code';

        this.clearOtp();
      }

    });
  }

  // ================================
  // RESEND CODE
  // ================================

  resendCode(): void {

    if (
      this.countdown > 0 ||
      this.isResending
    ) {
      return;
    }

    this.isResending = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.http.post<any>(
      `${environment.apiUrl}/auth/resend-verification`,
      {
        email: this.registeredEmail
      }
    )
    .subscribe({

      next: (response) => {

        this.isResending = false;

        this.successMessage =
          response.message ||
          'Verification code resent successfully';

        this.countdown = 55;

        this.startCountdown();

        this.clearOtp();
      },

      error: (err) => {

        this.isResending = false;

        this.errorMessage =
          err.error?.message ||
          'Failed to resend verification code';
      }

    });
  }

  // ================================
  // TIMER
  // ================================

  startCountdown(): void {

    clearInterval(this.timer);

    this.timer = setInterval(() => {

      if (this.countdown > 0) {
        this.countdown--;
      } else {
        clearInterval(this.timer);
      }

    }, 1000);
  }

  // ================================
  // CLEAR OTP
  // ================================

  clearOtp(): void {

    this.otp = ['', '', '', '', '', ''];

    setTimeout(() => {
      this.focusInput(0);
    });
  }

  // ================================
  // CHANGE EMAIL
  // ================================

  changeEmail(): void {

    this.router.navigate(['/auth/register']);
  }

  // ================================
  // DESTROY
  // ================================

  ngOnDestroy(): void {
    clearInterval(this.timer);
  }

}