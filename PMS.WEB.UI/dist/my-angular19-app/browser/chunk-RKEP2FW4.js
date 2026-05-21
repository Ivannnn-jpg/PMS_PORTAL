import {
  ProfileService
} from "./chunk-5EU7PDWZ.js";
import {
  AuthService
} from "./chunk-RE6FPQOA.js";
import {
  TokenService
} from "./chunk-RLOKVC3F.js";
import {
  Router,
  RouterLink,
  RouterModule
} from "./chunk-P42OOR57.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  EmailValidator,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  ReactiveFormsModule,
  RequiredValidator,
  ɵNgNoValidate
} from "./chunk-XKROC2Y7.js";
import "./chunk-ISJUEPJY.js";
import "./chunk-OZNHZY64.js";
import {
  CommonModule,
  Component,
  NgIf,
  NgModule,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-NHDL425O.js";
import "./chunk-YP43Q66R.js";

// src/app/shared/module/shared/shared.module.ts
var ANGULAR_MODULES = [
  CommonModule,
  FormsModule,
  ReactiveFormsModule,
  RouterModule
];
var SharedModule = class _SharedModule {
  static \u0275fac = function SharedModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SharedModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _SharedModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    ANGULAR_MODULES,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule
  ] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SharedModule, [{
    type: NgModule,
    args: [{
      declarations: [],
      imports: [...ANGULAR_MODULES],
      exports: [...ANGULAR_MODULES]
    }]
  }], null, null);
})();

// src/app/core/auth/register/register.component.ts
var _c0 = () => ["/auth/login"];
function RegisterComponent_div_81_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 54);
    \u0275\u0275element(1, "i", 55);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.errorMessage);
  }
}
function RegisterComponent_span_83_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 56);
  }
}
function RegisterComponent_i_84_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 57);
  }
}
var RegisterComponent = class _RegisterComponent {
  authService;
  router;
  first_name = "";
  middle_name = "";
  last_name = "";
  license_number = "";
  phone_number = "";
  address = "";
  email = "";
  password = "";
  isSubmitting = false;
  errorMessage = "";
  currentYear = (/* @__PURE__ */ new Date()).getFullYear();
  constructor(authService, router) {
    this.authService = authService;
    this.router = router;
  }
  onSubmit() {
    if (this.isSubmitting)
      return;
    this.isSubmitting = true;
    this.errorMessage = "";
    const payload = {
      email: this.email.trim(),
      password: this.password,
      first_name: this.first_name.trim(),
      middle_name: this.middle_name.trim() || void 0,
      last_name: this.last_name.trim(),
      address: this.address.trim() || void 0,
      phone_number: this.phone_number.trim() || void 0,
      license_number: this.license_number.trim() || void 0
    };
    this.authService.register(payload).subscribe({
      next: () => {
        this.router.navigate(["/auth/verify-email"], {
          queryParams: { email: this.email.trim() }
        });
      },
      error: (err) => {
        this.isSubmitting = false;
        this.errorMessage = err.error?.message || "Registration failed. Please try again.";
      }
    });
  }
  static \u0275fac = function RegisterComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RegisterComponent)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RegisterComponent, selectors: [["app-register"]], decls: 93, vars: 16, consts: [["registerForm", "ngForm"], [1, "register-page"], [1, "reg-bg"], [1, "bg-orb", "orb-1"], [1, "bg-orb", "orb-2"], [1, "bg-orb", "orb-3"], [1, "bg-hex"], [1, "bg-spotlight"], [1, "bg-medical"], [1, "med-icon", "m1"], [1, "bi", "bi-heart-pulse-fill"], [1, "med-icon", "m2"], [1, "bi", "bi-capsule"], [1, "med-icon", "m3"], [1, "bi", "bi-activity"], [1, "med-icon", "m4"], [1, "bi", "bi-plus-circle-fill"], [1, "med-icon", "m5"], [1, "bi", "bi-lungs-fill"], ["viewBox", "0 0 1440 120", "preserveAspectRatio", "none", "xmlns", "http://www.w3.org/2000/svg", 1, "bg-ecg"], ["d", "\n        M-60,60 L120,60 L148,60 L162,30 L176,90 L190,8 L204,90 L218,60 L400,60\n        L428,60 L442,30 L456,90 L470,8 L484,90 L498,60 L680,60\n        L708,60 L722,30 L736,90 L750,8 L764,90 L778,60 L960,60\n        L988,60 L1002,30 L1016,90 L1030,8 L1044,90 L1058,60 L1500,60\n      ", 1, "ecg-path"], [1, "bg-vignette"], [1, "reg-card"], [1, "card-top"], [1, "card-logo"], [1, "bi", "bi-person-plus-fill"], [3, "ngSubmit"], [1, "field-row"], [1, "form-group"], [1, "req"], ["type", "text", "name", "first_name", "required", "", "placeholder", "Juan", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "middle_name", "placeholder", "(optional)", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "last_name", "required", "", "placeholder", "Dela Cruz", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "field-row", "half"], [1, "bi", "bi-card-text"], ["type", "text", "name", "license_number", "placeholder", "PRC-XXXXXXX", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "bi", "bi-telephone-fill"], ["type", "text", "name", "phone_number", "placeholder", "+63 9XX XXX XXXX", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "bi", "bi-geo-alt-fill"], ["name", "address", "rows", "2", "placeholder", "City, Province", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "bi", "bi-envelope-fill"], [1, "input-wrap"], ["type", "email", "name", "email", "required", "", "placeholder", "doctor@example.com", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "bi", "bi-person-circle", "input-icon"], [1, "bi", "bi-lock-fill"], ["type", "password", "name", "password", "required", "", "placeholder", "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", 1, "form-control", 3, "ngModelChange", "ngModel"], ["class", "alert-error", 4, "ngIf"], ["type", "submit", 1, "btn-signup", 3, "disabled"], ["class", "btn-spinner", 4, "ngIf"], ["class", "bi bi-person-check-fill", 4, "ngIf"], [1, "form-login"], [3, "routerLink"], [1, "card-footer-note"], [1, "bi", "bi-shield-lock-fill"], [1, "alert-error"], [1, "bi", "bi-exclamation-triangle-fill"], [1, "btn-spinner"], [1, "bi", "bi-person-check-fill"]], template: function RegisterComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 1)(1, "div", 2);
      \u0275\u0275element(2, "div", 3)(3, "div", 4)(4, "div", 5)(5, "div", 6)(6, "div", 7);
      \u0275\u0275elementStart(7, "div", 8)(8, "span", 9);
      \u0275\u0275element(9, "i", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "span", 11);
      \u0275\u0275element(11, "i", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "span", 13);
      \u0275\u0275element(13, "i", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "span", 15);
      \u0275\u0275element(15, "i", 16);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "span", 17);
      \u0275\u0275element(17, "i", 18);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(18, "svg", 19);
      \u0275\u0275element(19, "path", 20);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275element(20, "div", 21);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "div", 22)(22, "div", 23)(23, "div", 24);
      \u0275\u0275element(24, "i", 25);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "div")(26, "h2");
      \u0275\u0275text(27, "Create Account");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "p");
      \u0275\u0275text(29, "Join the Pampanga Medical Society");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(30, "form", 26, 0);
      \u0275\u0275listener("ngSubmit", function RegisterComponent_Template_form_ngSubmit_30_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onSubmit());
      });
      \u0275\u0275elementStart(32, "div", 27)(33, "div", 28)(34, "label");
      \u0275\u0275text(35, "First Name ");
      \u0275\u0275elementStart(36, "span", 29);
      \u0275\u0275text(37, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(38, "input", 30);
      \u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Template_input_ngModelChange_38_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.first_name, $event) || (ctx.first_name = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(39, "div", 28)(40, "label");
      \u0275\u0275text(41, "Middle Name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(42, "input", 31);
      \u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Template_input_ngModelChange_42_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.middle_name, $event) || (ctx.middle_name = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(43, "div", 28)(44, "label");
      \u0275\u0275text(45, "Last Name ");
      \u0275\u0275elementStart(46, "span", 29);
      \u0275\u0275text(47, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(48, "input", 32);
      \u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Template_input_ngModelChange_48_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.last_name, $event) || (ctx.last_name = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(49, "div", 33)(50, "div", 28)(51, "label");
      \u0275\u0275element(52, "i", 34);
      \u0275\u0275text(53, " License No.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(54, "input", 35);
      \u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Template_input_ngModelChange_54_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.license_number, $event) || (ctx.license_number = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(55, "div", 28)(56, "label");
      \u0275\u0275element(57, "i", 36);
      \u0275\u0275text(58, " Phone Number");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(59, "input", 37);
      \u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Template_input_ngModelChange_59_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.phone_number, $event) || (ctx.phone_number = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(60, "div", 28)(61, "label");
      \u0275\u0275element(62, "i", 38);
      \u0275\u0275text(63, " Address");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(64, "textarea", 39);
      \u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Template_textarea_ngModelChange_64_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.address, $event) || (ctx.address = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(65, "div", 28)(66, "label");
      \u0275\u0275element(67, "i", 40);
      \u0275\u0275text(68, " Email Address ");
      \u0275\u0275elementStart(69, "span", 29);
      \u0275\u0275text(70, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(71, "div", 41)(72, "input", 42);
      \u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Template_input_ngModelChange_72_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.email, $event) || (ctx.email = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275element(73, "i", 43);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(74, "div", 28)(75, "label");
      \u0275\u0275element(76, "i", 44);
      \u0275\u0275text(77, " Password ");
      \u0275\u0275elementStart(78, "span", 29);
      \u0275\u0275text(79, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(80, "input", 45);
      \u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Template_input_ngModelChange_80_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.password, $event) || (ctx.password = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275template(81, RegisterComponent_div_81_Template, 4, 1, "div", 46);
      \u0275\u0275elementStart(82, "button", 47);
      \u0275\u0275template(83, RegisterComponent_span_83_Template, 1, 0, "span", 48)(84, RegisterComponent_i_84_Template, 1, 0, "i", 49);
      \u0275\u0275text(85);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(86, "div", 50);
      \u0275\u0275text(87, " Already have an account? ");
      \u0275\u0275elementStart(88, "a", 51);
      \u0275\u0275text(89, "Sign in here");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(90, "div", 52);
      \u0275\u0275element(91, "i", 53);
      \u0275\u0275text(92);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      const registerForm_r3 = \u0275\u0275reference(31);
      \u0275\u0275advance(38);
      \u0275\u0275twoWayProperty("ngModel", ctx.first_name);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.middle_name);
      \u0275\u0275advance(6);
      \u0275\u0275twoWayProperty("ngModel", ctx.last_name);
      \u0275\u0275advance(6);
      \u0275\u0275twoWayProperty("ngModel", ctx.license_number);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.phone_number);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.address);
      \u0275\u0275advance(8);
      \u0275\u0275twoWayProperty("ngModel", ctx.email);
      \u0275\u0275advance(8);
      \u0275\u0275twoWayProperty("ngModel", ctx.password);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.errorMessage);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", ctx.isSubmitting || registerForm_r3.invalid);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isSubmitting);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isSubmitting);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.isSubmitting ? "Creating account\u2026" : "Create Account", " ");
      \u0275\u0275advance(3);
      \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(15, _c0));
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1(" \xA9 ", ctx.currentYear, " Pampanga Medical Society ");
    }
  }, dependencies: [SharedModule, NgIf, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, NgModel, NgForm, RouterLink], styles: [`@charset "UTF-8";



[_nghost-%COMP%] {
  display: block;
  min-height: 100vh;
  width: 100%;
}
*[_ngcontent-%COMP%] {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
.register-page[_ngcontent-%COMP%] {
  position: relative;
  min-height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 16px;
  background: #020c10;
  overflow: hidden;
  font-family:
    "Inter",
    system-ui,
    sans-serif;
}
.reg-bg[_ngcontent-%COMP%] {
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
  width: 650px;
  height: 650px;
  background:
    radial-gradient(
      circle at 40% 40%,
      rgba(20, 54, 45, 0.75) 0%,
      rgba(14, 42, 35, 0.38) 50%,
      transparent 70%);
  top: -200px;
  left: -160px;
  animation-duration: 18s;
}
.orb-2[_ngcontent-%COMP%] {
  width: 500px;
  height: 500px;
  background:
    radial-gradient(
      circle at 60% 60%,
      rgba(46, 125, 107, 0.5) 0%,
      rgba(20, 54, 45, 0.25) 55%,
      transparent 70%);
  bottom: -140px;
  right: -100px;
  animation-duration: 14s;
  animation-delay: -7s;
}
.orb-3[_ngcontent-%COMP%] {
  width: 340px;
  height: 340px;
  background:
    radial-gradient(
      circle,
      rgba(10, 80, 60, 0.38) 0%,
      transparent 65%);
  top: 40%;
  left: 60%;
  animation-duration: 22s;
  animation-delay: -11s;
}
@keyframes _ngcontent-%COMP%_orbDrift {
  0% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(18px, -14px) scale(1.04);
  }
  66% {
    transform: translate(-12px, 20px) scale(0.97);
  }
  100% {
    transform: translate(22px, 8px) scale(1.06);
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
  width: 1000px;
  height: 700px;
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
    transform: translate(-50%, -50%) scale(1.09);
  }
}
.bg-medical[_ngcontent-%COMP%] {
  position: absolute;
  inset: 0;
}
.med-icon[_ngcontent-%COMP%] {
  position: absolute;
  color: rgba(46, 125, 107, 0.18);
  animation: _ngcontent-%COMP%_floatMed linear infinite;
  line-height: 1;
}
.m1[_ngcontent-%COMP%] {
  top: 8%;
  left: 4%;
  font-size: 16px;
  animation-duration: 20s;
  animation-delay: 0s;
}
.m2[_ngcontent-%COMP%] {
  top: 16%;
  right: 6%;
  font-size: 22px;
  animation-duration: 27s;
  animation-delay: -9s;
  color: rgba(93, 212, 176, 0.13);
}
.m3[_ngcontent-%COMP%] {
  top: 60%;
  left: 3%;
  font-size: 14px;
  animation-duration: 19s;
  animation-delay: -5s;
}
.m4[_ngcontent-%COMP%] {
  bottom: 18%;
  right: 7%;
  font-size: 18px;
  animation-duration: 25s;
  animation-delay: -13s;
  color: rgba(46, 125, 107, 0.12);
}
.m5[_ngcontent-%COMP%] {
  top: 40%;
  right: 3%;
  font-size: 20px;
  animation-duration: 30s;
  animation-delay: -15s;
  color: rgba(93, 212, 176, 0.11);
}
@keyframes _ngcontent-%COMP%_floatMed {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: 0.5;
  }
  25% {
    transform: translateY(-14px) rotate(5deg);
    opacity: 0.9;
  }
  50% {
    transform: translateY(-6px) rotate(-3deg);
    opacity: 0.6;
  }
  75% {
    transform: translateY(-20px) rotate(4deg);
    opacity: 0.85;
  }
  100% {
    transform: translateY(0) rotate(0deg);
    opacity: 0.5;
  }
}
.bg-ecg[_ngcontent-%COMP%] {
  position: absolute;
  bottom: 50px;
  left: 0;
  width: 100%;
  height: 120px;
  overflow: visible;
}
.ecg-path[_ngcontent-%COMP%] {
  fill: none;
  stroke: rgba(46, 125, 107, 0.5);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  filter: drop-shadow(0 0 4px rgba(46, 125, 107, 0.7)) drop-shadow(0 0 10px rgba(46, 125, 107, 0.3));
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
.bg-vignette[_ngcontent-%COMP%] {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(
      ellipse at 50% 50%,
      transparent 35%,
      rgba(2, 12, 16, 0.58) 100%);
  pointer-events: none;
}
.reg-card[_ngcontent-%COMP%] {
  position: relative;
  z-index: 10;
  width: 100%;
  max-width: 640px;
  padding: 40px 44px 34px;
  background: rgba(8, 18, 28, 0.92);
  backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 24px;
  box-shadow:
    0 40px 80px rgba(0, 0, 0, 0.6),
    0 0 0 1px rgba(255, 255, 255, 0.05),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
  animation: _ngcontent-%COMP%_cardIn 0.65s cubic-bezier(0.2, 0.9, 0.4, 1.1) both;
}
@keyframes _ngcontent-%COMP%_cardIn {
  from {
    opacity: 0;
    transform: translateY(28px) scale(0.97);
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
  border-radius: 14px;
  background:
    linear-gradient(
      135deg,
      rgba(46, 125, 107, 0.22),
      rgba(20, 54, 45, 0.4));
  border: 1px solid rgba(46, 125, 107, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  color: #6ee7c0;
  animation: _ngcontent-%COMP%_logoGlow 4s ease-in-out infinite alternate;
}
@keyframes _ngcontent-%COMP%_logoGlow {
  from {
    box-shadow: 0 0 0 1px rgba(46, 125, 107, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.06);
  }
  to {
    box-shadow:
      0 0 0 1px rgba(46, 125, 107, 0.45),
      0 0 18px rgba(46, 125, 107, 0.22),
      inset 0 1px 0 rgba(255, 255, 255, 0.08);
  }
}
.card-top[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  font-size: 20px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.92);
  margin: 0 0 3px;
}
.card-top[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.3);
  margin: 0;
}
.field-row[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 14px;
  margin-bottom: 0;
}
.field-row.half[_ngcontent-%COMP%] {
  grid-template-columns: 1fr 1fr;
}
.form-group[_ngcontent-%COMP%] {
  margin-bottom: 16px;
}
.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.42);
  margin-bottom: 7px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 10px;
  color: rgba(46, 125, 107, 0.65);
}
.req[_ngcontent-%COMP%] {
  color: rgba(248, 113, 113, 0.7);
  font-size: 11px;
}
.input-wrap[_ngcontent-%COMP%] {
  position: relative;
}
.form-control[_ngcontent-%COMP%] {
  width: 100%;
  height: 46px;
  padding: 0 16px;
  font-size: 13px;
  border: 1.5px solid rgba(255, 255, 255, 0.07);
  border-radius: 11px;
  background: rgba(255, 255, 255, 0.04);
  color: rgba(255, 255, 255, 0.85);
  outline: none;
  transition:
    border-color 0.2s,
    background 0.2s,
    box-shadow 0.2s;
  font-family: inherit;
}
.form-control[_ngcontent-%COMP%]:hover {
  border-color: rgba(46, 125, 107, 0.3);
  background: rgba(255, 255, 255, 0.05);
}
.form-control[_ngcontent-%COMP%]:focus {
  border-color: rgba(46, 125, 107, 0.7);
  background: rgba(46, 125, 107, 0.06);
  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.12), 0 0 12px rgba(46, 125, 107, 0.08);
}
.form-control[_ngcontent-%COMP%]::placeholder {
  color: rgba(255, 255, 255, 0.16);
}
.form-control[_ngcontent-%COMP%]:-webkit-autofill {
  -webkit-box-shadow: 0 0 0 100px #08121c inset;
  -webkit-text-fill-color: rgba(255, 255, 255, 0.85);
}
textarea.form-control[_ngcontent-%COMP%] {
  height: auto;
  padding: 12px 16px;
  resize: none;
  line-height: 1.5;
}
.input-wrap[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%] {
  padding-right: 44px;
}
.input-icon[_ngcontent-%COMP%] {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: rgba(255, 255, 255, 0.16);
  font-size: 16px;
  pointer-events: none;
}
.alert-error[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-bottom: 14px;
  background: rgba(220, 38, 38, 0.08);
  border: 1px solid rgba(220, 38, 38, 0.22);
  border-radius: 10px;
  padding: 11px 14px;
  font-size: 12.5px;
  color: #f87171;
  animation: _ngcontent-%COMP%_shakeIn 0.35s ease;
}
.alert-error[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 14px;
  flex-shrink: 0;
}
@keyframes _ngcontent-%COMP%_shakeIn {
  0%, 100% {
    transform: translateX(0);
  }
  20% {
    transform: translateX(-6px);
  }
  40% {
    transform: translateX(6px);
  }
  60% {
    transform: translateX(-4px);
  }
  80% {
    transform: translateX(4px);
  }
}
.btn-signup[_ngcontent-%COMP%] {
  width: 100%;
  height: 52px;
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
  gap: 9px;
  transition:
    background-position 0.4s ease,
    transform 0.2s,
    box-shadow 0.25s;
  box-shadow: 0 4px 20px rgba(20, 54, 45, 0.55), 0 0 0 1px rgba(46, 125, 107, 0.3);
  letter-spacing: 0.2px;
}
.btn-signup[_ngcontent-%COMP%]:hover:not(:disabled) {
  background-position: 0 0;
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(20, 54, 45, 0.7), 0 0 0 1px rgba(46, 125, 107, 0.5);
}
.btn-signup[_ngcontent-%COMP%]:active:not(:disabled) {
  transform: translateY(0);
}
.btn-signup[_ngcontent-%COMP%]:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.btn-spinner[_ngcontent-%COMP%] {
  width: 17px;
  height: 17px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: _ngcontent-%COMP%_spin 0.65s linear infinite;
  display: inline-block;
  flex-shrink: 0;
}
@keyframes _ngcontent-%COMP%_spin {
  to {
    transform: rotate(360deg);
  }
}
.form-login[_ngcontent-%COMP%] {
  text-align: center;
  margin-top: 18px;
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.3);
}
.form-login[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {
  color: rgba(93, 212, 176, 0.8);
  text-decoration: none;
  font-weight: 600;
  transition: color 0.2s;
}
.form-login[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {
  color: #6ee7c0;
}
.card-footer-note[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  font-size: 10.5px;
  color: rgba(255, 255, 255, 0.18);
}
.card-footer-note[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 12px;
  color: rgba(46, 125, 107, 0.5);
}
@media (max-width: 640px) {
  .reg-card[_ngcontent-%COMP%] {
    padding: 30px 22px 26px;
  }
  .field-row[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
  .field-row.half[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 420px) {
  .reg-card[_ngcontent-%COMP%] {
    padding: 26px 18px 22px;
    border-radius: 20px;
  }
}
/*# sourceMappingURL=register.component.css.map */`] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RegisterComponent, [{
    type: Component,
    args: [{ selector: "app-register", imports: [SharedModule], template: `<div class="register-page">\r
\r
  <!-- \u2550\u2550 Premium Background \u2550\u2550 -->\r
  <div class="reg-bg">\r
    <div class="bg-orb orb-1"></div>\r
    <div class="bg-orb orb-2"></div>\r
    <div class="bg-orb orb-3"></div>\r
    <div class="bg-hex"></div>\r
    <div class="bg-spotlight"></div>\r
    <div class="bg-medical">\r
      <span class="med-icon m1"><i class="bi bi-heart-pulse-fill"></i></span>\r
      <span class="med-icon m2"><i class="bi bi-capsule"></i></span>\r
      <span class="med-icon m3"><i class="bi bi-activity"></i></span>\r
      <span class="med-icon m4"><i class="bi bi-plus-circle-fill"></i></span>\r
      <span class="med-icon m5"><i class="bi bi-lungs-fill"></i></span>\r
    </div>\r
    <svg class="bg-ecg" viewBox="0 0 1440 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">\r
      <path class="ecg-path" d="\r
        M-60,60 L120,60 L148,60 L162,30 L176,90 L190,8 L204,90 L218,60 L400,60\r
        L428,60 L442,30 L456,90 L470,8 L484,90 L498,60 L680,60\r
        L708,60 L722,30 L736,90 L750,8 L764,90 L778,60 L960,60\r
        L988,60 L1002,30 L1016,90 L1030,8 L1044,90 L1058,60 L1500,60\r
      "/>\r
    </svg>\r
    <div class="bg-vignette"></div>\r
  </div>\r
\r
  <!-- \u2550\u2550 Register Card \u2550\u2550 -->\r
  <div class="reg-card">\r
\r
    <div class="card-top">\r
      <div class="card-logo"><i class="bi bi-person-plus-fill"></i></div>\r
      <div>\r
        <h2>Create Account</h2>\r
        <p>Join the Pampanga Medical Society</p>\r
      </div>\r
    </div>\r
\r
    <form (ngSubmit)="onSubmit()" #registerForm="ngForm">\r
\r
      <!-- Name row -->\r
      <div class="field-row">\r
        <div class="form-group">\r
          <label>First Name <span class="req">*</span></label>\r
          <input type="text" class="form-control" name="first_name" [(ngModel)]="first_name" required placeholder="Juan"/>\r
        </div>\r
        <div class="form-group">\r
          <label>Middle Name</label>\r
          <input type="text" class="form-control" name="middle_name" [(ngModel)]="middle_name" placeholder="(optional)"/>\r
        </div>\r
        <div class="form-group">\r
          <label>Last Name <span class="req">*</span></label>\r
          <input type="text" class="form-control" name="last_name" [(ngModel)]="last_name" required placeholder="Dela Cruz"/>\r
        </div>\r
      </div>\r
\r
      <!-- License + Phone -->\r
      <div class="field-row half">\r
        <div class="form-group">\r
          <label><i class="bi bi-card-text"></i> License No.</label>\r
          <input type="text" class="form-control" name="license_number" [(ngModel)]="license_number" placeholder="PRC-XXXXXXX"/>\r
        </div>\r
        <div class="form-group">\r
          <label><i class="bi bi-telephone-fill"></i> Phone Number</label>\r
          <input type="text" class="form-control" name="phone_number" [(ngModel)]="phone_number" placeholder="+63 9XX XXX XXXX"/>\r
        </div>\r
      </div>\r
\r
      <!-- Address -->\r
      <div class="form-group">\r
        <label><i class="bi bi-geo-alt-fill"></i> Address</label>\r
        <textarea class="form-control" name="address" [(ngModel)]="address" rows="2" placeholder="City, Province"></textarea>\r
      </div>\r
\r
      <!-- Email -->\r
      <div class="form-group">\r
        <label><i class="bi bi-envelope-fill"></i> Email Address <span class="req">*</span></label>\r
        <div class="input-wrap">\r
          <input type="email" class="form-control" name="email" [(ngModel)]="email" required placeholder="doctor&#64;example.com"/>\r
          <i class="bi bi-person-circle input-icon"></i>\r
        </div>\r
      </div>\r
\r
      <!-- Password -->\r
      <div class="form-group">\r
        <label><i class="bi bi-lock-fill"></i> Password <span class="req">*</span></label>\r
        <input type="password" class="form-control" name="password" [(ngModel)]="password" required placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"/>\r
      </div>\r
\r
      <div *ngIf="errorMessage" class="alert-error">\r
        <i class="bi bi-exclamation-triangle-fill"></i>\r
        <span>{{ errorMessage }}</span>\r
      </div>\r
\r
      <button type="submit" class="btn-signup" [disabled]="isSubmitting || registerForm.invalid">\r
        <span class="btn-spinner" *ngIf="isSubmitting"></span>\r
        <i class="bi bi-person-check-fill" *ngIf="!isSubmitting"></i>\r
        {{ isSubmitting ? 'Creating account\u2026' : 'Create Account' }}\r
      </button>\r
\r
    </form>\r
\r
    <div class="form-login">\r
      Already have an account?\r
      <a [routerLink]="['/auth/login']">Sign in here</a>\r
    </div>\r
\r
    <div class="card-footer-note">\r
      <i class="bi bi-shield-lock-fill"></i>\r
      &copy; {{ currentYear }} Pampanga Medical Society\r
    </div>\r
\r
  </div>\r
</div>\r
`, styles: [`@charset "UTF-8";

/* src/app/core/auth/register/register.component.scss */
:host {
  display: block;
  min-height: 100vh;
  width: 100%;
}
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
.register-page {
  position: relative;
  min-height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 16px;
  background: #020c10;
  overflow: hidden;
  font-family:
    "Inter",
    system-ui,
    sans-serif;
}
.reg-bg {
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
  width: 650px;
  height: 650px;
  background:
    radial-gradient(
      circle at 40% 40%,
      rgba(20, 54, 45, 0.75) 0%,
      rgba(14, 42, 35, 0.38) 50%,
      transparent 70%);
  top: -200px;
  left: -160px;
  animation-duration: 18s;
}
.orb-2 {
  width: 500px;
  height: 500px;
  background:
    radial-gradient(
      circle at 60% 60%,
      rgba(46, 125, 107, 0.5) 0%,
      rgba(20, 54, 45, 0.25) 55%,
      transparent 70%);
  bottom: -140px;
  right: -100px;
  animation-duration: 14s;
  animation-delay: -7s;
}
.orb-3 {
  width: 340px;
  height: 340px;
  background:
    radial-gradient(
      circle,
      rgba(10, 80, 60, 0.38) 0%,
      transparent 65%);
  top: 40%;
  left: 60%;
  animation-duration: 22s;
  animation-delay: -11s;
}
@keyframes orbDrift {
  0% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(18px, -14px) scale(1.04);
  }
  66% {
    transform: translate(-12px, 20px) scale(0.97);
  }
  100% {
    transform: translate(22px, 8px) scale(1.06);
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
  width: 1000px;
  height: 700px;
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
    transform: translate(-50%, -50%) scale(1.09);
  }
}
.bg-medical {
  position: absolute;
  inset: 0;
}
.med-icon {
  position: absolute;
  color: rgba(46, 125, 107, 0.18);
  animation: floatMed linear infinite;
  line-height: 1;
}
.m1 {
  top: 8%;
  left: 4%;
  font-size: 16px;
  animation-duration: 20s;
  animation-delay: 0s;
}
.m2 {
  top: 16%;
  right: 6%;
  font-size: 22px;
  animation-duration: 27s;
  animation-delay: -9s;
  color: rgba(93, 212, 176, 0.13);
}
.m3 {
  top: 60%;
  left: 3%;
  font-size: 14px;
  animation-duration: 19s;
  animation-delay: -5s;
}
.m4 {
  bottom: 18%;
  right: 7%;
  font-size: 18px;
  animation-duration: 25s;
  animation-delay: -13s;
  color: rgba(46, 125, 107, 0.12);
}
.m5 {
  top: 40%;
  right: 3%;
  font-size: 20px;
  animation-duration: 30s;
  animation-delay: -15s;
  color: rgba(93, 212, 176, 0.11);
}
@keyframes floatMed {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: 0.5;
  }
  25% {
    transform: translateY(-14px) rotate(5deg);
    opacity: 0.9;
  }
  50% {
    transform: translateY(-6px) rotate(-3deg);
    opacity: 0.6;
  }
  75% {
    transform: translateY(-20px) rotate(4deg);
    opacity: 0.85;
  }
  100% {
    transform: translateY(0) rotate(0deg);
    opacity: 0.5;
  }
}
.bg-ecg {
  position: absolute;
  bottom: 50px;
  left: 0;
  width: 100%;
  height: 120px;
  overflow: visible;
}
.ecg-path {
  fill: none;
  stroke: rgba(46, 125, 107, 0.5);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  filter: drop-shadow(0 0 4px rgba(46, 125, 107, 0.7)) drop-shadow(0 0 10px rgba(46, 125, 107, 0.3));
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
.bg-vignette {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(
      ellipse at 50% 50%,
      transparent 35%,
      rgba(2, 12, 16, 0.58) 100%);
  pointer-events: none;
}
.reg-card {
  position: relative;
  z-index: 10;
  width: 100%;
  max-width: 640px;
  padding: 40px 44px 34px;
  background: rgba(8, 18, 28, 0.92);
  backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 24px;
  box-shadow:
    0 40px 80px rgba(0, 0, 0, 0.6),
    0 0 0 1px rgba(255, 255, 255, 0.05),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
  animation: cardIn 0.65s cubic-bezier(0.2, 0.9, 0.4, 1.1) both;
}
@keyframes cardIn {
  from {
    opacity: 0;
    transform: translateY(28px) scale(0.97);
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
  border-radius: 14px;
  background:
    linear-gradient(
      135deg,
      rgba(46, 125, 107, 0.22),
      rgba(20, 54, 45, 0.4));
  border: 1px solid rgba(46, 125, 107, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  color: #6ee7c0;
  animation: logoGlow 4s ease-in-out infinite alternate;
}
@keyframes logoGlow {
  from {
    box-shadow: 0 0 0 1px rgba(46, 125, 107, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.06);
  }
  to {
    box-shadow:
      0 0 0 1px rgba(46, 125, 107, 0.45),
      0 0 18px rgba(46, 125, 107, 0.22),
      inset 0 1px 0 rgba(255, 255, 255, 0.08);
  }
}
.card-top h2 {
  font-size: 20px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.92);
  margin: 0 0 3px;
}
.card-top p {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.3);
  margin: 0;
}
.field-row {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 14px;
  margin-bottom: 0;
}
.field-row.half {
  grid-template-columns: 1fr 1fr;
}
.form-group {
  margin-bottom: 16px;
}
.form-group label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.42);
  margin-bottom: 7px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.form-group label i {
  font-size: 10px;
  color: rgba(46, 125, 107, 0.65);
}
.req {
  color: rgba(248, 113, 113, 0.7);
  font-size: 11px;
}
.input-wrap {
  position: relative;
}
.form-control {
  width: 100%;
  height: 46px;
  padding: 0 16px;
  font-size: 13px;
  border: 1.5px solid rgba(255, 255, 255, 0.07);
  border-radius: 11px;
  background: rgba(255, 255, 255, 0.04);
  color: rgba(255, 255, 255, 0.85);
  outline: none;
  transition:
    border-color 0.2s,
    background 0.2s,
    box-shadow 0.2s;
  font-family: inherit;
}
.form-control:hover {
  border-color: rgba(46, 125, 107, 0.3);
  background: rgba(255, 255, 255, 0.05);
}
.form-control:focus {
  border-color: rgba(46, 125, 107, 0.7);
  background: rgba(46, 125, 107, 0.06);
  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.12), 0 0 12px rgba(46, 125, 107, 0.08);
}
.form-control::placeholder {
  color: rgba(255, 255, 255, 0.16);
}
.form-control:-webkit-autofill {
  -webkit-box-shadow: 0 0 0 100px #08121c inset;
  -webkit-text-fill-color: rgba(255, 255, 255, 0.85);
}
textarea.form-control {
  height: auto;
  padding: 12px 16px;
  resize: none;
  line-height: 1.5;
}
.input-wrap .form-control {
  padding-right: 44px;
}
.input-icon {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: rgba(255, 255, 255, 0.16);
  font-size: 16px;
  pointer-events: none;
}
.alert-error {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-bottom: 14px;
  background: rgba(220, 38, 38, 0.08);
  border: 1px solid rgba(220, 38, 38, 0.22);
  border-radius: 10px;
  padding: 11px 14px;
  font-size: 12.5px;
  color: #f87171;
  animation: shakeIn 0.35s ease;
}
.alert-error i {
  font-size: 14px;
  flex-shrink: 0;
}
@keyframes shakeIn {
  0%, 100% {
    transform: translateX(0);
  }
  20% {
    transform: translateX(-6px);
  }
  40% {
    transform: translateX(6px);
  }
  60% {
    transform: translateX(-4px);
  }
  80% {
    transform: translateX(4px);
  }
}
.btn-signup {
  width: 100%;
  height: 52px;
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
  gap: 9px;
  transition:
    background-position 0.4s ease,
    transform 0.2s,
    box-shadow 0.25s;
  box-shadow: 0 4px 20px rgba(20, 54, 45, 0.55), 0 0 0 1px rgba(46, 125, 107, 0.3);
  letter-spacing: 0.2px;
}
.btn-signup:hover:not(:disabled) {
  background-position: 0 0;
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(20, 54, 45, 0.7), 0 0 0 1px rgba(46, 125, 107, 0.5);
}
.btn-signup:active:not(:disabled) {
  transform: translateY(0);
}
.btn-signup:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.btn-spinner {
  width: 17px;
  height: 17px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.65s linear infinite;
  display: inline-block;
  flex-shrink: 0;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
.form-login {
  text-align: center;
  margin-top: 18px;
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.3);
}
.form-login a {
  color: rgba(93, 212, 176, 0.8);
  text-decoration: none;
  font-weight: 600;
  transition: color 0.2s;
}
.form-login a:hover {
  color: #6ee7c0;
}
.card-footer-note {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  font-size: 10.5px;
  color: rgba(255, 255, 255, 0.18);
}
.card-footer-note i {
  font-size: 12px;
  color: rgba(46, 125, 107, 0.5);
}
@media (max-width: 640px) {
  .reg-card {
    padding: 30px 22px 26px;
  }
  .field-row {
    grid-template-columns: 1fr;
  }
  .field-row.half {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 420px) {
  .reg-card {
    padding: 26px 18px 22px;
    border-radius: 20px;
  }
}
/*# sourceMappingURL=register.component.css.map */
`] }]
  }], () => [{ type: AuthService }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RegisterComponent, { className: "RegisterComponent", filePath: "app/core/auth/register/register.component.ts", lineNumber: 13 });
})();

// src/app/core/auth/login/login.component.ts
var _c02 = () => ["/auth/forgot-password"];
var _c1 = () => ["/auth/register"];
var _c2 = () => ["/auth/verify-email"];
var _c3 = (a0) => ({ email: a0 });
function LoginComponent_div_63_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Email is required");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_63_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Enter a valid email address");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 76);
    \u0275\u0275element(1, "i", 77);
    \u0275\u0275template(2, LoginComponent_div_63_span_2_Template, 2, 0, "span", 78)(3, LoginComponent_div_63_span_3_Template, 2, 0, "span", 78);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const emailField_r2 = \u0275\u0275reference(61);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", emailField_r2.errors == null ? null : emailField_r2.errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", emailField_r2.errors == null ? null : emailField_r2.errors["email"]);
  }
}
function LoginComponent_div_72_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 76);
    \u0275\u0275element(1, "i", 77);
    \u0275\u0275text(2, " Password is required ");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_span_81_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 79);
  }
}
function LoginComponent_i_82_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 80);
  }
}
function LoginComponent_div_84_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 81);
    \u0275\u0275element(1, "i", 82);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.errorMessage);
  }
}
function LoginComponent_div_85_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 83);
    \u0275\u0275element(1, "i", 84);
    \u0275\u0275elementStart(2, "div")(3, "strong");
    \u0275\u0275text(4, "Email not verified.");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " Please check your inbox and click the verification link.\xA0 ");
    \u0275\u0275elementStart(6, "a", 85);
    \u0275\u0275text(7, " Resend link ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(2, _c2))("queryParams", \u0275\u0275pureFunction1(3, _c3, ctx_r2.unverifiedEmail));
  }
}
var LoginComponent = class _LoginComponent {
  authService;
  profileService;
  tokenService;
  router;
  email = "";
  password = "";
  rememberMe = false;
  isSubmitting = false;
  errorMessage = "";
  showPassword = false;
  unverifiedEmail = "";
  // set when the API returns 403 (email not verified)
  currentYear = (/* @__PURE__ */ new Date()).getFullYear();
  STORAGE_KEY = "member_remember_email";
  togglePassword() {
    this.showPassword = !this.showPassword;
  }
  constructor(authService, profileService, tokenService, router) {
    this.authService = authService;
    this.profileService = profileService;
    this.tokenService = tokenService;
    this.router = router;
  }
  ngOnInit() {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    if (saved) {
      this.email = saved;
      this.rememberMe = true;
    }
  }
  onSubmit() {
    if (this.isSubmitting)
      return;
    this.isSubmitting = true;
    this.errorMessage = "";
    const payload = {
      email: this.email.trim(),
      password: this.password
    };
    this.authService.login(payload).subscribe({
      next: () => {
        if (this.rememberMe) {
          localStorage.setItem(this.STORAGE_KEY, this.email.trim());
        } else {
          localStorage.removeItem(this.STORAGE_KEY);
        }
        const user = this.tokenService.getUser();
        if (user?.role === "admin") {
          this.router.navigate(["/admin/dashboard"]);
          return;
        }
        this.profileService.load().subscribe({
          next: () => this.router.navigate(["/member/dashboard"]),
          error: () => this.router.navigate(["/member/dashboard"])
        });
      },
      error: (err) => {
        this.isSubmitting = false;
        if (err.status === 403) {
          this.unverifiedEmail = this.email.trim();
          this.errorMessage = "";
        } else {
          this.unverifiedEmail = "";
          this.errorMessage = err.error?.message || "Invalid email or password.";
        }
      }
    });
  }
  static \u0275fac = function LoginComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LoginComponent)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(ProfileService), \u0275\u0275directiveInject(TokenService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginComponent, selectors: [["app-login"]], decls: 93, vars: 21, consts: [["loginForm", "ngForm"], ["emailField", "ngModel"], ["passwordField", "ngModel"], [1, "login-page"], [1, "login-bg"], [1, "bg-orb", "orb-1"], [1, "bg-orb", "orb-2"], [1, "bg-orb", "orb-3"], [1, "bg-orb", "orb-4"], ["viewBox", "0 0 200 800", "preserveAspectRatio", "xMidYMid slice", "xmlns", "http://www.w3.org/2000/svg", 1, "bg-dna"], [1, "dna-strand"], ["d", "M30,0 C80,50 20,100 80,150 C140,200 80,250 80,300 C80,350 20,400 80,450 C140,500 80,550 30,600 C80,650 140,700 80,750 C20,800 80,850 30,900", 1, "strand-a"], ["d", "M70,0 C20,50 80,100 20,150 C-40,200 20,250 20,300 C20,350 80,400 20,450 C-40,500 20,550 70,600 C20,650 -40,700 20,750 C80,800 20,850 70,900", 1, "strand-b"], ["x1", "30", "y1", "0", "x2", "70", "y2", "0", 1, "rung"], ["x1", "80", "y1", "75", "x2", "20", "y2", "75", 1, "rung"], ["x1", "30", "y1", "150", "x2", "70", "y2", "150", 1, "rung"], ["x1", "80", "y1", "225", "x2", "20", "y2", "225", 1, "rung"], ["x1", "30", "y1", "300", "x2", "70", "y2", "300", 1, "rung"], ["x1", "80", "y1", "375", "x2", "20", "y2", "375", 1, "rung"], ["x1", "30", "y1", "450", "x2", "70", "y2", "450", 1, "rung"], ["x1", "80", "y1", "525", "x2", "20", "y2", "525", 1, "rung"], ["x1", "30", "y1", "600", "x2", "70", "y2", "600", 1, "rung"], ["x1", "80", "y1", "675", "x2", "20", "y2", "675", 1, "rung"], ["x1", "30", "y1", "750", "x2", "70", "y2", "750", 1, "rung"], [1, "bg-hex"], [1, "bg-spotlight"], [1, "bg-medical"], [1, "med-icon", "m1"], [1, "bi", "bi-heart-pulse-fill"], [1, "med-icon", "m2"], [1, "bi", "bi-capsule"], [1, "med-icon", "m3"], [1, "bi", "bi-activity"], [1, "med-icon", "m4"], [1, "bi", "bi-heart-fill"], [1, "med-icon", "m5"], [1, "bi", "bi-bandaid-fill"], [1, "med-icon", "m6"], [1, "bi", "bi-thermometer-half"], [1, "med-icon", "m7"], [1, "bi", "bi-plus-circle-fill"], [1, "med-icon", "m8"], [1, "bi", "bi-lungs-fill"], ["viewBox", "0 0 1440 120", "preserveAspectRatio", "none", "xmlns", "http://www.w3.org/2000/svg", 1, "bg-ecg"], ["d", "\n        M-60,60 L120,60 L148,60 L162,30 L176,90 L190,8 L204,90 L218,60 L400,60\n        L428,60 L442,30 L456,90 L470,8 L484,90 L498,60 L680,60\n        L708,60 L722,30 L736,90 L750,8 L764,90 L778,60 L960,60\n        L988,60 L1002,30 L1016,90 L1030,8 L1044,90 L1058,60 L1240,60\n        L1268,60 L1282,30 L1296,90 L1310,8 L1324,90 L1338,60 L1500,60\n      ", 1, "ecg-path"], ["cx", "0", "cy", "60", "r", "4", 1, "ecg-dot"], [1, "bg-vignette"], [1, "login-card"], [1, "card-top"], [1, "card-logo"], [1, "bi", "bi-hospital-fill"], [3, "ngSubmit"], [1, "form-group"], ["for", "email"], [1, "bi", "bi-envelope-fill"], [1, "input-wrap"], ["id", "email", "type", "email", "name", "email", "required", "", "email", "", "autofocus", "", "placeholder", "doctor@example.com", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "bi", "bi-person-circle", "input-icon"], ["class", "field-error", 4, "ngIf"], ["for", "password"], [1, "bi", "bi-lock-fill"], ["id", "password", "name", "password", "required", "", "placeholder", "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", 1, "form-control", 3, "ngModelChange", "type", "ngModel"], [1, "bi", "toggle-pwd", 3, "click"], [1, "form-options"], [1, "remember-label"], ["type", "checkbox", "name", "rememberMe", 3, "ngModelChange", "ngModel"], [1, "forgot-link", 3, "routerLink"], ["type", "submit", 1, "btn-signin", 3, "disabled"], ["class", "btn-spinner", 4, "ngIf"], ["class", "bi bi-box-arrow-in-right", 4, "ngIf"], ["class", "alert-error", 4, "ngIf"], ["class", "alert-unverified", 4, "ngIf"], [1, "form-register"], [3, "routerLink"], [1, "card-footer-note"], [1, "bi", "bi-shield-lock-fill"], [1, "field-error"], [1, "bi", "bi-exclamation-circle-fill"], [4, "ngIf"], [1, "btn-spinner"], [1, "bi", "bi-box-arrow-in-right"], [1, "alert-error"], [1, "bi", "bi-exclamation-triangle-fill"], [1, "alert-unverified"], [1, "bi", "bi-envelope-exclamation-fill"], [3, "routerLink", "queryParams"]], template: function LoginComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 3)(1, "div", 4);
      \u0275\u0275element(2, "div", 5)(3, "div", 6)(4, "div", 7)(5, "div", 8);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(6, "svg", 9)(7, "g", 10);
      \u0275\u0275element(8, "path", 11)(9, "path", 12)(10, "line", 13)(11, "line", 14)(12, "line", 15)(13, "line", 16)(14, "line", 17)(15, "line", 18)(16, "line", 19)(17, "line", 20)(18, "line", 21)(19, "line", 22)(20, "line", 23);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275element(21, "div", 24)(22, "div", 25);
      \u0275\u0275elementStart(23, "div", 26)(24, "span", 27);
      \u0275\u0275element(25, "i", 28);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "span", 29);
      \u0275\u0275element(27, "i", 30);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "span", 31);
      \u0275\u0275element(29, "i", 32);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "span", 33);
      \u0275\u0275element(31, "i", 34);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "span", 35);
      \u0275\u0275element(33, "i", 36);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "span", 37);
      \u0275\u0275element(35, "i", 38);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "span", 39);
      \u0275\u0275element(37, "i", 40);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "span", 41);
      \u0275\u0275element(39, "i", 42);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(40, "svg", 43);
      \u0275\u0275element(41, "path", 44)(42, "circle", 45);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275element(43, "div", 46);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(44, "div", 47)(45, "div", 48)(46, "div", 49);
      \u0275\u0275element(47, "i", 50);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(48, "div")(49, "h2");
      \u0275\u0275text(50, "Welcome Back");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(51, "p");
      \u0275\u0275text(52, "Sign in to your member account");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(53, "form", 51, 0);
      \u0275\u0275listener("ngSubmit", function LoginComponent_Template_form_ngSubmit_53_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onSubmit());
      });
      \u0275\u0275elementStart(55, "div", 52)(56, "label", 53);
      \u0275\u0275element(57, "i", 54);
      \u0275\u0275text(58, " Email Address");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(59, "div", 55)(60, "input", 56, 1);
      \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_Template_input_ngModelChange_60_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.email, $event) || (ctx.email = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275element(62, "i", 57);
      \u0275\u0275elementEnd();
      \u0275\u0275template(63, LoginComponent_div_63_Template, 4, 2, "div", 58);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(64, "div", 52)(65, "label", 59);
      \u0275\u0275element(66, "i", 60);
      \u0275\u0275text(67, " Password");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(68, "div", 55)(69, "input", 61, 2);
      \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_Template_input_ngModelChange_69_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.password, $event) || (ctx.password = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(71, "i", 62);
      \u0275\u0275listener("click", function LoginComponent_Template_i_click_71_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.togglePassword());
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275template(72, LoginComponent_div_72_Template, 3, 0, "div", 58);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(73, "div", 63)(74, "label", 64)(75, "input", 65);
      \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_Template_input_ngModelChange_75_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.rememberMe, $event) || (ctx.rememberMe = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(76, "span");
      \u0275\u0275text(77, "Remember me");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(78, "a", 66);
      \u0275\u0275text(79, "Forgot password?");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(80, "button", 67);
      \u0275\u0275template(81, LoginComponent_span_81_Template, 1, 0, "span", 68)(82, LoginComponent_i_82_Template, 1, 0, "i", 69);
      \u0275\u0275text(83);
      \u0275\u0275elementEnd();
      \u0275\u0275template(84, LoginComponent_div_84_Template, 4, 1, "div", 70)(85, LoginComponent_div_85_Template, 8, 5, "div", 71);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(86, "div", 72);
      \u0275\u0275text(87, " Don't have an account? ");
      \u0275\u0275elementStart(88, "a", 73);
      \u0275\u0275text(89, "Register here");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(90, "div", 74);
      \u0275\u0275element(91, "i", 75);
      \u0275\u0275text(92);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      const loginForm_r4 = \u0275\u0275reference(54);
      const emailField_r2 = \u0275\u0275reference(61);
      const passwordField_r5 = \u0275\u0275reference(70);
      \u0275\u0275advance(60);
      \u0275\u0275twoWayProperty("ngModel", ctx.email);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", emailField_r2.invalid && emailField_r2.touched);
      \u0275\u0275advance(6);
      \u0275\u0275property("type", ctx.showPassword ? "text" : "password");
      \u0275\u0275twoWayProperty("ngModel", ctx.password);
      \u0275\u0275advance(2);
      \u0275\u0275classProp("bi-eye", !ctx.showPassword)("bi-eye-slash", ctx.showPassword);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", passwordField_r5.invalid && passwordField_r5.touched);
      \u0275\u0275advance(3);
      \u0275\u0275twoWayProperty("ngModel", ctx.rememberMe);
      \u0275\u0275advance(3);
      \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(19, _c02));
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", loginForm_r4.invalid || ctx.isSubmitting);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isSubmitting);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isSubmitting);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.isSubmitting ? "Signing in\u2026" : "Sign In", " ");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.errorMessage);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.unverifiedEmail);
      \u0275\u0275advance(3);
      \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(20, _c1));
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1(" \xA9 ", ctx.currentYear, " Pampanga Medical Society ");
    }
  }, dependencies: [SharedModule, NgIf, \u0275NgNoValidate, DefaultValueAccessor, CheckboxControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, EmailValidator, NgModel, NgForm, RouterLink, RouterModule], styles: [`@charset "UTF-8";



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
.login-page[_ngcontent-%COMP%] {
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
.login-bg[_ngcontent-%COMP%] {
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
  stroke-dasharray: 2400;
  stroke-dashoffset: 2400;
  animation: _ngcontent-%COMP%_dnaDraw 8s ease-in-out infinite;
}
.strand-a[_ngcontent-%COMP%] {
  stroke: rgba(46, 125, 107, 0.55);
  filter: drop-shadow(0 0 3px rgba(46, 125, 107, 0.5));
}
.strand-b[_ngcontent-%COMP%] {
  stroke: rgba(93, 212, 176, 0.32);
  animation-delay: -4s;
}
.rung[_ngcontent-%COMP%] {
  stroke: rgba(46, 125, 107, 0.22);
  stroke-width: 1;
  stroke-linecap: round;
  animation: _ngcontent-%COMP%_rungFade 8s ease-in-out infinite;
}
@keyframes _ngcontent-%COMP%_dnaDraw {
  0% {
    stroke-dashoffset: 2400;
    opacity: 0;
  }
  8% {
    opacity: 1;
  }
  65% {
    stroke-dashoffset: 0;
    opacity: 1;
  }
  80% {
    stroke-dashoffset: -200;
    opacity: 0.5;
  }
  100% {
    stroke-dashoffset: -600;
    opacity: 0;
  }
}
@keyframes _ngcontent-%COMP%_rungFade {
  0%, 10% {
    opacity: 0;
  }
  30% {
    opacity: 0.6;
  }
  70% {
    opacity: 0.6;
  }
  100% {
    opacity: 0;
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
  width: 1000px;
  height: 700px;
  background:
    radial-gradient(
      ellipse at center,
      rgba(20, 54, 45, 0.22) 0%,
      rgba(46, 125, 107, 0.08) 40%,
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
    transform: translate(-50%, -50%) scale(1.09);
  }
}
.bg-medical[_ngcontent-%COMP%] {
  position: absolute;
  inset: 0;
}
.med-icon[_ngcontent-%COMP%] {
  position: absolute;
  color: rgba(46, 125, 107, 0.2);
  animation: _ngcontent-%COMP%_floatMed linear infinite;
  line-height: 1;
}
.m1[_ngcontent-%COMP%] {
  top: 6%;
  left: 5%;
  font-size: 15px;
  animation-duration: 20s;
  animation-delay: 0s;
}
.m2[_ngcontent-%COMP%] {
  top: 15%;
  right: 7%;
  font-size: 24px;
  animation-duration: 27s;
  animation-delay: -9s;
  color: rgba(93, 212, 176, 0.14);
}
.m3[_ngcontent-%COMP%] {
  top: 55%;
  left: 3%;
  font-size: 13px;
  animation-duration: 19s;
  animation-delay: -5s;
}
.m4[_ngcontent-%COMP%] {
  bottom: 14%;
  left: 12%;
  font-size: 20px;
  animation-duration: 25s;
  animation-delay: -13s;
  color: rgba(248, 113, 113, 0.14);
}
.m5[_ngcontent-%COMP%] {
  bottom: 22%;
  right: 5%;
  font-size: 14px;
  animation-duration: 23s;
  animation-delay: -7s;
}
.m6[_ngcontent-%COMP%] {
  top: 38%;
  left: 2%;
  font-size: 22px;
  animation-duration: 32s;
  animation-delay: -16s;
  color: rgba(46, 125, 107, 0.13);
}
.m7[_ngcontent-%COMP%] {
  top: 72%;
  right: 4%;
  font-size: 19px;
  animation-duration: 29s;
  animation-delay: -21s;
  color: rgba(46, 125, 107, 0.11);
}
.m8[_ngcontent-%COMP%] {
  top: 28%;
  right: 12%;
  font-size: 17px;
  animation-duration: 24s;
  animation-delay: -3s;
  color: rgba(93, 212, 176, 0.12);
}
@keyframes _ngcontent-%COMP%_floatMed {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: 0.5;
  }
  20% {
    transform: translateY(-16px) rotate(6deg);
    opacity: 0.9;
  }
  45% {
    transform: translateY(-7px) rotate(-3deg);
    opacity: 0.65;
  }
  70% {
    transform: translateY(-22px) rotate(5deg);
    opacity: 0.85;
  }
  100% {
    transform: translateY(0) rotate(0deg);
    opacity: 0.5;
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
  fill: #6ee7c0;
  filter: drop-shadow(0 0 5px rgba(110, 231, 192, 0.9)) drop-shadow(0 0 12px rgba(46, 125, 107, 0.6));
  animation: _ngcontent-%COMP%_dotPulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
@keyframes _ngcontent-%COMP%_dotPulse {
  0% {
    opacity: 0;
  }
  5% {
    opacity: 1;
  }
  70% {
    opacity: 1;
  }
  85% {
    opacity: 0.5;
  }
  100% {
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
      rgba(2, 12, 16, 0.58) 100%);
  pointer-events: none;
}
.login-card[_ngcontent-%COMP%] {
  position: relative;
  z-index: 10;
  width: 100%;
  max-width: 420px;
  margin: 24px;
  padding: 40px 40px 32px;
  background: rgba(8, 18, 28, 0.92);
  backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 24px;
  box-shadow:
    0 40px 80px rgba(0, 0, 0, 0.6),
    0 0 0 1px rgba(255, 255, 255, 0.05),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
  animation: _ngcontent-%COMP%_cardIn 0.65s cubic-bezier(0.2, 0.9, 0.4, 1.1) both;
}
@keyframes _ngcontent-%COMP%_cardIn {
  from {
    opacity: 0;
    transform: translateY(28px) scale(0.97);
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
  margin-bottom: 32px;
}
.card-logo[_ngcontent-%COMP%] {
  width: 52px;
  height: 52px;
  flex-shrink: 0;
  border-radius: 14px;
  background:
    linear-gradient(
      135deg,
      rgba(46, 125, 107, 0.22),
      rgba(20, 54, 45, 0.4));
  border: 1px solid rgba(46, 125, 107, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  color: #6ee7c0;
  box-shadow: 0 0 0 1px rgba(46, 125, 107, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.06);
  animation: _ngcontent-%COMP%_logoGlow 4s ease-in-out infinite alternate;
}
@keyframes _ngcontent-%COMP%_logoGlow {
  from {
    box-shadow: 0 0 0 1px rgba(46, 125, 107, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.06);
  }
  to {
    box-shadow:
      0 0 0 1px rgba(46, 125, 107, 0.45),
      0 0 18px rgba(46, 125, 107, 0.22),
      inset 0 1px 0 rgba(255, 255, 255, 0.08);
  }
}
.card-top[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  font-size: 20px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.92);
  margin: 0 0 3px;
}
.card-top[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.3);
  margin: 0;
}
.form-group[_ngcontent-%COMP%] {
  margin-bottom: 18px;
}
.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 11px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.45);
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 10px;
  color: rgba(46, 125, 107, 0.7);
}
.input-wrap[_ngcontent-%COMP%] {
  position: relative;
}
.form-control[_ngcontent-%COMP%] {
  width: 100%;
  height: 50px;
  padding: 0 46px 0 16px;
  font-size: 13.5px;
  border: 1.5px solid rgba(255, 255, 255, 0.07);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
  color: rgba(255, 255, 255, 0.88);
  outline: none;
  transition:
    border-color 0.2s,
    background 0.2s,
    box-shadow 0.2s;
}
.form-control[_ngcontent-%COMP%]:hover {
  border-color: rgba(46, 125, 107, 0.3);
  background: rgba(255, 255, 255, 0.05);
}
.form-control[_ngcontent-%COMP%]:focus {
  border-color: rgba(46, 125, 107, 0.7);
  background: rgba(46, 125, 107, 0.06);
  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.12), 0 0 12px rgba(46, 125, 107, 0.08);
}
.form-control[_ngcontent-%COMP%]::placeholder {
  color: rgba(255, 255, 255, 0.18);
}
.form-control[_ngcontent-%COMP%]:-webkit-autofill {
  -webkit-box-shadow: 0 0 0 100px #08121c inset;
  -webkit-text-fill-color: rgba(255, 255, 255, 0.88);
}
.input-icon[_ngcontent-%COMP%] {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: rgba(255, 255, 255, 0.18);
  font-size: 18px;
  pointer-events: none;
}
.toggle-pwd[_ngcontent-%COMP%] {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: rgba(255, 255, 255, 0.25);
  font-size: 18px;
  cursor: pointer;
  z-index: 5;
  transition: color 0.2s;
}
.toggle-pwd[_ngcontent-%COMP%]:hover {
  color: rgba(110, 210, 180, 0.8);
}
.field-error[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  color: #f87171;
  margin-top: 7px;
  background: rgba(248, 113, 113, 0.08);
  border: 1px solid rgba(248, 113, 113, 0.2);
  padding: 5px 10px;
  border-radius: 8px;
}
.field-error[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 11px;
  flex-shrink: 0;
}
.form-options[_ngcontent-%COMP%] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 4px 0 22px;
}
.remember-label[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.4);
  cursor: pointer;
}
.remember-label[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {
  width: 14px;
  height: 14px;
  accent-color: #2E7D6B;
  cursor: pointer;
}
.forgot-link[_ngcontent-%COMP%] {
  font-size: 12px;
  color: rgba(93, 212, 176, 0.8);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}
.forgot-link[_ngcontent-%COMP%]:hover {
  color: #6ee7c0;
}
.btn-signin[_ngcontent-%COMP%] {
  width: 100%;
  height: 52px;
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
  gap: 9px;
  transition:
    background-position 0.4s ease,
    transform 0.2s,
    box-shadow 0.25s;
  box-shadow: 0 4px 20px rgba(20, 54, 45, 0.55), 0 0 0 1px rgba(46, 125, 107, 0.3);
  letter-spacing: 0.2px;
}
.btn-signin[_ngcontent-%COMP%]:hover:not(:disabled) {
  background-position: 0 0;
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(20, 54, 45, 0.7), 0 0 0 1px rgba(46, 125, 107, 0.5);
}
.btn-signin[_ngcontent-%COMP%]:active:not(:disabled) {
  transform: translateY(0);
}
.btn-signin[_ngcontent-%COMP%]:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.btn-spinner[_ngcontent-%COMP%] {
  width: 17px;
  height: 17px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: _ngcontent-%COMP%_spin 0.65s linear infinite;
  display: inline-block;
  flex-shrink: 0;
}
@keyframes _ngcontent-%COMP%_spin {
  to {
    transform: rotate(360deg);
  }
}
.alert-error[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-top: 16px;
  background: rgba(220, 38, 38, 0.08);
  border: 1px solid rgba(220, 38, 38, 0.22);
  border-radius: 10px;
  padding: 11px 14px;
  font-size: 12.5px;
  color: #f87171;
  animation: _ngcontent-%COMP%_shakeIn 0.35s ease;
}
.alert-error[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 15px;
  flex-shrink: 0;
}
.alert-unverified[_ngcontent-%COMP%] {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  margin-top: 16px;
  background: rgba(245, 158, 11, 0.08);
  border: 1px solid rgba(245, 158, 11, 0.25);
  border-radius: 10px;
  padding: 11px 14px;
  font-size: 12.5px;
  color: #fcd34d;
  animation: _ngcontent-%COMP%_shakeIn 0.35s ease;
}
.alert-unverified[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 16px;
  flex-shrink: 0;
  margin-top: 1px;
}
.alert-unverified[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {
  color: #fde68a;
  display: block;
  margin-bottom: 2px;
}
.alert-unverified[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {
  color: #6ee7c0;
  text-decoration: underline;
  white-space: nowrap;
}
.alert-unverified[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {
  color: #a7f3d0;
}
@keyframes _ngcontent-%COMP%_shakeIn {
  0%, 100% {
    transform: translateX(0);
  }
  20% {
    transform: translateX(-6px);
  }
  40% {
    transform: translateX(6px);
  }
  60% {
    transform: translateX(-4px);
  }
  80% {
    transform: translateX(4px);
  }
}
.form-register[_ngcontent-%COMP%] {
  text-align: center;
  margin-top: 20px;
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.3);
}
.form-register[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {
  color: rgba(93, 212, 176, 0.8);
  text-decoration: none;
  font-weight: 600;
  transition: color 0.2s;
}
.form-register[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {
  color: #6ee7c0;
}
.card-footer-note[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 18px;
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
  .login-card[_ngcontent-%COMP%] {
    padding: 32px 24px 26px;
    margin: 16px;
    border-radius: 20px;
  }
  .bg-ecg[_ngcontent-%COMP%] {
    bottom: 20px;
  }
}
@media (max-height: 640px) and (orientation: landscape) {
  .login-card[_ngcontent-%COMP%] {
    padding: 24px 28px 20px;
  }
  .card-top[_ngcontent-%COMP%] {
    margin-bottom: 18px;
  }
  .form-group[_ngcontent-%COMP%] {
    margin-bottom: 12px;
  }
  .form-options[_ngcontent-%COMP%] {
    margin-bottom: 14px;
  }
}
/*# sourceMappingURL=login.component.css.map */`] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoginComponent, [{
    type: Component,
    args: [{ selector: "app-login", imports: [SharedModule, RouterModule], template: `<div class="login-page">

  <!-- \u2550\u2550 Premium Background \u2550\u2550 -->
  <div class="login-bg">

    <!-- Depth orbs -->
    <div class="bg-orb orb-1"></div>
    <div class="bg-orb orb-2"></div>
    <div class="bg-orb orb-3"></div>
    <div class="bg-orb orb-4"></div>

    <!-- DNA / molecular mesh -->
    <svg class="bg-dna" viewBox="0 0 200 800" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <g class="dna-strand">
        <!-- Left helix strand -->
        <path class="strand-a" d="M30,0 C80,50 20,100 80,150 C140,200 80,250 80,300 C80,350 20,400 80,450 C140,500 80,550 30,600 C80,650 140,700 80,750 C20,800 80,850 30,900"/>
        <!-- Right helix strand -->
        <path class="strand-b" d="M70,0 C20,50 80,100 20,150 C-40,200 20,250 20,300 C20,350 80,400 20,450 C-40,500 20,550 70,600 C20,650 -40,700 20,750 C80,800 20,850 70,900"/>
        <!-- Rungs -->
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

    <!-- Hexagonal / molecular grid -->
    <div class="bg-hex"></div>

    <!-- Glowing spotlight -->
    <div class="bg-spotlight"></div>

    <!-- Floating medical icons -->
    <div class="bg-medical">
      <span class="med-icon m1"><i class="bi bi-heart-pulse-fill"></i></span>
      <span class="med-icon m2"><i class="bi bi-capsule"></i></span>
      <span class="med-icon m3"><i class="bi bi-activity"></i></span>
      <span class="med-icon m4"><i class="bi bi-heart-fill"></i></span>
      <span class="med-icon m5"><i class="bi bi-bandaid-fill"></i></span>
      <span class="med-icon m6"><i class="bi bi-thermometer-half"></i></span>
      <span class="med-icon m7"><i class="bi bi-plus-circle-fill"></i></span>
      <span class="med-icon m8"><i class="bi bi-lungs-fill"></i></span>
    </div>

    <!-- ECG / Heartbeat line -->
    <svg class="bg-ecg" viewBox="0 0 1440 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <path class="ecg-path" d="
        M-60,60 L120,60 L148,60 L162,30 L176,90 L190,8 L204,90 L218,60 L400,60
        L428,60 L442,30 L456,90 L470,8 L484,90 L498,60 L680,60
        L708,60 L722,30 L736,90 L750,8 L764,90 L778,60 L960,60
        L988,60 L1002,30 L1016,90 L1030,8 L1044,90 L1058,60 L1240,60
        L1268,60 L1282,30 L1296,90 L1310,8 L1324,90 L1338,60 L1500,60
      "/>
      <!-- Pulse glow dot that rides the line -->
      <circle class="ecg-dot" cx="0" cy="60" r="4"/>
    </svg>

    <!-- Edge vignette -->
    <div class="bg-vignette"></div>
  </div>

  <!-- \u2550\u2550 Centered Form Card \u2550\u2550 -->
  <div class="login-card">

    <div class="card-top">
      <div class="card-logo"><i class="bi bi-hospital-fill"></i></div>
      <div>
        <h2>Welcome Back</h2>
        <p>Sign in to your member account</p>
      </div>
    </div>

    <form (ngSubmit)="onSubmit()" #loginForm="ngForm">

      <div class="form-group">
        <label for="email"><i class="bi bi-envelope-fill"></i> Email Address</label>
        <div class="input-wrap">
          <input
            id="email"
            type="email"
            class="form-control"
            name="email"
            [(ngModel)]="email"
            #emailField="ngModel"
            required
            email
            autofocus
            placeholder="doctor&#64;example.com"
          />
          <i class="bi bi-person-circle input-icon"></i>
        </div>
        <div class="field-error" *ngIf="emailField.invalid && emailField.touched">
          <i class="bi bi-exclamation-circle-fill"></i>
          <span *ngIf="emailField.errors?.['required']">Email is required</span>
          <span *ngIf="emailField.errors?.['email']">Enter a valid email address</span>
        </div>
      </div>

      <div class="form-group">
        <label for="password"><i class="bi bi-lock-fill"></i> Password</label>
        <div class="input-wrap">
          <input
            id="password"
            [type]="showPassword ? 'text' : 'password'"
            class="form-control"
            name="password"
            [(ngModel)]="password"
            #passwordField="ngModel"
            required
            placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
          />
          <i
            class="bi toggle-pwd"
            [class.bi-eye]="!showPassword"
            [class.bi-eye-slash]="showPassword"
            (click)="togglePassword()"
          ></i>
        </div>
        <div class="field-error" *ngIf="passwordField.invalid && passwordField.touched">
          <i class="bi bi-exclamation-circle-fill"></i> Password is required
        </div>
      </div>

      <div class="form-options">
        <label class="remember-label">
          <input type="checkbox" name="rememberMe" [(ngModel)]="rememberMe" />
          <span>Remember me</span>
        </label>
        <a [routerLink]="['/auth/forgot-password']" class="forgot-link">Forgot password?</a>
      </div>

      <button type="submit" class="btn-signin" [disabled]="loginForm.invalid || isSubmitting">
        <span class="btn-spinner" *ngIf="isSubmitting"></span>
        <i class="bi bi-box-arrow-in-right" *ngIf="!isSubmitting"></i>
        {{ isSubmitting ? 'Signing in\u2026' : 'Sign In' }}
      </button>

      <div class="alert-error" *ngIf="errorMessage">
        <i class="bi bi-exclamation-triangle-fill"></i>
        <span>{{ errorMessage }}</span>
      </div>

      <!-- Email not verified banner -->
      <div class="alert-unverified" *ngIf="unverifiedEmail">
        <i class="bi bi-envelope-exclamation-fill"></i>
        <div>
          <strong>Email not verified.</strong>
          Please check your inbox and click the verification link.&nbsp;
          <a [routerLink]="['/auth/verify-email']" [queryParams]="{ email: unverifiedEmail }">
            Resend link
          </a>
        </div>
      </div>

    </form>

    <div class="form-register">
      Don't have an account?
      <a [routerLink]="['/auth/register']">Register here</a>
    </div>

    <div class="card-footer-note">
      <i class="bi bi-shield-lock-fill"></i>
      &copy; {{ currentYear }} Pampanga Medical Society
    </div>

  </div>
</div>
`, styles: [`@charset "UTF-8";

/* src/app/core/auth/login/login.component.scss */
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
.login-page {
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
.login-bg {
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
  stroke-dasharray: 2400;
  stroke-dashoffset: 2400;
  animation: dnaDraw 8s ease-in-out infinite;
}
.strand-a {
  stroke: rgba(46, 125, 107, 0.55);
  filter: drop-shadow(0 0 3px rgba(46, 125, 107, 0.5));
}
.strand-b {
  stroke: rgba(93, 212, 176, 0.32);
  animation-delay: -4s;
}
.rung {
  stroke: rgba(46, 125, 107, 0.22);
  stroke-width: 1;
  stroke-linecap: round;
  animation: rungFade 8s ease-in-out infinite;
}
@keyframes dnaDraw {
  0% {
    stroke-dashoffset: 2400;
    opacity: 0;
  }
  8% {
    opacity: 1;
  }
  65% {
    stroke-dashoffset: 0;
    opacity: 1;
  }
  80% {
    stroke-dashoffset: -200;
    opacity: 0.5;
  }
  100% {
    stroke-dashoffset: -600;
    opacity: 0;
  }
}
@keyframes rungFade {
  0%, 10% {
    opacity: 0;
  }
  30% {
    opacity: 0.6;
  }
  70% {
    opacity: 0.6;
  }
  100% {
    opacity: 0;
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
  width: 1000px;
  height: 700px;
  background:
    radial-gradient(
      ellipse at center,
      rgba(20, 54, 45, 0.22) 0%,
      rgba(46, 125, 107, 0.08) 40%,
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
    transform: translate(-50%, -50%) scale(1.09);
  }
}
.bg-medical {
  position: absolute;
  inset: 0;
}
.med-icon {
  position: absolute;
  color: rgba(46, 125, 107, 0.2);
  animation: floatMed linear infinite;
  line-height: 1;
}
.m1 {
  top: 6%;
  left: 5%;
  font-size: 15px;
  animation-duration: 20s;
  animation-delay: 0s;
}
.m2 {
  top: 15%;
  right: 7%;
  font-size: 24px;
  animation-duration: 27s;
  animation-delay: -9s;
  color: rgba(93, 212, 176, 0.14);
}
.m3 {
  top: 55%;
  left: 3%;
  font-size: 13px;
  animation-duration: 19s;
  animation-delay: -5s;
}
.m4 {
  bottom: 14%;
  left: 12%;
  font-size: 20px;
  animation-duration: 25s;
  animation-delay: -13s;
  color: rgba(248, 113, 113, 0.14);
}
.m5 {
  bottom: 22%;
  right: 5%;
  font-size: 14px;
  animation-duration: 23s;
  animation-delay: -7s;
}
.m6 {
  top: 38%;
  left: 2%;
  font-size: 22px;
  animation-duration: 32s;
  animation-delay: -16s;
  color: rgba(46, 125, 107, 0.13);
}
.m7 {
  top: 72%;
  right: 4%;
  font-size: 19px;
  animation-duration: 29s;
  animation-delay: -21s;
  color: rgba(46, 125, 107, 0.11);
}
.m8 {
  top: 28%;
  right: 12%;
  font-size: 17px;
  animation-duration: 24s;
  animation-delay: -3s;
  color: rgba(93, 212, 176, 0.12);
}
@keyframes floatMed {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: 0.5;
  }
  20% {
    transform: translateY(-16px) rotate(6deg);
    opacity: 0.9;
  }
  45% {
    transform: translateY(-7px) rotate(-3deg);
    opacity: 0.65;
  }
  70% {
    transform: translateY(-22px) rotate(5deg);
    opacity: 0.85;
  }
  100% {
    transform: translateY(0) rotate(0deg);
    opacity: 0.5;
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
  fill: #6ee7c0;
  filter: drop-shadow(0 0 5px rgba(110, 231, 192, 0.9)) drop-shadow(0 0 12px rgba(46, 125, 107, 0.6));
  animation: dotPulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
@keyframes dotPulse {
  0% {
    opacity: 0;
  }
  5% {
    opacity: 1;
  }
  70% {
    opacity: 1;
  }
  85% {
    opacity: 0.5;
  }
  100% {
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
      rgba(2, 12, 16, 0.58) 100%);
  pointer-events: none;
}
.login-card {
  position: relative;
  z-index: 10;
  width: 100%;
  max-width: 420px;
  margin: 24px;
  padding: 40px 40px 32px;
  background: rgba(8, 18, 28, 0.92);
  backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 24px;
  box-shadow:
    0 40px 80px rgba(0, 0, 0, 0.6),
    0 0 0 1px rgba(255, 255, 255, 0.05),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
  animation: cardIn 0.65s cubic-bezier(0.2, 0.9, 0.4, 1.1) both;
}
@keyframes cardIn {
  from {
    opacity: 0;
    transform: translateY(28px) scale(0.97);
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
  margin-bottom: 32px;
}
.card-logo {
  width: 52px;
  height: 52px;
  flex-shrink: 0;
  border-radius: 14px;
  background:
    linear-gradient(
      135deg,
      rgba(46, 125, 107, 0.22),
      rgba(20, 54, 45, 0.4));
  border: 1px solid rgba(46, 125, 107, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  color: #6ee7c0;
  box-shadow: 0 0 0 1px rgba(46, 125, 107, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.06);
  animation: logoGlow 4s ease-in-out infinite alternate;
}
@keyframes logoGlow {
  from {
    box-shadow: 0 0 0 1px rgba(46, 125, 107, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.06);
  }
  to {
    box-shadow:
      0 0 0 1px rgba(46, 125, 107, 0.45),
      0 0 18px rgba(46, 125, 107, 0.22),
      inset 0 1px 0 rgba(255, 255, 255, 0.08);
  }
}
.card-top h2 {
  font-size: 20px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.92);
  margin: 0 0 3px;
}
.card-top p {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.3);
  margin: 0;
}
.form-group {
  margin-bottom: 18px;
}
.form-group label {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 11px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.45);
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.form-group label i {
  font-size: 10px;
  color: rgba(46, 125, 107, 0.7);
}
.input-wrap {
  position: relative;
}
.form-control {
  width: 100%;
  height: 50px;
  padding: 0 46px 0 16px;
  font-size: 13.5px;
  border: 1.5px solid rgba(255, 255, 255, 0.07);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
  color: rgba(255, 255, 255, 0.88);
  outline: none;
  transition:
    border-color 0.2s,
    background 0.2s,
    box-shadow 0.2s;
}
.form-control:hover {
  border-color: rgba(46, 125, 107, 0.3);
  background: rgba(255, 255, 255, 0.05);
}
.form-control:focus {
  border-color: rgba(46, 125, 107, 0.7);
  background: rgba(46, 125, 107, 0.06);
  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.12), 0 0 12px rgba(46, 125, 107, 0.08);
}
.form-control::placeholder {
  color: rgba(255, 255, 255, 0.18);
}
.form-control:-webkit-autofill {
  -webkit-box-shadow: 0 0 0 100px #08121c inset;
  -webkit-text-fill-color: rgba(255, 255, 255, 0.88);
}
.input-icon {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: rgba(255, 255, 255, 0.18);
  font-size: 18px;
  pointer-events: none;
}
.toggle-pwd {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: rgba(255, 255, 255, 0.25);
  font-size: 18px;
  cursor: pointer;
  z-index: 5;
  transition: color 0.2s;
}
.toggle-pwd:hover {
  color: rgba(110, 210, 180, 0.8);
}
.field-error {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  color: #f87171;
  margin-top: 7px;
  background: rgba(248, 113, 113, 0.08);
  border: 1px solid rgba(248, 113, 113, 0.2);
  padding: 5px 10px;
  border-radius: 8px;
}
.field-error i {
  font-size: 11px;
  flex-shrink: 0;
}
.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 4px 0 22px;
}
.remember-label {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.4);
  cursor: pointer;
}
.remember-label input {
  width: 14px;
  height: 14px;
  accent-color: #2E7D6B;
  cursor: pointer;
}
.forgot-link {
  font-size: 12px;
  color: rgba(93, 212, 176, 0.8);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}
.forgot-link:hover {
  color: #6ee7c0;
}
.btn-signin {
  width: 100%;
  height: 52px;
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
  gap: 9px;
  transition:
    background-position 0.4s ease,
    transform 0.2s,
    box-shadow 0.25s;
  box-shadow: 0 4px 20px rgba(20, 54, 45, 0.55), 0 0 0 1px rgba(46, 125, 107, 0.3);
  letter-spacing: 0.2px;
}
.btn-signin:hover:not(:disabled) {
  background-position: 0 0;
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(20, 54, 45, 0.7), 0 0 0 1px rgba(46, 125, 107, 0.5);
}
.btn-signin:active:not(:disabled) {
  transform: translateY(0);
}
.btn-signin:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.btn-spinner {
  width: 17px;
  height: 17px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.65s linear infinite;
  display: inline-block;
  flex-shrink: 0;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
.alert-error {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-top: 16px;
  background: rgba(220, 38, 38, 0.08);
  border: 1px solid rgba(220, 38, 38, 0.22);
  border-radius: 10px;
  padding: 11px 14px;
  font-size: 12.5px;
  color: #f87171;
  animation: shakeIn 0.35s ease;
}
.alert-error i {
  font-size: 15px;
  flex-shrink: 0;
}
.alert-unverified {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  margin-top: 16px;
  background: rgba(245, 158, 11, 0.08);
  border: 1px solid rgba(245, 158, 11, 0.25);
  border-radius: 10px;
  padding: 11px 14px;
  font-size: 12.5px;
  color: #fcd34d;
  animation: shakeIn 0.35s ease;
}
.alert-unverified i {
  font-size: 16px;
  flex-shrink: 0;
  margin-top: 1px;
}
.alert-unverified strong {
  color: #fde68a;
  display: block;
  margin-bottom: 2px;
}
.alert-unverified a {
  color: #6ee7c0;
  text-decoration: underline;
  white-space: nowrap;
}
.alert-unverified a:hover {
  color: #a7f3d0;
}
@keyframes shakeIn {
  0%, 100% {
    transform: translateX(0);
  }
  20% {
    transform: translateX(-6px);
  }
  40% {
    transform: translateX(6px);
  }
  60% {
    transform: translateX(-4px);
  }
  80% {
    transform: translateX(4px);
  }
}
.form-register {
  text-align: center;
  margin-top: 20px;
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.3);
}
.form-register a {
  color: rgba(93, 212, 176, 0.8);
  text-decoration: none;
  font-weight: 600;
  transition: color 0.2s;
}
.form-register a:hover {
  color: #6ee7c0;
}
.card-footer-note {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 18px;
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
  .login-card {
    padding: 32px 24px 26px;
    margin: 16px;
    border-radius: 20px;
  }
  .bg-ecg {
    bottom: 20px;
  }
}
@media (max-height: 640px) and (orientation: landscape) {
  .login-card {
    padding: 24px 28px 20px;
  }
  .card-top {
    margin-bottom: 18px;
  }
  .form-group {
    margin-bottom: 12px;
  }
  .form-options {
    margin-bottom: 14px;
  }
}
/*# sourceMappingURL=login.component.css.map */
`] }]
  }], () => [{ type: AuthService }, { type: ProfileService }, { type: TokenService }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginComponent, { className: "LoginComponent", filePath: "app/core/auth/login/login.component.ts", lineNumber: 16 });
})();

// src/app/core/auth/auth.routes.ts
var AUTH_ROUTES = [
  { path: "", redirectTo: "login", pathMatch: "full" },
  { path: "login", component: LoginComponent },
  { path: "register", component: RegisterComponent },
  {
    path: "forgot-password",
    loadComponent: () => import("./chunk-OYWKJERJ.js").then((m) => m.ForgotPasswordComponent)
  },
  {
    path: "reset-password",
    loadComponent: () => import("./chunk-TKY6FULH.js").then((m) => m.ResetPasswordComponent)
  },
  {
    path: "verify-email",
    loadComponent: () => import("./chunk-TNK6X47W.js").then((m) => m.VerifyEmailComponent)
  },
  {
    path: "verify-code",
    loadComponent: () => import("./chunk-4EI6T6UV.js").then((m) => m.VerifyCodeComponent)
  }
];
export {
  AUTH_ROUTES
};
//# sourceMappingURL=chunk-RKEP2FW4.js.map
