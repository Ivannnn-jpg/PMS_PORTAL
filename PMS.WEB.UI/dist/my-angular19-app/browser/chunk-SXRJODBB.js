import {
  DuesService
} from "./chunk-X7ZB3IBM.js";
import {
  Router,
  RouterLink,
  RouterModule
} from "./chunk-P42OOR57.js";
import "./chunk-ISJUEPJY.js";
import "./chunk-OZNHZY64.js";
import {
  CommonModule,
  Component,
  DatePipe,
  DecimalPipe,
  NgClass,
  NgForOf,
  NgIf,
  TitleCasePipe,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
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
  ɵɵtextInterpolate2
} from "./chunk-NHDL425O.js";
import "./chunk-YP43Q66R.js";

// src/app/pages/accounting/accounting.component.ts
var _c0 = (a0, a1, a2) => ({ "bi-hourglass-split": a0, "bi-exclamation-triangle-fill": a1, "bi-x-circle-fill": a2 });
var _c1 = (a0, a1, a2) => ({ "bi-check-circle-fill": a0, "bi-hourglass-split": a1, "bi-x-circle-fill": a2 });
function AccountingComponent_a_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 12);
    \u0275\u0275element(1, "i", 6);
    \u0275\u0275text(2, " Renew Now ");
    \u0275\u0275elementEnd();
  }
}
function AccountingComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275element(1, "div", 14);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Loading dues information\u2026");
    \u0275\u0275elementEnd()();
  }
}
function AccountingComponent_ng_container_16_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31)(1, "div", 32)(2, "div", 33);
    \u0275\u0275element(3, "i", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 35)(5, "div", 36);
    \u0275\u0275text(6, "Membership Active");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 37);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 38);
    \u0275\u0275element(11, "i", 39);
    \u0275\u0275text(12, " Renewed ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate2("", ctx_r1.currentYear, " dues paid & verified on ", \u0275\u0275pipeBind2(9, 2, ctx_r1.duesData.latest_payment == null ? null : ctx_r1.duesData.latest_payment.verified_at, "MMMM d, yyyy"), "");
  }
}
function AccountingComponent_ng_container_16_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40)(1, "div", 41)(2, "div", 42);
    \u0275\u0275element(3, "i", 43);
    \u0275\u0275text(4, " Transaction Record");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 44);
    \u0275\u0275element(6, "i", 45);
    \u0275\u0275text(7, " Posted to Ledger");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 46)(9, "div", 47)(10, "span", 48);
    \u0275\u0275text(11, "+");
    \u0275\u0275elementEnd();
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 49)(15, "div", 50)(16, "span");
    \u0275\u0275text(17, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "strong");
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 50)(21, "span");
    \u0275\u0275text(22, "Category");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "strong");
    \u0275\u0275element(24, "i", 51);
    \u0275\u0275text(25, " Membership Dues");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 50)(27, "span");
    \u0275\u0275text(28, "Payment Method");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "strong");
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "div", 50)(32, "span");
    \u0275\u0275text(33, "Reference No.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "strong", 52);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 50)(37, "span");
    \u0275\u0275text(38, "Submitted");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "strong");
    \u0275\u0275text(40);
    \u0275\u0275pipe(41, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "div", 50)(43, "span");
    \u0275\u0275text(44, "Verified");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "strong", 53);
    \u0275\u0275element(46, "i", 34);
    \u0275\u0275text(47);
    \u0275\u0275pipe(48, "date");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(49, "div", 54);
    \u0275\u0275element(50, "i", 55);
    \u0275\u0275text(51, " This payment has been recorded in the PMS Pampanga financial ledger under Income > Membership Dues. ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate1("\u20B1", \u0275\u0275pipeBind1(13, 6, ctx_r1.duesData.dues_amount), ".00 ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("", ctx_r1.currentYear, " Membership Dues \u2014 PMS Pampanga");
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate(ctx_r1.methodLabel(ctx_r1.duesData.latest_payment.method));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.duesData.latest_payment.reference_no || "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(41, 8, ctx_r1.duesData.latest_payment.submitted_at, "MMM d, yyyy"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(48, 11, ctx_r1.duesData.latest_payment.verified_at, "MMM d, yyyy"), "");
  }
}
function AccountingComponent_ng_container_16_div_3_a_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 67);
    \u0275\u0275element(1, "i", 6);
    \u0275\u0275text(2, " Renew Now ");
    \u0275\u0275elementEnd();
  }
}
function AccountingComponent_ng_container_16_div_3_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 68);
    \u0275\u0275element(1, "i", 55);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "date");
    \u0275\u0275element(4, "br");
    \u0275\u0275elementStart(5, "small");
    \u0275\u0275text(6, "Admin will verify your payment within 1\u20132 business days.");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" Submitted ", \u0275\u0275pipeBind2(3, 1, ctx_r1.duesData.latest_payment == null ? null : ctx_r1.duesData.latest_payment.submitted_at, "MMM d, yyyy"), "");
  }
}
function AccountingComponent_ng_container_16_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 56)(1, "div", 57)(2, "div", 58);
    \u0275\u0275element(3, "i", 59);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 60)(5, "div", 61);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 62);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 63);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "number");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div", 64);
    \u0275\u0275template(13, AccountingComponent_ng_container_16_div_3_a_13_Template, 3, 0, "a", 65)(14, AccountingComponent_ng_container_16_div_3_div_14_Template, 7, 4, "div", 66);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r1.duesStatusClass);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(9, _c0, ctx_r1.duesData.status === "pending", ctx_r1.duesData.status === "unpaid", ctx_r1.duesData.status === "rejected"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.duesStatusLabel);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r1.duesData.year, " Membership Dues");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u20B1", \u0275\u0275pipeBind1(11, 7, ctx_r1.duesData.dues_amount), ".00");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.canPay);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.duesData.status === "pending");
  }
}
function AccountingComponent_ng_container_16_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 69)(1, "div", 70)(2, "div", 71);
    \u0275\u0275element(3, "i", 72);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 73);
    \u0275\u0275text(5, "GCash");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 74);
    \u0275\u0275text(7, "Send to ");
    \u0275\u0275elementStart(8, "strong");
    \u0275\u0275text(9, "09XX-XXX-XXXX");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "br");
    \u0275\u0275text(11, "Account: PMS Pampanga");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 75)(13, "div", 71);
    \u0275\u0275element(14, "i", 76);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 73);
    \u0275\u0275text(16, "Bank Transfer");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 74);
    \u0275\u0275text(18, "BDO Savings");
    \u0275\u0275element(19, "br");
    \u0275\u0275text(20, "Acc No: ");
    \u0275\u0275elementStart(21, "strong");
    \u0275\u0275text(22, "0012-3456-7890");
    \u0275\u0275elementEnd();
    \u0275\u0275element(23, "br");
    \u0275\u0275text(24, "Account: PMS Pampanga Chapter");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 77)(26, "div", 71);
    \u0275\u0275element(27, "i", 78);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "div", 73);
    \u0275\u0275text(29, "Pay at Office");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "div", 74);
    \u0275\u0275text(31, "Visit the PMS Pampanga Secretariat");
    \u0275\u0275element(32, "br");
    \u0275\u0275text(33, "Mon\u2013Fri, 8AM\u20135PM");
    \u0275\u0275elementEnd()()();
  }
}
function AccountingComponent_ng_container_16_div_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 79);
    \u0275\u0275element(1, "i", 80);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" No payment records for ", ctx_r1.historyYear, ". ");
  }
}
function AccountingComponent_ng_container_16_table_19_tr_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "td");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td", 83);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td");
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "td")(15, "span", 84);
    \u0275\u0275element(16, "i", 59);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "titlecase");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const p_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("row-verified", p_r3.status === "verified");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(p_r3.year);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.methodLabel(p_r3.method));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r3.reference_no || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(10, 10, p_r3.submitted_at, "MMM d, yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(p_r3.verified_at ? \u0275\u0275pipeBind2(13, 13, p_r3.verified_at, "MMM d, yyyy") : "\u2014");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", p_r3.status);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(18, _c1, p_r3.status === "verified", p_r3.status === "pending", p_r3.status === "rejected"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", p_r3.status === "verified" ? "Successful" : p_r3.status === "pending" ? "Processing" : \u0275\u0275pipeBind1(18, 16, p_r3.status), " ");
  }
}
function AccountingComponent_ng_container_16_table_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 81)(1, "thead")(2, "tr")(3, "th");
    \u0275\u0275text(4, "Year");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "th");
    \u0275\u0275text(6, "Method");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "Reference");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Submitted");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th");
    \u0275\u0275text(12, "Verified");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14, "Status");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "tbody");
    \u0275\u0275template(16, AccountingComponent_ng_container_16_table_19_tr_16_Template, 19, 22, "tr", 82);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(16);
    \u0275\u0275property("ngForOf", ctx_r1.historyForYear);
  }
}
function AccountingComponent_ng_container_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AccountingComponent_ng_container_16_div_1_Template, 13, 5, "div", 15)(2, AccountingComponent_ng_container_16_div_2_Template, 52, 14, "div", 16)(3, AccountingComponent_ng_container_16_div_3_Template, 15, 13, "div", 17)(4, AccountingComponent_ng_container_16_div_4_Template, 34, 0, "div", 18);
    \u0275\u0275elementStart(5, "div", 19)(6, "div", 20)(7, "h3");
    \u0275\u0275element(8, "i", 21);
    \u0275\u0275text(9, " Renewal History");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 22)(11, "button", 23);
    \u0275\u0275listener("click", function AccountingComponent_ng_container_16_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.prevHistoryYear());
    });
    \u0275\u0275element(12, "i", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 25);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "button", 26);
    \u0275\u0275listener("click", function AccountingComponent_ng_container_16_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.nextHistoryYear());
    });
    \u0275\u0275element(16, "i", 27);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 28);
    \u0275\u0275template(18, AccountingComponent_ng_container_16_div_18_Template, 3, 1, "div", 29)(19, AccountingComponent_ng_container_16_table_19_Template, 17, 1, "table", 30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.duesData.status === "paid");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.duesData.status === "paid" && ctx_r1.duesData.latest_payment);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.duesData.status !== "paid");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.canPay);
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(ctx_r1.historyYear);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.historyYear >= ctx_r1.currentYear);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.historyForYear.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.historyForYear.length > 0);
  }
}
var AccountingComponent = class _AccountingComponent {
  duesSvc;
  router;
  currentYear = (/* @__PURE__ */ new Date()).getFullYear();
  historyYear = (/* @__PURE__ */ new Date()).getFullYear();
  isDuesLoading = true;
  duesData = null;
  constructor(duesSvc, router) {
    this.duesSvc = duesSvc;
    this.router = router;
  }
  ngOnInit() {
    this.duesSvc.getMyDues().subscribe({
      next: (res) => {
        this.duesData = res.data;
        this.isDuesLoading = false;
      },
      error: () => {
        this.isDuesLoading = false;
      }
    });
  }
  goBack() {
    this.router.navigate(["/member/dashboard"]);
  }
  prevHistoryYear() {
    this.historyYear--;
  }
  nextHistoryYear() {
    if (this.historyYear < this.currentYear)
      this.historyYear++;
  }
  get historyForYear() {
    return this.duesData?.history.filter((p) => p.year === this.historyYear) ?? [];
  }
  get duesStatusClass() {
    const map = { paid: "paid", pending: "pending", unpaid: "unpaid", rejected: "rejected" };
    return map[this.duesData?.status ?? "unpaid"] ?? "unpaid";
  }
  get duesStatusLabel() {
    const map = { paid: "Successful", pending: "Processing", unpaid: "Unpaid", rejected: "Rejected \u2014 Resubmit" };
    return map[this.duesData?.status ?? "unpaid"] ?? "Unpaid";
  }
  get canPay() {
    return this.duesData?.status === "unpaid" || this.duesData?.status === "rejected";
  }
  methodLabel(m) {
    return { gcash: "GCash", bank: "Bank Transfer", cash: "Pay at Office" }[m] ?? m;
  }
  static \u0275fac = function AccountingComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AccountingComponent)(\u0275\u0275directiveInject(DuesService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AccountingComponent, selectors: [["app-accounting"]], decls: 17, vars: 4, consts: [[1, "accounting-page"], [1, "page-header"], [1, "header-left"], [1, "btn-back", 3, "click"], [1, "bi", "bi-arrow-left"], [1, "page-icon"], [1, "bi", "bi-arrow-repeat"], [1, "page-title"], [1, "page-subtitle"], ["routerLink", "/member/pay-dues", "class", "btn-renew-now", 4, "ngIf"], ["class", "loading-state", 4, "ngIf"], [4, "ngIf"], ["routerLink", "/member/pay-dues", 1, "btn-renew-now"], [1, "loading-state"], [1, "spinner"], ["class", "renewal-active-banner", 4, "ngIf"], ["class", "txn-record-card", 4, "ngIf"], ["class", "dues-hero", 3, "ngClass", 4, "ngIf"], ["class", "pay-info-cards", 4, "ngIf"], [1, "card", "history-card"], [1, "card-header"], [1, "bi", "bi-clock-history"], [1, "history-year-nav"], [1, "year-nav-btn", 3, "click"], [1, "bi", "bi-chevron-left"], [1, "history-year-label"], [1, "year-nav-btn", 3, "click", "disabled"], [1, "bi", "bi-chevron-right"], [1, "card-body", "no-padding"], ["class", "empty-row", 4, "ngIf"], ["class", "ledger-table", 4, "ngIf"], [1, "renewal-active-banner"], [1, "rab-left"], [1, "rab-icon"], [1, "bi", "bi-patch-check-fill"], [1, "rab-info"], [1, "rab-title"], [1, "rab-sub"], [1, "rab-badge"], [1, "bi", "bi-shield-check"], [1, "txn-record-card"], [1, "txn-record-header"], [1, "txr-label"], [1, "bi", "bi-receipt"], [1, "txr-badge", "verified"], [1, "bi", "bi-check-circle-fill"], [1, "txn-record-body"], [1, "txr-amount"], [1, "txr-sign"], [1, "txr-rows"], [1, "txr-row"], [1, "bi", "bi-tag-fill"], [1, "mono-val"], [1, "verified-val"], [1, "txn-record-footer"], [1, "bi", "bi-info-circle"], [1, "dues-hero", 3, "ngClass"], [1, "dh-left"], [1, "dh-icon"], [1, "bi", 3, "ngClass"], [1, "dh-info"], [1, "dh-status-label"], [1, "dh-year"], [1, "dh-amount"], [1, "dh-right"], ["routerLink", "/member/pay-dues", "class", "btn-pay", 4, "ngIf"], ["class", "dh-pending-note", 4, "ngIf"], ["routerLink", "/member/pay-dues", 1, "btn-pay"], [1, "dh-pending-note"], [1, "pay-info-cards"], [1, "pic-card", "gcash"], [1, "pic-icon"], [1, "bi", "bi-phone-fill"], [1, "pic-label"], [1, "pic-detail"], [1, "pic-card", "bank"], [1, "bi", "bi-bank2"], [1, "pic-card", "cash"], [1, "bi", "bi-buildings-fill"], [1, "empty-row"], [1, "bi", "bi-inbox"], [1, "ledger-table"], [3, "row-verified", 4, "ngFor", "ngForOf"], [1, "ref-cell"], [1, "status-badge", 3, "ngClass"]], template: function AccountingComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275elementContainerStart(1);
      \u0275\u0275elementStart(2, "div", 1)(3, "div", 2)(4, "button", 3);
      \u0275\u0275listener("click", function AccountingComponent_Template_button_click_4_listener() {
        return ctx.goBack();
      });
      \u0275\u0275element(5, "i", 4);
      \u0275\u0275text(6, " Back ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div", 5);
      \u0275\u0275element(8, "i", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "div")(10, "h1", 7);
      \u0275\u0275text(11, "Membership Renewal");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "p", 8);
      \u0275\u0275text(13);
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(14, AccountingComponent_a_14_Template, 3, 0, "a", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275template(15, AccountingComponent_div_15_Template, 4, 0, "div", 10)(16, AccountingComponent_ng_container_16_Template, 20, 8, "ng-container", 11);
      \u0275\u0275elementContainerEnd();
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(13);
      \u0275\u0275textInterpolate1("", ctx.currentYear, " annual dues \u2014 Pampanga Medical Society");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.canPay);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isDuesLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isDuesLoading && ctx.duesData);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DecimalPipe, TitleCasePipe, DatePipe, RouterModule, RouterLink], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #E2E8E6;\n  --text: #0F2018;\n  --text-2: #4B5C55;\n  --text-3: #7B9085;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.accounting-page[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n}\n@media (max-width: 1024px) {\n  .accounting-page[_ngcontent-%COMP%] {\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 768px) {\n  .accounting-page[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.loading-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  min-height: 60vh;\n  gap: 16px;\n  color: var(--text-3);\n  font-size: 14px;\n}\n.loading-state[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border: 3px solid var(--border);\n  border-top-color: var(--primary);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.7s linear infinite;\n  display: inline-block;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 28px;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n.page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .page-icon[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n  background: var(--primary);\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  flex-shrink: 0;\n  box-shadow: var(--shadow-sm);\n}\n.page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .page-title[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 700;\n  margin: 0 0 2px;\n  color: var(--text);\n}\n.page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .page-subtitle[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-3);\n  margin: 0;\n}\n.page-header[_ngcontent-%COMP%]   .header-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.page-header[_ngcontent-%COMP%]   .header-actions[_ngcontent-%COMP%]   .year-selector[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  padding: 6px 10px;\n  box-shadow: var(--shadow-sm);\n}\n.page-header[_ngcontent-%COMP%]   .header-actions[_ngcontent-%COMP%]   .year-selector[_ngcontent-%COMP%]   .year-label[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text);\n  min-width: 48px;\n  text-align: center;\n}\n.page-header[_ngcontent-%COMP%]   .header-actions[_ngcontent-%COMP%]   .year-selector[_ngcontent-%COMP%]   .icon-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  width: 32px;\n  height: 32px;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  color: var(--text-2);\n  transition: var(--t);\n}\n.page-header[_ngcontent-%COMP%]   .header-actions[_ngcontent-%COMP%]   .year-selector[_ngcontent-%COMP%]   .icon-btn[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  color: var(--primary);\n}\n.btn-secondary[_ngcontent-%COMP%] {\n  height: 44px;\n  padding: 0 18px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  color: var(--text-2);\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.btn-secondary[_ngcontent-%COMP%]:hover {\n  border-color: var(--accent);\n  color: var(--primary);\n  box-shadow: var(--shadow-md);\n}\n.stats-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 20px;\n  margin-bottom: 28px;\n}\n@media (max-width: 1024px) {\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 560px) {\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.stat-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 18px 20px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.stat-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.stat-card.income[_ngcontent-%COMP%] {\n  border-left: 4px solid var(--success);\n}\n.stat-card.expense[_ngcontent-%COMP%] {\n  border-left: 4px solid var(--danger);\n}\n.stat-card.balance[_ngcontent-%COMP%] {\n  border-left: 4px solid var(--info);\n}\n.stat-card.dues[_ngcontent-%COMP%] {\n  border-left: 4px solid var(--warning);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-bottom: 4px;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 20px;\n}\n.stat-card.income[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n}\n.stat-card.income[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.stat-card.expense[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n}\n.stat-card.expense[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.stat-card.balance[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  background: #DBEAFE;\n}\n.stat-card.balance[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--info);\n}\n.stat-card.dues[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n}\n.stat-card.dues[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--warning);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-value[_ngcontent-%COMP%] {\n  font-size: 30px;\n  font-weight: 800;\n  color: var(--text);\n  line-height: 1.2;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-value.positive[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-value.negative[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-2);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-sub[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-3);\n}\n.two-column-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 24px;\n  margin-bottom: 24px;\n}\n@media (max-width: 900px) {\n  .two-column-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  margin-bottom: 24px;\n  overflow: hidden;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 16px 20px;\n  border-bottom: 1px solid var(--border);\n  flex-wrap: wrap;\n  gap: 10px;\n  background: var(--card);\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  margin: 0;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--text);\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 16px;\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .badge-outline[_ngcontent-%COMP%] {\n  background: var(--bg);\n  padding: 4px 12px;\n  border-radius: 20px;\n  font-size: 11px;\n  color: var(--text-3);\n  border: 1px solid var(--border);\n}\n.card[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%] {\n  padding: 20px;\n}\n.card[_ngcontent-%COMP%]   .card-body.no-padding[_ngcontent-%COMP%] {\n  padding: 0;\n}\n.dues-bar-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  margin-bottom: 10px;\n}\n.dues-bar-row[_ngcontent-%COMP%]   .dues-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-2);\n  min-width: 74px;\n}\n.dues-bar-row[_ngcontent-%COMP%]   .dues-track[_ngcontent-%COMP%] {\n  flex: 1;\n  background: var(--bg);\n  border-radius: 30px;\n  height: 10px;\n  overflow: hidden;\n}\n.dues-bar-row[_ngcontent-%COMP%]   .dues-track[_ngcontent-%COMP%]   .dues-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  background: var(--success);\n  border-radius: 30px;\n  transition: width 0.5s ease;\n}\n.dues-bar-row[_ngcontent-%COMP%]   .dues-pct[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--success);\n  min-width: 44px;\n  text-align: right;\n}\n.dues-detail[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-3);\n  margin-bottom: 14px;\n}\n.dues-legend[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 20px;\n}\n.dues-legend[_ngcontent-%COMP%]   .legend-item[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-3);\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.dues-legend[_ngcontent-%COMP%]   .legend-item.paid[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.dues-legend[_ngcontent-%COMP%]   .legend-item.unpaid[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.chart-bars[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: flex-end;\n  gap: 48px;\n  padding: 12px 0 8px;\n  height: 160px;\n}\n.chart-bars[_ngcontent-%COMP%]   .chart-bar[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  flex: 1;\n  max-width: 80px;\n}\n.chart-bars[_ngcontent-%COMP%]   .chart-bar[_ngcontent-%COMP%]   .bar-fill[_ngcontent-%COMP%] {\n  width: 52px;\n  border-radius: 8px 8px 0 0;\n  min-height: 4px;\n  transition: height 0.5s cubic-bezier(0.2, 0.9, 0.4, 1.1);\n}\n.chart-bars[_ngcontent-%COMP%]   .chart-bar[_ngcontent-%COMP%]   .bar-label[_ngcontent-%COMP%] {\n  margin-top: 10px;\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--text-2);\n  text-align: center;\n  line-height: 1.4;\n}\n.chart-bars[_ngcontent-%COMP%]   .chart-bar.income-bar[_ngcontent-%COMP%]   .bar-fill[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      180deg,\n      #4ADE80,\n      var(--success));\n}\n.chart-bars[_ngcontent-%COMP%]   .chart-bar.expense-bar[_ngcontent-%COMP%]   .bar-fill[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      180deg,\n      #F87171,\n      var(--danger));\n}\n.ledger-controls[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.ledger-controls[_ngcontent-%COMP%]   .ledger-tabs[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 3px;\n  background: var(--bg);\n  padding: 3px;\n  border-radius: 30px;\n  border: 1px solid var(--border);\n}\n.ledger-controls[_ngcontent-%COMP%]   .ledger-tabs[_ngcontent-%COMP%]   .tab-sm[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  height: 32px;\n  padding: 0 14px;\n  font-size: 12px;\n  font-weight: 600;\n  border-radius: 30px;\n  cursor: pointer;\n  transition: var(--t);\n  color: var(--text-2);\n}\n.ledger-controls[_ngcontent-%COMP%]   .ledger-tabs[_ngcontent-%COMP%]   .tab-sm.active[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n}\n.ledger-controls[_ngcontent-%COMP%]   .ledger-tabs[_ngcontent-%COMP%]   .tab-sm[_ngcontent-%COMP%]:hover:not(.active) {\n  background: var(--accent-light);\n  color: var(--primary);\n}\n.ledger-controls[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 30px;\n  padding: 0 12px;\n  height: 36px;\n  transition: var(--t);\n}\n.ledger-controls[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]:focus-within {\n  border-color: var(--accent);\n}\n.ledger-controls[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--text-3);\n  font-size: 12px;\n}\n.ledger-controls[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  border: none;\n  background: none;\n  outline: none;\n  font-size: 12px;\n  width: 150px;\n  color: var(--text);\n}\n.ledger-controls[_ngcontent-%COMP%]   .filter-select[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 30px;\n  padding: 0 12px;\n  height: 36px;\n  font-size: 12px;\n  color: var(--text-2);\n  outline: none;\n  cursor: pointer;\n}\n.ledger-controls[_ngcontent-%COMP%]   .filter-select[_ngcontent-%COMP%]:focus {\n  border-color: var(--accent);\n}\n.table-responsive[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.ledger-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  min-width: 600px;\n}\n.ledger-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-3);\n  padding: 12px 16px;\n  text-align: left;\n  background: var(--bg);\n  border-bottom: 1px solid var(--border);\n}\n.ledger-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 14px 16px;\n  font-size: 13px;\n  color: var(--text-2);\n  border-bottom: 1px solid var(--border);\n  vertical-align: middle;\n}\n.ledger-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\n  border-bottom: none;\n}\n.ledger-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover   td[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n}\n.ledger-table[_ngcontent-%COMP%]   .cat-badge[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  color: var(--accent);\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 600;\n}\n.ledger-table[_ngcontent-%COMP%]   .type-badge[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  padding: 3px 10px;\n  border-radius: 20px;\n}\n.ledger-table[_ngcontent-%COMP%]   .type-badge.income[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.ledger-table[_ngcontent-%COMP%]   .type-badge.expense[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.ledger-table[_ngcontent-%COMP%]   .amount-cell[_ngcontent-%COMP%] {\n  font-weight: 700;\n  font-size: 13px;\n}\n.ledger-table[_ngcontent-%COMP%]   .amount-cell.income[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.ledger-table[_ngcontent-%COMP%]   .amount-cell.expense[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.ledger-table[_ngcontent-%COMP%]   .ref-cell[_ngcontent-%COMP%] {\n  font-family: monospace;\n  font-size: 11px;\n  color: var(--text-3);\n}\n.ledger-table[_ngcontent-%COMP%]   .empty-row[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 48px;\n  color: var(--text-3);\n  font-size: 14px;\n}\n.dues-hero[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 24px;\n  padding: 28px 32px;\n  border-radius: var(--r-lg);\n  margin-bottom: 24px;\n  border: 2px solid transparent;\n  flex-wrap: wrap;\n}\n.dues-hero.paid[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  border-color: #86EFAC;\n}\n.dues-hero.pending[_ngcontent-%COMP%] {\n  background: #FEF9C3;\n  border-color: #FDE047;\n}\n.dues-hero.unpaid[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  border-color: #FCA5A5;\n}\n.dues-hero.rejected[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  border-color: #FCA5A5;\n}\n.dues-hero[_ngcontent-%COMP%]   .dh-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n}\n.dues-hero[_ngcontent-%COMP%]   .dh-icon[_ngcontent-%COMP%] {\n  width: 64px;\n  height: 64px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 28px;\n  flex-shrink: 0;\n  background: rgba(255, 255, 255, 0.6);\n}\n.paid[_ngcontent-%COMP%]   .dues-hero[_ngcontent-%COMP%]   .dh-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.pending[_ngcontent-%COMP%]   .dues-hero[_ngcontent-%COMP%]   .dh-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--warning);\n}\n.unpaid[_ngcontent-%COMP%]   .dues-hero[_ngcontent-%COMP%]   .dh-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.rejected[_ngcontent-%COMP%]   .dues-hero[_ngcontent-%COMP%]   .dh-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.dues-hero[_ngcontent-%COMP%]   .dh-status-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  margin-bottom: 2px;\n}\n.paid[_ngcontent-%COMP%]   .dues-hero[_ngcontent-%COMP%]   .dh-status-label[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.pending[_ngcontent-%COMP%]   .dues-hero[_ngcontent-%COMP%]   .dh-status-label[_ngcontent-%COMP%] {\n  color: var(--warning);\n}\n.unpaid[_ngcontent-%COMP%]   .dues-hero[_ngcontent-%COMP%]   .dh-status-label[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.rejected[_ngcontent-%COMP%]   .dues-hero[_ngcontent-%COMP%]   .dh-status-label[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.dues-hero[_ngcontent-%COMP%]   .dh-year[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--text);\n  margin-bottom: 2px;\n}\n.dues-hero[_ngcontent-%COMP%]   .dh-amount[_ngcontent-%COMP%] {\n  font-size: 26px;\n  font-weight: 800;\n  color: var(--text);\n}\n.dues-hero[_ngcontent-%COMP%]   .dh-right[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 8px;\n}\n.dues-hero[_ngcontent-%COMP%]   .dh-verified[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--success);\n}\n.dues-hero[_ngcontent-%COMP%]   .dh-verified[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.dues-hero[_ngcontent-%COMP%]   .dh-pending-note[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #92400E;\n  text-align: right;\n}\n.dues-hero[_ngcontent-%COMP%]   .dh-pending-note[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 4px;\n}\n.dues-hero[_ngcontent-%COMP%]   .dh-pending-note[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #A16207;\n}\n.btn-pay[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: #fff;\n  border: none;\n  border-radius: 30px;\n  padding: 12px 28px;\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  transition: var(--t);\n  white-space: nowrap;\n}\n.btn-pay[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n}\n.btn-pay[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n.pay-info-cards[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n  margin-bottom: 24px;\n}\n@media (max-width: 768px) {\n  .pay-info-cards[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.pic-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  padding: 20px;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 8px;\n  transition: var(--t);\n}\n.pic-card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n  transform: translateY(-2px);\n}\n.pic-card[_ngcontent-%COMP%]   .pic-icon[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 20px;\n  margin-bottom: 4px;\n}\n.pic-card[_ngcontent-%COMP%]   .pic-label[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text);\n}\n.pic-card[_ngcontent-%COMP%]   .pic-detail[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-2);\n  line-height: 1.6;\n}\n.pic-card.gcash[_ngcontent-%COMP%]   .pic-icon[_ngcontent-%COMP%] {\n  background: #F0FDF4;\n  color: #16A34A;\n}\n.pic-card.bank[_ngcontent-%COMP%]   .pic-icon[_ngcontent-%COMP%] {\n  background: #EFF6FF;\n  color: #2563EB;\n}\n.pic-card.cash[_ngcontent-%COMP%]   .pic-icon[_ngcontent-%COMP%] {\n  background: #FFF7ED;\n  color: #D97706;\n}\n.history-card[_ngcontent-%COMP%]   .empty-row[_ngcontent-%COMP%] {\n  padding: 36px;\n  text-align: center;\n  color: var(--text-3);\n  font-size: 14px;\n}\n.history-card[_ngcontent-%COMP%]   .empty-row[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 6px;\n}\n.history-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n}\n.history-card[_ngcontent-%COMP%]   .history-year-nav[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.history-card[_ngcontent-%COMP%]   .history-year-nav[_ngcontent-%COMP%]   .history-year-label[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: white;\n  min-width: 36px;\n  text-align: center;\n}\n.history-card[_ngcontent-%COMP%]   .history-year-nav[_ngcontent-%COMP%]   .year-nav-btn[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.15);\n  border: none;\n  color: white;\n  width: 28px;\n  height: 28px;\n  border-radius: 7px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 12px;\n  transition: var(--t);\n}\n.history-card[_ngcontent-%COMP%]   .history-year-nav[_ngcontent-%COMP%]   .year-nav-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: rgba(255, 255, 255, 0.3);\n}\n.history-card[_ngcontent-%COMP%]   .history-year-nav[_ngcontent-%COMP%]   .year-nav-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.35;\n  cursor: not-allowed;\n}\n.btn-back[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  background: white;\n  border: 1px solid var(--border);\n  color: var(--text-2);\n  padding: 6px 14px;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n  transition: var(--t);\n  text-decoration: none;\n}\n.btn-back[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--accent);\n}\n.status-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 11px;\n  font-weight: 700;\n  padding: 3px 10px;\n  border-radius: 20px;\n}\n.status-badge.verified[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.status-badge.pending[_ngcontent-%COMP%] {\n  background: #FEF9C3;\n  color: #A16207;\n}\n.status-badge.rejected[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 16px;\n  animation: _ngcontent-%COMP%_fadeIn 0.15s ease;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n.modal-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  width: 100%;\n  max-width: 520px;\n  box-shadow: var(--shadow-lg);\n  overflow: hidden;\n  animation: _ngcontent-%COMP%_slideUp 0.2s ease;\n}\n.modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 20px 24px;\n  border-bottom: 1px solid var(--border);\n}\n.modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  color: var(--text);\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin: 0;\n}\n.modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n}\n.modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: var(--text-3);\n  cursor: pointer;\n  font-size: 16px;\n  padding: 4px;\n  border-radius: 8px;\n  transition: var(--t);\n}\n.modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]:hover {\n  background: var(--bg);\n  color: var(--text);\n}\n.modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%] {\n  padding: 24px;\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n}\n.modal-card[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%] {\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n}\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.pay-amount-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  background: var(--accent-light);\n  padding: 14px 18px;\n  border-radius: var(--r);\n}\n.pay-amount-row[_ngcontent-%COMP%]   .pay-amount-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-2);\n  font-weight: 600;\n}\n.pay-amount-row[_ngcontent-%COMP%]   .pay-amount-val[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--primary);\n}\n.method-group[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 12px;\n}\n.method-card[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  padding: 16px 12px;\n  border: 2px solid var(--border);\n  border-radius: var(--r);\n  cursor: pointer;\n  transition: var(--t);\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-2);\n  background: var(--card);\n}\n.method-card[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 22px;\n  color: var(--text-3);\n  transition: var(--t);\n}\n.method-card[_ngcontent-%COMP%]:hover {\n  border-color: var(--accent);\n}\n.method-card.selected[_ngcontent-%COMP%] {\n  border-color: var(--primary);\n  background: var(--accent-light);\n  color: var(--primary);\n}\n.method-card.selected[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--primary);\n}\n.method-card[_ngcontent-%COMP%]   .method-check[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 8px;\n  right: 8px;\n  color: var(--primary);\n  font-size: 14px;\n}\n.form-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text);\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   .req[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   .opt[_ngcontent-%COMP%] {\n  color: var(--text-3);\n  font-weight: 400;\n}\n.form-group[_ngcontent-%COMP%]   .form-hint[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-3);\n}\n.form-input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 10px 14px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  font-size: 13px;\n  color: var(--text);\n  outline: none;\n  transition: var(--t);\n  font-family: inherit;\n  resize: vertical;\n  box-sizing: border-box;\n}\n.form-input[_ngcontent-%COMP%]:focus {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.1);\n}\n.cash-note[_ngcontent-%COMP%] {\n  background: #FFF7ED;\n  border: 1px solid #FED7AA;\n  border-radius: var(--r);\n  padding: 14px 16px;\n  font-size: 12px;\n  color: #92400E;\n  display: flex;\n  gap: 10px;\n  align-items: flex-start;\n}\n.cash-note[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 15px;\n  color: #D97706;\n  margin-top: 1px;\n  flex-shrink: 0;\n}\n.btn-cancel[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-2);\n  border-radius: 30px;\n  padding: 10px 22px;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-cancel[_ngcontent-%COMP%]:hover {\n  background: var(--border);\n}\n.btn-submit-pay[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: #fff;\n  border: none;\n  border-radius: 30px;\n  padding: 10px 24px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  transition: var(--t);\n}\n.btn-submit-pay[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--primary-hover);\n}\n.btn-submit-pay[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.spin[_ngcontent-%COMP%] {\n  display: inline-block;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.admin-tabs-bar[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4px;\n  margin-bottom: 24px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  padding: 6px;\n  width: fit-content;\n  box-shadow: var(--shadow-sm);\n}\n.admin-tabs-bar[_ngcontent-%COMP%]   .admin-tab[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  padding: 9px 18px;\n  border: none;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-2);\n  background: transparent;\n  cursor: pointer;\n  transition: var(--t);\n  white-space: nowrap;\n}\n.admin-tabs-bar[_ngcontent-%COMP%]   .admin-tab[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 15px;\n}\n.admin-tabs-bar[_ngcontent-%COMP%]   .admin-tab[_ngcontent-%COMP%]:hover {\n  background: var(--bg);\n  color: var(--text);\n}\n.admin-tabs-bar[_ngcontent-%COMP%]   .admin-tab.active[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: #fff;\n  box-shadow: var(--shadow-sm);\n}\n.admin-tabs-bar[_ngcontent-%COMP%]   .admin-tab[_ngcontent-%COMP%]   .tab-badge[_ngcontent-%COMP%] {\n  background: #EF4444;\n  color: #fff;\n  font-size: 10px;\n  font-weight: 800;\n  min-width: 18px;\n  height: 18px;\n  border-radius: 9px;\n  padding: 0 5px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.dues-mgmt-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%] {\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.dues-filter-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n  flex-wrap: wrap;\n}\n.dues-filter-row[_ngcontent-%COMP%]   .filter-chip[_ngcontent-%COMP%] {\n  padding: 5px 14px;\n  border-radius: 20px;\n  border: 1px solid var(--border);\n  background: var(--bg);\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-2);\n  cursor: pointer;\n  transition: var(--t);\n}\n.dues-filter-row[_ngcontent-%COMP%]   .filter-chip[_ngcontent-%COMP%]:hover {\n  background: var(--border);\n}\n.dues-filter-row[_ngcontent-%COMP%]   .filter-chip.active[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: #fff;\n  border-color: var(--primary);\n}\n.loading-inline[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 28px 24px;\n  color: var(--text-3);\n  font-size: 13px;\n}\n.loading-inline[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 22px;\n  border-width: 2px;\n}\n.dues-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.dues-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  white-space: nowrap;\n}\n.dues-table[_ngcontent-%COMP%]   .member-cell[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 140px;\n}\n.dues-table[_ngcontent-%COMP%]   .member-cell[_ngcontent-%COMP%]   .mc-name[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text);\n}\n.dues-table[_ngcontent-%COMP%]   .member-cell[_ngcontent-%COMP%]   .mc-email[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-3);\n}\n.dues-table[_ngcontent-%COMP%]   .mono-cell[_ngcontent-%COMP%] {\n  font-family: "Courier New", monospace;\n  font-size: 12px;\n  color: var(--text-2);\n}\n.dues-table[_ngcontent-%COMP%]   .action-btns[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n}\n.dues-table[_ngcontent-%COMP%]   .action-btns[_ngcontent-%COMP%]   .act-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  padding: 5px 12px;\n  border-radius: 20px;\n  border: none;\n  font-size: 11px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n  white-space: nowrap;\n}\n.dues-table[_ngcontent-%COMP%]   .action-btns[_ngcontent-%COMP%]   .act-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.dues-table[_ngcontent-%COMP%]   .action-btns[_ngcontent-%COMP%]   .act-btn.verify[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #15803D;\n}\n.dues-table[_ngcontent-%COMP%]   .action-btns[_ngcontent-%COMP%]   .act-btn.verify[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #BBF7D0;\n}\n.dues-table[_ngcontent-%COMP%]   .action-btns[_ngcontent-%COMP%]   .act-btn.reject[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: #DC2626;\n}\n.dues-table[_ngcontent-%COMP%]   .action-btns[_ngcontent-%COMP%]   .act-btn.reject[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #FECACA;\n}\n.dues-table[_ngcontent-%COMP%]   .no-action-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n}\n.dues-table[_ngcontent-%COMP%]   .no-action-label[_ngcontent-%COMP%]   .text-success[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.dues-table[_ngcontent-%COMP%]   .no-action-label[_ngcontent-%COMP%]   .text-danger[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.btn-renew-now[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 11px 22px;\n  background: var(--primary);\n  color: #fff;\n  border-radius: 30px;\n  font-size: 14px;\n  font-weight: 700;\n  text-decoration: none;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  white-space: nowrap;\n}\n.btn-renew-now[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 15px;\n}\n.btn-renew-now[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.renewal-active-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  padding: 20px 28px;\n  background:\n    linear-gradient(\n      135deg,\n      #14532d 0%,\n      #166534 100%);\n  border-radius: var(--r-lg);\n  margin-bottom: 20px;\n  flex-wrap: wrap;\n}\n.renewal-active-banner[_ngcontent-%COMP%]   .rab-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.renewal-active-banner[_ngcontent-%COMP%]   .rab-icon[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.15);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 26px;\n  color: #86efac;\n  flex-shrink: 0;\n}\n.renewal-active-banner[_ngcontent-%COMP%]   .rab-title[_ngcontent-%COMP%] {\n  font-size: 17px;\n  font-weight: 800;\n  color: white;\n  margin-bottom: 2px;\n}\n.renewal-active-banner[_ngcontent-%COMP%]   .rab-sub[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: rgba(255, 255, 255, 0.65);\n}\n.renewal-active-banner[_ngcontent-%COMP%]   .rab-badge[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 7px 16px;\n  background: rgba(255, 255, 255, 0.15);\n  border: 1px solid rgba(255, 255, 255, 0.25);\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 700;\n  color: #86efac;\n  white-space: nowrap;\n}\n.renewal-active-banner[_ngcontent-%COMP%]   .rab-badge[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n.txn-record-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  margin-bottom: 20px;\n  box-shadow: var(--shadow-sm);\n}\n.txn-record-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 14px 20px;\n  background: #f0fdf4;\n  border-bottom: 1px solid #bbf7d0;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.txn-record-header[_ngcontent-%COMP%]   .txr-label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text);\n}\n.txn-record-header[_ngcontent-%COMP%]   .txr-label[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--success);\n  font-size: 15px;\n}\n.txn-record-header[_ngcontent-%COMP%]   .txr-badge[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 11px;\n  font-weight: 700;\n  padding: 4px 12px;\n  border-radius: 20px;\n}\n.txn-record-header[_ngcontent-%COMP%]   .txr-badge.verified[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: var(--success);\n}\n.txn-record-header[_ngcontent-%COMP%]   .txr-badge.verified[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 12px;\n}\n.txn-record-body[_ngcontent-%COMP%] {\n  padding: 20px;\n}\n.txr-amount[_ngcontent-%COMP%] {\n  font-size: 36px;\n  font-weight: 900;\n  color: var(--success);\n  letter-spacing: -1.5px;\n  margin-bottom: 16px;\n  display: flex;\n  align-items: flex-start;\n  gap: 2px;\n}\n.txr-amount[_ngcontent-%COMP%]   .txr-sign[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 700;\n  margin-top: 6px;\n  color: var(--success);\n}\n.txr-rows[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0;\n}\n.txr-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 9px 0;\n  font-size: 12px;\n  border-bottom: 1px solid var(--border);\n  gap: 12px;\n}\n.txr-row[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.txr-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--text-3);\n  flex-shrink: 0;\n}\n.txr-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--text);\n  font-weight: 600;\n  text-align: right;\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.txr-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--accent);\n}\n.txr-row[_ngcontent-%COMP%]   .mono-val[_ngcontent-%COMP%] {\n  font-family: "Courier New", monospace;\n  font-size: 11px;\n  color: var(--info);\n  letter-spacing: 0.5px;\n}\n.txr-row[_ngcontent-%COMP%]   .verified-val[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.txr-row[_ngcontent-%COMP%]   .verified-val[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 13px;\n}\n.txn-record-footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  padding: 12px 20px;\n  background: #f9fafb;\n  border-top: 1px solid var(--border);\n  font-size: 11px;\n  color: var(--text-3);\n  line-height: 1.5;\n}\n.txn-record-footer[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  margin-top: 1px;\n  flex-shrink: 0;\n}\n.ledger-table[_ngcontent-%COMP%]   tr.row-verified[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background: #f0fdf4;\n}\n.mono-val[_ngcontent-%COMP%] {\n  font-family: "Courier New", monospace;\n  font-size: 11px;\n}\n.ledger-table[_ngcontent-%COMP%]   tr.row-just-posted[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  animation: _ngcontent-%COMP%_rowFlash 4s ease forwards;\n}\n@keyframes _ngcontent-%COMP%_rowFlash {\n  0% {\n    background: #bbf7d0;\n  }\n  20% {\n    background: #dcfce7;\n  }\n  80% {\n    background: #dcfce7;\n  }\n  100% {\n    background: transparent;\n  }\n}\n.just-posted-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  margin-left: 8px;\n  padding: 2px 8px;\n  background: #dcfce7;\n  color: var(--success);\n  border-radius: 20px;\n  font-size: 10px;\n  font-weight: 700;\n  vertical-align: middle;\n  animation: _ngcontent-%COMP%_popIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);\n}\n.just-posted-chip[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 11px;\n}\n@keyframes _ngcontent-%COMP%_popIn {\n  from {\n    transform: scale(0.6);\n    opacity: 0;\n  }\n  to {\n    transform: scale(1);\n    opacity: 1;\n  }\n}\n.ledger-posted-label[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--success);\n}\n.ledger-posted-label[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 13px;\n}\n/*# sourceMappingURL=accounting.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccountingComponent, [{
    type: Component,
    args: [{ selector: "app-accounting", standalone: true, imports: [CommonModule, RouterModule], template: `<div class="accounting-page">

  <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
  <!-- MEMBER VIEW \u2014 My Dues & Payments                               -->
  <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
  <ng-container>

    <div class="page-header">
      <div class="header-left">
        <button class="btn-back" (click)="goBack()">
          <i class="bi bi-arrow-left"></i> Back
        </button>
        <div class="page-icon"><i class="bi bi-arrow-repeat"></i></div>
        <div>
          <h1 class="page-title">Membership Renewal</h1>
          <p class="page-subtitle">{{ currentYear }} annual dues \u2014 Pampanga Medical Society</p>
        </div>
      </div>
      <a routerLink="/member/pay-dues" class="btn-renew-now" *ngIf="canPay">
        <i class="bi bi-arrow-repeat"></i> Renew Now
      </a>
    </div>

    <!-- Loading -->
    <div *ngIf="isDuesLoading" class="loading-state">
      <div class="spinner"></div>
      <p>Loading dues information\u2026</p>
    </div>

    <ng-container *ngIf="!isDuesLoading && duesData">

      <!-- \u2500\u2500 PAID: Renewal Active Banner \u2500\u2500 -->
      <div class="renewal-active-banner" *ngIf="duesData.status === 'paid'">
        <div class="rab-left">
          <div class="rab-icon"><i class="bi bi-patch-check-fill"></i></div>
          <div class="rab-info">
            <div class="rab-title">Membership Active</div>
            <div class="rab-sub">{{ currentYear }} dues paid &amp; verified on {{ duesData.latest_payment?.verified_at | date:'MMMM d, yyyy' }}</div>
          </div>
        </div>
        <div class="rab-badge">
          <i class="bi bi-shield-check"></i> Renewed
        </div>
      </div>

      <!-- \u2500\u2500 PAID: Transaction Record Card \u2500\u2500 -->
      <div class="txn-record-card" *ngIf="duesData.status === 'paid' && duesData.latest_payment">
        <div class="txn-record-header">
          <div class="txr-label"><i class="bi bi-receipt"></i> Transaction Record</div>
          <span class="txr-badge verified"><i class="bi bi-check-circle-fill"></i> Posted to Ledger</span>
        </div>
        <div class="txn-record-body">
          <div class="txr-amount">
            <span class="txr-sign">+</span>\u20B1{{ duesData.dues_amount | number }}.00
          </div>
          <div class="txr-rows">
            <div class="txr-row">
              <span>Description</span>
              <strong>{{ currentYear }} Membership Dues \u2014 PMS Pampanga</strong>
            </div>
            <div class="txr-row">
              <span>Category</span>
              <strong><i class="bi bi-tag-fill"></i> Membership Dues</strong>
            </div>
            <div class="txr-row">
              <span>Payment Method</span>
              <strong>{{ methodLabel(duesData.latest_payment.method) }}</strong>
            </div>
            <div class="txr-row">
              <span>Reference No.</span>
              <strong class="mono-val">{{ duesData.latest_payment.reference_no || '\u2014' }}</strong>
            </div>
            <div class="txr-row">
              <span>Submitted</span>
              <strong>{{ duesData.latest_payment.submitted_at | date:'MMM d, yyyy' }}</strong>
            </div>
            <div class="txr-row">
              <span>Verified</span>
              <strong class="verified-val"><i class="bi bi-patch-check-fill"></i> {{ duesData.latest_payment.verified_at | date:'MMM d, yyyy' }}</strong>
            </div>
          </div>
        </div>
        <div class="txn-record-footer">
          <i class="bi bi-info-circle"></i>
          This payment has been recorded in the PMS Pampanga financial ledger under Income &gt; Membership Dues.
        </div>
      </div>

      <!-- \u2500\u2500 Status Hero Card (pending / unpaid / rejected) \u2500\u2500 -->
      <div class="dues-hero" [ngClass]="duesStatusClass" *ngIf="duesData.status !== 'paid'">
        <div class="dh-left">
          <div class="dh-icon">
            <i class="bi" [ngClass]="{
              'bi-hourglass-split':            duesData.status === 'pending',
              'bi-exclamation-triangle-fill':  duesData.status === 'unpaid',
              'bi-x-circle-fill':              duesData.status === 'rejected'
            }"></i>
          </div>
          <div class="dh-info">
            <div class="dh-status-label">{{ duesStatusLabel }}</div>
            <div class="dh-year">{{ duesData.year }} Membership Dues</div>
            <div class="dh-amount">\u20B1{{ duesData.dues_amount | number }}.00</div>
          </div>
        </div>
        <div class="dh-right">
          <a routerLink="/member/pay-dues" class="btn-pay" *ngIf="canPay">
            <i class="bi bi-arrow-repeat"></i> Renew Now
          </a>
          <div class="dh-pending-note" *ngIf="duesData.status === 'pending'">
            <i class="bi bi-info-circle"></i>
            Submitted {{ duesData.latest_payment?.submitted_at | date:'MMM d, yyyy' }}<br>
            <small>Admin will verify your payment within 1\u20132 business days.</small>
          </div>
        </div>
      </div>

      <!-- \u2500\u2500 Payment Instructions (only when can pay) \u2500\u2500 -->
      <div class="pay-info-cards" *ngIf="canPay">
        <div class="pic-card gcash">
          <div class="pic-icon"><i class="bi bi-phone-fill"></i></div>
          <div class="pic-label">GCash</div>
          <div class="pic-detail">Send to <strong>09XX-XXX-XXXX</strong><br>Account: PMS Pampanga</div>
        </div>
        <div class="pic-card bank">
          <div class="pic-icon"><i class="bi bi-bank2"></i></div>
          <div class="pic-label">Bank Transfer</div>
          <div class="pic-detail">BDO Savings<br>Acc No: <strong>0012-3456-7890</strong><br>Account: PMS Pampanga Chapter</div>
        </div>
        <div class="pic-card cash">
          <div class="pic-icon"><i class="bi bi-buildings-fill"></i></div>
          <div class="pic-label">Pay at Office</div>
          <div class="pic-detail">Visit the PMS Pampanga Secretariat<br>Mon\u2013Fri, 8AM\u20135PM</div>
        </div>
      </div>

      <!-- \u2500\u2500 Payment History \u2500\u2500 -->
      <div class="card history-card">
        <div class="card-header">
          <h3><i class="bi bi-clock-history"></i> Renewal History</h3>
          <div class="history-year-nav">
            <button class="year-nav-btn" (click)="prevHistoryYear()">
              <i class="bi bi-chevron-left"></i>
            </button>
            <span class="history-year-label">{{ historyYear }}</span>
            <button class="year-nav-btn" (click)="nextHistoryYear()" [disabled]="historyYear >= currentYear">
              <i class="bi bi-chevron-right"></i>
            </button>
          </div>
        </div>
        <div class="card-body no-padding">
          <div class="empty-row" *ngIf="historyForYear.length === 0">
            <i class="bi bi-inbox"></i> No payment records for {{ historyYear }}.
          </div>
          <table class="ledger-table" *ngIf="historyForYear.length > 0">
            <thead>
              <tr><th>Year</th><th>Method</th><th>Reference</th><th>Submitted</th><th>Verified</th><th>Status</th></tr>
            </thead>
            <tbody>
              <tr *ngFor="let p of historyForYear" [class.row-verified]="p.status === 'verified'">
                <td><strong>{{ p.year }}</strong></td>
                <td>{{ methodLabel(p.method) }}</td>
                <td class="ref-cell">{{ p.reference_no || '\u2014' }}</td>
                <td>{{ p.submitted_at | date:'MMM d, yyyy' }}</td>
                <td>{{ p.verified_at ? (p.verified_at | date:'MMM d, yyyy') : '\u2014' }}</td>
                <td>
                  <span class="status-badge" [ngClass]="p.status">
                    <i class="bi" [ngClass]="{
                      'bi-check-circle-fill': p.status === 'verified',
                      'bi-hourglass-split':   p.status === 'pending',
                      'bi-x-circle-fill':     p.status === 'rejected'
                    }"></i>
                    {{ p.status === 'verified' ? 'Successful' : p.status === 'pending' ? 'Processing' : (p.status | titlecase) }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </ng-container>


  </ng-container>

</div>
`, styles: ['/* src/app/pages/accounting/accounting.component.scss */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #E2E8E6;\n  --text: #0F2018;\n  --text-2: #4B5C55;\n  --text-3: #7B9085;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.accounting-page {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n}\n@media (max-width: 1024px) {\n  .accounting-page {\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 768px) {\n  .accounting-page {\n    padding: 16px;\n  }\n}\n.loading-state {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  min-height: 60vh;\n  gap: 16px;\n  color: var(--text-3);\n  font-size: 14px;\n}\n.loading-state .spinner {\n  width: 36px;\n  height: 36px;\n  border: 3px solid var(--border);\n  border-top-color: var(--primary);\n  border-radius: 50%;\n  animation: spin 0.7s linear infinite;\n  display: inline-block;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.page-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 28px;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n.page-header .header-left {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.page-header .header-left .page-icon {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n  background: var(--primary);\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  flex-shrink: 0;\n  box-shadow: var(--shadow-sm);\n}\n.page-header .header-left .page-title {\n  font-size: 24px;\n  font-weight: 700;\n  margin: 0 0 2px;\n  color: var(--text);\n}\n.page-header .header-left .page-subtitle {\n  font-size: 13px;\n  color: var(--text-3);\n  margin: 0;\n}\n.page-header .header-actions {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.page-header .header-actions .year-selector {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  padding: 6px 10px;\n  box-shadow: var(--shadow-sm);\n}\n.page-header .header-actions .year-selector .year-label {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text);\n  min-width: 48px;\n  text-align: center;\n}\n.page-header .header-actions .year-selector .icon-btn {\n  background: none;\n  border: none;\n  width: 32px;\n  height: 32px;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  color: var(--text-2);\n  transition: var(--t);\n}\n.page-header .header-actions .year-selector .icon-btn:hover {\n  background: var(--accent-light);\n  color: var(--primary);\n}\n.btn-secondary {\n  height: 44px;\n  padding: 0 18px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  color: var(--text-2);\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.btn-secondary:hover {\n  border-color: var(--accent);\n  color: var(--primary);\n  box-shadow: var(--shadow-md);\n}\n.stats-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 20px;\n  margin-bottom: 28px;\n}\n@media (max-width: 1024px) {\n  .stats-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 560px) {\n  .stats-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.stat-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 18px 20px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.stat-card:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.stat-card.income {\n  border-left: 4px solid var(--success);\n}\n.stat-card.expense {\n  border-left: 4px solid var(--danger);\n}\n.stat-card.balance {\n  border-left: 4px solid var(--info);\n}\n.stat-card.dues {\n  border-left: 4px solid var(--warning);\n}\n.stat-card .stat-icon {\n  width: 40px;\n  height: 40px;\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-bottom: 4px;\n}\n.stat-card .stat-icon i {\n  font-size: 20px;\n}\n.stat-card.income .stat-icon {\n  background: #DCFCE7;\n}\n.stat-card.income .stat-icon i {\n  color: var(--success);\n}\n.stat-card.expense .stat-icon {\n  background: #FEE2E2;\n}\n.stat-card.expense .stat-icon i {\n  color: var(--danger);\n}\n.stat-card.balance .stat-icon {\n  background: #DBEAFE;\n}\n.stat-card.balance .stat-icon i {\n  color: var(--info);\n}\n.stat-card.dues .stat-icon {\n  background: #FEF3C7;\n}\n.stat-card.dues .stat-icon i {\n  color: var(--warning);\n}\n.stat-card .stat-value {\n  font-size: 30px;\n  font-weight: 800;\n  color: var(--text);\n  line-height: 1.2;\n}\n.stat-card .stat-value.positive {\n  color: var(--success);\n}\n.stat-card .stat-value.negative {\n  color: var(--danger);\n}\n.stat-card .stat-label {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-2);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.stat-card .stat-sub {\n  font-size: 11px;\n  color: var(--text-3);\n}\n.two-column-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 24px;\n  margin-bottom: 24px;\n}\n@media (max-width: 900px) {\n  .two-column-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  margin-bottom: 24px;\n  overflow: hidden;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.card:hover {\n  box-shadow: var(--shadow-md);\n}\n.card .card-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 16px 20px;\n  border-bottom: 1px solid var(--border);\n  flex-wrap: wrap;\n  gap: 10px;\n  background: var(--card);\n}\n.card .card-header h3 {\n  font-size: 14px;\n  font-weight: 700;\n  margin: 0;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--text);\n}\n.card .card-header h3 i {\n  color: var(--accent);\n  font-size: 16px;\n}\n.card .card-header .badge-outline {\n  background: var(--bg);\n  padding: 4px 12px;\n  border-radius: 20px;\n  font-size: 11px;\n  color: var(--text-3);\n  border: 1px solid var(--border);\n}\n.card .card-body {\n  padding: 20px;\n}\n.card .card-body.no-padding {\n  padding: 0;\n}\n.dues-bar-row {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  margin-bottom: 10px;\n}\n.dues-bar-row .dues-label {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-2);\n  min-width: 74px;\n}\n.dues-bar-row .dues-track {\n  flex: 1;\n  background: var(--bg);\n  border-radius: 30px;\n  height: 10px;\n  overflow: hidden;\n}\n.dues-bar-row .dues-track .dues-fill {\n  height: 100%;\n  background: var(--success);\n  border-radius: 30px;\n  transition: width 0.5s ease;\n}\n.dues-bar-row .dues-pct {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--success);\n  min-width: 44px;\n  text-align: right;\n}\n.dues-detail {\n  font-size: 12px;\n  color: var(--text-3);\n  margin-bottom: 14px;\n}\n.dues-legend {\n  display: flex;\n  gap: 20px;\n}\n.dues-legend .legend-item {\n  font-size: 12px;\n  color: var(--text-3);\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.dues-legend .legend-item.paid i {\n  color: var(--success);\n}\n.dues-legend .legend-item.unpaid i {\n  color: var(--danger);\n}\n.chart-bars {\n  display: flex;\n  justify-content: center;\n  align-items: flex-end;\n  gap: 48px;\n  padding: 12px 0 8px;\n  height: 160px;\n}\n.chart-bars .chart-bar {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  flex: 1;\n  max-width: 80px;\n}\n.chart-bars .chart-bar .bar-fill {\n  width: 52px;\n  border-radius: 8px 8px 0 0;\n  min-height: 4px;\n  transition: height 0.5s cubic-bezier(0.2, 0.9, 0.4, 1.1);\n}\n.chart-bars .chart-bar .bar-label {\n  margin-top: 10px;\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--text-2);\n  text-align: center;\n  line-height: 1.4;\n}\n.chart-bars .chart-bar.income-bar .bar-fill {\n  background:\n    linear-gradient(\n      180deg,\n      #4ADE80,\n      var(--success));\n}\n.chart-bars .chart-bar.expense-bar .bar-fill {\n  background:\n    linear-gradient(\n      180deg,\n      #F87171,\n      var(--danger));\n}\n.ledger-controls {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.ledger-controls .ledger-tabs {\n  display: flex;\n  gap: 3px;\n  background: var(--bg);\n  padding: 3px;\n  border-radius: 30px;\n  border: 1px solid var(--border);\n}\n.ledger-controls .ledger-tabs .tab-sm {\n  background: none;\n  border: none;\n  height: 32px;\n  padding: 0 14px;\n  font-size: 12px;\n  font-weight: 600;\n  border-radius: 30px;\n  cursor: pointer;\n  transition: var(--t);\n  color: var(--text-2);\n}\n.ledger-controls .ledger-tabs .tab-sm.active {\n  background: var(--primary);\n  color: white;\n}\n.ledger-controls .ledger-tabs .tab-sm:hover:not(.active) {\n  background: var(--accent-light);\n  color: var(--primary);\n}\n.ledger-controls .search-box {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 30px;\n  padding: 0 12px;\n  height: 36px;\n  transition: var(--t);\n}\n.ledger-controls .search-box:focus-within {\n  border-color: var(--accent);\n}\n.ledger-controls .search-box i {\n  color: var(--text-3);\n  font-size: 12px;\n}\n.ledger-controls .search-box input {\n  border: none;\n  background: none;\n  outline: none;\n  font-size: 12px;\n  width: 150px;\n  color: var(--text);\n}\n.ledger-controls .filter-select {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 30px;\n  padding: 0 12px;\n  height: 36px;\n  font-size: 12px;\n  color: var(--text-2);\n  outline: none;\n  cursor: pointer;\n}\n.ledger-controls .filter-select:focus {\n  border-color: var(--accent);\n}\n.table-responsive {\n  overflow-x: auto;\n}\n.ledger-table {\n  width: 100%;\n  border-collapse: collapse;\n  min-width: 600px;\n}\n.ledger-table th {\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-3);\n  padding: 12px 16px;\n  text-align: left;\n  background: var(--bg);\n  border-bottom: 1px solid var(--border);\n}\n.ledger-table td {\n  padding: 14px 16px;\n  font-size: 13px;\n  color: var(--text-2);\n  border-bottom: 1px solid var(--border);\n  vertical-align: middle;\n}\n.ledger-table tr:last-child td {\n  border-bottom: none;\n}\n.ledger-table tr:hover td {\n  background: var(--accent-light);\n}\n.ledger-table .cat-badge {\n  background: var(--accent-light);\n  color: var(--accent);\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 600;\n}\n.ledger-table .type-badge {\n  font-size: 11px;\n  font-weight: 700;\n  padding: 3px 10px;\n  border-radius: 20px;\n}\n.ledger-table .type-badge.income {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.ledger-table .type-badge.expense {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.ledger-table .amount-cell {\n  font-weight: 700;\n  font-size: 13px;\n}\n.ledger-table .amount-cell.income {\n  color: var(--success);\n}\n.ledger-table .amount-cell.expense {\n  color: var(--danger);\n}\n.ledger-table .ref-cell {\n  font-family: monospace;\n  font-size: 11px;\n  color: var(--text-3);\n}\n.ledger-table .empty-row {\n  text-align: center;\n  padding: 48px;\n  color: var(--text-3);\n  font-size: 14px;\n}\n.dues-hero {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 24px;\n  padding: 28px 32px;\n  border-radius: var(--r-lg);\n  margin-bottom: 24px;\n  border: 2px solid transparent;\n  flex-wrap: wrap;\n}\n.dues-hero.paid {\n  background: #DCFCE7;\n  border-color: #86EFAC;\n}\n.dues-hero.pending {\n  background: #FEF9C3;\n  border-color: #FDE047;\n}\n.dues-hero.unpaid {\n  background: #FEE2E2;\n  border-color: #FCA5A5;\n}\n.dues-hero.rejected {\n  background: #FEE2E2;\n  border-color: #FCA5A5;\n}\n.dues-hero .dh-left {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n}\n.dues-hero .dh-icon {\n  width: 64px;\n  height: 64px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 28px;\n  flex-shrink: 0;\n  background: rgba(255, 255, 255, 0.6);\n}\n.paid .dues-hero .dh-icon i {\n  color: var(--success);\n}\n.pending .dues-hero .dh-icon i {\n  color: var(--warning);\n}\n.unpaid .dues-hero .dh-icon i {\n  color: var(--danger);\n}\n.rejected .dues-hero .dh-icon i {\n  color: var(--danger);\n}\n.dues-hero .dh-status-label {\n  font-size: 13px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  margin-bottom: 2px;\n}\n.paid .dues-hero .dh-status-label {\n  color: var(--success);\n}\n.pending .dues-hero .dh-status-label {\n  color: var(--warning);\n}\n.unpaid .dues-hero .dh-status-label {\n  color: var(--danger);\n}\n.rejected .dues-hero .dh-status-label {\n  color: var(--danger);\n}\n.dues-hero .dh-year {\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--text);\n  margin-bottom: 2px;\n}\n.dues-hero .dh-amount {\n  font-size: 26px;\n  font-weight: 800;\n  color: var(--text);\n}\n.dues-hero .dh-right {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 8px;\n}\n.dues-hero .dh-verified {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--success);\n}\n.dues-hero .dh-verified i {\n  font-size: 18px;\n}\n.dues-hero .dh-pending-note {\n  font-size: 12px;\n  color: #92400E;\n  text-align: right;\n}\n.dues-hero .dh-pending-note i {\n  margin-right: 4px;\n}\n.dues-hero .dh-pending-note small {\n  color: #A16207;\n}\n.btn-pay {\n  background: var(--primary);\n  color: #fff;\n  border: none;\n  border-radius: 30px;\n  padding: 12px 28px;\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  transition: var(--t);\n  white-space: nowrap;\n}\n.btn-pay:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n}\n.btn-pay i {\n  font-size: 16px;\n}\n.pay-info-cards {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n  margin-bottom: 24px;\n}\n@media (max-width: 768px) {\n  .pay-info-cards {\n    grid-template-columns: 1fr;\n  }\n}\n.pic-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  padding: 20px;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 8px;\n  transition: var(--t);\n}\n.pic-card:hover {\n  box-shadow: var(--shadow-md);\n  transform: translateY(-2px);\n}\n.pic-card .pic-icon {\n  width: 44px;\n  height: 44px;\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 20px;\n  margin-bottom: 4px;\n}\n.pic-card .pic-label {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text);\n}\n.pic-card .pic-detail {\n  font-size: 12px;\n  color: var(--text-2);\n  line-height: 1.6;\n}\n.pic-card.gcash .pic-icon {\n  background: #F0FDF4;\n  color: #16A34A;\n}\n.pic-card.bank .pic-icon {\n  background: #EFF6FF;\n  color: #2563EB;\n}\n.pic-card.cash .pic-icon {\n  background: #FFF7ED;\n  color: #D97706;\n}\n.history-card .empty-row {\n  padding: 36px;\n  text-align: center;\n  color: var(--text-3);\n  font-size: 14px;\n}\n.history-card .empty-row i {\n  margin-right: 6px;\n}\n.history-card .card-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n}\n.history-card .history-year-nav {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.history-card .history-year-nav .history-year-label {\n  font-size: 14px;\n  font-weight: 700;\n  color: white;\n  min-width: 36px;\n  text-align: center;\n}\n.history-card .history-year-nav .year-nav-btn {\n  background: rgba(255, 255, 255, 0.15);\n  border: none;\n  color: white;\n  width: 28px;\n  height: 28px;\n  border-radius: 7px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 12px;\n  transition: var(--t);\n}\n.history-card .history-year-nav .year-nav-btn:hover:not(:disabled) {\n  background: rgba(255, 255, 255, 0.3);\n}\n.history-card .history-year-nav .year-nav-btn:disabled {\n  opacity: 0.35;\n  cursor: not-allowed;\n}\n.btn-back {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  background: white;\n  border: 1px solid var(--border);\n  color: var(--text-2);\n  padding: 6px 14px;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n  transition: var(--t);\n  text-decoration: none;\n}\n.btn-back:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--accent);\n}\n.status-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 11px;\n  font-weight: 700;\n  padding: 3px 10px;\n  border-radius: 20px;\n}\n.status-badge.verified {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.status-badge.pending {\n  background: #FEF9C3;\n  color: #A16207;\n}\n.status-badge.rejected {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.modal-overlay {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 16px;\n  animation: fadeIn 0.15s ease;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n.modal-card {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  width: 100%;\n  max-width: 520px;\n  box-shadow: var(--shadow-lg);\n  overflow: hidden;\n  animation: slideUp 0.2s ease;\n}\n.modal-card .modal-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 20px 24px;\n  border-bottom: 1px solid var(--border);\n}\n.modal-card .modal-header h2 {\n  font-size: 16px;\n  font-weight: 700;\n  color: var(--text);\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin: 0;\n}\n.modal-card .modal-header h2 i {\n  color: var(--accent);\n}\n.modal-card .modal-header .close-btn {\n  background: none;\n  border: none;\n  color: var(--text-3);\n  cursor: pointer;\n  font-size: 16px;\n  padding: 4px;\n  border-radius: 8px;\n  transition: var(--t);\n}\n.modal-card .modal-header .close-btn:hover {\n  background: var(--bg);\n  color: var(--text);\n}\n.modal-card .modal-body {\n  padding: 24px;\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n}\n.modal-card .modal-footer {\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n}\n@keyframes slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.pay-amount-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  background: var(--accent-light);\n  padding: 14px 18px;\n  border-radius: var(--r);\n}\n.pay-amount-row .pay-amount-label {\n  font-size: 13px;\n  color: var(--text-2);\n  font-weight: 600;\n}\n.pay-amount-row .pay-amount-val {\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--primary);\n}\n.method-group {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 12px;\n}\n.method-card {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  padding: 16px 12px;\n  border: 2px solid var(--border);\n  border-radius: var(--r);\n  cursor: pointer;\n  transition: var(--t);\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-2);\n  background: var(--card);\n}\n.method-card i {\n  font-size: 22px;\n  color: var(--text-3);\n  transition: var(--t);\n}\n.method-card:hover {\n  border-color: var(--accent);\n}\n.method-card.selected {\n  border-color: var(--primary);\n  background: var(--accent-light);\n  color: var(--primary);\n}\n.method-card.selected i {\n  color: var(--primary);\n}\n.method-card .method-check {\n  position: absolute;\n  top: 8px;\n  right: 8px;\n  color: var(--primary);\n  font-size: 14px;\n}\n.form-group {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.form-group label {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text);\n}\n.form-group label .req {\n  color: var(--danger);\n}\n.form-group label .opt {\n  color: var(--text-3);\n  font-weight: 400;\n}\n.form-group .form-hint {\n  font-size: 11px;\n  color: var(--text-3);\n}\n.form-input {\n  width: 100%;\n  padding: 10px 14px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  font-size: 13px;\n  color: var(--text);\n  outline: none;\n  transition: var(--t);\n  font-family: inherit;\n  resize: vertical;\n  box-sizing: border-box;\n}\n.form-input:focus {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.1);\n}\n.cash-note {\n  background: #FFF7ED;\n  border: 1px solid #FED7AA;\n  border-radius: var(--r);\n  padding: 14px 16px;\n  font-size: 12px;\n  color: #92400E;\n  display: flex;\n  gap: 10px;\n  align-items: flex-start;\n}\n.cash-note i {\n  font-size: 15px;\n  color: #D97706;\n  margin-top: 1px;\n  flex-shrink: 0;\n}\n.btn-cancel {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-2);\n  border-radius: 30px;\n  padding: 10px 22px;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-cancel:hover {\n  background: var(--border);\n}\n.btn-submit-pay {\n  background: var(--primary);\n  color: #fff;\n  border: none;\n  border-radius: 30px;\n  padding: 10px 24px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  transition: var(--t);\n}\n.btn-submit-pay:hover:not(:disabled) {\n  background: var(--primary-hover);\n}\n.btn-submit-pay:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.spin {\n  display: inline-block;\n  animation: spin 0.8s linear infinite;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.admin-tabs-bar {\n  display: flex;\n  gap: 4px;\n  margin-bottom: 24px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  padding: 6px;\n  width: fit-content;\n  box-shadow: var(--shadow-sm);\n}\n.admin-tabs-bar .admin-tab {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  padding: 9px 18px;\n  border: none;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-2);\n  background: transparent;\n  cursor: pointer;\n  transition: var(--t);\n  white-space: nowrap;\n}\n.admin-tabs-bar .admin-tab i {\n  font-size: 15px;\n}\n.admin-tabs-bar .admin-tab:hover {\n  background: var(--bg);\n  color: var(--text);\n}\n.admin-tabs-bar .admin-tab.active {\n  background: var(--primary);\n  color: #fff;\n  box-shadow: var(--shadow-sm);\n}\n.admin-tabs-bar .admin-tab .tab-badge {\n  background: #EF4444;\n  color: #fff;\n  font-size: 10px;\n  font-weight: 800;\n  min-width: 18px;\n  height: 18px;\n  border-radius: 9px;\n  padding: 0 5px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.dues-mgmt-card .card-header {\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.dues-filter-row {\n  display: flex;\n  gap: 6px;\n  flex-wrap: wrap;\n}\n.dues-filter-row .filter-chip {\n  padding: 5px 14px;\n  border-radius: 20px;\n  border: 1px solid var(--border);\n  background: var(--bg);\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-2);\n  cursor: pointer;\n  transition: var(--t);\n}\n.dues-filter-row .filter-chip:hover {\n  background: var(--border);\n}\n.dues-filter-row .filter-chip.active {\n  background: var(--primary);\n  color: #fff;\n  border-color: var(--primary);\n}\n.loading-inline {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 28px 24px;\n  color: var(--text-3);\n  font-size: 13px;\n}\n.loading-inline .spinner {\n  width: 22px;\n  height: 22px;\n  border-width: 2px;\n}\n.dues-table th,\n.dues-table td {\n  white-space: nowrap;\n}\n.dues-table .member-cell {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 140px;\n}\n.dues-table .member-cell .mc-name {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text);\n}\n.dues-table .member-cell .mc-email {\n  font-size: 11px;\n  color: var(--text-3);\n}\n.dues-table .mono-cell {\n  font-family: "Courier New", monospace;\n  font-size: 12px;\n  color: var(--text-2);\n}\n.dues-table .action-btns {\n  display: flex;\n  gap: 6px;\n}\n.dues-table .action-btns .act-btn {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  padding: 5px 12px;\n  border-radius: 20px;\n  border: none;\n  font-size: 11px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n  white-space: nowrap;\n}\n.dues-table .action-btns .act-btn:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.dues-table .action-btns .act-btn.verify {\n  background: #DCFCE7;\n  color: #15803D;\n}\n.dues-table .action-btns .act-btn.verify:hover:not(:disabled) {\n  background: #BBF7D0;\n}\n.dues-table .action-btns .act-btn.reject {\n  background: #FEE2E2;\n  color: #DC2626;\n}\n.dues-table .action-btns .act-btn.reject:hover:not(:disabled) {\n  background: #FECACA;\n}\n.dues-table .no-action-label {\n  font-size: 12px;\n  font-weight: 600;\n}\n.dues-table .no-action-label .text-success {\n  color: var(--success);\n}\n.dues-table .no-action-label .text-danger {\n  color: var(--danger);\n}\n.btn-renew-now {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 11px 22px;\n  background: var(--primary);\n  color: #fff;\n  border-radius: 30px;\n  font-size: 14px;\n  font-weight: 700;\n  text-decoration: none;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  white-space: nowrap;\n}\n.btn-renew-now i {\n  font-size: 15px;\n}\n.btn-renew-now:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.renewal-active-banner {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  padding: 20px 28px;\n  background:\n    linear-gradient(\n      135deg,\n      #14532d 0%,\n      #166534 100%);\n  border-radius: var(--r-lg);\n  margin-bottom: 20px;\n  flex-wrap: wrap;\n}\n.renewal-active-banner .rab-left {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.renewal-active-banner .rab-icon {\n  width: 52px;\n  height: 52px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.15);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 26px;\n  color: #86efac;\n  flex-shrink: 0;\n}\n.renewal-active-banner .rab-title {\n  font-size: 17px;\n  font-weight: 800;\n  color: white;\n  margin-bottom: 2px;\n}\n.renewal-active-banner .rab-sub {\n  font-size: 12px;\n  color: rgba(255, 255, 255, 0.65);\n}\n.renewal-active-banner .rab-badge {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 7px 16px;\n  background: rgba(255, 255, 255, 0.15);\n  border: 1px solid rgba(255, 255, 255, 0.25);\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 700;\n  color: #86efac;\n  white-space: nowrap;\n}\n.renewal-active-banner .rab-badge i {\n  font-size: 14px;\n}\n.txn-record-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  margin-bottom: 20px;\n  box-shadow: var(--shadow-sm);\n}\n.txn-record-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 14px 20px;\n  background: #f0fdf4;\n  border-bottom: 1px solid #bbf7d0;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.txn-record-header .txr-label {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text);\n}\n.txn-record-header .txr-label i {\n  color: var(--success);\n  font-size: 15px;\n}\n.txn-record-header .txr-badge {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 11px;\n  font-weight: 700;\n  padding: 4px 12px;\n  border-radius: 20px;\n}\n.txn-record-header .txr-badge.verified {\n  background: #dcfce7;\n  color: var(--success);\n}\n.txn-record-header .txr-badge.verified i {\n  font-size: 12px;\n}\n.txn-record-body {\n  padding: 20px;\n}\n.txr-amount {\n  font-size: 36px;\n  font-weight: 900;\n  color: var(--success);\n  letter-spacing: -1.5px;\n  margin-bottom: 16px;\n  display: flex;\n  align-items: flex-start;\n  gap: 2px;\n}\n.txr-amount .txr-sign {\n  font-size: 20px;\n  font-weight: 700;\n  margin-top: 6px;\n  color: var(--success);\n}\n.txr-rows {\n  display: flex;\n  flex-direction: column;\n  gap: 0;\n}\n.txr-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 9px 0;\n  font-size: 12px;\n  border-bottom: 1px solid var(--border);\n  gap: 12px;\n}\n.txr-row:last-child {\n  border-bottom: none;\n}\n.txr-row span {\n  color: var(--text-3);\n  flex-shrink: 0;\n}\n.txr-row strong {\n  color: var(--text);\n  font-weight: 600;\n  text-align: right;\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.txr-row strong i {\n  font-size: 12px;\n  color: var(--accent);\n}\n.txr-row .mono-val {\n  font-family: "Courier New", monospace;\n  font-size: 11px;\n  color: var(--info);\n  letter-spacing: 0.5px;\n}\n.txr-row .verified-val {\n  color: var(--success);\n}\n.txr-row .verified-val i {\n  font-size: 13px;\n}\n.txn-record-footer {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  padding: 12px 20px;\n  background: #f9fafb;\n  border-top: 1px solid var(--border);\n  font-size: 11px;\n  color: var(--text-3);\n  line-height: 1.5;\n}\n.txn-record-footer i {\n  color: var(--accent);\n  margin-top: 1px;\n  flex-shrink: 0;\n}\n.ledger-table tr.row-verified td {\n  background: #f0fdf4;\n}\n.mono-val {\n  font-family: "Courier New", monospace;\n  font-size: 11px;\n}\n.ledger-table tr.row-just-posted td {\n  background: #dcfce7;\n  animation: rowFlash 4s ease forwards;\n}\n@keyframes rowFlash {\n  0% {\n    background: #bbf7d0;\n  }\n  20% {\n    background: #dcfce7;\n  }\n  80% {\n    background: #dcfce7;\n  }\n  100% {\n    background: transparent;\n  }\n}\n.just-posted-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  margin-left: 8px;\n  padding: 2px 8px;\n  background: #dcfce7;\n  color: var(--success);\n  border-radius: 20px;\n  font-size: 10px;\n  font-weight: 700;\n  vertical-align: middle;\n  animation: popIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);\n}\n.just-posted-chip i {\n  font-size: 11px;\n}\n@keyframes popIn {\n  from {\n    transform: scale(0.6);\n    opacity: 0;\n  }\n  to {\n    transform: scale(1);\n    opacity: 1;\n  }\n}\n.ledger-posted-label {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--success);\n}\n.ledger-posted-label i {\n  font-size: 13px;\n}\n/*# sourceMappingURL=accounting.component.css.map */\n'] }]
  }], () => [{ type: DuesService }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AccountingComponent, { className: "AccountingComponent", filePath: "app/pages/accounting/accounting.component.ts", lineNumber: 13 });
})();
export {
  AccountingComponent
};
//# sourceMappingURL=chunk-SXRJODBB.js.map
