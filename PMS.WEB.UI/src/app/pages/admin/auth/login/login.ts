import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../../shared/services/auth.service';
import { TokenService } from '../../../../shared/services/token.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class LoginComponent implements OnInit {
  email = '';
  password = '';
  rememberMe = false;
  isLoading = false;
  errorMessage = '';
  showPassword = false;
  currentYear = new Date().getFullYear();

  constructor(
    private authService: AuthService,
    private tokenService: TokenService,
    private router: Router,
  ) {}

  private readonly STORAGE_KEY = 'admin_remember_email';

  ngOnInit(): void {
    if (this.tokenService.isValid()) {
      const user = this.tokenService.getUser<{ role: string }>();
      if (user?.role === 'admin') {
        this.router.navigate(['/admin/dashboard']);
      }
    }
    const saved = localStorage.getItem(this.STORAGE_KEY);
    if (saved) {
      this.email = saved;
      this.rememberMe = true;
    }
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  onSubmit(): void {
    if (!this.email || !this.password) return;

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: () => {
        const user = this.tokenService.getUser<{ role: string }>();
        if (user?.role !== 'admin') {
          this.tokenService.clearAll();
          this.errorMessage = 'Access denied. Admin credentials required.';
          this.isLoading = false;
          return;
        }
        if (this.rememberMe) {
          localStorage.setItem(this.STORAGE_KEY, this.email);
        } else {
          localStorage.removeItem(this.STORAGE_KEY);
        }
        this.router.navigate(['/admin/dashboard']);
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Invalid email or password. Please try again.';
        this.isLoading = false;
      },
    });
  }
}
