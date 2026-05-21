import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../../environment/environment';
import { UserProfile } from '../models/user-profile.model';
import { TokenService } from './token.service';

const LEGACY_KEY = 'pms_avatar';

export function avatarKey(userId: number): string {
  return `pms_avatar_${userId}`;
}

export function getAvatarByUserId(userId: number): string | null {
  return localStorage.getItem(avatarKey(userId));
}

/** Resolves a relative backend path to a full URL. Full URLs pass through unchanged. */
export function resolvePhotoUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  if (url.startsWith('http')) return url;
  return `${environment.apiBase}${url}`;
}

@Injectable({ providedIn: 'root' })
export class ProfileService {
  private readonly apiUrl = `${environment.apiUrl}/members/profile`;
  private readonly _profile = new BehaviorSubject<UserProfile | null>(null);
  private readonly _avatar = new BehaviorSubject<string | null>(null);

  readonly profile$ = this._profile.asObservable();
  readonly avatar$ = this._avatar.asObservable();

  constructor(private http: HttpClient, private tokenService: TokenService) {
    // Seed profile from localStorage ONLY if it belongs to the current token's user.
    // This prevents showing a previous user's name on refresh (the "Allison Burgers" bug).
    const cached = this.tokenService.getUser<UserProfile>();
    const token  = this.tokenService.get();
    if (cached && cached.first_name && token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        if (payload?.id && Number(cached.user_id) === Number(payload.id)) {
          this._profile.next(cached);
          // Seed avatar from the user-specific cache key only — never from LEGACY_KEY
          // (LEGACY_KEY is shared across accounts and would leak the previous user's photo)
          const userAvatar = localStorage.getItem(avatarKey(Number(payload.id)));
          if (userAvatar) this._avatar.next(userAvatar);
        }
      } catch { /* malformed token — skip seeding */ }
    }
  }

  generateQr(): Observable<any> {
    return this.http.post('http://localhost:5000/api/members/profile/qr', {});
  }

  setLocalAvatar(url: string | null, userId?: number): void {
    this._avatar.next(url);
    const key = userId ? avatarKey(userId) : LEGACY_KEY;
    if (url) {
      localStorage.setItem(key, url);
      if (userId) localStorage.setItem(LEGACY_KEY, url);
    } else {
      localStorage.removeItem(key);
      if (userId) localStorage.removeItem(LEGACY_KEY);
    }
  }

  get avatarSnapshot(): string | null {
    return this._avatar.value;
  }

  load(): Observable<{ success: boolean; data: UserProfile }> {
    return this.http
      .get<{ success: boolean; data: UserProfile }>(this.apiUrl)
      .pipe(
        tap((res) => {
          this._profile.next(res.data);
          // Keep pms_user in sync so refreshes show the correct name immediately
          this.tokenService.setUser(res.data);
          // Trust the API photo_url; only fall back to the user-specific cache key,
          // never the legacy key (which may belong to a previously logged-in user).
          const apiPhotoUrl = resolvePhotoUrl(res.data.photo_url);
          const userCached  = res.data.user_id
            ? localStorage.getItem(avatarKey(res.data.user_id))
            : null;
          const url = apiPhotoUrl || userCached || null;
          this._avatar.next(url);
          if (url && res.data.user_id) {
            localStorage.setItem(avatarKey(res.data.user_id), url);
            localStorage.setItem(LEGACY_KEY, url);
          } else if (res.data.user_id) {
            // User has no photo — clear any stale cache so it doesn't bleed across accounts
            localStorage.removeItem(avatarKey(res.data.user_id));
            localStorage.removeItem(LEGACY_KEY);
          }
        }),
      );
  }

  update(
    data: Partial<UserProfile>,
  ): Observable<{ success: boolean; data: UserProfile }> {
    return this.http
      .put<{ success: boolean; data: UserProfile }>(this.apiUrl, data)
      .pipe(tap((res) => this._profile.next(res.data)));
  }

  uploadAvatar(
    file: File,
  ): Observable<{ success: boolean; data: UserProfile }> {
    const form = new FormData();
    form.append('avatar', file);
    return this.http
      .post<{
        success: boolean;
        data: UserProfile;
      }>(`${this.apiUrl}/avatar`, form)
      .pipe(
        tap((res) => {
          this._profile.next(res.data);
          const url = resolvePhotoUrl(res.data.photo_url);
          this._avatar.next(url);
          const userId = res.data.user_id;
          if (url && userId) {
            localStorage.setItem(avatarKey(userId), url);
            localStorage.setItem(LEGACY_KEY, url);
          }
        }),
      );
  }

  removeAvatar(): Observable<{ success: boolean; data: UserProfile }> {
    return this.http
      .delete<{ success: boolean; data: UserProfile }>(`${this.apiUrl}/avatar`)
      .pipe(tap((res) => this._profile.next(res.data)));
  }

  get snapshot(): UserProfile | null {
    return this._profile.value;
  }

  fullName(p: UserProfile | null): string {
    if (!p) return '';
    return [p.first_name, p.middle_name, p.last_name].filter(Boolean).join(' ');
  }

  initials(p: UserProfile | null): string {
    if (!p) return '?';
    const f = p.first_name?.[0] ?? '';
    const l = p.last_name?.[0] ?? '';
    return (f + l).toUpperCase() || '?';
  }
}
