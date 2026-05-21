import { Injectable } from '@angular/core';

const ACCESS_KEY  = 'pms_token';
const REFRESH_KEY = 'pms_refresh_token';
const USER_KEY    = 'pms_user';

@Injectable({ providedIn: 'root' })
export class TokenService {
  // ── Access token ─────────────────────────────────────────────────
  set(token: string): void         { localStorage.setItem(ACCESS_KEY, token); }
  get(): string | null             { return localStorage.getItem(ACCESS_KEY); }
  remove(): void                   { localStorage.removeItem(ACCESS_KEY); }

  // ── Refresh token ─────────────────────────────────────────────────
  setRefresh(token: string): void  { localStorage.setItem(REFRESH_KEY, token); }
  getRefresh(): string | null      { return localStorage.getItem(REFRESH_KEY); }
  removeRefresh(): void            { localStorage.removeItem(REFRESH_KEY); }

  // ── User object ───────────────────────────────────────────────────
  setUser(user: object): void      { localStorage.setItem(USER_KEY, JSON.stringify(user)); }
  getUser<T = unknown>(): T | null {
    try { return JSON.parse(localStorage.getItem(USER_KEY) || 'null') as T; } catch { return null; }
  }
  removeUser(): void               { localStorage.removeItem(USER_KEY); }

  // ── Helpers ───────────────────────────────────────────────────────
  isValid(): boolean {
    const token = this.get();
    if (!token) return false;
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp * 1000 > Date.now();
    } catch { return false; }
  }

  clearAll(): void {
    this.remove();
    this.removeRefresh();
    this.removeUser();
  }
}
