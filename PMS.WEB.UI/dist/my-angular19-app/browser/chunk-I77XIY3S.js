import {
  environment
} from "./chunk-ISJUEPJY.js";
import {
  HttpClient,
  HttpParams
} from "./chunk-OZNHZY64.js";
import {
  Injectable,
  setClassMetadata,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-NHDL425O.js";

// src/app/shared/services/cpd-requests.service.ts
var CpdRequestsService = class _CpdRequestsService {
  http;
  base = `${environment.apiUrl}/cpd/submissions`;
  constructor(http) {
    this.http = http;
  }
  getById(id) {
    return this.http.get(`${this.base}/${id}`);
  }
  getAll(params = {}) {
    let p = new HttpParams();
    if (params.status)
      p = p.set("status", params.status);
    if (params.search)
      p = p.set("search", params.search);
    if (params.page)
      p = p.set("page", String(params.page));
    if (params.limit)
      p = p.set("limit", String(params.limit));
    return this.http.get(this.base, { params: p });
  }
  approve(id, notes) {
    return this.http.put(`${this.base}/${id}/review`, { status: "approved", notes });
  }
  reject(id, notes) {
    return this.http.put(`${this.base}/${id}/review`, { status: "rejected", notes });
  }
  static \u0275fac = function CpdRequestsService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CpdRequestsService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CpdRequestsService, factory: _CpdRequestsService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CpdRequestsService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  CpdRequestsService
};
//# sourceMappingURL=chunk-I77XIY3S.js.map
