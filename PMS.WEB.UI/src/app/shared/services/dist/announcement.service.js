"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.AnnouncementService = void 0;
var core_1 = require("@angular/core");
var http_1 = require("@angular/common/http");
var environment_1 = require("../../../environment/environment");
var AnnouncementService = /** @class */ (function () {
    function AnnouncementService(http) {
        this.http = http;
        this.base = environment_1.environment.apiUrl + "/announcements";
    }
    // Admin: all announcements with filters
    AnnouncementService.prototype.getAll = function (params) {
        if (params === void 0) { params = {}; }
        var p = new http_1.HttpParams();
        if (params.search)
            p = p.set('search', params.search);
        if (params.priority)
            p = p.set('priority', params.priority);
        if (params.status)
            p = p.set('status', params.status);
        if (params.pinnedOnly)
            p = p.set('pinnedOnly', 'true');
        if (params.page)
            p = p.set('page', String(params.page));
        if (params.limit)
            p = p.set('limit', String(params.limit));
        return this.http.get(this.base, { params: p });
    };
    // Member: only active announcements
    AnnouncementService.prototype.getActive = function () {
        return this.http.get(this.base + "/active");
    };
    AnnouncementService.prototype.getById = function (id) {
        return this.http.get(this.base + "/" + id);
    };
    AnnouncementService.prototype.create = function (data) {
        return this.http.post(this.base, data);
    };
    AnnouncementService.prototype.update = function (id, data) {
        return this.http.put(this.base + "/" + id, data);
    };
    AnnouncementService.prototype.togglePin = function (id) {
        return this.http.patch(this.base + "/" + id + "/pin", {});
    };
    AnnouncementService.prototype.toggleStatus = function (id) {
        return this.http.patch(this.base + "/" + id + "/status", {});
    };
    AnnouncementService.prototype["delete"] = function (id) {
        return this.http["delete"](this.base + "/" + id);
    };
    AnnouncementService = __decorate([
        core_1.Injectable({ providedIn: 'root' })
    ], AnnouncementService);
    return AnnouncementService;
}());
exports.AnnouncementService = AnnouncementService;
