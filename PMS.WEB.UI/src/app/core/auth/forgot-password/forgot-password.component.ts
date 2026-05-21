import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environment/environment';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss'],
})
export class ForgotPasswordComponent {
  email = '';
  isLoading = false;
  sent = false;
  devToken = '';   // shown in dev mode so you can test without email server
  errorMessage = '';
  currentYear = new Date().getFullYear();

  constructor(private http: HttpClient) {}

  onSubmit(): void {
    if (!this.email || this.isLoading) return;
    this.isLoading = true;
    this.errorMessage = '';

    this.http.post<any>(`${environment.apiUrl}/auth/forgot-password`, { email: this.email }).subscribe({
      next: (res) => {
        this.sent = true;
        this.isLoading = false;
        if (res.dev_token) this.devToken = res.dev_token;
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Something went wrong. Please try again.';
      },
    });
  }
}
