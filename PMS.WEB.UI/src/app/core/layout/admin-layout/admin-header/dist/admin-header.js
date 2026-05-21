"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.AdminHeaderComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var AdminHeaderComponent = /** @class */ (function () {
    function AdminHeaderComponent(authService, router) {
        this.authService = authService;
        this.router = router;
        this.toggleSidebar = new core_1.EventEmitter();
        this.showNotifications = false;
        this.showProfile = false;
        this.notifications = [
            { title: 'New member registered', time: '2 min ago' },
            { title: 'CPD request submitted', time: '10 min ago' },
        ];
    }
    AdminHeaderComponent.prototype.toggleNotifications = function () {
        this.showNotifications = !this.showNotifications;
        this.showProfile = false;
    };
    AdminHeaderComponent.prototype.toggleProfile = function () {
        this.showProfile = !this.showProfile;
        this.showNotifications = false;
    };
    AdminHeaderComponent.prototype.logout = function () {
        this.authService.logout();
        this.router.navigate(['/admin/login']); // redirect to admin login
    };
    __decorate([
        core_1.Output()
    ], AdminHeaderComponent.prototype, "toggleSidebar");
    AdminHeaderComponent = __decorate([
        core_1.Component({
            selector: 'app-admin-header',
            standalone: true,
            imports: [common_1.CommonModule],
            templateUrl: './admin-header.html',
            styleUrls: ['./admin-header.css']
        })
    ], AdminHeaderComponent);
    return AdminHeaderComponent;
}());
exports.AdminHeaderComponent = AdminHeaderComponent;
