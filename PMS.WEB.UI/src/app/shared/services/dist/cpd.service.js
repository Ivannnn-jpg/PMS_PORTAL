"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.CpdService = void 0;
// src/app/shared/services/cpd.service.ts
var core_1 = require("@angular/core");
var environment_1 = require("../../../environment/environment");
var CpdService = /** @class */ (function () {
    function CpdService(http) {
        this.http = http;
        this.base = environment_1.environment.apiUrl + "/cpd";
    }
    // Dashboard uses this – returns only participations (backend endpoint unchanged)
    CpdService.prototype.getMyParticipation = function () {
        return this.http.get(this.base + "/participation/my");
    };
    // NEW: Tracking component uses this – returns combined history (participations + submissions)
    // Backend must provide this endpoint. If not, you can modify the existing one with a query param.
    CpdService.prototype.getCpdHistory = function () {
        return this.http.get(this.base + "/participation/history");
    };
    // Other methods unchanged
    CpdService.prototype.getMyRecord = function () {
        return this.http.get(this.base + "/records/my");
    };
    CpdService.prototype.submitRequest = function (data) {
        return this.http.post(this.base + "/submissions/request", data);
    };
    CpdService.prototype.getMySubmissions = function () {
        return this.http.get(this.base + "/submissions/my");
    };
    CpdService.prototype.getRequirements = function () {
        return this.http.get(this.base + "/requirements");
    };
    CpdService = __decorate([
        core_1.Injectable({ providedIn: 'root' })
    ], CpdService);
    return CpdService;
}());
exports.CpdService = CpdService;
