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

// src/app/shared/services/election.service.ts
var ElectionService = class _ElectionService {
  http;
  base = `${environment.apiUrl}/elections`;
  constructor(http) {
    this.http = http;
  }
  getActive() {
    return this.http.get(`${this.base}/active`);
  }
  getHistory() {
    return this.http.get(`${this.base}/history`);
  }
  getResults(id) {
    return this.http.get(`${this.base}/${id}/results`);
  }
  castVote(electionId, payload) {
    return this.http.post(`${this.base}/${electionId}/vote`, payload);
  }
  getAll() {
    return this.http.get(this.base);
  }
  create(data) {
    return this.http.post(this.base, data);
  }
  setStatus(id, status) {
    return this.http.put(`${this.base}/${id}/status`, { status });
  }
  addPosition(electionId, data) {
    return this.http.post(`${this.base}/${electionId}/positions`, data);
  }
  addCandidate(positionId, data) {
    return this.http.post(`${this.base}/positions/${positionId}/candidates`, data);
  }
  delete(id) {
    return this.http.delete(`${this.base}/${id}`);
  }
  static \u0275fac = function ElectionService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ElectionService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ElectionService, factory: _ElectionService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ElectionService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  ElectionService
};
//# sourceMappingURL=chunk-BPOXTTNP.js.map
