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

// src/app/shared/services/announcement.service.ts
var AnnouncementService = class _AnnouncementService {
  http;
  base = `${environment.apiUrl}/announcements`;
  constructor(http) {
    this.http = http;
  }
  // Admin: all announcements with filters
  getAll(params = {}) {
    let p = new HttpParams();
    if (params.search)
      p = p.set("search", params.search);
    if (params.priority)
      p = p.set("priority", params.priority);
    if (params.status)
      p = p.set("status", params.status);
    if (params.pinnedOnly)
      p = p.set("pinnedOnly", "true");
    if (params.page)
      p = p.set("page", String(params.page));
    if (params.limit)
      p = p.set("limit", String(params.limit));
    return this.http.get(this.base, { params: p });
  }
  // Member: only active announcements
  getActive() {
    return this.http.get(`${this.base}/active`);
  }
  getById(id) {
    return this.http.get(`${this.base}/${id}`);
  }
  create(data) {
    return this.http.post(this.base, data);
  }
  update(id, data) {
    return this.http.put(`${this.base}/${id}`, data);
  }
  togglePin(id) {
    return this.http.patch(`${this.base}/${id}/pin`, {});
  }
  toggleStatus(id) {
    return this.http.patch(`${this.base}/${id}/status`, {});
  }
  delete(id) {
    return this.http.delete(`${this.base}/${id}`);
  }
  static \u0275fac = function AnnouncementService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AnnouncementService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AnnouncementService, factory: _AnnouncementService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AnnouncementService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  AnnouncementService
};
//# sourceMappingURL=chunk-ALJKJEPI.js.map
