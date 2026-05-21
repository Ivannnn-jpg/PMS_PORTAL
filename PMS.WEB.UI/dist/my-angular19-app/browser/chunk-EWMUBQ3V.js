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

// src/app/shared/services/survey.service.ts
var SurveyService = class _SurveyService {
  http;
  base = `${environment.apiUrl}/surveys`;
  constructor(http) {
    this.http = http;
  }
  // Admin
  getAll() {
    return this.http.get(this.base);
  }
  create(data) {
    return this.http.post(this.base, data);
  }
  getById(id) {
    return this.http.get(`${this.base}/${id}`);
  }
  setStatus(id, status) {
    return this.http.put(`${this.base}/${id}/status`, { status });
  }
  delete(id) {
    return this.http.delete(`${this.base}/${id}`);
  }
  getResults(id) {
    return this.http.get(`${this.base}/${id}/results`);
  }
  // Member
  getAvailable() {
    return this.http.get(`${this.base}/available`);
  }
  getCompleted() {
    return this.http.get(`${this.base}/completed`);
  }
  getSurveyForTaking(id) {
    return this.http.get(`${this.base}/${id}/take`);
  }
  submitResponse(id, answers) {
    return this.http.post(`${this.base}/${id}/respond`, { answers });
  }
  static \u0275fac = function SurveyService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SurveyService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SurveyService, factory: _SurveyService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SurveyService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  SurveyService
};
//# sourceMappingURL=chunk-EWMUBQ3V.js.map
