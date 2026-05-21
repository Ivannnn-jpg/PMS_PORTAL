"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.AdminLayoutComponent = void 0;
var core_1 = require("@angular/core");
var router_1 = require("@angular/router");
var common_1 = require("@angular/common");
var admin_sidebar_1 = require("./admin-sidebar/admin-sidebar");
var admin_header_1 = require("./admin-header/admin-header"); // ✅ admin header
var AdminLayoutComponent = /** @class */ (function () {
    function AdminLayoutComponent(toast) {
        var _this = this;
        this.toast = toast;
        this.isSidebarCollapsed = false;
        this.toastMessage = null;
        this.toastType = 'success';
        this.subscription = this.toast.toast$.subscribe(function (msg) {
            if (msg === null || msg === void 0 ? void 0 : msg.message) {
                _this.toastMessage = msg.message;
                _this.toastType = msg.type;
                setTimeout(function () { return (_this.toastMessage = null); }, 3000);
            }
        });
    }
    AdminLayoutComponent.prototype.toggleSidebar = function () {
        this.isSidebarCollapsed = !this.isSidebarCollapsed;
    };
    AdminLayoutComponent.prototype.ngOnDestroy = function () {
        if (this.subscription)
            this.subscription.unsubscribe();
    };
    AdminLayoutComponent = __decorate([
        core_1.Component({
            selector: 'app-admin-layout',
            standalone: true,
            imports: [common_1.CommonModule, router_1.RouterOutlet, admin_sidebar_1.AdminSidebarComponent, admin_header_1.AdminHeaderComponent],
            templateUrl: './admin-layout.html',
            styleUrls: ['./admin-layout.css']
        })
    ], AdminLayoutComponent);
    return AdminLayoutComponent;
}());
exports.AdminLayoutComponent = AdminLayoutComponent;
