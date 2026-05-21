import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environment/environment';

type PageState =
  | 'pending'
  | 'verifying'
  | 'success'
  | 'error'
  | 'resent';

@Component({
  selector: 'app-verify-email',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './verify-email.component.html',
  styleUrls: ['./verify-email.component.scss'],
})
export class VerifyEmailComponent
implements OnInit, OnDestroy {

  state: PageState = 'pending';

  errorMessage = '';

  isResending = false;

  currentYear = new Date().getFullYear();

  registeredEmail = '';

  countdown = 3;

  redirectTimer: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
  ) {}

  // =========================================
  // INIT
  // =========================================

  ngOnInit(): void {

    this.registeredEmail =
      this.route.snapshot.queryParamMap.get('email') || '';

    // No email → back to register
    if (!this.registeredEmail) {

      this.router.navigate(['/auth/register']);

      return;
    }

    // Auto redirect
    this.startRedirectCountdown();
  }

  // =========================================
  // AUTO REDIRECT
  // =========================================

  startRedirectCountdown(): void {

    clearInterval(this.redirectTimer);

    this.redirectTimer = setInterval(() => {

      if (this.countdown > 1) {

        this.countdown--;

      } else {

        clearInterval(this.redirectTimer);

        this.goToVerifyCode();
      }

    }, 1000);
  }

  // =========================================
  // GO TO VERIFY CODE PAGE
  // =========================================

  goToVerifyCode(): void {

    this.router.navigate(
      ['/auth/verify-code'],
      {
        queryParams: {
          email: this.registeredEmail
        }
      }
    );
  }

  // =========================================
  // RESEND VERIFICATION
  // =========================================

  resendVerification(): void {

    if (
      this.isResending ||
      !this.registeredEmail
    ) {
      return;
    }

    this.isResending = true;

    this.http.post<any>(
      `${environment.apiUrl}/auth/resend-verification`,
      {
        email: this.registeredEmail
      }
    )
    .subscribe({

      next: (response) => {

        this.state = 'resent';

        this.isResending = false;

        // Redirect after resend
        setTimeout(() => {

          this.goToVerifyCode();

        }, 1500);
      },

      error: (err) => {

        this.state = 'error';

        this.errorMessage =
          err.error?.message ||
          'Failed to resend verification code';

        this.isResending = false;
      }

    });
  }

  // =========================================
  // DESTROY
  // =========================================

  ngOnDestroy(): void {

    clearInterval(this.redirectTimer);
  }

}