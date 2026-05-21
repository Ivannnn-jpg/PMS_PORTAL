"use strict";
exports.__esModule = true;
exports.authInterceptor = void 0;
exports.authInterceptor = function (req, next) {
    var isAdminRequest = req.url.includes('/admin') || req.url.includes('/members') || req.url.includes('/audit');
    var token = isAdminRequest
        ? localStorage.getItem('admin_token')
        : localStorage.getItem('member_token');
    if (!token)
        return next(req);
    return next(req.clone({
        setHeaders: { Authorization: "Bearer " + token }
    }));
};
