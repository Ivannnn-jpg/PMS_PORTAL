import {
  Injectable,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-NHDL425O.js";

// src/app/shared/services/token.service.ts
var ACCESS_KEY = "pms_token";
var REFRESH_KEY = "pms_refresh_token";
var USER_KEY = "pms_user";
var TokenService = class _TokenService {
  // ── Access token ─────────────────────────────────────────────────
  set(token) {
    localStorage.setItem(ACCESS_KEY, token);
  }
  get() {
    return localStorage.getItem(ACCESS_KEY);
  }
  remove() {
    localStorage.removeItem(ACCESS_KEY);
  }
  // ── Refresh token ─────────────────────────────────────────────────
  setRefresh(token) {
    localStorage.setItem(REFRESH_KEY, token);
  }
  getRefresh() {
    return localStorage.getItem(REFRESH_KEY);
  }
  removeRefresh() {
    localStorage.removeItem(REFRESH_KEY);
  }
  // ── User object ───────────────────────────────────────────────────
  setUser(user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }
  getUser() {
    try {
      return JSON.parse(localStorage.getItem(USER_KEY) || "null");
    } catch {
      return null;
    }
  }
  removeUser() {
    localStorage.removeItem(USER_KEY);
  }
  // ── Helpers ───────────────────────────────────────────────────────
  isValid() {
    const token = this.get();
    if (!token)
      return false;
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.exp * 1e3 > Date.now();
    } catch {
      return false;
    }
  }
  clearAll() {
    this.remove();
    this.removeRefresh();
    this.removeUser();
  }
  static \u0275fac = function TokenService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TokenService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _TokenService, factory: _TokenService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TokenService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  TokenService
};
//# sourceMappingURL=chunk-RLOKVC3F.js.map
