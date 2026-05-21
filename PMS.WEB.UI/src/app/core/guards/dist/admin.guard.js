"use strict";
exports.__esModule = true;
exports.adminGuard = void 0;
var core_1 = require("@angular/core");
var router_1 = require("@angular/router");
exports.adminGuard = function () {
    var router = core_1.inject(router_1.Router);
    var token = localStorage.getItem('admin_token');
    if (!token) {
        router.navigate(['/admin/login']);
        return false;
    }
    try {
        var payload = JSON.parse(atob(token.split('.')[1]));
        var isExpired = payload.exp && Date.now() >= payload.exp * 1000;
        if (isExpired || payload.role !== 'admin') {
            localStorage.removeItem('admin_token');
            router.navigate(['/admin/login']);
            return false;
        }
        return true;
    }
    catch (_a) {
        localStorage.removeItem('admin_token');
        router.navigate(['/admin/login']);
        return false;
    }
};
