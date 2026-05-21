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
exports.AccountingComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var forms_1 = require("@angular/forms");
var rxjs_1 = require("rxjs");
var chart_js_1 = require("chart.js");
chart_js_1.Chart.register.apply(chart_js_1.Chart, chart_js_1.registerables);
var AccountingComponent = /** @class */ (function () {
    function AccountingComponent(accountingService, toast) {
        this.accountingService = accountingService;
        this.toast = toast;
        this.isLoading = true;
        this.isSaving = false;
        this.currentYear = new Date().getFullYear();
        this.transactions = [];
        this.summary = { income: 0, expenses: 0, balance: 0, dues_collected: 0, total_members: 0, paid_members: 0 };
        this.monthlyData = [];
        // Extended filters with date range
        this.filters = { type: '', category: '', search: '', startDate: '', endDate: '' };
        this.currentPage = 1;
        this.pageSize = 8;
        this.chartPeriod = 'monthly';
        this.modalVisible = false;
        this.isEdit = false;
        this.editId = null;
        this.form = {
            transaction_date: '',
            description: '',
            category: '',
            type: 'income',
            amount: 0
        };
        this.presetCategories = ['Membership Dues', 'Events', 'Medical Mission', 'Administrative', 'Sponsorship', 'Grants', 'Donations', 'Supplies', 'Maintenance', 'Salaries'];
    }
    Object.defineProperty(AccountingComponent.prototype, "stats", {
        // Computed stats for the dashboard
        get: function () {
            var totalIncome = this.summary.income;
            var totalExpenses = this.summary.expenses;
            // Average monthly income: last 3 filled months
            var months = this.monthlyData.filter(function (d) { return d.income > 0 || d.expenses > 0; });
            var last3 = months.slice(-3);
            var avgMonthlyIncome = last3.length
                ? last3.reduce(function (sum, d) { var _a; return sum + ((_a = d.income) !== null && _a !== void 0 ? _a : 0); }, 0) / last3.length
                : (totalIncome / 12);
            // Real trend: compare current month vs previous month
            var incomeTrend = 0;
            var expenseTrend = 0;
            if (months.length >= 2) {
                var cur = months[months.length - 1];
                var prev = months[months.length - 2];
                incomeTrend = prev.income > 0 ? +((cur.income - prev.income) / prev.income * 100).toFixed(1) : 0;
                expenseTrend = prev.expenses > 0 ? +((cur.expenses - prev.expenses) / prev.expenses * 100).toFixed(1) : 0;
            }
            return { totalIncome: totalIncome, totalExpenses: totalExpenses, avgMonthlyIncome: avgMonthlyIncome, incomeTrend: incomeTrend, expenseTrend: expenseTrend };
        },
        enumerable: false,
        configurable: true
    });
    // CSV Export
    AccountingComponent.prototype.exportCsv = function (subset) {
        if (subset === void 0) { subset = 'filtered'; }
        var rows = subset === 'all' ? this.transactions : this.filteredTransactions;
        var headers = ['Date', 'Type', 'Category', 'Description', 'Amount', 'Reference'];
        var escape = function (v) { return "\"" + String(v !== null && v !== void 0 ? v : '').replace(/"/g, '""') + "\""; };
        var csvRows = __spreadArrays([
            headers.join(',')
        ], rows.map(function (t) { var _a; return [t.transaction_date, t.type, t.category, t.description, t.amount, (_a = t.reference_no) !== null && _a !== void 0 ? _a : ''].map(escape).join(','); }));
        var blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = "pms_transactions_" + this.currentYear + "_" + new Date().toISOString().slice(0, 10) + ".csv";
        a.click();
        URL.revokeObjectURL(url);
        this.toast.show("Exported " + rows.length + " transactions to CSV", 'success');
    };
    AccountingComponent.prototype.ngOnInit = function () { this.loadData(); };
    AccountingComponent.prototype.ngAfterViewInit = function () {
        var _this = this;
        setTimeout(function () { return _this.initCharts(); }, 300);
    };
    AccountingComponent.prototype.ngOnDestroy = function () {
        var _a, _b;
        (_a = this.lineChart) === null || _a === void 0 ? void 0 : _a.destroy();
        (_b = this.pieChart) === null || _b === void 0 ? void 0 : _b.destroy();
    };
    AccountingComponent.prototype.loadData = function () {
        var _this = this;
        this.isLoading = true;
        rxjs_1.forkJoin({
            summary: this.accountingService.getSummary(this.currentYear),
            transactions: this.accountingService.getAll({ year: this.currentYear, limit: 200 }),
            monthly: this.accountingService.getMonthlyBreakdown(this.currentYear)
        }).subscribe({
            next: function (_a) {
                var summary = _a.summary, transactions = _a.transactions, monthly = _a.monthly;
                _this.summary = summary.data;
                _this.transactions = transactions.data;
                _this.monthlyData = monthly.data;
                _this.isLoading = false;
                setTimeout(function () { return _this.initCharts(); }, 100);
            },
            error: function () { _this.toast.show('Failed to load accounting data', 'danger'); _this.isLoading = false; }
        });
    };
    AccountingComponent.prototype.prevYear = function () { this.currentYear--; this.loadData(); };
    AccountingComponent.prototype.nextYear = function () { this.currentYear++; this.loadData(); };
    AccountingComponent.prototype.applyFilters = function () {
        this.currentPage = 1;
    };
    AccountingComponent.prototype.setChartPeriod = function (period) {
        this.chartPeriod = period;
        this.initCharts();
    };
    AccountingComponent.prototype.resetFilters = function () {
        this.filters = { type: '', category: '', search: '', startDate: '', endDate: '' };
        this.currentPage = 1;
    };
    Object.defineProperty(AccountingComponent.prototype, "filteredTransactions", {
        get: function () {
            var _this = this;
            var f = __spreadArrays(this.transactions);
            if (this.filters.type)
                f = f.filter(function (t) { return t.type === _this.filters.type; });
            if (this.filters.category)
                f = f.filter(function (t) { return t.category === _this.filters.category; });
            if (this.filters.search) {
                var q_1 = this.filters.search.toLowerCase();
                f = f.filter(function (t) { var _a; return t.description.toLowerCase().includes(q_1) || ((_a = t.category) !== null && _a !== void 0 ? _a : '').toLowerCase().includes(q_1); });
            }
            if (this.filters.startDate) {
                var start_1 = new Date(this.filters.startDate);
                f = f.filter(function (t) { return new Date(t.transaction_date) >= start_1; });
            }
            if (this.filters.endDate) {
                var end_1 = new Date(this.filters.endDate);
                f = f.filter(function (t) { return new Date(t.transaction_date) <= end_1; });
            }
            return f.sort(function (a, b) { return new Date(b.transaction_date).getTime() - new Date(a.transaction_date).getTime(); });
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AccountingComponent.prototype, "totalPages", {
        get: function () { return Math.max(1, Math.ceil(this.filteredTransactions.length / this.pageSize)); },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AccountingComponent.prototype, "paginatedTransactions", {
        get: function () {
            var start = (this.currentPage - 1) * this.pageSize;
            return this.filteredTransactions.slice(start, start + this.pageSize);
        },
        enumerable: false,
        configurable: true
    });
    AccountingComponent.prototype.changePage = function (p) { this.currentPage = p; };
    AccountingComponent.prototype.openModal = function (transaction) {
        var _a;
        if (transaction) {
            this.isEdit = true;
            this.editId = (_a = transaction.id) !== null && _a !== void 0 ? _a : null;
            this.form = {
                transaction_date: transaction.transaction_date,
                description: transaction.description,
                category: transaction.category,
                type: transaction.type,
                amount: transaction.amount,
                reference_no: transaction.reference_no
            };
        }
        else {
            this.isEdit = false;
            this.editId = null;
            this.form = {
                transaction_date: new Date().toISOString().slice(0, 10),
                description: '',
                category: 'Membership Dues',
                type: 'income',
                amount: 0,
                reference_no: ''
            };
        }
        this.modalVisible = true;
    };
    AccountingComponent.prototype.closeModal = function () { this.modalVisible = false; };
    AccountingComponent.prototype.closeModalOnBackdrop = function (event) {
        if (event.target.classList.contains('modal')) {
            this.closeModal();
        }
    };
    AccountingComponent.prototype.saveTransaction = function () {
        var _this = this;
        if (!this.form.transaction_date || !this.form.description || !this.form.amount || this.form.amount <= 0) {
            this.toast.show('Please fill required fields correctly', 'danger');
            return;
        }
        this.isSaving = true;
        if (this.isEdit && this.editId) {
            this.accountingService.update(this.editId, this.form).subscribe({
                next: function () {
                    _this.isSaving = false;
                    _this.closeModal();
                    _this.loadData();
                    _this.toast.show('Transaction updated', 'success');
                },
                error: function (err) { var _a; _this.isSaving = false; _this.toast.show(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Failed to update', 'danger'); }
            });
        }
        else {
            this.accountingService.create(this.form).subscribe({
                next: function () {
                    _this.isSaving = false;
                    _this.closeModal();
                    _this.loadData();
                    _this.toast.show('Transaction added', 'success');
                },
                error: function (err) { var _a; _this.isSaving = false; _this.toast.show(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Failed to create', 'danger'); }
            });
        }
    };
    AccountingComponent.prototype.deleteTransaction = function (id) {
        var _this = this;
        if (!confirm('Delete this transaction?'))
            return;
        this.accountingService["delete"](id).subscribe({
            next: function () { _this.loadData(); _this.toast.show('Transaction deleted', 'success'); },
            error: function () { return _this.toast.show('Failed to delete', 'danger'); }
        });
    };
    AccountingComponent.prototype.exportToCSV = function () {
        var data = this.filteredTransactions.map(function (t) { return ({
            Date: t.transaction_date,
            Description: t.description,
            Category: t.category || '',
            Type: t.type,
            Amount: t.amount,
            Reference: t.reference_no || ''
        }); });
        if (data.length === 0) {
            this.toast.show('No data to export', 'warning');
            return;
        }
        var headers = Object.keys(data[0]);
        var csv = __spreadArrays([headers.join(',')], data.map(function (r) { return headers.map(function (h) { return "\"" + r[h] + "\""; }).join(','); })).join('\n');
        var a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
        a.download = "accounting_" + this.currentYear + ".csv";
        a.click();
    };
    AccountingComponent.prototype.initCharts = function () {
        var _a, _b;
        (_a = this.lineChart) === null || _a === void 0 ? void 0 : _a.destroy();
        (_b = this.pieChart) === null || _b === void 0 ? void 0 : _b.destroy();
        // Line chart: income vs expenses over months
        var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        var labels = this.monthlyData.map(function (d) { var _a, _b; return (_b = months[((_a = d.month) !== null && _a !== void 0 ? _a : 1) - 1]) !== null && _b !== void 0 ? _b : d.month; });
        var incomeData = this.monthlyData.map(function (d) { var _a; return (_a = d.income) !== null && _a !== void 0 ? _a : 0; });
        var expenseData = this.monthlyData.map(function (d) { var _a; return (_a = d.expenses) !== null && _a !== void 0 ? _a : 0; });
        var ctxLine = document.getElementById('financeLineChart');
        if (ctxLine) {
            this.lineChart = new chart_js_1.Chart(ctxLine, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: [
                        { label: 'Income', data: incomeData, borderColor: '#10B981', backgroundColor: 'rgba(16,185,129,0.1)', fill: true, tension: 0.3 },
                        { label: 'Expenses', data: expenseData, borderColor: '#DC2626', backgroundColor: 'rgba(220,38,38,0.1)', fill: true, tension: 0.3 }
                    ]
                },
                options: { responsive: true, maintainAspectRatio: false }
            });
        }
        // Pie chart: expense breakdown by category
        var catTotals = {};
        this.transactions.filter(function (t) { return t.type === 'expense'; }).forEach(function (t) {
            var _a;
            var cat = t.category || 'Other';
            catTotals[cat] = ((_a = catTotals[cat]) !== null && _a !== void 0 ? _a : 0) + t.amount;
        });
        var catLabels = Object.keys(catTotals);
        var catData = catLabels.map(function (k) { return catTotals[k]; });
        var ctxPie = document.getElementById('expensePieChart');
        if (ctxPie && catLabels.length) {
            this.pieChart = new chart_js_1.Chart(ctxPie, {
                type: 'pie',
                data: {
                    labels: catLabels,
                    datasets: [{ data: catData, backgroundColor: ['#14362D', '#2C5F53', '#1B7C5E', '#3D8F7F', '#E8A735', '#DC2626', '#6B7280', '#3B82F6'] }]
                },
                options: { responsive: true, plugins: { legend: { position: 'right' } } }
            });
        }
    };
    AccountingComponent = __decorate([
        core_1.Component({
            selector: 'app-accounting',
            standalone: true,
            imports: [common_1.CommonModule, forms_1.FormsModule],
            templateUrl: './accounting.html',
            styleUrls: ['./accounting.css']
        })
    ], AccountingComponent);
    return AccountingComponent;
}());
exports.AccountingComponent = AccountingComponent;
