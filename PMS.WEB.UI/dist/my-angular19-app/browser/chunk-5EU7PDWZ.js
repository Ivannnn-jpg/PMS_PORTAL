import {
  TokenService
} from "./chunk-RLOKVC3F.js";
import {
  environment
} from "./chunk-ISJUEPJY.js";
import {
  HttpClient
} from "./chunk-OZNHZY64.js";
import {
  BehaviorSubject,
  Injectable,
  setClassMetadata,
  tap,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-NHDL425O.js";

// src/app/shared/services/profile.service.ts
var LEGACY_KEY = "pms_avatar";
function avatarKey(userId) {
  return `pms_avatar_${userId}`;
}
function getAvatarByUserId(userId) {
  return localStorage.getItem(avatarKey(userId));
}
function resolvePhotoUrl(url) {
  if (!url)
    return null;
  if (url.startsWith("http"))
    return url;
  return `${environment.apiBase}${url}`;
}
var ProfileService = class _ProfileService {
  http;
  tokenService;
  apiUrl = `${environment.apiUrl}/members/profile`;
  _profile = new BehaviorSubject(null);
  _avatar = new BehaviorSubject(null);
  profile$ = this._profile.asObservable();
  avatar$ = this._avatar.asObservable();
  constructor(http, tokenService) {
    this.http = http;
    this.tokenService = tokenService;
    const cached = this.tokenService.getUser();
    const token = this.tokenService.get();
    if (cached && cached.first_name && token) {
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        if (payload?.id && Number(cached.user_id) === Number(payload.id)) {
          this._profile.next(cached);
          const userAvatar = localStorage.getItem(avatarKey(Number(payload.id)));
          if (userAvatar)
            this._avatar.next(userAvatar);
        }
      } catch {
      }
    }
  }
  generateQr() {
    return this.http.post("http://localhost:5000/api/members/profile/qr", {});
  }
  setLocalAvatar(url, userId) {
    this._avatar.next(url);
    const key = userId ? avatarKey(userId) : LEGACY_KEY;
    if (url) {
      localStorage.setItem(key, url);
      if (userId)
        localStorage.setItem(LEGACY_KEY, url);
    } else {
      localStorage.removeItem(key);
      if (userId)
        localStorage.removeItem(LEGACY_KEY);
    }
  }
  get avatarSnapshot() {
    return this._avatar.value;
  }
  load() {
    return this.http.get(this.apiUrl).pipe(tap((res) => {
      this._profile.next(res.data);
      this.tokenService.setUser(res.data);
      const apiPhotoUrl = resolvePhotoUrl(res.data.photo_url);
      const userCached = res.data.user_id ? localStorage.getItem(avatarKey(res.data.user_id)) : null;
      const url = apiPhotoUrl || userCached || null;
      this._avatar.next(url);
      if (url && res.data.user_id) {
        localStorage.setItem(avatarKey(res.data.user_id), url);
        localStorage.setItem(LEGACY_KEY, url);
      } else if (res.data.user_id) {
        localStorage.removeItem(avatarKey(res.data.user_id));
        localStorage.removeItem(LEGACY_KEY);
      }
    }));
  }
  update(data) {
    return this.http.put(this.apiUrl, data).pipe(tap((res) => this._profile.next(res.data)));
  }
  uploadAvatar(file) {
    const form = new FormData();
    form.append("avatar", file);
    return this.http.post(`${this.apiUrl}/avatar`, form).pipe(tap((res) => this._profile.next(res.data)));
  }
  removeAvatar() {
    return this.http.delete(`${this.apiUrl}/avatar`).pipe(tap((res) => this._profile.next(res.data)));
  }
  get snapshot() {
    return this._profile.value;
  }
  fullName(p) {
    if (!p)
      return "";
    return [p.first_name, p.middle_name, p.last_name].filter(Boolean).join(" ");
  }
  initials(p) {
    if (!p)
      return "?";
    const f = p.first_name?.[0] ?? "";
    const l = p.last_name?.[0] ?? "";
    return (f + l).toUpperCase() || "?";
  }
  static \u0275fac = function ProfileService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProfileService)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(TokenService));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ProfileService, factory: _ProfileService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProfileService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpClient }, { type: TokenService }], null);
})();

export {
  getAvatarByUserId,
  resolvePhotoUrl,
  ProfileService
};
//# sourceMappingURL=chunk-5EU7PDWZ.js.map
