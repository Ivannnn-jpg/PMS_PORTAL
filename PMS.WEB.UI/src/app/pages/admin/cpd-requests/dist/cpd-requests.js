"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.CpdRequestsComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var forms_1 = require("@angular/forms");
var rxjs_1 = require("rxjs");
var CpdRequestsComponent = /** @class */ (function () {
    function CpdRequestsComponent(cpdSvc, toast) {
        this.cpdSvc = cpdSvc;
        this.toast = toast;
        this.requests = [];
        this.isLoading = false;
        this.processingId = null;
        this.filters = {
            status: 'all',
            search: '',
            page: 1,
            limit: 10
        };
        this.totalCount = 0;
        this.totalPages = 1;
        this.searchSubject = new rxjs_1.Subject();
        this.destroy$ = new rxjs_1.Subject();
        this.statsCards = [
            { label: 'Total', value: 0, icon: 'bi-files', color: '#14362D' },
            { label: 'Pending', value: 0, icon: 'bi-hourglass-split', color: '#F59E0B' },
            { label: 'Approved', value: 0, icon: 'bi-check-circle', color: '#10B981' },
            { label: 'Rejected', value: 0, icon: 'bi-x-circle', color: '#DC2626' }
        ];
        this.selectedIds = new Set();
        this.showDetailsModal = false;
        this.selectedRequest = null;
        this.showRejectModal = false;
        this.rejectNotes = '';
        this.pendingRejectId = null;
    }
    CpdRequestsComponent.prototype.ngOnInit = function () {
        this.loadRequests();
        this.setupSearchDebounce();
    };
    CpdRequestsComponent.prototype.ngOnDestroy = function () {
        this.destroy$.next();
        this.destroy$.complete();
    };
    CpdRequestsComponent.prototype.setupSearchDebounce = function () {
        var _this = this;
        this.searchSubject
            .pipe(rxjs_1.debounceTime(400), rxjs_1.takeUntil(this.destroy$))
            .subscribe(function () {
            _this.filters.page = 1;
            _this.loadRequests();
        });
    };
    CpdRequestsComponent.prototype.onSearchChange = function () {
        this.searchSubject.next(this.filters.search);
    };
    CpdRequestsComponent.prototype.onFilterChange = function () {
        this.filters.page = 1;
        this.loadRequests();
    };
    CpdRequestsComponent.prototype.resetFilters = function () {
        this.filters = { status: 'all', search: '', page: 1, limit: 10 };
        this.loadRequests();
    };
    CpdRequestsComponent.prototype.changePage = function (page) {
        if (page < 1 || page > this.totalPages)
            return;
        this.filters.page = page;
        this.loadRequests();
    };
    CpdRequestsComponent.prototype.loadRequests = function () {
        var _this = this;
        this.isLoading = true;
        this.cpdSvc.getAll(this.filters).subscribe({
            next: function (res) {
                _this.requests = res.data || [];
                _this.totalCount = res.total || 0;
                _this.totalPages = Math.ceil(_this.totalCount / _this.filters.limit);
                _this.updateStats(res);
                _this.isLoading = false;
            },
            error: function (err) {
                console.error('Failed to load CPD requests:', err);
                _this.toast.show('Failed to load CPD requests', 'danger');
                _this.isLoading = false;
            }
        });
    };
    CpdRequestsComponent.prototype.updateStats = function (res) {
        var _a, _b, _c;
        // Use totals from API response if available, otherwise compute from current page
        this.statsCards[0].value = res.total || this.totalCount;
        this.statsCards[1].value = (_a = res.pendingCount) !== null && _a !== void 0 ? _a : this.requests.filter(function (r) { return r.status === 'pending'; }).length;
        this.statsCards[2].value = (_b = res.approvedCount) !== null && _b !== void 0 ? _b : this.requests.filter(function (r) { return r.status === 'approved'; }).length;
        this.statsCards[3].value = (_c = res.rejectedCount) !== null && _c !== void 0 ? _c : this.requests.filter(function (r) { return r.status === 'rejected'; }).length;
    };
    CpdRequestsComponent.prototype.approve = function (id) {
        var _this = this;
        this.processingId = id;
        this.cpdSvc.approve(id).subscribe({
            next: function () {
                var _a;
                _this.toast.show('CPD request approved', 'success');
                _this.processingId = null;
                _this.loadRequests();
                if (((_a = _this.selectedRequest) === null || _a === void 0 ? void 0 : _a.id) === id)
                    _this.closeDetailsModal();
            },
            error: function (err) {
                var _a;
                console.error('Approve error:', err);
                _this.toast.show(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Failed to approve', 'danger');
                _this.processingId = null;
            }
        });
    };
    CpdRequestsComponent.prototype.openRejectModal = function (id) {
        this.pendingRejectId = id;
        this.rejectNotes = '';
        this.showRejectModal = true;
    };
    CpdRequestsComponent.prototype.confirmReject = function () {
        var _this = this;
        if (!this.pendingRejectId || !this.rejectNotes.trim()) {
            this.toast.show('Please provide rejection notes', 'warning');
            return;
        }
        this.processingId = this.pendingRejectId;
        this.cpdSvc.reject(this.pendingRejectId, this.rejectNotes.trim()).subscribe({
            next: function () {
                var _a;
                _this.toast.show('CPD request rejected', 'info');
                _this.processingId = null;
                _this.showRejectModal = false;
                _this.pendingRejectId = null;
                _this.loadRequests();
                if (((_a = _this.selectedRequest) === null || _a === void 0 ? void 0 : _a.id) === _this.pendingRejectId)
                    _this.closeDetailsModal();
            },
            error: function (err) {
                var _a;
                console.error('Reject error:', err);
                _this.toast.show(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Failed to reject', 'danger');
                _this.processingId = null;
            }
        });
    };
    CpdRequestsComponent.prototype.cancelReject = function () {
        this.showRejectModal = false;
        this.pendingRejectId = null;
    };
    CpdRequestsComponent.prototype.bulkApprove = function () {
        var _this = this;
        var ids = Array.from(this.selectedIds);
        if (ids.length === 0)
            return;
        this.isLoading = true; // optional: show loading indicator for bulk action
        var approvals = ids.map(function (id) { return _this.cpdSvc.approve(id); });
        rxjs_1.forkJoin(approvals).subscribe({
            next: function () {
                _this.toast.show("Successfully approved " + ids.length + " request(s)", 'success');
                _this.selectedIds.clear();
                _this.loadRequests();
            },
            error: function (err) {
                console.error('Bulk approve error:', err);
                _this.toast.show('Some requests failed to approve', 'warning');
                _this.loadRequests();
            }
        });
    };
    CpdRequestsComponent.prototype.toggleSelectAll = function () {
        var _this = this;
        var allIds = this.requests.map(function (r) { return r.id; });
        if (this.selectedIds.size === this.requests.length) {
            this.selectedIds.clear();
        }
        else {
            allIds.forEach(function (id) { return _this.selectedIds.add(id); });
        }
    };
    CpdRequestsComponent.prototype.toggleSelect = function (id) {
        if (this.selectedIds.has(id)) {
            this.selectedIds["delete"](id);
        }
        else {
            this.selectedIds.add(id);
        }
    };
    CpdRequestsComponent.prototype.isAllSelected = function () {
        return this.requests.length > 0 && this.selectedIds.size === this.requests.length;
    };
    CpdRequestsComponent.prototype.openDetailsModal = function (req) {
        this.selectedRequest = req;
        this.showDetailsModal = true;
    };
    CpdRequestsComponent.prototype.closeDetailsModal = function () {
        this.showDetailsModal = false;
        this.selectedRequest = null;
    };
    CpdRequestsComponent.prototype.closeDetailsModalOnBackdrop = function (event) {
        if (event.target === event.currentTarget)
            this.closeDetailsModal();
    };
    CpdRequestsComponent = __decorate([
        core_1.Component({
            selector: 'app-cpd-requests',
            standalone: true,
            imports: [common_1.CommonModule, forms_1.FormsModule],
            templateUrl: './cpd-requests.html',
            styleUrls: ['./cpd-requests.css']
        })
    ], CpdRequestsComponent);
    return CpdRequestsComponent;
}());
exports.CpdRequestsComponent = CpdRequestsComponent;
