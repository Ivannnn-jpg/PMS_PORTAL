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
exports.AnnouncementsComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var forms_1 = require("@angular/forms");
var AnnouncementsComponent = /** @class */ (function () {
    function AnnouncementsComponent(toast, announcementService) {
        this.toast = toast;
        this.announcementService = announcementService;
        this.announcements = [];
        this.filteredAnnouncements = [];
        this.isLoading = false;
        this.showConfirm = false;
        this.pendingDeleteId = null;
        this.filters = {
            search: '',
            priority: 'all',
            status: 'all',
            pinnedOnly: false
        };
        this.currentPage = 1;
        this.pageSize = 6;
        this.totalPages = 1;
        this.showModal = false;
        this.showDetailsModal = false;
        this.isEditMode = false;
        this.form = this.getEmptyForm();
        this.tagsString = '';
        this.selectedAnnouncement = null;
        this.statsCards = [
            { label: 'Total', value: 0, icon: 'bi bi-megaphone', bgColor: '#14362D' },
            { label: 'Pinned', value: 0, icon: 'bi bi-pin-fill', bgColor: '#2C5F53' },
            { label: 'Urgent', value: 0, icon: 'bi bi-exclamation-triangle-fill', bgColor: '#E8A735' },
            { label: 'Active', value: 0, icon: 'bi bi-check-circle-fill', bgColor: '#1B7C5E' }
        ];
    }
    AnnouncementsComponent.prototype.ngOnInit = function () {
        this.load();
    };
    AnnouncementsComponent.prototype.load = function () {
        var _this = this;
        this.isLoading = true;
        this.announcementService.getAll({ limit: 200 }).subscribe({
            next: function (res) {
                _this.announcements = res.data;
                _this.applyFilters();
                _this.updateStats();
                _this.isLoading = false;
            },
            error: function () {
                _this.toast.show('Failed to load announcements', 'danger');
                _this.isLoading = false;
            }
        });
    };
    AnnouncementsComponent.prototype.updateStats = function () {
        this.statsCards[0].value = this.announcements.length;
        this.statsCards[1].value = this.announcements.filter(function (a) { return a.is_pinned; }).length;
        this.statsCards[2].value = this.announcements.filter(function (a) { return a.priority === 'urgent'; }).length;
        this.statsCards[3].value = this.announcements.filter(function (a) { return a.status === 'active'; }).length;
    };
    AnnouncementsComponent.prototype.applyFilters = function () {
        var _this = this;
        var filtered = __spreadArrays(this.announcements);
        // Search
        if (this.filters.search.trim()) {
            var term_1 = this.filters.search.toLowerCase();
            filtered = filtered.filter(function (a) {
                return a.title.toLowerCase().includes(term_1) ||
                    a.preview.toLowerCase().includes(term_1) ||
                    a.full_content.toLowerCase().includes(term_1);
            });
        }
        // Priority dropdown
        if (this.filters.priority !== 'all') {
            filtered = filtered.filter(function (a) { return a.priority === _this.filters.priority; });
        }
        // Status dropdown
        if (this.filters.status !== 'all') {
            filtered = filtered.filter(function (a) { return a.status === _this.filters.status; });
        }
        // Pinned only checkbox
        if (this.filters.pinnedOnly) {
            filtered = filtered.filter(function (a) { return a.is_pinned; });
        }
        // Sort: pinned first, then by date desc
        filtered.sort(function (a, b) {
            if (a.is_pinned !== b.is_pinned)
                return a.is_pinned ? -1 : 1;
            return new Date(b.date).getTime() - new Date(a.date).getTime();
        });
        this.filteredAnnouncements = filtered;
        this.totalPages = Math.ceil(filtered.length / this.pageSize);
        this.currentPage = 1;
    };
    Object.defineProperty(AnnouncementsComponent.prototype, "paginatedAnnouncements", {
        get: function () {
            var start = (this.currentPage - 1) * this.pageSize;
            return this.filteredAnnouncements.slice(start, start + this.pageSize);
        },
        enumerable: false,
        configurable: true
    });
    AnnouncementsComponent.prototype.changePage = function (page) { this.currentPage = page; };
    AnnouncementsComponent.prototype.resetFilters = function () {
        this.filters = { search: '', priority: 'all', status: 'all', pinnedOnly: false };
        this.applyFilters();
    };
    AnnouncementsComponent.prototype.getEmptyForm = function () {
        return {
            title: '',
            preview: '',
            full_content: '',
            priority: 'normal',
            date: new Date().toISOString().slice(0, 10),
            author: 'Admin',
            tags: [],
            is_pinned: false,
            status: 'active'
        };
    };
    AnnouncementsComponent.prototype.openCreateModal = function () {
        this.form = this.getEmptyForm();
        this.tagsString = '';
        this.isEditMode = false;
        this.showModal = true;
    };
    AnnouncementsComponent.prototype.openEditModal = function (ann) {
        this.form = __assign({}, ann);
        this.tagsString = ann.tags.join(', ');
        this.isEditMode = true;
        this.showModal = true;
    };
    AnnouncementsComponent.prototype.closeModal = function () { this.showModal = false; };
    AnnouncementsComponent.prototype.closeModalOnBackdrop = function (event) {
        if (event.target.classList.contains('modal'))
            this.closeModal();
    };
    AnnouncementsComponent.prototype.saveAnnouncement = function () {
        var _this = this;
        if (!this.form.title || !this.form.preview || !this.form.full_content) {
            this.toast.show('Please fill all required fields', 'danger');
            return;
        }
        var payload = __assign(__assign({}, this.form), { tags: this.tagsString.split(',').map(function (t) { return t.trim(); }).filter(function (t) { return t; }) });
        if (this.isEditMode && this.form.id) {
            this.announcementService.update(this.form.id, payload).subscribe({
                next: function () {
                    _this.toast.show('Announcement updated', 'success');
                    _this.closeModal();
                    _this.load();
                },
                error: function () { return _this.toast.show('Failed to update announcement', 'danger'); }
            });
        }
        else {
            this.announcementService.create(payload).subscribe({
                next: function () {
                    _this.toast.show('Announcement published', 'success');
                    _this.closeModal();
                    _this.load();
                },
                error: function () { return _this.toast.show('Failed to publish announcement', 'danger'); }
            });
        }
    };
    AnnouncementsComponent.prototype.togglePin = function (ann) {
        var _this = this;
        this.announcementService.togglePin(ann.id).subscribe({
            next: function (res) {
                var idx = _this.announcements.findIndex(function (a) { return a.id === ann.id; });
                if (idx !== -1)
                    _this.announcements[idx] = res.data;
                _this.updateStats();
                _this.applyFilters();
            },
            error: function () { return _this.toast.show('Failed to update pin', 'danger'); }
        });
    };
    AnnouncementsComponent.prototype.toggleStatus = function (ann) {
        var _this = this;
        this.announcementService.toggleStatus(ann.id).subscribe({
            next: function (res) {
                var idx = _this.announcements.findIndex(function (a) { return a.id === ann.id; });
                if (idx !== -1)
                    _this.announcements[idx] = res.data;
                _this.updateStats();
                _this.applyFilters();
            },
            error: function () { return _this.toast.show('Failed to update status', 'danger'); }
        });
    };
    AnnouncementsComponent.prototype.deleteAnnouncement = function (id) {
        this.pendingDeleteId = id;
        this.showConfirm = true;
    };
    AnnouncementsComponent.prototype.confirmDelete = function () {
        var _this = this;
        if (!this.pendingDeleteId)
            return;
        this.announcementService["delete"](this.pendingDeleteId).subscribe({
            next: function () {
                _this.toast.show('Announcement deleted', 'danger');
                _this.pendingDeleteId = null;
                _this.showConfirm = false;
                _this.load();
            },
            error: function () { return _this.toast.show('Failed to delete announcement', 'danger'); }
        });
    };
    AnnouncementsComponent.prototype.cancelDelete = function () {
        this.pendingDeleteId = null;
        this.showConfirm = false;
    };
    AnnouncementsComponent.prototype.cancelDeleteOnBackdrop = function (event) {
        if (event.target.classList.contains('modal'))
            this.cancelDelete();
    };
    AnnouncementsComponent.prototype.openDetailsModal = function (ann) {
        this.selectedAnnouncement = ann;
        this.showDetailsModal = true;
    };
    AnnouncementsComponent.prototype.closeDetailsModal = function () {
        this.showDetailsModal = false;
        this.selectedAnnouncement = null;
    };
    AnnouncementsComponent.prototype.closeDetailsModalOnBackdrop = function (event) {
        if (event.target.classList.contains('modal'))
            this.closeDetailsModal();
    };
    AnnouncementsComponent = __decorate([
        core_1.Component({
            selector: 'app-announcements',
            standalone: true,
            imports: [common_1.CommonModule, forms_1.FormsModule],
            templateUrl: './announcements.html',
            styleUrls: ['./announcements.css']
        })
    ], AnnouncementsComponent);
    return AnnouncementsComponent;
}());
exports.AnnouncementsComponent = AnnouncementsComponent;
