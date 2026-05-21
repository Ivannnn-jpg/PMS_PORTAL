import {
  CommonModule,
  Component,
  EventEmitter,
  Input,
  Output,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-NHDL425O.js";

// src/app/shared/components/confirm-dialog/confirm-dialog.component.ts
function ConfirmDialogComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275listener("click", function ConfirmDialogComponent_Conditional_0_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onCancel());
    });
    \u0275\u0275elementStart(1, "div", 2);
    \u0275\u0275listener("click", function ConfirmDialogComponent_Conditional_0_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 3);
    \u0275\u0275element(3, "i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h3", 4);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 5);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 6)(9, "button", 7);
    \u0275\u0275listener("click", function ConfirmDialogComponent_Conditional_0_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onCancel());
    });
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "button", 8);
    \u0275\u0275listener("click", function ConfirmDialogComponent_Conditional_0_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onConfirm());
    });
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275classMap(ctx_r1.iconClass);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.message);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.cancelLabel);
    \u0275\u0275advance();
    \u0275\u0275classMap("btn-" + ctx_r1.variant);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.confirmLabel);
  }
}
var ConfirmDialogComponent = class _ConfirmDialogComponent {
  visible = false;
  title = "Are you sure?";
  message = "This action cannot be undone.";
  confirmLabel = "Confirm";
  cancelLabel = "Cancel";
  variant = "danger";
  icon = "bi bi-exclamation-triangle-fill";
  confirmed = new EventEmitter();
  cancelled = new EventEmitter();
  get iconClass() {
    return this.icon;
  }
  onConfirm() {
    this.confirmed.emit();
    this.visible = false;
  }
  onCancel() {
    this.cancelled.emit();
    this.visible = false;
  }
  static \u0275fac = function ConfirmDialogComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ConfirmDialogComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ConfirmDialogComponent, selectors: [["app-confirm-dialog"]], inputs: { visible: "visible", title: "title", message: "message", confirmLabel: "confirmLabel", cancelLabel: "cancelLabel", variant: "variant", icon: "icon" }, outputs: { confirmed: "confirmed", cancelled: "cancelled" }, decls: 1, vars: 1, consts: [[1, "confirm-backdrop"], [1, "confirm-backdrop", 3, "click"], [1, "confirm-dialog", 3, "click"], [1, "confirm-icon"], [1, "confirm-title"], [1, "confirm-message"], [1, "confirm-actions"], [1, "btn-cancel", 3, "click"], [1, "btn-confirm", 3, "click"]], template: function ConfirmDialogComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, ConfirmDialogComponent_Conditional_0_Template, 13, 8, "div", 0);
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.visible ? 0 : -1);
    }
  }, dependencies: [CommonModule], styles: ["\n\n.confirm-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.5);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 9999;\n  animation: _ngcontent-%COMP%_fadeIn 0.15s ease;\n}\n.confirm-dialog[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 12px;\n  padding: 2rem;\n  width: 90%;\n  max-width: 400px;\n  text-align: center;\n  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);\n  animation: _ngcontent-%COMP%_slideUp 0.2s ease;\n}\n.confirm-icon[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  margin-bottom: 0.75rem;\n}\n.confirm-title[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  font-weight: 700;\n  margin: 0 0 0.5rem;\n  color: #1a1a2e;\n}\n.confirm-message[_ngcontent-%COMP%] {\n  color: #6b7280;\n  margin: 0 0 1.5rem;\n  line-height: 1.5;\n}\n.confirm-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.75rem;\n  justify-content: center;\n}\n.btn-cancel[_ngcontent-%COMP%], \n.btn-confirm[_ngcontent-%COMP%] {\n  padding: 0.625rem 1.5rem;\n  border-radius: 8px;\n  border: none;\n  font-size: 0.9rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.15s;\n  min-width: 100px;\n}\n.btn-cancel[_ngcontent-%COMP%] {\n  background: #f3f4f6;\n  color: #374151;\n}\n.btn-cancel[_ngcontent-%COMP%]:hover {\n  background: #e5e7eb;\n}\n.btn-danger[_ngcontent-%COMP%] {\n  background: #ef4444;\n  color: #fff;\n}\n.btn-danger[_ngcontent-%COMP%]:hover {\n  background: #dc2626;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background: #4361ee;\n  color: #fff;\n}\n.btn-primary[_ngcontent-%COMP%]:hover {\n  background: #3451d1;\n}\n.btn-warning[_ngcontent-%COMP%] {\n  background: #f59e0b;\n  color: #fff;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    transform: translateY(20px);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n/*# sourceMappingURL=confirm-dialog.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ConfirmDialogComponent, [{
    type: Component,
    args: [{ selector: "app-confirm-dialog", standalone: true, imports: [CommonModule], template: `
    @if (visible) {
      <div class="confirm-backdrop" (click)="onCancel()">
        <div class="confirm-dialog" (click)="$event.stopPropagation()">
          <div class="confirm-icon">
            <i [class]="iconClass"></i>
          </div>
          <h3 class="confirm-title">{{ title }}</h3>
          <p class="confirm-message">{{ message }}</p>
          <div class="confirm-actions">
            <button class="btn-cancel" (click)="onCancel()">{{ cancelLabel }}</button>
            <button class="btn-confirm" [class]="'btn-' + variant" (click)="onConfirm()">{{ confirmLabel }}</button>
          </div>
        </div>
      </div>
    }
  `, styles: ["/* angular:styles/component:scss;745208c88018ef80ea6c00b78bfaaa42e9e0b6429d47fac1ac7b5899e68a1aa6;C:/Users/Ivan Pineda/OneDrive/Documents/PMS/PMS_CAPSTONE/PMS.WEB.UI/src/app/shared/components/confirm-dialog/confirm-dialog.component.ts */\n.confirm-backdrop {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.5);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 9999;\n  animation: fadeIn 0.15s ease;\n}\n.confirm-dialog {\n  background: #fff;\n  border-radius: 12px;\n  padding: 2rem;\n  width: 90%;\n  max-width: 400px;\n  text-align: center;\n  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);\n  animation: slideUp 0.2s ease;\n}\n.confirm-icon {\n  font-size: 2.5rem;\n  margin-bottom: 0.75rem;\n}\n.confirm-title {\n  font-size: 1.25rem;\n  font-weight: 700;\n  margin: 0 0 0.5rem;\n  color: #1a1a2e;\n}\n.confirm-message {\n  color: #6b7280;\n  margin: 0 0 1.5rem;\n  line-height: 1.5;\n}\n.confirm-actions {\n  display: flex;\n  gap: 0.75rem;\n  justify-content: center;\n}\n.btn-cancel,\n.btn-confirm {\n  padding: 0.625rem 1.5rem;\n  border-radius: 8px;\n  border: none;\n  font-size: 0.9rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.15s;\n  min-width: 100px;\n}\n.btn-cancel {\n  background: #f3f4f6;\n  color: #374151;\n}\n.btn-cancel:hover {\n  background: #e5e7eb;\n}\n.btn-danger {\n  background: #ef4444;\n  color: #fff;\n}\n.btn-danger:hover {\n  background: #dc2626;\n}\n.btn-primary {\n  background: #4361ee;\n  color: #fff;\n}\n.btn-primary:hover {\n  background: #3451d1;\n}\n.btn-warning {\n  background: #f59e0b;\n  color: #fff;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes slideUp {\n  from {\n    transform: translateY(20px);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n/*# sourceMappingURL=confirm-dialog.component.css.map */\n"] }]
  }], null, { visible: [{
    type: Input
  }], title: [{
    type: Input
  }], message: [{
    type: Input
  }], confirmLabel: [{
    type: Input
  }], cancelLabel: [{
    type: Input
  }], variant: [{
    type: Input
  }], icon: [{
    type: Input
  }], confirmed: [{
    type: Output
  }], cancelled: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ConfirmDialogComponent, { className: "ConfirmDialogComponent", filePath: "app/shared/components/confirm-dialog/confirm-dialog.component.ts", lineNumber: 57 });
})();

export {
  ConfirmDialogComponent
};
//# sourceMappingURL=chunk-ZJSOGP6C.js.map
