import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../../environment/environment';

// ── Interfaces ────────────────────────────────────────────────────────────────

export interface Certificate {
  id: number;
  user_id: number;
  title: string;
  type: 'membership' | 'cpd' | 'specialty' | 'goodstanding' | 'attendance' | 'service';
  certificate_no: string;
  issue_date: string;
  expiry_date: string | null;
  status: 'active' | 'revoked' | 'expired';
  description?: string;
  specialty?: string;         // from member_profile JOIN (optional)
  // present on admin list (JOIN result)
  member_name?: string;
  email?: string;
  membership_id?: string;
}

export interface CertListResponse {
  success: boolean;
  data: Certificate[];
  total: number;
  page: number;
  pages: number;
}

// ── Type helpers ──────────────────────────────────────────────────────────────

export const TYPE_LABEL: Record<string, string> = {
  membership:   'Membership',
  cpd:          'CPD Certificate',
  specialty:    'Specialty',
  goodstanding: 'Good Standing',
  attendance:   'Attendance',
  service:      'Service',
};

export const TYPE_COLOR: Record<string, string> = {
  membership:   'cert-blue',
  cpd:          'cert-green',
  specialty:    'cert-purple',
  goodstanding: 'cert-teal',
  attendance:   'cert-orange',
  service:      'cert-teal',
};

// ── PIN Security Interfaces ───────────────────────────────────────────────────

export interface CertPreview {
  id: number;
  title: string;
  type: string;
  issue_date: string;
  status: string;
  masked_name: string;
  masked_cert_no: string;
  has_pin: boolean;
  is_locked: boolean;
  locked_until: string | null;
}

export interface PinSession {
  token: string;
  expires_in: number; // seconds
}

/** Build a public verification URL pointing to the Angular verify page */
export function verificationUrl(cert: Certificate): string {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  return `${origin}/cert/verify/${cert.certificate_no}`;
}

// ── Service ───────────────────────────────────────────────────────────────────

@Injectable({ providedIn: 'root' })
export class CertificateService {
  private readonly base = `${environment.apiUrl}/certificates`;

  constructor(private http: HttpClient) {}

  /** Admin: list all certificates (with optional server-side filters) */
  getAll(params?: {
    search?: string;
    type?: string;
    status?: string;
    page?: number;
    limit?: number;
  }): Observable<CertListResponse> {
    let p = new HttpParams();
    if (params?.search)                         p = p.set('search', params.search);
    if (params?.type   && params.type   !== 'all') p = p.set('type',   params.type);
    if (params?.status && params.status !== 'all') p = p.set('status', params.status);
    if (params?.page)                           p = p.set('page',   String(params.page));
    if (params?.limit)                          p = p.set('limit',  String(params.limit));
    return this.http.get<CertListResponse>(this.base, { params: p });
  }

  /** Member: own certificates */
  getMy(): Observable<Certificate[]> {
    return this.http.get<{ success: boolean; data: Certificate[] }>(`${this.base}/my`)
      .pipe(map(r => r.data));
  }

  /** Admin: issue a new certificate */
  issue(data: {
    user_id: number;
    title: string;
    type: string;
    issue_date: string;
    expiry_date?: string | null;
    description?: string;
  }): Observable<{ success: boolean; certificate_no: string; id: number }> {
    return this.http.post<any>(`${this.base}/issue`, data);
  }

  /** Admin: revoke */
  revoke(id: number): Observable<any> {
    return this.http.patch<any>(`${this.base}/${id}/revoke`, {});
  }

  /** Admin: delete */
  delete(id: number): Observable<any> {
    return this.http.delete<any>(`${this.base}/${id}`);
  }

  // ── PIN Security ──────────────────────────────────────────────────────────────

  /** Public: get masked certificate preview before PIN entry */
  getCertPreview(certNo: string): Observable<CertPreview> {
    return this.http.get<{ success: boolean; data: CertPreview }>(`${this.base}/verify/${certNo}/preview`)
      .pipe(map(r => r.data));
  }

  /** Public: submit PIN to receive a session token */
  verifyPin(certNo: string, pin: string): Observable<PinSession> {
    return this.http.post<{ success: boolean; token: string; expires_in: number }>(
      `${this.base}/verify/${certNo}/pin`, { pin }
    ).pipe(map(r => ({ token: r.token, expires_in: r.expires_in })));
  }

  /** Public: get full certificate details using session token */
  getFullCertificate(certNo: string, token: string): Observable<Certificate> {
    return this.http.get<{ success: boolean; data: Certificate }>(
      `${this.base}/verify/${certNo}/full`, { params: { token } }
    ).pipe(map(r => r.data));
  }

  /** Public: authorize a download (logs audit, returns cert data) */
  authorizeDownload(certNo: string, token: string): Observable<Certificate> {
    return this.http.get<{ success: boolean; data: Certificate }>(
      `${this.base}/verify/${certNo}/download`, { params: { token } }
    ).pipe(map(r => r.data));
  }

  /** Public: get full certificate data by certNo without PIN (event certs / public verify) */
  getPublicCert(certNo: string): Observable<any> {
    return this.http.get<{ success: boolean; data: any }>(`${this.base}/verify/${certNo}`)
      .pipe(map(r => r.data));
  }

  /** Admin: regenerate PIN for a certificate */
  regeneratePin(id: number): Observable<{ message: string }> {
    return this.http.post<any>(`${this.base}/${id}/regenerate-pin`, {});
  }
}
