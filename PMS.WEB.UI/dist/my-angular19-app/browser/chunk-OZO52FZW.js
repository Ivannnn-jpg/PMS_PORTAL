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

// src/app/shared/services/api.service.ts
var ApiService = class _ApiService {
  http;
  apiUrl = environment.apiUrl;
  constructor(http) {
    this.http = http;
  }
  get(endpoint, queryParams) {
    if (queryParams) {
      let params = new HttpParams();
      Object.entries(queryParams).forEach(([k, v]) => {
        if (v !== void 0 && v !== null)
          params = params.set(k, String(v));
      });
      return this.http.get(`${this.apiUrl}/${endpoint}`, { params });
    }
    return this.http.get(`${this.apiUrl}/${endpoint}`);
  }
  post(endpoint, data) {
    return this.http.post(`${this.apiUrl}/${endpoint}`, data);
  }
  put(endpoint, data) {
    return this.http.put(`${this.apiUrl}/${endpoint}`, data);
  }
  delete(endpoint) {
    return this.http.delete(`${this.apiUrl}/${endpoint}`);
  }
  // ✅ Add this method
  getElectionHistory() {
    return this.http.get(`${this.apiUrl}/elections/history`);
  }
  static \u0275fac = function ApiService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ApiService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ApiService, factory: _ApiService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ApiService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  ApiService
};
//# sourceMappingURL=chunk-OZO52FZW.js.map
