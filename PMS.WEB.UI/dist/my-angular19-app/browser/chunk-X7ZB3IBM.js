import {
  environment
} from "./chunk-ISJUEPJY.js";
import {
  HttpClient
} from "./chunk-OZNHZY64.js";
import {
  Injectable,
  setClassMetadata,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-NHDL425O.js";

// src/app/shared/services/dues.service.ts
var DuesService = class _DuesService {
  http;
  base = `${environment.apiUrl}/dues`;
  constructor(http) {
    this.http = http;
  }
  getMyDues() {
    return this.http.get(`${this.base}/my`);
  }
  submitPayment(payload) {
    return this.http.post(`${this.base}/pay`, payload);
  }
  // Admin
  getAllPayments(params) {
    const qs = new URLSearchParams();
    if (params?.status)
      qs.set("status", params.status);
    if (params?.year)
      qs.set("year", String(params.year));
    return this.http.get(`${this.base}?${qs}`);
  }
  verifyPayment(id, status) {
    return this.http.put(`${this.base}/${id}/verify`, { status });
  }
  fixPending() {
    return this.http.post(`${this.base}/fix-pending`, {});
  }
  static \u0275fac = function DuesService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DuesService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _DuesService, factory: _DuesService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DuesService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  DuesService
};
//# sourceMappingURL=chunk-X7ZB3IBM.js.map
