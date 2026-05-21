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
var forms_1 = require("@angular/forms");
var rxjs_1 = require("rxjs");
var chart_js_1 = require("chart.js");
chart_js_1.Chart.register.apply(chart_js_1.Chart, chart_js_1.registerables);
var DashboardComponent = /** @class */ (function () {
    function DashboardComponent(dashboardSvc, toast) {
        this.dashboardSvc = dashboardSvc;
        this.toast = toast;
        this.activeTab = 'overview';
        this.isLoading = true;
        this.statsLoaded = false;
        this.chartsLoaded = false;
        this.stats = { totalMembers: 0, activeMembers: 0, pendingCpd: 0, activeEvents: 0, totalIncome: 0 };
        this.statsCards = [
            { label: 'Total Members', value: 0, icon: 'bi bi-people-fill', iconBg: '#14362D', trend: 0 },
            { label: 'Pending CPD', value: 0, icon: 'bi bi-clock-history', iconBg: '#F59E0B', trend: 0 },
            { label: 'Active Events', value: 0, icon: 'bi bi-calendar-event', iconBg: '#10B981', trend: 0 },
            { label: 'Total Income', value: 0, icon: 'bi bi-currency-dollar', iconBg: '#1B7C5E', trend: 0 },
        ];
        this.recentMembers = [];
        this.recentActivities = [];
        this.reportType = 'members';
        this.reportMonth = new Date().toISOString().slice(0, 7);
        this.growthData = [];
        this.revenueData = [];
    }
    DashboardComponent.prototype.ngOnInit = function () { this.loadDashboardData(); };
    DashboardComponent.prototype.ngAfterViewInit = function () {
        var _this = this;
        setTimeout(function () { if (_this.chartsLoaded)
            _this.renderCharts(); }, 200);
    };
    DashboardComponent.prototype.ngOnDestroy = function () {
        var _a, _b, _c;
        (_a = this.memberChart) === null || _a === void 0 ? void 0 : _a.destroy();
        (_b = this.revenueChart) === null || _b === void 0 ? void 0 : _b.destroy();
        (_c = this.acquisitionChart) === null || _c === void 0 ? void 0 : _c.destroy();
    };
    DashboardComponent.prototype.loadDashboardData = function () {
        var _this = this;
        this.isLoading = true;
        rxjs_1.forkJoin({
            stats: this.dashboardSvc.getStats(),
            growth: this.dashboardSvc.getMembershipGrowth(),
            revenue: this.dashboardSvc.getRevenueByMonth(),
            members: this.dashboardSvc.getRecentMembers(),
            activity: this.dashboardSvc.getRecentActivity()
        }).subscribe({
            next: function (res) {
                _this.stats = res.stats.data;
                _this.statsCards[0].value = _this.stats.totalMembers;
                _this.statsCards[1].value = _this.stats.pendingCpd;
                _this.statsCards[2].value = _this.stats.activeEvents;
                _this.statsCards[3].value = _this.stats.totalIncome;
                _this.growthData = res.growth.data;
                _this.revenueData = res.revenue.data;
                _this.recentMembers = res.members.data;
                _this.recentActivities = res.activity.data;
                _this.isLoading = false;
                _this.statsLoaded = true;
                _this.chartsLoaded = true;
                setTimeout(function () { return _this.renderCharts(); }, 50);
            },
            error: function () {
                _this.toast.show('Failed to load dashboard data', 'danger');
                _this.isLoading = false;
            }
        });
    };
    DashboardComponent.prototype.setActiveTab = function (tab) {
        var _this = this;
        this.activeTab = tab;
        if (tab === 'analytics')
            setTimeout(function () { return _this.renderCharts(); }, 50);
    };
    DashboardComponent.prototype.renderCharts = function () {
        this.initMemberChart();
        this.initAnalyticsCharts();
    };
    DashboardComponent.prototype.initMemberChart = function () {
        var _a;
        var canvas = document.getElementById('memberChart');
        if (!canvas)
            return;
        (_a = this.memberChart) === null || _a === void 0 ? void 0 : _a.destroy();
        this.memberChart = new chart_js_1.Chart(canvas, {
            type: 'line',
            data: {
                labels: this.growthData.map(function (d) { return d.month; }),
                datasets: [{ label: 'New Members', data: this.growthData.map(function (d) { return d.count; }), borderColor: '#14362D', backgroundColor: 'rgba(20,54,45,.1)', fill: true, tension: 0.3,
                        pointBackgroundColor: '#14362D', pointBorderColor: '#fff', pointRadius: 4, pointHoverRadius: 6 }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { position: 'top' }, tooltip: { backgroundColor: '#14362D' } },
                scales: { y: { beginAtZero: true, grid: { color: '#E5E7EB' } }, x: { grid: { display: false } } }
            }
        });
    };
    DashboardComponent.prototype.initAnalyticsCharts = function () {
        var _a;
        var revenueCanvas = document.getElementById('revenueChart');
        if (revenueCanvas) {
            (_a = this.revenueChart) === null || _a === void 0 ? void 0 : _a.destroy();
            this.revenueChart = new chart_js_1.Chart(revenueCanvas, {
                type: 'bar',
                data: {
                    labels: this.revenueData.map(function (d) { return d.month; }),
                    datasets: [{ label: 'Revenue (₱)', data: this.revenueData.map(function (d) { return d.revenue; }), backgroundColor: '#14362D', borderRadius: 8 }]
                },
                options: {
                    responsive: true, maintainAspectRatio: false,
                    plugins: { legend: { position: 'top' } },
                    scales: { y: { beginAtZero: true, ticks: { callback: function (v) { return '₱' + Number(v).toLocaleString(); } } } }
                }
            });
        }
    };
    DashboardComponent.prototype.formatCurrency = function (val) {
        return new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP', maximumFractionDigits: 0 }).format(val);
    };
    DashboardComponent.prototype.generateReport = function () {
        this.toast.show("Generating " + this.reportType + " report for " + this.reportMonth + "\u2026", 'info');
    };
    DashboardComponent = __decorate([
        core_1.Component({
            selector: 'app-dashboard',
            standalone: true,
            imports: [common_1.CommonModule, forms_1.FormsModule],
            templateUrl: './dashboard.html',
            styleUrls: ['./dashboard.css']
        })
    ], DashboardComponent);
    return DashboardComponent;
}());
exports.DashboardComponent = DashboardComponent;
