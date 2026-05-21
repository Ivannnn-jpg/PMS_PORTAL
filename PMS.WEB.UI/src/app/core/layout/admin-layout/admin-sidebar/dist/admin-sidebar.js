"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.AdminSidebarComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var router_1 = require("@angular/router");
var AdminSidebarComponent = /** @class */ (function () {
    function AdminSidebarComponent(auth, router) {
        this.auth = auth;
        this.router = router;
        this.collapsed = false;
    }
    AdminSidebarComponent.prototype.logout = function () {
        this.auth.logout(); // clears token & remembered email
        this.router.navigate(['/login']); // redirect to login page
    };
    __decorate([
        core_1.Input()
    ], AdminSidebarComponent.prototype, "collapsed");
    AdminSidebarComponent = __decorate([
        core_1.Component({
            selector: 'app-admin-sidebar',
            standalone: true,
            imports: [common_1.CommonModule, router_1.RouterModule],
            templateUrl: './admin-sidebar.html',
            styleUrls: ['./admin-sidebar.css']
        })
    ], AdminSidebarComponent);
    return AdminSidebarComponent;
}());
exports.AdminSidebarComponent = AdminSidebarComponent;
