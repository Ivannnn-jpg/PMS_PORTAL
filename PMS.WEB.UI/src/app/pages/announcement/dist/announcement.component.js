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
exports.__esModule = true;
exports.AnnouncementsComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var AnnouncementsComponent = /** @class */ (function () {
    function AnnouncementsComponent(announcementService) {
        this.announcementService = announcementService;
        this.isLoading = false;
        this.activeTab = 'all';
        this.selectedAnnouncement = null;
        this.allAnnouncements = [];
        this.stats = { active: 0, urgent: 0, pinned: 0, unread: 0 };
        this.filterTabs = [
            { key: 'all', label: 'All', count: 0 },
            { key: 'urgent', label: 'Urgent', count: 0 },
            { key: 'events', label: 'Events', count: 0 },
            { key: 'dues', label: 'Dues & Payments', count: 0 },
            { key: 'general', label: 'General', count: 0 },
        ];
    }
    AnnouncementsComponent.prototype.ngOnInit = function () {
        this.load();
    };
    AnnouncementsComponent.prototype.load = function () {
        var _this = this;
        this.isLoading = true;
        this.announcementService.getActive().subscribe({
            next: function (res) {
                _this.allAnnouncements = res.data.map(function (a) { return (__assign(__assign({}, a), { isRead: false })); });
                _this.updateStatsAndCounts();
                _this.isLoading = false;
            },
            error: function () { _this.isLoading = false; }
        });
    };
    AnnouncementsComponent.prototype.updateStatsAndCounts = function () {
        var all = this.allAnnouncements;
        this.stats = {
            active: all.length,
            urgent: all.filter(function (a) { return a.priority === 'urgent' || a.priority === 'high'; }).length,
            pinned: all.filter(function (a) { return a.is_pinned; }).length,
            unread: all.filter(function (a) { return !a.isRead; }).length
        };
        this.filterTabs = [
            { key: 'all', label: 'All', count: all.length },
            { key: 'urgent', label: 'Urgent', count: all.filter(function (a) { return a.priority === 'urgent' || a.priority === 'high'; }).length },
            { key: 'events', label: 'Events', count: all.filter(function (a) { return a.tags.some(function (t) { return ['Events', 'CPD', 'Seminar'].includes(t); }); }).length },
            { key: 'dues', label: 'Dues & Payments', count: all.filter(function (a) { return a.tags.some(function (t) { return ['Dues', 'Finance'].includes(t); }); }).length },
            { key: 'general', label: 'General', count: all.filter(function (a) { return a.priority === 'info' || a.priority === 'normal'; }).length },
        ];
    };
    Object.defineProperty(AnnouncementsComponent.prototype, "filteredAnnouncements", {
        get: function () {
            switch (this.activeTab) {
                case 'urgent': return this.allAnnouncements.filter(function (a) { return a.priority === 'urgent' || a.priority === 'high'; });
                case 'events': return this.allAnnouncements.filter(function (a) { return a.tags.some(function (t) { return ['Events', 'CPD', 'Seminar'].includes(t); }); });
                case 'dues': return this.allAnnouncements.filter(function (a) { return a.tags.some(function (t) { return ['Dues', 'Finance'].includes(t); }); });
                case 'general': return this.allAnnouncements.filter(function (a) { return a.priority === 'info' || a.priority === 'normal'; });
                default: return this.allAnnouncements;
            }
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AnnouncementsComponent.prototype, "pinnedAnnouncements", {
        get: function () {
            return this.filteredAnnouncements.filter(function (a) { return a.is_pinned; });
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AnnouncementsComponent.prototype, "regularAnnouncements", {
        get: function () {
            return this.filteredAnnouncements.filter(function (a) { return !a.is_pinned; });
        },
        enumerable: false,
        configurable: true
    });
    AnnouncementsComponent.prototype.setTab = function (key) { this.activeTab = key; };
    AnnouncementsComponent.prototype.viewAnnouncement = function (ann) {
        if (!ann.isRead) {
            ann.isRead = true;
            this.updateStatsAndCounts();
        }
        this.selectedAnnouncement = ann;
    };
    AnnouncementsComponent.prototype.closeModal = function () { this.selectedAnnouncement = null; };
    AnnouncementsComponent.prototype.priorityIcon = function (priority) {
        var icons = { urgent: '⚠️', high: '📣', normal: '📋', info: 'ℹ️' };
        return icons[priority] || '📋';
    };
    AnnouncementsComponent = __decorate([
        core_1.Component({
            selector: 'app-announcements',
            standalone: true,
            imports: [common_1.CommonModule],
            templateUrl: './announcement.component.html',
            styleUrls: ['./announcement.component.scss']
        })
    ], AnnouncementsComponent);
    return AnnouncementsComponent;
}());
exports.AnnouncementsComponent = AnnouncementsComponent;
