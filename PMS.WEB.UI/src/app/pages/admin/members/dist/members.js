"use strict";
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
exports.MembersComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var forms_1 = require("@angular/forms");
var confirm_dialog_component_1 = require("../../../shared/components/confirm-dialog/confirm-dialog.component");
var member_service_1 = require("../../../shared/services/member.service");
var profile_service_1 = require("../../../shared/services/profile.service");
var MembersComponent = /** @class */ (function () {
    function MembersComponent(membersService, toast) {
        this.membersService = membersService;
        this.toast = toast;
        this.members = [];
        this.filteredMembers = [];
        this.paginatedMembers = [];
        this.distinctSpecialties = member_service_1.MEDICAL_SPECIALTIES;
        this.searchTerm = '';
        this.statusFilter = 'all';
        this.specialtyFilter = 'all';
        this.cpdFilter = 'all';
        this.currentPage = 1;
        this.pageSize = 10;
        this.totalPages = 1;
        this.showModal = false;
        this.isEdit = false;
        this.form = {};
        this.isSubmitting = false;
        this.formTouched = false;
        this.showConfirm = false;
        this.pendingDeleteId = null;
        this.stats = {
            totalMembers: 0,
            activeMembers: 0,
            avgCpdCompletion: 0,
            specialtyCount: 0,
            activePercentage: 0
        };
    }
    MembersComponent.prototype.ngOnInit = function () {
        this.loadMembers();
    };
    MembersComponent.prototype.ngOnDestroy = function () {
    };
    MembersComponent.prototype.loadMembers = function () {
        var _this = this;
        this.membersService.getMembers().subscribe({
            next: function (res) {
                _this.members = res.data || [];
                _this.stats = _this.membersService.calculateStats(_this.members);
                _this.applyFilters();
            },
            error: function (err) {
                _this.toast.show('Failed to load members', 'danger');
                console.error(err);
            }
        });
    };
    MembersComponent.prototype.applyFilters = function () {
        var _this = this;
        var filtered = __spreadArrays(this.members);
        if (this.searchTerm) {
            var term_1 = this.searchTerm.toLowerCase();
            filtered = filtered.filter(function (m) {
                var _a, _b, _c, _d, _e, _f;
                return ((_a = m.first_name) === null || _a === void 0 ? void 0 : _a.toLowerCase().includes(term_1)) || ((_b = m.last_name) === null || _b === void 0 ? void 0 : _b.toLowerCase().includes(term_1)) || ((_c = m.middle_name) === null || _c === void 0 ? void 0 : _c.toLowerCase().includes(term_1)) || ((_d = m.license_number) === null || _d === void 0 ? void 0 : _d.toLowerCase().includes(term_1)) || ((_e = m.specialty) === null || _e === void 0 ? void 0 : _e.toLowerCase().includes(term_1)) || ((_f = m.email) === null || _f === void 0 ? void 0 : _f.toLowerCase().includes(term_1));
            });
        }
        if (this.statusFilter !== 'all')
            filtered = filtered.filter(function (m) { return m.status === _this.statusFilter; });
        if (this.specialtyFilter !== 'all')
            filtered = filtered.filter(function (m) { return m.specialty === _this.specialtyFilter; });
        if (this.cpdFilter !== 'all') {
            filtered = filtered.filter(function (m) { return _this.cpdFilter === 'complete' ? _this.getCpdPercentage(m) >= 100 : _this.getCpdPercentage(m) < 100; });
        }
        this.filteredMembers = filtered;
        this.totalPages = Math.ceil(this.filteredMembers.length / this.pageSize) || 1;
        this.currentPage = 1;
        this.updatePaginatedMembers();
    };
    MembersComponent.prototype.updatePaginatedMembers = function () {
        var start = (this.currentPage - 1) * this.pageSize;
        this.paginatedMembers = this.filteredMembers.slice(start, start + this.pageSize);
    };
    MembersComponent.prototype.changePage = function (page) {
        if (page < 1 || page > this.totalPages)
            return;
        this.currentPage = page;
        this.updatePaginatedMembers();
    };
    MembersComponent.prototype.getCpdPercentage = function (member) {
        return this.membersService.getCpdPercentage(member);
    };
    MembersComponent.prototype.getMemberAvatar = function (member) {
        var _a;
        // Prefer DB photo_url (resolves relative path → full URL), fall back to localStorage cache
        return (_a = profile_service_1.resolvePhotoUrl(member.photo_url)) !== null && _a !== void 0 ? _a : profile_service_1.getAvatarByUserId(member.user_id);
    };
    MembersComponent.prototype.getInitials = function (member) {
        var _a, _b, _c, _d;
        var f = (_b = (_a = member.first_name) === null || _a === void 0 ? void 0 : _a[0]) !== null && _b !== void 0 ? _b : '';
        var l = (_d = (_c = member.last_name) === null || _c === void 0 ? void 0 : _c[0]) !== null && _d !== void 0 ? _d : '';
        return (f + l).toUpperCase() || '?';
    };
    MembersComponent.prototype.getFullName = function (member) {
        return [member.first_name, member.middle_name, member.last_name].filter(Boolean).join(' ');
    };
    MembersComponent.prototype.isFormValid = function () {
        var _a, _b, _c, _d;
        this.formTouched = true;
        if (this.isSubmitting)
            return false;
        if (!((_a = this.form.first_name) === null || _a === void 0 ? void 0 : _a.trim()))
            return false;
        if (!((_b = this.form.last_name) === null || _b === void 0 ? void 0 : _b.trim()))
            return false;
        if (!((_c = this.form.email) === null || _c === void 0 ? void 0 : _c.trim()))
            return false;
        if (!this.isEdit && (!((_d = this.form.password) === null || _d === void 0 ? void 0 : _d.trim()) || this.form.password.length < 8))
            return false;
        return true;
    };
    MembersComponent.prototype.deleteMember = function (userId) {
        if (!userId)
            return;
        this.pendingDeleteId = userId;
        this.showConfirm = true;
    };
    MembersComponent.prototype.confirmDelete = function () {
        var _this = this;
        if (!this.pendingDeleteId)
            return;
        this.membersService.deleteMember(this.pendingDeleteId).subscribe({
            next: function () {
                _this.toast.show('Member deactivated successfully', 'success');
                _this.loadMembers();
            },
            error: function (err) {
                var _a;
                _this.toast.show(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Failed to delete member', 'danger');
            }
        });
        this.pendingDeleteId = null;
        this.showConfirm = false;
    };
    MembersComponent.prototype.cancelDelete = function () {
        this.pendingDeleteId = null;
        this.showConfirm = false;
    };
    MembersComponent = __decorate([
        core_1.Component({
            selector: 'app-members',
            standalone: true,
            imports: [common_1.CommonModule, forms_1.FormsModule, confirm_dialog_component_1.ConfirmDialogComponent],
            templateUrl: './members.html',
            styleUrls: ['./members.css']
        })
    ], MembersComponent);
    return MembersComponent;
}());
exports.MembersComponent = MembersComponent;
