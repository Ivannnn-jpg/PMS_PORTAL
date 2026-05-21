import {
  ApiService
} from "./chunk-OZO52FZW.js";
import {
  RouterLink,
  RouterModule
} from "./chunk-P42OOR57.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-XKROC2Y7.js";
import "./chunk-ISJUEPJY.js";
import "./chunk-OZNHZY64.js";
import {
  CommonModule,
  Component,
  DatePipe,
  NgForOf,
  NgIf,
  TitleCasePipe,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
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

// src/app/pages/admin/scan-history/scan-history.component.ts
function ScanHistoryComponent_span_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ctx_r0.total, " scan", ctx_r0.total !== 1 ? "s" : "", " recorded ");
  }
}
function ScanHistoryComponent_div_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275element(1, "i", 16);
    \u0275\u0275text(2, " Loading\u2026 ");
    \u0275\u0275elementEnd();
  }
}
function ScanHistoryComponent_div_19_table_1_tr_18_img_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 40);
  }
  if (rf & 2) {
    const log_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", log_r2.photo_url, \u0275\u0275sanitizeUrl)("alt", log_r2.full_name);
  }
}
function ScanHistoryComponent_div_19_table_1_tr_18_span_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const log_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(log_r2.full_name.charAt(0));
  }
}
function ScanHistoryComponent_div_19_table_1_tr_18_small_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const log_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(log_r2.specialty);
  }
}
function ScanHistoryComponent_div_19_table_1_tr_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "div", 23)(3, "div", 24);
    \u0275\u0275template(4, ScanHistoryComponent_div_19_table_1_tr_18_img_4_Template, 1, 2, "img", 25)(5, ScanHistoryComponent_div_19_table_1_tr_18_span_5_Template, 2, 1, "span", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div")(7, "strong");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "small");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, ScanHistoryComponent_div_19_table_1_tr_18_small_11_Template, 2, 1, "small", 27);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "td", 28);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "td")(15, "span", 29);
    \u0275\u0275element(16, "i", 30);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "titlecase");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "td")(20, "div", 31)(21, "div", 32);
    \u0275\u0275element(22, "div", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 34)(24, "span", 35);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "small");
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(28, "td")(29, "span", 36);
    \u0275\u0275element(30, "i", 37);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "td", 38);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "td", 39)(35, "span");
    \u0275\u0275text(36);
    \u0275\u0275pipe(37, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "small");
    \u0275\u0275text(39);
    \u0275\u0275pipe(40, "date");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const log_r2 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", log_r2.photo_url);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !log_r2.photo_url);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(log_r2.full_name || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(log_r2.email);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", log_r2.specialty);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(log_r2.prc_number || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275classMap(ctx_r0.getStatusClass(log_r2.membership_status));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 30, log_r2.membership_status), " ");
    \u0275\u0275advance(5);
    \u0275\u0275classMap(ctx_r0.getComplianceClass(log_r2.compliance_pct));
    \u0275\u0275styleProp("width", log_r2.compliance_pct, "%");
    \u0275\u0275advance(2);
    \u0275\u0275classMap(ctx_r0.getComplianceClass(log_r2.compliance_pct));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", log_r2.compliance_pct, "% ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", log_r2.cpd_earned, " / ", log_r2.cpd_required, " units");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("signed", log_r2.is_signed)("legacy", !log_r2.is_signed);
    \u0275\u0275advance();
    \u0275\u0275classProp("bi-patch-check-fill", log_r2.is_signed)("bi-qr-code", !log_r2.is_signed);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", log_r2.is_signed ? "Signed" : "Legacy", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(log_r2.scanned_by_name || "Admin");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(37, 32, log_r2.scanned_at, "MMM d, y"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(40, 35, log_r2.scanned_at, "h:mm a"));
  }
}
function ScanHistoryComponent_div_19_table_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 21)(1, "thead")(2, "tr")(3, "th");
    \u0275\u0275text(4, "Member");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "th");
    \u0275\u0275text(6, "PRC No.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "CPD Compliance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th");
    \u0275\u0275text(12, "QR Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14, "Scanned By");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th");
    \u0275\u0275text(16, "Date & Time");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "tbody");
    \u0275\u0275template(18, ScanHistoryComponent_div_19_table_1_tr_18_Template, 41, 38, "tr", 22);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(18);
    \u0275\u0275property("ngForOf", ctx_r0.logs);
  }
}
function ScanHistoryComponent_div_19_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275element(1, "i", 43);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("No scan records found", ctx_r0.search ? ' matching "' + ctx_r0.search + '"' : "", ".");
  }
}
function ScanHistoryComponent_div_19_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 44)(1, "button", 45);
    \u0275\u0275listener("click", function ScanHistoryComponent_div_19_div_3_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.changePage(ctx_r0.page - 1));
    });
    \u0275\u0275text(2, "\u2190 Prev");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 45);
    \u0275\u0275listener("click", function ScanHistoryComponent_div_19_div_3_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.changePage(ctx_r0.page + 1));
    });
    \u0275\u0275text(6, "Next \u2192");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.page === 1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("Page ", ctx_r0.page, " of ", ctx_r0.totalPages, "");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.page === ctx_r0.totalPages);
  }
}
function ScanHistoryComponent_div_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275template(1, ScanHistoryComponent_div_19_table_1_Template, 19, 1, "table", 18)(2, ScanHistoryComponent_div_19_div_2_Template, 4, 1, "div", 19)(3, ScanHistoryComponent_div_19_div_3_Template, 7, 4, "div", 20);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.logs.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.logs.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.totalPages > 1);
  }
}
var ScanHistoryComponent = class _ScanHistoryComponent {
  api;
  logs = [];
  loading = true;
  search = "";
  page = 1;
  pageSize = 20;
  totalPages = 1;
  total = 0;
  constructor(api) {
    this.api = api;
  }
  ngOnInit() {
    this.load();
  }
  load() {
    this.loading = true;
    const params = { page: this.page, limit: this.pageSize };
    if (this.search.trim())
      params.search = this.search.trim();
    this.api.get(`members/scan-logs`, params).subscribe({
      next: (res) => {
        this.logs = res.data || [];
        this.total = res.total || 0;
        this.totalPages = res.pages || 1;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
  onSearch() {
    this.page = 1;
    this.load();
  }
  changePage(p) {
    this.page = p;
    this.load();
  }
  getComplianceClass(pct) {
    if (pct >= 75)
      return "good";
    if (pct >= 40)
      return "warn";
    return "low";
  }
  getStatusClass(status) {
    return (status || "").toLowerCase() === "active" ? "active" : "inactive";
  }
  static \u0275fac = function ScanHistoryComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ScanHistoryComponent)(\u0275\u0275directiveInject(ApiService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ScanHistoryComponent, selectors: [["app-scan-history"]], decls: 20, vars: 4, consts: [[1, "sh-container"], [1, "sh-header"], [1, "sh-header-left"], [1, "sh-icon"], [1, "bi", "bi-clock-history"], ["routerLink", "/admin/member-verify", 1, "btn-back"], [1, "bi", "bi-qr-code-scan"], [1, "sh-toolbar"], [1, "search-wrap"], [1, "bi", "bi-search"], ["type", "text", "placeholder", "Search by name or email\u2026", 3, "ngModelChange", "input", "ngModel"], ["class", "total-chip", 4, "ngIf"], ["class", "sh-loading", 4, "ngIf"], ["class", "sh-card", 4, "ngIf"], [1, "total-chip"], [1, "sh-loading"], [1, "bi", "bi-arrow-repeat", "spin"], [1, "sh-card"], ["class", "sh-table", 4, "ngIf"], ["class", "sh-empty", 4, "ngIf"], ["class", "sh-pagination", 4, "ngIf"], [1, "sh-table"], [4, "ngFor", "ngForOf"], [1, "member-cell"], [1, "mc-avatar"], [3, "src", "alt", 4, "ngIf"], [4, "ngIf"], ["class", "specialty", 4, "ngIf"], [1, "mono"], [1, "status-pill"], [1, "bi", "bi-circle-fill"], [1, "cpd-cell"], [1, "cpd-bar-outer"], [1, "cpd-bar-fill"], [1, "cpd-numbers"], [1, "cpd-pct"], [1, "qr-badge"], [1, "bi"], [1, "by-cell"], [1, "date-cell"], [3, "src", "alt"], [1, "specialty"], [1, "sh-empty"], [1, "bi", "bi-inbox"], [1, "sh-pagination"], [3, "click", "disabled"]], template: function ScanHistoryComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div")(6, "h1");
      \u0275\u0275text(7, "Scan History");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p");
      \u0275\u0275text(9, "All QR membership verifications \u2014 persistent across sessions");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(10, "a", 5);
      \u0275\u0275element(11, "i", 6);
      \u0275\u0275text(12, " Back to Verifier ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(13, "div", 7)(14, "div", 8);
      \u0275\u0275element(15, "i", 9);
      \u0275\u0275elementStart(16, "input", 10);
      \u0275\u0275twoWayListener("ngModelChange", function ScanHistoryComponent_Template_input_ngModelChange_16_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.search, $event) || (ctx.search = $event);
        return $event;
      });
      \u0275\u0275listener("input", function ScanHistoryComponent_Template_input_input_16_listener() {
        return ctx.onSearch();
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275template(17, ScanHistoryComponent_span_17_Template, 2, 2, "span", 11);
      \u0275\u0275elementEnd();
      \u0275\u0275template(18, ScanHistoryComponent_div_18_Template, 3, 0, "div", 12)(19, ScanHistoryComponent_div_19_Template, 4, 3, "div", 13);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(16);
      \u0275\u0275twoWayProperty("ngModel", ctx.search);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.loading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.loading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.loading);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, TitleCasePipe, DatePipe, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, RouterModule, RouterLink], styles: ["\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --accent: #2E7D6B;\n  --accent-lt: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text: #0A1C16;\n  --muted: #5C7A72;\n  --good: #16A34A;\n  --warn: #D97706;\n  --danger: #DC2626;\n  --r: 12px;\n}\n.sh-container[_ngcontent-%COMP%] {\n  padding: 24px;\n  max-width: 1200px;\n  margin: 0 auto;\n}\n.sh-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 24px;\n  gap: 16px;\n  flex-wrap: wrap;\n}\n.sh-header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.sh-header-left[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 700;\n  color: var(--text);\n  margin: 0;\n}\n.sh-header-left[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: var(--muted);\n  margin: 0;\n}\n.sh-icon[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  background: var(--primary);\n  border-radius: var(--r);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  font-size: 1.3rem;\n  flex-shrink: 0;\n}\n.btn-back[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  background: var(--primary);\n  color: #fff;\n  border-radius: 10px;\n  padding: 10px 20px;\n  font-size: 0.88rem;\n  font-weight: 600;\n  text-decoration: none;\n  transition: background 0.2s;\n}\n.btn-back[_ngcontent-%COMP%]:hover {\n  background: var(--accent);\n}\n.sh-toolbar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-bottom: 16px;\n  flex-wrap: wrap;\n}\n.search-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  padding: 8px 14px;\n  gap: 8px;\n  flex: 1;\n  max-width: 360px;\n}\n.search-wrap[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--muted);\n}\n.search-wrap[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  border: none;\n  outline: none;\n  background: transparent;\n  font-size: 0.88rem;\n  width: 100%;\n  color: var(--text);\n}\n.search-wrap[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  color: #aaa;\n}\n.total-chip[_ngcontent-%COMP%] {\n  background: var(--accent-lt);\n  color: var(--primary);\n  border-radius: 20px;\n  padding: 6px 14px;\n  font-size: 0.8rem;\n  font-weight: 600;\n}\n.sh-loading[_ngcontent-%COMP%] {\n  text-align: center;\n  color: var(--muted);\n  padding: 48px;\n  font-size: 0.95rem;\n}\n.sh-loading[_ngcontent-%COMP%]   .spin[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.sh-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border-radius: var(--r);\n  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);\n  overflow: hidden;\n  border: 1px solid var(--border);\n}\n.sh-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n.sh-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: #fff;\n}\n.sh-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  padding: 12px 16px;\n  font-size: 0.78rem;\n  font-weight: 600;\n  letter-spacing: 0.5px;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n.sh-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #f0f0f0;\n  transition: background 0.15s;\n}\n.sh-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background: #fafcfb;\n}\n.sh-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.sh-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 14px 16px;\n  vertical-align: middle;\n}\n.member-cell[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 200px;\n}\n.member-cell[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.88rem;\n  color: var(--text);\n}\n.member-cell[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.75rem;\n  color: var(--muted);\n}\n.member-cell[_ngcontent-%COMP%]   .specialty[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-style: italic;\n}\n.mc-avatar[_ngcontent-%COMP%] {\n  width: 38px;\n  height: 38px;\n  border-radius: 50%;\n  background: var(--primary);\n  color: #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 700;\n  font-size: 0.9rem;\n  flex-shrink: 0;\n  overflow: hidden;\n}\n.mc-avatar[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.status-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 4px 10px;\n  border-radius: 20px;\n  font-size: 0.75rem;\n  font-weight: 600;\n}\n.status-pill[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 0.55rem;\n}\n.status-pill.active[_ngcontent-%COMP%] {\n  background: #E8F5F0;\n  color: var(--good);\n}\n.status-pill.inactive[_ngcontent-%COMP%] {\n  background: #FEF3E2;\n  color: var(--warn);\n}\n.cpd-cell[_ngcontent-%COMP%] {\n  min-width: 140px;\n}\n.cpd-bar-outer[_ngcontent-%COMP%] {\n  height: 6px;\n  background: #E5E7EB;\n  border-radius: 3px;\n  margin-bottom: 4px;\n  overflow: hidden;\n}\n.cpd-bar-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  border-radius: 3px;\n  transition: width 0.3s;\n}\n.cpd-bar-fill.good[_ngcontent-%COMP%] {\n  background: var(--good);\n}\n.cpd-bar-fill.warn[_ngcontent-%COMP%] {\n  background: var(--warn);\n}\n.cpd-bar-fill.low[_ngcontent-%COMP%] {\n  background: var(--danger);\n}\n.cpd-numbers[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  gap: 6px;\n}\n.cpd-numbers[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 0.72rem;\n}\n.cpd-pct[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  font-weight: 700;\n}\n.cpd-pct.good[_ngcontent-%COMP%] {\n  color: var(--good);\n}\n.cpd-pct.warn[_ngcontent-%COMP%] {\n  color: var(--warn);\n}\n.cpd-pct.low[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.qr-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 4px 10px;\n  border-radius: 20px;\n  font-size: 0.75rem;\n  font-weight: 600;\n}\n.qr-badge.signed[_ngcontent-%COMP%] {\n  background: #E8F5F0;\n  color: var(--primary);\n}\n.qr-badge.legacy[_ngcontent-%COMP%] {\n  background: #F3F4F6;\n  color: #6B7280;\n}\n.mono[_ngcontent-%COMP%] {\n  font-family: monospace;\n  font-size: 0.82rem;\n  color: var(--text);\n}\n.by-cell[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  color: var(--muted);\n}\n.date-cell[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.82rem;\n  color: var(--text);\n  font-weight: 600;\n}\n.date-cell[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.75rem;\n  color: var(--muted);\n}\n.sh-empty[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 56px 24px;\n  color: var(--muted);\n}\n.sh-empty[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  margin-bottom: 12px;\n  display: block;\n}\n.sh-empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  margin: 0;\n}\n.sh-pagination[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 16px;\n  padding: 16px;\n  border-top: 1px solid var(--border);\n}\n.sh-pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: #fff;\n  border: none;\n  border-radius: 8px;\n  padding: 8px 18px;\n  font-size: 0.85rem;\n  cursor: pointer;\n  transition: background 0.2s;\n}\n.sh-pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--accent);\n}\n.sh-pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n.sh-pagination[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: var(--muted);\n}\n@media (max-width: 768px) {\n  .sh-container[_ngcontent-%COMP%] {\n    padding: 12px;\n  }\n  .sh-table[_ngcontent-%COMP%] {\n    display: block;\n    overflow-x: auto;\n  }\n  .sh-header[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n}\n/*# sourceMappingURL=scan-history.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ScanHistoryComponent, [{
    type: Component,
    args: [{ selector: "app-scan-history", standalone: true, imports: [CommonModule, FormsModule, RouterModule], template: `<div class="sh-container">

  <!-- Header -->
  <div class="sh-header">
    <div class="sh-header-left">
      <div class="sh-icon"><i class="bi bi-clock-history"></i></div>
      <div>
        <h1>Scan History</h1>
        <p>All QR membership verifications \u2014 persistent across sessions</p>
      </div>
    </div>
    <a class="btn-back" routerLink="/admin/member-verify">
      <i class="bi bi-qr-code-scan"></i> Back to Verifier
    </a>
  </div>

  <!-- Search + count -->
  <div class="sh-toolbar">
    <div class="search-wrap">
      <i class="bi bi-search"></i>
      <input type="text" [(ngModel)]="search" placeholder="Search by name or email\u2026"
             (input)="onSearch()">
    </div>
    <span class="total-chip" *ngIf="!loading">
      {{ total }} scan{{ total !== 1 ? 's' : '' }} recorded
    </span>
  </div>

  <!-- Loading -->
  <div class="sh-loading" *ngIf="loading">
    <i class="bi bi-arrow-repeat spin"></i> Loading\u2026
  </div>

  <!-- Table -->
  <div class="sh-card" *ngIf="!loading">
    <table class="sh-table" *ngIf="logs.length > 0">
      <thead>
        <tr>
          <th>Member</th>
          <th>PRC No.</th>
          <th>Status</th>
          <th>CPD Compliance</th>
          <th>QR Type</th>
          <th>Scanned By</th>
          <th>Date & Time</th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let log of logs">

          <!-- Member -->
          <td>
            <div class="member-cell">
              <div class="mc-avatar">
                <img *ngIf="log.photo_url" [src]="log.photo_url" [alt]="log.full_name">
                <span *ngIf="!log.photo_url">{{ log.full_name.charAt(0) }}</span>
              </div>
              <div>
                <strong>{{ log.full_name || '\u2014' }}</strong>
                <small>{{ log.email }}</small>
                <small *ngIf="log.specialty" class="specialty">{{ log.specialty }}</small>
              </div>
            </div>
          </td>

          <!-- PRC -->
          <td class="mono">{{ log.prc_number || '\u2014' }}</td>

          <!-- Membership Status -->
          <td>
            <span class="status-pill" [class]="getStatusClass(log.membership_status)">
              <i class="bi bi-circle-fill"></i>
              {{ log.membership_status | titlecase }}
            </span>
          </td>

          <!-- CPD Compliance -->
          <td>
            <div class="cpd-cell">
              <div class="cpd-bar-outer">
                <div class="cpd-bar-fill" [class]="getComplianceClass(log.compliance_pct)"
                     [style.width.%]="log.compliance_pct"></div>
              </div>
              <div class="cpd-numbers">
                <span class="cpd-pct" [class]="getComplianceClass(log.compliance_pct)">
                  {{ log.compliance_pct }}%
                </span>
                <small>{{ log.cpd_earned }} / {{ log.cpd_required }} units</small>
              </div>
            </div>
          </td>

          <!-- QR Type -->
          <td>
            <span class="qr-badge" [class.signed]="log.is_signed" [class.legacy]="!log.is_signed">
              <i class="bi" [class.bi-patch-check-fill]="log.is_signed" [class.bi-qr-code]="!log.is_signed"></i>
              {{ log.is_signed ? 'Signed' : 'Legacy' }}
            </span>
          </td>

          <!-- Scanned By -->
          <td class="by-cell">{{ log.scanned_by_name || 'Admin' }}</td>

          <!-- Date -->
          <td class="date-cell">
            <span>{{ log.scanned_at | date:'MMM d, y' }}</span>
            <small>{{ log.scanned_at | date:'h:mm a' }}</small>
          </td>

        </tr>
      </tbody>
    </table>

    <!-- Empty -->
    <div class="sh-empty" *ngIf="logs.length === 0">
      <i class="bi bi-inbox"></i>
      <p>No scan records found{{ search ? ' matching "' + search + '"' : '' }}.</p>
    </div>

    <!-- Pagination -->
    <div class="sh-pagination" *ngIf="totalPages > 1">
      <button [disabled]="page === 1" (click)="changePage(page - 1)">\u2190 Prev</button>
      <span>Page {{ page }} of {{ totalPages }}</span>
      <button [disabled]="page === totalPages" (click)="changePage(page + 1)">Next \u2192</button>
    </div>
  </div>

</div>
`, styles: ["/* src/app/pages/admin/scan-history/scan-history.component.scss */\n:host {\n  --primary: #14362D;\n  --accent: #2E7D6B;\n  --accent-lt: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text: #0A1C16;\n  --muted: #5C7A72;\n  --good: #16A34A;\n  --warn: #D97706;\n  --danger: #DC2626;\n  --r: 12px;\n}\n.sh-container {\n  padding: 24px;\n  max-width: 1200px;\n  margin: 0 auto;\n}\n.sh-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 24px;\n  gap: 16px;\n  flex-wrap: wrap;\n}\n.sh-header-left {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.sh-header-left h1 {\n  font-size: 1.4rem;\n  font-weight: 700;\n  color: var(--text);\n  margin: 0;\n}\n.sh-header-left p {\n  font-size: 0.85rem;\n  color: var(--muted);\n  margin: 0;\n}\n.sh-icon {\n  width: 48px;\n  height: 48px;\n  background: var(--primary);\n  border-radius: var(--r);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  font-size: 1.3rem;\n  flex-shrink: 0;\n}\n.btn-back {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  background: var(--primary);\n  color: #fff;\n  border-radius: 10px;\n  padding: 10px 20px;\n  font-size: 0.88rem;\n  font-weight: 600;\n  text-decoration: none;\n  transition: background 0.2s;\n}\n.btn-back:hover {\n  background: var(--accent);\n}\n.sh-toolbar {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-bottom: 16px;\n  flex-wrap: wrap;\n}\n.search-wrap {\n  display: flex;\n  align-items: center;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  padding: 8px 14px;\n  gap: 8px;\n  flex: 1;\n  max-width: 360px;\n}\n.search-wrap i {\n  color: var(--muted);\n}\n.search-wrap input {\n  border: none;\n  outline: none;\n  background: transparent;\n  font-size: 0.88rem;\n  width: 100%;\n  color: var(--text);\n}\n.search-wrap input::placeholder {\n  color: #aaa;\n}\n.total-chip {\n  background: var(--accent-lt);\n  color: var(--primary);\n  border-radius: 20px;\n  padding: 6px 14px;\n  font-size: 0.8rem;\n  font-weight: 600;\n}\n.sh-loading {\n  text-align: center;\n  color: var(--muted);\n  padding: 48px;\n  font-size: 0.95rem;\n}\n.sh-loading .spin {\n  animation: spin 0.8s linear infinite;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.sh-card {\n  background: var(--card);\n  border-radius: var(--r);\n  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);\n  overflow: hidden;\n  border: 1px solid var(--border);\n}\n.sh-table {\n  width: 100%;\n  border-collapse: collapse;\n}\n.sh-table thead tr {\n  background: var(--primary);\n  color: #fff;\n}\n.sh-table thead tr th {\n  padding: 12px 16px;\n  font-size: 0.78rem;\n  font-weight: 600;\n  letter-spacing: 0.5px;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n.sh-table tbody tr {\n  border-bottom: 1px solid #f0f0f0;\n  transition: background 0.15s;\n}\n.sh-table tbody tr:hover {\n  background: #fafcfb;\n}\n.sh-table tbody tr:last-child {\n  border-bottom: none;\n}\n.sh-table tbody tr td {\n  padding: 14px 16px;\n  vertical-align: middle;\n}\n.member-cell {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 200px;\n}\n.member-cell strong {\n  display: block;\n  font-size: 0.88rem;\n  color: var(--text);\n}\n.member-cell small {\n  display: block;\n  font-size: 0.75rem;\n  color: var(--muted);\n}\n.member-cell .specialty {\n  color: var(--accent);\n  font-style: italic;\n}\n.mc-avatar {\n  width: 38px;\n  height: 38px;\n  border-radius: 50%;\n  background: var(--primary);\n  color: #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 700;\n  font-size: 0.9rem;\n  flex-shrink: 0;\n  overflow: hidden;\n}\n.mc-avatar img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.status-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 4px 10px;\n  border-radius: 20px;\n  font-size: 0.75rem;\n  font-weight: 600;\n}\n.status-pill i {\n  font-size: 0.55rem;\n}\n.status-pill.active {\n  background: #E8F5F0;\n  color: var(--good);\n}\n.status-pill.inactive {\n  background: #FEF3E2;\n  color: var(--warn);\n}\n.cpd-cell {\n  min-width: 140px;\n}\n.cpd-bar-outer {\n  height: 6px;\n  background: #E5E7EB;\n  border-radius: 3px;\n  margin-bottom: 4px;\n  overflow: hidden;\n}\n.cpd-bar-fill {\n  height: 100%;\n  border-radius: 3px;\n  transition: width 0.3s;\n}\n.cpd-bar-fill.good {\n  background: var(--good);\n}\n.cpd-bar-fill.warn {\n  background: var(--warn);\n}\n.cpd-bar-fill.low {\n  background: var(--danger);\n}\n.cpd-numbers {\n  display: flex;\n  align-items: baseline;\n  gap: 6px;\n}\n.cpd-numbers small {\n  color: var(--muted);\n  font-size: 0.72rem;\n}\n.cpd-pct {\n  font-size: 0.82rem;\n  font-weight: 700;\n}\n.cpd-pct.good {\n  color: var(--good);\n}\n.cpd-pct.warn {\n  color: var(--warn);\n}\n.cpd-pct.low {\n  color: var(--danger);\n}\n.qr-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 4px 10px;\n  border-radius: 20px;\n  font-size: 0.75rem;\n  font-weight: 600;\n}\n.qr-badge.signed {\n  background: #E8F5F0;\n  color: var(--primary);\n}\n.qr-badge.legacy {\n  background: #F3F4F6;\n  color: #6B7280;\n}\n.mono {\n  font-family: monospace;\n  font-size: 0.82rem;\n  color: var(--text);\n}\n.by-cell {\n  font-size: 0.82rem;\n  color: var(--muted);\n}\n.date-cell span {\n  display: block;\n  font-size: 0.82rem;\n  color: var(--text);\n  font-weight: 600;\n}\n.date-cell small {\n  display: block;\n  font-size: 0.75rem;\n  color: var(--muted);\n}\n.sh-empty {\n  text-align: center;\n  padding: 56px 24px;\n  color: var(--muted);\n}\n.sh-empty i {\n  font-size: 2.5rem;\n  margin-bottom: 12px;\n  display: block;\n}\n.sh-empty p {\n  font-size: 0.9rem;\n  margin: 0;\n}\n.sh-pagination {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 16px;\n  padding: 16px;\n  border-top: 1px solid var(--border);\n}\n.sh-pagination button {\n  background: var(--primary);\n  color: #fff;\n  border: none;\n  border-radius: 8px;\n  padding: 8px 18px;\n  font-size: 0.85rem;\n  cursor: pointer;\n  transition: background 0.2s;\n}\n.sh-pagination button:hover:not(:disabled) {\n  background: var(--accent);\n}\n.sh-pagination button:disabled {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n.sh-pagination span {\n  font-size: 0.85rem;\n  color: var(--muted);\n}\n@media (max-width: 768px) {\n  .sh-container {\n    padding: 12px;\n  }\n  .sh-table {\n    display: block;\n    overflow-x: auto;\n  }\n  .sh-header {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n}\n/*# sourceMappingURL=scan-history.component.css.map */\n"] }]
  }], () => [{ type: ApiService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ScanHistoryComponent, { className: "ScanHistoryComponent", filePath: "app/pages/admin/scan-history/scan-history.component.ts", lineNumber: 30 });
})();
export {
  ScanHistoryComponent
};
//# sourceMappingURL=chunk-XF2PWK2D.js.map
