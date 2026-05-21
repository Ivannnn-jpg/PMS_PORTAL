import {
  ActivatedRoute,
  Router,
  RouterLink,
  RouterModule
} from "./chunk-P42OOR57.js";
import {
  environment
} from "./chunk-ISJUEPJY.js";
import {
  HttpClient
} from "./chunk-OZNHZY64.js";
import {
  CommonModule,
  Component,
  NgIf,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-NHDL425O.js";
import "./chunk-YP43Q66R.js";

// src/app/core/auth/verify-email/verify-email.component.ts
function VerifyEmailComponent_ng_container_43_span_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 66);
  }
}
function VerifyEmailComponent_ng_container_43_i_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 67);
  }
}
function VerifyEmailComponent_ng_container_43_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 45)(2, "div", 46);
    \u0275\u0275element(3, "i", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "h2");
    \u0275\u0275text(6, "Verification Required");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8, "Redirecting you to code verification...");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 47)(10, "div", 48);
    \u0275\u0275element(11, "i", 49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 50);
    \u0275\u0275text(13, " We sent a 6-digit verification code to ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 51);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 52);
    \u0275\u0275element(17, "div", 53);
    \u0275\u0275elementStart(18, "span");
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 54)(21, "div", 55)(22, "div", 56);
    \u0275\u0275text(23, "1");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "span");
    \u0275\u0275text(25, "Open your email inbox");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 55)(27, "div", 56);
    \u0275\u0275text(28, "2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "span");
    \u0275\u0275text(30, " Find the email from ");
    \u0275\u0275elementStart(31, "strong");
    \u0275\u0275text(32, "Pampanga Medical Society");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(33, "div", 55)(34, "div", 56);
    \u0275\u0275text(35, "3");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "span");
    \u0275\u0275text(37, " Enter the ");
    \u0275\u0275elementStart(38, "strong");
    \u0275\u0275text(39, "6-digit verification code");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(40, "div", 57);
    \u0275\u0275element(41, "i", 58);
    \u0275\u0275elementStart(42, "span");
    \u0275\u0275text(43, " Check your spam or junk folder if you don't see the verification email within a few minutes. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "button", 59);
    \u0275\u0275listener("click", function VerifyEmailComponent_ng_container_43_Template_button_click_44_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goToVerifyCode());
    });
    \u0275\u0275element(45, "i", 60);
    \u0275\u0275text(46, " Enter Verification Code Now ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "button", 61);
    \u0275\u0275listener("click", function VerifyEmailComponent_ng_container_43_Template_button_click_47_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.resendVerification());
    });
    \u0275\u0275template(48, VerifyEmailComponent_ng_container_43_span_48_Template, 1, 0, "span", 62)(49, VerifyEmailComponent_ng_container_43_i_49_Template, 1, 0, "i", 63);
    \u0275\u0275text(50);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "a", 64);
    \u0275\u0275element(52, "i", 65);
    \u0275\u0275text(53, " Back to Registration ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(15);
    \u0275\u0275textInterpolate1(" ", ctx_r1.registeredEmail, " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" Redirecting in ", ctx_r1.countdown, "... ");
    \u0275\u0275advance(28);
    \u0275\u0275property("disabled", ctx_r1.isResending);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isResending);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isResending);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.isResending ? "Sending Verification Code..." : "Resend Verification Code", " ");
  }
}
function VerifyEmailComponent_ng_container_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 45)(2, "div", 46);
    \u0275\u0275element(3, "i", 44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "h2");
    \u0275\u0275text(6, "Verifying Code");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8, "Please wait a moment\u2026");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 47)(10, "div", 68);
    \u0275\u0275element(11, "span", 69);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 50);
    \u0275\u0275text(13, " We are verifying your email address. This will only take a second. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
}
function VerifyEmailComponent_ng_container_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 45)(2, "div", 70);
    \u0275\u0275element(3, "i", 71);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "h2");
    \u0275\u0275text(6, "Email Verified!");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8, "Your account is now active");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 47)(10, "div", 72);
    \u0275\u0275element(11, "i", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 50);
    \u0275\u0275text(13, " Your email address has been successfully verified. You can now sign in and access the PMS Member Portal. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "a", 73);
    \u0275\u0275element(15, "i", 74);
    \u0275\u0275text(16, " Sign In to Your Account ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
}
function VerifyEmailComponent_ng_container_46_span_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 66);
  }
}
function VerifyEmailComponent_ng_container_46_i_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 67);
  }
}
function VerifyEmailComponent_ng_container_46_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 45)(2, "div", 75);
    \u0275\u0275element(3, "i", 76);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "h2");
    \u0275\u0275text(6, "Verification Failed");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8, "We could not verify your email");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 47)(10, "div", 77);
    \u0275\u0275element(11, "i", 78);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 79);
    \u0275\u0275element(13, "i", 80);
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "button", 81);
    \u0275\u0275listener("click", function VerifyEmailComponent_ng_container_46_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.resendVerification());
    });
    \u0275\u0275template(17, VerifyEmailComponent_ng_container_46_span_17_Template, 1, 0, "span", 62)(18, VerifyEmailComponent_ng_container_46_i_18_Template, 1, 0, "i", 63);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "a", 64);
    \u0275\u0275element(21, "i", 65);
    \u0275\u0275text(22, " Back to Registration ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(15);
    \u0275\u0275textInterpolate1(" ", ctx_r1.errorMessage, " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.isResending);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isResending);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isResending);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.isResending ? "Sending..." : "Request New Verification Code", " ");
  }
}
function VerifyEmailComponent_ng_container_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 45)(2, "div", 46);
    \u0275\u0275element(3, "i", 82);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "h2");
    \u0275\u0275text(6, "New Code Sent!");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8, "Check your inbox again");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 47)(10, "div", 72);
    \u0275\u0275element(11, "i", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 50);
    \u0275\u0275text(13, " A new verification code has been sent to ");
    \u0275\u0275elementStart(14, "strong");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 52);
    \u0275\u0275element(17, "div", 53);
    \u0275\u0275elementStart(18, "span");
    \u0275\u0275text(19, " Redirecting to verification page... ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(15);
    \u0275\u0275textInterpolate(ctx_r1.registeredEmail);
  }
}
var VerifyEmailComponent = class _VerifyEmailComponent {
  route;
  router;
  http;
  state = "pending";
  errorMessage = "";
  isResending = false;
  currentYear = (/* @__PURE__ */ new Date()).getFullYear();
  registeredEmail = "";
  countdown = 3;
  redirectTimer;
  constructor(route, router, http) {
    this.route = route;
    this.router = router;
    this.http = http;
  }
  // =========================================
  // INIT
  // =========================================
  ngOnInit() {
    this.registeredEmail = this.route.snapshot.queryParamMap.get("email") || "";
    if (!this.registeredEmail) {
      this.router.navigate(["/auth/register"]);
      return;
    }
    this.startRedirectCountdown();
  }
  // =========================================
  // AUTO REDIRECT
  // =========================================
  startRedirectCountdown() {
    clearInterval(this.redirectTimer);
    this.redirectTimer = setInterval(() => {
      if (this.countdown > 1) {
        this.countdown--;
      } else {
        clearInterval(this.redirectTimer);
        this.goToVerifyCode();
      }
    }, 1e3);
  }
  // =========================================
  // GO TO VERIFY CODE PAGE
  // =========================================
  goToVerifyCode() {
    this.router.navigate(["/auth/verify-code"], {
      queryParams: {
        email: this.registeredEmail
      }
    });
  }
  // =========================================
  // RESEND VERIFICATION
  // =========================================
  resendVerification() {
    if (this.isResending || !this.registeredEmail) {
      return;
    }
    this.isResending = true;
    this.http.post(`${environment.apiUrl}/auth/resend-verification`, {
      email: this.registeredEmail
    }).subscribe({
      next: (response) => {
        this.state = "resent";
        this.isResending = false;
        setTimeout(() => {
          this.goToVerifyCode();
        }, 1500);
      },
      error: (err) => {
        this.state = "error";
        this.errorMessage = err.error?.message || "Failed to resend verification code";
        this.isResending = false;
      }
    });
  }
  // =========================================
  // DESTROY
  // =========================================
  ngOnDestroy() {
    clearInterval(this.redirectTimer);
  }
  static \u0275fac = function VerifyEmailComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _VerifyEmailComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(HttpClient));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VerifyEmailComponent, selectors: [["app-verify-email"]], decls: 51, vars: 6, consts: [[1, "ve-page"], [1, "ve-bg"], [1, "bg-orb", "orb-1"], [1, "bg-orb", "orb-2"], [1, "bg-orb", "orb-3"], [1, "bg-orb", "orb-4"], ["viewBox", "0 0 200 800", "preserveAspectRatio", "xMidYMid slice", "xmlns", "http://www.w3.org/2000/svg", 1, "bg-dna"], ["d", "M30,0 C80,50 20,100 80,150 C140,200 80,250 80,300 C80,350 20,400 80,450 C140,500 80,550 30,600 C80,650 140,700 80,750 C20,800 80,850 30,900", 1, "strand-a"], ["d", "M70,0 C20,50 80,100 20,150 C-40,200 20,250 20,300 C20,350 80,400 20,450 C-40,500 20,550 70,600 C20,650 -40,700 20,750 C80,800 20,850 70,900", 1, "strand-b"], ["x1", "30", "y1", "0", "x2", "70", "y2", "0", 1, "rung"], ["x1", "80", "y1", "75", "x2", "20", "y2", "75", 1, "rung"], ["x1", "30", "y1", "150", "x2", "70", "y2", "150", 1, "rung"], ["x1", "80", "y1", "225", "x2", "20", "y2", "225", 1, "rung"], ["x1", "30", "y1", "300", "x2", "70", "y2", "300", 1, "rung"], ["x1", "80", "y1", "375", "x2", "20", "y2", "375", 1, "rung"], ["x1", "30", "y1", "450", "x2", "70", "y2", "450", 1, "rung"], ["x1", "80", "y1", "525", "x2", "20", "y2", "525", 1, "rung"], ["x1", "30", "y1", "600", "x2", "70", "y2", "600", 1, "rung"], ["x1", "80", "y1", "675", "x2", "20", "y2", "675", 1, "rung"], ["x1", "30", "y1", "750", "x2", "70", "y2", "750", 1, "rung"], [1, "bg-hex"], [1, "bg-spotlight"], [1, "bg-medical"], [1, "med-icon", "m1"], [1, "bi", "bi-heart-pulse-fill"], [1, "med-icon", "m2"], [1, "bi", "bi-envelope-check-fill"], [1, "med-icon", "m3"], [1, "bi", "bi-shield-check"], [1, "med-icon", "m4"], [1, "bi", "bi-heart-fill"], [1, "med-icon", "m5"], [1, "bi", "bi-person-badge-fill"], [1, "med-icon", "m6"], [1, "bi", "bi-hospital-fill"], [1, "med-icon", "m7"], [1, "bi", "bi-plus-circle-fill"], ["viewBox", "0 0 1440 120", "preserveAspectRatio", "none", "xmlns", "http://www.w3.org/2000/svg", 1, "bg-ecg"], ["d", "\n        M-60,60 L120,60 L148,60 L162,30 L176,90 L190,8 L204,90 L218,60 L400,60\n        L428,60 L442,30 L456,90 L470,8 L484,90 L498,60 L680,60\n        L708,60 L722,30 L736,90 L750,8 L764,90 L778,60 L960,60\n        L988,60 L1002,30 L1016,90 L1030,8 L1044,90 L1058,60 L1240,60\n        L1268,60 L1282,30 L1296,90 L1310,8 L1324,90 L1338,60 L1500,60\n      ", 1, "ecg-path"], ["cx", "0", "cy", "60", "r", "4", 1, "ecg-dot"], [1, "bg-vignette"], [1, "ve-card"], [4, "ngIf"], [1, "card-footer-note"], [1, "bi", "bi-shield-lock-fill"], [1, "card-top"], [1, "card-logo"], [1, "ve-body"], [1, "ve-icon-wrap", "pending"], [1, "bi", "bi-envelope-paper-heart-fill"], [1, "ve-desc"], [1, "ve-email"], [1, "redirect-box"], ["role", "status", 1, "spinner-border", "text-success"], [1, "ve-steps"], [1, "ve-step"], [1, "ve-step-num"], [1, "ve-note"], [1, "bi", "bi-info-circle-fill"], [1, "btn-resend", 3, "click"], [1, "bi", "bi-arrow-right-circle-fill"], [1, "btn-resend", "mt-3", 3, "click", "disabled"], ["class", "spinner-border spinner-border-sm me-2", 4, "ngIf"], ["class", "bi bi-arrow-repeat", 4, "ngIf"], ["routerLink", "/auth/register", 1, "btn-back-link"], [1, "bi", "bi-arrow-left"], [1, "spinner-border", "spinner-border-sm", "me-2"], [1, "bi", "bi-arrow-repeat"], [1, "ve-icon-wrap", "verifying"], [1, "big-spinner"], [1, "card-logo", "success-logo"], [1, "bi", "bi-patch-check-fill"], [1, "ve-icon-wrap", "success"], ["routerLink", "/auth/login", 1, "btn-signin-link"], [1, "bi", "bi-box-arrow-in-right"], [1, "card-logo", "error-logo"], [1, "bi", "bi-x-circle-fill"], [1, "ve-icon-wrap", "error"], [1, "bi", "bi-shield-exclamation"], [1, "ve-error-box"], [1, "bi", "bi-exclamation-triangle-fill"], [1, "btn-resend", 3, "click", "disabled"], [1, "bi", "bi-send-check-fill"]], template: function VerifyEmailComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
      \u0275\u0275element(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(6, "svg", 6)(7, "g");
      \u0275\u0275element(8, "path", 7)(9, "path", 8)(10, "line", 9)(11, "line", 10)(12, "line", 11)(13, "line", 12)(14, "line", 13)(15, "line", 14)(16, "line", 15)(17, "line", 16)(18, "line", 17)(19, "line", 18)(20, "line", 19);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275element(21, "div", 20)(22, "div", 21);
      \u0275\u0275elementStart(23, "div", 22)(24, "span", 23);
      \u0275\u0275element(25, "i", 24);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "span", 25);
      \u0275\u0275element(27, "i", 26);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "span", 27);
      \u0275\u0275element(29, "i", 28);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "span", 29);
      \u0275\u0275element(31, "i", 30);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "span", 31);
      \u0275\u0275element(33, "i", 32);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "span", 33);
      \u0275\u0275element(35, "i", 34);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "span", 35);
      \u0275\u0275element(37, "i", 36);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(38, "svg", 37);
      \u0275\u0275element(39, "path", 38)(40, "circle", 39);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275element(41, "div", 40);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(42, "div", 41);
      \u0275\u0275template(43, VerifyEmailComponent_ng_container_43_Template, 54, 6, "ng-container", 42)(44, VerifyEmailComponent_ng_container_44_Template, 14, 0, "ng-container", 42)(45, VerifyEmailComponent_ng_container_45_Template, 17, 0, "ng-container", 42)(46, VerifyEmailComponent_ng_container_46_Template, 23, 5, "ng-container", 42)(47, VerifyEmailComponent_ng_container_47_Template, 20, 1, "ng-container", 42);
      \u0275\u0275elementStart(48, "div", 43);
      \u0275\u0275element(49, "i", 44);
      \u0275\u0275text(50);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(43);
      \u0275\u0275property("ngIf", ctx.state === "pending");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.state === "verifying");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.state === "success");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.state === "error");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.state === "resent");
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" \xA9 ", ctx.currentYear, " Pampanga Medical Society ");
    }
  }, dependencies: [CommonModule, NgIf, RouterModule, RouterLink], styles: [`@charset "UTF-8";



[_nghost-%COMP%] {
  display: block;
  height: 100vh;
  width: 100%;
}
*[_ngcontent-%COMP%] {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
.ve-page[_ngcontent-%COMP%] {
  position: relative;
  min-height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #020c10;
  overflow: hidden;
  font-family:
    "Inter",
    system-ui,
    sans-serif;
}
.ve-bg[_ngcontent-%COMP%] {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}
.bg-orb[_ngcontent-%COMP%] {
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
  animation: _ngcontent-%COMP%_orbDrift linear infinite alternate;
  will-change: transform;
}
.orb-1[_ngcontent-%COMP%] {
  width: 720px;
  height: 720px;
  background:
    radial-gradient(
      circle at 40% 40%,
      rgba(20, 54, 45, 0.8) 0%,
      rgba(14, 42, 35, 0.4) 50%,
      transparent 70%);
  top: -240px;
  left: -200px;
  animation-duration: 18s;
}
.orb-2[_ngcontent-%COMP%] {
  width: 560px;
  height: 560px;
  background:
    radial-gradient(
      circle at 60% 60%,
      rgba(46, 125, 107, 0.55) 0%,
      rgba(20, 54, 45, 0.28) 55%,
      transparent 70%);
  bottom: -180px;
  right: -130px;
  animation-duration: 14s;
  animation-delay: -7s;
}
.orb-3[_ngcontent-%COMP%] {
  width: 400px;
  height: 400px;
  background:
    radial-gradient(
      circle,
      rgba(10, 80, 60, 0.42) 0%,
      transparent 65%);
  top: 28%;
  left: 52%;
  animation-duration: 22s;
  animation-delay: -11s;
}
.orb-4[_ngcontent-%COMP%] {
  width: 300px;
  height: 300px;
  background:
    radial-gradient(
      circle,
      rgba(30, 100, 80, 0.32) 0%,
      transparent 70%);
  top: 12%;
  right: 28%;
  animation-duration: 16s;
  animation-delay: -4s;
}
@keyframes _ngcontent-%COMP%_orbDrift {
  0% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(20px, -16px) scale(1.05);
  }
  66% {
    transform: translate(-14px, 22px) scale(0.97);
  }
  100% {
    transform: translate(24px, 10px) scale(1.07);
  }
}
.bg-dna[_ngcontent-%COMP%] {
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  width: 120px;
  opacity: 0.45;
  overflow: visible;
}
.strand-a[_ngcontent-%COMP%], 
.strand-b[_ngcontent-%COMP%] {
  fill: none;
  stroke-width: 1.6;
  stroke-linecap: round;
  animation: _ngcontent-%COMP%_dnaFloat 8s ease-in-out infinite alternate;
}
.strand-a[_ngcontent-%COMP%] {
  stroke: rgba(46, 125, 107, 0.55);
}
.strand-b[_ngcontent-%COMP%] {
  stroke: rgba(20, 54, 45, 0.7);
  animation-delay: -4s;
}
.rung[_ngcontent-%COMP%] {
  stroke: rgba(46, 125, 107, 0.3);
  stroke-width: 1;
  animation: _ngcontent-%COMP%_dnaFloat 8s ease-in-out infinite alternate;
}
@keyframes _ngcontent-%COMP%_dnaFloat {
  0% {
    transform: translateY(0);
  }
  100% {
    transform: translateY(-15px);
  }
}
.bg-hex[_ngcontent-%COMP%] {
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='100'%3E%3Cpath d='M28 0 L56 14 L56 42 L28 56 L0 42 L0 14 Z' fill='none' stroke='rgba(46,125,107,0.06)' stroke-width='0.8'/%3E%3Cpath d='M28 56 L56 70 L56 98 L28 112 L0 98 L0 70 Z' fill='none' stroke='rgba(46,125,107,0.06)' stroke-width='0.8'/%3E%3C/svg%3E");
  background-size: 56px 100px;
}
.bg-spotlight[_ngcontent-%COMP%] {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 900px;
  height: 600px;
  background:
    radial-gradient(
      ellipse at center,
      rgba(20, 54, 45, 0.2) 0%,
      rgba(46, 125, 107, 0.07) 40%,
      transparent 70%);
  border-radius: 50%;
  animation: _ngcontent-%COMP%_spotPulse 6s ease-in-out infinite alternate;
}
@keyframes _ngcontent-%COMP%_spotPulse {
  from {
    opacity: 0.7;
    transform: translate(-50%, -50%) scale(1);
  }
  to {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1.08);
  }
}
.redirect-box[_ngcontent-%COMP%] {
  margin-top: 24px;
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: 18px;
  border-radius: 16px;
  background: rgba(11, 139, 129, 0.08);
  color: #0b8b81;
  font-weight: 700;
}
.bg-medical[_ngcontent-%COMP%] {
  position: absolute;
  inset: 0;
}
.med-icon[_ngcontent-%COMP%] {
  position: absolute;
  color: rgba(46, 125, 107, 0.18);
  animation: _ngcontent-%COMP%_medFloat linear infinite;
  font-size: 22px;
}
.m1[_ngcontent-%COMP%] {
  top: 10%;
  right: 12%;
  font-size: 28px;
  animation-duration: 14s;
}
.m2[_ngcontent-%COMP%] {
  top: 30%;
  right: 6%;
  font-size: 16px;
  animation-duration: 18s;
  animation-delay: -5s;
}
.m3[_ngcontent-%COMP%] {
  top: 55%;
  right: 15%;
  font-size: 20px;
  animation-duration: 22s;
  animation-delay: -9s;
}
.m4[_ngcontent-%COMP%] {
  top: 75%;
  right: 8%;
  font-size: 14px;
  animation-duration: 16s;
  animation-delay: -3s;
}
.m5[_ngcontent-%COMP%] {
  top: 20%;
  left: 15%;
  font-size: 18px;
  animation-duration: 20s;
  animation-delay: -7s;
}
.m6[_ngcontent-%COMP%] {
  top: 65%;
  left: 10%;
  font-size: 22px;
  animation-duration: 26s;
  animation-delay: -12s;
}
.m7[_ngcontent-%COMP%] {
  top: 45%;
  left: 18%;
  font-size: 15px;
  animation-duration: 24s;
  animation-delay: -15s;
}
@keyframes _ngcontent-%COMP%_medFloat {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: 0.4;
  }
  25% {
    transform: translateY(-20px) rotate(10deg);
    opacity: 0.8;
  }
  50% {
    transform: translateY(-10px) rotate(-5deg);
    opacity: 0.5;
  }
  75% {
    transform: translateY(-28px) rotate(7deg);
    opacity: 0.75;
  }
  100% {
    transform: translateY(0) rotate(0deg);
    opacity: 0.4;
  }
}
.bg-ecg[_ngcontent-%COMP%] {
  position: absolute;
  bottom: 60px;
  left: 0;
  width: 100%;
  height: 120px;
  overflow: visible;
}
.ecg-path[_ngcontent-%COMP%] {
  fill: none;
  stroke: rgba(46, 125, 107, 0.55);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  filter: drop-shadow(0 0 4px rgba(46, 125, 107, 0.7)) drop-shadow(0 0 10px rgba(46, 125, 107, 0.35));
  stroke-dasharray: 2800;
  stroke-dashoffset: 2800;
  animation: _ngcontent-%COMP%_ecgDraw 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
@keyframes _ngcontent-%COMP%_ecgDraw {
  0% {
    stroke-dashoffset: 2800;
    opacity: 0;
  }
  5% {
    opacity: 1;
  }
  70% {
    stroke-dashoffset: 0;
    opacity: 1;
  }
  85% {
    stroke-dashoffset: -200;
    opacity: 0.6;
  }
  100% {
    stroke-dashoffset: -600;
    opacity: 0;
  }
}
.ecg-dot[_ngcontent-%COMP%] {
  fill: rgba(93, 212, 176, 0.9);
  filter: drop-shadow(0 0 6px rgba(93, 212, 176, 0.8));
  animation: _ngcontent-%COMP%_ecgDotMove 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
@keyframes _ngcontent-%COMP%_ecgDotMove {
  0% {
    cx: 0;
    opacity: 0;
  }
  5% {
    opacity: 1;
  }
  70% {
    cx: 1440;
    opacity: 1;
  }
  100% {
    cx: 1640;
    opacity: 0;
  }
}
.bg-vignette[_ngcontent-%COMP%] {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(
      ellipse at 50% 50%,
      transparent 35%,
      rgba(2, 12, 16, 0.6) 100%);
}
.ve-card[_ngcontent-%COMP%] {
  position: relative;
  z-index: 10;
  width: 100%;
  max-width: 460px;
  background: rgba(8, 18, 28, 0.92);
  backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 24px;
  padding: 40px 36px 32px;
  box-shadow:
    0 32px 64px rgba(0, 0, 0, 0.6),
    0 0 0 1px rgba(255, 255, 255, 0.04),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
  margin: 20px;
  animation: _ngcontent-%COMP%_cardIn 0.65s cubic-bezier(0.2, 0.9, 0.4, 1.1) both;
}
@keyframes _ngcontent-%COMP%_cardIn {
  from {
    opacity: 0;
    transform: translateY(28px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
.card-top[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 28px;
}
.card-logo[_ngcontent-%COMP%] {
  width: 52px;
  height: 52px;
  flex-shrink: 0;
  border-radius: 15px;
  background: rgba(46, 125, 107, 0.12);
  border: 1px solid rgba(46, 125, 107, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  color: #5dd4b0;
  box-shadow: 0 0 20px rgba(46, 125, 107, 0.15);
  transition: color 0.3s;
}
.card-logo.success-logo[_ngcontent-%COMP%] {
  color: #34d399;
  border-color: rgba(52, 211, 153, 0.35);
  background: rgba(52, 211, 153, 0.1);
}
.card-logo.error-logo[_ngcontent-%COMP%] {
  color: #f87171;
  border-color: rgba(248, 113, 113, 0.35);
  background: rgba(248, 113, 113, 0.08);
}
.card-top[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  font-size: 20px;
  font-weight: 800;
  color: rgba(255, 255, 255, 0.92);
  letter-spacing: -0.3px;
  margin-bottom: 3px;
}
.card-top[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.3);
  line-height: 1.4;
}
.ve-body[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 18px;
  animation: _ngcontent-%COMP%_fadeUp 0.4s ease both;
}
@keyframes _ngcontent-%COMP%_fadeUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.ve-icon-wrap[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  margin: 0 auto;
  font-size: 36px;
}
.ve-icon-wrap.pending[_ngcontent-%COMP%] {
  background: rgba(46, 125, 107, 0.1);
  border: 1px solid rgba(46, 125, 107, 0.25);
  color: #5dd4b0;
}
.ve-icon-wrap.verifying[_ngcontent-%COMP%] {
  background: rgba(46, 125, 107, 0.07);
  border: 1px solid rgba(46, 125, 107, 0.2);
}
.ve-icon-wrap.success[_ngcontent-%COMP%] {
  background: rgba(52, 211, 153, 0.1);
  border: 1px solid rgba(52, 211, 153, 0.3);
  color: #34d399;
}
.ve-icon-wrap.error[_ngcontent-%COMP%] {
  background: rgba(248, 113, 113, 0.08);
  border: 1px solid rgba(248, 113, 113, 0.25);
  color: #f87171;
}
.big-spinner[_ngcontent-%COMP%] {
  width: 40px;
  height: 40px;
  border: 3px solid rgba(46, 125, 107, 0.25);
  border-top-color: #5dd4b0;
  border-radius: 50%;
  animation: _ngcontent-%COMP%_spin 0.75s linear infinite;
  display: block;
}
@keyframes _ngcontent-%COMP%_spin {
  to {
    transform: rotate(360deg);
  }
}
.ve-desc[_ngcontent-%COMP%] {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
  line-height: 1.65;
  text-align: center;
}
.ve-desc[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {
  color: rgba(110, 231, 192, 0.8);
}
.ve-steps[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 10px;
  background: rgba(46, 125, 107, 0.06);
  border: 1px solid rgba(46, 125, 107, 0.15);
  border-radius: 14px;
  padding: 16px 18px;
}
.ve-step[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.45);
}
.ve-step[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {
  color: rgba(255, 255, 255, 0.7);
}
.ve-step-num[_ngcontent-%COMP%] {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
  border-radius: 50%;
  background: rgba(46, 125, 107, 0.2);
  border: 1px solid rgba(46, 125, 107, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
  color: #5dd4b0;
}
.ve-note[_ngcontent-%COMP%] {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 11.5px;
  color: rgba(255, 255, 255, 0.28);
  line-height: 1.5;
}
.ve-note[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  color: rgba(46, 125, 107, 0.6);
  flex-shrink: 0;
  margin-top: 1px;
}
.ve-error-box[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 9px;
  background: rgba(220, 38, 38, 0.08);
  border: 1px solid rgba(220, 38, 38, 0.22);
  border-radius: 10px;
  padding: 11px 14px;
  font-size: 12.5px;
  color: #f87171;
}
.ve-error-box[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 15px;
  flex-shrink: 0;
}
.btn-resend[_ngcontent-%COMP%] {
  width: 100%;
  height: 50px;
  background:
    linear-gradient(
      105deg,
      #14362D 0%,
      #2E7D6B 60%,
      #1a4a3a 100%);
  background-size: 200% 100%;
  background-position: 100% 0;
  color: white;
  border: none;
  border-radius: 13px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition:
    background-position 0.4s,
    transform 0.2s,
    box-shadow 0.25s;
  box-shadow: 0 4px 20px rgba(20, 54, 45, 0.55), 0 0 0 1px rgba(46, 125, 107, 0.3);
}
.btn-resend[_ngcontent-%COMP%]:hover:not(:disabled) {
  background-position: 0 0;
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(20, 54, 45, 0.7), 0 0 0 1px rgba(46, 125, 107, 0.5);
}
.btn-resend[_ngcontent-%COMP%]:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.btn-signin-link[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 50px;
  border-radius: 13px;
  background:
    linear-gradient(
      105deg,
      #14362D 0%,
      #2E7D6B 60%,
      #1a4a3a 100%);
  color: white;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 4px 20px rgba(20, 54, 45, 0.55), 0 0 0 1px rgba(46, 125, 107, 0.3);
  transition: opacity 0.2s, transform 0.2s;
}
.btn-signin-link[_ngcontent-%COMP%]:hover {
  opacity: 0.88;
  transform: translateY(-1px);
}
.btn-back-link[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  color: rgba(255, 255, 255, 0.3);
  font-size: 12.5px;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s;
}
.btn-back-link[_ngcontent-%COMP%]:hover {
  color: rgba(110, 231, 192, 0.7);
}
.btn-spinner[_ngcontent-%COMP%] {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: _ngcontent-%COMP%_spin 0.65s linear infinite;
  display: inline-block;
  flex-shrink: 0;
}
.card-footer-note[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  font-size: 10.5px;
  color: rgba(255, 255, 255, 0.18);
}
.card-footer-note[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 12px;
  color: rgba(46, 125, 107, 0.5);
}
@media (max-width: 480px) {
  .ve-card[_ngcontent-%COMP%] {
    padding: 32px 22px 26px;
    margin: 12px;
    border-radius: 20px;
  }
  .bg-dna[_ngcontent-%COMP%] {
    display: none;
  }
}
@media (max-height: 600px) {
  .ve-card[_ngcontent-%COMP%] {
    padding: 24px 28px;
  }
  .bg-ecg[_ngcontent-%COMP%] {
    display: none;
  }
}
/*# sourceMappingURL=verify-email.component.css.map */`] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VerifyEmailComponent, [{
    type: Component,
    args: [{ selector: "app-verify-email", standalone: true, imports: [
      CommonModule,
      RouterModule
    ], template: `<div class="ve-page">

  <!-- Background (matches member auth pages) -->
  <div class="ve-bg">
    <div class="bg-orb orb-1"></div>
    <div class="bg-orb orb-2"></div>
    <div class="bg-orb orb-3"></div>
    <div class="bg-orb orb-4"></div>

    <svg class="bg-dna" viewBox="0 0 200 800" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <g>
        <path class="strand-a" d="M30,0 C80,50 20,100 80,150 C140,200 80,250 80,300 C80,350 20,400 80,450 C140,500 80,550 30,600 C80,650 140,700 80,750 C20,800 80,850 30,900"/>
        <path class="strand-b" d="M70,0 C20,50 80,100 20,150 C-40,200 20,250 20,300 C20,350 80,400 20,450 C-40,500 20,550 70,600 C20,650 -40,700 20,750 C80,800 20,850 70,900"/>
        <line class="rung" x1="30" y1="0"   x2="70" y2="0"/>
        <line class="rung" x1="80" y1="75"  x2="20" y2="75"/>
        <line class="rung" x1="30" y1="150" x2="70" y2="150"/>
        <line class="rung" x1="80" y1="225" x2="20" y2="225"/>
        <line class="rung" x1="30" y1="300" x2="70" y2="300"/>
        <line class="rung" x1="80" y1="375" x2="20" y2="375"/>
        <line class="rung" x1="30" y1="450" x2="70" y2="450"/>
        <line class="rung" x1="80" y1="525" x2="20" y2="525"/>
        <line class="rung" x1="30" y1="600" x2="70" y2="600"/>
        <line class="rung" x1="80" y1="675" x2="20" y2="675"/>
        <line class="rung" x1="30" y1="750" x2="70" y2="750"/>
      </g>
    </svg>

    <div class="bg-hex"></div>
    <div class="bg-spotlight"></div>

    <div class="bg-medical">
      <span class="med-icon m1"><i class="bi bi-heart-pulse-fill"></i></span>
      <span class="med-icon m2"><i class="bi bi-envelope-check-fill"></i></span>
      <span class="med-icon m3"><i class="bi bi-shield-check"></i></span>
      <span class="med-icon m4"><i class="bi bi-heart-fill"></i></span>
      <span class="med-icon m5"><i class="bi bi-person-badge-fill"></i></span>
      <span class="med-icon m6"><i class="bi bi-hospital-fill"></i></span>
      <span class="med-icon m7"><i class="bi bi-plus-circle-fill"></i></span>
    </div>

    <svg class="bg-ecg" viewBox="0 0 1440 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <path class="ecg-path" d="
        M-60,60 L120,60 L148,60 L162,30 L176,90 L190,8 L204,90 L218,60 L400,60
        L428,60 L442,30 L456,90 L470,8 L484,90 L498,60 L680,60
        L708,60 L722,30 L736,90 L750,8 L764,90 L778,60 L960,60
        L988,60 L1002,30 L1016,90 L1030,8 L1044,90 L1058,60 L1240,60
        L1268,60 L1282,30 L1296,90 L1310,8 L1324,90 L1338,60 L1500,60
      "/>
      <circle class="ecg-dot" cx="0" cy="60" r="4"/>
    </svg>

    <div class="bg-vignette"></div>
  </div>

<div class="ve-card">

  <!-- ========================================= -->
  <!-- PENDING -->
  <!-- ========================================= -->

  <ng-container *ngIf="state === 'pending'">

    <div class="card-top">

      <div class="card-logo">
        <i class="bi bi-envelope-check-fill"></i>
      </div>

      <div>
        <h2>Verification Required</h2>
        <p>Redirecting you to code verification...</p>
      </div>

    </div>

    <div class="ve-body">

      <div class="ve-icon-wrap pending">
        <i class="bi bi-envelope-paper-heart-fill"></i>
      </div>

      <p class="ve-desc">
        We sent a 6-digit verification code to
      </p>

      <div class="ve-email">
        {{ registeredEmail }}
      </div>

      <!-- Redirect -->
      <div class="redirect-box">

        <div
          class="spinner-border text-success"
          role="status">
        </div>

        <span>
          Redirecting in {{ countdown }}...
        </span>

      </div>

      <!-- Steps -->
      <div class="ve-steps">

        <div class="ve-step">
          <div class="ve-step-num">1</div>
          <span>Open your email inbox</span>
        </div>

        <div class="ve-step">
          <div class="ve-step-num">2</div>
          <span>
            Find the email from
            <strong>Pampanga Medical Society</strong>
          </span>
        </div>

        <div class="ve-step">
          <div class="ve-step-num">3</div>
          <span>
            Enter the
            <strong>6-digit verification code</strong>
          </span>
        </div>

      </div>

      <!-- Note -->
      <div class="ve-note">

        <i class="bi bi-info-circle-fill"></i>

        <span>
          Check your spam or junk folder if you don't see the verification email within a few minutes.
        </span>

      </div>

      <!-- Go to Verify Code -->
      <button
        class="btn-resend"
        (click)="goToVerifyCode()">

        <i class="bi bi-arrow-right-circle-fill"></i>

        Enter Verification Code Now

      </button>

      <!-- Resend -->
      <button
        class="btn-resend mt-3"
        (click)="resendVerification()"
        [disabled]="isResending">

        <span
          *ngIf="isResending"
          class="spinner-border spinner-border-sm me-2">
        </span>

        <i
          *ngIf="!isResending"
          class="bi bi-arrow-repeat">
        </i>

        {{ isResending
          ? 'Sending Verification Code...'
          : 'Resend Verification Code'
        }}

      </button>

      <!-- Back -->
      <a
        routerLink="/auth/register"
        class="btn-back-link">

        <i class="bi bi-arrow-left"></i>

        Back to Registration

      </a>

    </div>

  </ng-container>

  <!-- ========================================= -->
  <!-- VERIFYING -->
  <!-- ========================================= -->

  <ng-container *ngIf="state === 'verifying'">

    <div class="card-top">

      <div class="card-logo">
        <i class="bi bi-shield-lock-fill"></i>
      </div>

      <div>
        <h2>Verifying Code</h2>
        <p>Please wait a moment\u2026</p>
      </div>

    </div>

    <div class="ve-body">

      <div class="ve-icon-wrap verifying">
        <span class="big-spinner"></span>
      </div>

      <p class="ve-desc">
        We are verifying your email address. This will only take a second.
      </p>

    </div>

  </ng-container>

  <!-- ========================================= -->
  <!-- SUCCESS -->
  <!-- ========================================= -->

  <ng-container *ngIf="state === 'success'">

    <div class="card-top">

      <div class="card-logo success-logo">
        <i class="bi bi-patch-check-fill"></i>
      </div>

      <div>
        <h2>Email Verified!</h2>
        <p>Your account is now active</p>
      </div>

    </div>

    <div class="ve-body">

      <div class="ve-icon-wrap success">
        <i class="bi bi-envelope-check-fill"></i>
      </div>

      <p class="ve-desc">
        Your email address has been successfully verified.
        You can now sign in and access the PMS Member Portal.
      </p>

      <a
        routerLink="/auth/login"
        class="btn-signin-link">

        <i class="bi bi-box-arrow-in-right"></i>

        Sign In to Your Account

      </a>

    </div>

  </ng-container>

  <!-- ========================================= -->
  <!-- ERROR -->
  <!-- ========================================= -->

  <ng-container *ngIf="state === 'error'">

    <div class="card-top">

      <div class="card-logo error-logo">
        <i class="bi bi-x-circle-fill"></i>
      </div>

      <div>
        <h2>Verification Failed</h2>
        <p>We could not verify your email</p>
      </div>

    </div>

    <div class="ve-body">

      <div class="ve-icon-wrap error">
        <i class="bi bi-shield-exclamation"></i>
      </div>

      <div class="ve-error-box">

        <i class="bi bi-exclamation-triangle-fill"></i>

        <span>
          {{ errorMessage }}
        </span>

      </div>

      <button
        class="btn-resend"
        (click)="resendVerification()"
        [disabled]="isResending">

        <span
          *ngIf="isResending"
          class="spinner-border spinner-border-sm me-2">
        </span>

        <i
          *ngIf="!isResending"
          class="bi bi-arrow-repeat">
        </i>

        {{ isResending
          ? 'Sending...'
          : 'Request New Verification Code'
        }}

      </button>

      <a
        routerLink="/auth/register"
        class="btn-back-link">

        <i class="bi bi-arrow-left"></i>

        Back to Registration

      </a>

    </div>

  </ng-container>

  <!-- ========================================= -->
  <!-- RESENT -->
  <!-- ========================================= -->

  <ng-container *ngIf="state === 'resent'">

    <div class="card-top">

      <div class="card-logo">
        <i class="bi bi-send-check-fill"></i>
      </div>

      <div>
        <h2>New Code Sent!</h2>
        <p>Check your inbox again</p>
      </div>

    </div>

    <div class="ve-body">

      <div class="ve-icon-wrap success">
        <i class="bi bi-envelope-check-fill"></i>
      </div>

      <p class="ve-desc">

        A new verification code has been sent to

        <strong>{{ registeredEmail }}</strong>

      </p>

      <div class="redirect-box">

        <div
          class="spinner-border text-success"
          role="status">
        </div>

        <span>
          Redirecting to verification page...
        </span>

      </div>

    </div>

  </ng-container>

  <!-- ========================================= -->
  <!-- FOOTER -->
  <!-- ========================================= -->

  <div class="card-footer-note">

    <i class="bi bi-shield-lock-fill"></i>

    &copy; {{ currentYear }}
    Pampanga Medical Society

  </div>

</div>`, styles: [`@charset "UTF-8";

/* src/app/core/auth/verify-email/verify-email.component.scss */
:host {
  display: block;
  height: 100vh;
  width: 100%;
}
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
.ve-page {
  position: relative;
  min-height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #020c10;
  overflow: hidden;
  font-family:
    "Inter",
    system-ui,
    sans-serif;
}
.ve-bg {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}
.bg-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
  animation: orbDrift linear infinite alternate;
  will-change: transform;
}
.orb-1 {
  width: 720px;
  height: 720px;
  background:
    radial-gradient(
      circle at 40% 40%,
      rgba(20, 54, 45, 0.8) 0%,
      rgba(14, 42, 35, 0.4) 50%,
      transparent 70%);
  top: -240px;
  left: -200px;
  animation-duration: 18s;
}
.orb-2 {
  width: 560px;
  height: 560px;
  background:
    radial-gradient(
      circle at 60% 60%,
      rgba(46, 125, 107, 0.55) 0%,
      rgba(20, 54, 45, 0.28) 55%,
      transparent 70%);
  bottom: -180px;
  right: -130px;
  animation-duration: 14s;
  animation-delay: -7s;
}
.orb-3 {
  width: 400px;
  height: 400px;
  background:
    radial-gradient(
      circle,
      rgba(10, 80, 60, 0.42) 0%,
      transparent 65%);
  top: 28%;
  left: 52%;
  animation-duration: 22s;
  animation-delay: -11s;
}
.orb-4 {
  width: 300px;
  height: 300px;
  background:
    radial-gradient(
      circle,
      rgba(30, 100, 80, 0.32) 0%,
      transparent 70%);
  top: 12%;
  right: 28%;
  animation-duration: 16s;
  animation-delay: -4s;
}
@keyframes orbDrift {
  0% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(20px, -16px) scale(1.05);
  }
  66% {
    transform: translate(-14px, 22px) scale(0.97);
  }
  100% {
    transform: translate(24px, 10px) scale(1.07);
  }
}
.bg-dna {
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  width: 120px;
  opacity: 0.45;
  overflow: visible;
}
.strand-a,
.strand-b {
  fill: none;
  stroke-width: 1.6;
  stroke-linecap: round;
  animation: dnaFloat 8s ease-in-out infinite alternate;
}
.strand-a {
  stroke: rgba(46, 125, 107, 0.55);
}
.strand-b {
  stroke: rgba(20, 54, 45, 0.7);
  animation-delay: -4s;
}
.rung {
  stroke: rgba(46, 125, 107, 0.3);
  stroke-width: 1;
  animation: dnaFloat 8s ease-in-out infinite alternate;
}
@keyframes dnaFloat {
  0% {
    transform: translateY(0);
  }
  100% {
    transform: translateY(-15px);
  }
}
.bg-hex {
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='100'%3E%3Cpath d='M28 0 L56 14 L56 42 L28 56 L0 42 L0 14 Z' fill='none' stroke='rgba(46,125,107,0.06)' stroke-width='0.8'/%3E%3Cpath d='M28 56 L56 70 L56 98 L28 112 L0 98 L0 70 Z' fill='none' stroke='rgba(46,125,107,0.06)' stroke-width='0.8'/%3E%3C/svg%3E");
  background-size: 56px 100px;
}
.bg-spotlight {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 900px;
  height: 600px;
  background:
    radial-gradient(
      ellipse at center,
      rgba(20, 54, 45, 0.2) 0%,
      rgba(46, 125, 107, 0.07) 40%,
      transparent 70%);
  border-radius: 50%;
  animation: spotPulse 6s ease-in-out infinite alternate;
}
@keyframes spotPulse {
  from {
    opacity: 0.7;
    transform: translate(-50%, -50%) scale(1);
  }
  to {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1.08);
  }
}
.redirect-box {
  margin-top: 24px;
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: 18px;
  border-radius: 16px;
  background: rgba(11, 139, 129, 0.08);
  color: #0b8b81;
  font-weight: 700;
}
.bg-medical {
  position: absolute;
  inset: 0;
}
.med-icon {
  position: absolute;
  color: rgba(46, 125, 107, 0.18);
  animation: medFloat linear infinite;
  font-size: 22px;
}
.m1 {
  top: 10%;
  right: 12%;
  font-size: 28px;
  animation-duration: 14s;
}
.m2 {
  top: 30%;
  right: 6%;
  font-size: 16px;
  animation-duration: 18s;
  animation-delay: -5s;
}
.m3 {
  top: 55%;
  right: 15%;
  font-size: 20px;
  animation-duration: 22s;
  animation-delay: -9s;
}
.m4 {
  top: 75%;
  right: 8%;
  font-size: 14px;
  animation-duration: 16s;
  animation-delay: -3s;
}
.m5 {
  top: 20%;
  left: 15%;
  font-size: 18px;
  animation-duration: 20s;
  animation-delay: -7s;
}
.m6 {
  top: 65%;
  left: 10%;
  font-size: 22px;
  animation-duration: 26s;
  animation-delay: -12s;
}
.m7 {
  top: 45%;
  left: 18%;
  font-size: 15px;
  animation-duration: 24s;
  animation-delay: -15s;
}
@keyframes medFloat {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: 0.4;
  }
  25% {
    transform: translateY(-20px) rotate(10deg);
    opacity: 0.8;
  }
  50% {
    transform: translateY(-10px) rotate(-5deg);
    opacity: 0.5;
  }
  75% {
    transform: translateY(-28px) rotate(7deg);
    opacity: 0.75;
  }
  100% {
    transform: translateY(0) rotate(0deg);
    opacity: 0.4;
  }
}
.bg-ecg {
  position: absolute;
  bottom: 60px;
  left: 0;
  width: 100%;
  height: 120px;
  overflow: visible;
}
.ecg-path {
  fill: none;
  stroke: rgba(46, 125, 107, 0.55);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  filter: drop-shadow(0 0 4px rgba(46, 125, 107, 0.7)) drop-shadow(0 0 10px rgba(46, 125, 107, 0.35));
  stroke-dasharray: 2800;
  stroke-dashoffset: 2800;
  animation: ecgDraw 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
@keyframes ecgDraw {
  0% {
    stroke-dashoffset: 2800;
    opacity: 0;
  }
  5% {
    opacity: 1;
  }
  70% {
    stroke-dashoffset: 0;
    opacity: 1;
  }
  85% {
    stroke-dashoffset: -200;
    opacity: 0.6;
  }
  100% {
    stroke-dashoffset: -600;
    opacity: 0;
  }
}
.ecg-dot {
  fill: rgba(93, 212, 176, 0.9);
  filter: drop-shadow(0 0 6px rgba(93, 212, 176, 0.8));
  animation: ecgDotMove 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
@keyframes ecgDotMove {
  0% {
    cx: 0;
    opacity: 0;
  }
  5% {
    opacity: 1;
  }
  70% {
    cx: 1440;
    opacity: 1;
  }
  100% {
    cx: 1640;
    opacity: 0;
  }
}
.bg-vignette {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(
      ellipse at 50% 50%,
      transparent 35%,
      rgba(2, 12, 16, 0.6) 100%);
}
.ve-card {
  position: relative;
  z-index: 10;
  width: 100%;
  max-width: 460px;
  background: rgba(8, 18, 28, 0.92);
  backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 24px;
  padding: 40px 36px 32px;
  box-shadow:
    0 32px 64px rgba(0, 0, 0, 0.6),
    0 0 0 1px rgba(255, 255, 255, 0.04),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
  margin: 20px;
  animation: cardIn 0.65s cubic-bezier(0.2, 0.9, 0.4, 1.1) both;
}
@keyframes cardIn {
  from {
    opacity: 0;
    transform: translateY(28px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
.card-top {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 28px;
}
.card-logo {
  width: 52px;
  height: 52px;
  flex-shrink: 0;
  border-radius: 15px;
  background: rgba(46, 125, 107, 0.12);
  border: 1px solid rgba(46, 125, 107, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  color: #5dd4b0;
  box-shadow: 0 0 20px rgba(46, 125, 107, 0.15);
  transition: color 0.3s;
}
.card-logo.success-logo {
  color: #34d399;
  border-color: rgba(52, 211, 153, 0.35);
  background: rgba(52, 211, 153, 0.1);
}
.card-logo.error-logo {
  color: #f87171;
  border-color: rgba(248, 113, 113, 0.35);
  background: rgba(248, 113, 113, 0.08);
}
.card-top h2 {
  font-size: 20px;
  font-weight: 800;
  color: rgba(255, 255, 255, 0.92);
  letter-spacing: -0.3px;
  margin-bottom: 3px;
}
.card-top p {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.3);
  line-height: 1.4;
}
.ve-body {
  display: flex;
  flex-direction: column;
  gap: 18px;
  animation: fadeUp 0.4s ease both;
}
@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.ve-icon-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  margin: 0 auto;
  font-size: 36px;
}
.ve-icon-wrap.pending {
  background: rgba(46, 125, 107, 0.1);
  border: 1px solid rgba(46, 125, 107, 0.25);
  color: #5dd4b0;
}
.ve-icon-wrap.verifying {
  background: rgba(46, 125, 107, 0.07);
  border: 1px solid rgba(46, 125, 107, 0.2);
}
.ve-icon-wrap.success {
  background: rgba(52, 211, 153, 0.1);
  border: 1px solid rgba(52, 211, 153, 0.3);
  color: #34d399;
}
.ve-icon-wrap.error {
  background: rgba(248, 113, 113, 0.08);
  border: 1px solid rgba(248, 113, 113, 0.25);
  color: #f87171;
}
.big-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid rgba(46, 125, 107, 0.25);
  border-top-color: #5dd4b0;
  border-radius: 50%;
  animation: spin 0.75s linear infinite;
  display: block;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
.ve-desc {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
  line-height: 1.65;
  text-align: center;
}
.ve-desc strong {
  color: rgba(110, 231, 192, 0.8);
}
.ve-steps {
  display: flex;
  flex-direction: column;
  gap: 10px;
  background: rgba(46, 125, 107, 0.06);
  border: 1px solid rgba(46, 125, 107, 0.15);
  border-radius: 14px;
  padding: 16px 18px;
}
.ve-step {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.45);
}
.ve-step strong {
  color: rgba(255, 255, 255, 0.7);
}
.ve-step-num {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
  border-radius: 50%;
  background: rgba(46, 125, 107, 0.2);
  border: 1px solid rgba(46, 125, 107, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
  color: #5dd4b0;
}
.ve-note {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 11.5px;
  color: rgba(255, 255, 255, 0.28);
  line-height: 1.5;
}
.ve-note i {
  color: rgba(46, 125, 107, 0.6);
  flex-shrink: 0;
  margin-top: 1px;
}
.ve-error-box {
  display: flex;
  align-items: center;
  gap: 9px;
  background: rgba(220, 38, 38, 0.08);
  border: 1px solid rgba(220, 38, 38, 0.22);
  border-radius: 10px;
  padding: 11px 14px;
  font-size: 12.5px;
  color: #f87171;
}
.ve-error-box i {
  font-size: 15px;
  flex-shrink: 0;
}
.btn-resend {
  width: 100%;
  height: 50px;
  background:
    linear-gradient(
      105deg,
      #14362D 0%,
      #2E7D6B 60%,
      #1a4a3a 100%);
  background-size: 200% 100%;
  background-position: 100% 0;
  color: white;
  border: none;
  border-radius: 13px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition:
    background-position 0.4s,
    transform 0.2s,
    box-shadow 0.25s;
  box-shadow: 0 4px 20px rgba(20, 54, 45, 0.55), 0 0 0 1px rgba(46, 125, 107, 0.3);
}
.btn-resend:hover:not(:disabled) {
  background-position: 0 0;
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(20, 54, 45, 0.7), 0 0 0 1px rgba(46, 125, 107, 0.5);
}
.btn-resend:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.btn-signin-link {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 50px;
  border-radius: 13px;
  background:
    linear-gradient(
      105deg,
      #14362D 0%,
      #2E7D6B 60%,
      #1a4a3a 100%);
  color: white;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 4px 20px rgba(20, 54, 45, 0.55), 0 0 0 1px rgba(46, 125, 107, 0.3);
  transition: opacity 0.2s, transform 0.2s;
}
.btn-signin-link:hover {
  opacity: 0.88;
  transform: translateY(-1px);
}
.btn-back-link {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  color: rgba(255, 255, 255, 0.3);
  font-size: 12.5px;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s;
}
.btn-back-link:hover {
  color: rgba(110, 231, 192, 0.7);
}
.btn-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.65s linear infinite;
  display: inline-block;
  flex-shrink: 0;
}
.card-footer-note {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  font-size: 10.5px;
  color: rgba(255, 255, 255, 0.18);
}
.card-footer-note i {
  font-size: 12px;
  color: rgba(46, 125, 107, 0.5);
}
@media (max-width: 480px) {
  .ve-card {
    padding: 32px 22px 26px;
    margin: 12px;
    border-radius: 20px;
  }
  .bg-dna {
    display: none;
  }
}
@media (max-height: 600px) {
  .ve-card {
    padding: 24px 28px;
  }
  .bg-ecg {
    display: none;
  }
}
/*# sourceMappingURL=verify-email.component.css.map */
`] }]
  }], () => [{ type: ActivatedRoute }, { type: Router }, { type: HttpClient }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VerifyEmailComponent, { className: "VerifyEmailComponent", filePath: "app/core/auth/verify-email/verify-email.component.ts", lineNumber: 24 });
})();
export {
  VerifyEmailComponent
};
//# sourceMappingURL=chunk-TNK6X47W.js.map
