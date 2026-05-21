import { Component, OnInit } from '@angular/core';
import { SharedModule } from '../../../shared/module/shared/shared.module';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../shared/services/auth.service';
import { ProfileService } from '../../../shared/services/profile.service';
import { TokenService } from '../../../shared/services/token.service';
import { AuthLoginRequest } from '../../../shared/models/auth-login.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [SharedModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent implements OnInit {
  email = '';
  password = '';
  rememberMe = false;
  isSubmitting = false;
  errorMessage = '';
  showPassword = false;
  unverifiedEmail = '';   // set when the API returns 403 (email not verified)
  currentYear = new Date().getFullYear();

  private readonly STORAGE_KEY = 'member_remember_email';

  togglePassword(): void { this.showPassword = !this.showPassword; }

  constructor(
    private authService: AuthService,
    private profileService: ProfileService,
    private tokenService: TokenService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    if (saved) {
      this.email = saved;
      this.rememberMe = true;
    }
  }

  onSubmit() {
    if (this.isSubmitting) return;
    this.isSubmitting = true;
    this.errorMessage = '';

    const payload: AuthLoginRequest = {
      email: this.email.trim(),
      password: this.password,
    };

    this.authService.login(payload).subscribe({
      next: () => {
        if (this.rememberMe) {
          localStorage.setItem(this.STORAGE_KEY, this.email.trim());
        } else {
          localStorage.removeItem(this.STORAGE_KEY);
        }
        const user = this.tokenService.getUser<{ role: string }>();
        if (user?.role === 'admin') {
          this.router.navigate(['/admin/dashboard']);
          return;
        }
        this.profileService.load().subscribe({
          next: () => this.router.navigate(['/member/dashboard']),
          error: () => this.router.navigate(['/member/dashboard']),
        });
      },
      error: (err) => {
        this.isSubmitting = false;
        if (err.status === 403) {
          // Email not yet verified — surface a dedicated prompt
          this.unverifiedEmail = this.email.trim();
          this.errorMessage = '';
        } else {
          this.unverifiedEmail = '';
          this.errorMessage = err.error?.message || 'Invalid email or password.';
        }
      },
    });
  }
}
