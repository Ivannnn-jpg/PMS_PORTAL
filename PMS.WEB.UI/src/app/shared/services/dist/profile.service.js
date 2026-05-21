"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.ProfileService = exports.resolvePhotoUrl = exports.getAvatarByUserId = exports.avatarKey = void 0;
var core_1 = require("@angular/core");
var rxjs_1 = require("rxjs");
var environment_1 = require("../../../environment/environment");
var LEGACY_KEY = 'pms_avatar';
function avatarKey(userId) {
    return "pms_avatar_" + userId;
}
exports.avatarKey = avatarKey;
function getAvatarByUserId(userId) {
    return localStorage.getItem(avatarKey(userId));
}
exports.getAvatarByUserId = getAvatarByUserId;
/** Resolves a relative backend path to a full URL. Full URLs pass through unchanged. */
function resolvePhotoUrl(url) {
    if (!url)
        return null;
    if (url.startsWith('http'))
        return url;
    return "" + environment_1.environment.apiBase + url;
}
exports.resolvePhotoUrl = resolvePhotoUrl;
var ProfileService = /** @class */ (function () {
    function ProfileService(http) {
        this.http = http;
        this.apiUrl = environment_1.environment.apiUrl + "/members/profile";
        this._profile = new rxjs_1.BehaviorSubject(null);
        this._avatar = new rxjs_1.BehaviorSubject(localStorage.getItem(LEGACY_KEY));
        this.profile$ = this._profile.asObservable();
        this.avatar$ = this._avatar.asObservable();
    }
    ProfileService.prototype.generateQr = function () {
        return this.http.post('http://localhost:5000/api/members/profile/qr', {});
    };
    ProfileService.prototype.setLocalAvatar = function (url, userId) {
        this._avatar.next(url);
        var key = userId ? avatarKey(userId) : LEGACY_KEY;
        if (url) {
            localStorage.setItem(key, url);
            if (userId)
                localStorage.setItem(LEGACY_KEY, url);
        }
        else {
            localStorage.removeItem(key);
            if (userId)
                localStorage.removeItem(LEGACY_KEY);
        }
    };
    Object.defineProperty(ProfileService.prototype, "avatarSnapshot", {
        get: function () {
            return this._avatar.value;
        },
        enumerable: false,
        configurable: true
    });
    ProfileService.prototype.load = function () {
        var _this = this;
        return this.http
            .get(this.apiUrl)
            .pipe(rxjs_1.tap(function (res) {
            var _a;
            _this._profile.next(res.data);
            // Prefer the API photo_url (resolves path → full URL), then fall back to cached
            var apiPhotoUrl = resolvePhotoUrl(res.data.photo_url);
            var cached = (_a = localStorage.getItem(avatarKey(res.data.user_id))) !== null && _a !== void 0 ? _a : localStorage.getItem(LEGACY_KEY);
            var url = apiPhotoUrl || cached;
            _this._avatar.next(url);
            if (url && res.data.user_id) {
                localStorage.setItem(avatarKey(res.data.user_id), url);
                localStorage.setItem(LEGACY_KEY, url);
            }
        }));
    };
    ProfileService.prototype.update = function (data) {
        var _this = this;
        return this.http
            .put(this.apiUrl, data)
            .pipe(rxjs_1.tap(function (res) { return _this._profile.next(res.data); }));
    };
    ProfileService.prototype.uploadAvatar = function (file) {
        var _this = this;
        var form = new FormData();
        form.append('avatar', file);
        return this.http
            .post(this.apiUrl + "/avatar", form)
            .pipe(rxjs_1.tap(function (res) { return _this._profile.next(res.data); }));
    };
    ProfileService.prototype.removeAvatar = function () {
        var _this = this;
        return this.http["delete"](this.apiUrl + "/avatar")
            .pipe(rxjs_1.tap(function (res) { return _this._profile.next(res.data); }));
    };
    Object.defineProperty(ProfileService.prototype, "snapshot", {
        get: function () {
            return this._profile.value;
        },
        enumerable: false,
        configurable: true
    });
    ProfileService.prototype.fullName = function (p) {
        if (!p)
            return '';
        return [p.first_name, p.middle_name, p.last_name].filter(Boolean).join(' ');
    };
    ProfileService.prototype.initials = function (p) {
        var _a, _b, _c, _d;
        if (!p)
            return '?';
        var f = (_b = (_a = p.first_name) === null || _a === void 0 ? void 0 : _a[0]) !== null && _b !== void 0 ? _b : '';
        var l = (_d = (_c = p.last_name) === null || _c === void 0 ? void 0 : _c[0]) !== null && _d !== void 0 ? _d : '';
        return (f + l).toUpperCase() || '?';
    };
    ProfileService = __decorate([
        core_1.Injectable({ providedIn: 'root' })
    ], ProfileService);
    return ProfileService;
}());
exports.ProfileService = ProfileService;
