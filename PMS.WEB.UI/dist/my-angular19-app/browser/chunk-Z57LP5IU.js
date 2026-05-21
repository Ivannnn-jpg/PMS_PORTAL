import {
  CpdService
} from "./chunk-Z2OVFSE7.js";
import {
  ActivatedRoute,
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
  NgClass,
  NgIf,
  TitleCasePipe,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-NHDL425O.js";
import "./chunk-YP43Q66R.js";

// src/app/pages/cpd-activity-history/cpd-activity-detail/cpd-activity-detail.component.ts
var _c0 = () => ({ tab: "history" });
function CpdActivityDetailComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275element(1, "div", 12);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Loading activity\u2026");
    \u0275\u0275elementEnd()();
  }
}
function CpdActivityDetailComponent_div_12_div_51_p_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 47);
    \u0275\u0275text(1, " Your submission is under review. You will be notified once it's processed. ");
    \u0275\u0275elementEnd();
  }
}
function CpdActivityDetailComponent_div_12_div_51_p_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 48);
    \u0275\u0275text(1, " Your CPD submission has been approved and the units have been credited. ");
    \u0275\u0275elementEnd();
  }
}
function CpdActivityDetailComponent_div_12_div_51_p_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 49);
    \u0275\u0275text(1, " Your submission was rejected. Please check your supporting documents and resubmit. ");
    \u0275\u0275elementEnd();
  }
}
function CpdActivityDetailComponent_div_12_div_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "div", 22);
    \u0275\u0275element(2, "i", 41);
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "Review Status");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 42)(6, "span", 43);
    \u0275\u0275element(7, "i", 18);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, CpdActivityDetailComponent_div_12_div_51_p_10_Template, 2, 0, "p", 44)(11, CpdActivityDetailComponent_div_12_div_51_p_11_Template, 2, 0, "p", 45)(12, CpdActivityDetailComponent_div_12_div_51_p_12_Template, 2, 0, "p", 46);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngClass", ctx_r0.statusClass);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 6, ctx_r0.statusLabel), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r0.item.request_status === "pending");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.item.request_status === "approved");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.item.request_status === "rejected");
  }
}
function CpdActivityDetailComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 14)(2, "div", 15)(3, "div", 16)(4, "div", 17);
    \u0275\u0275element(5, "i", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 19)(7, "h2");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 20);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "span", 21);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "titlecase");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 15)(15, "div", 22);
    \u0275\u0275element(16, "i", 23);
    \u0275\u0275elementStart(17, "h3");
    \u0275\u0275text(18, "Activity Details");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 24)(20, "div", 25)(21, "span", 26);
    \u0275\u0275text(22, "Category");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 27);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 25)(26, "span", 26);
    \u0275\u0275text(27, "Provider / Organizer");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "span", 27);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 25)(31, "span", 26);
    \u0275\u0275text(32, "Location");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "span", 27);
    \u0275\u0275text(34);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "div", 25)(36, "span", 26);
    \u0275\u0275text(37, "Activity Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "span", 27);
    \u0275\u0275text(39);
    \u0275\u0275pipe(40, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "div", 25)(42, "span", 26);
    \u0275\u0275text(43, "CPD Units");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "span", 28);
    \u0275\u0275text(45);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "div", 25)(47, "span", 26);
    \u0275\u0275text(48, "Source");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "span", 27);
    \u0275\u0275text(50);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(51, CpdActivityDetailComponent_div_12_div_51_Template, 13, 8, "div", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "div", 30)(53, "div", 31)(54, "div", 22);
    \u0275\u0275element(55, "i", 32);
    \u0275\u0275elementStart(56, "h3");
    \u0275\u0275text(57, "Summary");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(58, "div", 33)(59, "div", 34);
    \u0275\u0275element(60, "i", 35);
    \u0275\u0275elementStart(61, "div")(62, "span", 36);
    \u0275\u0275text(63, "CPD Units");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(64, "span", 37);
    \u0275\u0275text(65);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(66, "div", 34);
    \u0275\u0275element(67, "i", 38);
    \u0275\u0275elementStart(68, "div")(69, "span", 36);
    \u0275\u0275text(70, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(71, "span", 37);
    \u0275\u0275text(72);
    \u0275\u0275pipe(73, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(74, "div", 34);
    \u0275\u0275element(75, "i", 39);
    \u0275\u0275elementStart(76, "div")(77, "span", 36);
    \u0275\u0275text(78, "Category");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(79, "span", 37);
    \u0275\u0275text(80);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(81, "div", 34);
    \u0275\u0275element(82, "i", 40);
    \u0275\u0275elementStart(83, "div")(84, "span", 36);
    \u0275\u0275text(85, "Provider");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(86, "span", 37);
    \u0275\u0275text(87);
    \u0275\u0275elementEnd()()()()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", ctx_r0.item.source === "participation" ? "icon-event" : "icon-submission");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.item.title);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.item.source);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.item.source === "participation" ? "Event Participation" : "CPD Submission", " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.statusClass);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 19, ctx_r0.statusLabel));
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate(ctx_r0.item.category || "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.item.provider || "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.item.location || "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.item.activity_date ? \u0275\u0275pipeBind2(40, 21, ctx_r0.item.activity_date, "longDate") : "\u2014");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2("", ctx_r0.item.units, " unit", ctx_r0.item.units !== 1 ? "s" : "", "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.item.source === "participation" ? "Event Attendance" : "Manual Submission");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.item.source === "submission");
    \u0275\u0275advance(14);
    \u0275\u0275textInterpolate(ctx_r0.item.units);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r0.item.activity_date ? \u0275\u0275pipeBind2(73, 24, ctx_r0.item.activity_date, "MMM d, y") : "\u2014");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r0.item.category || "\u2014");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r0.item.provider || "\u2014");
  }
}
var CpdActivityDetailComponent = class _CpdActivityDetailComponent {
  route;
  router;
  cpdService;
  item = null;
  isLoading = true;
  constructor(route, router, cpdService) {
    this.route = route;
    this.router = router;
    this.cpdService = cpdService;
  }
  ngOnInit() {
    const state = history.state;
    if (state?.item) {
      this.item = state.item;
      this.isLoading = false;
      return;
    }
    const id = +(this.route.snapshot.paramMap.get("id") || 0);
    this.cpdService.getCpdHistory().subscribe({
      next: (res) => {
        this.item = res.data.find((i) => i.id === id) || null;
        this.isLoading = false;
        if (!this.item)
          this.router.navigate(["/member/cpd"]);
      },
      error: () => {
        this.isLoading = false;
        this.router.navigate(["/member/cpd"]);
      }
    });
  }
  get statusLabel() {
    if (!this.item)
      return "";
    if (this.item.source === "participation")
      return "Completed";
    return this.item.request_status ?? "pending";
  }
  get statusClass() {
    if (!this.item)
      return "";
    if (this.item.source === "participation")
      return "status-approved";
    const s = this.item.request_status;
    if (s === "approved")
      return "status-approved";
    if (s === "rejected")
      return "status-rejected";
    return "status-pending";
  }
  get icon() {
    if (!this.item)
      return "bi-circle";
    if (this.item.source === "participation")
      return "bi-patch-check-fill";
    if (this.item.request_status === "approved")
      return "bi-check-circle-fill";
    if (this.item.request_status === "rejected")
      return "bi-x-circle-fill";
    return "bi-clock-history";
  }
  goBack() {
    this.router.navigate(["/member/cpd"], { queryParams: { tab: "history" } });
  }
  static \u0275fac = function CpdActivityDetailComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CpdActivityDetailComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(CpdService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CpdActivityDetailComponent, selectors: [["app-cpd-activity-detail"]], decls: 13, vars: 5, consts: [[1, "detail-page"], [1, "page-header"], [1, "breadcrumb"], [1, "back-btn", 3, "click"], [1, "bi", "bi-arrow-left"], [1, "breadcrumb-trail"], ["routerLink", "/member/cpd", 1, "crumb-link", 3, "queryParams"], [1, "bi", "bi-chevron-right", "crumb-sep"], [1, "crumb-current"], ["class", "loading-state", 4, "ngIf"], ["class", "detail-layout", 4, "ngIf"], [1, "loading-state"], [1, "spinner"], [1, "detail-layout"], [1, "detail-main"], [1, "detail-card"], [1, "card-header"], [1, "title-icon", 3, "ngClass"], [1, "bi", 3, "ngClass"], [1, "title-info"], [1, "source-badge", 3, "ngClass"], [1, "status-pill", 3, "ngClass"], [1, "section-header"], [1, "bi", "bi-info-circle-fill"], [1, "info-grid"], [1, "info-item"], [1, "info-label"], [1, "info-value"], [1, "info-value", "units-badge"], ["class", "detail-card", 4, "ngIf"], [1, "detail-sidebar"], [1, "detail-card", "sidebar-card"], [1, "bi", "bi-bar-chart-line"], [1, "summary-items"], [1, "sum-item"], [1, "bi", "bi-award-fill"], [1, "sum-label"], [1, "sum-val"], [1, "bi", "bi-calendar-event"], [1, "bi", "bi-tag-fill"], [1, "bi", "bi-building"], [1, "bi", "bi-shield-check"], [1, "status-block"], [1, "status-pill", "lg", 3, "ngClass"], ["class", "status-note", 4, "ngIf"], ["class", "status-note approved", 4, "ngIf"], ["class", "status-note rejected", 4, "ngIf"], [1, "status-note"], [1, "status-note", "approved"], [1, "status-note", "rejected"]], template: function CpdActivityDetailComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "button", 3);
      \u0275\u0275listener("click", function CpdActivityDetailComponent_Template_button_click_3_listener() {
        return ctx.goBack();
      });
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div", 5)(6, "a", 6);
      \u0275\u0275text(7, "Activity History");
      \u0275\u0275elementEnd();
      \u0275\u0275element(8, "i", 7);
      \u0275\u0275elementStart(9, "span", 8);
      \u0275\u0275text(10);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275template(11, CpdActivityDetailComponent_div_11_Template, 4, 0, "div", 9)(12, CpdActivityDetailComponent_div_12_Template, 88, 27, "div", 10);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(6);
      \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(4, _c0));
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(ctx.isLoading ? "Loading\u2026" : (ctx.item == null ? null : ctx.item.title) || "Activity Detail");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading && ctx.item);
    }
  }, dependencies: [CommonModule, NgClass, NgIf, TitleCasePipe, DatePipe, RouterModule, RouterLink], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #E2E8E6;\n  --text: #0F2018;\n  --text-2: #4B5C55;\n  --text-3: #7B9085;\n  --r: 12px;\n  --r-lg: 16px;\n  --t: 200ms ease;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,.06);\n}\n.detail-page[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 100vh;\n  background: var(--bg);\n  padding: 28px 32px 60px;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  box-sizing: border-box;\n}\n@media (max-width: 768px) {\n  .detail-page[_ngcontent-%COMP%] {\n    padding: 16px 16px 40px;\n  }\n}\n.page-header[_ngcontent-%COMP%] {\n  margin-bottom: 24px;\n}\n.breadcrumb[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.back-btn[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  cursor: pointer;\n  color: var(--text-2);\n  transition: var(--t);\n  font-size: 16px;\n}\n.back-btn[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.breadcrumb-trail[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 13px;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-link[_ngcontent-%COMP%] {\n  color: var(--accent);\n  text-decoration: none;\n  font-weight: 500;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-link[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-sep[_ngcontent-%COMP%] {\n  color: var(--text-3);\n  font-size: 11px;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-current[_ngcontent-%COMP%] {\n  color: var(--text-2);\n  font-weight: 600;\n}\n.loading-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 80px 20px;\n  color: var(--text-3);\n}\n.loading-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  margin-top: 12px;\n}\n.spinner[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border: 3px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.7s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.detail-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 280px;\n  gap: 20px;\n  align-items: start;\n}\n@media (max-width: 900px) {\n  .detail-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.detail-main[_ngcontent-%COMP%], \n.detail-sidebar[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.detail-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n}\n.card-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 18px 20px;\n}\n.title-icon[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  flex-shrink: 0;\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: white;\n}\n.title-icon.icon-event[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #10B981,\n      #059669);\n}\n.title-icon.icon-submission[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #3B82F6,\n      #2563EB);\n}\n.title-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.title-info[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--text);\n  margin: 0 0 6px;\n  line-height: 1.3;\n}\n.source-badge[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  padding: 3px 10px;\n  border-radius: 20px;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.source-badge.participation[_ngcontent-%COMP%] {\n  background: #D1FAE5;\n  color: #065F46;\n}\n.source-badge.submission[_ngcontent-%COMP%] {\n  background: #DBEAFE;\n  color: #1D4ED8;\n}\n.section-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 14px 20px;\n  border-bottom: 1px solid var(--border);\n  background:\n    linear-gradient(\n      90deg,\n      var(--bg) 0%,\n      var(--card) 100%);\n}\n.section-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 15px;\n}\n.section-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text);\n  margin: 0;\n}\n.info-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 16px 24px;\n  padding: 20px;\n}\n@media (max-width: 600px) {\n  .info-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.info-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.info-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-3);\n}\n.info-value[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text);\n}\n.units-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  background: var(--accent-light);\n  color: var(--primary);\n  font-weight: 700;\n  font-size: 14px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  width: fit-content;\n}\n.status-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 700;\n  padding: 5px 12px;\n  border-radius: 20px;\n  text-transform: capitalize;\n  flex-shrink: 0;\n}\n.status-pill.status-approved[_ngcontent-%COMP%] {\n  background: #D1FAE5;\n  color: #065F46;\n}\n.status-pill.status-rejected[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: #991B1B;\n}\n.status-pill.status-pending[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.status-pill.lg[_ngcontent-%COMP%] {\n  font-size: 14px;\n  padding: 7px 16px;\n}\n.status-block[_ngcontent-%COMP%] {\n  padding: 20px;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 12px;\n}\n.status-note[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-2);\n  margin: 0;\n  line-height: 1.5;\n  background: var(--bg);\n  padding: 10px 14px;\n  border-radius: var(--r);\n  border-left: 3px solid var(--border);\n}\n.status-note.approved[_ngcontent-%COMP%] {\n  border-left-color: #10B981;\n}\n.status-note.rejected[_ngcontent-%COMP%] {\n  border-left-color: #DC2626;\n}\n.summary-items[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  padding: 20px;\n}\n.sum-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.sum-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 18px;\n  color: var(--accent);\n  width: 22px;\n  text-align: center;\n  flex-shrink: 0;\n}\n.sum-item[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.sum-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-3);\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.sum-val[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text);\n  font-weight: 600;\n}\n/*# sourceMappingURL=cpd-activity-detail.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CpdActivityDetailComponent, [{
    type: Component,
    args: [{ selector: "app-cpd-activity-detail", standalone: true, imports: [CommonModule, RouterModule], template: `<div class="detail-page">

  <!-- Header -->
  <div class="page-header">
    <div class="breadcrumb">
      <button class="back-btn" (click)="goBack()"><i class="bi bi-arrow-left"></i></button>
      <div class="breadcrumb-trail">
        <a routerLink="/member/cpd" [queryParams]="{tab:'history'}" class="crumb-link">Activity History</a>
        <i class="bi bi-chevron-right crumb-sep"></i>
        <span class="crumb-current">{{ isLoading ? 'Loading\u2026' : (item?.title || 'Activity Detail') }}</span>
      </div>
    </div>
  </div>

  <!-- Loading -->
  <div class="loading-state" *ngIf="isLoading">
    <div class="spinner"></div>
    <p>Loading activity\u2026</p>
  </div>

  <!-- Content -->
  <div class="detail-layout" *ngIf="!isLoading && item">
    <div class="detail-main">

      <!-- Title card -->
      <div class="detail-card">
        <div class="card-header">
          <div class="title-icon" [ngClass]="item.source === 'participation' ? 'icon-event' : 'icon-submission'">
            <i class="bi" [ngClass]="icon"></i>
          </div>
          <div class="title-info">
            <h2>{{ item.title }}</h2>
            <span class="source-badge" [ngClass]="item.source">
              {{ item.source === 'participation' ? 'Event Participation' : 'CPD Submission' }}
            </span>
          </div>
          <span class="status-pill" [ngClass]="statusClass">{{ statusLabel | titlecase }}</span>
        </div>
      </div>

      <!-- Details card -->
      <div class="detail-card">
        <div class="section-header">
          <i class="bi bi-info-circle-fill"></i>
          <h3>Activity Details</h3>
        </div>
        <div class="info-grid">
          <div class="info-item">
            <span class="info-label">Category</span>
            <span class="info-value">{{ item.category || '\u2014' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">Provider / Organizer</span>
            <span class="info-value">{{ item.provider || '\u2014' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">Location</span>
            <span class="info-value">{{ item.location || '\u2014' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">Activity Date</span>
            <span class="info-value">{{ item.activity_date ? (item.activity_date | date:'longDate') : '\u2014' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">CPD Units</span>
            <span class="info-value units-badge">{{ item.units }} unit{{ item.units !== 1 ? 's' : '' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">Source</span>
            <span class="info-value">{{ item.source === 'participation' ? 'Event Attendance' : 'Manual Submission' }}</span>
          </div>
        </div>
      </div>

      <!-- Status card for submissions -->
      <div class="detail-card" *ngIf="item.source === 'submission'">
        <div class="section-header">
          <i class="bi bi-shield-check"></i>
          <h3>Review Status</h3>
        </div>
        <div class="status-block">
          <span class="status-pill lg" [ngClass]="statusClass">
            <i class="bi" [ngClass]="icon"></i>
            {{ statusLabel | titlecase }}
          </span>
          <p class="status-note" *ngIf="item.request_status === 'pending'">
            Your submission is under review. You will be notified once it's processed.
          </p>
          <p class="status-note approved" *ngIf="item.request_status === 'approved'">
            Your CPD submission has been approved and the units have been credited.
          </p>
          <p class="status-note rejected" *ngIf="item.request_status === 'rejected'">
            Your submission was rejected. Please check your supporting documents and resubmit.
          </p>
        </div>
      </div>

    </div>

    <!-- Sidebar -->
    <div class="detail-sidebar">
      <div class="detail-card sidebar-card">
        <div class="section-header">
          <i class="bi bi-bar-chart-line"></i>
          <h3>Summary</h3>
        </div>
        <div class="summary-items">
          <div class="sum-item">
            <i class="bi bi-award-fill"></i>
            <div>
              <span class="sum-label">CPD Units</span>
              <span class="sum-val">{{ item.units }}</span>
            </div>
          </div>
          <div class="sum-item">
            <i class="bi bi-calendar-event"></i>
            <div>
              <span class="sum-label">Date</span>
              <span class="sum-val">{{ item.activity_date ? (item.activity_date | date:'MMM d, y') : '\u2014' }}</span>
            </div>
          </div>
          <div class="sum-item">
            <i class="bi bi-tag-fill"></i>
            <div>
              <span class="sum-label">Category</span>
              <span class="sum-val">{{ item.category || '\u2014' }}</span>
            </div>
          </div>
          <div class="sum-item">
            <i class="bi bi-building"></i>
            <div>
              <span class="sum-label">Provider</span>
              <span class="sum-val">{{ item.provider || '\u2014' }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

</div>
`, styles: ['/* src/app/pages/cpd-activity-history/cpd-activity-detail/cpd-activity-detail.component.scss */\n:host {\n  --primary: #14362D;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #E2E8E6;\n  --text: #0F2018;\n  --text-2: #4B5C55;\n  --text-3: #7B9085;\n  --r: 12px;\n  --r-lg: 16px;\n  --t: 200ms ease;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,.06);\n}\n.detail-page {\n  width: 100%;\n  min-height: 100vh;\n  background: var(--bg);\n  padding: 28px 32px 60px;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  box-sizing: border-box;\n}\n@media (max-width: 768px) {\n  .detail-page {\n    padding: 16px 16px 40px;\n  }\n}\n.page-header {\n  margin-bottom: 24px;\n}\n.breadcrumb {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.back-btn {\n  width: 36px;\n  height: 36px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  cursor: pointer;\n  color: var(--text-2);\n  transition: var(--t);\n  font-size: 16px;\n}\n.back-btn:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.breadcrumb-trail {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 13px;\n}\n.breadcrumb-trail .crumb-link {\n  color: var(--accent);\n  text-decoration: none;\n  font-weight: 500;\n}\n.breadcrumb-trail .crumb-link:hover {\n  text-decoration: underline;\n}\n.breadcrumb-trail .crumb-sep {\n  color: var(--text-3);\n  font-size: 11px;\n}\n.breadcrumb-trail .crumb-current {\n  color: var(--text-2);\n  font-weight: 600;\n}\n.loading-state {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 80px 20px;\n  color: var(--text-3);\n}\n.loading-state p {\n  font-size: 14px;\n  margin-top: 12px;\n}\n.spinner {\n  width: 36px;\n  height: 36px;\n  border: 3px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: spin 0.7s linear infinite;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.detail-layout {\n  display: grid;\n  grid-template-columns: 1fr 280px;\n  gap: 20px;\n  align-items: start;\n}\n@media (max-width: 900px) {\n  .detail-layout {\n    grid-template-columns: 1fr;\n  }\n}\n.detail-main,\n.detail-sidebar {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.detail-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n}\n.card-header {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 18px 20px;\n}\n.title-icon {\n  width: 52px;\n  height: 52px;\n  flex-shrink: 0;\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: white;\n}\n.title-icon.icon-event {\n  background:\n    linear-gradient(\n      135deg,\n      #10B981,\n      #059669);\n}\n.title-icon.icon-submission {\n  background:\n    linear-gradient(\n      135deg,\n      #3B82F6,\n      #2563EB);\n}\n.title-info {\n  flex: 1;\n}\n.title-info h2 {\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--text);\n  margin: 0 0 6px;\n  line-height: 1.3;\n}\n.source-badge {\n  font-size: 11px;\n  font-weight: 700;\n  padding: 3px 10px;\n  border-radius: 20px;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.source-badge.participation {\n  background: #D1FAE5;\n  color: #065F46;\n}\n.source-badge.submission {\n  background: #DBEAFE;\n  color: #1D4ED8;\n}\n.section-header {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 14px 20px;\n  border-bottom: 1px solid var(--border);\n  background:\n    linear-gradient(\n      90deg,\n      var(--bg) 0%,\n      var(--card) 100%);\n}\n.section-header i {\n  color: var(--accent);\n  font-size: 15px;\n}\n.section-header h3 {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text);\n  margin: 0;\n}\n.info-grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 16px 24px;\n  padding: 20px;\n}\n@media (max-width: 600px) {\n  .info-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.info-item {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.info-label {\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-3);\n}\n.info-value {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text);\n}\n.units-badge {\n  display: inline-flex;\n  align-items: center;\n  background: var(--accent-light);\n  color: var(--primary);\n  font-weight: 700;\n  font-size: 14px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  width: fit-content;\n}\n.status-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 700;\n  padding: 5px 12px;\n  border-radius: 20px;\n  text-transform: capitalize;\n  flex-shrink: 0;\n}\n.status-pill.status-approved {\n  background: #D1FAE5;\n  color: #065F46;\n}\n.status-pill.status-rejected {\n  background: #FEE2E2;\n  color: #991B1B;\n}\n.status-pill.status-pending {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.status-pill.lg {\n  font-size: 14px;\n  padding: 7px 16px;\n}\n.status-block {\n  padding: 20px;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 12px;\n}\n.status-note {\n  font-size: 13px;\n  color: var(--text-2);\n  margin: 0;\n  line-height: 1.5;\n  background: var(--bg);\n  padding: 10px 14px;\n  border-radius: var(--r);\n  border-left: 3px solid var(--border);\n}\n.status-note.approved {\n  border-left-color: #10B981;\n}\n.status-note.rejected {\n  border-left-color: #DC2626;\n}\n.summary-items {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  padding: 20px;\n}\n.sum-item {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.sum-item i {\n  font-size: 18px;\n  color: var(--accent);\n  width: 22px;\n  text-align: center;\n  flex-shrink: 0;\n}\n.sum-item div {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.sum-label {\n  font-size: 11px;\n  color: var(--text-3);\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.sum-val {\n  font-size: 13px;\n  color: var(--text);\n  font-weight: 600;\n}\n/*# sourceMappingURL=cpd-activity-detail.component.css.map */\n'] }]
  }], () => [{ type: ActivatedRoute }, { type: Router }, { type: CpdService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CpdActivityDetailComponent, { className: "CpdActivityDetailComponent", filePath: "app/pages/cpd-activity-history/cpd-activity-detail/cpd-activity-detail.component.ts", lineNumber: 13 });
})();
export {
  CpdActivityDetailComponent
};
//# sourceMappingURL=chunk-Z57LP5IU.js.map
