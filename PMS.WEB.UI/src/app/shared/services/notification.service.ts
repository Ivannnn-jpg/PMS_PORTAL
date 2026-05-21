import { Injectable, OnDestroy, NgZone } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, Subscription } from 'rxjs';
import { environment } from '../../../environment/environment';

export interface AppNotification {
  id:      number;
  notifId: string;   // composite key e.g. "activity-12" | "announcement-5"
  title:   string;
  message?: string;
  type:    string;
  time:    string;
  is_read: boolean;
}

@Injectable({ providedIn: 'root' })
export class NotificationService implements OnDestroy {
  private readonly base = `${environment.apiUrl}/notifications`;

  // ── Reactive state ─────────────────────────────────────────────────────────
  private _notifications$ = new BehaviorSubject<AppNotification[]>([]);
  readonly notifications$  = this._notifications$.asObservable();

  private _loading$ = new BehaviorSubject<boolean>(false);
  readonly loading$  = this._loading$.asObservable();

  // ── SSE ────────────────────────────────────────────────────────────────────
  private eventSource: EventSource | null = null;
  private reconnectTimer: any = null;
  private reconnectDelay = 3_000; // start at 3 s, backs off to 30 s

  constructor(private http: HttpClient, private zone: NgZone) {}

  // ── Public API ─────────────────────────────────────────────────────────────

  get notifications(): AppNotification[] { return this._notifications$.value; }
  get unreadCount():   number            { return this.notifications.filter(n => !n.is_read).length; }

  /**
   * Connect to the SSE stream.
   * Call this once after the user logs in (from the header component).
   */
  connect(token: string): void {
    if (this.eventSource) return; // already connected
    this.openSSE(token);
  }

  /** Disconnect and clean up. Called on logout. */
  disconnect(): void {
    this.closeSSE();
    clearTimeout(this.reconnectTimer);
    this._notifications$.next([]);
  }

  /** REST fallback — manually refresh the list (e.g. on first load before SSE connects). */
  refresh(): void {
    this._loading$.next(true);
    this.http.get<{ success: boolean; data: AppNotification[] }>(this.base).subscribe({
      next: (res) => { this._notifications$.next(res.data || []); this._loading$.next(false); },
      error: ()    => { this._loading$.next(false); },
    });
  }

  /** Mark a single notification as read */
  markRead(notifId: string): Observable<any> {
    // Optimistic local update
    this._notifications$.next(
      this.notifications.map(n => n.notifId === notifId ? { ...n, is_read: true } : n)
    );
    return this.http.patch(`${this.base}/${encodeURIComponent(notifId)}/read`, {});
  }

  /** Mark all notifications as read */
  markAllRead(): Observable<any> {
    // Optimistic local update
    this._notifications$.next(this.notifications.map(n => ({ ...n, is_read: true })));
    return this.http.patch(`${this.base}/read-all`, {});
  }

  ngOnDestroy(): void {
    this.disconnect();
  }

  // ── SSE internals ──────────────────────────────────────────────────────────

  private openSSE(token: string): void {
    // Pass JWT via query param (EventSource doesn't support custom headers)
    const url = `${this.base}/stream?token=${encodeURIComponent(token)}`;
    this.eventSource = new EventSource(url);

    this.eventSource.onmessage = (e) => {
      this.zone.run(() => this.handleMessage(e.data));
    };

    this.eventSource.onerror = () => {
      this.zone.run(() => {
        this.closeSSE();
        // Exponential back-off: 3 s → 6 s → 12 s … capped at 30 s
        this.reconnectTimer = setTimeout(() => {
          this.reconnectDelay = Math.min(this.reconnectDelay * 2, 30_000);
          this.openSSE(token);
        }, this.reconnectDelay);
      });
    };

    this.eventSource.onopen = () => {
      this.zone.run(() => { this.reconnectDelay = 3_000; }); // reset back-off on success
    };
  }

  private closeSSE(): void {
    this.eventSource?.close();
    this.eventSource = null;
  }

  private handleMessage(raw: string): void {
    try {
      const payload = JSON.parse(raw);

      if (payload.type === 'init' || payload.type === 'update') {
        this._notifications$.next(payload.notifications || []);
      } else if (payload.type === 'reload') {
        // Server asked us to re-fetch (e.g. new announcement broadcast)
        this.refresh();
      }
    } catch (_) { /* malformed event — ignore */ }
  }
}
