import {
  DuesService
} from "./chunk-X7ZB3IBM.js";
import {
  ProfileService
} from "./chunk-5EU7PDWZ.js";
import "./chunk-RLOKVC3F.js";
import {
  Router,
  RouterModule
} from "./chunk-P42OOR57.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-XKROC2Y7.js";
import {
  ToastService
} from "./chunk-2GDKL3VX.js";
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
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction2,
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

// src/app/pages/pay-dues/pay-dues.component.ts
var _c0 = (a0, a1) => ({ "bi-patch-check-fill": a0, "bi-hourglass-split": a1 });
function PayDuesComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275element(1, "div", 4);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Loading your membership\u2026");
    \u0275\u0275elementEnd()();
  }
}
function PayDuesComponent_ng_container_2_ng_container_1_ng_container_13_i_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 18);
  }
}
function PayDuesComponent_ng_container_2_ng_container_1_ng_container_13_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const i_r1 = \u0275\u0275nextContext().index;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(i_r1 + 1);
  }
}
function PayDuesComponent_ng_container_2_ng_container_1_ng_container_13_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 19);
  }
  if (rf & 2) {
    const i_r1 = \u0275\u0275nextContext().index;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("done", i_r1 < ctx_r1.stepperIndex);
  }
}
function PayDuesComponent_ng_container_2_ng_container_1_ng_container_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 13)(2, "div", 14);
    \u0275\u0275template(3, PayDuesComponent_ng_container_2_ng_container_1_ng_container_13_i_3_Template, 1, 0, "i", 15)(4, PayDuesComponent_ng_container_2_ng_container_1_ng_container_13_span_4_Template, 2, 1, "span", 2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 16);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, PayDuesComponent_ng_container_2_ng_container_1_ng_container_13_div_7_Template, 1, 2, "div", 17);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const s_r3 = ctx.$implicit;
    const i_r1 = ctx.index;
    const last_r4 = ctx.last;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275classProp("active", i_r1 === ctx_r1.stepperIndex)("done", i_r1 < ctx_r1.stepperIndex);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", i_r1 < ctx_r1.stepperIndex);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", i_r1 >= ctx_r1.stepperIndex);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r3.label);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !last_r4);
  }
}
function PayDuesComponent_ng_container_2_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 5)(2, "div", 6)(3, "div", 7);
    \u0275\u0275element(4, "i", 8);
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6, "PMS Pampanga");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 9);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 10);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 11);
    \u0275\u0275template(13, PayDuesComponent_ng_container_2_ng_container_1_ng_container_13_Template, 8, 8, "ng-container", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1("Membership Renewal ", ctx_r1.currentYear, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u20B1", \u0275\u0275pipeBind2(11, 3, ctx_r1.amount, "1.2-2"), "");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.steps);
  }
}
function PayDuesComponent_ng_container_2_ng_container_2_div_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41)(1, "div", 42);
    \u0275\u0275element(2, "i", 43);
    \u0275\u0275text(3, " Send to GCash number ");
    \u0275\u0275elementStart(4, "strong");
    \u0275\u0275text(5, "09XX-XXX-XXXX");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, " \u2014 Account: PMS Pampanga ");
    \u0275\u0275elementEnd()();
  }
}
function PayDuesComponent_ng_container_2_ng_container_2_div_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41)(1, "div", 42);
    \u0275\u0275element(2, "i", 43);
    \u0275\u0275text(3, " BDO Savings \xB7 ");
    \u0275\u0275elementStart(4, "strong");
    \u0275\u0275text(5, "Acc No: 0012-3456-7890");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, " \xB7 PMS Pampanga Chapter ");
    \u0275\u0275elementEnd()();
  }
}
function PayDuesComponent_ng_container_2_ng_container_2_div_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44)(1, "div", 42);
    \u0275\u0275element(2, "i", 45);
    \u0275\u0275text(3, ' You will be registered as "pending" until the treasurer records your payment. ');
    \u0275\u0275elementEnd()();
  }
}
function PayDuesComponent_ng_container_2_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 20)(2, "div", 21);
    \u0275\u0275element(3, "i", 22);
    \u0275\u0275text(4, " Choose Your Payment Method ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 23);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 24)(8, "button", 25);
    \u0275\u0275listener("click", function PayDuesComponent_ng_container_2_ng_container_2_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectMethod("gcash"));
    });
    \u0275\u0275elementStart(9, "div", 26);
    \u0275\u0275element(10, "i", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 28)(12, "div", 29);
    \u0275\u0275text(13, "GCash");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 30);
    \u0275\u0275text(15, "Pay instantly via GCash wallet. Requires MPIN confirmation.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 31);
    \u0275\u0275element(17, "i", 32);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "button", 25);
    \u0275\u0275listener("click", function PayDuesComponent_ng_container_2_ng_container_2_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectMethod("bank"));
    });
    \u0275\u0275elementStart(19, "div", 33);
    \u0275\u0275element(20, "i", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 28)(22, "div", 29);
    \u0275\u0275text(23, "Bank Transfer");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 30);
    \u0275\u0275text(25, "BDO / UnionBank / Any bank. Submit reference number for verification.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 31);
    \u0275\u0275element(27, "i", 32);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "button", 25);
    \u0275\u0275listener("click", function PayDuesComponent_ng_container_2_ng_container_2_Template_button_click_28_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectMethod("cash"));
    });
    \u0275\u0275elementStart(29, "div", 35);
    \u0275\u0275element(30, "i", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "div", 28)(32, "div", 29);
    \u0275\u0275text(33, "Pay at Office");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "div", 30);
    \u0275\u0275text(35, "Visit the PMS Secretariat Mon\u2013Fri, 8AM\u20135PM. Bring valid ID.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 31);
    \u0275\u0275element(37, "i", 32);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(38, PayDuesComponent_ng_container_2_ng_container_2_div_38_Template, 7, 0, "div", 37)(39, PayDuesComponent_ng_container_2_ng_container_2_div_39_Template, 7, 0, "div", 37)(40, PayDuesComponent_ng_container_2_ng_container_2_div_40_Template, 4, 0, "div", 38);
    \u0275\u0275elementStart(41, "button", 39);
    \u0275\u0275listener("click", function PayDuesComponent_ng_container_2_ng_container_2_Template_button_click_41_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.proceedToConfirm());
    });
    \u0275\u0275text(42, " Continue ");
    \u0275\u0275element(43, "i", 40);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("Select how you'd like to renew your ", ctx_r1.currentYear, " PMS membership.");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("selected", ctx_r1.selectedMethod === "gcash");
    \u0275\u0275advance(8);
    \u0275\u0275classProp("visible", ctx_r1.selectedMethod === "gcash");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("selected", ctx_r1.selectedMethod === "bank");
    \u0275\u0275advance(8);
    \u0275\u0275classProp("visible", ctx_r1.selectedMethod === "bank");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("selected", ctx_r1.selectedMethod === "cash");
    \u0275\u0275advance(8);
    \u0275\u0275classProp("visible", ctx_r1.selectedMethod === "cash");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.selectedMethod === "gcash");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectedMethod === "bank");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectedMethod === "cash");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r1.selectedMethod);
  }
}
function PayDuesComponent_ng_container_2_ng_container_3_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 63);
    \u0275\u0275element(1, "i", 64);
    \u0275\u0275elementStart(2, "div")(3, "div", 65);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 66);
    \u0275\u0275text(6, "Pampanga Medical Society");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", ctx_r1.memberName, ", M.D.");
  }
}
function PayDuesComponent_ng_container_2_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 20)(2, "div", 21);
    \u0275\u0275element(3, "i", 46);
    \u0275\u0275text(4, " Renewal Summary");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 23);
    \u0275\u0275text(6, "Review your renewal details before proceeding to payment.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 47)(8, "div", 48)(9, "div", 49);
    \u0275\u0275element(10, "i", 50);
    \u0275\u0275text(11, " Membership Renewal ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 51);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(14, PayDuesComponent_ng_container_2_ng_container_3_div_14_Template, 7, 1, "div", 52);
    \u0275\u0275elementStart(15, "div", 53)(16, "div", 54)(17, "span");
    \u0275\u0275text(18, "Renewal Year");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "strong");
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 54)(22, "span");
    \u0275\u0275text(23, "Membership Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "strong");
    \u0275\u0275text(25, "Regular Member");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 54)(27, "span");
    \u0275\u0275text(28, "Payment Method");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "strong");
    \u0275\u0275element(30, "i", 55);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 56)(33, "span");
    \u0275\u0275text(34, "Annual Dues");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "strong");
    \u0275\u0275text(36);
    \u0275\u0275pipe(37, "number");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(38, "div", 57);
    \u0275\u0275element(39, "i", 58);
    \u0275\u0275text(40);
    \u0275\u0275pipe(41, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "div", 59)(43, "button", 60);
    \u0275\u0275listener("click", function PayDuesComponent_ng_container_2_ng_container_3_Template_button_click_43_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.goBack());
    });
    \u0275\u0275element(44, "i", 61);
    \u0275\u0275text(45, " Back ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "button", 62);
    \u0275\u0275listener("click", function PayDuesComponent_ng_container_2_ng_container_3_Template_button_click_46_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.proceedToPayment());
    });
    \u0275\u0275text(47);
    \u0275\u0275element(48, "i", 40);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(13);
    \u0275\u0275textInterpolate(ctx_r1.currentYear);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.memberName);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.currentYear);
    \u0275\u0275advance(10);
    \u0275\u0275property("ngClass", ctx_r1.methodIcon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.methodLabel, "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("\u20B1", \u0275\u0275pipeBind2(37, 9, ctx_r1.amount, "1.2-2"), "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" By proceeding, you confirm payment of \u20B1", \u0275\u0275pipeBind2(41, 12, ctx_r1.amount, "1.2-2"), " for your ", ctx_r1.currentYear, " PMS Pampanga membership renewal. ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", ctx_r1.selectedMethod === "cash" ? "Submit" : "Proceed to Payment", " ");
  }
}
function PayDuesComponent_ng_container_2_ng_container_4_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 77);
  }
  if (rf & 2) {
    const d_r8 = ctx.$implicit;
    const i_r9 = ctx.index;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("filled", d_r8 !== "")("active", i_r9 === ctx_r1.activePinIdx);
  }
}
function PayDuesComponent_ng_container_2_ng_container_4_div_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 78);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.pinError);
  }
}
function PayDuesComponent_ng_container_2_ng_container_4_ng_container_18_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 81);
    \u0275\u0275listener("click", function PayDuesComponent_ng_container_2_ng_container_4_ng_container_18_button_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const k_r11 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(k_r11 === "\u232B" ? ctx_r1.backspace() : ctx_r1.pressKey(k_r11));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const k_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classProp("rn-key-back", k_r11 === "\u232B");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(k_r11);
  }
}
function PayDuesComponent_ng_container_2_ng_container_4_ng_container_18_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 82);
  }
}
function PayDuesComponent_ng_container_2_ng_container_4_ng_container_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, PayDuesComponent_ng_container_2_ng_container_4_ng_container_18_button_1_Template, 2, 3, "button", 79)(2, PayDuesComponent_ng_container_2_ng_container_4_ng_container_18_div_2_Template, 1, 0, "div", 80);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const k_r11 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", k_r11 !== "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", k_r11 === "");
  }
}
function PayDuesComponent_ng_container_2_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 67)(2, "div", 68)(3, "div", 69)(4, "span");
    \u0275\u0275text(5, "G");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 70);
    \u0275\u0275text(7, "GCash");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "p", 71);
    \u0275\u0275text(9, " Enter your 6-digit MPIN to confirm payment of ");
    \u0275\u0275elementStart(10, "strong");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275text(13, " to PMS Pampanga ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 72);
    \u0275\u0275template(15, PayDuesComponent_ng_container_2_ng_container_4_div_15_Template, 1, 4, "div", 73);
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, PayDuesComponent_ng_container_2_ng_container_4_div_16_Template, 2, 1, "div", 74);
    \u0275\u0275elementStart(17, "div", 75);
    \u0275\u0275template(18, PayDuesComponent_ng_container_2_ng_container_4_ng_container_18_Template, 3, 2, "ng-container", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 59)(20, "button", 60);
    \u0275\u0275listener("click", function PayDuesComponent_ng_container_2_ng_container_4_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.goBack());
    });
    \u0275\u0275element(21, "i", 61);
    \u0275\u0275text(22, " Back ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "button", 39);
    \u0275\u0275listener("click", function PayDuesComponent_ng_container_2_ng_container_4_Template_button_click_23_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.submitPin());
    });
    \u0275\u0275element(24, "i", 76);
    \u0275\u0275text(25, " Confirm Payment ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate1("\u20B1", \u0275\u0275pipeBind2(12, 5, ctx_r1.amount, "1.2-2"), "");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", ctx_r1.pin);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.pinError);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.keypad);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", !ctx_r1.pinFilled);
  }
}
function PayDuesComponent_ng_container_2_ng_container_5_span_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 94);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.bankRefError);
  }
}
function PayDuesComponent_ng_container_2_ng_container_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 20)(2, "div", 21);
    \u0275\u0275element(3, "i", 34);
    \u0275\u0275text(4, " Bank Transfer Details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 23);
    \u0275\u0275text(6, "Transfer \u20B1500.00 to the account below, then enter your reference number.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 83)(8, "div", 84)(9, "span");
    \u0275\u0275text(10, "Bank");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "strong");
    \u0275\u0275text(12, "BDO Unibank");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 84)(14, "span");
    \u0275\u0275text(15, "Account Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "strong");
    \u0275\u0275text(17, "PMS Pampanga Chapter");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 84)(19, "span");
    \u0275\u0275text(20, "Account No.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "strong", 85);
    \u0275\u0275text(22, "0012-3456-7890");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 86)(24, "span");
    \u0275\u0275text(25, "Amount");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "strong");
    \u0275\u0275text(27, "\u20B1500.00");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(28, "div", 87)(29, "label");
    \u0275\u0275text(30, "Transaction / Reference Number ");
    \u0275\u0275elementStart(31, "span", 88);
    \u0275\u0275text(32, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "input", 89);
    \u0275\u0275twoWayListener("ngModelChange", function PayDuesComponent_ng_container_2_ng_container_5_Template_input_ngModelChange_33_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.bankRef, $event) || (ctx_r1.bankRef = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("input", function PayDuesComponent_ng_container_2_ng_container_5_Template_input_input_33_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.bankRefError = "");
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(34, PayDuesComponent_ng_container_2_ng_container_5_span_34_Template, 2, 1, "span", 90);
    \u0275\u0275elementStart(35, "small", 91);
    \u0275\u0275text(36, "Found in your banking app receipt or SMS confirmation.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "div", 87)(38, "label");
    \u0275\u0275text(39, "Notes ");
    \u0275\u0275elementStart(40, "span", 92);
    \u0275\u0275text(41, "(optional)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "textarea", 93);
    \u0275\u0275twoWayListener("ngModelChange", function PayDuesComponent_ng_container_2_ng_container_5_Template_textarea_ngModelChange_42_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.bankNotes, $event) || (ctx_r1.bankNotes = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "div", 59)(44, "button", 60);
    \u0275\u0275listener("click", function PayDuesComponent_ng_container_2_ng_container_5_Template_button_click_44_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.goBack());
    });
    \u0275\u0275element(45, "i", 61);
    \u0275\u0275text(46, " Back ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "button", 39);
    \u0275\u0275listener("click", function PayDuesComponent_ng_container_2_ng_container_5_Template_button_click_47_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.submitBankTransfer());
    });
    \u0275\u0275element(48, "i", 55);
    \u0275\u0275text(49);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(33);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.bankRef);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.bankRefError);
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.bankNotes);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r1.isSubmitting);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.isSubmitting ? "bi-arrow-clockwise spin" : "bi-send-fill");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.isSubmitting ? "Submitting\u2026" : "Submit Payment", " ");
  }
}
function PayDuesComponent_ng_container_2_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 95)(2, "div", 96);
    \u0275\u0275element(3, "div", 97)(4, "div", 98);
    \u0275\u0275elementStart(5, "div", 99);
    \u0275\u0275element(6, "i", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "h2");
    \u0275\u0275text(8, "Processing Renewal\u2026");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p");
    \u0275\u0275text(10, "Please wait, do not close this page.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
}
function PayDuesComponent_ng_container_2_ng_container_7_div_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 111)(1, "span");
    \u0275\u0275text(2, "Member");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", ctx_r1.memberName, ", M.D.");
  }
}
function PayDuesComponent_ng_container_2_ng_container_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 100)(2, "div", 101)(3, "div", 102);
    \u0275\u0275element(4, "i", 50);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h1");
    \u0275\u0275text(6, "Membership Renewed!");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8);
    \u0275\u0275elementStart(9, "strong");
    \u0275\u0275text(10, "active");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11, ". Payment has been recorded.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 103)(13, "div", 104);
    \u0275\u0275element(14, "i", 8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 105)(16, "div", 106);
    \u0275\u0275text(17, "Pampanga Medical Society");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 107);
    \u0275\u0275text(19, "Membership Renewal Receipt");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 108);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 109);
    \u0275\u0275template(23, PayDuesComponent_ng_container_2_ng_container_7_div_23_Template, 5, 1, "div", 110);
    \u0275\u0275elementStart(24, "div", 111)(25, "span");
    \u0275\u0275text(26, "Renewal Year");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "strong");
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div", 111)(30, "span");
    \u0275\u0275text(31, "Amount Paid");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "strong", 112);
    \u0275\u0275text(33);
    \u0275\u0275pipe(34, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "div", 111)(36, "span");
    \u0275\u0275text(37, "Payment Method");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "strong");
    \u0275\u0275element(39, "i", 55);
    \u0275\u0275text(40);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "div", 111)(42, "span");
    \u0275\u0275text(43, "Reference No.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "strong", 85);
    \u0275\u0275text(45);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "div", 111)(47, "span");
    \u0275\u0275text(48, "Submitted");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "strong");
    \u0275\u0275text(50);
    \u0275\u0275pipe(51, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(52, "div", 113);
    \u0275\u0275element(53, "i", 50);
    \u0275\u0275text(54, " Payment Successful \u2014 Membership Active ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "div", 114);
    \u0275\u0275text(56, " This transaction has been posted to ");
    \u0275\u0275elementStart(57, "strong");
    \u0275\u0275text(58, "Accounting \u2192 Transaction History");
    \u0275\u0275elementEnd();
    \u0275\u0275text(59, " and your membership status is now ");
    \u0275\u0275elementStart(60, "strong");
    \u0275\u0275text(61, "Active");
    \u0275\u0275elementEnd();
    \u0275\u0275text(62, ". ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(63, "div", 115)(64, "button", 60);
    \u0275\u0275listener("click", function PayDuesComponent_ng_container_2_ng_container_7_Template_button_click_64_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.viewStatus());
    });
    \u0275\u0275element(65, "i", 116);
    \u0275\u0275text(66, " View in Accounting ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(67, "button", 62);
    \u0275\u0275listener("click", function PayDuesComponent_ng_container_2_ng_container_7_Template_button_click_67_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.goHome());
    });
    \u0275\u0275element(68, "i", 117);
    \u0275\u0275text(69, " Go to Dashboard ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1("Your ", ctx_r1.currentYear, " PMS membership is now ");
    \u0275\u0275advance(13);
    \u0275\u0275textInterpolate(ctx_r1.currentYear);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.memberName);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.currentYear);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("\u20B1", \u0275\u0275pipeBind2(34, 9, ctx_r1.amount, "1.2-2"), "");
    \u0275\u0275advance(6);
    \u0275\u0275property("ngClass", ctx_r1.methodIcon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.methodLabel, "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.referenceNo);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(51, 12, ctx_r1.transactionDate, "MMM d, yyyy \xB7 h:mm a"));
  }
}
function PayDuesComponent_ng_container_2_ng_container_8_p_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Your ", ctx_r1.currentYear, " membership has already been paid and verified. No further action is needed. ");
  }
}
function PayDuesComponent_ng_container_2_ng_container_8_p_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, " Your renewal payment is under review. The admin will verify it within 1\u20132 business days. ");
    \u0275\u0275elementEnd();
  }
}
function PayDuesComponent_ng_container_2_ng_container_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 118)(2, "div", 119);
    \u0275\u0275element(3, "i", 55);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h2");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, PayDuesComponent_ng_container_2_ng_container_8_p_6_Template, 2, 1, "p", 2)(7, PayDuesComponent_ng_container_2_ng_container_8_p_7_Template, 2, 0, "p", 2);
    \u0275\u0275elementStart(8, "div", 120)(9, "button", 60);
    \u0275\u0275listener("click", function PayDuesComponent_ng_container_2_ng_container_8_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.viewStatus());
    });
    \u0275\u0275element(10, "i", 116);
    \u0275\u0275text(11, " View in Accounting ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 62);
    \u0275\u0275listener("click", function PayDuesComponent_ng_container_2_ng_container_8_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.goHome());
    });
    \u0275\u0275element(13, "i", 117);
    \u0275\u0275text(14, " Go Home ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("paid", ctx_r1.duesStatus === "paid")("pending", ctx_r1.duesStatus === "pending");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(8, _c0, ctx_r1.duesStatus === "paid", ctx_r1.duesStatus === "pending"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.duesStatus === "paid" ? "Already Renewed" : "Renewal Pending");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.duesStatus === "paid");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.duesStatus === "pending");
  }
}
function PayDuesComponent_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, PayDuesComponent_ng_container_2_ng_container_1_Template, 14, 6, "ng-container", 2)(2, PayDuesComponent_ng_container_2_ng_container_2_Template, 44, 17, "ng-container", 2)(3, PayDuesComponent_ng_container_2_ng_container_3_Template, 49, 15, "ng-container", 2)(4, PayDuesComponent_ng_container_2_ng_container_4_Template, 26, 8, "ng-container", 2)(5, PayDuesComponent_ng_container_2_ng_container_5_Template, 50, 6, "ng-container", 2)(6, PayDuesComponent_ng_container_2_ng_container_6_Template, 11, 0, "ng-container", 2)(7, PayDuesComponent_ng_container_2_ng_container_7_Template, 70, 15, "ng-container", 2)(8, PayDuesComponent_ng_container_2_ng_container_8_Template, 15, 11, "ng-container", 2);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.step !== "success" && ctx_r1.step !== "already_paid" && ctx_r1.step !== "processing");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.step === "method");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.step === "confirm");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.step === "pin");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.step === "bank_form");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.step === "processing");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.step === "success");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.step === "already_paid");
  }
}
var PayDuesComponent = class _PayDuesComponent {
  duesSvc;
  profileService;
  router;
  toast;
  step = "method";
  // ── Method selection ───────────────────────────────────────────────
  selectedMethod = null;
  // ── GCash PIN ─────────────────────────────────────────────────────
  pin = ["", "", "", "", "", ""];
  activePinIdx = 0;
  pinError = "";
  // ── Bank form ─────────────────────────────────────────────────────
  bankRef = "";
  bankNotes = "";
  bankRefError = "";
  // ── Shared state ──────────────────────────────────────────────────
  amount = 500;
  currentYear = (/* @__PURE__ */ new Date()).getFullYear();
  memberName = "";
  referenceNo = "";
  transactionDate = /* @__PURE__ */ new Date();
  isLoading = true;
  isSubmitting = false;
  duesStatus = null;
  // Stepper definition
  steps = [
    { key: "method", label: "Method" },
    { key: "confirm", label: "Review" },
    { key: "pin", label: "Payment" },
    { key: "success", label: "Done" }
  ];
  constructor(duesSvc, profileService, router, toast) {
    this.duesSvc = duesSvc;
    this.profileService = profileService;
    this.router = router;
    this.toast = toast;
  }
  ngOnInit() {
    if (this.profileService.snapshot) {
      const p = this.profileService.snapshot;
      this.memberName = [p.first_name, p.last_name].filter(Boolean).join(" ");
    }
    this.duesSvc.getMyDues().subscribe({
      next: (res) => {
        this.duesStatus = res.data.status;
        this.isLoading = false;
        if (res.data.status === "paid" || res.data.status === "pending") {
          this.step = "already_paid";
        }
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }
  // ── Stepper helpers ────────────────────────────────────────────────
  get stepperIndex() {
    const map = {
      method: 0,
      confirm: 1,
      pin: 2,
      bank_form: 2,
      processing: 2,
      success: 3,
      already_paid: -1
    };
    return map[this.step] ?? 0;
  }
  selectMethod(m) {
    this.selectedMethod = m;
  }
  proceedToConfirm() {
    if (!this.selectedMethod)
      return;
    this.step = "confirm";
  }
  goBack() {
    if (this.step === "confirm") {
      this.step = "method";
    } else if (this.step === "pin") {
      this.step = "confirm";
      this.resetPin();
    } else if (this.step === "bank_form") {
      this.step = "confirm";
    }
  }
  proceedToPayment() {
    if (this.selectedMethod === "gcash") {
      this.step = "pin";
    } else if (this.selectedMethod === "bank") {
      this.step = "bank_form";
    } else if (this.selectedMethod === "cash") {
      this.submitCash();
    }
  }
  // ── GCash PIN ─────────────────────────────────────────────────────
  pressKey(key) {
    if (this.activePinIdx >= 6)
      return;
    this.pin[this.activePinIdx] = key;
    this.activePinIdx = Math.min(6, this.activePinIdx + 1);
    this.pinError = "";
  }
  backspace() {
    if (this.activePinIdx === 0)
      return;
    this.activePinIdx--;
    this.pin[this.activePinIdx] = "";
    this.pinError = "";
  }
  resetPin() {
    this.pin = ["", "", "", "", "", ""];
    this.activePinIdx = 0;
    this.pinError = "";
  }
  get pinFilled() {
    return this.pin.every((d) => d !== "");
  }
  get keypad() {
    return ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "\u232B"];
  }
  submitPin() {
    if (!this.pinFilled) {
      this.pinError = "Enter all 6 digits";
      return;
    }
    const ref = `GC${Date.now().toString().slice(-8)}`;
    this.referenceNo = ref;
    this.transactionDate = /* @__PURE__ */ new Date();
    this.step = "processing";
    this.duesSvc.submitPayment({
      method: "gcash",
      reference_no: ref,
      notes: `GCash MPIN payment \u2014 ${this.currentYear} Membership Renewal`
    }).subscribe({
      next: () => {
        setTimeout(() => {
          this.step = "success";
        }, 2e3);
      },
      error: (err) => {
        const msg = err.error?.message || "Payment failed";
        if (msg.includes("already")) {
          this.step = "already_paid";
        } else {
          this.pinError = msg;
          this.step = "pin";
        }
      }
    });
  }
  // ── Bank transfer ─────────────────────────────────────────────────
  submitBankTransfer() {
    if (!this.bankRef.trim()) {
      this.bankRefError = "Reference number is required";
      return;
    }
    this.bankRefError = "";
    this.referenceNo = this.bankRef.trim();
    this.transactionDate = /* @__PURE__ */ new Date();
    this.isSubmitting = true;
    this.step = "processing";
    this.duesSvc.submitPayment({
      method: "bank",
      reference_no: this.referenceNo,
      notes: this.bankNotes || `Bank transfer \u2014 ${this.currentYear} Membership Renewal`
    }).subscribe({
      next: () => {
        setTimeout(() => {
          this.step = "success";
          this.isSubmitting = false;
        }, 1500);
      },
      error: (err) => {
        const msg = err.error?.message || "Submission failed";
        if (msg.includes("already")) {
          this.step = "already_paid";
        } else {
          this.toast.show(msg, "danger");
          this.step = "bank_form";
        }
        this.isSubmitting = false;
      }
    });
  }
  // ── Cash at office ────────────────────────────────────────────────
  submitCash() {
    this.referenceNo = `CASH-${Date.now().toString().slice(-6)}`;
    this.transactionDate = /* @__PURE__ */ new Date();
    this.step = "processing";
    this.duesSvc.submitPayment({
      method: "cash",
      notes: `Cash payment at office \u2014 ${this.currentYear} Membership Renewal`
    }).subscribe({
      next: () => {
        setTimeout(() => {
          this.step = "success";
        }, 1500);
      },
      error: (err) => {
        const msg = err.error?.message || "Submission failed";
        if (msg.includes("already")) {
          this.step = "already_paid";
        } else {
          this.toast.show(msg, "danger");
          this.step = "method";
        }
      }
    });
  }
  // ── Helpers ───────────────────────────────────────────────────────
  get methodLabel() {
    return { gcash: "GCash", bank: "Bank Transfer", cash: "Cash at Office" }[this.selectedMethod] ?? "";
  }
  get methodIcon() {
    return { gcash: "bi-phone-fill", bank: "bi-bank2", cash: "bi-buildings-fill" }[this.selectedMethod] ?? "";
  }
  goHome() {
    this.router.navigate(["/member/dashboard"]);
  }
  viewStatus() {
    this.router.navigate(["/member/accounting"]);
  }
  static \u0275fac = function PayDuesComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PayDuesComponent)(\u0275\u0275directiveInject(DuesService), \u0275\u0275directiveInject(ProfileService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ToastService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PayDuesComponent, selectors: [["app-pay-dues"]], decls: 3, vars: 2, consts: [[1, "renewal-shell"], ["class", "rn-loading", 4, "ngIf"], [4, "ngIf"], [1, "rn-loading"], [1, "rn-spinner"], [1, "rn-header"], [1, "rn-header-brand"], [1, "rn-logo-pill"], [1, "bi", "bi-capsule"], [1, "rn-header-title"], [1, "rn-header-amount"], [1, "rn-stepper"], [4, "ngFor", "ngForOf"], [1, "rn-step"], [1, "rn-step-bubble"], ["class", "bi bi-check-lg", 4, "ngIf"], [1, "rn-step-label"], ["class", "rn-step-line", 3, "done", 4, "ngIf"], [1, "bi", "bi-check-lg"], [1, "rn-step-line"], [1, "rn-body"], [1, "rn-section-title"], [1, "bi", "bi-arrow-repeat"], [1, "rn-section-sub"], [1, "rn-method-list"], [1, "rn-method-card", 3, "click"], [1, "rn-method-icon", "gcash"], [1, "bi", "bi-phone-fill"], [1, "rn-method-info"], [1, "rn-method-name"], [1, "rn-method-desc"], [1, "rn-method-check"], [1, "bi", "bi-check-circle-fill"], [1, "rn-method-icon", "bank"], [1, "bi", "bi-bank2"], [1, "rn-method-icon", "cash"], [1, "bi", "bi-buildings-fill"], ["class", "rn-pay-details", 4, "ngIf"], ["class", "rn-pay-details warn", 4, "ngIf"], [1, "rn-btn-primary", 3, "click", "disabled"], [1, "bi", "bi-arrow-right"], [1, "rn-pay-details"], [1, "rn-pd-row"], [1, "bi", "bi-info-circle"], [1, "rn-pay-details", "warn"], [1, "bi", "bi-clock"], [1, "bi", "bi-file-earmark-text"], [1, "rn-review-card"], [1, "rn-review-header"], [1, "rn-review-badge"], [1, "bi", "bi-patch-check-fill"], [1, "rn-review-year"], ["class", "rn-review-member", 4, "ngIf"], [1, "rn-review-rows"], [1, "rn-review-row"], [1, "bi", 3, "ngClass"], [1, "rn-review-row", "highlight"], [1, "rn-terms-note"], [1, "bi", "bi-shield-check"], [1, "rn-btn-row"], [1, "rn-btn-secondary", 3, "click"], [1, "bi", "bi-arrow-left"], [1, "rn-btn-primary", 3, "click"], [1, "rn-review-member"], [1, "bi", "bi-person-badge-fill"], [1, "rn-review-member-name"], [1, "rn-review-member-org"], [1, "rn-body", "rn-pin-body"], [1, "rn-pin-logo"], [1, "rn-gc-circle"], [1, "rn-gc-label"], [1, "rn-pin-prompt"], [1, "rn-dots"], ["class", "rn-dot", 3, "filled", "active", 4, "ngFor", "ngForOf"], ["class", "rn-pin-error", 4, "ngIf"], [1, "rn-keypad"], [1, "bi", "bi-lock-fill"], [1, "rn-dot"], [1, "rn-pin-error"], ["class", "rn-key", 3, "rn-key-back", "click", 4, "ngIf"], ["class", "rn-key-empty", 4, "ngIf"], [1, "rn-key", 3, "click"], [1, "rn-key-empty"], [1, "rn-bank-info-card"], [1, "rn-bank-row"], [1, "mono"], [1, "rn-bank-row", "highlight"], [1, "rn-form-group"], [1, "req"], ["type", "text", "placeholder", "e.g. 202505191234567", 1, "rn-input", 3, "ngModelChange", "input", "ngModel"], ["class", "rn-field-error", 4, "ngIf"], [1, "rn-hint"], [1, "opt"], ["rows", "2", "placeholder", "Additional remarks\u2026", 1, "rn-input", 3, "ngModelChange", "ngModel"], [1, "rn-field-error"], [1, "rn-processing"], [1, "rn-proc-rings"], [1, "rn-ring", "r1"], [1, "rn-ring", "r2"], [1, "rn-proc-icon"], [1, "rn-success-shell"], [1, "rn-success-header"], [1, "rn-success-check"], [1, "rn-certificate"], [1, "rn-cert-watermark"], [1, "rn-cert-header"], [1, "rn-cert-org"], [1, "rn-cert-title"], [1, "rn-cert-year"], [1, "rn-cert-body"], ["class", "rn-cert-row", 4, "ngIf"], [1, "rn-cert-row"], [1, "cert-amount"], [1, "rn-cert-status", "paid"], [1, "rn-cert-footer"], [1, "rn-success-actions"], [1, "bi", "bi-journal-text"], [1, "bi", "bi-house-fill"], [1, "rn-already-shell"], [1, "rn-already-icon"], [1, "rn-already-actions"]], template: function PayDuesComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275template(1, PayDuesComponent_div_1_Template, 4, 0, "div", 1)(2, PayDuesComponent_ng_container_2_Template, 9, 8, "ng-container", 2);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DecimalPipe, DatePipe, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, RouterModule], styles: ['\n\n[_nghost-%COMP%] {\n  --rn-green: #14532d;\n  --rn-green-m: #16a34a;\n  --rn-green-l: #dcfce7;\n  --rn-blue: #0ea5e9;\n  --rn-blue-d: #0284c7;\n  --rn-blue-l: #e0f2fe;\n  --rn-amber: #d97706;\n  --rn-amber-l: #fef3c7;\n  --rn-navy: #1e3a5f;\n  --rn-bg: #f0fdf4;\n  --rn-card: #ffffff;\n  --rn-border: #d1fae5;\n  --rn-text: #0f2018;\n  --rn-text-2: #374151;\n  --rn-text-3: #9ca3af;\n  --rn-danger: #dc2626;\n  --r: 14px;\n  --r-lg: 20px;\n  --t: 200ms ease;\n}\n.renewal-shell[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  background: var(--rn-bg);\n  display: flex;\n  flex-direction: column;\n  max-width: 480px;\n  margin: 0 auto;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n}\n.rn-loading[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  min-height: 100vh;\n  gap: 16px;\n  color: var(--rn-text-3);\n  font-size: 13px;\n}\n.rn-spinner[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border: 3px solid var(--rn-border);\n  border-top-color: var(--rn-green-m);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n.rn-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 18px 24px 14px;\n  background: var(--rn-green);\n  color: white;\n  gap: 12px;\n}\n.rn-header-brand[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n}\n.rn-logo-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  background: rgba(255, 255, 255, 0.15);\n  border-radius: 20px;\n  padding: 3px 10px;\n  font-size: 11px;\n  font-weight: 700;\n  color: rgba(255, 255, 255, 0.9);\n  width: fit-content;\n}\n.rn-logo-pill[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 12px;\n}\n.rn-header-title[_ngcontent-%COMP%] {\n  font-size: 17px;\n  font-weight: 800;\n  color: white;\n  letter-spacing: -0.3px;\n}\n.rn-header-amount[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 900;\n  color: #86efac;\n  letter-spacing: -0.5px;\n  white-space: nowrap;\n}\n.rn-stepper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  padding: 16px 24px;\n  background: var(--rn-green);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.1);\n  gap: 0;\n}\n.rn-step[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 5px;\n  flex-shrink: 0;\n}\n.rn-step[_ngcontent-%COMP%]   .rn-step-bubble[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 12px;\n  font-weight: 800;\n  background: rgba(255, 255, 255, 0.15);\n  color: rgba(255, 255, 255, 0.5);\n  border: 2px solid rgba(255, 255, 255, 0.2);\n  transition: var(--t);\n}\n.rn-step[_ngcontent-%COMP%]   .rn-step-label[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 600;\n  color: rgba(255, 255, 255, 0.4);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  transition: var(--t);\n}\n.rn-step.done[_ngcontent-%COMP%]   .rn-step-bubble[_ngcontent-%COMP%] {\n  background: var(--rn-green-m);\n  border-color: var(--rn-green-m);\n  color: white;\n}\n.rn-step.done[_ngcontent-%COMP%]   .rn-step-label[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.7);\n}\n.rn-step.active[_ngcontent-%COMP%]   .rn-step-bubble[_ngcontent-%COMP%] {\n  background: white;\n  border-color: white;\n  color: var(--rn-green);\n  box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.2);\n}\n.rn-step.active[_ngcontent-%COMP%]   .rn-step-label[_ngcontent-%COMP%] {\n  color: white;\n  font-weight: 700;\n}\n.rn-step-line[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 2px;\n  background: rgba(255, 255, 255, 0.15);\n  margin: 0 6px;\n  margin-bottom: 15px;\n  transition: var(--t);\n}\n.rn-step-line.done[_ngcontent-%COMP%] {\n  background: var(--rn-green-m);\n}\n.rn-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n  padding: 24px;\n  flex: 1;\n}\n.rn-section-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--rn-text);\n}\n.rn-section-title[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--rn-green-m);\n  font-size: 17px;\n}\n.rn-section-sub[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--rn-text-3);\n  margin: -10px 0 0;\n  line-height: 1.5;\n}\n.rn-method-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.rn-method-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 16px 18px;\n  background: var(--rn-card);\n  border: 2px solid var(--rn-border);\n  border-radius: var(--r);\n  cursor: pointer;\n  text-align: left;\n  transition: var(--t);\n  width: 100%;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n}\n.rn-method-card[_ngcontent-%COMP%]:hover {\n  border-color: var(--rn-green-m);\n  box-shadow: 0 4px 12px rgba(22, 163, 74, 0.1);\n}\n.rn-method-card.selected[_ngcontent-%COMP%] {\n  border-color: var(--rn-green-m);\n  background: #f0fdf4;\n  box-shadow: 0 0 0 4px rgba(22, 163, 74, 0.08);\n}\n.rn-method-icon[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  flex-shrink: 0;\n}\n.rn-method-icon.gcash[_ngcontent-%COMP%] {\n  background: #e0f2fe;\n  color: #0284c7;\n}\n.rn-method-icon.bank[_ngcontent-%COMP%] {\n  background: #eff6ff;\n  color: #1d4ed8;\n}\n.rn-method-icon.cash[_ngcontent-%COMP%] {\n  background: #fef3c7;\n  color: #d97706;\n}\n.rn-method-info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.rn-method-info[_ngcontent-%COMP%]   .rn-method-name[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--rn-text);\n  margin-bottom: 2px;\n}\n.rn-method-info[_ngcontent-%COMP%]   .rn-method-desc[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--rn-text-3);\n  line-height: 1.4;\n}\n.rn-method-check[_ngcontent-%COMP%] {\n  font-size: 22px;\n  color: var(--rn-green-m);\n  opacity: 0;\n  transform: scale(0.7);\n  transition: var(--t);\n}\n.rn-method-check.visible[_ngcontent-%COMP%] {\n  opacity: 1;\n  transform: scale(1);\n}\n.rn-pay-details[_ngcontent-%COMP%] {\n  background: var(--rn-blue-l);\n  border: 1px solid #bae6fd;\n  border-radius: var(--r);\n  padding: 12px 16px;\n}\n.rn-pay-details.warn[_ngcontent-%COMP%] {\n  background: var(--rn-amber-l);\n  border-color: #fcd34d;\n}\n.rn-pay-details[_ngcontent-%COMP%]   .rn-pd-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  font-size: 12px;\n  color: var(--rn-navy);\n  line-height: 1.5;\n}\n.rn-pay-details[_ngcontent-%COMP%]   .rn-pd-row[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--rn-blue);\n  margin-top: 1px;\n  flex-shrink: 0;\n}\n.rn-pay-details[_ngcontent-%COMP%]   .rn-pd-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--rn-navy);\n}\n.rn-pay-details.warn[_ngcontent-%COMP%]   .rn-pd-row[_ngcontent-%COMP%] {\n  color: #78350f;\n}\n.rn-pay-details.warn[_ngcontent-%COMP%]   .rn-pd-row[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--rn-amber);\n}\n.rn-btn-primary[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 14px 24px;\n  background: var(--rn-green);\n  color: white;\n  border: none;\n  border-radius: var(--r);\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n  flex: 1;\n}\n.rn-btn-primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #0f3d22;\n  transform: translateY(-1px);\n  box-shadow: 0 4px 12px rgba(20, 83, 45, 0.25);\n}\n.rn-btn-primary[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n  transform: none;\n}\n.rn-btn-primary[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 15px;\n}\n.rn-btn-secondary[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 14px 20px;\n  background: transparent;\n  color: var(--rn-text-2);\n  border: 2px solid var(--rn-border);\n  border-radius: var(--r);\n  font-size: 14px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: var(--t);\n  flex-shrink: 0;\n}\n.rn-btn-secondary[_ngcontent-%COMP%]:hover {\n  background: #f9fafb;\n  border-color: #9ca3af;\n}\n.rn-btn-secondary[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n.rn-btn-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  margin-top: 4px;\n}\n.rn-review-card[_ngcontent-%COMP%] {\n  background: var(--rn-card);\n  border-radius: var(--r-lg);\n  border: 1px solid var(--rn-border);\n  overflow: hidden;\n  box-shadow: 0 4px 16px rgba(20, 83, 45, 0.06);\n}\n.rn-review-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 16px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--rn-green) 0%,\n      #166534 100%);\n  color: white;\n}\n.rn-review-badge[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 700;\n  color: #86efac;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.rn-review-badge[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n.rn-review-year[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 900;\n  color: white;\n  letter-spacing: -1px;\n}\n.rn-review-member[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 20px;\n  border-bottom: 1px solid var(--rn-border);\n  background: #f0fdf4;\n}\n.rn-review-member[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 22px;\n  color: var(--rn-green-m);\n}\n.rn-review-member[_ngcontent-%COMP%]   .rn-review-member-name[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--rn-text);\n}\n.rn-review-member[_ngcontent-%COMP%]   .rn-review-member-org[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--rn-text-3);\n}\n.rn-review-rows[_ngcontent-%COMP%] {\n  padding: 4px 0;\n}\n.rn-review-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 11px 20px;\n  font-size: 13px;\n  border-bottom: 1px solid #f0fdf4;\n  gap: 12px;\n}\n.rn-review-row[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.rn-review-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--rn-text-3);\n  flex-shrink: 0;\n}\n.rn-review-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--rn-text);\n  font-weight: 600;\n  text-align: right;\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.rn-review-row.highlight[_ngcontent-%COMP%] {\n  background: #f0fdf4;\n}\n.rn-review-row.highlight[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: var(--rn-text);\n}\n.rn-review-row.highlight[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 17px;\n  font-weight: 800;\n  color: var(--rn-green);\n}\n.rn-terms-note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  font-size: 11px;\n  color: var(--rn-text-3);\n  line-height: 1.5;\n}\n.rn-terms-note[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--rn-green-m);\n  font-size: 13px;\n  margin-top: 1px;\n  flex-shrink: 0;\n}\n.rn-pin-body[_ngcontent-%COMP%] {\n  align-items: center;\n}\n.rn-pin-logo[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n}\n.rn-gc-circle[_ngcontent-%COMP%] {\n  width: 80px;\n  height: 80px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      #0ea5e9,\n      #0284c7);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 8px 24px rgba(14, 165, 233, 0.35);\n}\n.rn-gc-circle[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 40px;\n  font-weight: 900;\n  color: white;\n  font-style: italic;\n}\n.rn-gc-label[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--rn-blue-d);\n  letter-spacing: 1px;\n}\n.rn-pin-prompt[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--rn-text-2);\n  text-align: center;\n  line-height: 1.6;\n  max-width: 300px;\n}\n.rn-pin-prompt[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--rn-text);\n  font-weight: 700;\n}\n.rn-dots[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 14px;\n}\n.rn-dot[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  border-radius: 50%;\n  border: 2px solid #d1d5db;\n  background: white;\n  transition: var(--t);\n}\n.rn-dot.filled[_ngcontent-%COMP%] {\n  background: var(--rn-blue);\n  border-color: var(--rn-blue);\n  transform: scale(1.1);\n}\n.rn-dot.active[_ngcontent-%COMP%]:not(.filled) {\n  border-color: var(--rn-blue);\n  box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.2);\n}\n.rn-pin-error[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--rn-danger);\n  font-weight: 600;\n}\n.rn-keypad[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 10px;\n  width: 100%;\n  max-width: 300px;\n}\n.rn-key[_ngcontent-%COMP%] {\n  aspect-ratio: 1.5;\n  background: white;\n  border: 1.5px solid #e5e7eb;\n  border-radius: var(--r);\n  font-size: 20px;\n  font-weight: 700;\n  color: var(--rn-text);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.04);\n}\n.rn-key[_ngcontent-%COMP%]:hover {\n  background: var(--rn-blue-l);\n  border-color: var(--rn-blue);\n  color: var(--rn-blue-d);\n}\n.rn-key[_ngcontent-%COMP%]:active {\n  transform: scale(0.95);\n}\n.rn-key.rn-key-back[_ngcontent-%COMP%] {\n  font-size: 18px;\n  color: var(--rn-text-3);\n}\n.rn-key.rn-key-back[_ngcontent-%COMP%]:hover {\n  color: var(--rn-danger);\n  border-color: var(--rn-danger);\n  background: #fef2f2;\n}\n.rn-key-empty[_ngcontent-%COMP%] {\n  aspect-ratio: 1.5;\n}\n.rn-bank-info-card[_ngcontent-%COMP%] {\n  background: var(--rn-card);\n  border: 1px solid var(--rn-border);\n  border-radius: var(--r);\n  overflow: hidden;\n}\n.rn-bank-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 10px 16px;\n  font-size: 12px;\n  border-bottom: 1px solid var(--rn-border);\n  gap: 12px;\n}\n.rn-bank-row[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.rn-bank-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--rn-text-3);\n}\n.rn-bank-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--rn-text);\n  font-weight: 600;\n  text-align: right;\n}\n.rn-bank-row.highlight[_ngcontent-%COMP%] {\n  background: #f0fdf4;\n}\n.rn-bank-row.highlight[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--rn-green);\n  font-size: 15px;\n  font-weight: 800;\n}\n.rn-form-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n.rn-form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--rn-text);\n}\n.rn-form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   .req[_ngcontent-%COMP%] {\n  color: var(--rn-danger);\n}\n.rn-form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   .opt[_ngcontent-%COMP%] {\n  color: var(--rn-text-3);\n  font-weight: 400;\n}\n.rn-input[_ngcontent-%COMP%] {\n  padding: 10px 14px;\n  border: 1.5px solid #e5e7eb;\n  border-radius: var(--r);\n  font-size: 13px;\n  color: var(--rn-text);\n  outline: none;\n  font-family: inherit;\n  resize: vertical;\n  transition: var(--t);\n  background: white;\n  width: 100%;\n  box-sizing: border-box;\n}\n.rn-input[_ngcontent-%COMP%]:focus {\n  border-color: var(--rn-green-m);\n  box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.1);\n}\n.rn-field-error[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--rn-danger);\n  font-weight: 600;\n}\n.rn-hint[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--rn-text-3);\n}\n.rn-processing[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  min-height: 100vh;\n  gap: 24px;\n  text-align: center;\n  padding: 40px;\n}\n.rn-processing[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--rn-text);\n  margin: 0;\n}\n.rn-processing[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--rn-text-3);\n  margin: 0;\n}\n.rn-proc-rings[_ngcontent-%COMP%] {\n  position: relative;\n  width: 110px;\n  height: 110px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.rn-ring[_ngcontent-%COMP%] {\n  position: absolute;\n  border-radius: 50%;\n  border-style: solid;\n  border-color: transparent;\n}\n.rn-ring.r1[_ngcontent-%COMP%] {\n  width: 110px;\n  height: 110px;\n  border-width: 4px;\n  border-top-color: var(--rn-green-m);\n  animation: _ngcontent-%COMP%_spin 1s linear infinite;\n}\n.rn-ring.r2[_ngcontent-%COMP%] {\n  width: 80px;\n  height: 80px;\n  border-width: 3px;\n  border-top-color: #86efac;\n  animation: _ngcontent-%COMP%_spin 0.7s linear infinite reverse;\n}\n.rn-proc-icon[_ngcontent-%COMP%] {\n  font-size: 30px;\n  color: var(--rn-green);\n  animation: _ngcontent-%COMP%_spin 2s linear infinite;\n}\n.rn-success-shell[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n  padding: 28px 20px 36px;\n  flex: 1;\n}\n.rn-success-header[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  gap: 8px;\n}\n.rn-success-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--rn-text);\n  margin: 0;\n}\n.rn-success-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--rn-text-3);\n  line-height: 1.5;\n  max-width: 300px;\n  margin: 0;\n}\n.rn-success-check[_ngcontent-%COMP%] {\n  font-size: 68px;\n  color: var(--rn-green-m);\n  animation: _ngcontent-%COMP%_popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);\n}\n.rn-certificate[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: var(--r-lg);\n  border: 2px solid var(--rn-border);\n  overflow: hidden;\n  position: relative;\n  box-shadow: 0 8px 32px rgba(20, 83, 45, 0.1);\n}\n.rn-cert-watermark[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  font-size: 160px;\n  color: rgba(20, 83, 45, 0.03);\n  pointer-events: none;\n  line-height: 1;\n}\n.rn-cert-header[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 2px;\n  padding: 20px 20px 16px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--rn-green) 0%,\n      #166534 100%);\n  position: relative;\n}\n.rn-cert-org[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  color: #86efac;\n  text-transform: uppercase;\n  letter-spacing: 1px;\n}\n.rn-cert-title[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n  color: white;\n}\n.rn-cert-year[_ngcontent-%COMP%] {\n  font-size: 36px;\n  font-weight: 900;\n  color: rgba(255, 255, 255, 0.15);\n  position: absolute;\n  right: 16px;\n  top: 12px;\n  letter-spacing: -2px;\n}\n.rn-cert-body[_ngcontent-%COMP%] {\n  padding: 4px 0;\n  position: relative;\n  z-index: 1;\n}\n.rn-cert-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 10px 20px;\n  font-size: 12px;\n  border-bottom: 1px solid #f0fdf4;\n  gap: 12px;\n}\n.rn-cert-row[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.rn-cert-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--rn-text-3);\n  flex-shrink: 0;\n}\n.rn-cert-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--rn-text);\n  font-weight: 600;\n  text-align: right;\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.rn-cert-row[_ngcontent-%COMP%]   .cert-amount[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--rn-green);\n}\n.rn-cert-row[_ngcontent-%COMP%]   .mono[_ngcontent-%COMP%] {\n  font-family: "Courier New", monospace;\n  font-size: 11px;\n  color: var(--rn-blue-d);\n  letter-spacing: 0.5px;\n}\n.rn-cert-status[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  padding: 10px 20px;\n  background: var(--rn-amber-l);\n  color: #92400e;\n  font-size: 12px;\n  font-weight: 700;\n  border-top: 1px dashed #fcd34d;\n}\n.rn-cert-status[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 13px;\n}\n.rn-cert-status.paid[_ngcontent-%COMP%] {\n  background: var(--rn-green-l);\n  color: #14532d;\n  border-top-color: #86efac;\n  border-top-style: solid;\n}\n.rn-cert-footer[_ngcontent-%COMP%] {\n  padding: 12px 20px;\n  font-size: 11px;\n  color: var(--rn-text-3);\n  text-align: center;\n  line-height: 1.5;\n  background: #f9fafb;\n}\n.rn-cert-footer[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--rn-green);\n}\n.rn-success-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n}\n.rn-success-actions[_ngcontent-%COMP%]   .rn-btn-secondary[_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n}\n.rn-already-shell[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  min-height: 100vh;\n  gap: 16px;\n  padding: 40px 24px;\n  text-align: center;\n}\n.rn-already-shell[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--rn-text);\n  margin: 0;\n}\n.rn-already-shell[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--rn-text-3);\n  max-width: 300px;\n  line-height: 1.6;\n  margin: 0;\n}\n.rn-already-icon[_ngcontent-%COMP%] {\n  font-size: 80px;\n  animation: _ngcontent-%COMP%_popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);\n}\n.rn-already-icon.paid[_ngcontent-%COMP%] {\n  color: var(--rn-green-m);\n}\n.rn-already-icon.pending[_ngcontent-%COMP%] {\n  color: var(--rn-amber);\n}\n.rn-already-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  width: 100%;\n  max-width: 360px;\n  margin-top: 8px;\n}\n.mono[_ngcontent-%COMP%] {\n  font-family: "Courier New", monospace;\n}\n.spin[_ngcontent-%COMP%] {\n  display: inline-block;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@keyframes _ngcontent-%COMP%_popIn {\n  from {\n    transform: scale(0.3);\n    opacity: 0;\n  }\n  to {\n    transform: scale(1);\n    opacity: 1;\n  }\n}\n/*# sourceMappingURL=pay-dues.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PayDuesComponent, [{
    type: Component,
    args: [{ selector: "app-pay-dues", standalone: true, imports: [CommonModule, FormsModule, RouterModule], template: `<div class="renewal-shell">

  <!-- \u2500\u2500 Loading \u2500\u2500 -->
  <div class="rn-loading" *ngIf="isLoading">
    <div class="rn-spinner"></div>
    <p>Loading your membership\u2026</p>
  </div>

  <ng-container *ngIf="!isLoading">

    <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
         HEADER (all steps except success/already)
    \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
    <ng-container *ngIf="step !== 'success' && step !== 'already_paid' && step !== 'processing'">
      <div class="rn-header">
        <div class="rn-header-brand">
          <div class="rn-logo-pill">
            <i class="bi bi-capsule"></i>
            <span>PMS Pampanga</span>
          </div>
          <div class="rn-header-title">Membership Renewal {{ currentYear }}</div>
        </div>
        <div class="rn-header-amount">\u20B1{{ amount | number:'1.2-2' }}</div>
      </div>

      <!-- Stepper -->
      <div class="rn-stepper">
        <ng-container *ngFor="let s of steps; let i = index; let last = last">
          <div class="rn-step" [class.active]="i === stepperIndex" [class.done]="i < stepperIndex">
            <div class="rn-step-bubble">
              <i class="bi bi-check-lg" *ngIf="i < stepperIndex"></i>
              <span *ngIf="i >= stepperIndex">{{ i + 1 }}</span>
            </div>
            <span class="rn-step-label">{{ s.label }}</span>
          </div>
          <div class="rn-step-line" *ngIf="!last" [class.done]="i < stepperIndex"></div>
        </ng-container>
      </div>
    </ng-container>

    <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
         STEP 1 \u2014 SELECT METHOD
    \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
    <ng-container *ngIf="step === 'method'">
      <div class="rn-body">
        <div class="rn-section-title">
          <i class="bi bi-arrow-repeat"></i>
          Choose Your Payment Method
        </div>
        <p class="rn-section-sub">Select how you'd like to renew your {{ currentYear }} PMS membership.</p>

        <div class="rn-method-list">
          <button class="rn-method-card" [class.selected]="selectedMethod === 'gcash'"
                  (click)="selectMethod('gcash')">
            <div class="rn-method-icon gcash"><i class="bi bi-phone-fill"></i></div>
            <div class="rn-method-info">
              <div class="rn-method-name">GCash</div>
              <div class="rn-method-desc">Pay instantly via GCash wallet. Requires MPIN confirmation.</div>
            </div>
            <div class="rn-method-check" [class.visible]="selectedMethod === 'gcash'">
              <i class="bi bi-check-circle-fill"></i>
            </div>
          </button>

          <button class="rn-method-card" [class.selected]="selectedMethod === 'bank'"
                  (click)="selectMethod('bank')">
            <div class="rn-method-icon bank"><i class="bi bi-bank2"></i></div>
            <div class="rn-method-info">
              <div class="rn-method-name">Bank Transfer</div>
              <div class="rn-method-desc">BDO / UnionBank / Any bank. Submit reference number for verification.</div>
            </div>
            <div class="rn-method-check" [class.visible]="selectedMethod === 'bank'">
              <i class="bi bi-check-circle-fill"></i>
            </div>
          </button>

          <button class="rn-method-card" [class.selected]="selectedMethod === 'cash'"
                  (click)="selectMethod('cash')">
            <div class="rn-method-icon cash"><i class="bi bi-buildings-fill"></i></div>
            <div class="rn-method-info">
              <div class="rn-method-name">Pay at Office</div>
              <div class="rn-method-desc">Visit the PMS Secretariat Mon\u2013Fri, 8AM\u20135PM. Bring valid ID.</div>
            </div>
            <div class="rn-method-check" [class.visible]="selectedMethod === 'cash'">
              <i class="bi bi-check-circle-fill"></i>
            </div>
          </button>
        </div>

        <!-- Payment details info panel -->
        <div class="rn-pay-details" *ngIf="selectedMethod === 'gcash'">
          <div class="rn-pd-row"><i class="bi bi-info-circle"></i>
            Send to GCash number <strong>09XX-XXX-XXXX</strong> \u2014 Account: PMS Pampanga
          </div>
        </div>
        <div class="rn-pay-details" *ngIf="selectedMethod === 'bank'">
          <div class="rn-pd-row"><i class="bi bi-info-circle"></i>
            BDO Savings \xB7 <strong>Acc No: 0012-3456-7890</strong> \xB7 PMS Pampanga Chapter
          </div>
        </div>
        <div class="rn-pay-details warn" *ngIf="selectedMethod === 'cash'">
          <div class="rn-pd-row"><i class="bi bi-clock"></i>
            You will be registered as "pending" until the treasurer records your payment.
          </div>
        </div>

        <button class="rn-btn-primary" [disabled]="!selectedMethod" (click)="proceedToConfirm()">
          Continue <i class="bi bi-arrow-right"></i>
        </button>
      </div>
    </ng-container>

    <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
         STEP 2 \u2014 REVIEW & CONFIRM
    \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
    <ng-container *ngIf="step === 'confirm'">
      <div class="rn-body">
        <div class="rn-section-title"><i class="bi bi-file-earmark-text"></i> Renewal Summary</div>
        <p class="rn-section-sub">Review your renewal details before proceeding to payment.</p>

        <!-- Membership renewal card -->
        <div class="rn-review-card">
          <div class="rn-review-header">
            <div class="rn-review-badge">
              <i class="bi bi-patch-check-fill"></i> Membership Renewal
            </div>
            <div class="rn-review-year">{{ currentYear }}</div>
          </div>

          <div class="rn-review-member" *ngIf="memberName">
            <i class="bi bi-person-badge-fill"></i>
            <div>
              <div class="rn-review-member-name">{{ memberName }}, M.D.</div>
              <div class="rn-review-member-org">Pampanga Medical Society</div>
            </div>
          </div>

          <div class="rn-review-rows">
            <div class="rn-review-row">
              <span>Renewal Year</span>
              <strong>{{ currentYear }}</strong>
            </div>
            <div class="rn-review-row">
              <span>Membership Type</span>
              <strong>Regular Member</strong>
            </div>
            <div class="rn-review-row">
              <span>Payment Method</span>
              <strong><i class="bi" [ngClass]="methodIcon"></i> {{ methodLabel }}</strong>
            </div>
            <div class="rn-review-row highlight">
              <span>Annual Dues</span>
              <strong>\u20B1{{ amount | number:'1.2-2' }}</strong>
            </div>
          </div>
        </div>

        <div class="rn-terms-note">
          <i class="bi bi-shield-check"></i>
          By proceeding, you confirm payment of \u20B1{{ amount | number:'1.2-2' }} for your {{ currentYear }} PMS Pampanga membership renewal.
        </div>

        <div class="rn-btn-row">
          <button class="rn-btn-secondary" (click)="goBack()">
            <i class="bi bi-arrow-left"></i> Back
          </button>
          <button class="rn-btn-primary" (click)="proceedToPayment()">
            {{ selectedMethod === 'cash' ? 'Submit' : 'Proceed to Payment' }}
            <i class="bi bi-arrow-right"></i>
          </button>
        </div>
      </div>
    </ng-container>

    <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
         STEP 3a \u2014 GCASH MPIN
    \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
    <ng-container *ngIf="step === 'pin'">
      <div class="rn-body rn-pin-body">
        <div class="rn-pin-logo">
          <div class="rn-gc-circle"><span>G</span></div>
          <div class="rn-gc-label">GCash</div>
        </div>

        <p class="rn-pin-prompt">
          Enter your 6-digit MPIN to confirm payment of
          <strong>\u20B1{{ amount | number:'1.2-2' }}</strong>
          to PMS Pampanga
        </p>

        <div class="rn-dots">
          <div class="rn-dot" *ngFor="let d of pin; let i = index"
               [class.filled]="d !== ''"
               [class.active]="i === activePinIdx"></div>
        </div>
        <div class="rn-pin-error" *ngIf="pinError">{{ pinError }}</div>

        <div class="rn-keypad">
          <ng-container *ngFor="let k of keypad">
            <button class="rn-key" *ngIf="k !== ''"
                    (click)="k === '\u232B' ? backspace() : pressKey(k)"
                    [class.rn-key-back]="k === '\u232B'">{{ k }}</button>
            <div class="rn-key-empty" *ngIf="k === ''"></div>
          </ng-container>
        </div>

        <div class="rn-btn-row">
          <button class="rn-btn-secondary" (click)="goBack()">
            <i class="bi bi-arrow-left"></i> Back
          </button>
          <button class="rn-btn-primary" [disabled]="!pinFilled" (click)="submitPin()">
            <i class="bi bi-lock-fill"></i> Confirm Payment
          </button>
        </div>
      </div>
    </ng-container>

    <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
         STEP 3b \u2014 BANK TRANSFER FORM
    \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
    <ng-container *ngIf="step === 'bank_form'">
      <div class="rn-body">
        <div class="rn-section-title"><i class="bi bi-bank2"></i> Bank Transfer Details</div>
        <p class="rn-section-sub">Transfer \u20B1500.00 to the account below, then enter your reference number.</p>

        <div class="rn-bank-info-card">
          <div class="rn-bank-row"><span>Bank</span><strong>BDO Unibank</strong></div>
          <div class="rn-bank-row"><span>Account Name</span><strong>PMS Pampanga Chapter</strong></div>
          <div class="rn-bank-row"><span>Account No.</span><strong class="mono">0012-3456-7890</strong></div>
          <div class="rn-bank-row highlight"><span>Amount</span><strong>\u20B1500.00</strong></div>
        </div>

        <div class="rn-form-group">
          <label>Transaction / Reference Number <span class="req">*</span></label>
          <input type="text" class="rn-input" placeholder="e.g. 202505191234567"
                 [(ngModel)]="bankRef" (input)="bankRefError = ''">
          <span class="rn-field-error" *ngIf="bankRefError">{{ bankRefError }}</span>
          <small class="rn-hint">Found in your banking app receipt or SMS confirmation.</small>
        </div>

        <div class="rn-form-group">
          <label>Notes <span class="opt">(optional)</span></label>
          <textarea class="rn-input" rows="2"
                    placeholder="Additional remarks\u2026"
                    [(ngModel)]="bankNotes"></textarea>
        </div>

        <div class="rn-btn-row">
          <button class="rn-btn-secondary" (click)="goBack()">
            <i class="bi bi-arrow-left"></i> Back
          </button>
          <button class="rn-btn-primary" (click)="submitBankTransfer()" [disabled]="isSubmitting">
            <i class="bi" [ngClass]="isSubmitting ? 'bi-arrow-clockwise spin' : 'bi-send-fill'"></i>
            {{ isSubmitting ? 'Submitting\u2026' : 'Submit Payment' }}
          </button>
        </div>
      </div>
    </ng-container>

    <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
         STEP 4 \u2014 PROCESSING
    \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
    <ng-container *ngIf="step === 'processing'">
      <div class="rn-processing">
        <div class="rn-proc-rings">
          <div class="rn-ring r1"></div>
          <div class="rn-ring r2"></div>
          <div class="rn-proc-icon"><i class="bi bi-arrow-repeat"></i></div>
        </div>
        <h2>Processing Renewal\u2026</h2>
        <p>Please wait, do not close this page.</p>
      </div>
    </ng-container>

    <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
         STEP 5 \u2014 SUCCESS (Renewal Certificate)
    \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
    <ng-container *ngIf="step === 'success'">
      <div class="rn-success-shell">

        <div class="rn-success-header">
          <div class="rn-success-check">
            <i class="bi bi-patch-check-fill"></i>
          </div>
          <h1>Membership Renewed!</h1>
          <p>Your {{ currentYear }} PMS membership is now <strong>active</strong>. Payment has been recorded.</p>
        </div>

        <!-- Certificate card -->
        <div class="rn-certificate">
          <div class="rn-cert-watermark"><i class="bi bi-capsule"></i></div>
          <div class="rn-cert-header">
            <div class="rn-cert-org">Pampanga Medical Society</div>
            <div class="rn-cert-title">Membership Renewal Receipt</div>
            <div class="rn-cert-year">{{ currentYear }}</div>
          </div>

          <div class="rn-cert-body">
            <div class="rn-cert-row" *ngIf="memberName">
              <span>Member</span>
              <strong>{{ memberName }}, M.D.</strong>
            </div>
            <div class="rn-cert-row">
              <span>Renewal Year</span>
              <strong>{{ currentYear }}</strong>
            </div>
            <div class="rn-cert-row">
              <span>Amount Paid</span>
              <strong class="cert-amount">\u20B1{{ amount | number:'1.2-2' }}</strong>
            </div>
            <div class="rn-cert-row">
              <span>Payment Method</span>
              <strong><i class="bi" [ngClass]="methodIcon"></i> {{ methodLabel }}</strong>
            </div>
            <div class="rn-cert-row">
              <span>Reference No.</span>
              <strong class="mono">{{ referenceNo }}</strong>
            </div>
            <div class="rn-cert-row">
              <span>Submitted</span>
              <strong>{{ transactionDate | date:'MMM d, yyyy \xB7 h:mm a' }}</strong>
            </div>
          </div>

          <div class="rn-cert-status paid">
            <i class="bi bi-patch-check-fill"></i>
            Payment Successful \u2014 Membership Active
          </div>

          <div class="rn-cert-footer">
            This transaction has been posted to <strong>Accounting \u2192 Transaction History</strong>
            and your membership status is now <strong>Active</strong>.
          </div>
        </div>

        <div class="rn-success-actions">
          <button class="rn-btn-secondary" (click)="viewStatus()">
            <i class="bi bi-journal-text"></i> View in Accounting
          </button>
          <button class="rn-btn-primary" (click)="goHome()">
            <i class="bi bi-house-fill"></i> Go to Dashboard
          </button>
        </div>
      </div>
    </ng-container>

    <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
         ALREADY PAID / PENDING
    \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
    <ng-container *ngIf="step === 'already_paid'">
      <div class="rn-already-shell">
        <div class="rn-already-icon"
             [class.paid]="duesStatus === 'paid'"
             [class.pending]="duesStatus === 'pending'">
          <i class="bi" [ngClass]="{
            'bi-patch-check-fill': duesStatus === 'paid',
            'bi-hourglass-split':  duesStatus === 'pending'
          }"></i>
        </div>
        <h2>{{ duesStatus === 'paid' ? 'Already Renewed' : 'Renewal Pending' }}</h2>
        <p *ngIf="duesStatus === 'paid'">
          Your {{ currentYear }} membership has already been paid and verified. No further action is needed.
        </p>
        <p *ngIf="duesStatus === 'pending'">
          Your renewal payment is under review. The admin will verify it within 1\u20132 business days.
        </p>
        <div class="rn-already-actions">
          <button class="rn-btn-secondary" (click)="viewStatus()">
            <i class="bi bi-journal-text"></i> View in Accounting
          </button>
          <button class="rn-btn-primary" (click)="goHome()">
            <i class="bi bi-house-fill"></i> Go Home
          </button>
        </div>
      </div>
    </ng-container>

  </ng-container>
</div>
`, styles: ['/* src/app/pages/pay-dues/pay-dues.component.scss */\n:host {\n  --rn-green: #14532d;\n  --rn-green-m: #16a34a;\n  --rn-green-l: #dcfce7;\n  --rn-blue: #0ea5e9;\n  --rn-blue-d: #0284c7;\n  --rn-blue-l: #e0f2fe;\n  --rn-amber: #d97706;\n  --rn-amber-l: #fef3c7;\n  --rn-navy: #1e3a5f;\n  --rn-bg: #f0fdf4;\n  --rn-card: #ffffff;\n  --rn-border: #d1fae5;\n  --rn-text: #0f2018;\n  --rn-text-2: #374151;\n  --rn-text-3: #9ca3af;\n  --rn-danger: #dc2626;\n  --r: 14px;\n  --r-lg: 20px;\n  --t: 200ms ease;\n}\n.renewal-shell {\n  min-height: 100vh;\n  background: var(--rn-bg);\n  display: flex;\n  flex-direction: column;\n  max-width: 480px;\n  margin: 0 auto;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n}\n.rn-loading {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  min-height: 100vh;\n  gap: 16px;\n  color: var(--rn-text-3);\n  font-size: 13px;\n}\n.rn-spinner {\n  width: 40px;\n  height: 40px;\n  border: 3px solid var(--rn-border);\n  border-top-color: var(--rn-green-m);\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n}\n.rn-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 18px 24px 14px;\n  background: var(--rn-green);\n  color: white;\n  gap: 12px;\n}\n.rn-header-brand {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n}\n.rn-logo-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  background: rgba(255, 255, 255, 0.15);\n  border-radius: 20px;\n  padding: 3px 10px;\n  font-size: 11px;\n  font-weight: 700;\n  color: rgba(255, 255, 255, 0.9);\n  width: fit-content;\n}\n.rn-logo-pill i {\n  font-size: 12px;\n}\n.rn-header-title {\n  font-size: 17px;\n  font-weight: 800;\n  color: white;\n  letter-spacing: -0.3px;\n}\n.rn-header-amount {\n  font-size: 22px;\n  font-weight: 900;\n  color: #86efac;\n  letter-spacing: -0.5px;\n  white-space: nowrap;\n}\n.rn-stepper {\n  display: flex;\n  align-items: center;\n  padding: 16px 24px;\n  background: var(--rn-green);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.1);\n  gap: 0;\n}\n.rn-step {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 5px;\n  flex-shrink: 0;\n}\n.rn-step .rn-step-bubble {\n  width: 30px;\n  height: 30px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 12px;\n  font-weight: 800;\n  background: rgba(255, 255, 255, 0.15);\n  color: rgba(255, 255, 255, 0.5);\n  border: 2px solid rgba(255, 255, 255, 0.2);\n  transition: var(--t);\n}\n.rn-step .rn-step-label {\n  font-size: 10px;\n  font-weight: 600;\n  color: rgba(255, 255, 255, 0.4);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  transition: var(--t);\n}\n.rn-step.done .rn-step-bubble {\n  background: var(--rn-green-m);\n  border-color: var(--rn-green-m);\n  color: white;\n}\n.rn-step.done .rn-step-label {\n  color: rgba(255, 255, 255, 0.7);\n}\n.rn-step.active .rn-step-bubble {\n  background: white;\n  border-color: white;\n  color: var(--rn-green);\n  box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.2);\n}\n.rn-step.active .rn-step-label {\n  color: white;\n  font-weight: 700;\n}\n.rn-step-line {\n  flex: 1;\n  height: 2px;\n  background: rgba(255, 255, 255, 0.15);\n  margin: 0 6px;\n  margin-bottom: 15px;\n  transition: var(--t);\n}\n.rn-step-line.done {\n  background: var(--rn-green-m);\n}\n.rn-body {\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n  padding: 24px;\n  flex: 1;\n}\n.rn-section-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--rn-text);\n}\n.rn-section-title i {\n  color: var(--rn-green-m);\n  font-size: 17px;\n}\n.rn-section-sub {\n  font-size: 13px;\n  color: var(--rn-text-3);\n  margin: -10px 0 0;\n  line-height: 1.5;\n}\n.rn-method-list {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.rn-method-card {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 16px 18px;\n  background: var(--rn-card);\n  border: 2px solid var(--rn-border);\n  border-radius: var(--r);\n  cursor: pointer;\n  text-align: left;\n  transition: var(--t);\n  width: 100%;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n}\n.rn-method-card:hover {\n  border-color: var(--rn-green-m);\n  box-shadow: 0 4px 12px rgba(22, 163, 74, 0.1);\n}\n.rn-method-card.selected {\n  border-color: var(--rn-green-m);\n  background: #f0fdf4;\n  box-shadow: 0 0 0 4px rgba(22, 163, 74, 0.08);\n}\n.rn-method-icon {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  flex-shrink: 0;\n}\n.rn-method-icon.gcash {\n  background: #e0f2fe;\n  color: #0284c7;\n}\n.rn-method-icon.bank {\n  background: #eff6ff;\n  color: #1d4ed8;\n}\n.rn-method-icon.cash {\n  background: #fef3c7;\n  color: #d97706;\n}\n.rn-method-info {\n  flex: 1;\n  min-width: 0;\n}\n.rn-method-info .rn-method-name {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--rn-text);\n  margin-bottom: 2px;\n}\n.rn-method-info .rn-method-desc {\n  font-size: 11px;\n  color: var(--rn-text-3);\n  line-height: 1.4;\n}\n.rn-method-check {\n  font-size: 22px;\n  color: var(--rn-green-m);\n  opacity: 0;\n  transform: scale(0.7);\n  transition: var(--t);\n}\n.rn-method-check.visible {\n  opacity: 1;\n  transform: scale(1);\n}\n.rn-pay-details {\n  background: var(--rn-blue-l);\n  border: 1px solid #bae6fd;\n  border-radius: var(--r);\n  padding: 12px 16px;\n}\n.rn-pay-details.warn {\n  background: var(--rn-amber-l);\n  border-color: #fcd34d;\n}\n.rn-pay-details .rn-pd-row {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  font-size: 12px;\n  color: var(--rn-navy);\n  line-height: 1.5;\n}\n.rn-pay-details .rn-pd-row i {\n  color: var(--rn-blue);\n  margin-top: 1px;\n  flex-shrink: 0;\n}\n.rn-pay-details .rn-pd-row strong {\n  color: var(--rn-navy);\n}\n.rn-pay-details.warn .rn-pd-row {\n  color: #78350f;\n}\n.rn-pay-details.warn .rn-pd-row i {\n  color: var(--rn-amber);\n}\n.rn-btn-primary {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 14px 24px;\n  background: var(--rn-green);\n  color: white;\n  border: none;\n  border-radius: var(--r);\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n  flex: 1;\n}\n.rn-btn-primary:hover:not(:disabled) {\n  background: #0f3d22;\n  transform: translateY(-1px);\n  box-shadow: 0 4px 12px rgba(20, 83, 45, 0.25);\n}\n.rn-btn-primary:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n  transform: none;\n}\n.rn-btn-primary i {\n  font-size: 15px;\n}\n.rn-btn-secondary {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 14px 20px;\n  background: transparent;\n  color: var(--rn-text-2);\n  border: 2px solid var(--rn-border);\n  border-radius: var(--r);\n  font-size: 14px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: var(--t);\n  flex-shrink: 0;\n}\n.rn-btn-secondary:hover {\n  background: #f9fafb;\n  border-color: #9ca3af;\n}\n.rn-btn-secondary i {\n  font-size: 14px;\n}\n.rn-btn-row {\n  display: flex;\n  gap: 10px;\n  margin-top: 4px;\n}\n.rn-review-card {\n  background: var(--rn-card);\n  border-radius: var(--r-lg);\n  border: 1px solid var(--rn-border);\n  overflow: hidden;\n  box-shadow: 0 4px 16px rgba(20, 83, 45, 0.06);\n}\n.rn-review-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 16px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--rn-green) 0%,\n      #166534 100%);\n  color: white;\n}\n.rn-review-badge {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 700;\n  color: #86efac;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.rn-review-badge i {\n  font-size: 14px;\n}\n.rn-review-year {\n  font-size: 28px;\n  font-weight: 900;\n  color: white;\n  letter-spacing: -1px;\n}\n.rn-review-member {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 20px;\n  border-bottom: 1px solid var(--rn-border);\n  background: #f0fdf4;\n}\n.rn-review-member i {\n  font-size: 22px;\n  color: var(--rn-green-m);\n}\n.rn-review-member .rn-review-member-name {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--rn-text);\n}\n.rn-review-member .rn-review-member-org {\n  font-size: 11px;\n  color: var(--rn-text-3);\n}\n.rn-review-rows {\n  padding: 4px 0;\n}\n.rn-review-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 11px 20px;\n  font-size: 13px;\n  border-bottom: 1px solid #f0fdf4;\n  gap: 12px;\n}\n.rn-review-row:last-child {\n  border-bottom: none;\n}\n.rn-review-row span {\n  color: var(--rn-text-3);\n  flex-shrink: 0;\n}\n.rn-review-row strong {\n  color: var(--rn-text);\n  font-weight: 600;\n  text-align: right;\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.rn-review-row.highlight {\n  background: #f0fdf4;\n}\n.rn-review-row.highlight span {\n  font-weight: 700;\n  color: var(--rn-text);\n}\n.rn-review-row.highlight strong {\n  font-size: 17px;\n  font-weight: 800;\n  color: var(--rn-green);\n}\n.rn-terms-note {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  font-size: 11px;\n  color: var(--rn-text-3);\n  line-height: 1.5;\n}\n.rn-terms-note i {\n  color: var(--rn-green-m);\n  font-size: 13px;\n  margin-top: 1px;\n  flex-shrink: 0;\n}\n.rn-pin-body {\n  align-items: center;\n}\n.rn-pin-logo {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n}\n.rn-gc-circle {\n  width: 80px;\n  height: 80px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      #0ea5e9,\n      #0284c7);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 8px 24px rgba(14, 165, 233, 0.35);\n}\n.rn-gc-circle span {\n  font-size: 40px;\n  font-weight: 900;\n  color: white;\n  font-style: italic;\n}\n.rn-gc-label {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--rn-blue-d);\n  letter-spacing: 1px;\n}\n.rn-pin-prompt {\n  font-size: 14px;\n  color: var(--rn-text-2);\n  text-align: center;\n  line-height: 1.6;\n  max-width: 300px;\n}\n.rn-pin-prompt strong {\n  color: var(--rn-text);\n  font-weight: 700;\n}\n.rn-dots {\n  display: flex;\n  gap: 14px;\n}\n.rn-dot {\n  width: 18px;\n  height: 18px;\n  border-radius: 50%;\n  border: 2px solid #d1d5db;\n  background: white;\n  transition: var(--t);\n}\n.rn-dot.filled {\n  background: var(--rn-blue);\n  border-color: var(--rn-blue);\n  transform: scale(1.1);\n}\n.rn-dot.active:not(.filled) {\n  border-color: var(--rn-blue);\n  box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.2);\n}\n.rn-pin-error {\n  font-size: 12px;\n  color: var(--rn-danger);\n  font-weight: 600;\n}\n.rn-keypad {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 10px;\n  width: 100%;\n  max-width: 300px;\n}\n.rn-key {\n  aspect-ratio: 1.5;\n  background: white;\n  border: 1.5px solid #e5e7eb;\n  border-radius: var(--r);\n  font-size: 20px;\n  font-weight: 700;\n  color: var(--rn-text);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.04);\n}\n.rn-key:hover {\n  background: var(--rn-blue-l);\n  border-color: var(--rn-blue);\n  color: var(--rn-blue-d);\n}\n.rn-key:active {\n  transform: scale(0.95);\n}\n.rn-key.rn-key-back {\n  font-size: 18px;\n  color: var(--rn-text-3);\n}\n.rn-key.rn-key-back:hover {\n  color: var(--rn-danger);\n  border-color: var(--rn-danger);\n  background: #fef2f2;\n}\n.rn-key-empty {\n  aspect-ratio: 1.5;\n}\n.rn-bank-info-card {\n  background: var(--rn-card);\n  border: 1px solid var(--rn-border);\n  border-radius: var(--r);\n  overflow: hidden;\n}\n.rn-bank-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 10px 16px;\n  font-size: 12px;\n  border-bottom: 1px solid var(--rn-border);\n  gap: 12px;\n}\n.rn-bank-row:last-child {\n  border-bottom: none;\n}\n.rn-bank-row span {\n  color: var(--rn-text-3);\n}\n.rn-bank-row strong {\n  color: var(--rn-text);\n  font-weight: 600;\n  text-align: right;\n}\n.rn-bank-row.highlight {\n  background: #f0fdf4;\n}\n.rn-bank-row.highlight strong {\n  color: var(--rn-green);\n  font-size: 15px;\n  font-weight: 800;\n}\n.rn-form-group {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n.rn-form-group label {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--rn-text);\n}\n.rn-form-group label .req {\n  color: var(--rn-danger);\n}\n.rn-form-group label .opt {\n  color: var(--rn-text-3);\n  font-weight: 400;\n}\n.rn-input {\n  padding: 10px 14px;\n  border: 1.5px solid #e5e7eb;\n  border-radius: var(--r);\n  font-size: 13px;\n  color: var(--rn-text);\n  outline: none;\n  font-family: inherit;\n  resize: vertical;\n  transition: var(--t);\n  background: white;\n  width: 100%;\n  box-sizing: border-box;\n}\n.rn-input:focus {\n  border-color: var(--rn-green-m);\n  box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.1);\n}\n.rn-field-error {\n  font-size: 11px;\n  color: var(--rn-danger);\n  font-weight: 600;\n}\n.rn-hint {\n  font-size: 11px;\n  color: var(--rn-text-3);\n}\n.rn-processing {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  min-height: 100vh;\n  gap: 24px;\n  text-align: center;\n  padding: 40px;\n}\n.rn-processing h2 {\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--rn-text);\n  margin: 0;\n}\n.rn-processing p {\n  font-size: 13px;\n  color: var(--rn-text-3);\n  margin: 0;\n}\n.rn-proc-rings {\n  position: relative;\n  width: 110px;\n  height: 110px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.rn-ring {\n  position: absolute;\n  border-radius: 50%;\n  border-style: solid;\n  border-color: transparent;\n}\n.rn-ring.r1 {\n  width: 110px;\n  height: 110px;\n  border-width: 4px;\n  border-top-color: var(--rn-green-m);\n  animation: spin 1s linear infinite;\n}\n.rn-ring.r2 {\n  width: 80px;\n  height: 80px;\n  border-width: 3px;\n  border-top-color: #86efac;\n  animation: spin 0.7s linear infinite reverse;\n}\n.rn-proc-icon {\n  font-size: 30px;\n  color: var(--rn-green);\n  animation: spin 2s linear infinite;\n}\n.rn-success-shell {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n  padding: 28px 20px 36px;\n  flex: 1;\n}\n.rn-success-header {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  gap: 8px;\n}\n.rn-success-header h1 {\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--rn-text);\n  margin: 0;\n}\n.rn-success-header p {\n  font-size: 13px;\n  color: var(--rn-text-3);\n  line-height: 1.5;\n  max-width: 300px;\n  margin: 0;\n}\n.rn-success-check {\n  font-size: 68px;\n  color: var(--rn-green-m);\n  animation: popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);\n}\n.rn-certificate {\n  background: white;\n  border-radius: var(--r-lg);\n  border: 2px solid var(--rn-border);\n  overflow: hidden;\n  position: relative;\n  box-shadow: 0 8px 32px rgba(20, 83, 45, 0.1);\n}\n.rn-cert-watermark {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  font-size: 160px;\n  color: rgba(20, 83, 45, 0.03);\n  pointer-events: none;\n  line-height: 1;\n}\n.rn-cert-header {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 2px;\n  padding: 20px 20px 16px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--rn-green) 0%,\n      #166534 100%);\n  position: relative;\n}\n.rn-cert-org {\n  font-size: 11px;\n  font-weight: 700;\n  color: #86efac;\n  text-transform: uppercase;\n  letter-spacing: 1px;\n}\n.rn-cert-title {\n  font-size: 16px;\n  font-weight: 800;\n  color: white;\n}\n.rn-cert-year {\n  font-size: 36px;\n  font-weight: 900;\n  color: rgba(255, 255, 255, 0.15);\n  position: absolute;\n  right: 16px;\n  top: 12px;\n  letter-spacing: -2px;\n}\n.rn-cert-body {\n  padding: 4px 0;\n  position: relative;\n  z-index: 1;\n}\n.rn-cert-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 10px 20px;\n  font-size: 12px;\n  border-bottom: 1px solid #f0fdf4;\n  gap: 12px;\n}\n.rn-cert-row:last-child {\n  border-bottom: none;\n}\n.rn-cert-row span {\n  color: var(--rn-text-3);\n  flex-shrink: 0;\n}\n.rn-cert-row strong {\n  color: var(--rn-text);\n  font-weight: 600;\n  text-align: right;\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.rn-cert-row .cert-amount {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--rn-green);\n}\n.rn-cert-row .mono {\n  font-family: "Courier New", monospace;\n  font-size: 11px;\n  color: var(--rn-blue-d);\n  letter-spacing: 0.5px;\n}\n.rn-cert-status {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  padding: 10px 20px;\n  background: var(--rn-amber-l);\n  color: #92400e;\n  font-size: 12px;\n  font-weight: 700;\n  border-top: 1px dashed #fcd34d;\n}\n.rn-cert-status i {\n  font-size: 13px;\n}\n.rn-cert-status.paid {\n  background: var(--rn-green-l);\n  color: #14532d;\n  border-top-color: #86efac;\n  border-top-style: solid;\n}\n.rn-cert-footer {\n  padding: 12px 20px;\n  font-size: 11px;\n  color: var(--rn-text-3);\n  text-align: center;\n  line-height: 1.5;\n  background: #f9fafb;\n}\n.rn-cert-footer strong {\n  color: var(--rn-green);\n}\n.rn-success-actions {\n  display: flex;\n  gap: 10px;\n}\n.rn-success-actions .rn-btn-secondary {\n  flex: 0 0 auto;\n}\n.rn-already-shell {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  min-height: 100vh;\n  gap: 16px;\n  padding: 40px 24px;\n  text-align: center;\n}\n.rn-already-shell h2 {\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--rn-text);\n  margin: 0;\n}\n.rn-already-shell p {\n  font-size: 13px;\n  color: var(--rn-text-3);\n  max-width: 300px;\n  line-height: 1.6;\n  margin: 0;\n}\n.rn-already-icon {\n  font-size: 80px;\n  animation: popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);\n}\n.rn-already-icon.paid {\n  color: var(--rn-green-m);\n}\n.rn-already-icon.pending {\n  color: var(--rn-amber);\n}\n.rn-already-actions {\n  display: flex;\n  gap: 10px;\n  width: 100%;\n  max-width: 360px;\n  margin-top: 8px;\n}\n.mono {\n  font-family: "Courier New", monospace;\n}\n.spin {\n  display: inline-block;\n  animation: spin 0.8s linear infinite;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@keyframes popIn {\n  from {\n    transform: scale(0.3);\n    opacity: 0;\n  }\n  to {\n    transform: scale(1);\n    opacity: 1;\n  }\n}\n/*# sourceMappingURL=pay-dues.component.css.map */\n'] }]
  }], () => [{ type: DuesService }, { type: ProfileService }, { type: Router }, { type: ToastService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PayDuesComponent, { className: "PayDuesComponent", filePath: "app/pages/pay-dues/pay-dues.component.ts", lineNumber: 19 });
})();
export {
  PayDuesComponent
};
//# sourceMappingURL=chunk-M7GUKZKD.js.map
