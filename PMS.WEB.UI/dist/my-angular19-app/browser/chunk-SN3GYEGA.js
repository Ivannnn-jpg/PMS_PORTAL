import {
  AuthService
} from "./chunk-RE6FPQOA.js";
import "./chunk-RLOKVC3F.js";
import {
  ActivatedRoute,
  Router,
  RouterLink,
  RouterModule
} from "./chunk-P42OOR57.js";
import {
  DefaultValueAccessor,
  FormsModule,
  MinLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  RequiredValidator,
  ɵNgNoValidate
} from "./chunk-XKROC2Y7.js";
import "./chunk-ISJUEPJY.js";
import "./chunk-OZNHZY64.js";
import {
  CommonModule,
  Component,
  NgIf,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵreference,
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

// src/app/pages/admin/auth/reset-password/reset-password.ts
function ResetPasswordComponent_div_16_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Password is required");
    \u0275\u0275elementEnd();
  }
}
function ResetPasswordComponent_div_16_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Minimum 6 characters");
    \u0275\u0275elementEnd();
  }
}
function ResetPasswordComponent_div_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275template(1, ResetPasswordComponent_div_16_span_1_Template, 2, 0, "span", 20)(2, ResetPasswordComponent_div_16_span_2_Template, 2, 0, "span", 20);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const passField_r2 = \u0275\u0275reference(15);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", passField_r2.errors == null ? null : passField_r2.errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", passField_r2.errors == null ? null : passField_r2.errors["minlength"]);
  }
}
function ResetPasswordComponent_div_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275text(1, " Passwords do not match ");
    \u0275\u0275elementEnd();
  }
}
function ResetPasswordComponent_div_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.successMessage, " ");
  }
}
function ResetPasswordComponent_div_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.errorMessage, " ");
  }
}
var ResetPasswordComponent = class _ResetPasswordComponent {
  authService;
  route;
  router;
  token = "";
  password = "";
  confirmPassword = "";
  isLoading = false;
  errorMessage = "";
  successMessage = "";
  constructor(authService, route, router) {
    this.authService = authService;
    this.route = route;
    this.router = router;
  }
  ngOnInit() {
    this.token = this.route.snapshot.queryParamMap.get("token") || "";
    if (!this.token) {
      this.errorMessage = "Invalid or missing reset token. Please request a new password reset.";
    }
  }
  onSubmit() {
    if (!this.token) {
      this.errorMessage = "No reset token provided.";
      return;
    }
    if (this.password !== this.confirmPassword) {
      this.errorMessage = "Passwords do not match.";
      return;
    }
    if (this.password.length < 6) {
      this.errorMessage = "Password must be at least 6 characters.";
      return;
    }
    this.isLoading = true;
    this.errorMessage = "";
  }
  static \u0275fac = function ResetPasswordComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ResetPasswordComponent)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ResetPasswordComponent, selectors: [["app-reset-password"]], decls: 30, vars: 8, consts: [["resetForm", "ngForm"], ["passField", "ngModel"], ["confirmField", "ngModel"], [1, "auth-container"], [1, "auth-card"], [1, "auth-header"], [1, "logo"], [3, "ngSubmit"], [1, "form-group"], ["for", "password"], ["id", "password", "type", "password", "name", "password", "required", "", "minlength", "6", 1, "form-control", 3, "ngModelChange", "ngModel"], ["class", "error-message", 4, "ngIf"], ["for", "confirmPassword"], ["id", "confirmPassword", "type", "password", "name", "confirmPassword", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "submit", 1, "btn-primary", 3, "disabled"], ["class", "alert alert-success", 4, "ngIf"], ["class", "alert alert-danger", 4, "ngIf"], [1, "back-link"], ["routerLink", "/login"], [1, "error-message"], [4, "ngIf"], [1, "alert", "alert-success"], [1, "alert", "alert-danger"]], template: function ResetPasswordComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 3)(1, "div", 4)(2, "div", 5)(3, "div", 6);
      \u0275\u0275text(4, "PMS");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "h1");
      \u0275\u0275text(6, "Create new password");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p");
      \u0275\u0275text(8, "Your new password must be different from previous ones");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "form", 7, 0);
      \u0275\u0275listener("ngSubmit", function ResetPasswordComponent_Template_form_ngSubmit_9_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onSubmit());
      });
      \u0275\u0275elementStart(11, "div", 8)(12, "label", 9);
      \u0275\u0275text(13, "New password");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "input", 10, 1);
      \u0275\u0275twoWayListener("ngModelChange", function ResetPasswordComponent_Template_input_ngModelChange_14_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.password, $event) || (ctx.password = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275template(16, ResetPasswordComponent_div_16_Template, 3, 2, "div", 11);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "div", 8)(18, "label", 12);
      \u0275\u0275text(19, "Confirm new password");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "input", 13, 2);
      \u0275\u0275twoWayListener("ngModelChange", function ResetPasswordComponent_Template_input_ngModelChange_20_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.confirmPassword, $event) || (ctx.confirmPassword = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275template(22, ResetPasswordComponent_div_22_Template, 2, 0, "div", 11);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "button", 14);
      \u0275\u0275text(24);
      \u0275\u0275elementEnd();
      \u0275\u0275template(25, ResetPasswordComponent_div_25_Template, 2, 1, "div", 15)(26, ResetPasswordComponent_div_26_Template, 2, 1, "div", 16);
      \u0275\u0275elementStart(27, "div", 17)(28, "a", 18);
      \u0275\u0275text(29, "\u2190 Back to login");
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      const resetForm_r4 = \u0275\u0275reference(10);
      const passField_r2 = \u0275\u0275reference(15);
      const confirmField_r5 = \u0275\u0275reference(21);
      \u0275\u0275advance(14);
      \u0275\u0275twoWayProperty("ngModel", ctx.password);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", passField_r2.invalid && passField_r2.touched);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.confirmPassword);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", confirmField_r5.touched && ctx.password !== ctx.confirmPassword);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", resetForm_r4.invalid || ctx.password !== ctx.confirmPassword || ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.isLoading ? "Resetting..." : "Reset password", " ");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.successMessage);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.errorMessage);
    }
  }, dependencies: [CommonModule, NgIf, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MinLengthValidator, NgModel, NgForm, RouterModule, RouterLink], styles: ["\n\n.auth-container[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: #F3F4F6;\n  padding: 1.5rem;\n}\n.auth-card[_ngcontent-%COMP%] {\n  background: #FFFFFF;\n  border-radius: 1.5rem;\n  box-shadow: 0 20px 35px -10px rgba(0, 0, 0, 0.1);\n  width: 100%;\n  max-width: 440px;\n  padding: 2.5rem;\n}\n.auth-header[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 2rem;\n}\n.logo[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  background: #14362D;\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 1rem;\n  color: white;\n  font-weight: 700;\n  font-size: 1.5rem;\n}\n.auth-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 1.75rem;\n  font-weight: 600;\n  color: #111827;\n}\n.auth-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #6B7280;\n  font-size: 0.9rem;\n  margin-top: 0.5rem;\n}\n.form-group[_ngcontent-%COMP%] {\n  margin-bottom: 1.5rem;\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.875rem;\n  font-weight: 500;\n  color: #374151;\n  margin-bottom: 0.5rem;\n}\n.form-control[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 0.75rem 1rem;\n  font-size: 1rem;\n  border: 1.5px solid #E5E7EB;\n  border-radius: 0.75rem;\n  transition: all 0.2s;\n}\n.form-control[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #14362D;\n  box-shadow: 0 0 0 3px rgba(20, 54, 45, 0.1);\n}\n.error-message[_ngcontent-%COMP%] {\n  color: #DC2626;\n  font-size: 0.75rem;\n  margin-top: 0.375rem;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 0.85rem;\n  background: #14362D;\n  color: white;\n  border: none;\n  border-radius: 0.75rem;\n  font-size: 1rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.btn-primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #0E2A23;\n  transform: translateY(-1px);\n}\n.btn-primary[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.alert[_ngcontent-%COMP%] {\n  padding: 0.85rem;\n  border-radius: 0.75rem;\n  margin-top: 1.25rem;\n  font-size: 0.875rem;\n}\n.alert-success[_ngcontent-%COMP%] {\n  background: #ECFDF5;\n  border-left: 4px solid #10B981;\n  color: #065F46;\n}\n.alert-danger[_ngcontent-%COMP%] {\n  background: #FEF2F2;\n  border-left: 4px solid #DC2626;\n  color: #991B1B;\n}\n.back-link[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-top: 1.5rem;\n}\n.back-link[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #6B7280;\n  text-decoration: none;\n  font-size: 0.875rem;\n}\n.back-link[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  color: #14362D;\n}\n@media (max-width: 520px) {\n  .auth-card[_ngcontent-%COMP%] {\n    padding: 1.75rem;\n  }\n}\n/*# sourceMappingURL=reset-password.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ResetPasswordComponent, [{
    type: Component,
    args: [{ selector: "app-reset-password", standalone: true, imports: [CommonModule, FormsModule, RouterModule], template: `<div class="auth-container">
  <div class="auth-card">
    <div class="auth-header">
      <div class="logo">PMS</div>
      <h1>Create new password</h1>
      <p>Your new password must be different from previous ones</p>
    </div>

    <form (ngSubmit)="onSubmit()" #resetForm="ngForm">
      <div class="form-group">
        <label for="password">New password</label>
        <input 
          id="password" 
          type="password" 
          class="form-control" 
          [(ngModel)]="password" 
          name="password" 
          #passField="ngModel"
          required 
          minlength="6">
        <div class="error-message" *ngIf="passField.invalid && passField.touched">
          <span *ngIf="passField.errors?.['required']">Password is required</span>
          <span *ngIf="passField.errors?.['minlength']">Minimum 6 characters</span>
        </div>
      </div>

      <div class="form-group">
        <label for="confirmPassword">Confirm new password</label>
        <input 
          id="confirmPassword" 
          type="password" 
          class="form-control" 
          [(ngModel)]="confirmPassword" 
          name="confirmPassword" 
          #confirmField="ngModel"
          required>
        <div class="error-message" *ngIf="confirmField.touched && password !== confirmPassword">
          Passwords do not match
        </div>
      </div>

      <button type="submit" class="btn-primary" 
        [disabled]="resetForm.invalid || password !== confirmPassword || isLoading">
        {{ isLoading ? 'Resetting...' : 'Reset password' }}
      </button>

      <div *ngIf="successMessage" class="alert alert-success">
        {{ successMessage }}
      </div>

      <div *ngIf="errorMessage" class="alert alert-danger">
        {{ errorMessage }}
      </div>

      <div class="back-link">
        <a routerLink="/login">\u2190 Back to login</a>
      </div>
    </form>
  </div>
</div>`, styles: ["/* src/app/pages/admin/auth/reset-password/reset-password.css */\n.auth-container {\n  min-height: 100vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: #F3F4F6;\n  padding: 1.5rem;\n}\n.auth-card {\n  background: #FFFFFF;\n  border-radius: 1.5rem;\n  box-shadow: 0 20px 35px -10px rgba(0, 0, 0, 0.1);\n  width: 100%;\n  max-width: 440px;\n  padding: 2.5rem;\n}\n.auth-header {\n  text-align: center;\n  margin-bottom: 2rem;\n}\n.logo {\n  width: 48px;\n  height: 48px;\n  background: #14362D;\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 1rem;\n  color: white;\n  font-weight: 700;\n  font-size: 1.5rem;\n}\n.auth-header h1 {\n  font-size: 1.75rem;\n  font-weight: 600;\n  color: #111827;\n}\n.auth-header p {\n  color: #6B7280;\n  font-size: 0.9rem;\n  margin-top: 0.5rem;\n}\n.form-group {\n  margin-bottom: 1.5rem;\n}\n.form-group label {\n  display: block;\n  font-size: 0.875rem;\n  font-weight: 500;\n  color: #374151;\n  margin-bottom: 0.5rem;\n}\n.form-control {\n  width: 100%;\n  padding: 0.75rem 1rem;\n  font-size: 1rem;\n  border: 1.5px solid #E5E7EB;\n  border-radius: 0.75rem;\n  transition: all 0.2s;\n}\n.form-control:focus {\n  outline: none;\n  border-color: #14362D;\n  box-shadow: 0 0 0 3px rgba(20, 54, 45, 0.1);\n}\n.error-message {\n  color: #DC2626;\n  font-size: 0.75rem;\n  margin-top: 0.375rem;\n}\n.btn-primary {\n  width: 100%;\n  padding: 0.85rem;\n  background: #14362D;\n  color: white;\n  border: none;\n  border-radius: 0.75rem;\n  font-size: 1rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.btn-primary:hover:not(:disabled) {\n  background: #0E2A23;\n  transform: translateY(-1px);\n}\n.btn-primary:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.alert {\n  padding: 0.85rem;\n  border-radius: 0.75rem;\n  margin-top: 1.25rem;\n  font-size: 0.875rem;\n}\n.alert-success {\n  background: #ECFDF5;\n  border-left: 4px solid #10B981;\n  color: #065F46;\n}\n.alert-danger {\n  background: #FEF2F2;\n  border-left: 4px solid #DC2626;\n  color: #991B1B;\n}\n.back-link {\n  text-align: center;\n  margin-top: 1.5rem;\n}\n.back-link a {\n  color: #6B7280;\n  text-decoration: none;\n  font-size: 0.875rem;\n}\n.back-link a:hover {\n  color: #14362D;\n}\n@media (max-width: 520px) {\n  .auth-card {\n    padding: 1.75rem;\n  }\n}\n/*# sourceMappingURL=reset-password.css.map */\n"] }]
  }], () => [{ type: AuthService }, { type: ActivatedRoute }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ResetPasswordComponent, { className: "ResetPasswordComponent", filePath: "app/pages/admin/auth/reset-password/reset-password.ts", lineNumber: 14 });
})();
export {
  ResetPasswordComponent
};
//# sourceMappingURL=chunk-SN3GYEGA.js.map
