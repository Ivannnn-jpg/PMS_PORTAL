import {
  environment
} from "./chunk-ISJUEPJY.js";
import {
  HttpClient,
  HttpParams
} from "./chunk-OZNHZY64.js";
import {
  Injectable,
  map,
  setClassMetadata,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-NHDL425O.js";

// src/app/shared/services/certificate.service.ts
var TYPE_LABEL = {
  membership: "Membership",
  cpd: "CPD Certificate",
  specialty: "Specialty",
  goodstanding: "Good Standing",
  attendance: "Attendance",
  service: "Service"
};
var TYPE_COLOR = {
  membership: "cert-blue",
  cpd: "cert-green",
  specialty: "cert-purple",
  goodstanding: "cert-teal",
  attendance: "cert-orange",
  service: "cert-teal"
};
function verificationUrl(cert) {
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  return `${origin}/cert/verify/${cert.certificate_no}`;
}
var CertificateService = class _CertificateService {
  http;
  base = `${environment.apiUrl}/certificates`;
  constructor(http) {
    this.http = http;
  }
  /** Admin: list all certificates (with optional server-side filters) */
  getAll(params) {
    let p = new HttpParams();
    if (params?.search)
      p = p.set("search", params.search);
    if (params?.type && params.type !== "all")
      p = p.set("type", params.type);
    if (params?.status && params.status !== "all")
      p = p.set("status", params.status);
    if (params?.page)
      p = p.set("page", String(params.page));
    if (params?.limit)
      p = p.set("limit", String(params.limit));
    return this.http.get(this.base, { params: p });
  }
  /** Member: own certificates */
  getMy() {
    return this.http.get(`${this.base}/my`).pipe(map((r) => r.data));
  }
  /** Admin: issue a new certificate */
  issue(data) {
    return this.http.post(`${this.base}/issue`, data);
  }
  /** Admin: revoke */
  revoke(id) {
    return this.http.patch(`${this.base}/${id}/revoke`, {});
  }
  /** Admin: delete */
  delete(id) {
    return this.http.delete(`${this.base}/${id}`);
  }
  // ── PIN Security ──────────────────────────────────────────────────────────────
  /** Public: get masked certificate preview before PIN entry */
  getCertPreview(certNo) {
    return this.http.get(`${this.base}/verify/${certNo}/preview`).pipe(map((r) => r.data));
  }
  /** Public: submit PIN to receive a session token */
  verifyPin(certNo, pin) {
    return this.http.post(`${this.base}/verify/${certNo}/pin`, { pin }).pipe(map((r) => ({ token: r.token, expires_in: r.expires_in })));
  }
  /** Public: get full certificate details using session token */
  getFullCertificate(certNo, token) {
    return this.http.get(`${this.base}/verify/${certNo}/full`, { params: { token } }).pipe(map((r) => r.data));
  }
  /** Public: authorize a download (logs audit, returns cert data) */
  authorizeDownload(certNo, token) {
    return this.http.get(`${this.base}/verify/${certNo}/download`, { params: { token } }).pipe(map((r) => r.data));
  }
  /** Public: get full certificate data by certNo without PIN (event certs / public verify) */
  getPublicCert(certNo) {
    return this.http.get(`${this.base}/verify/${certNo}`).pipe(map((r) => r.data));
  }
  /** Admin: regenerate PIN for a certificate */
  regeneratePin(id) {
    return this.http.post(`${this.base}/${id}/regenerate-pin`, {});
  }
  static \u0275fac = function CertificateService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CertificateService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CertificateService, factory: _CertificateService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CertificateService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  TYPE_LABEL,
  TYPE_COLOR,
  verificationUrl,
  CertificateService
};
//# sourceMappingURL=chunk-TDWUS6AA.js.map
