"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.AccountingService = void 0;
var core_1 = require("@angular/core");
var http_1 = require("@angular/common/http");
var environment_1 = require("../../../environment/environment");
var AccountingService = /** @class */ (function () {
    function AccountingService(http) {
        this.http = http;
        this.apiUrl = environment_1.environment.apiUrl + "/accounting";
    }
    AccountingService.prototype.getAll = function (params) {
        var httpParams = new http_1.HttpParams();
        if (params.year)
            httpParams = httpParams.set('year', params.year.toString());
        if (params.type && params.type !== 'all')
            httpParams = httpParams.set('type', params.type);
        if (params.category)
            httpParams = httpParams.set('category', params.category);
        if (params.search)
            httpParams = httpParams.set('search', params.search);
        if (params.page)
            httpParams = httpParams.set('page', params.page.toString());
        if (params.limit)
            httpParams = httpParams.set('limit', params.limit.toString());
        return this.http.get(this.apiUrl, { params: httpParams });
    };
    AccountingService.prototype.getSummary = function (year) {
        return this.http.get(this.apiUrl + "/summary?year=" + year);
    };
    AccountingService.prototype.getMonthlyBreakdown = function (year) {
        return this.http.get(this.apiUrl + "/monthly?year=" + year);
    };
    AccountingService.prototype.create = function (transaction) {
        return this.http.post(this.apiUrl, transaction);
    };
    AccountingService.prototype.update = function (id, transaction) {
        return this.http.put(this.apiUrl + "/" + id, transaction);
    };
    AccountingService.prototype["delete"] = function (id) {
        return this.http["delete"](this.apiUrl + "/" + id);
    };
    AccountingService = __decorate([
        core_1.Injectable({ providedIn: 'root' })
    ], AccountingService);
    return AccountingService;
}());
exports.AccountingService = AccountingService;
