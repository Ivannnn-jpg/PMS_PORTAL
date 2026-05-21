import {
  DuesService
} from "./chunk-X7ZB3IBM.js";
import {
  Chart,
  registerables
} from "./chunk-LAKU7FLX.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-XKROC2Y7.js";
import {
  ToastService
} from "./chunk-2GDKL3VX.js";
import {
  environment
} from "./chunk-ISJUEPJY.js";
import {
  HttpClient,
  HttpParams
} from "./chunk-OZNHZY64.js";
import {
  CommonModule,
  Component,
  DatePipe,
  DecimalPipe,
  Injectable,
  NgClass,
  NgForOf,
  NgIf,
  TitleCasePipe,
  forkJoin,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction3,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-NHDL425O.js";
import "./chunk-YP43Q66R.js";

// src/app/shared/services/accounting.service.ts
var AccountingService = class _AccountingService {
  http;
  apiUrl = `${environment.apiUrl}/accounting`;
  constructor(http) {
    this.http = http;
  }
  getAll(params) {
    let httpParams = new HttpParams();
    if (params.year)
      httpParams = httpParams.set("year", params.year.toString());
    if (params.type && params.type !== "all")
      httpParams = httpParams.set("type", params.type);
    if (params.category)
      httpParams = httpParams.set("category", params.category);
    if (params.search)
      httpParams = httpParams.set("search", params.search);
    if (params.page)
      httpParams = httpParams.set("page", params.page.toString());
    if (params.limit)
      httpParams = httpParams.set("limit", params.limit.toString());
    return this.http.get(this.apiUrl, { params: httpParams });
  }
  getSummary(year) {
    return this.http.get(`${this.apiUrl}/summary?year=${year}`);
  }
  getMonthlyBreakdown(year) {
    return this.http.get(`${this.apiUrl}/monthly?year=${year}`);
  }
  create(transaction) {
    return this.http.post(this.apiUrl, transaction);
  }
  update(id, transaction) {
    return this.http.put(`${this.apiUrl}/${id}`, transaction);
  }
  delete(id) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  static \u0275fac = function AccountingService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AccountingService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AccountingService, factory: _AccountingService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccountingService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpClient }], null);
})();

// src/app/pages/admin/accounting/accounting.ts
var _c0 = (a0, a1, a2) => ({ "bi-check-circle-fill": a0, "bi-hourglass-split": a1, "bi-x-circle-fill": a2 });
function AccountingComponent_div_78_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 61);
    \u0275\u0275element(1, "div", 62);
    \u0275\u0275text(2, " Loading dues payments\u2026 ");
    \u0275\u0275elementEnd();
  }
}
function AccountingComponent_div_79_tr_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "div", 64)(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "small");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td", 65);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td");
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "td")(15, "span", 66);
    \u0275\u0275element(16, "i", 67);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "titlecase");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "td")(20, "span", 68);
    \u0275\u0275element(21, "i", 69);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "td", 70);
    \u0275\u0275text(25);
    \u0275\u0275pipe(26, "number");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const d_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(d_r1.full_name || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r1.membership_id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.methodLabel(d_r1.method));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r1.reference_no || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(13, 18, d_r1.submitted_at, "MMM d, y"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", d_r1.status);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(28, _c0, d_r1.status === "verified", d_r1.status === "pending", d_r1.status === "rejected"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", d_r1.status === "verified" ? "Successful" : \u0275\u0275pipeBind1(18, 21, d_r1.status), " ");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("posted", d_r1.accounting_tx_id)("not-posted", !d_r1.accounting_tx_id);
    \u0275\u0275advance();
    \u0275\u0275classProp("bi-check2-circle", d_r1.accounting_tx_id)("bi-dash-circle", !d_r1.accounting_tx_id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", d_r1.accounting_tx_id ? "Posted " + \u0275\u0275pipeBind2(23, 23, d_r1.posted_date, "MMM d") : "Not posted", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("\u20B1", \u0275\u0275pipeBind1(26, 26, d_r1.amount), "");
  }
}
function AccountingComponent_div_79_tr_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 71);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("No dues payments for ", ctx_r1.duesYear, "");
  }
}
function AccountingComponent_div_79_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 56)(1, "table", 63)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Member");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Method");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Reference No.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Submitted");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Dues Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Posted to Ledger");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th");
    \u0275\u0275text(17, "Amount");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "tbody");
    \u0275\u0275template(19, AccountingComponent_div_79_tr_19_Template, 27, 32, "tr", 58)(20, AccountingComponent_div_79_tr_20_Template, 3, 1, "tr", 59);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(19);
    \u0275\u0275property("ngForOf", ctx_r1.duesPayments);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.duesPayments.length === 0);
  }
}
function AccountingComponent_tr_156_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "td");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td")(9, "span", 72);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "td", 73);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "td");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(3, 14, t_r3.transaction_date, "MMM d, y"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3.description);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3.category);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("income", t_r3.type === "income")("expense", t_r3.type === "expense");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3.type);
    \u0275\u0275advance();
    \u0275\u0275classProp("income-text", t_r3.type === "income")("expense-text", t_r3.type === "expense");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u20B1", \u0275\u0275pipeBind1(13, 17, t_r3.amount), "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3.recorded_by || "System");
  }
}
function AccountingComponent_tr_157_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 74);
    \u0275\u0275text(2, "No transactions found");
    \u0275\u0275elementEnd()();
  }
}
function AccountingComponent_div_158_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 75)(1, "button", 76);
    \u0275\u0275listener("click", function AccountingComponent_div_158_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.changePage(ctx_r1.currentPage - 1));
    });
    \u0275\u0275text(2, "\u2190 Previous");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 76);
    \u0275\u0275listener("click", function AccountingComponent_div_158_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.changePage(ctx_r1.currentPage + 1));
    });
    \u0275\u0275text(6, "Next \u2192");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.currentPage === 1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("Page ", ctx_r1.currentPage, " of ", ctx_r1.totalPages, "");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.currentPage === ctx_r1.totalPages);
  }
}
Chart.register(...registerables);
var AccountingComponent = class _AccountingComponent {
  accountingService;
  duesSvc;
  toast;
  isLoading = true;
  currentYear = (/* @__PURE__ */ new Date()).getFullYear();
  transactions = [];
  summary = { income: 0, expenses: 0, balance: 0, dues_collected: 0, total_members: 0, paid_members: 0 };
  monthlyData = [];
  // Extended filters with date range
  filters = { type: "", category: "", search: "", startDate: "", endDate: "" };
  currentPage = 1;
  pageSize = 8;
  chartPeriod = "monthly";
  lineChart;
  pieChart;
  // Dues payments panel
  duesPayments = [];
  isDuesLoading = false;
  duesYear = (/* @__PURE__ */ new Date()).getFullYear();
  presetCategories = ["Membership Dues", "Events", "Medical Mission", "Administrative", "Sponsorship", "Grants", "Donations", "Supplies", "Maintenance", "Salaries"];
  // Computed stats for the dashboard
  get stats() {
    const totalIncome = this.summary.income;
    const totalExpenses = this.summary.expenses;
    const months = this.monthlyData.filter((d) => d.income > 0 || d.expenses > 0);
    const last3 = months.slice(-3);
    const avgMonthlyIncome = last3.length ? last3.reduce((sum, d) => sum + (d.income ?? 0), 0) / last3.length : totalIncome / 12;
    let incomeTrend = 0;
    let expenseTrend = 0;
    if (months.length >= 2) {
      const cur = months[months.length - 1];
      const prev = months[months.length - 2];
      incomeTrend = prev.income > 0 ? +((cur.income - prev.income) / prev.income * 100).toFixed(1) : 0;
      expenseTrend = prev.expenses > 0 ? +((cur.expenses - prev.expenses) / prev.expenses * 100).toFixed(1) : 0;
    }
    return { totalIncome, totalExpenses, avgMonthlyIncome, incomeTrend, expenseTrend };
  }
  // CSV Export
  exportCsv(subset = "filtered") {
    const rows = subset === "all" ? this.transactions : this.filteredTransactions;
    const headers = ["Date", "Type", "Category", "Description", "Amount", "Reference"];
    const escape = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const csvRows = [
      headers.join(","),
      ...rows.map((t) => [t.transaction_date, t.type, t.category, t.description, t.amount, t.reference_no ?? ""].map(escape).join(","))
    ];
    const blob = new Blob([csvRows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `pms_transactions_${this.currentYear}_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    this.toast.show(`Exported ${rows.length} transactions to CSV`, "success");
  }
  constructor(accountingService, duesSvc, toast) {
    this.accountingService = accountingService;
    this.duesSvc = duesSvc;
    this.toast = toast;
  }
  ngOnInit() {
    this.duesSvc.fixPending().subscribe();
    this.loadData();
    this.loadDuesPayments();
  }
  ngAfterViewInit() {
    setTimeout(() => this.initCharts(), 300);
  }
  ngOnDestroy() {
    this.lineChart?.destroy();
    this.pieChart?.destroy();
  }
  loadData() {
    this.isLoading = true;
    forkJoin({
      summary: this.accountingService.getSummary(this.currentYear),
      transactions: this.accountingService.getAll({ year: this.currentYear, limit: 200 }),
      monthly: this.accountingService.getMonthlyBreakdown(this.currentYear)
    }).subscribe({
      next: ({ summary, transactions, monthly }) => {
        this.summary = summary.data;
        this.transactions = transactions.data;
        this.monthlyData = monthly.data;
        this.isLoading = false;
        setTimeout(() => this.initCharts(), 100);
      },
      error: () => {
        this.toast.show("Failed to load accounting data", "danger");
        this.isLoading = false;
      }
    });
  }
  prevYear() {
    this.currentYear--;
    this.loadData();
  }
  nextYear() {
    this.currentYear++;
    this.loadData();
  }
  loadDuesPayments() {
    this.isDuesLoading = true;
    this.duesSvc.getAllPayments({ year: this.duesYear }).subscribe({
      next: (res) => {
        this.duesPayments = res.data;
        this.isDuesLoading = false;
      },
      error: () => {
        this.isDuesLoading = false;
      }
    });
  }
  prevDuesYear() {
    this.duesYear--;
    this.loadDuesPayments();
  }
  nextDuesYear() {
    this.duesYear++;
    this.loadDuesPayments();
  }
  methodLabel(m) {
    return { gcash: "GCash", bank: "Bank Transfer", cash: "Cash" }[m] ?? m;
  }
  applyFilters() {
    this.currentPage = 1;
  }
  setChartPeriod(period) {
    this.chartPeriod = period;
    this.initCharts();
  }
  resetFilters() {
    this.filters = { type: "", category: "", search: "", startDate: "", endDate: "" };
    this.currentPage = 1;
  }
  get filteredTransactions() {
    let f = [...this.transactions];
    if (this.filters.type)
      f = f.filter((t) => t.type === this.filters.type);
    if (this.filters.category)
      f = f.filter((t) => t.category === this.filters.category);
    if (this.filters.search) {
      const q = this.filters.search.toLowerCase();
      f = f.filter((t) => t.description.toLowerCase().includes(q) || (t.category ?? "").toLowerCase().includes(q));
    }
    if (this.filters.startDate) {
      const start = new Date(this.filters.startDate);
      f = f.filter((t) => new Date(t.transaction_date) >= start);
    }
    if (this.filters.endDate) {
      const end = new Date(this.filters.endDate);
      f = f.filter((t) => new Date(t.transaction_date) <= end);
    }
    return f.sort((a, b) => new Date(b.transaction_date).getTime() - new Date(a.transaction_date).getTime());
  }
  get totalPages() {
    return Math.max(1, Math.ceil(this.filteredTransactions.length / this.pageSize));
  }
  get paginatedTransactions() {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredTransactions.slice(start, start + this.pageSize);
  }
  changePage(p) {
    this.currentPage = p;
  }
  deleteTransaction(id) {
    if (!confirm("Delete this transaction?"))
      return;
    this.accountingService.delete(id).subscribe({
      next: () => {
        this.loadData();
        this.toast.show("Transaction deleted", "success");
      },
      error: () => this.toast.show("Failed to delete", "danger")
    });
  }
  exportToCSV() {
    const data = this.filteredTransactions.map((t) => ({
      Date: t.transaction_date,
      Description: t.description,
      Category: t.category || "",
      Type: t.type,
      Amount: t.amount,
      Reference: t.reference_no || ""
    }));
    if (data.length === 0) {
      this.toast.show("No data to export", "warning");
      return;
    }
    const headers = Object.keys(data[0]);
    const csv = [headers.join(","), ...data.map((r) => headers.map((h) => `"${r[h]}"`).join(","))].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = `accounting_${this.currentYear}.csv`;
    a.click();
  }
  initCharts() {
    this.lineChart?.destroy();
    this.pieChart?.destroy();
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const labels = this.monthlyData.map((d) => months[(d.month ?? 1) - 1] ?? d.month);
    const incomeData = this.monthlyData.map((d) => d.income ?? 0);
    const expenseData = this.monthlyData.map((d) => d.expenses ?? 0);
    const ctxLine = document.getElementById("financeLineChart");
    if (ctxLine) {
      this.lineChart = new Chart(ctxLine, {
        type: "line",
        data: {
          labels,
          datasets: [
            { label: "Income", data: incomeData, borderColor: "#10B981", backgroundColor: "rgba(16,185,129,0.1)", fill: true, tension: 0.3 },
            { label: "Expenses", data: expenseData, borderColor: "#DC2626", backgroundColor: "rgba(220,38,38,0.1)", fill: true, tension: 0.3 }
          ]
        },
        options: { responsive: true, maintainAspectRatio: false }
      });
    }
    const catTotals = {};
    this.transactions.filter((t) => t.type === "expense").forEach((t) => {
      const cat = t.category || "Other";
      catTotals[cat] = (catTotals[cat] ?? 0) + t.amount;
    });
    const catLabels = Object.keys(catTotals);
    const catData = catLabels.map((k) => catTotals[k]);
    const ctxPie = document.getElementById("expensePieChart");
    if (ctxPie && catLabels.length) {
      this.pieChart = new Chart(ctxPie, {
        type: "pie",
        data: {
          labels: catLabels,
          datasets: [{ data: catData, backgroundColor: ["#14362D", "#2C5F53", "#1B7C5E", "#3D8F7F", "#E8A735", "#DC2626", "#6B7280", "#3B82F6"] }]
        },
        options: { responsive: true, plugins: { legend: { position: "right" } } }
      });
    }
  }
  static \u0275fac = function AccountingComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AccountingComponent)(\u0275\u0275directiveInject(AccountingService), \u0275\u0275directiveInject(DuesService), \u0275\u0275directiveInject(ToastService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AccountingComponent, selectors: [["app-accounting"]], decls: 159, vars: 30, consts: [[1, "accounting"], [1, "stats-grid"], [1, "stat-card", "income"], [1, "stat-icon"], [1, "bi", "bi-graph-up"], [1, "stat-info"], [1, "trend", "positive"], [1, "stat-card", "expense"], [1, "bi", "bi-graph-down"], [1, "trend", "negative"], [1, "stat-card", "balance"], [1, "bi", "bi-piggy-bank"], [1, "stat-card", "avg"], [1, "bi", "bi-calendar-week"], [1, "charts-row"], [1, "card", "chart-card"], [1, "card-header"], [1, "chart-controls"], [3, "click"], [1, "chart-container"], ["id", "financeLineChart"], ["id", "expensePieChart"], [1, "card", "dues-section"], [1, "bi", "bi-people-fill", "me-2"], [1, "record-count"], [1, "dues-year-nav"], [1, "icon-btn-sm", 3, "click"], [1, "bi", "bi-chevron-left"], [1, "year-label"], [1, "bi", "bi-chevron-right"], ["class", "dues-loading", 4, "ngIf"], ["class", "table-responsive", 4, "ngIf"], [1, "filters-bar"], [1, "filter-group"], [3, "ngModelChange", "change", "ngModel"], ["value", ""], ["value", "income"], ["value", "expense"], ["value", "Membership Dues"], ["value", "Events"], ["value", "Medical Mission"], ["value", "Administrative"], ["value", "Sponsorship"], ["value", "Grants"], ["value", "Donations"], ["value", "Supplies"], ["value", "Maintenance"], ["value", "Salaries"], [1, "date-range"], ["type", "date", "placeholder", "Start", 3, "ngModelChange", "change", "ngModel"], ["type", "date", "placeholder", "End", 3, "ngModelChange", "change", "ngModel"], [1, "btn-secondary", 3, "click"], [1, "card"], [2, "font-size", "12px", "font-weight", "400", "color", "rgba(255,255,255,.7)", "margin-left", "8px"], ["title", "Export filtered results", 1, "btn-export", 3, "click"], [1, "bi", "bi-download"], [1, "table-responsive"], [1, "transactions-table"], [4, "ngFor", "ngForOf"], [4, "ngIf"], ["class", "pagination", 4, "ngIf"], [1, "dues-loading"], [1, "spinner-sm"], [1, "dues-table"], [1, "member-cell"], [1, "ref-cell"], [1, "dues-status-badge", 3, "ngClass"], [1, "bi", 3, "ngClass"], [1, "posted-badge"], [1, "bi"], [1, "amount-cell", "income"], ["colspan", "7", 1, "empty-state"], [1, "badge"], [1, "amount"], ["colspan", "6", 1, "empty-state"], [1, "pagination"], [3, "click", "disabled"]], template: function AccountingComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div", 5)(6, "span");
      \u0275\u0275text(7, "Total Income");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "h2");
      \u0275\u0275text(9);
      \u0275\u0275pipe(10, "number");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "small", 6);
      \u0275\u0275text(12);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(13, "div", 7)(14, "div", 3);
      \u0275\u0275element(15, "i", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "div", 5)(17, "span");
      \u0275\u0275text(18, "Total Expenses");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "h2");
      \u0275\u0275text(20);
      \u0275\u0275pipe(21, "number");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "small", 9);
      \u0275\u0275text(23);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(24, "div", 10)(25, "div", 3);
      \u0275\u0275element(26, "i", 11);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "div", 5)(28, "span");
      \u0275\u0275text(29, "Net Balance");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "h2");
      \u0275\u0275text(31);
      \u0275\u0275pipe(32, "number");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "small");
      \u0275\u0275text(34, "Operating surplus");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(35, "div", 12)(36, "div", 3);
      \u0275\u0275element(37, "i", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "div", 5)(39, "span");
      \u0275\u0275text(40, "Monthly Average");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "h2");
      \u0275\u0275text(42);
      \u0275\u0275pipe(43, "number");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(44, "small");
      \u0275\u0275text(45, "Net average last 3 months");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(46, "div", 14)(47, "div", 15)(48, "div", 16)(49, "h3");
      \u0275\u0275text(50, "Financial Trends");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(51, "div", 17)(52, "button", 18);
      \u0275\u0275listener("click", function AccountingComponent_Template_button_click_52_listener() {
        return ctx.setChartPeriod("monthly");
      });
      \u0275\u0275text(53, "Monthly");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(54, "button", 18);
      \u0275\u0275listener("click", function AccountingComponent_Template_button_click_54_listener() {
        return ctx.setChartPeriod("weekly");
      });
      \u0275\u0275text(55, "Weekly");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(56, "div", 19);
      \u0275\u0275element(57, "canvas", 20);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(58, "div", 15)(59, "div", 16)(60, "h3");
      \u0275\u0275text(61, "Expense Breakdown");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(62, "div", 19);
      \u0275\u0275element(63, "canvas", 21);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(64, "div", 22)(65, "div", 16)(66, "h3");
      \u0275\u0275element(67, "i", 23);
      \u0275\u0275text(68, "Member Dues Payments ");
      \u0275\u0275elementStart(69, "span", 24);
      \u0275\u0275text(70);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(71, "div", 25)(72, "button", 26);
      \u0275\u0275listener("click", function AccountingComponent_Template_button_click_72_listener() {
        return ctx.prevDuesYear();
      });
      \u0275\u0275element(73, "i", 27);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(74, "span", 28);
      \u0275\u0275text(75);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(76, "button", 26);
      \u0275\u0275listener("click", function AccountingComponent_Template_button_click_76_listener() {
        return ctx.nextDuesYear();
      });
      \u0275\u0275element(77, "i", 29);
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(78, AccountingComponent_div_78_Template, 3, 0, "div", 30)(79, AccountingComponent_div_79_Template, 21, 2, "div", 31);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(80, "div", 32)(81, "div", 33)(82, "label");
      \u0275\u0275text(83, "Type");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(84, "select", 34);
      \u0275\u0275twoWayListener("ngModelChange", function AccountingComponent_Template_select_ngModelChange_84_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.filters.type, $event) || (ctx.filters.type = $event);
        return $event;
      });
      \u0275\u0275listener("change", function AccountingComponent_Template_select_change_84_listener() {
        return ctx.applyFilters();
      });
      \u0275\u0275elementStart(85, "option", 35);
      \u0275\u0275text(86, "All");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(87, "option", 36);
      \u0275\u0275text(88, "Income");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(89, "option", 37);
      \u0275\u0275text(90, "Expense");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(91, "div", 33)(92, "label");
      \u0275\u0275text(93, "Category");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(94, "select", 34);
      \u0275\u0275twoWayListener("ngModelChange", function AccountingComponent_Template_select_ngModelChange_94_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.filters.category, $event) || (ctx.filters.category = $event);
        return $event;
      });
      \u0275\u0275listener("change", function AccountingComponent_Template_select_change_94_listener() {
        return ctx.applyFilters();
      });
      \u0275\u0275elementStart(95, "option", 35);
      \u0275\u0275text(96, "All");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(97, "option", 38);
      \u0275\u0275text(98, "Membership Dues");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(99, "option", 39);
      \u0275\u0275text(100, "Events");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(101, "option", 40);
      \u0275\u0275text(102, "Medical Mission");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(103, "option", 41);
      \u0275\u0275text(104, "Administrative");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(105, "option", 42);
      \u0275\u0275text(106, "Sponsorship");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(107, "option", 43);
      \u0275\u0275text(108, "Grants");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(109, "option", 44);
      \u0275\u0275text(110, "Donations");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(111, "option", 45);
      \u0275\u0275text(112, "Supplies");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(113, "option", 46);
      \u0275\u0275text(114, "Maintenance");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(115, "option", 47);
      \u0275\u0275text(116, "Salaries");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(117, "div", 33)(118, "label");
      \u0275\u0275text(119, "Date Range");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(120, "div", 48)(121, "input", 49);
      \u0275\u0275twoWayListener("ngModelChange", function AccountingComponent_Template_input_ngModelChange_121_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.filters.startDate, $event) || (ctx.filters.startDate = $event);
        return $event;
      });
      \u0275\u0275listener("change", function AccountingComponent_Template_input_change_121_listener() {
        return ctx.applyFilters();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(122, "span");
      \u0275\u0275text(123, "to");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(124, "input", 50);
      \u0275\u0275twoWayListener("ngModelChange", function AccountingComponent_Template_input_ngModelChange_124_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.filters.endDate, $event) || (ctx.filters.endDate = $event);
        return $event;
      });
      \u0275\u0275listener("change", function AccountingComponent_Template_input_change_124_listener() {
        return ctx.applyFilters();
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(125, "div", 33)(126, "label");
      \u0275\u0275text(127, "\xA0");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(128, "button", 51);
      \u0275\u0275listener("click", function AccountingComponent_Template_button_click_128_listener() {
        return ctx.resetFilters();
      });
      \u0275\u0275text(129, "Reset");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(130, "div", 52)(131, "div", 16)(132, "h3");
      \u0275\u0275text(133, "Transaction History ");
      \u0275\u0275elementStart(134, "span", 53);
      \u0275\u0275text(135);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(136, "button", 54);
      \u0275\u0275listener("click", function AccountingComponent_Template_button_click_136_listener() {
        return ctx.exportCsv("filtered");
      });
      \u0275\u0275element(137, "i", 55);
      \u0275\u0275text(138, " Export CSV ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(139, "div", 56)(140, "table", 57)(141, "thead")(142, "tr")(143, "th");
      \u0275\u0275text(144, "Date");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(145, "th");
      \u0275\u0275text(146, "Description");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(147, "th");
      \u0275\u0275text(148, "Category");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(149, "th");
      \u0275\u0275text(150, "Type");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(151, "th");
      \u0275\u0275text(152, "Amount");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(153, "th");
      \u0275\u0275text(154, "Recorded By");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(155, "tbody");
      \u0275\u0275template(156, AccountingComponent_tr_156_Template, 16, 19, "tr", 58)(157, AccountingComponent_tr_157_Template, 3, 0, "tr", 59);
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(158, AccountingComponent_div_158_Template, 7, 4, "div", 60);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(9);
      \u0275\u0275textInterpolate1("\u20B1", \u0275\u0275pipeBind1(10, 22, ctx.stats.totalIncome), "");
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1("\u2191 ", ctx.stats.incomeTrend, "% vs last month");
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate1("\u20B1", \u0275\u0275pipeBind1(21, 24, ctx.stats.totalExpenses), "");
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1("\u2193 ", ctx.stats.expenseTrend, "% vs last month");
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate1("\u20B1", \u0275\u0275pipeBind1(32, 26, ctx.stats.totalIncome - ctx.stats.totalExpenses), "");
      \u0275\u0275advance(11);
      \u0275\u0275textInterpolate1("\u20B1", \u0275\u0275pipeBind1(43, 28, ctx.stats.avgMonthlyIncome), "");
      \u0275\u0275advance(10);
      \u0275\u0275classProp("active", ctx.chartPeriod === "monthly");
      \u0275\u0275advance(2);
      \u0275\u0275classProp("active", ctx.chartPeriod === "weekly");
      \u0275\u0275advance(16);
      \u0275\u0275textInterpolate1("", ctx.duesPayments.length, " records");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.duesYear);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", ctx.isDuesLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isDuesLoading);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.filters.type);
      \u0275\u0275advance(10);
      \u0275\u0275twoWayProperty("ngModel", ctx.filters.category);
      \u0275\u0275advance(27);
      \u0275\u0275twoWayProperty("ngModel", ctx.filters.startDate);
      \u0275\u0275advance(3);
      \u0275\u0275twoWayProperty("ngModel", ctx.filters.endDate);
      \u0275\u0275advance(11);
      \u0275\u0275textInterpolate1(" ", ctx.filteredTransactions.length, " records ");
      \u0275\u0275advance(21);
      \u0275\u0275property("ngForOf", ctx.paginatedTransactions);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.filteredTransactions.length === 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.totalPages > 1);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DecimalPipe, TitleCasePipe, DatePipe, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #E2E8E6;\n  --text: #0F2018;\n  --text-2: #4B5C55;\n  --text-3: #7B9085;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.accounting[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n}\n@media (min-width: 1600px) {\n  .accounting[_ngcontent-%COMP%] {\n    padding: 32px 48px;\n  }\n}\n@media (max-width: 768px) {\n  .accounting[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.stats-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 20px;\n  margin-bottom: 28px;\n}\n.stat-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 18px 20px;\n  display: flex;\n  gap: 14px;\n  align-items: center;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  cursor: pointer;\n}\n.stat-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  background: var(--accent-light);\n  border-radius: var(--r);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 24px;\n  color: var(--accent);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-3);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 800;\n  margin: 4px 0 2px;\n  line-height: 1.2;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-2);\n}\n.stat-card.income[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.stat-card.expense[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.stat-card.balance[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: var(--primary);\n}\n.stat-card[_ngcontent-%COMP%]   .trend[_ngcontent-%COMP%] {\n  font-size: 11px;\n}\n.stat-card[_ngcontent-%COMP%]   .trend.positive[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.stat-card[_ngcontent-%COMP%]   .trend.negative[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.charts-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 24px;\n  margin-bottom: 28px;\n}\n@media (max-width: 768px) {\n  .charts-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 14px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 700;\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .chart-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.2);\n  border: none;\n  padding: 4px 12px;\n  border-radius: 20px;\n  margin-left: 8px;\n  font-size: 12px;\n  cursor: pointer;\n  transition: var(--t);\n  color: white;\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .chart-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.3);\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .chart-controls[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%] {\n  background: white;\n  color: var(--primary);\n}\n.card[_ngcontent-%COMP%]   .chart-container[_ngcontent-%COMP%] {\n  padding: 20px;\n  height: 280px;\n  position: relative;\n}\n.filters-bar[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 16px 24px;\n  margin-bottom: 24px;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 20px;\n  align-items: flex-end;\n  box-shadow: var(--shadow-sm);\n}\n.filters-bar[_ngcontent-%COMP%]   .filter-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.filters-bar[_ngcontent-%COMP%]   .filter-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-3);\n}\n.filters-bar[_ngcontent-%COMP%]   .filter-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], \n.filters-bar[_ngcontent-%COMP%]   .filter-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  padding: 8px 12px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  background: var(--card);\n  font-size: 13px;\n  color: var(--text);\n  transition: var(--t);\n}\n[_ngcontent-%COMP%]:is(.filters-bar .filter-group select, .filters-bar .filter-group input):focus {\n  outline: none;\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.filters-bar[_ngcontent-%COMP%]   .filter-group[_ngcontent-%COMP%]   .date-range[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.filters-bar[_ngcontent-%COMP%]   .filter-group[_ngcontent-%COMP%]   .date-range[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 130px;\n}\n.filters-bar[_ngcontent-%COMP%]   .btn-secondary[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  padding: 8px 20px;\n  border-radius: 10px;\n  font-weight: 500;\n  font-size: 13px;\n  cursor: pointer;\n  transition: var(--t);\n  color: var(--text-2);\n  margin-top: 6px;\n}\n.filters-bar[_ngcontent-%COMP%]   .btn-secondary[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--accent);\n}\n.table-responsive[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.transactions-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n.transactions-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.transactions-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 14px 18px;\n  text-align: left;\n  border-bottom: 1px solid var(--border);\n  font-size: 13px;\n}\n.transactions-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: var(--bg);\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-3);\n  font-size: 11px;\n}\n.transactions-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  color: var(--text-2);\n}\n.transactions-table[_ngcontent-%COMP%]   .amount[_ngcontent-%COMP%] {\n  font-weight: 600;\n}\n.transactions-table[_ngcontent-%COMP%]   .amount.income-text[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.transactions-table[_ngcontent-%COMP%]   .amount.expense-text[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.transactions-table[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 4px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n}\n.transactions-table[_ngcontent-%COMP%]   .badge.income[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #166534;\n}\n.transactions-table[_ngcontent-%COMP%]   .badge.expense[_ngcontent-%COMP%] {\n  background: #FEF2F2;\n  color: #991B1B;\n}\n.transactions-table[_ngcontent-%COMP%]   .empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 48px;\n  color: var(--text-3);\n  font-size: 14px;\n}\n.pagination[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  gap: 16px;\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  background: var(--card);\n}\nbutton[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  padding: 6px 16px;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n  transition: var(--t);\n  color: var(--text-2);\n}\nbutton[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--accent);\n}\nbutton[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\nspan[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-2);\n}\n.modal[_ngcontent-%COMP%] {\n  display: none;\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.65);\n  backdrop-filter: blur(4px);\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n  padding: 20px;\n}\n.modal.show[_ngcontent-%COMP%] {\n  display: flex;\n}\n.modal[_ngcontent-%COMP%]   .modal-dialog[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 650px;\n  max-height: 88vh;\n  overflow-y: auto;\n}\n.modal[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%] {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  box-shadow: var(--shadow-lg);\n  overflow: hidden;\n}\n.modal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 18px 24px;\n  border-bottom: 1px solid var(--border);\n}\n.modal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 700;\n  color: var(--text);\n}\n.modal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 24px;\n  cursor: pointer;\n  color: var(--text-3);\n  transition: var(--t);\n  line-height: 1;\n}\n.modal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]:hover {\n  color: var(--text);\n}\n.modal[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%] {\n  padding: 24px;\n}\n.modal[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%] {\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n}\n.form-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  margin-bottom: 16px;\n  flex-wrap: wrap;\n}\n.form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 140px;\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 12px;\n  font-weight: 600;\n  margin-bottom: 6px;\n  color: var(--text-2);\n}\n.form-group[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 8px 12px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  font-size: 13px;\n  transition: var(--t);\n  color: var(--text);\n  background: var(--card);\n}\n.form-group[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.form-group[_ngcontent-%COMP%]   .radio-group[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  padding: 6px 0;\n}\n.form-group[_ngcontent-%COMP%]   .radio-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-weight: 400;\n  cursor: pointer;\n  color: var(--text-2);\n}\n.form-group[_ngcontent-%COMP%]   .radio-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  accent-color: var(--accent);\n}\n.btn-export[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, .15);\n  color: white;\n  border: 1px solid rgba(255, 255, 255, .3);\n  padding: 8px 16px;\n  border-radius: 10px;\n  font-weight: 600;\n  font-size: 13px;\n  cursor: pointer;\n  transition: 200ms ease;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n.btn-export[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, .25);\n  transform: translateY(-1px);\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  border: none;\n  padding: 8px 20px;\n  border-radius: 10px;\n  font-weight: 600;\n  font-size: 13px;\n  cursor: pointer;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  box-shadow: var(--shadow-sm);\n}\n.btn-primary[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.btn-primary[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}\n.btn-secondary[_ngcontent-%COMP%] {\n  background: white;\n  border: 1px solid var(--border);\n  color: var(--text-2);\n  padding: 7px 19px;\n  border-radius: 10px;\n  font-weight: 500;\n  font-size: 13px;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-secondary[_ngcontent-%COMP%]:hover {\n  background: var(--bg);\n  border-color: var(--accent);\n  color: var(--accent);\n}\n@media (max-width: 768px) {\n  .filters-bar[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .filters-bar[_ngcontent-%COMP%]   .filter-group[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .filters-bar[_ngcontent-%COMP%]   .btn-secondary[_ngcontent-%COMP%] {\n    align-self: flex-start;\n  }\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .charts-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n[_nghost-%COMP%] {\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #E2E8E6;\n  --text: #0F2018;\n  --text-2: #4B5C55;\n  --text-3: #7B9085;\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,.12);\n}\n.dues-section[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.dues-section[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 15px;\n  font-weight: 700;\n  color: white;\n  margin: 0;\n}\n.dues-section[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]   .record-count[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 400;\n  opacity: .7;\n  margin-left: 4px;\n}\n.dues-section[_ngcontent-%COMP%]   .dues-year-nav[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.dues-section[_ngcontent-%COMP%]   .dues-year-nav[_ngcontent-%COMP%]   .year-label[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: white;\n  min-width: 40px;\n  text-align: center;\n}\n.dues-section[_ngcontent-%COMP%]   .icon-btn-sm[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, .15);\n  border: none;\n  color: white;\n  width: 28px;\n  height: 28px;\n  border-radius: 6px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 12px;\n  transition: var(--t);\n}\n.dues-section[_ngcontent-%COMP%]   .icon-btn-sm[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, .3);\n}\n.dues-section[_ngcontent-%COMP%]   .dues-loading[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 24px;\n  color: var(--text-2);\n  font-size: 13px;\n}\n.dues-section[_ngcontent-%COMP%]   .spinner-sm[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  border: 2px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n.dues-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 13px;\n}\n.dues-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border-bottom: 2px solid var(--border);\n}\n.dues-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  padding: 10px 16px;\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: .5px;\n  color: var(--text-2);\n  white-space: nowrap;\n}\n.dues-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 12px 16px;\n  border-bottom: 1px solid var(--border);\n  color: var(--text);\n  vertical-align: middle;\n}\n.dues-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\n  border-bottom: none;\n}\n.dues-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background: var(--bg);\n}\n.dues-table[_ngcontent-%COMP%]   .member-cell[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.dues-table[_ngcontent-%COMP%]   .member-cell[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n}\n.dues-table[_ngcontent-%COMP%]   .member-cell[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-3);\n}\n.dues-table[_ngcontent-%COMP%]   .ref-cell[_ngcontent-%COMP%] {\n  font-family: "Courier New", monospace;\n  font-size: 12px;\n  color: var(--text-2);\n}\n.dues-table[_ngcontent-%COMP%]   .amount-cell.income[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: #166534;\n}\n.dues-table[_ngcontent-%COMP%]   .dues-status-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 600;\n}\n.dues-table[_ngcontent-%COMP%]   .dues-status-badge.verified[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #166534;\n}\n.dues-table[_ngcontent-%COMP%]   .dues-status-badge.pending[_ngcontent-%COMP%] {\n  background: #FEF9C3;\n  color: #854D0E;\n}\n.dues-table[_ngcontent-%COMP%]   .dues-status-badge.rejected[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: #991B1B;\n}\n.dues-table[_ngcontent-%COMP%]   .posted-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 600;\n}\n.dues-table[_ngcontent-%COMP%]   .posted-badge.posted[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #166534;\n}\n.dues-table[_ngcontent-%COMP%]   .posted-badge.not-posted[_ngcontent-%COMP%] {\n  background: #F3F4F6;\n  color: #6B7280;\n}\n.dues-table[_ngcontent-%COMP%]   .empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 48px;\n  color: var(--text-3);\n  font-size: 14px;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=accounting.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccountingComponent, [{
    type: Component,
    args: [{ selector: "app-accounting", standalone: true, imports: [CommonModule, FormsModule], template: `<div class="accounting">

  <!-- STATS GRID (using computed stats property) -->
  <div class="stats-grid">
    <div class="stat-card income">
      <div class="stat-icon"><i class="bi bi-graph-up"></i></div>
      <div class="stat-info">
        <span>Total Income</span>
        <h2>\u20B1{{ stats.totalIncome | number }}</h2>
        <small class="trend positive">\u2191 {{ stats.incomeTrend }}% vs last month</small>
      </div>
    </div>
    <div class="stat-card expense">
      <div class="stat-icon"><i class="bi bi-graph-down"></i></div>
      <div class="stat-info">
        <span>Total Expenses</span>
        <h2>\u20B1{{ stats.totalExpenses | number }}</h2>
        <small class="trend negative">\u2193 {{ stats.expenseTrend }}% vs last month</small>
      </div>
    </div>
    <div class="stat-card balance">
      <div class="stat-icon"><i class="bi bi-piggy-bank"></i></div>
      <div class="stat-info">
        <span>Net Balance</span>
        <h2>\u20B1{{ (stats.totalIncome - stats.totalExpenses) | number }}</h2>
        <small>Operating surplus</small>
      </div>
    </div>
    <div class="stat-card avg">
      <div class="stat-icon"><i class="bi bi-calendar-week"></i></div>
      <div class="stat-info">
        <span>Monthly Average</span>
        <h2>\u20B1{{ stats.avgMonthlyIncome | number }}</h2>
        <small>Net average last 3 months</small>
      </div>
    </div>
  </div>

  <!-- CHARTS SECTION -->
  <div class="charts-row">
    <div class="card chart-card">
      <div class="card-header">
        <h3>Financial Trends</h3>
        <div class="chart-controls">
          <button (click)="setChartPeriod('monthly')" [class.active]="chartPeriod === 'monthly'">Monthly</button>
          <button (click)="setChartPeriod('weekly')" [class.active]="chartPeriod === 'weekly'">Weekly</button>
        </div>
      </div>
      <div class="chart-container">
        <canvas id="financeLineChart"></canvas>
      </div>
    </div>
    <div class="card chart-card">
      <div class="card-header">
        <h3>Expense Breakdown</h3>
      </div>
      <div class="chart-container">
        <canvas id="expensePieChart"></canvas>
      </div>
    </div>
  </div>

  <!-- MEMBER DUES PAYMENTS -->
  <div class="card dues-section">
    <div class="card-header">
      <h3>
        <i class="bi bi-people-fill me-2"></i>Member Dues Payments
        <span class="record-count">{{ duesPayments.length }} records</span>
      </h3>
      <div class="dues-year-nav">
        <button class="icon-btn-sm" (click)="prevDuesYear()"><i class="bi bi-chevron-left"></i></button>
        <span class="year-label">{{ duesYear }}</span>
        <button class="icon-btn-sm" (click)="nextDuesYear()"><i class="bi bi-chevron-right"></i></button>
      </div>
    </div>
    <div *ngIf="isDuesLoading" class="dues-loading">
      <div class="spinner-sm"></div> Loading dues payments\u2026
    </div>
    <div class="table-responsive" *ngIf="!isDuesLoading">
      <table class="dues-table">
        <thead>
          <tr>
            <th>Member</th>
            <th>Method</th>
            <th>Reference No.</th>
            <th>Submitted</th>
            <th>Dues Status</th>
            <th>Posted to Ledger</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let d of duesPayments">
            <td>
              <div class="member-cell">
                <strong>{{ d.full_name || '\u2014' }}</strong>
                <small>{{ d.membership_id }}</small>
              </div>
            </td>
            <td>{{ methodLabel(d.method) }}</td>
            <td class="ref-cell">{{ d.reference_no || '\u2014' }}</td>
            <td>{{ d.submitted_at | date:'MMM d, y' }}</td>
            <td>
              <span class="dues-status-badge" [ngClass]="d.status">
                <i class="bi" [ngClass]="{
                  'bi-check-circle-fill': d.status === 'verified',
                  'bi-hourglass-split':   d.status === 'pending',
                  'bi-x-circle-fill':     d.status === 'rejected'
                }"></i>
                {{ d.status === 'verified' ? 'Successful' : (d.status | titlecase) }}
              </span>
            </td>
            <td>
              <span class="posted-badge" [class.posted]="d.accounting_tx_id" [class.not-posted]="!d.accounting_tx_id">
                <i class="bi" [class.bi-check2-circle]="d.accounting_tx_id" [class.bi-dash-circle]="!d.accounting_tx_id"></i>
                {{ d.accounting_tx_id ? ('Posted ' + (d.posted_date | date:'MMM d')) : 'Not posted' }}
              </span>
            </td>
            <td class="amount-cell income">\u20B1{{ d.amount | number }}</td>
          </tr>
          <tr *ngIf="duesPayments.length === 0">
            <td colspan="7" class="empty-state">No dues payments for {{ duesYear }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- ADVANCED FILTERS (includes date range) -->
  <div class="filters-bar">
    <div class="filter-group">
      <label>Type</label>
      <select [(ngModel)]="filters.type" (change)="applyFilters()">
        <option value="">All</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
    </div>
    <div class="filter-group">
      <label>Category</label>
      <select [(ngModel)]="filters.category" (change)="applyFilters()">
        <option value="">All</option>
        <option value="Membership Dues">Membership Dues</option>
        <option value="Events">Events</option>
        <option value="Medical Mission">Medical Mission</option>
        <option value="Administrative">Administrative</option>
        <option value="Sponsorship">Sponsorship</option>
        <option value="Grants">Grants</option>
        <option value="Donations">Donations</option>
        <option value="Supplies">Supplies</option>
        <option value="Maintenance">Maintenance</option>
        <option value="Salaries">Salaries</option>
      </select>
    </div>
    <div class="filter-group">
      <label>Date Range</label>
      <div class="date-range">
        <input type="date" [(ngModel)]="filters.startDate" (change)="applyFilters()" placeholder="Start">
        <span>to</span>
        <input type="date" [(ngModel)]="filters.endDate" (change)="applyFilters()" placeholder="End">
      </div>
    </div>
    <div class="filter-group">
      <label>&nbsp;</label>
      <button class="btn-secondary" (click)="resetFilters()">Reset</button>
    </div>
  </div>

  <!-- TRANSACTIONS TABLE -->
  <div class="card">
    <div class="card-header">
      <h3>Transaction History
        <span style="font-size:12px; font-weight:400; color:rgba(255,255,255,.7); margin-left:8px;">
          {{ filteredTransactions.length }} records
        </span>
      </h3>
      <button class="btn-export" (click)="exportCsv('filtered')" title="Export filtered results">
        <i class="bi bi-download"></i> Export CSV
      </button>
    </div>
    <div class="table-responsive">
      <table class="transactions-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Description</th>
            <th>Category</th>
            <th>Type</th>
            <th>Amount</th>
            <th>Recorded By</th>
          </tr>
        </thead>
        <tbody>
          <!-- \u2705 FIXED: changed t.tx_date to t.transaction_date -->
          <tr *ngFor="let t of paginatedTransactions">
            <td>{{ t.transaction_date | date:'MMM d, y' }}</td>
            <td>{{ t.description }}</td>
            <td>{{ t.category }}</td>
            <td><span class="badge" [class.income]="t.type === 'income'" [class.expense]="t.type === 'expense'">{{ t.type }}</span></td>
            <td class="amount" [class.income-text]="t.type === 'income'" [class.expense-text]="t.type === 'expense'">\u20B1{{ t.amount | number }}</td>
            <td>{{ t.recorded_by || 'System' }}</td>
          </tr>
          <tr *ngIf="filteredTransactions.length === 0">
            <td colspan="6" class="empty-state">No transactions found</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="pagination" *ngIf="totalPages > 1">
      <button [disabled]="currentPage === 1" (click)="changePage(currentPage-1)">\u2190 Previous</button>
      <span>Page {{ currentPage }} of {{ totalPages }}</span>
      <button [disabled]="currentPage === totalPages" (click)="changePage(currentPage+1)">Next \u2192</button>
    </div>
  </div>
</div>

`, styles: ['/* src/app/pages/admin/accounting/accounting.css */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #E2E8E6;\n  --text: #0F2018;\n  --text-2: #4B5C55;\n  --text-3: #7B9085;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.accounting {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n}\n@media (min-width: 1600px) {\n  .accounting {\n    padding: 32px 48px;\n  }\n}\n@media (max-width: 768px) {\n  .accounting {\n    padding: 16px;\n  }\n}\n.stats-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 20px;\n  margin-bottom: 28px;\n}\n.stat-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 18px 20px;\n  display: flex;\n  gap: 14px;\n  align-items: center;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  cursor: pointer;\n}\n.stat-card:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.stat-card .stat-icon {\n  width: 48px;\n  height: 48px;\n  background: var(--accent-light);\n  border-radius: var(--r);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 24px;\n  color: var(--accent);\n}\n.stat-card .stat-info {\n  flex: 1;\n}\n.stat-card .stat-info span {\n  font-size: 11px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-3);\n}\n.stat-card .stat-info h2 {\n  font-size: 28px;\n  font-weight: 800;\n  margin: 4px 0 2px;\n  line-height: 1.2;\n}\n.stat-card .stat-info small {\n  font-size: 11px;\n  color: var(--text-2);\n}\n.stat-card.income h2 {\n  color: var(--success);\n}\n.stat-card.expense h2 {\n  color: var(--danger);\n}\n.stat-card.balance h2 {\n  color: var(--primary);\n}\n.stat-card .trend {\n  font-size: 11px;\n}\n.stat-card .trend.positive {\n  color: var(--success);\n}\n.stat-card .trend.negative {\n  color: var(--danger);\n}\n.charts-row {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 24px;\n  margin-bottom: 28px;\n}\n@media (max-width: 768px) {\n  .charts-row {\n    grid-template-columns: 1fr;\n  }\n}\n.card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.card:hover {\n  box-shadow: var(--shadow-md);\n}\n.card .card-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 14px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n}\n.card .card-header h3 {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 700;\n}\n.card .card-header .chart-controls button {\n  background: rgba(255, 255, 255, 0.2);\n  border: none;\n  padding: 4px 12px;\n  border-radius: 20px;\n  margin-left: 8px;\n  font-size: 12px;\n  cursor: pointer;\n  transition: var(--t);\n  color: white;\n}\n.card .card-header .chart-controls button:hover {\n  background: rgba(255, 255, 255, 0.3);\n}\n.card .card-header .chart-controls button.active {\n  background: white;\n  color: var(--primary);\n}\n.card .chart-container {\n  padding: 20px;\n  height: 280px;\n  position: relative;\n}\n.filters-bar {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 16px 24px;\n  margin-bottom: 24px;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 20px;\n  align-items: flex-end;\n  box-shadow: var(--shadow-sm);\n}\n.filters-bar .filter-group {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.filters-bar .filter-group label {\n  font-size: 11px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-3);\n}\n.filters-bar .filter-group select,\n.filters-bar .filter-group input {\n  padding: 8px 12px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  background: var(--card);\n  font-size: 13px;\n  color: var(--text);\n  transition: var(--t);\n}\n:is(.filters-bar .filter-group select, .filters-bar .filter-group input):focus {\n  outline: none;\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.filters-bar .filter-group .date-range {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.filters-bar .filter-group .date-range input {\n  width: 130px;\n}\n.filters-bar .btn-secondary {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  padding: 8px 20px;\n  border-radius: 10px;\n  font-weight: 500;\n  font-size: 13px;\n  cursor: pointer;\n  transition: var(--t);\n  color: var(--text-2);\n  margin-top: 6px;\n}\n.filters-bar .btn-secondary:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--accent);\n}\n.table-responsive {\n  overflow-x: auto;\n}\n.transactions-table {\n  width: 100%;\n  border-collapse: collapse;\n}\n.transactions-table th,\n.transactions-table td {\n  padding: 14px 18px;\n  text-align: left;\n  border-bottom: 1px solid var(--border);\n  font-size: 13px;\n}\n.transactions-table th {\n  background: var(--bg);\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-3);\n  font-size: 11px;\n}\n.transactions-table td {\n  color: var(--text-2);\n}\n.transactions-table .amount {\n  font-weight: 600;\n}\n.transactions-table .amount.income-text {\n  color: var(--success);\n}\n.transactions-table .amount.expense-text {\n  color: var(--danger);\n}\n.transactions-table .badge {\n  display: inline-block;\n  padding: 4px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n}\n.transactions-table .badge.income {\n  background: #DCFCE7;\n  color: #166534;\n}\n.transactions-table .badge.expense {\n  background: #FEF2F2;\n  color: #991B1B;\n}\n.transactions-table .empty-state {\n  text-align: center;\n  padding: 48px;\n  color: var(--text-3);\n  font-size: 14px;\n}\n.pagination {\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  gap: 16px;\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  background: var(--card);\n}\nbutton {\n  background: var(--card);\n  border: 1px solid var(--border);\n  padding: 6px 16px;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n  transition: var(--t);\n  color: var(--text-2);\n}\nbutton:hover:not(:disabled) {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--accent);\n}\nbutton:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\nspan {\n  font-size: 13px;\n  color: var(--text-2);\n}\n.modal {\n  display: none;\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.65);\n  backdrop-filter: blur(4px);\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n  padding: 20px;\n}\n.modal.show {\n  display: flex;\n}\n.modal .modal-dialog {\n  width: 100%;\n  max-width: 650px;\n  max-height: 88vh;\n  overflow-y: auto;\n}\n.modal .modal-content {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  box-shadow: var(--shadow-lg);\n  overflow: hidden;\n}\n.modal .modal-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 18px 24px;\n  border-bottom: 1px solid var(--border);\n}\n.modal .modal-header h3 {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 700;\n  color: var(--text);\n}\n.modal .modal-header .close-btn {\n  background: none;\n  border: none;\n  font-size: 24px;\n  cursor: pointer;\n  color: var(--text-3);\n  transition: var(--t);\n  line-height: 1;\n}\n.modal .modal-header .close-btn:hover {\n  color: var(--text);\n}\n.modal .modal-body {\n  padding: 24px;\n}\n.modal .modal-footer {\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n}\n.form-row {\n  display: flex;\n  gap: 16px;\n  margin-bottom: 16px;\n  flex-wrap: wrap;\n}\n.form-row .form-group {\n  flex: 1;\n  min-width: 140px;\n}\n.form-group label {\n  display: block;\n  font-size: 12px;\n  font-weight: 600;\n  margin-bottom: 6px;\n  color: var(--text-2);\n}\n.form-group .form-control {\n  width: 100%;\n  padding: 8px 12px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  font-size: 13px;\n  transition: var(--t);\n  color: var(--text);\n  background: var(--card);\n}\n.form-group .form-control:focus {\n  outline: none;\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.form-group .radio-group {\n  display: flex;\n  gap: 16px;\n  padding: 6px 0;\n}\n.form-group .radio-group label {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-weight: 400;\n  cursor: pointer;\n  color: var(--text-2);\n}\n.form-group .radio-group label input {\n  accent-color: var(--accent);\n}\n.btn-export {\n  background: rgba(255, 255, 255, .15);\n  color: white;\n  border: 1px solid rgba(255, 255, 255, .3);\n  padding: 8px 16px;\n  border-radius: 10px;\n  font-weight: 600;\n  font-size: 13px;\n  cursor: pointer;\n  transition: 200ms ease;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n.btn-export:hover {\n  background: rgba(255, 255, 255, .25);\n  transform: translateY(-1px);\n}\n.btn-primary {\n  background: var(--primary);\n  color: white;\n  border: none;\n  padding: 8px 20px;\n  border-radius: 10px;\n  font-weight: 600;\n  font-size: 13px;\n  cursor: pointer;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  box-shadow: var(--shadow-sm);\n}\n.btn-primary:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.btn-primary:active {\n  transform: translateY(0);\n}\n.btn-secondary {\n  background: white;\n  border: 1px solid var(--border);\n  color: var(--text-2);\n  padding: 7px 19px;\n  border-radius: 10px;\n  font-weight: 500;\n  font-size: 13px;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-secondary:hover {\n  background: var(--bg);\n  border-color: var(--accent);\n  color: var(--accent);\n}\n@media (max-width: 768px) {\n  .filters-bar {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .filters-bar .filter-group {\n    width: 100%;\n  }\n  .filters-bar .btn-secondary {\n    align-self: flex-start;\n  }\n  .stats-grid {\n    grid-template-columns: 1fr;\n  }\n  .charts-row {\n    grid-template-columns: 1fr;\n  }\n}\n:host {\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #E2E8E6;\n  --text: #0F2018;\n  --text-2: #4B5C55;\n  --text-3: #7B9085;\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,.12);\n}\n.dues-section .card-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.dues-section .card-header h3 {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 15px;\n  font-weight: 700;\n  color: white;\n  margin: 0;\n}\n.dues-section .card-header h3 .record-count {\n  font-size: 11px;\n  font-weight: 400;\n  opacity: .7;\n  margin-left: 4px;\n}\n.dues-section .dues-year-nav {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.dues-section .dues-year-nav .year-label {\n  font-size: 14px;\n  font-weight: 600;\n  color: white;\n  min-width: 40px;\n  text-align: center;\n}\n.dues-section .icon-btn-sm {\n  background: rgba(255, 255, 255, .15);\n  border: none;\n  color: white;\n  width: 28px;\n  height: 28px;\n  border-radius: 6px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 12px;\n  transition: var(--t);\n}\n.dues-section .icon-btn-sm:hover {\n  background: rgba(255, 255, 255, .3);\n}\n.dues-section .dues-loading {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 24px;\n  color: var(--text-2);\n  font-size: 13px;\n}\n.dues-section .spinner-sm {\n  width: 18px;\n  height: 18px;\n  border: 2px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n}\n.dues-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 13px;\n}\n.dues-table thead tr {\n  background: var(--bg);\n  border-bottom: 2px solid var(--border);\n}\n.dues-table th {\n  padding: 10px 16px;\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: .5px;\n  color: var(--text-2);\n  white-space: nowrap;\n}\n.dues-table td {\n  padding: 12px 16px;\n  border-bottom: 1px solid var(--border);\n  color: var(--text);\n  vertical-align: middle;\n}\n.dues-table tbody tr:last-child td {\n  border-bottom: none;\n}\n.dues-table tbody tr:hover {\n  background: var(--bg);\n}\n.dues-table .member-cell {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.dues-table .member-cell strong {\n  font-size: 13px;\n  font-weight: 600;\n}\n.dues-table .member-cell small {\n  font-size: 11px;\n  color: var(--text-3);\n}\n.dues-table .ref-cell {\n  font-family: "Courier New", monospace;\n  font-size: 12px;\n  color: var(--text-2);\n}\n.dues-table .amount-cell.income {\n  font-weight: 700;\n  color: #166534;\n}\n.dues-table .dues-status-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 600;\n}\n.dues-table .dues-status-badge.verified {\n  background: #DCFCE7;\n  color: #166534;\n}\n.dues-table .dues-status-badge.pending {\n  background: #FEF9C3;\n  color: #854D0E;\n}\n.dues-table .dues-status-badge.rejected {\n  background: #FEE2E2;\n  color: #991B1B;\n}\n.dues-table .posted-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 600;\n}\n.dues-table .posted-badge.posted {\n  background: #DCFCE7;\n  color: #166534;\n}\n.dues-table .posted-badge.not-posted {\n  background: #F3F4F6;\n  color: #6B7280;\n}\n.dues-table .empty-state {\n  text-align: center;\n  padding: 48px;\n  color: var(--text-3);\n  font-size: 14px;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=accounting.css.map */\n'] }]
  }], () => [{ type: AccountingService }, { type: DuesService }, { type: ToastService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AccountingComponent, { className: "AccountingComponent", filePath: "app/pages/admin/accounting/accounting.ts", lineNumber: 19 });
})();
export {
  AccountingComponent
};
//# sourceMappingURL=chunk-GF4EIVAV.js.map
