import { HttpClient }   from '@angular/common/http';
import { Injectable }    from '@angular/core';
import { Router }        from '@angular/router';
import { Observable, tap } from 'rxjs';
import { environment }   from '../../../environment/environment';
import { AuthLoginRequest }    from '../models/auth-login.model';
import { AuthRegisterRequest } from '../models/auth-register.model';
import { AuthResponse }        from '../models/auth-response.model';
import { TokenService }        from './token.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private baseUrl = `${environment.apiUrl}/auth`;

  constructor(
    private http:  HttpClient,
    private token: TokenService,
    private router: Router,
  ) {}

  login(data: AuthLoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/login`, data).pipe(
      tap(res => this._persistSession(res))
    );
  }

  register(data: AuthRegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/register`, data).pipe(
      tap(res => this._persistSession(res))
    );
  }

  refresh(): Observable<{ token: string; refreshToken: string }> {
    return this.http.post<{ token: string; refreshToken: string }>(
      `${this.baseUrl}/refresh`,
      { refreshToken: this.token.getRefresh() }
    ).pipe(
      tap(res => {
        this.token.set(res.token);
        this.token.setRefresh(res.refreshToken);
      })
    );
  }

  logout(): void {
    const refreshToken = this.token.getRefresh();
    if (refreshToken) {
      this.http.post(`${this.baseUrl}/logout`, { refreshToken }).subscribe({ error: () => {} });
    }
    const user = this.token.getUser<{ role: string }>();
    const redirectTo = user?.role === 'admin' ? '/admin/login' : '/auth/login';
    this.token.clearAll();
    this.router.navigate([redirectTo]);
  }

  changePassword(currentPassword: string, newPassword: string): Observable<{ success: boolean; message: string }> {
    return this.http.post<{ success: boolean; message: string }>(
      `${this.baseUrl}/change-password`,
      { currentPassword, newPassword }
    );
  }

  isLoggedIn(): boolean { return this.token.isValid(); }

  private _persistSession(res: AuthResponse): void {
    this.token.set(res.token);
    if (res.refreshToken) this.token.setRefresh(res.refreshToken);
    if (res.user)         this.token.setUser(res.user);
  }
}
