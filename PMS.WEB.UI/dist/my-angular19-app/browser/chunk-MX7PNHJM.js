import {
  ApiService
} from "./chunk-OZO52FZW.js";
import {
  TokenService
} from "./chunk-RLOKVC3F.js";
import {
  ActivatedRoute,
  Router,
  RouterModule
} from "./chunk-P42OOR57.js";
import "./chunk-ISJUEPJY.js";
import "./chunk-OZNHZY64.js";
import {
  CommonModule,
  Component,
  NgClass,
  NgIf,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-NHDL425O.js";
import "./chunk-YP43Q66R.js";

// src/app/pages/event-checkin/event-checkin.component.ts
function EventCheckInComponent_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275element(1, "div", 14);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Processing your check-in\u2026");
    \u0275\u0275elementEnd()();
  }
}
function EventCheckInComponent_div_11_p_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.eventTitle);
  }
}
function EventCheckInComponent_div_11_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275element(1, "i", 26);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", ctx_r1.cpdUnits, " CPD Unit", ctx_r1.cpdUnits !== 1 ? "s" : "", " Awarded");
  }
}
function EventCheckInComponent_div_11_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275element(1, "i", 28);
    \u0275\u0275text(2, " You've been registered and checked in to this event. ");
    \u0275\u0275elementEnd();
  }
}
function EventCheckInComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 15)(1, "div", 16);
    \u0275\u0275element(2, "i", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 18);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, EventCheckInComponent_div_11_p_5_Template, 2, 1, "p", 19)(6, EventCheckInComponent_div_11_div_6_Template, 4, 2, "div", 20)(7, EventCheckInComponent_div_11_div_7_Template, 3, 0, "div", 21);
    \u0275\u0275elementStart(8, "button", 22);
    \u0275\u0275listener("click", function EventCheckInComponent_div_11_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goToEvents());
    });
    \u0275\u0275element(9, "i", 23);
    \u0275\u0275text(10, " View My Events ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.actionIcon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r1.actionLabel, "!");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.eventTitle);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.action === "CHECK_OUT" && ctx_r1.cpdUnits > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.action === "REGISTERED_AND_CHECKED_IN");
  }
}
function EventCheckInComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 29)(1, "div", 30);
    \u0275\u0275element(2, "i", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 18);
    \u0275\u0275text(4, "Already Complete");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 24);
    \u0275\u0275text(6, "Your attendance for this event has already been fully recorded.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 22);
    \u0275\u0275listener("click", function EventCheckInComponent_div_12_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goToEvents());
    });
    \u0275\u0275element(8, "i", 23);
    \u0275\u0275text(9, " View My Events ");
    \u0275\u0275elementEnd()();
  }
}
function EventCheckInComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 32)(1, "div", 33);
    \u0275\u0275element(2, "i", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 18);
    \u0275\u0275text(4, "Not Registered");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 24);
    \u0275\u0275text(6, " You're not registered for this event yet. Register first to check in. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 22);
    \u0275\u0275listener("click", function EventCheckInComponent_div_13_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goToEvents());
    });
    \u0275\u0275element(8, "i", 35);
    \u0275\u0275text(9, " Browse Events ");
    \u0275\u0275elementEnd()();
  }
}
function EventCheckInComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 36)(1, "div", 37);
    \u0275\u0275element(2, "i", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 18);
    \u0275\u0275text(4, "Check-In Failed");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 24);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 39);
    \u0275\u0275listener("click", function EventCheckInComponent_div_14_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goToEvents());
    });
    \u0275\u0275element(8, "i", 40);
    \u0275\u0275text(9, " Back to Events ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.errorMessage);
  }
}
function EventCheckInComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36)(1, "div", 37);
    \u0275\u0275element(2, "i", 41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 18);
    \u0275\u0275text(4, "Sign In Required");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 24);
    \u0275\u0275text(6, "Please sign in to your PMS account to check in.");
    \u0275\u0275elementEnd()();
  }
}
var EventCheckInComponent = class _EventCheckInComponent {
  route;
  router;
  api;
  tokenService;
  state = "loading";
  action = "";
  // 'CHECK_IN' | 'CHECK_OUT' | 'REGISTERED_AND_CHECKED_IN'
  cpdUnits = 0;
  eventTitle = "";
  errorMessage = "";
  constructor(route, router, api, tokenService) {
    this.route = route;
    this.router = router;
    this.api = api;
    this.tokenService = tokenService;
  }
  ngOnInit() {
    if (!this.tokenService.get()) {
      const returnUrl = this.router.url;
      this.router.navigate(["/auth/sign-in"], { queryParams: { returnUrl } });
      return;
    }
    const token = this.route.snapshot.queryParamMap.get("token");
    if (!token) {
      this.state = "error";
      this.errorMessage = "No event token found in the QR code.";
      return;
    }
    this.api.post("events/scan", { qrData: token }).subscribe({
      next: (res) => {
        this.action = res.action || "CHECK_IN";
        this.cpdUnits = res.cpdUnits || 0;
        this.eventTitle = res.eventTitle || "";
        if (res.action === "ALREADY_COMPLETE") {
          this.state = "already-done";
        } else {
          this.state = "success";
        }
      },
      error: (err) => {
        const msg = err.error?.message || "";
        if (msg.toLowerCase().includes("not registered")) {
          this.state = "not-registered";
        } else {
          this.state = "error";
          this.errorMessage = msg || "Check-in failed. Please try again.";
        }
      }
    });
  }
  get actionLabel() {
    switch (this.action) {
      case "CHECK_IN":
      case "REGISTERED_AND_CHECKED_IN":
        return "Checked In";
      case "CHECK_OUT":
        return "Checked Out";
      default:
        return "Attendance Recorded";
    }
  }
  get actionIcon() {
    switch (this.action) {
      case "CHECK_IN":
      case "REGISTERED_AND_CHECKED_IN":
        return "bi-box-arrow-in-right";
      case "CHECK_OUT":
        return "bi-patch-check-fill";
      default:
        return "bi-check-circle-fill";
    }
  }
  goToEvents() {
    this.router.navigate(["/member/events"]);
  }
  static \u0275fac = function EventCheckInComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EventCheckInComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ApiService), \u0275\u0275directiveInject(TokenService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EventCheckInComponent, selectors: [["app-event-checkin"]], decls: 16, vars: 6, consts: [[1, "checkin-page"], [1, "checkin-card"], [1, "ck-header"], [1, "ck-logo"], [1, "bi", "bi-heart-pulse-fill"], [1, "ck-org"], [1, "ck-org-name"], [1, "ck-org-sub"], ["class", "ck-body ck-loading", 4, "ngIf"], ["class", "ck-body ck-success", 4, "ngIf"], ["class", "ck-body ck-already", 4, "ngIf"], ["class", "ck-body ck-warn", 4, "ngIf"], ["class", "ck-body ck-error", 4, "ngIf"], [1, "ck-body", "ck-loading"], [1, "ck-spinner"], [1, "ck-body", "ck-success"], [1, "ck-icon-wrap", "success-icon"], [1, "bi", 3, "ngClass"], [1, "ck-title"], ["class", "ck-subtitle", 4, "ngIf"], ["class", "ck-cpd-badge", 4, "ngIf"], ["class", "ck-note", 4, "ngIf"], [1, "ck-btn", "primary", 3, "click"], [1, "bi", "bi-calendar-check"], [1, "ck-subtitle"], [1, "ck-cpd-badge"], [1, "bi", "bi-award-fill"], [1, "ck-note"], [1, "bi", "bi-info-circle"], [1, "ck-body", "ck-already"], [1, "ck-icon-wrap", "info-icon"], [1, "bi", "bi-check2-circle"], [1, "ck-body", "ck-warn"], [1, "ck-icon-wrap", "warn-icon"], [1, "bi", "bi-exclamation-triangle-fill"], [1, "bi", "bi-calendar-plus"], [1, "ck-body", "ck-error"], [1, "ck-icon-wrap", "error-icon"], [1, "bi", "bi-x-circle-fill"], [1, "ck-btn", "secondary", 3, "click"], [1, "bi", "bi-arrow-left"], [1, "bi", "bi-lock-fill"]], template: function EventCheckInComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div", 5)(6, "span", 6);
      \u0275\u0275text(7, "Pampanga Medical Society");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "span", 7);
      \u0275\u0275text(9, "Event Check-In");
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(10, EventCheckInComponent_div_10_Template, 4, 0, "div", 8)(11, EventCheckInComponent_div_11_Template, 11, 5, "div", 9)(12, EventCheckInComponent_div_12_Template, 10, 0, "div", 10)(13, EventCheckInComponent_div_13_Template, 10, 0, "div", 11)(14, EventCheckInComponent_div_14_Template, 10, 1, "div", 12)(15, EventCheckInComponent_div_15_Template, 7, 0, "div", 12);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(10);
      \u0275\u0275property("ngIf", ctx.state === "loading");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.state === "success");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.state === "already-done");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.state === "not-registered");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.state === "error");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.state === "unauthorized");
    }
  }, dependencies: [CommonModule, NgClass, NgIf, RouterModule], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --accent: #2E7D6B;\n  --green-100: #D1FAE5;\n  --green-700: #047857;\n  --green-500: #10B981;\n  --r: 16px;\n}\n.checkin-page[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background:\n    linear-gradient(\n      135deg,\n      #0F2E26 0%,\n      #14362D 50%,\n      #1A5044 100%);\n  padding: 20px;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n}\n.checkin-card[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 24px;\n  width: 100%;\n  max-width: 420px;\n  overflow: hidden;\n  box-shadow: 0 32px 80px rgba(0, 0, 0, 0.35);\n}\n.ck-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 24px 28px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-bottom: 1px solid rgba(255, 255, 255, 0.08);\n}\n.ck-logo[_ngcontent-%COMP%] {\n  width: 46px;\n  height: 46px;\n  background: rgba(255, 255, 255, 0.15);\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: #6EE7B7;\n  flex-shrink: 0;\n}\n.ck-org[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.ck-org[_ngcontent-%COMP%]   .ck-org-name[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n  color: #fff;\n}\n.ck-org[_ngcontent-%COMP%]   .ck-org-sub[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.6);\n}\n.ck-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  padding: 40px 32px 36px;\n  gap: 12px;\n}\n.ck-title[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 800;\n  color: #111;\n  margin: 0;\n}\n.ck-subtitle[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #6B7280;\n  line-height: 1.55;\n  margin: 0;\n  max-width: 300px;\n}\n.ck-icon-wrap[_ngcontent-%COMP%] {\n  width: 80px;\n  height: 80px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 36px;\n  margin-bottom: 4px;\n}\n.ck-icon-wrap.success-icon[_ngcontent-%COMP%] {\n  background: var(--green-100);\n  color: var(--green-700);\n}\n.ck-icon-wrap.info-icon[_ngcontent-%COMP%] {\n  background: #DBEAFE;\n  color: #1D4ED8;\n}\n.ck-icon-wrap.warn-icon[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: #D97706;\n}\n.ck-icon-wrap.error-icon[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: #DC2626;\n}\n.ck-loading[_ngcontent-%COMP%] {\n  padding: 60px 32px;\n  gap: 16px;\n}\n.ck-loading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #6B7280;\n  margin: 0;\n}\n.ck-spinner[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border: 4px solid #E5E7EB;\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n.ck-cpd-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  background:\n    linear-gradient(\n      135deg,\n      #D1FAE5,\n      #A7F3D0);\n  border: 1.5px solid #6EE7B7;\n  border-radius: 30px;\n  padding: 10px 20px;\n  font-size: 15px;\n  font-weight: 700;\n  color: #065F46;\n}\n.ck-cpd-badge[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 18px;\n  color: #059669;\n}\n.ck-note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  background: #F0FDF4;\n  border: 1px solid #BBF7D0;\n  border-radius: 10px;\n  padding: 12px 16px;\n  font-size: 13px;\n  color: #065F46;\n  text-align: left;\n  max-width: 340px;\n}\n.ck-note[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 16px;\n  flex-shrink: 0;\n  margin-top: 1px;\n}\n.ck-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 28px;\n  border-radius: 12px;\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  border: none;\n  transition: all 180ms ease;\n  margin-top: 8px;\n  text-decoration: none;\n}\n.ck-btn.primary[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  box-shadow: 0 4px 14px rgba(20, 54, 45, 0.3);\n}\n.ck-btn.primary[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 18px rgba(20, 54, 45, 0.4);\n}\n.ck-btn.secondary[_ngcontent-%COMP%] {\n  background: #F3F4F6;\n  color: #374151;\n}\n.ck-btn.secondary[_ngcontent-%COMP%]:hover {\n  background: #E5E7EB;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=event-checkin.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EventCheckInComponent, [{
    type: Component,
    args: [{ selector: "app-event-checkin", standalone: true, imports: [CommonModule, RouterModule], template: `<div class="checkin-page">
  <div class="checkin-card">

    <!-- PMS Header -->
    <div class="ck-header">
      <div class="ck-logo"><i class="bi bi-heart-pulse-fill"></i></div>
      <div class="ck-org">
        <span class="ck-org-name">Pampanga Medical Society</span>
        <span class="ck-org-sub">Event Check-In</span>
      </div>
    </div>

    <!-- \u2500\u2500 Loading \u2500\u2500 -->
    <div *ngIf="state === 'loading'" class="ck-body ck-loading">
      <div class="ck-spinner"></div>
      <p>Processing your check-in\u2026</p>
    </div>

    <!-- \u2500\u2500 Success \u2500\u2500 -->
    <div *ngIf="state === 'success'" class="ck-body ck-success">
      <div class="ck-icon-wrap success-icon">
        <i class="bi" [ngClass]="actionIcon"></i>
      </div>
      <h2 class="ck-title">{{ actionLabel }}!</h2>
      <p class="ck-subtitle" *ngIf="eventTitle">{{ eventTitle }}</p>

      <!-- CHECK_OUT: show CPD earned -->
      <div class="ck-cpd-badge" *ngIf="action === 'CHECK_OUT' && cpdUnits > 0">
        <i class="bi bi-award-fill"></i>
        <span>{{ cpdUnits }} CPD Unit{{ cpdUnits !== 1 ? 's' : '' }} Awarded</span>
      </div>

      <!-- REGISTERED_AND_CHECKED_IN -->
      <div class="ck-note" *ngIf="action === 'REGISTERED_AND_CHECKED_IN'">
        <i class="bi bi-info-circle"></i>
        You've been registered and checked in to this event.
      </div>

      <button class="ck-btn primary" (click)="goToEvents()">
        <i class="bi bi-calendar-check"></i> View My Events
      </button>
    </div>

    <!-- \u2500\u2500 Already done \u2500\u2500 -->
    <div *ngIf="state === 'already-done'" class="ck-body ck-already">
      <div class="ck-icon-wrap info-icon">
        <i class="bi bi-check2-circle"></i>
      </div>
      <h2 class="ck-title">Already Complete</h2>
      <p class="ck-subtitle">Your attendance for this event has already been fully recorded.</p>
      <button class="ck-btn primary" (click)="goToEvents()">
        <i class="bi bi-calendar-check"></i> View My Events
      </button>
    </div>

    <!-- \u2500\u2500 Not registered \u2500\u2500 -->
    <div *ngIf="state === 'not-registered'" class="ck-body ck-warn">
      <div class="ck-icon-wrap warn-icon">
        <i class="bi bi-exclamation-triangle-fill"></i>
      </div>
      <h2 class="ck-title">Not Registered</h2>
      <p class="ck-subtitle">
        You're not registered for this event yet. Register first to check in.
      </p>
      <button class="ck-btn primary" (click)="goToEvents()">
        <i class="bi bi-calendar-plus"></i> Browse Events
      </button>
    </div>

    <!-- \u2500\u2500 Error \u2500\u2500 -->
    <div *ngIf="state === 'error'" class="ck-body ck-error">
      <div class="ck-icon-wrap error-icon">
        <i class="bi bi-x-circle-fill"></i>
      </div>
      <h2 class="ck-title">Check-In Failed</h2>
      <p class="ck-subtitle">{{ errorMessage }}</p>
      <button class="ck-btn secondary" (click)="goToEvents()">
        <i class="bi bi-arrow-left"></i> Back to Events
      </button>
    </div>

    <!-- Unauthorized (shouldn't reach here \u2014 redirect happens in ts) -->
    <div *ngIf="state === 'unauthorized'" class="ck-body ck-error">
      <div class="ck-icon-wrap error-icon">
        <i class="bi bi-lock-fill"></i>
      </div>
      <h2 class="ck-title">Sign In Required</h2>
      <p class="ck-subtitle">Please sign in to your PMS account to check in.</p>
    </div>

  </div>
</div>
`, styles: ['/* src/app/pages/event-checkin/event-checkin.component.scss */\n:host {\n  --primary: #14362D;\n  --accent: #2E7D6B;\n  --green-100: #D1FAE5;\n  --green-700: #047857;\n  --green-500: #10B981;\n  --r: 16px;\n}\n.checkin-page {\n  min-height: 100vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background:\n    linear-gradient(\n      135deg,\n      #0F2E26 0%,\n      #14362D 50%,\n      #1A5044 100%);\n  padding: 20px;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n}\n.checkin-card {\n  background: #fff;\n  border-radius: 24px;\n  width: 100%;\n  max-width: 420px;\n  overflow: hidden;\n  box-shadow: 0 32px 80px rgba(0, 0, 0, 0.35);\n}\n.ck-header {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 24px 28px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-bottom: 1px solid rgba(255, 255, 255, 0.08);\n}\n.ck-logo {\n  width: 46px;\n  height: 46px;\n  background: rgba(255, 255, 255, 0.15);\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: #6EE7B7;\n  flex-shrink: 0;\n}\n.ck-org {\n  display: flex;\n  flex-direction: column;\n}\n.ck-org .ck-org-name {\n  font-size: 16px;\n  font-weight: 800;\n  color: #fff;\n}\n.ck-org .ck-org-sub {\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.6);\n}\n.ck-body {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  padding: 40px 32px 36px;\n  gap: 12px;\n}\n.ck-title {\n  font-size: 24px;\n  font-weight: 800;\n  color: #111;\n  margin: 0;\n}\n.ck-subtitle {\n  font-size: 14px;\n  color: #6B7280;\n  line-height: 1.55;\n  margin: 0;\n  max-width: 300px;\n}\n.ck-icon-wrap {\n  width: 80px;\n  height: 80px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 36px;\n  margin-bottom: 4px;\n}\n.ck-icon-wrap.success-icon {\n  background: var(--green-100);\n  color: var(--green-700);\n}\n.ck-icon-wrap.info-icon {\n  background: #DBEAFE;\n  color: #1D4ED8;\n}\n.ck-icon-wrap.warn-icon {\n  background: #FEF3C7;\n  color: #D97706;\n}\n.ck-icon-wrap.error-icon {\n  background: #FEE2E2;\n  color: #DC2626;\n}\n.ck-loading {\n  padding: 60px 32px;\n  gap: 16px;\n}\n.ck-loading p {\n  font-size: 14px;\n  color: #6B7280;\n  margin: 0;\n}\n.ck-spinner {\n  width: 48px;\n  height: 48px;\n  border: 4px solid #E5E7EB;\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n}\n.ck-cpd-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  background:\n    linear-gradient(\n      135deg,\n      #D1FAE5,\n      #A7F3D0);\n  border: 1.5px solid #6EE7B7;\n  border-radius: 30px;\n  padding: 10px 20px;\n  font-size: 15px;\n  font-weight: 700;\n  color: #065F46;\n}\n.ck-cpd-badge i {\n  font-size: 18px;\n  color: #059669;\n}\n.ck-note {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  background: #F0FDF4;\n  border: 1px solid #BBF7D0;\n  border-radius: 10px;\n  padding: 12px 16px;\n  font-size: 13px;\n  color: #065F46;\n  text-align: left;\n  max-width: 340px;\n}\n.ck-note i {\n  font-size: 16px;\n  flex-shrink: 0;\n  margin-top: 1px;\n}\n.ck-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 28px;\n  border-radius: 12px;\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  border: none;\n  transition: all 180ms ease;\n  margin-top: 8px;\n  text-decoration: none;\n}\n.ck-btn.primary {\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  box-shadow: 0 4px 14px rgba(20, 54, 45, 0.3);\n}\n.ck-btn.primary:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 18px rgba(20, 54, 45, 0.4);\n}\n.ck-btn.secondary {\n  background: #F3F4F6;\n  color: #374151;\n}\n.ck-btn.secondary:hover {\n  background: #E5E7EB;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=event-checkin.component.css.map */\n'] }]
  }], () => [{ type: ActivatedRoute }, { type: Router }, { type: ApiService }, { type: TokenService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EventCheckInComponent, { className: "EventCheckInComponent", filePath: "app/pages/event-checkin/event-checkin.component.ts", lineNumber: 16 });
})();
export {
  EventCheckInComponent
};
//# sourceMappingURL=chunk-MX7PNHJM.js.map
