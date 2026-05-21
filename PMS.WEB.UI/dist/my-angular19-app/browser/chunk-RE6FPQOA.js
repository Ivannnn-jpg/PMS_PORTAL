import {
  TokenService
} from "./chunk-RLOKVC3F.js";
import {
  Router
} from "./chunk-P42OOR57.js";
import {
  environment
} from "./chunk-ISJUEPJY.js";
import {
  HttpClient
} from "./chunk-OZNHZY64.js";
import {
  Injectable,
  setClassMetadata,
  tap,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-NHDL425O.js";

// src/app/shared/services/auth.service.ts
var AuthService = class _AuthService {
  http;
  token;
  router;
  baseUrl = `${environment.apiUrl}/auth`;
  constructor(http, token, router) {
    this.http = http;
    this.token = token;
    this.router = router;
  }
  login(data) {
    return this.http.post(`${this.baseUrl}/login`, data).pipe(tap((res) => this._persistSession(res)));
  }
  register(data) {
    return this.http.post(`${this.baseUrl}/register`, data).pipe(tap((res) => this._persistSession(res)));
  }
  refresh() {
    return this.http.post(`${this.baseUrl}/refresh`, { refreshToken: this.token.getRefresh() }).pipe(tap((res) => {
      this.token.set(res.token);
      this.token.setRefresh(res.refreshToken);
    }));
  }
  logout() {
    const refreshToken = this.token.getRefresh();
    if (refreshToken) {
      this.http.post(`${this.baseUrl}/logout`, { refreshToken }).subscribe({ error: () => {
      } });
    }
    const user = this.token.getUser();
    const redirectTo = user?.role === "admin" ? "/admin/login" : "/auth/login";
    this.token.clearAll();
    this.router.navigate([redirectTo]);
  }
  changePassword(currentPassword, newPassword) {
    return this.http.post(`${this.baseUrl}/change-password`, { currentPassword, newPassword });
  }
  isLoggedIn() {
    return this.token.isValid();
  }
  _persistSession(res) {
    this.token.set(res.token);
    if (res.refreshToken)
      this.token.setRefresh(res.refreshToken);
    if (res.user)
      this.token.setUser(res.user);
  }
  static \u0275fac = function AuthService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AuthService)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(TokenService), \u0275\u0275inject(Router));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AuthService, factory: _AuthService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpClient }, { type: TokenService }, { type: Router }], null);
})();

export {
  AuthService
};
//# sourceMappingURL=chunk-RE6FPQOA.js.map
