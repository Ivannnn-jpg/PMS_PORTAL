"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.CpdTrackingComponent = void 0;
// src/app/pages/cpd-tracking/cpd-tracking.component.ts
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var forms_1 = require("@angular/forms");
var rxjs_1 = require("rxjs");
var CpdTrackingComponent = /** @class */ (function () {
    function CpdTrackingComponent(cpdService) {
        this.cpdService = cpdService;
        this.isLoading = true;
        this.cpdRecord = null;
        this.historyItems = [];
        this.required = 45;
        this.categories = [];
        this.searchTerm = '';
        this.showRequestModal = false;
        this.isSubmitting = false;
        this.submitError = '';
        this.submitSuccess = '';
        this.requestForm = {
            title: '',
            provider: '',
            category: '',
            activity_date: '',
            units: 1,
            supporting_doc: ''
        };
    }
    Object.defineProperty(CpdTrackingComponent.prototype, "totalEarned", {
        get: function () {
            return this.historyItems
                .filter(function (item) { return item.source === 'participation' ||
                (item.source === 'submission' && item.request_status === 'approved'); })
                .reduce(function (sum, item) { return sum + item.units; }, 0);
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(CpdTrackingComponent.prototype, "remaining", {
        get: function () {
            return Math.max(0, this.required - this.totalEarned);
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(CpdTrackingComponent.prototype, "compliance", {
        get: function () {
            if (this.required === 0)
                return 100;
            return Math.round((this.totalEarned / this.required) * 100);
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(CpdTrackingComponent.prototype, "percentComplete", {
        get: function () {
            return Math.min(100, (this.totalEarned / this.required) * 100);
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(CpdTrackingComponent.prototype, "filteredHistoryItems", {
        get: function () {
            if (!this.searchTerm.trim())
                return this.historyItems;
            var term = this.searchTerm.toLowerCase();
            return this.historyItems.filter(function (item) {
                return item.title.toLowerCase().includes(term) ||
                    (item.provider && item.provider.toLowerCase().includes(term)) ||
                    (item.category && item.category.toLowerCase().includes(term));
            });
        },
        enumerable: false,
        configurable: true
    });
    CpdTrackingComponent.prototype.ngOnInit = function () {
        var _this = this;
        rxjs_1.forkJoin({
            record: this.cpdService.getMyRecord(),
            history: this.cpdService.getCpdHistory(),
            requirements: this.cpdService.getRequirements()
        }).subscribe({
            next: function (_a) {
                var record = _a.record, history = _a.history, requirements = _a.requirements;
                _this.cpdRecord = record.data;
                _this.historyItems = history.data; // ✅ CpdHistoryItem[]
                var currentYear = new Date().getFullYear();
                var req = requirements.data.find(function (r) { return r.year === currentYear; });
                if (req)
                    _this.required = req.required_units;
                _this.buildCategories();
                _this.isLoading = false;
            },
            error: function (err) {
                console.error(err);
                _this.isLoading = false;
            }
        });
    };
    CpdTrackingComponent.prototype.buildCategories = function () {
        var colorMap = {
            'Live Activities / Seminars': '#3B82F6',
            'Conventions / Assemblies': '#F59E0B',
            'Webinars / E-Learning': '#10B981',
            'Medical Missions / Service': '#14B8A6',
            'External Credit': '#8B5CF6'
        };
        var buckets = {};
        var earnedItems = this.historyItems.filter(function (item) { return item.source === 'participation' ||
            (item.source === 'submission' && item.request_status === 'approved'); });
        for (var _i = 0, earnedItems_1 = earnedItems; _i < earnedItems_1.length; _i++) {
            var item = earnedItems_1[_i];
            var cat = 'Live Activities / Seminars';
            if (item.source === 'participation') {
                cat = item.location && item.location.includes('Webinar') ? 'Webinars / E-Learning' : 'Live Activities / Seminars';
            }
            else if (item.source === 'submission') {
                cat = item.category || 'External Credit';
            }
            buckets[cat] = (buckets[cat] || 0) + item.units;
        }
        this.categories = Object.entries(colorMap)
            .filter(function (_a) {
            var name = _a[0];
            return buckets[name] !== undefined;
        })
            .map(function (_a) {
            var name = _a[0], colorCode = _a[1];
            return ({
                name: name,
                units: buckets[name] || 0,
                colorCode: colorCode
            });
        });
    };
    CpdTrackingComponent.prototype.requestCredit = function () {
        this.submitError = '';
        this.submitSuccess = '';
        this.requestForm = {
            title: '',
            provider: '',
            category: '',
            activity_date: '',
            units: 1,
            supporting_doc: ''
        };
        this.showRequestModal = true;
    };
    CpdTrackingComponent.prototype.closeRequestModal = function () {
        this.showRequestModal = false;
    };
    CpdTrackingComponent.prototype.submitRequest = function () {
        var _this = this;
        if (!this.requestForm.title.trim()) {
            this.submitError = 'Activity title is required.';
            return;
        }
        if (this.requestForm.units <= 0 || this.requestForm.units > 50) {
            this.submitError = 'Units must be between 1 and 50.';
            return;
        }
        this.isSubmitting = true;
        this.submitError = '';
        this.cpdService.submitRequest(this.requestForm).subscribe({
            next: function () {
                _this.isSubmitting = false;
                _this.submitSuccess = 'Your CPD credit request has been submitted for review.';
                setTimeout(function () {
                    _this.refreshHistory();
                    _this.closeRequestModal();
                }, 2000);
            },
            error: function (err) {
                var _a;
                _this.isSubmitting = false;
                _this.submitError = ((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Failed to submit request. Please try again.';
            }
        });
    };
    CpdTrackingComponent.prototype.refreshHistory = function () {
        var _this = this;
        this.cpdService.getCpdHistory().subscribe({
            next: function (res) {
                _this.historyItems = res.data;
                _this.buildCategories();
            },
            error: function (err) { return console.error(err); }
        });
    };
    CpdTrackingComponent = __decorate([
        core_1.Component({
            selector: 'app-cpd-tracking',
            standalone: true,
            imports: [common_1.CommonModule, forms_1.FormsModule],
            templateUrl: './cpd-tracking.component.html',
            styleUrls: ['./cpd-tracking.component.scss']
        })
    ], CpdTrackingComponent);
    return CpdTrackingComponent;
}());
exports.CpdTrackingComponent = CpdTrackingComponent;
