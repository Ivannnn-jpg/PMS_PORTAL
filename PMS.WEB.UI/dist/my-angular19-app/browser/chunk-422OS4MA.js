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

// src/app/shared/services/events.service.ts
var EventsService = class _EventsService {
  http;
  base = `${environment.apiUrl}/events`;
  constructor(http) {
    this.http = http;
  }
  getAll(params = {}) {
    let p = new HttpParams();
    if (params.search)
      p = p.set("search", params.search);
    if (params.status)
      p = p.set("status", params.status);
    if (params.page)
      p = p.set("page", String(params.page));
    if (params.limit)
      p = p.set("limit", String(params.limit));
    return this.http.get(this.base, { params: p });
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
  delete(id) {
    return this.http.delete(`${this.base}/${id}`);
  }
  static \u0275fac = function EventsService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EventsService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _EventsService, factory: _EventsService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EventsService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  EventsService
};
//# sourceMappingURL=chunk-422OS4MA.js.map
