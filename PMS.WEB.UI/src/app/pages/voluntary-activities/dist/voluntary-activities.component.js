"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.VoluntaryActivitiesComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var VoluntaryActivitiesComponent = /** @class */ (function () {
    function VoluntaryActivitiesComponent(missionService, toast) {
        this.missionService = missionService;
        this.toast = toast;
        this.activeTab = 'All';
        this.tabs = ['All', 'Upcoming', 'Completed'];
        this.isLoading = true;
        this.activities = [];
    }
    VoluntaryActivitiesComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.missionService.getAll().subscribe({
            next: function (res) {
                _this.activities = res.data;
                _this.isLoading = false;
                _this.loadMyEnrollments();
            },
            error: function () {
                _this.toast.show('Failed to load activities', 'danger');
                _this.isLoading = false;
            }
        });
    };
    VoluntaryActivitiesComponent.prototype.loadMyEnrollments = function () {
        var _this = this;
        this.missionService.getMyEnrollments().subscribe({
            next: function (res) {
                var enrolledIds = new Set(res.data.map(function (m) { return m.id; }));
                _this.activities.forEach(function (a) { return (a.is_enrolled = enrolledIds.has(a.id)); });
            },
            error: function () { }
        });
    };
    Object.defineProperty(VoluntaryActivitiesComponent.prototype, "filteredActivities", {
        // ---------- Filter ----------
        get: function () {
            if (this.activeTab === 'Upcoming') {
                return this.activities.filter(function (a) { return a.status === 'upcoming' || a.status === 'ongoing'; });
            }
            if (this.activeTab === 'Completed') {
                return this.activities.filter(function (a) { return a.status === 'completed'; });
            }
            return this.activities;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(VoluntaryActivitiesComponent.prototype, "totalJoined", {
        // ---------- Stats (used directly in template) ----------
        get: function () {
            return this.activities.filter(function (a) { return a.is_enrolled; }).length;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(VoluntaryActivitiesComponent.prototype, "upcomingCount", {
        get: function () {
            return this.activities.filter(function (a) { return a.status === 'upcoming' || a.status === 'ongoing'; }).length;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(VoluntaryActivitiesComponent.prototype, "completedCount", {
        get: function () {
            return this.activities.filter(function (a) { return a.status === 'completed'; }).length;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(VoluntaryActivitiesComponent.prototype, "totalPatients", {
        get: function () {
            return this.activities.reduce(function (sum, a) { return sum + (a.patients_served || 0); }, 0);
        },
        enumerable: false,
        configurable: true
    });
    // ---------- Dynamic CSS helpers ----------
    VoluntaryActivitiesComponent.prototype.getTypeClass = function (type) {
        switch (type) {
            case 'medical_mission':
                return 'type-medical';
            case 'community_service':
                return 'type-community';
            case 'awareness_drive':
                return 'type-awareness';
            default:
                return '';
        }
    };
    VoluntaryActivitiesComponent.prototype.getStatusClass = function (status) {
        switch (status) {
            case 'upcoming':
                return 'status-upcoming';
            case 'ongoing':
                return 'status-ongoing';
            case 'completed':
                return 'status-completed';
            case 'cancelled':
                return 'status-cancelled';
            default:
                return '';
        }
    };
    VoluntaryActivitiesComponent.prototype.getTypeLabel = function (type) {
        var labels = {
            medical_mission: 'Medical Mission',
            community_service: 'Community Service',
            awareness_drive: 'Awareness Drive'
        };
        return labels[type] || type;
    };
    // ---------- Enrollment toggling ----------
    VoluntaryActivitiesComponent.prototype.toggleEnroll = function (activity) {
        var _this = this;
        if (activity.status === 'completed' || activity.status === 'cancelled')
            return;
        if (activity.is_enrolled) {
            this.missionService.unenroll(activity.id).subscribe({
                next: function () {
                    activity.is_enrolled = false;
                    activity.enrolled_count--;
                    _this.toast.show('Withdrawn from activity', 'success');
                },
                error: function (err) { var _a; return _this.toast.show(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Withdrawal failed', 'danger'); }
            });
        }
        else {
            this.missionService.enroll(activity.id).subscribe({
                next: function () {
                    activity.is_enrolled = true;
                    activity.enrolled_count++;
                    _this.toast.show('Successfully enrolled!', 'success');
                },
                error: function (err) { var _a; return _this.toast.show(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Enrollment failed', 'danger'); }
            });
        }
    };
    VoluntaryActivitiesComponent = __decorate([
        core_1.Component({
            selector: 'app-voluntary-activities',
            standalone: true,
            imports: [common_1.CommonModule],
            templateUrl: './voluntary-activities.component.html',
            styleUrls: ['./voluntary-activities.component.scss']
        })
    ], VoluntaryActivitiesComponent);
    return VoluntaryActivitiesComponent;
}());
exports.VoluntaryActivitiesComponent = VoluntaryActivitiesComponent;
