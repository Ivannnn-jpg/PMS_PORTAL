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

// src/app/shared/services/mission.service.ts
var MissionService = class _MissionService {
  http;
  base = `${environment.apiUrl}/missions`;
  constructor(http) {
    this.http = http;
  }
  getAll(params = {}) {
    let p = new HttpParams();
    if (params.status)
      p = p.set("status", params.status);
    if (params.type)
      p = p.set("type", params.type);
    return this.http.get(this.base, { params: p });
  }
  getById(id) {
    return this.http.get(`${this.base}/${id}`);
  }
  getMyEnrollments() {
    return this.http.get(`${this.base}/my`);
  }
  enroll(id) {
    return this.http.post(`${this.base}/${id}/enroll`, {});
  }
  unenroll(id) {
    return this.http.delete(`${this.base}/${id}/enroll`);
  }
  create(data) {
    return this.http.post(this.base, data);
  }
  update(id, data) {
    return this.http.put(`${this.base}/${id}`, data);
  }
  delete(id) {
    return this.http.delete(`${this.base}/${id}`);
  }
  getVolunteers(id) {
    return this.http.get(`${this.base}/${id}/volunteers`);
  }
  static \u0275fac = function MissionService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MissionService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _MissionService, factory: _MissionService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MissionService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  MissionService
};
//# sourceMappingURL=chunk-L54A3STK.js.map
