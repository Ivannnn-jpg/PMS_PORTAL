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

// src/app/shared/services/cpd.service.ts
var CpdService = class _CpdService {
  http;
  base = `${environment.apiUrl}/cpd`;
  constructor(http) {
    this.http = http;
  }
  // Dashboard uses this – returns only participations (backend endpoint unchanged)
  getMyParticipation() {
    return this.http.get(`${this.base}/participation/my`);
  }
  // NEW: Tracking component uses this – returns combined history (participations + submissions)
  // Backend must provide this endpoint. If not, you can modify the existing one with a query param.
  getCpdHistory() {
    return this.http.get(`${this.base}/participation/history`);
  }
  // Other methods unchanged
  getMyRecord() {
    return this.http.get(`${this.base}/records/my`);
  }
  submitRequest(data) {
    return this.http.post(`${this.base}/submissions/request`, data);
  }
  getMySubmissions() {
    return this.http.get(`${this.base}/submissions/my`);
  }
  getRequirements() {
    return this.http.get(`${this.base}/requirements`);
  }
  static \u0275fac = function CpdService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CpdService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CpdService, factory: _CpdService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CpdService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  CpdService
};
//# sourceMappingURL=chunk-Z2OVFSE7.js.map
