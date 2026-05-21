"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.DashboardComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var router_1 = require("@angular/router");
var rxjs_1 = require("rxjs");
var DashboardComponent = /** @class */ (function () {
    function DashboardComponent(profileService, announcementService, eventsService, cpdService, toast) {
        this.profileService = profileService;
        this.announcementService = announcementService;
        this.eventsService = eventsService;
        this.cpdService = cpdService;
        this.toast = toast;
        this.profile = null;
        this.recentActivities = [];
        this.upcomingEvents = [];
        this.announcements = [];
        this.cpdRecord = null;
        this.required = 45;
        this.recentCertificates = [
            { name: 'Certificate of Membership 2025', date: '2025-01-15' },
            { name: 'CPD Compliance 2024', date: '2024-12-10' },
        ];
        this.isLoadingCpd = true;
        this.isLoadingEvents = true;
        this.isLoadingAnnouncements = true;
        var expiry = new Date(2026, 11, 31);
        var today = new Date();
        this.daysLeft = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 3600 * 24));
        var due = new Date(2026, 5, 30);
        this.renewalDueDate = due.toDateString();
        this.renewalDays = Math.ceil((due.getTime() - today.getTime()) / (1000 * 3600 * 24));
    }
    DashboardComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.profileService.profile$.subscribe(function (p) { return (_this.profile = p); });
        if (!this.profileService.snapshot) {
            this.profileService.load().subscribe();
        }
        this.announcementService.getActive().subscribe({
            next: function (res) { _this.announcements = res.data.slice(0, 5); _this.isLoadingAnnouncements = false; },
            error: function () { _this.isLoadingAnnouncements = false; }
        });
        this.eventsService.getAll({ status: 'upcoming', limit: 5 }).subscribe({
            next: function (res) { var _a; _this.upcomingEvents = ((_a = res.data) !== null && _a !== void 0 ? _a : res).slice(0, 5); _this.isLoadingEvents = false; },
            error: function () { _this.isLoadingEvents = false; }
        });
        rxjs_1.forkJoin({
            record: this.cpdService.getMyRecord(),
            participation: this.cpdService.getMyParticipation(),
            requirements: this.cpdService.getRequirements()
        }).subscribe({
            next: function (_a) {
                var record = _a.record, participation = _a.participation, requirements = _a.requirements;
                _this.cpdRecord = record.data;
                _this.recentActivities = participation.data.slice(0, 4);
                var currentYear = new Date().getFullYear();
                var req = requirements.data.find(function (r) { return r.year === currentYear; });
                if (req)
                    _this.required = req.required_units;
                _this.isLoadingCpd = false;
            },
            error: function () { _this.isLoadingCpd = false; }
        });
    };
    Object.defineProperty(DashboardComponent.prototype, "totalEarned", {
        get: function () { var _a, _b; return (_b = (_a = this.cpdRecord) === null || _a === void 0 ? void 0 : _a.total_units) !== null && _b !== void 0 ? _b : 0; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(DashboardComponent.prototype, "cpdCompliance", {
        get: function () { return Math.min(100, Math.round((this.totalEarned / this.required) * 100)); },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(DashboardComponent.prototype, "cpdRemaining", {
        get: function () { return Math.max(0, this.required - this.totalEarned); },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(DashboardComponent.prototype, "isCompliant", {
        get: function () { var _a; return ((_a = this.cpdRecord) === null || _a === void 0 ? void 0 : _a.compliance_status) === 'compliant'; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(DashboardComponent.prototype, "displayName", {
        get: function () {
            var _a;
            return this.profileService.fullName(this.profile) || ((_a = this.profile) === null || _a === void 0 ? void 0 : _a.email) || 'Doctor';
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(DashboardComponent.prototype, "initials", {
        get: function () {
            return this.profileService.initials(this.profile);
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(DashboardComponent.prototype, "memberStatus", {
        get: function () {
            var _a;
            return ((_a = this.profile) === null || _a === void 0 ? void 0 : _a.status) === 'active' ? 'Active Member' : 'Inactive Member';
        },
        enumerable: false,
        configurable: true
    });
    DashboardComponent.prototype.getAnnouncementIcon = function (priority) {
        switch (priority) {
            case 'urgent': return '🚨';
            case 'high': return '📢';
            case 'normal': return '📌';
            default: return '💡';
        }
    };
    DashboardComponent.prototype.formatEventDate = function (dateStr) {
        var d = new Date(dateStr);
        return {
            month: d.toLocaleString('en-US', { month: 'short' }).toUpperCase(),
            day: d.getDate()
        };
    };
    // ---------- Missing Methods ----------
    DashboardComponent.prototype.payDues = function () {
        // Implement actual payment flow (e.g., navigate to payment page or open modal)
        // For now, show a toast and later redirect.
        this.toast.show('Redirecting to payment gateway...', 'info');
        // Example: this.router.navigate(['/member/payment']);
    };
    DashboardComponent.prototype.downloadCert = function (cert) {
        // Implement certificate download logic.
        // For a real implementation, you might call an API that generates a PDF.
        this.toast.show("Downloading " + cert.name + "...", 'success');
        // Example: window.open(`/api/certificates/download/${cert.id}`, '_blank');
    };
    DashboardComponent = __decorate([
        core_1.Component({
            selector: 'app-dashboard',
            standalone: true,
            imports: [common_1.CommonModule, router_1.RouterModule],
            templateUrl: './dashboard.component.html',
            styleUrls: ['./dashboard.component.scss']
        })
    ], DashboardComponent);
    return DashboardComponent;
}());
exports.DashboardComponent = DashboardComponent;
