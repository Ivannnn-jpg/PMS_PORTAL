"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.MedicalMissionComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var forms_1 = require("@angular/forms");
var MedicalMissionComponent = /** @class */ (function () {
    function MedicalMissionComponent(missionService, toast, tokenService) {
        this.missionService = missionService;
        this.toast = toast;
        this.tokenService = tokenService;
        this.isAdmin = false;
        this.isLoading = true;
        this.activeTab = 'All';
        this.tabs = ['All', 'Upcoming', 'Completed'];
        this.selectedMission = null;
        this.showCreateMission = false;
        this.isSaving = false;
        this.newMission = {
            title: '',
            type: 'medical_mission',
            mission_date: '',
            location: '',
            description: '',
            full_description: '',
            organizer: '',
            services: [],
            volunteers_target: 0
        };
        this.missions = [];
        this.myEnrolledIds = new Set();
    }
    MedicalMissionComponent.prototype.ngOnInit = function () {
        var user = this.tokenService.getUser();
        this.isAdmin = (user === null || user === void 0 ? void 0 : user.role) === 'admin';
        this.loadMissions();
    };
    MedicalMissionComponent.prototype.loadMissions = function () {
        var _this = this;
        this.isLoading = true;
        this.missionService.getAll().subscribe({
            next: function (res) {
                _this.missions = res.data;
                _this.isLoading = false;
                _this.loadMyEnrollments();
            },
            error: function () { _this.toast.show('Failed to load missions', 'danger'); _this.isLoading = false; }
        });
    };
    MedicalMissionComponent.prototype.loadMyEnrollments = function () {
        var _this = this;
        this.missionService.getMyEnrollments().subscribe({
            next: function (res) {
                _this.myEnrolledIds = new Set(res.data.map(function (m) { return m.id; }));
                _this.missions.forEach(function (m) { return m.is_enrolled = _this.myEnrolledIds.has(m.id); });
            },
            error: function () { }
        });
    };
    Object.defineProperty(MedicalMissionComponent.prototype, "totalMissions", {
        get: function () { return this.missions.filter(function (m) { return m.status === 'completed'; }).length; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(MedicalMissionComponent.prototype, "totalPatients", {
        get: function () { return this.missions.reduce(function (s, m) { return s + (m.patients_served || 0); }, 0); },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(MedicalMissionComponent.prototype, "totalVolunteers", {
        get: function () { return this.missions.reduce(function (s, m) { return s + (m.enrolled_count || 0); }, 0); },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(MedicalMissionComponent.prototype, "filteredMissions", {
        get: function () {
            if (this.activeTab === 'Upcoming')
                return this.missions.filter(function (m) { return m.status === 'upcoming' || m.status === 'ongoing'; });
            if (this.activeTab === 'Completed')
                return this.missions.filter(function (m) { return m.status === 'completed'; });
            return this.missions;
        },
        enumerable: false,
        configurable: true
    });
    MedicalMissionComponent.prototype.toggleEnroll = function (m) {
        var _this = this;
        if (m.status === 'completed' || m.status === 'cancelled')
            return;
        if (m.is_enrolled) {
            this.missionService.unenroll(m.id).subscribe({
                next: function () { m.is_enrolled = false; m.enrolled_count--; _this.toast.show('Withdrawn from mission', 'success'); },
                error: function (err) { var _a; return _this.toast.show(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Failed to withdraw', 'danger'); }
            });
        }
        else {
            this.missionService.enroll(m.id).subscribe({
                next: function () { m.is_enrolled = true; m.enrolled_count++; _this.toast.show('Enrolled as volunteer!', 'success'); },
                error: function (err) { var _a; return _this.toast.show(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Failed to enroll', 'danger'); }
            });
        }
    };
    MedicalMissionComponent.prototype.viewMission = function (m) { this.selectedMission = m; };
    MedicalMissionComponent.prototype.closeModal = function () { this.selectedMission = null; };
    MedicalMissionComponent.prototype.getTypeLabel = function (type) {
        return { medical_mission: 'Medical Mission', community_service: 'Community Service', awareness_drive: 'Awareness Drive' }[type] || type;
    };
    MedicalMissionComponent.prototype.getTypeClass = function (type) {
        return { medical_mission: 'mission', community_service: 'community', awareness_drive: 'awareness' }[type] || 'mission';
    };
    MedicalMissionComponent.prototype.getStatusClass = function (status) {
        switch (status) {
            case 'upcoming': return 'status-upcoming';
            case 'ongoing': return 'status-ongoing';
            case 'completed': return 'status-completed';
            case 'cancelled': return 'status-cancelled';
            default: return '';
        }
    };
    MedicalMissionComponent.prototype.createMission = function () {
        var _this = this;
        if (!this.newMission.title || !this.newMission.mission_date) {
            this.toast.show('Title and date are required', 'danger');
            return;
        }
        this.isSaving = true;
        this.missionService.create(this.newMission).subscribe({
            next: function () {
                _this.isSaving = false;
                _this.showCreateMission = false;
                _this.newMission = { title: '', type: 'medical_mission', mission_date: '', location: '', description: '', services: [], volunteers_target: 0 };
                _this.loadMissions();
                _this.toast.show('Mission created!', 'success');
            },
            error: function (err) { var _a; _this.isSaving = false; _this.toast.show(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Failed to create', 'danger'); }
        });
    };
    MedicalMissionComponent = __decorate([
        core_1.Component({
            selector: 'app-medical-missions',
            standalone: true,
            imports: [common_1.CommonModule, forms_1.FormsModule],
            templateUrl: './medical-mission.component.html',
            styleUrls: ['./medical-mission.component.scss']
        })
    ], MedicalMissionComponent);
    return MedicalMissionComponent;
}());
exports.MedicalMissionComponent = MedicalMissionComponent;
