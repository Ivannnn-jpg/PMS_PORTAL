import { Component } from '@angular/core';
import { SharedModule } from '../../../shared/module/shared/shared.module';
import { Router } from '@angular/router';
import { AuthService } from '../../../shared/services/auth.service';
import { AuthRegisterRequest } from '../../../shared/models/auth-register.model';

@Component({
  selector: 'app-register',
  imports: [SharedModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent {
  first_name = '';
  middle_name = '';
  last_name = '';
  license_number = '';
  phone_number = '';
  address = '';
  email = '';
  password = '';
  confirmPassword = '';

  showPassword = false;
  showConfirmPassword = false;

  isSubmitting = false;
  errorMessage = '';
  currentYear = new Date().getFullYear();

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  // ── Password strength (0–4) ──────────────────────────────────
  get passwordStrength(): number {
    const p = this.password;
    if (!p) return 0;
    let s = 0;
    if (p.length >= 8)              s++;
    if (/[A-Z]/.test(p))           s++;
    if (/[a-z]/.test(p))           s++;
    if (/[0-9]/.test(p))           s++;
    if (/[^A-Za-z0-9]/.test(p))    s++;
    return Math.min(4, s);
  }

  get strengthLabel(): string {
    return ['', 'Weak', 'Fair', 'Good', 'Strong'][this.passwordStrength];
  }

  get strengthColor(): string {
    return ['transparent', '#ef4444', '#f59e0b', '#84cc16', '#16a34a'][this.passwordStrength];
  }

  // ── Criteria checks ──────────────────────────────────────────
  get hasLength():  boolean { return this.password.length >= 8; }
  get hasUpper():   boolean { return /[A-Z]/.test(this.password); }
  get hasNumber():  boolean { return /[0-9]/.test(this.password); }
  get hasSymbol():  boolean { return /[^A-Za-z0-9]/.test(this.password); }

  // ── Confirm match ────────────────────────────────────────────
  get passwordsMatch(): boolean {
    return !!this.confirmPassword && this.password === this.confirmPassword;
  }

  get canSubmit(): boolean {
    return this.passwordStrength >= 2 && this.passwordsMatch;
  }

  onSubmit() {
    if (this.isSubmitting) return;
    this.errorMessage = '';

    if (this.passwordStrength < 2) {
      this.errorMessage = 'Password is too weak. Add uppercase letters, numbers, or symbols.';
      return;
    }
    if (!this.passwordsMatch) {
      this.errorMessage = 'Passwords do not match.';
      return;
    }

    this.isSubmitting = true;

    const payload: AuthRegisterRequest = {
      email: this.email.trim(),
      password: this.password,
      first_name: this.first_name.trim(),
      middle_name: this.middle_name.trim() || undefined,
      last_name: this.last_name.trim(),
      address: this.address.trim() || undefined,
      phone_number: this.phone_number.trim() || undefined,
      license_number: this.license_number.trim() || undefined,
    };

    this.authService.register(payload).subscribe({
      next: () => {
        this.router.navigate(['/auth/verify-email'], {
          queryParams: { email: this.email.trim() },
        });
      },
      error: (err) => {
        this.isSubmitting = false;
        this.errorMessage = err.error?.message || 'Registration failed. Please try again.';
      },
    });
  }
}
