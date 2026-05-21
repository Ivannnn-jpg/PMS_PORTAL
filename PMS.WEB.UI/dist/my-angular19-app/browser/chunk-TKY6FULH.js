import {
  ActivatedRoute,
  Router,
  RouterLink,
  RouterModule
} from "./chunk-P42OOR57.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  RequiredValidator,
  ɵNgNoValidate
} from "./chunk-XKROC2Y7.js";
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
  ɵɵclassProp,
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
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-NHDL425O.js";
import "./chunk-YP43Q66R.js";

// src/app/core/auth/reset-password/reset-password.component.ts
function ResetPasswordComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "div", 16);
    \u0275\u0275element(2, "i", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "Password Updated!");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Your password has been reset successfully. You can now sign in with your new password.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "a", 18);
    \u0275\u0275element(8, "i", 19);
    \u0275\u0275text(9, " Go to Login ");
    \u0275\u0275elementEnd()();
  }
}
function ResetPasswordComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275element(1, "i", 21);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Missing reset token. Please use the link from your email or request a new one.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "a", 22);
    \u0275\u0275text(5, " Request New Link ");
    \u0275\u0275elementEnd()();
  }
}
function ResetPasswordComponent_form_16_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34);
    \u0275\u0275element(1, "i", 21);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.errorMessage, " ");
  }
}
function ResetPasswordComponent_form_16_span_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 35);
  }
}
function ResetPasswordComponent_form_16_i_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 36);
  }
}
function ResetPasswordComponent_form_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 23);
    \u0275\u0275listener("ngSubmit", function ResetPasswordComponent_form_16_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSubmit());
    });
    \u0275\u0275elementStart(1, "div", 24)(2, "label");
    \u0275\u0275element(3, "i", 25);
    \u0275\u0275text(4, " New Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 26)(6, "input", 27);
    \u0275\u0275twoWayListener("ngModelChange", function ResetPasswordComponent_form_16_Template_input_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.newPassword, $event) || (ctx_r1.newPassword = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "i", 28);
    \u0275\u0275listener("click", function ResetPasswordComponent_form_16_Template_i_click_7_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.togglePassword());
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 24)(9, "label");
    \u0275\u0275element(10, "i", 25);
    \u0275\u0275text(11, " Confirm Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 26)(13, "input", 29);
    \u0275\u0275twoWayListener("ngModelChange", function ResetPasswordComponent_form_16_Template_input_ngModelChange_13_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.confirmPassword, $event) || (ctx_r1.confirmPassword = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(14, ResetPasswordComponent_form_16_div_14_Template, 3, 1, "div", 30);
    \u0275\u0275elementStart(15, "button", 31);
    \u0275\u0275template(16, ResetPasswordComponent_form_16_span_16_Template, 1, 0, "span", 32)(17, ResetPasswordComponent_form_16_i_17_Template, 1, 0, "i", 33);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275property("type", ctx_r1.showPassword ? "text" : "password");
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.newPassword);
    \u0275\u0275advance();
    \u0275\u0275classProp("bi-eye", !ctx_r1.showPassword)("bi-eye-slash", ctx_r1.showPassword);
    \u0275\u0275advance(6);
    \u0275\u0275property("type", ctx_r1.showPassword ? "text" : "password");
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.confirmPassword);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.errorMessage);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r1.newPassword || !ctx_r1.confirmPassword || ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.isLoading ? "Resetting\u2026" : "Reset Password", " ");
  }
}
function ResetPasswordComponent_div_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37)(1, "a", 38);
    \u0275\u0275text(2, "Back to Login");
    \u0275\u0275elementEnd()();
  }
}
var ResetPasswordComponent = class _ResetPasswordComponent {
  http;
  route;
  router;
  token = "";
  newPassword = "";
  confirmPassword = "";
  showPassword = false;
  isLoading = false;
  done = false;
  errorMessage = "";
  currentYear = (/* @__PURE__ */ new Date()).getFullYear();
  constructor(http, route, router) {
    this.http = http;
    this.route = route;
    this.router = router;
  }
  ngOnInit() {
    this.token = this.route.snapshot.queryParamMap.get("token") || "";
  }
  togglePassword() {
    this.showPassword = !this.showPassword;
  }
  onSubmit() {
    if (this.newPassword !== this.confirmPassword) {
      this.errorMessage = "Passwords do not match.";
      return;
    }
    if (this.newPassword.length < 8) {
      this.errorMessage = "Password must be at least 8 characters.";
      return;
    }
    if (!this.token) {
      this.errorMessage = "Invalid reset link. Please request a new one.";
      return;
    }
    this.isLoading = true;
    this.errorMessage = "";
    this.http.post(`${environment.apiUrl}/auth/reset-password`, {
      token: this.token,
      newPassword: this.newPassword
    }).subscribe({
      next: () => {
        this.done = true;
        this.isLoading = false;
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || "Failed to reset password. The link may have expired.";
      }
    });
  }
  static \u0275fac = function ResetPasswordComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ResetPasswordComponent)(\u0275\u0275directiveInject(HttpClient), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ResetPasswordComponent, selectors: [["app-reset-password"]], decls: 21, vars: 5, consts: [[1, "auth-page"], [1, "auth-bg"], [1, "bg-orb", "orb-1"], [1, "bg-orb", "orb-2"], [1, "bg-orb", "orb-3"], [1, "auth-card"], [1, "card-top"], [1, "card-logo"], [1, "bi", "bi-key-fill"], ["class", "success-state", 4, "ngIf"], ["class", "no-token", 4, "ngIf"], [3, "ngSubmit", 4, "ngIf"], ["class", "form-register", 4, "ngIf"], [1, "card-footer-note"], [1, "bi", "bi-shield-lock-fill"], [1, "success-state"], [1, "success-icon"], [1, "bi", "bi-check-circle-fill"], ["routerLink", "/auth/login", 1, "btn-signin", 2, "display", "inline-flex", "align-items", "center", "gap", "8px", "text-decoration", "none"], [1, "bi", "bi-box-arrow-in-right"], [1, "no-token"], [1, "bi", "bi-exclamation-triangle-fill"], ["routerLink", "/auth/forgot-password", 1, "btn-signin", 2, "display", "inline-flex", "align-items", "center", "gap", "8px", "text-decoration", "none"], [3, "ngSubmit"], [1, "form-group"], [1, "bi", "bi-lock-fill"], [1, "input-wrap"], ["name", "newPassword", "required", "", "placeholder", "Min. 8 characters", 1, "form-control", 3, "ngModelChange", "type", "ngModel"], [1, "bi", "toggle-pwd", 3, "click"], ["name", "confirmPassword", "required", "", "placeholder", "Re-enter password", 1, "form-control", 3, "ngModelChange", "type", "ngModel"], ["class", "alert-error", 4, "ngIf"], ["type", "submit", 1, "btn-signin", 3, "disabled"], ["class", "btn-spinner", 4, "ngIf"], ["class", "bi bi-shield-check", 4, "ngIf"], [1, "alert-error"], [1, "btn-spinner"], [1, "bi", "bi-shield-check"], [1, "form-register"], ["routerLink", "/auth/login"]], template: function ResetPasswordComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
      \u0275\u0275element(2, "div", 2)(3, "div", 3)(4, "div", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div", 5)(6, "div", 6)(7, "div", 7);
      \u0275\u0275element(8, "i", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "div")(10, "h2");
      \u0275\u0275text(11, "Reset Password");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "p");
      \u0275\u0275text(13, "Choose a new secure password");
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(14, ResetPasswordComponent_div_14_Template, 10, 0, "div", 9)(15, ResetPasswordComponent_div_15_Template, 6, 0, "div", 10)(16, ResetPasswordComponent_form_16_Template, 19, 13, "form", 11)(17, ResetPasswordComponent_div_17_Template, 3, 0, "div", 12);
      \u0275\u0275elementStart(18, "div", 13);
      \u0275\u0275element(19, "i", 14);
      \u0275\u0275text(20);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(14);
      \u0275\u0275property("ngIf", ctx.done);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.token && !ctx.done);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.token && !ctx.done);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.done);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" \xA9 ", ctx.currentYear, " Pampanga Medical Society ");
    }
  }, dependencies: [CommonModule, NgIf, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, NgModel, NgForm, RouterModule, RouterLink], styles: ["\n\n.success-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 8px 0 16px;\n}\n.success-state[_ngcontent-%COMP%]   .success-icon[_ngcontent-%COMP%] {\n  font-size: 52px;\n  color: #10B981;\n  margin-bottom: 12px;\n}\n.success-state[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 800;\n  color: #0F2018;\n  margin: 0 0 8px;\n}\n.success-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #4B5C55;\n  margin: 0 0 20px;\n  line-height: 1.5;\n}\n.no-token[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 24px 0;\n}\n.no-token[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 40px;\n  color: #F59E0B;\n  display: block;\n  margin-bottom: 12px;\n}\n.no-token[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #4B5C55;\n  margin: 0 0 20px;\n  line-height: 1.5;\n}\n/*# sourceMappingURL=reset-password.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ResetPasswordComponent, [{
    type: Component,
    args: [{ selector: "app-reset-password", standalone: true, imports: [CommonModule, FormsModule, RouterModule], template: `<div class="auth-page">
  <div class="auth-bg">
    <div class="bg-orb orb-1"></div>
    <div class="bg-orb orb-2"></div>
    <div class="bg-orb orb-3"></div>
  </div>

  <div class="auth-card">
    <div class="card-top">
      <div class="card-logo"><i class="bi bi-key-fill"></i></div>
      <div>
        <h2>Reset Password</h2>
        <p>Choose a new secure password</p>
      </div>
    </div>

    <!-- Success -->
    <div class="success-state" *ngIf="done">
      <div class="success-icon"><i class="bi bi-check-circle-fill"></i></div>
      <h3>Password Updated!</h3>
      <p>Your password has been reset successfully. You can now sign in with your new password.</p>
      <a routerLink="/auth/login" class="btn-signin" style="display:inline-flex;align-items:center;gap:8px;text-decoration:none;">
        <i class="bi bi-box-arrow-in-right"></i> Go to Login
      </a>
    </div>

    <!-- No token warning -->
    <div class="no-token" *ngIf="!token && !done">
      <i class="bi bi-exclamation-triangle-fill"></i>
      <p>Missing reset token. Please use the link from your email or request a new one.</p>
      <a routerLink="/auth/forgot-password" class="btn-signin" style="display:inline-flex;align-items:center;gap:8px;text-decoration:none;">
        Request New Link
      </a>
    </div>

    <!-- Form -->
    <form (ngSubmit)="onSubmit()" *ngIf="token && !done">
      <div class="form-group">
        <label><i class="bi bi-lock-fill"></i> New Password</label>
        <div class="input-wrap">
          <input
            [type]="showPassword ? 'text' : 'password'"
            class="form-control"
            [(ngModel)]="newPassword"
            name="newPassword"
            required
            placeholder="Min. 8 characters"
          />
          <i class="bi toggle-pwd" [class.bi-eye]="!showPassword" [class.bi-eye-slash]="showPassword"
             (click)="togglePassword()"></i>
        </div>
      </div>

      <div class="form-group">
        <label><i class="bi bi-lock-fill"></i> Confirm Password</label>
        <div class="input-wrap">
          <input
            [type]="showPassword ? 'text' : 'password'"
            class="form-control"
            [(ngModel)]="confirmPassword"
            name="confirmPassword"
            required
            placeholder="Re-enter password"
          />
        </div>
      </div>

      <div class="alert-error" *ngIf="errorMessage">
        <i class="bi bi-exclamation-triangle-fill"></i> {{ errorMessage }}
      </div>

      <button type="submit" class="btn-signin" [disabled]="!newPassword || !confirmPassword || isLoading">
        <span class="btn-spinner" *ngIf="isLoading"></span>
        <i class="bi bi-shield-check" *ngIf="!isLoading"></i>
        {{ isLoading ? 'Resetting\u2026' : 'Reset Password' }}
      </button>
    </form>

    <div class="form-register" *ngIf="!done">
      <a routerLink="/auth/login">Back to Login</a>
    </div>

    <div class="card-footer-note">
      <i class="bi bi-shield-lock-fill"></i>
      &copy; {{ currentYear }} Pampanga Medical Society
    </div>
  </div>
</div>
`, styles: ["/* src/app/core/auth/reset-password/reset-password.component.scss */\n.success-state {\n  text-align: center;\n  padding: 8px 0 16px;\n}\n.success-state .success-icon {\n  font-size: 52px;\n  color: #10B981;\n  margin-bottom: 12px;\n}\n.success-state h3 {\n  font-size: 20px;\n  font-weight: 800;\n  color: #0F2018;\n  margin: 0 0 8px;\n}\n.success-state p {\n  font-size: 14px;\n  color: #4B5C55;\n  margin: 0 0 20px;\n  line-height: 1.5;\n}\n.no-token {\n  text-align: center;\n  padding: 24px 0;\n}\n.no-token i {\n  font-size: 40px;\n  color: #F59E0B;\n  display: block;\n  margin-bottom: 12px;\n}\n.no-token p {\n  font-size: 14px;\n  color: #4B5C55;\n  margin: 0 0 20px;\n  line-height: 1.5;\n}\n/*# sourceMappingURL=reset-password.component.css.map */\n"] }]
  }], () => [{ type: HttpClient }, { type: ActivatedRoute }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ResetPasswordComponent, { className: "ResetPasswordComponent", filePath: "app/core/auth/reset-password/reset-password.component.ts", lineNumber: 15 });
})();
export {
  ResetPasswordComponent
};
//# sourceMappingURL=chunk-TKY6FULH.js.map
