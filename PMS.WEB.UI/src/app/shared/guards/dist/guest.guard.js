"use strict";
exports.__esModule = true;
exports.guestGuard = void 0;
var core_1 = require("@angular/core");
var router_1 = require("@angular/router");
var token_service_1 = require("../services/token.service");
exports.guestGuard = function () {
    var tokenService = core_1.inject(token_service_1.TokenService);
    var router = core_1.inject(router_1.Router);
    if (!tokenService.isValid()) {
        return true;
    }
    return router.createUrlTree(['/member/dashboard']);
};
