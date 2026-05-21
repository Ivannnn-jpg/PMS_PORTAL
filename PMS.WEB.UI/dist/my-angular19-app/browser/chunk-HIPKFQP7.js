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

// src/app/shared/services/reputation.service.ts
var ReputationService = class _ReputationService {
  http;
  base = `${environment.apiUrl}/reputation`;
  constructor(http) {
    this.http = http;
  }
  getMyReputation() {
    return this.http.get(`${this.base}/my`);
  }
  getLeaderboard(limit = 20) {
    const params = new HttpParams().set("limit", String(limit));
    return this.http.get(`${this.base}/leaderboard`, { params });
  }
  getAllBadges() {
    return this.http.get(`${this.base}/badges`);
  }
  static \u0275fac = function ReputationService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReputationService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ReputationService, factory: _ReputationService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReputationService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  ReputationService
};
//# sourceMappingURL=chunk-HIPKFQP7.js.map
