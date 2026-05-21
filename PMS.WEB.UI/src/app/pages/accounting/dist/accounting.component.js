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
var AccountingComponent = /** @class */ (function () {
    function AccountingComponent(accountingService) {
        this.accountingService = accountingService;
        this.isLoading = true;
        this.currentYear = new Date().getFullYear();
        this.ledgerTab = 'All';
        this.ledgerTabs = ['All', 'Income', 'Expense'];
        this.searchQuery = '';
        this.categoryFilter = 'all';
        this.transactions = [];
        this.summary = { income: 0, expenses: 0, balance: 0, dues_collected: 0, total_members: 0, paid_members: 0 };
        this.presetCategories = ['Membership Dues', 'Events', 'Medical Mission', 'Administrative', 'Sponsorship', 'Grants', 'Donations'];
    }
    AccountingComponent.prototype.ngOnInit = function () { this.loadData(); };
    AccountingComponent.prototype.loadData = function () {
        var _this = this;
        this.isLoading = true;
        rxjs_1.forkJoin({
            summary: this.accountingService.getSummary(this.currentYear),
            transactions: this.accountingService.getAll({ year: this.currentYear, limit: 100 })
        }).subscribe({
            next: function (_a) {
                var summary = _a.summary, transactions = _a.transactions;
                _this.summary = summary.data;
                _this.transactions = transactions.data;
                _this.isLoading = false;
            },
            error: function () { _this.isLoading = false; }
        });
    };
    Object.defineProperty(AccountingComponent.prototype, "totalIncome", {
        get: function () { return this.summary.income; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AccountingComponent.prototype, "totalExpenses", {
        get: function () { return this.summary.expenses; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AccountingComponent.prototype, "netBalance", {
        get: function () { return this.summary.balance; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AccountingComponent.prototype, "duesCollected", {
        get: function () { return this.summary.dues_collected; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AccountingComponent.prototype, "targetDues", {
        get: function () { return this.summary.total_members * 500; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AccountingComponent.prototype, "paidMembers", {
        get: function () { return this.summary.paid_members; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AccountingComponent.prototype, "totalMembers", {
        get: function () { return this.summary.total_members; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AccountingComponent.prototype, "unpaidMembers", {
        get: function () { return Math.max(0, this.summary.total_members - this.summary.paid_members); },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AccountingComponent.prototype, "collectRate", {
        get: function () {
            return this.targetDues > 0 ? Math.min(100, Math.round((this.duesCollected / this.targetDues) * 100)) : 0;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AccountingComponent.prototype, "incomePercent", {
        get: function () {
            var max = Math.max(this.totalIncome, this.totalExpenses, 1);
            return (this.totalIncome / max) * 100;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AccountingComponent.prototype, "expensePercent", {
        get: function () {
            var max = Math.max(this.totalIncome, this.totalExpenses, 1);
            return (this.totalExpenses / max) * 100;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AccountingComponent.prototype, "filteredTransactions", {
        get: function () {
            var _this = this;
            var f = __spreadArrays(this.transactions);
            if (this.ledgerTab === 'Income')
                f = f.filter(function (t) { return t.type === 'income'; });
            if (this.ledgerTab === 'Expense')
                f = f.filter(function (t) { return t.type === 'expense'; });
            if (this.categoryFilter !== 'all')
                f = f.filter(function (t) { return t.category === _this.categoryFilter; });
            if (this.searchQuery.trim()) {
                var q_1 = this.searchQuery.toLowerCase();
                f = f.filter(function (t) { var _a; return t.description.toLowerCase().includes(q_1) || ((_a = t.category) !== null && _a !== void 0 ? _a : '').toLowerCase().includes(q_1); });
            }
            return f;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AccountingComponent.prototype, "distinctCategories", {
        get: function () {
            return __spreadArrays(new Set(this.transactions.map(function (t) { return t.category; }).filter(Boolean)));
        },
        enumerable: false,
        configurable: true
    });
    AccountingComponent.prototype.setLedgerTab = function (tab) { this.ledgerTab = tab; };
    AccountingComponent.prototype.prevYear = function () { this.currentYear--; this.loadData(); };
    AccountingComponent.prototype.nextYear = function () { this.currentYear++; this.loadData(); };
    AccountingComponent.prototype.exportToCSV = function () {
        // ✅ FIXED: use transaction_date
        var data = this.filteredTransactions.map(function (t) { return ({
            Date: t.transaction_date,
            Description: t.description,
            Category: t.category || '',
            Type: t.type,
            Amount: t.amount,
            Reference: t.reference_no || ''
        }); });
        var headers = Object.keys(data[0] || {});
        var csv = __spreadArrays([headers.join(',')], data.map(function (r) { return headers.map(function (h) { return "\"" + r[h] + "\""; }).join(','); })).join('\n');
        var a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
        a.download = "accounting_" + this.currentYear + ".csv";
        a.click();
    };
    AccountingComponent = __decorate([
        core_1.Component({
            selector: 'app-accounting',
            standalone: true,
            imports: [common_1.CommonModule, forms_1.FormsModule],
            templateUrl: './accounting.component.html',
            styleUrls: ['./accounting.component.scss']
        })
    ], AccountingComponent);
    return AccountingComponent;
}());
exports.AccountingComponent = AccountingComponent;
