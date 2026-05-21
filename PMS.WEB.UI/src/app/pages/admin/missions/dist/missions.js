"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __spreadArrays = (this && this.__spreadArrays) || function () {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
        for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
            r[k] = a[j];
    return r;
};
exports.__esModule = true;
exports.MissionsComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var forms_1 = require("@angular/forms");
var confirm_dialog_component_1 = require("../../../shared/components/confirm-dialog/confirm-dialog.component");
var MissionsComponent = /** @class */ (function () {
    function MissionsComponent(missionService, toast) {
        this.missionService = missionService;
        this.toast = toast;
        this.isLoading = false;
        this.isSaving = false;
        this.missions = [];
        this.searchTerm = '';
        this.statusFilter = '';
        this.viewMode = 'list';
        this.stats = { totalMissions: 0, totalVolunteers: 0, totalPatients: 0, upcomingCount: 0 };
        this.currentPage = 1;
        this.pageSize = 6;
        this.calendarMonth = new Date();
        this.weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        this.calendarDays = [];
        this.showConfirm = false;
        this.pendingDeleteId = null;
        this.modalVisible = false;
        this.isEdit = false;
        this.form = {};
        this.detailModalVisible = false;
        this.selectedMission = null;
    }
    MissionsComponent.prototype.ngOnInit = function () {
        this.loadMissions();
        this.buildCalendar();
    };
    MissionsComponent.prototype.loadMissions = function () {
        var _this = this;
        this.isLoading = true;
        this.missionService.getAll().subscribe({
            next: function (res) {
                _this.missions = res.data;
                _this.isLoading = false;
                _this.updateStats();
                _this.buildCalendar();
            },
            error: function () { _this.toast.show('Failed to load missions', 'danger'); _this.isLoading = false; }
        });
    };
    MissionsComponent.prototype.updateStats = function () {
        var volunteers = this.missions.reduce(function (s, m) { return s + (m.enrolled_count || 0); }, 0);
        var patients = this.missions.reduce(function (s, m) { return s + (m.patients_served || 0); }, 0);
        var upcoming = this.missions.filter(function (m) { return m.status === 'upcoming' || m.status === 'ongoing'; }).length;
        this.stats = { totalMissions: this.missions.length, totalVolunteers: volunteers, totalPatients: patients, upcomingCount: upcoming };
    };
    Object.defineProperty(MissionsComponent.prototype, "filteredMissions", {
        // ---------- Filters ----------
        get: function () {
            var _this = this;
            var f = __spreadArrays(this.missions);
            if (this.searchTerm) {
                var q_1 = this.searchTerm.toLowerCase();
                f = f.filter(function (m) { var _a; return m.title.toLowerCase().includes(q_1) || ((_a = m.location) !== null && _a !== void 0 ? _a : '').toLowerCase().includes(q_1); });
            }
            if (this.statusFilter)
                f = f.filter(function (m) { return m.status === _this.statusFilter; });
            return f;
        },
        enumerable: false,
        configurable: true
    });
    MissionsComponent.prototype.applyFilters = function () {
        this.currentPage = 1;
    };
    Object.defineProperty(MissionsComponent.prototype, "totalPages", {
        get: function () { return Math.max(1, Math.ceil(this.filteredMissions.length / this.pageSize)); },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(MissionsComponent.prototype, "paginatedMissions", {
        get: function () {
            var start = (this.currentPage - 1) * this.pageSize;
            return this.filteredMissions.slice(start, start + this.pageSize);
        },
        enumerable: false,
        configurable: true
    });
    MissionsComponent.prototype.changePage = function (p) { this.currentPage = p; };
    // ---------- Modal (create/edit) ----------
    MissionsComponent.prototype.openModal = function (mission) {
        var _a;
        if (mission) {
            this.isEdit = true;
            this.form = __assign(__assign({}, mission), { services_str: ((_a = mission.services) !== null && _a !== void 0 ? _a : []).join(', ') });
        }
        else {
            this.isEdit = false;
            this.form = {
                title: '', type: 'medical_mission',
                mission_date: new Date().toISOString().slice(0, 10),
                location: '', description: '', full_description: '', organizer: '',
                volunteers_target: 0, status: 'upcoming', services_str: ''
            };
        }
        this.modalVisible = true;
    };
    MissionsComponent.prototype.closeModal = function () { this.modalVisible = false; };
    MissionsComponent.prototype.closeModalOnBackdrop = function (event) {
        if (event.target === event.currentTarget)
            this.closeModal();
    };
    MissionsComponent.prototype.saveMission = function () {
        var _this = this;
        if (!this.form.title || !this.form.mission_date || !this.form.location) {
            this.toast.show('Title, date and location are required', 'danger');
            return;
        }
        this.isSaving = true;
        var payload = __assign(__assign({}, this.form), { services: this.form.services_str ? this.form.services_str.split(',').map(function (s) { return s.trim(); }).filter(Boolean) : [] });
        delete payload.services_str;
        if (this.isEdit && this.form.id) {
            this.missionService.update(this.form.id, payload).subscribe({
                next: function () {
                    _this.isSaving = false;
                    _this.closeModal();
                    _this.loadMissions();
                    _this.toast.show('Mission updated', 'success');
                },
                error: function (err) {
                    var _a;
                    _this.isSaving = false;
                    _this.toast.show(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Update failed', 'danger');
                }
            });
        }
        else {
            this.missionService.create(payload).subscribe({
                next: function () {
                    _this.isSaving = false;
                    _this.closeModal();
                    _this.loadMissions();
                    _this.toast.show('Mission created', 'success');
                },
                error: function (err) {
                    var _a;
                    _this.isSaving = false;
                    _this.toast.show(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Creation failed', 'danger');
                }
            });
        }
    };
    // ---------- Delete ----------
    MissionsComponent.prototype.deleteMission = function (id) { this.pendingDeleteId = id; this.showConfirm = true; };
    MissionsComponent.prototype.confirmDelete = function () {
        var _this = this;
        if (!this.pendingDeleteId)
            return;
        this.missionService["delete"](this.pendingDeleteId).subscribe({
            next: function () { _this.loadMissions(); _this.toast.show('Mission removed', 'success'); },
            error: function () { return _this.toast.show('Failed to delete', 'danger'); }
        });
        this.pendingDeleteId = null;
        this.showConfirm = false;
    };
    MissionsComponent.prototype.cancelDelete = function () { this.pendingDeleteId = null; this.showConfirm = false; };
    // ---------- Detail modal ----------
    MissionsComponent.prototype.viewDetails = function (mission) { this.selectedMission = mission; this.detailModalVisible = true; };
    MissionsComponent.prototype.closeDetailModal = function () { this.detailModalVisible = false; this.selectedMission = null; };
    MissionsComponent.prototype.closeDetailModalOnBackdrop = function (event) {
        if (event.target === event.currentTarget)
            this.closeDetailModal();
    };
    // ---------- Helpers ----------
    MissionsComponent.prototype.getTypeLabel = function (type) {
        var _a;
        return (_a = {
            medical_mission: 'Medical Mission',
            community_service: 'Community Service',
            awareness_drive: 'Awareness Drive'
        }[type]) !== null && _a !== void 0 ? _a : type;
    };
    // ---------- Calendar ----------
    MissionsComponent.prototype.buildCalendar = function () {
        var year = this.calendarMonth.getFullYear();
        var month = this.calendarMonth.getMonth();
        var firstDay = new Date(year, month, 1).getDay();
        var daysInMonth = new Date(year, month + 1, 0).getDate();
        this.calendarDays = [];
        for (var i = 0; i < firstDay; i++) {
            var d = new Date(year, month, 1 - (firstDay - i));
            this.calendarDays.push({ date: d, dayOfMonth: d.getDate(), isCurrentMonth: false });
        }
        for (var i = 1; i <= daysInMonth; i++) {
            this.calendarDays.push({ date: new Date(year, month, i), dayOfMonth: i, isCurrentMonth: true });
        }
        var remaining = 42 - this.calendarDays.length;
        for (var i = 1; i <= remaining; i++) {
            this.calendarDays.push({ date: new Date(year, month + 1, i), dayOfMonth: i, isCurrentMonth: false });
        }
    };
    MissionsComponent.prototype.shiftMonth = function (delta) {
        this.calendarMonth = new Date(this.calendarMonth.getFullYear(), this.calendarMonth.getMonth() + delta, 1);
        this.buildCalendar();
    };
    MissionsComponent.prototype.hasMissionOn = function (date) {
        return this.missions.some(function (m) {
            var d = new Date(m.mission_date);
            return d.toDateString() === date.toDateString();
        });
    };
    MissionsComponent = __decorate([
        core_1.Component({
            selector: 'app-missions',
            standalone: true,
            imports: [common_1.CommonModule, forms_1.FormsModule, confirm_dialog_component_1.ConfirmDialogComponent],
            schemas: [core_1.CUSTOM_ELEMENTS_SCHEMA],
            templateUrl: './missions.html',
            styleUrls: ['./missions.css']
        })
    ], MissionsComponent);
    return MissionsComponent;
}());
exports.MissionsComponent = MissionsComponent;
