import {
  CertificateService
} from "./chunk-TDWUS6AA.js";
import {
  ActivatedRoute
} from "./chunk-P42OOR57.js";
import "./chunk-ISJUEPJY.js";
import "./chunk-OZNHZY64.js";
import {
  CommonModule,
  Component,
  DatePipe,
  NgClass,
  NgForOf,
  NgIf,
  TitleCasePipe,
  ViewChildren,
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
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-NHDL425O.js";
import "./chunk-YP43Q66R.js";

// src/app/pages/cert-verify/cert-verify.component.ts
var _c0 = ["pinInput"];
function CertVerifyComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275element(1, "div", 6);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Loading certificate...");
    \u0275\u0275elementEnd()();
  }
}
function CertVerifyComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 8)(2, "span", 9);
    \u0275\u0275text(3, "Pampanga Medical Society");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h2", 10);
    \u0275\u0275text(5, "Certificate Verification");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 11)(7, "div", 12);
    \u0275\u0275element(8, "i", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "h2");
    \u0275\u0275text(10, "Verification Failed");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 14);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "a", 15);
    \u0275\u0275element(14, "i", 16);
    \u0275\u0275text(15, " Return Home");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 17);
    \u0275\u0275element(17, "i", 18);
    \u0275\u0275text(18, " Powered by PMS Digital Verification ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate(ctx_r0.errorMsg);
  }
}
function CertVerifyComponent_div_3_div_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34);
    \u0275\u0275element(1, "i", 35);
    \u0275\u0275elementStart(2, "div")(3, "strong");
    \u0275\u0275text(4, "Temporarily Locked");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Too many failed PIN attempts. Please try again later.");
    \u0275\u0275elementEnd()()();
  }
}
function CertVerifyComponent_div_3_div_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 36)(1, "p", 37);
    \u0275\u0275element(2, "i", 38);
    \u0275\u0275text(3, " Enter the last 4 digits of your PRC license to verify ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 39);
    \u0275\u0275listener("click", function CertVerifyComponent_div_3_div_39_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.goToPin());
    });
    \u0275\u0275element(5, "i", 18);
    \u0275\u0275text(6, " Enter PIN to Verify ");
    \u0275\u0275elementEnd()();
  }
}
function CertVerifyComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 8)(2, "span", 9);
    \u0275\u0275text(3, "Pampanga Medical Society");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h2", 10);
    \u0275\u0275text(5, "Certificate Verification");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 19);
    \u0275\u0275text(7, "Enter your PIN to access this certificate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 20)(9, "span", 21);
    \u0275\u0275element(10, "i", 22);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 23);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 24)(15, "div", 25)(16, "span", 26);
    \u0275\u0275text(17, "Certificate Holder");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 27);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 25)(21, "span", 26);
    \u0275\u0275text(22, "Certificate No.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 28);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 25)(26, "span", 26);
    \u0275\u0275text(27, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "span", 29);
    \u0275\u0275element(29, "i", 30);
    \u0275\u0275text(30);
    \u0275\u0275pipe(31, "titlecase");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 25)(33, "span", 26);
    \u0275\u0275text(34, "Issue Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "span", 31);
    \u0275\u0275text(36);
    \u0275\u0275pipe(37, "date");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(38, CertVerifyComponent_div_3_div_38_Template, 7, 0, "div", 32)(39, CertVerifyComponent_div_3_div_39_Template, 7, 0, "div", 33);
    \u0275\u0275elementStart(40, "div", 17);
    \u0275\u0275element(41, "i", 18);
    \u0275\u0275text(42, " Powered by PMS Digital Verification ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275property("ngClass", "type-" + (ctx_r0.preview.type || ""));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.typelabel(ctx_r0.preview.type), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.preview.title);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.preview.masked_name);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.preview.masked_cert_no);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", ctx_r0.preview.status);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(31, 10, ctx_r0.preview.status), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(37, 12, ctx_r0.preview.issue_date, "MMMM d, yyyy"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r0.preview.is_locked);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.preview.is_locked);
  }
}
function CertVerifyComponent_div_4_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53)(1, "span", 54);
    \u0275\u0275text(2, "Verifying:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.preview.title);
  }
}
function CertVerifyComponent_div_4_input_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 55, 0);
    \u0275\u0275listener("keydown", function CertVerifyComponent_div_4_input_10_Template_input_keydown_0_listener($event) {
      const i_r5 = \u0275\u0275restoreView(_r4).index;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.onPinKeydown($event, i_r5));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r6 = ctx.$implicit;
    \u0275\u0275classProp("filled", d_r6 !== "");
    \u0275\u0275property("value", d_r6);
  }
}
function CertVerifyComponent_div_4_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 56);
    \u0275\u0275element(1, "i", 57);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.pinError, " ");
  }
}
function CertVerifyComponent_div_4_span_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 58);
  }
}
function CertVerifyComponent_div_4_i_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 59);
  }
}
function CertVerifyComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 40)(1, "div", 8)(2, "span", 9);
    \u0275\u0275text(3, "Pampanga Medical Society");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h2", 10);
    \u0275\u0275text(5, "Enter PIN");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 19);
    \u0275\u0275text(7, "Last 4 digits of your PRC License Number");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, CertVerifyComponent_div_4_div_8_Template, 5, 1, "div", 41);
    \u0275\u0275elementStart(9, "div", 42);
    \u0275\u0275listener("paste", function CertVerifyComponent_div_4_Template_div_paste_9_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onPinPaste($event));
    });
    \u0275\u0275template(10, CertVerifyComponent_div_4_input_10_Template, 2, 3, "input", 43);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, CertVerifyComponent_div_4_div_11_Template, 3, 1, "div", 44);
    \u0275\u0275elementStart(12, "p", 45);
    \u0275\u0275element(13, "i", 46);
    \u0275\u0275text(14, " This is the last 4 digits of the PRC license number on file. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 47)(16, "button", 48);
    \u0275\u0275listener("click", function CertVerifyComponent_div_4_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.backToPreview());
    });
    \u0275\u0275element(17, "i", 49);
    \u0275\u0275text(18, " Back ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "button", 50);
    \u0275\u0275listener("click", function CertVerifyComponent_div_4_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.submitPin());
    });
    \u0275\u0275template(20, CertVerifyComponent_div_4_span_20_Template, 1, 0, "span", 51)(21, CertVerifyComponent_div_4_i_21_Template, 1, 0, "i", 52);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 17);
    \u0275\u0275element(24, "i", 18);
    \u0275\u0275text(25, " Powered by PMS Digital Verification ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275property("ngIf", ctx_r0.preview);
    \u0275\u0275advance();
    \u0275\u0275classProp("shake", ctx_r0.pinShake);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.pinDigits);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.pinError);
    \u0275\u0275advance(8);
    \u0275\u0275property("disabled", !ctx_r0.pinComplete || ctx_r0.isSubmittingPin);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.isSubmittingPin);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.isSubmittingPin);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.isSubmittingPin ? "Verifying..." : "Verify", " ");
  }
}
function CertVerifyComponent_div_5_div_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25)(1, "span", 26);
    \u0275\u0275text(2, "Expiry Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 31);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 1, ctx_r0.fullCert.expiry_date, "MMMM d, yyyy"));
  }
}
function CertVerifyComponent_div_5_div_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25)(1, "span", 26);
    \u0275\u0275text(2, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 31);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.fullCert.email);
  }
}
function CertVerifyComponent_div_5_div_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25)(1, "span", 26);
    \u0275\u0275text(2, "Membership ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 31);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.fullCert.membership_id);
  }
}
function CertVerifyComponent_div_5_div_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 73)(1, "span", 26);
    \u0275\u0275text(2, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.fullCert.description);
  }
}
function CertVerifyComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 60);
    \u0275\u0275element(2, "i", 22);
    \u0275\u0275text(3, " Certificate Verified - Authentic ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 61)(5, "span", 21);
    \u0275\u0275element(6, "i", 22);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 62);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 63);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 24)(13, "div", 25)(14, "span", 26);
    \u0275\u0275text(15, "Certificate No.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 28);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 25)(19, "span", 26);
    \u0275\u0275text(20, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span", 29);
    \u0275\u0275element(22, "i", 30);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "titlecase");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 25)(26, "span", 26);
    \u0275\u0275text(27, "Issue Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "span", 31);
    \u0275\u0275text(29);
    \u0275\u0275pipe(30, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(31, CertVerifyComponent_div_5_div_31_Template, 6, 4, "div", 64)(32, CertVerifyComponent_div_5_div_32_Template, 5, 1, "div", 64)(33, CertVerifyComponent_div_5_div_33_Template, 5, 1, "div", 64);
    \u0275\u0275elementEnd();
    \u0275\u0275template(34, CertVerifyComponent_div_5_div_34_Template, 5, 1, "div", 65);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "p", 66);
    \u0275\u0275element(36, "i", 67);
    \u0275\u0275text(37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "div", 68)(39, "button", 69);
    \u0275\u0275listener("click", function CertVerifyComponent_div_5_Template_button_click_39_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.downloadCert());
    });
    \u0275\u0275element(40, "i", 70);
    \u0275\u0275text(41, " Download / Print ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "button", 71);
    \u0275\u0275listener("click", function CertVerifyComponent_div_5_Template_button_click_42_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.verifyAgain());
    });
    \u0275\u0275element(43, "i", 72);
    \u0275\u0275text(44, " Verify Again ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "div", 17);
    \u0275\u0275element(46, "i", 18);
    \u0275\u0275text(47, " Powered by PMS Digital Verification ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("ngClass", "type-" + (ctx_r0.fullCert.type || ""));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.typelabel(ctx_r0.fullCert.type), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.fullCert.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.fullCert.member_name);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.fullCert.certificate_no);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", ctx_r0.fullCert.status);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(24, 13, ctx_r0.fullCert.status), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(30, 15, ctx_r0.fullCert.issue_date, "MMMM d, yyyy"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r0.fullCert.expiry_date);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.fullCert.email);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.fullCert.membership_id);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.fullCert.description);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" Session valid for ", ctx_r0.sessionMinutes(), " minutes ");
  }
}
function CertVerifyComponent_div_6_div_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25)(1, "span", 26);
    \u0275\u0275text(2, "Event / Issue Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 31);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 1, ctx_r0.fullCert.event_date || ctx_r0.fullCert.issue_date, "MMMM d, yyyy"));
  }
}
function CertVerifyComponent_div_6_div_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25)(1, "span", 26);
    \u0275\u0275text(2, "Venue");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 31);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.fullCert.venue);
  }
}
function CertVerifyComponent_div_6_div_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25)(1, "span", 26);
    \u0275\u0275text(2, "CPD Units");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 31);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.fullCert.cpd_units);
  }
}
function CertVerifyComponent_div_6_div_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25)(1, "span", 26);
    \u0275\u0275text(2, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 31);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.fullCert.email);
  }
}
function CertVerifyComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 60);
    \u0275\u0275element(2, "i", 74);
    \u0275\u0275text(3, " Attendance Certificate - Verified ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 61)(5, "span", 75);
    \u0275\u0275element(6, "i", 22);
    \u0275\u0275text(7, " Attendance ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 62);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 63);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 24)(13, "div", 25)(14, "span", 26);
    \u0275\u0275text(15, "Certificate No.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 28);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 25)(19, "span", 26);
    \u0275\u0275text(20, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span", 76);
    \u0275\u0275element(22, "i", 30);
    \u0275\u0275text(23, " Active ");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(24, CertVerifyComponent_div_6_div_24_Template, 6, 4, "div", 64)(25, CertVerifyComponent_div_6_div_25_Template, 5, 1, "div", 64)(26, CertVerifyComponent_div_6_div_26_Template, 5, 1, "div", 64)(27, CertVerifyComponent_div_6_div_27_Template, 5, 1, "div", 64);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 68)(29, "button", 71);
    \u0275\u0275listener("click", function CertVerifyComponent_div_6_Template_button_click_29_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.verifyAgain());
    });
    \u0275\u0275element(30, "i", 72);
    \u0275\u0275text(31, " Verify Another ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 17);
    \u0275\u0275element(33, "i", 18);
    \u0275\u0275text(34, " Powered by PMS Digital Verification ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r0.fullCert.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.fullCert.member_name);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.fullCert.certificate_no);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngIf", ctx_r0.fullCert.event_date || ctx_r0.fullCert.issue_date);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.fullCert.venue);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.fullCert.cpd_units);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.fullCert.email);
  }
}
var CertVerifyComponent = class _CertVerifyComponent {
  route;
  certSvc;
  pinInputs;
  certNo = "";
  stage = "loading";
  // Data
  preview = null;
  fullCert = null;
  errorMsg = "";
  // PIN
  pinDigits = ["", "", "", ""];
  pinError = "";
  isSubmittingPin = false;
  pinShake = false;
  sessionToken = "";
  sessionExpiresIn = 0;
  // TYPE helpers
  TYPE_LABEL = {
    membership: "Membership",
    cpd: "CPD Certificate",
    specialty: "Specialty",
    goodstanding: "Good Standing",
    attendance: "Attendance",
    service: "Service"
  };
  constructor(route, certSvc) {
    this.route = route;
    this.certSvc = certSvc;
  }
  ngOnInit() {
    this.certNo = this.route.snapshot.paramMap.get("certNo") ?? "";
    if (!this.certNo) {
      this.stage = "error";
      this.errorMsg = "No certificate number provided.";
      return;
    }
    this.loadPreview();
  }
  // ── Step 1: Load masked preview ───────────────────────────────────────────────
  loadPreview() {
    this.stage = "loading";
    this.certSvc.getCertPreview(this.certNo).subscribe({
      next: (data) => {
        this.preview = data;
        if (!data.has_pin) {
          this.loadPublicCert();
        } else if (data.is_locked) {
          this.stage = "preview";
        } else {
          this.stage = "preview";
        }
      },
      error: (err) => {
        this.stage = "error";
        this.errorMsg = err.error?.message || "Certificate not found or could not be loaded.";
      }
    });
  }
  // ── For event certs (no PIN): load full cert publicly ─────────────────────────
  loadPublicCert() {
    this.certSvc.getPublicCert(this.certNo).subscribe({
      next: (data) => {
        this.fullCert = data;
        this.stage = "noPinVerified";
      },
      error: (err) => {
        this.stage = "error";
        this.errorMsg = err.error?.message || "Failed to load certificate data.";
      }
    });
  }
  // ── Enter PIN stage ───────────────────────────────────────────────────────────
  goToPin() {
    this.stage = "pin";
    this.pinDigits = ["", "", "", ""];
    this.pinError = "";
    setTimeout(() => this.focusPinBox(0), 50);
  }
  backToPreview() {
    this.stage = "preview";
    this.pinDigits = ["", "", "", ""];
    this.pinError = "";
  }
  // ── PIN digit handling ────────────────────────────────────────────────────────
  onPinKeydown(event, index) {
    const inputs = this.pinInputs.toArray();
    const key = event.key;
    if (key === "Backspace") {
      event.preventDefault();
      if (this.pinDigits[index]) {
        this.pinDigits[index] = "";
      } else if (index > 0) {
        this.pinDigits[index - 1] = "";
        inputs[index - 1]?.nativeElement.focus();
      }
      return;
    }
    if (key === "ArrowLeft" && index > 0) {
      inputs[index - 1]?.nativeElement.focus();
      return;
    }
    if (key === "ArrowRight" && index < 3) {
      inputs[index + 1]?.nativeElement.focus();
      return;
    }
    if (/^\d$/.test(key)) {
      event.preventDefault();
      this.pinDigits[index] = key;
      if (index < 3) {
        inputs[index + 1]?.nativeElement.focus();
      } else {
        if (this.pinComplete)
          this.submitPin();
      }
    }
  }
  onPinPaste(event) {
    event.preventDefault();
    const text = event.clipboardData?.getData("text") ?? "";
    const digits = text.replace(/\D/g, "").slice(0, 4);
    for (let i = 0; i < 4; i++) {
      this.pinDigits[i] = digits[i] ?? "";
    }
    if (this.pinComplete)
      this.submitPin();
  }
  focusPinBox(index) {
    this.pinInputs.toArray()[index]?.nativeElement.focus();
  }
  get pinComplete() {
    return this.pinDigits.every((d) => d !== "");
  }
  get pinValue() {
    return this.pinDigits.join("");
  }
  // ── Submit PIN ────────────────────────────────────────────────────────────────
  submitPin() {
    if (!this.pinComplete || this.isSubmittingPin)
      return;
    this.isSubmittingPin = true;
    this.pinError = "";
    this.certSvc.verifyPin(this.certNo, this.pinValue).subscribe({
      next: (session) => {
        this.sessionToken = session.token;
        this.sessionExpiresIn = session.expires_in;
        this.isSubmittingPin = false;
        this.loadFullCert();
      },
      error: (err) => {
        this.isSubmittingPin = false;
        this.pinError = err.error?.message || "Incorrect PIN. Please try again.";
        this.pinDigits = ["", "", "", ""];
        this.pinShake = true;
        setTimeout(() => {
          this.pinShake = false;
          this.focusPinBox(0);
        }, 450);
      }
    });
  }
  // ── Load full cert after PIN ──────────────────────────────────────────────────
  loadFullCert() {
    this.certSvc.getFullCertificate(this.certNo, this.sessionToken).subscribe({
      next: (data) => {
        this.fullCert = data;
        this.stage = "verified";
      },
      error: (err) => {
        this.stage = "error";
        this.errorMsg = err.error?.message || "Failed to load certificate after verification.";
      }
    });
  }
  // ── Download ──────────────────────────────────────────────────────────────────
  downloadCert() {
    if (!this.sessionToken)
      return;
    this.certSvc.authorizeDownload(this.certNo, this.sessionToken).subscribe({
      next: () => {
        window.print();
      },
      error: () => {
        alert("Download failed. Your session may have expired.");
      }
    });
  }
  verifyAgain() {
    this.fullCert = null;
    this.sessionToken = "";
    this.pinDigits = ["", "", "", ""];
    this.pinError = "";
    this.loadPreview();
  }
  // ── Helpers ───────────────────────────────────────────────────────────────────
  typelabel(type) {
    return this.TYPE_LABEL[type] ?? type;
  }
  sessionMinutes() {
    return Math.round(this.sessionExpiresIn / 60);
  }
  static \u0275fac = function CertVerifyComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CertVerifyComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(CertificateService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CertVerifyComponent, selectors: [["app-cert-verify"]], viewQuery: function CertVerifyComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuery(_c0, 5);
    }
    if (rf & 2) {
      let _t;
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.pinInputs = _t);
    }
  }, decls: 7, vars: 6, consts: [["pinInput", ""], [1, "verify-page"], ["class", "verify-loading", 4, "ngIf"], ["class", "verify-card", 4, "ngIf"], ["class", "verify-card pin-card", 4, "ngIf"], [1, "verify-loading"], [1, "spinner"], [1, "verify-card"], [1, "card-header"], [1, "org-name"], [1, "card-title"], [1, "error-card"], [1, "err-icon"], [1, "bi", "bi-shield-x-fill"], [1, "err-msg"], ["href", "/", 1, "btn-back"], [1, "bi", "bi-house-fill"], [1, "card-footer"], [1, "bi", "bi-shield-lock-fill"], [1, "pin-subtitle"], [1, "cert-info-block"], [1, "cert-badge", 3, "ngClass"], [1, "bi", "bi-patch-check-fill"], [1, "cert-title"], [1, "cert-meta-grid"], [1, "meta-item"], [1, "meta-label"], [1, "meta-value", "masked"], [1, "meta-value", "cert-no"], [1, "status-badge", 3, "ngClass"], [1, "bi", "bi-circle-fill", 2, "font-size", ".5rem"], [1, "meta-value"], ["class", "lock-notice", 4, "ngIf"], ["class", "verify-cta", 4, "ngIf"], [1, "lock-notice"], [1, "bi", "bi-lock-fill"], [1, "verify-cta"], [1, "cta-hint"], [1, "bi", "bi-key-fill"], [1, "btn-verify", 3, "click"], [1, "verify-card", "pin-card"], ["class", "pin-cert-ref", 4, "ngIf"], [1, "pin-boxes", 3, "paste"], ["type", "text", "inputmode", "numeric", "maxlength", "1", "class", "pin-box", "autocomplete", "off", "readonly", "", 3, "filled", "value", "keydown", 4, "ngFor", "ngForOf"], ["class", "pin-error-msg", 4, "ngIf"], [1, "pin-hint"], [1, "bi", "bi-info-circle"], [1, "pin-actions"], [1, "btn-back-link", 3, "click"], [1, "bi", "bi-arrow-left"], [1, "btn-submit-pin", 3, "click", "disabled"], ["class", "btn-spinner", 4, "ngIf"], ["class", "bi bi-shield-check", 4, "ngIf"], [1, "pin-cert-ref"], [1, "pin-cert-label"], ["type", "text", "inputmode", "numeric", "maxlength", "1", "autocomplete", "off", "readonly", "", 1, "pin-box", 3, "keydown", "value"], [1, "pin-error-msg"], [1, "bi", "bi-exclamation-circle-fill"], [1, "btn-spinner"], [1, "bi", "bi-shield-check"], [1, "verified-banner"], [1, "cert-full-block"], [1, "cert-full-title"], [1, "cert-holder-name"], ["class", "meta-item", 4, "ngIf"], ["class", "cert-description", 4, "ngIf"], [1, "session-notice"], [1, "bi", "bi-clock-fill"], [1, "verified-actions"], [1, "btn-download", 3, "click"], [1, "bi", "bi-download"], [1, "btn-verify-again", 3, "click"], [1, "bi", "bi-arrow-counterclockwise"], [1, "cert-description"], [1, "bi", "bi-check-circle-fill"], [1, "cert-badge", "type-attendance"], [1, "status-badge", "active"]], template: function CertVerifyComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1);
      \u0275\u0275template(1, CertVerifyComponent_div_1_Template, 4, 0, "div", 2)(2, CertVerifyComponent_div_2_Template, 19, 1, "div", 3)(3, CertVerifyComponent_div_3_Template, 43, 15, "div", 3)(4, CertVerifyComponent_div_4_Template, 26, 9, "div", 4)(5, CertVerifyComponent_div_5_Template, 48, 18, "div", 3)(6, CertVerifyComponent_div_6_Template, 35, 7, "div", 3);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.stage === "loading");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.stage === "error");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.stage === "preview" && ctx.preview);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.stage === "pin");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.stage === "verified" && ctx.fullCert);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.stage === "noPinVerified" && ctx.fullCert);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, TitleCasePipe, DatePipe], styles: ['\n\n.verify-page[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  background: #F0F4F3;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 32px 16px;\n  font-family:\n    "Segoe UI",\n    system-ui,\n    sans-serif;\n}\n.verify-loading[_ngcontent-%COMP%] {\n  text-align: center;\n  color: #6B8C83;\n}\n.verify-loading[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border: 4px solid #C8DDD8;\n  border-top-color: #14362D;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n  margin: 0 auto 16px;\n}\n.verify-loading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 0.95rem;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.verify-card[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 16px;\n  box-shadow: 0 4px 32px rgba(20, 54, 45, 0.12);\n  width: 100%;\n  max-width: 520px;\n  overflow: hidden;\n}\n.card-header[_ngcontent-%COMP%] {\n  background: #14362D;\n  padding: 28px 32px 24px;\n  text-align: center;\n  color: #fff;\n}\n.card-header[_ngcontent-%COMP%]   .org-logo[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  margin: 0 auto 10px;\n}\n.card-header[_ngcontent-%COMP%]   .org-logo[_ngcontent-%COMP%]   .org-img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  mix-blend-mode: screen;\n  filter: drop-shadow(0 0 6px rgba(0, 200, 140, 0.4));\n}\n.card-header[_ngcontent-%COMP%]   .org-name[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.75rem;\n  letter-spacing: 1.5px;\n  text-transform: uppercase;\n  opacity: 0.75;\n  margin-bottom: 8px;\n}\n.card-header[_ngcontent-%COMP%]   .card-title[_ngcontent-%COMP%] {\n  font-size: 1.35rem;\n  font-weight: 700;\n  margin: 0;\n}\n.card-header[_ngcontent-%COMP%]   .pin-subtitle[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  opacity: 0.7;\n  margin: 6px 0 0;\n}\n.error-card[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 48px 32px;\n}\n.error-card[_ngcontent-%COMP%]   .err-icon[_ngcontent-%COMP%] {\n  font-size: 3rem;\n  color: #C0392B;\n  margin-bottom: 16px;\n}\n.error-card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: #C0392B;\n  margin: 0 0 10px;\n}\n.error-card[_ngcontent-%COMP%]   .err-msg[_ngcontent-%COMP%] {\n  color: #6B8C83;\n  font-size: 0.9rem;\n  margin-bottom: 24px;\n}\n.error-card[_ngcontent-%COMP%]   .btn-back[_ngcontent-%COMP%] {\n  display: inline-block;\n  background: #14362D;\n  color: #fff;\n  padding: 10px 24px;\n  border-radius: 8px;\n  text-decoration: none;\n  font-size: 0.88rem;\n  font-weight: 600;\n  transition: background 0.2s;\n}\n.error-card[_ngcontent-%COMP%]   .btn-back[_ngcontent-%COMP%]:hover {\n  background: #2E7D6B;\n}\n.cert-info-block[_ngcontent-%COMP%] {\n  padding: 24px 28px 20px;\n  border-bottom: 1px solid #C8DDD8;\n}\n.cert-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 0.72rem;\n  font-weight: 700;\n  letter-spacing: 0.8px;\n  text-transform: uppercase;\n  padding: 4px 12px;\n  border-radius: 20px;\n  margin-bottom: 10px;\n  background: #E8F5F0;\n  color: #14362D;\n  border: 1px solid rgba(20, 54, 45, 0.2);\n}\n.cert-badge.type-membership[_ngcontent-%COMP%] {\n  background: #EAF0FF;\n  color: #2155CD;\n  border-color: rgba(33, 85, 205, 0.2);\n}\n.cert-badge.type-cpd[_ngcontent-%COMP%] {\n  background: #E8F5F0;\n  color: #14362D;\n}\n.cert-badge.type-specialty[_ngcontent-%COMP%] {\n  background: #F3E8FF;\n  color: #6B21A8;\n  border-color: rgba(107, 33, 168, 0.2);\n}\n.cert-badge.type-goodstanding[_ngcontent-%COMP%] {\n  background: #E8F8F5;\n  color: #0E6655;\n  border-color: rgba(14, 102, 85, 0.2);\n}\n.cert-badge.type-attendance[_ngcontent-%COMP%] {\n  background: #FEF3E2;\n  color: #A04000;\n  border-color: rgba(160, 64, 0, 0.2);\n}\n.cert-badge.type-service[_ngcontent-%COMP%] {\n  background: #E8F8F5;\n  color: #0E6655;\n  border-color: rgba(14, 102, 85, 0.2);\n}\n.cert-title[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: #1A2E28;\n  margin-bottom: 16px;\n  line-height: 1.3;\n}\n.cert-meta-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px 20px;\n}\n@media (max-width: 400px) {\n  .cert-meta-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.meta-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n}\n.meta-item[_ngcontent-%COMP%]   .meta-label[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.8px;\n  color: #6B8C83;\n}\n.meta-item[_ngcontent-%COMP%]   .meta-value[_ngcontent-%COMP%] {\n  font-size: 0.88rem;\n  font-weight: 600;\n  color: #1A2E28;\n}\n.meta-item[_ngcontent-%COMP%]   .meta-value.masked[_ngcontent-%COMP%] {\n  font-family: monospace;\n  letter-spacing: 2px;\n  color: #6B8C83;\n}\n.meta-item[_ngcontent-%COMP%]   .meta-value.cert-no[_ngcontent-%COMP%] {\n  font-family: monospace;\n  font-size: 0.9rem;\n  color: #14362D;\n  letter-spacing: 1px;\n}\n.status-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 0.78rem;\n  font-weight: 600;\n}\n.status-badge.active[_ngcontent-%COMP%] {\n  background: #E8F5F0;\n  color: #14362D;\n}\n.status-badge.revoked[_ngcontent-%COMP%] {\n  background: #FDECEA;\n  color: #C0392B;\n}\n.status-badge.expired[_ngcontent-%COMP%] {\n  background: #FEF3E2;\n  color: #E67E22;\n}\n.lock-notice[_ngcontent-%COMP%], \n.no-pin-notice[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  padding: 16px 20px;\n  margin: 0 28px 20px;\n  border-radius: 10px;\n}\n.lock-notice[_ngcontent-%COMP%]   .bi[_ngcontent-%COMP%], \n.no-pin-notice[_ngcontent-%COMP%]   .bi[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n  margin-top: 2px;\n  flex-shrink: 0;\n}\n.lock-notice[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], \n.no-pin-notice[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 4px 0 0;\n  font-size: 0.84rem;\n  line-height: 1.5;\n}\n.lock-notice[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], \n.no-pin-notice[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n}\n.lock-notice[_ngcontent-%COMP%] {\n  background: #FEF3E2;\n  color: #E67E22;\n  border: 1px solid rgba(230, 126, 34, 0.25);\n}\n.no-pin-notice[_ngcontent-%COMP%] {\n  background: #EAF4FF;\n  color: #1A5276;\n  border: 1px solid rgba(26, 82, 118, 0.2);\n}\n.verify-cta[_ngcontent-%COMP%] {\n  padding: 20px 28px 24px;\n  text-align: center;\n}\n.verify-cta[_ngcontent-%COMP%]   .cta-hint[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: #6B8C83;\n  margin: 0 0 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n}\n.verify-cta[_ngcontent-%COMP%]   .cta-hint[_ngcontent-%COMP%]   .bi[_ngcontent-%COMP%] {\n  color: #2E7D6B;\n}\n.btn-verify[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  background: #14362D;\n  color: #fff;\n  border: none;\n  border-radius: 10px;\n  padding: 12px 28px;\n  font-size: 0.92rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 0.2s, transform 0.15s;\n}\n.btn-verify[_ngcontent-%COMP%]:hover {\n  background: #2E7D6B;\n  transform: translateY(-1px);\n}\n.btn-verify[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}\n.card-footer[_ngcontent-%COMP%] {\n  padding: 12px 28px;\n  background: #F8FAFA;\n  border-top: 1px solid #C8DDD8;\n  font-size: 0.75rem;\n  color: #6B8C83;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n}\n.card-footer[_ngcontent-%COMP%]   .bi[_ngcontent-%COMP%] {\n  color: #2E7D6B;\n}\n.pin-card[_ngcontent-%COMP%]   .pin-cert-ref[_ngcontent-%COMP%] {\n  padding: 14px 28px;\n  background: #E8F5F0;\n  border-bottom: 1px solid #C8DDD8;\n  font-size: 0.84rem;\n  color: #1A2E28;\n  text-align: center;\n}\n.pin-card[_ngcontent-%COMP%]   .pin-cert-ref[_ngcontent-%COMP%]   .pin-cert-label[_ngcontent-%COMP%] {\n  color: #6B8C83;\n  margin-right: 4px;\n}\n.pin-boxes[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  gap: 14px;\n  padding: 28px 28px 8px;\n}\n.pin-boxes.shake[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_shake 0.4s ease;\n}\n@keyframes _ngcontent-%COMP%_shake {\n  0%, 100% {\n    transform: translateX(0);\n  }\n  20% {\n    transform: translateX(-8px);\n  }\n  40% {\n    transform: translateX(8px);\n  }\n  60% {\n    transform: translateX(-5px);\n  }\n  80% {\n    transform: translateX(5px);\n  }\n}\n.pin-box[_ngcontent-%COMP%] {\n  width: 58px;\n  height: 68px;\n  text-align: center;\n  font-size: 1.6rem;\n  font-weight: 700;\n  color: #14362D;\n  border: 2px solid #C8DDD8;\n  border-radius: 10px;\n  background: #FAFAFA;\n  outline: none;\n  transition:\n    border-color 0.2s,\n    box-shadow 0.2s,\n    background 0.2s;\n  caret-color: transparent;\n}\n.pin-box[_ngcontent-%COMP%]:focus {\n  border-color: #2E7D6B;\n  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.18);\n  background: #fff;\n}\n.pin-box.filled[_ngcontent-%COMP%] {\n  border-color: #14362D;\n  background: #E8F5F0;\n}\n@media (max-width: 380px) {\n  .pin-box[_ngcontent-%COMP%] {\n    width: 48px;\n    height: 58px;\n    font-size: 1.3rem;\n  }\n}\n.pin-error-msg[_ngcontent-%COMP%] {\n  text-align: center;\n  color: #C0392B;\n  font-size: 0.84rem;\n  font-weight: 600;\n  padding: 8px 28px 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n}\n.pin-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 20px 28px;\n  gap: 12px;\n}\n.btn-back-link[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  background: none;\n  border: none;\n  color: #6B8C83;\n  font-size: 0.88rem;\n  cursor: pointer;\n  padding: 6px 0;\n  transition: color 0.2s;\n}\n.btn-back-link[_ngcontent-%COMP%]:hover {\n  color: #14362D;\n}\n.btn-submit-pin[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  background: #14362D;\n  color: #fff;\n  border: none;\n  border-radius: 10px;\n  padding: 12px 28px;\n  font-size: 0.92rem;\n  font-weight: 600;\n  cursor: pointer;\n  min-width: 148px;\n  transition: background 0.2s, opacity 0.2s;\n}\n.btn-submit-pin[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.btn-submit-pin[_ngcontent-%COMP%]:not(:disabled):hover {\n  background: #2E7D6B;\n}\n.btn-submit-pin[_ngcontent-%COMP%]   .btn-spinner[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  border: 2px solid rgba(255, 255, 255, 0.4);\n  border-top-color: #fff;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.7s linear infinite;\n  display: inline-block;\n}\n.pin-hint[_ngcontent-%COMP%] {\n  padding: 0 28px 20px;\n  font-size: 0.78rem;\n  color: #6B8C83;\n  text-align: center;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n}\n.pin-hint[_ngcontent-%COMP%]   .bi[_ngcontent-%COMP%] {\n  color: #2E7D6B;\n}\n.verified-banner[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #14362D,\n      #2E7D6B);\n  color: #fff;\n  padding: 14px 24px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  font-size: 0.9rem;\n  font-weight: 700;\n  letter-spacing: 0.5px;\n}\n.verified-banner[_ngcontent-%COMP%]   .bi[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n}\n.cert-full-block[_ngcontent-%COMP%] {\n  padding: 24px 28px 20px;\n  border-bottom: 1px solid #C8DDD8;\n  text-align: center;\n}\n.cert-full-block[_ngcontent-%COMP%]   .cert-badge[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n}\n.cert-full-block[_ngcontent-%COMP%]   .cert-full-title[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  font-weight: 700;\n  color: #1A2E28;\n  margin-bottom: 6px;\n  line-height: 1.3;\n}\n.cert-full-block[_ngcontent-%COMP%]   .cert-holder-name[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  font-weight: 800;\n  color: #14362D;\n  margin-bottom: 20px;\n  border-bottom: 2px solid #E8F5F0;\n  display: inline-block;\n  padding-bottom: 6px;\n}\n.cert-full-block[_ngcontent-%COMP%]   .cert-meta-grid[_ngcontent-%COMP%] {\n  text-align: left;\n  margin-top: 16px;\n}\n.cert-full-block[_ngcontent-%COMP%]   .cert-description[_ngcontent-%COMP%] {\n  margin-top: 16px;\n  text-align: left;\n}\n.cert-full-block[_ngcontent-%COMP%]   .cert-description[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 4px 0 0;\n  font-size: 0.88rem;\n  color: #6B8C83;\n  line-height: 1.5;\n}\n.verified-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n  padding: 20px 28px;\n  flex-wrap: wrap;\n}\n.btn-download[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  background: #14362D;\n  color: #fff;\n  border: none;\n  border-radius: 10px;\n  padding: 11px 24px;\n  font-size: 0.88rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 0.2s;\n}\n.btn-download[_ngcontent-%COMP%]:hover {\n  background: #2E7D6B;\n}\n.btn-verify-again[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  background: none;\n  border: 1px solid #C8DDD8;\n  color: #6B8C83;\n  border-radius: 10px;\n  padding: 11px 20px;\n  font-size: 0.88rem;\n  cursor: pointer;\n  transition: border-color 0.2s, color 0.2s;\n}\n.btn-verify-again[_ngcontent-%COMP%]:hover {\n  border-color: #14362D;\n  color: #14362D;\n}\n.session-notice[_ngcontent-%COMP%] {\n  padding: 0 28px 16px;\n  text-align: center;\n  font-size: 0.75rem;\n  color: #6B8C83;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n}\n.session-notice[_ngcontent-%COMP%]   .bi[_ngcontent-%COMP%] {\n  color: #E67E22;\n}\n/*# sourceMappingURL=cert-verify.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CertVerifyComponent, [{
    type: Component,
    args: [{ selector: "app-cert-verify", standalone: true, imports: [CommonModule], template: `<div class="verify-page">

  <!-- LOADING -->
  <div class="verify-loading" *ngIf="stage === 'loading'">
    <div class="spinner"></div>
    <p>Loading certificate...</p>
  </div>

  <!-- ERROR -->
  <div class="verify-card" *ngIf="stage === 'error'">
    <div class="card-header">
      <span class="org-name">Pampanga Medical Society</span>
      <h2 class="card-title">Certificate Verification</h2>
    </div>
    <div class="error-card">
      <div class="err-icon"><i class="bi bi-shield-x-fill"></i></div>
      <h2>Verification Failed</h2>
      <p class="err-msg">{{ errorMsg }}</p>
      <a href="/" class="btn-back"><i class="bi bi-house-fill"></i> Return Home</a>
    </div>
    <div class="card-footer">
      <i class="bi bi-shield-lock-fill"></i> Powered by PMS Digital Verification
    </div>
  </div>

  <!-- PREVIEW -->
  <div class="verify-card" *ngIf="stage === 'preview' && preview">
    <div class="card-header">
      <span class="org-name">Pampanga Medical Society</span>
      <h2 class="card-title">Certificate Verification</h2>
      <p class="pin-subtitle">Enter your PIN to access this certificate</p>
    </div>
    <div class="cert-info-block">
      <span class="cert-badge" [ngClass]="'type-' + (preview.type || '')">
        <i class="bi bi-patch-check-fill"></i>
        {{ typelabel(preview.type) }}
      </span>
      <div class="cert-title">{{ preview.title }}</div>
      <div class="cert-meta-grid">
        <div class="meta-item">
          <span class="meta-label">Certificate Holder</span>
          <span class="meta-value masked">{{ preview.masked_name }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Certificate No.</span>
          <span class="meta-value cert-no">{{ preview.masked_cert_no }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Status</span>
          <span class="status-badge" [ngClass]="preview.status">
            <i class="bi bi-circle-fill" style="font-size:.5rem"></i>
            {{ preview.status | titlecase }}
          </span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Issue Date</span>
          <span class="meta-value">{{ preview.issue_date | date:'MMMM d, yyyy' }}</span>
        </div>
      </div>
    </div>
    <div class="lock-notice" *ngIf="preview.is_locked">
      <i class="bi bi-lock-fill"></i>
      <div>
        <strong>Temporarily Locked</strong>
        <p>Too many failed PIN attempts. Please try again later.</p>
      </div>
    </div>
    <div class="verify-cta" *ngIf="!preview.is_locked">
      <p class="cta-hint">
        <i class="bi bi-key-fill"></i>
        Enter the last 4 digits of your PRC license to verify
      </p>
      <button class="btn-verify" (click)="goToPin()">
        <i class="bi bi-shield-lock-fill"></i> Enter PIN to Verify
      </button>
    </div>
    <div class="card-footer">
      <i class="bi bi-shield-lock-fill"></i> Powered by PMS Digital Verification
    </div>
  </div>

  <!-- PIN ENTRY -->
  <div class="verify-card pin-card" *ngIf="stage === 'pin'">
    <div class="card-header">
      <span class="org-name">Pampanga Medical Society</span>
      <h2 class="card-title">Enter PIN</h2>
      <p class="pin-subtitle">Last 4 digits of your PRC License Number</p>
    </div>
    <div class="pin-cert-ref" *ngIf="preview">
      <span class="pin-cert-label">Verifying:</span>
      <strong>{{ preview.title }}</strong>
    </div>
    <div class="pin-boxes" [class.shake]="pinShake" (paste)="onPinPaste($event)">
      <input
        #pinInput
        *ngFor="let d of pinDigits; let i = index"
        type="text"
        inputmode="numeric"
        maxlength="1"
        class="pin-box"
        [class.filled]="d !== ''"
        [value]="d"
        (keydown)="onPinKeydown($event, i)"
        autocomplete="off"
        readonly
      />
    </div>
    <div class="pin-error-msg" *ngIf="pinError">
      <i class="bi bi-exclamation-circle-fill"></i> {{ pinError }}
    </div>
    <p class="pin-hint">
      <i class="bi bi-info-circle"></i>
      This is the last 4 digits of the PRC license number on file.
    </p>
    <div class="pin-actions">
      <button class="btn-back-link" (click)="backToPreview()">
        <i class="bi bi-arrow-left"></i> Back
      </button>
      <button
        class="btn-submit-pin"
        [disabled]="!pinComplete || isSubmittingPin"
        (click)="submitPin()">
        <span class="btn-spinner" *ngIf="isSubmittingPin"></span>
        <i class="bi bi-shield-check" *ngIf="!isSubmittingPin"></i>
        {{ isSubmittingPin ? 'Verifying...' : 'Verify' }}
      </button>
    </div>
    <div class="card-footer">
      <i class="bi bi-shield-lock-fill"></i> Powered by PMS Digital Verification
    </div>
  </div>

  <!-- VERIFIED (PIN success) -->
  <div class="verify-card" *ngIf="stage === 'verified' && fullCert">
    <div class="verified-banner">
      <i class="bi bi-patch-check-fill"></i>
      Certificate Verified - Authentic
    </div>
    <div class="cert-full-block">
      <span class="cert-badge" [ngClass]="'type-' + (fullCert.type || '')">
        <i class="bi bi-patch-check-fill"></i>
        {{ typelabel(fullCert.type) }}
      </span>
      <div class="cert-full-title">{{ fullCert.title }}</div>
      <div class="cert-holder-name">{{ fullCert.member_name }}</div>
      <div class="cert-meta-grid">
        <div class="meta-item">
          <span class="meta-label">Certificate No.</span>
          <span class="meta-value cert-no">{{ fullCert.certificate_no }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Status</span>
          <span class="status-badge" [ngClass]="fullCert.status">
            <i class="bi bi-circle-fill" style="font-size:.5rem"></i>
            {{ fullCert.status | titlecase }}
          </span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Issue Date</span>
          <span class="meta-value">{{ fullCert.issue_date | date:'MMMM d, yyyy' }}</span>
        </div>
        <div class="meta-item" *ngIf="fullCert.expiry_date">
          <span class="meta-label">Expiry Date</span>
          <span class="meta-value">{{ fullCert.expiry_date | date:'MMMM d, yyyy' }}</span>
        </div>
        <div class="meta-item" *ngIf="fullCert.email">
          <span class="meta-label">Email</span>
          <span class="meta-value">{{ fullCert.email }}</span>
        </div>
        <div class="meta-item" *ngIf="fullCert.membership_id">
          <span class="meta-label">Membership ID</span>
          <span class="meta-value">{{ fullCert.membership_id }}</span>
        </div>
      </div>
      <div class="cert-description" *ngIf="fullCert.description">
        <span class="meta-label">Description</span>
        <p>{{ fullCert.description }}</p>
      </div>
    </div>
    <p class="session-notice">
      <i class="bi bi-clock-fill"></i>
      Session valid for {{ sessionMinutes() }} minutes
    </p>
    <div class="verified-actions">
      <button class="btn-download" (click)="downloadCert()">
        <i class="bi bi-download"></i> Download / Print
      </button>
      <button class="btn-verify-again" (click)="verifyAgain()">
        <i class="bi bi-arrow-counterclockwise"></i> Verify Again
      </button>
    </div>
    <div class="card-footer">
      <i class="bi bi-shield-lock-fill"></i> Powered by PMS Digital Verification
    </div>
  </div>

  <!-- NO-PIN VERIFIED (event attendance cert) -->
  <div class="verify-card" *ngIf="stage === 'noPinVerified' && fullCert">
    <div class="verified-banner">
      <i class="bi bi-check-circle-fill"></i>
      Attendance Certificate - Verified
    </div>
    <div class="cert-full-block">
      <span class="cert-badge type-attendance">
        <i class="bi bi-patch-check-fill"></i> Attendance
      </span>
      <div class="cert-full-title">{{ fullCert.title }}</div>
      <div class="cert-holder-name">{{ fullCert.member_name }}</div>
      <div class="cert-meta-grid">
        <div class="meta-item">
          <span class="meta-label">Certificate No.</span>
          <span class="meta-value cert-no">{{ fullCert.certificate_no }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Status</span>
          <span class="status-badge active">
            <i class="bi bi-circle-fill" style="font-size:.5rem"></i> Active
          </span>
        </div>
        <div class="meta-item" *ngIf="fullCert.event_date || fullCert.issue_date">
          <span class="meta-label">Event / Issue Date</span>
          <span class="meta-value">{{ (fullCert.event_date || fullCert.issue_date) | date:'MMMM d, yyyy' }}</span>
        </div>
        <div class="meta-item" *ngIf="fullCert.venue">
          <span class="meta-label">Venue</span>
          <span class="meta-value">{{ fullCert.venue }}</span>
        </div>
        <div class="meta-item" *ngIf="fullCert.cpd_units">
          <span class="meta-label">CPD Units</span>
          <span class="meta-value">{{ fullCert.cpd_units }}</span>
        </div>
        <div class="meta-item" *ngIf="fullCert.email">
          <span class="meta-label">Email</span>
          <span class="meta-value">{{ fullCert.email }}</span>
        </div>
      </div>
    </div>
    <div class="verified-actions">
      <button class="btn-verify-again" (click)="verifyAgain()">
        <i class="bi bi-arrow-counterclockwise"></i> Verify Another
      </button>
    </div>
    <div class="card-footer">
      <i class="bi bi-shield-lock-fill"></i> Powered by PMS Digital Verification
    </div>
  </div>

</div>\r
`, styles: ['/* src/app/pages/cert-verify/cert-verify.component.scss */\n.verify-page {\n  min-height: 100vh;\n  background: #F0F4F3;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 32px 16px;\n  font-family:\n    "Segoe UI",\n    system-ui,\n    sans-serif;\n}\n.verify-loading {\n  text-align: center;\n  color: #6B8C83;\n}\n.verify-loading .spinner {\n  width: 44px;\n  height: 44px;\n  border: 4px solid #C8DDD8;\n  border-top-color: #14362D;\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n  margin: 0 auto 16px;\n}\n.verify-loading p {\n  font-size: 0.95rem;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.verify-card {\n  background: #fff;\n  border-radius: 16px;\n  box-shadow: 0 4px 32px rgba(20, 54, 45, 0.12);\n  width: 100%;\n  max-width: 520px;\n  overflow: hidden;\n}\n.card-header {\n  background: #14362D;\n  padding: 28px 32px 24px;\n  text-align: center;\n  color: #fff;\n}\n.card-header .org-logo {\n  width: 52px;\n  height: 52px;\n  margin: 0 auto 10px;\n}\n.card-header .org-logo .org-img {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  mix-blend-mode: screen;\n  filter: drop-shadow(0 0 6px rgba(0, 200, 140, 0.4));\n}\n.card-header .org-name {\n  display: block;\n  font-size: 0.75rem;\n  letter-spacing: 1.5px;\n  text-transform: uppercase;\n  opacity: 0.75;\n  margin-bottom: 8px;\n}\n.card-header .card-title {\n  font-size: 1.35rem;\n  font-weight: 700;\n  margin: 0;\n}\n.card-header .pin-subtitle {\n  font-size: 0.82rem;\n  opacity: 0.7;\n  margin: 6px 0 0;\n}\n.error-card {\n  text-align: center;\n  padding: 48px 32px;\n}\n.error-card .err-icon {\n  font-size: 3rem;\n  color: #C0392B;\n  margin-bottom: 16px;\n}\n.error-card h2 {\n  color: #C0392B;\n  margin: 0 0 10px;\n}\n.error-card .err-msg {\n  color: #6B8C83;\n  font-size: 0.9rem;\n  margin-bottom: 24px;\n}\n.error-card .btn-back {\n  display: inline-block;\n  background: #14362D;\n  color: #fff;\n  padding: 10px 24px;\n  border-radius: 8px;\n  text-decoration: none;\n  font-size: 0.88rem;\n  font-weight: 600;\n  transition: background 0.2s;\n}\n.error-card .btn-back:hover {\n  background: #2E7D6B;\n}\n.cert-info-block {\n  padding: 24px 28px 20px;\n  border-bottom: 1px solid #C8DDD8;\n}\n.cert-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 0.72rem;\n  font-weight: 700;\n  letter-spacing: 0.8px;\n  text-transform: uppercase;\n  padding: 4px 12px;\n  border-radius: 20px;\n  margin-bottom: 10px;\n  background: #E8F5F0;\n  color: #14362D;\n  border: 1px solid rgba(20, 54, 45, 0.2);\n}\n.cert-badge.type-membership {\n  background: #EAF0FF;\n  color: #2155CD;\n  border-color: rgba(33, 85, 205, 0.2);\n}\n.cert-badge.type-cpd {\n  background: #E8F5F0;\n  color: #14362D;\n}\n.cert-badge.type-specialty {\n  background: #F3E8FF;\n  color: #6B21A8;\n  border-color: rgba(107, 33, 168, 0.2);\n}\n.cert-badge.type-goodstanding {\n  background: #E8F8F5;\n  color: #0E6655;\n  border-color: rgba(14, 102, 85, 0.2);\n}\n.cert-badge.type-attendance {\n  background: #FEF3E2;\n  color: #A04000;\n  border-color: rgba(160, 64, 0, 0.2);\n}\n.cert-badge.type-service {\n  background: #E8F8F5;\n  color: #0E6655;\n  border-color: rgba(14, 102, 85, 0.2);\n}\n.cert-title {\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: #1A2E28;\n  margin-bottom: 16px;\n  line-height: 1.3;\n}\n.cert-meta-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px 20px;\n}\n@media (max-width: 400px) {\n  .cert-meta-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.meta-item {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n}\n.meta-item .meta-label {\n  font-size: 0.7rem;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.8px;\n  color: #6B8C83;\n}\n.meta-item .meta-value {\n  font-size: 0.88rem;\n  font-weight: 600;\n  color: #1A2E28;\n}\n.meta-item .meta-value.masked {\n  font-family: monospace;\n  letter-spacing: 2px;\n  color: #6B8C83;\n}\n.meta-item .meta-value.cert-no {\n  font-family: monospace;\n  font-size: 0.9rem;\n  color: #14362D;\n  letter-spacing: 1px;\n}\n.status-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 0.78rem;\n  font-weight: 600;\n}\n.status-badge.active {\n  background: #E8F5F0;\n  color: #14362D;\n}\n.status-badge.revoked {\n  background: #FDECEA;\n  color: #C0392B;\n}\n.status-badge.expired {\n  background: #FEF3E2;\n  color: #E67E22;\n}\n.lock-notice,\n.no-pin-notice {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  padding: 16px 20px;\n  margin: 0 28px 20px;\n  border-radius: 10px;\n}\n.lock-notice .bi,\n.no-pin-notice .bi {\n  font-size: 1.3rem;\n  margin-top: 2px;\n  flex-shrink: 0;\n}\n.lock-notice p,\n.no-pin-notice p {\n  margin: 4px 0 0;\n  font-size: 0.84rem;\n  line-height: 1.5;\n}\n.lock-notice strong,\n.no-pin-notice strong {\n  font-size: 0.9rem;\n}\n.lock-notice {\n  background: #FEF3E2;\n  color: #E67E22;\n  border: 1px solid rgba(230, 126, 34, 0.25);\n}\n.no-pin-notice {\n  background: #EAF4FF;\n  color: #1A5276;\n  border: 1px solid rgba(26, 82, 118, 0.2);\n}\n.verify-cta {\n  padding: 20px 28px 24px;\n  text-align: center;\n}\n.verify-cta .cta-hint {\n  font-size: 0.85rem;\n  color: #6B8C83;\n  margin: 0 0 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n}\n.verify-cta .cta-hint .bi {\n  color: #2E7D6B;\n}\n.btn-verify {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  background: #14362D;\n  color: #fff;\n  border: none;\n  border-radius: 10px;\n  padding: 12px 28px;\n  font-size: 0.92rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 0.2s, transform 0.15s;\n}\n.btn-verify:hover {\n  background: #2E7D6B;\n  transform: translateY(-1px);\n}\n.btn-verify:active {\n  transform: translateY(0);\n}\n.card-footer {\n  padding: 12px 28px;\n  background: #F8FAFA;\n  border-top: 1px solid #C8DDD8;\n  font-size: 0.75rem;\n  color: #6B8C83;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n}\n.card-footer .bi {\n  color: #2E7D6B;\n}\n.pin-card .pin-cert-ref {\n  padding: 14px 28px;\n  background: #E8F5F0;\n  border-bottom: 1px solid #C8DDD8;\n  font-size: 0.84rem;\n  color: #1A2E28;\n  text-align: center;\n}\n.pin-card .pin-cert-ref .pin-cert-label {\n  color: #6B8C83;\n  margin-right: 4px;\n}\n.pin-boxes {\n  display: flex;\n  justify-content: center;\n  gap: 14px;\n  padding: 28px 28px 8px;\n}\n.pin-boxes.shake {\n  animation: shake 0.4s ease;\n}\n@keyframes shake {\n  0%, 100% {\n    transform: translateX(0);\n  }\n  20% {\n    transform: translateX(-8px);\n  }\n  40% {\n    transform: translateX(8px);\n  }\n  60% {\n    transform: translateX(-5px);\n  }\n  80% {\n    transform: translateX(5px);\n  }\n}\n.pin-box {\n  width: 58px;\n  height: 68px;\n  text-align: center;\n  font-size: 1.6rem;\n  font-weight: 700;\n  color: #14362D;\n  border: 2px solid #C8DDD8;\n  border-radius: 10px;\n  background: #FAFAFA;\n  outline: none;\n  transition:\n    border-color 0.2s,\n    box-shadow 0.2s,\n    background 0.2s;\n  caret-color: transparent;\n}\n.pin-box:focus {\n  border-color: #2E7D6B;\n  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.18);\n  background: #fff;\n}\n.pin-box.filled {\n  border-color: #14362D;\n  background: #E8F5F0;\n}\n@media (max-width: 380px) {\n  .pin-box {\n    width: 48px;\n    height: 58px;\n    font-size: 1.3rem;\n  }\n}\n.pin-error-msg {\n  text-align: center;\n  color: #C0392B;\n  font-size: 0.84rem;\n  font-weight: 600;\n  padding: 8px 28px 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n}\n.pin-actions {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 20px 28px;\n  gap: 12px;\n}\n.btn-back-link {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  background: none;\n  border: none;\n  color: #6B8C83;\n  font-size: 0.88rem;\n  cursor: pointer;\n  padding: 6px 0;\n  transition: color 0.2s;\n}\n.btn-back-link:hover {\n  color: #14362D;\n}\n.btn-submit-pin {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  background: #14362D;\n  color: #fff;\n  border: none;\n  border-radius: 10px;\n  padding: 12px 28px;\n  font-size: 0.92rem;\n  font-weight: 600;\n  cursor: pointer;\n  min-width: 148px;\n  transition: background 0.2s, opacity 0.2s;\n}\n.btn-submit-pin:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.btn-submit-pin:not(:disabled):hover {\n  background: #2E7D6B;\n}\n.btn-submit-pin .btn-spinner {\n  width: 18px;\n  height: 18px;\n  border: 2px solid rgba(255, 255, 255, 0.4);\n  border-top-color: #fff;\n  border-radius: 50%;\n  animation: spin 0.7s linear infinite;\n  display: inline-block;\n}\n.pin-hint {\n  padding: 0 28px 20px;\n  font-size: 0.78rem;\n  color: #6B8C83;\n  text-align: center;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n}\n.pin-hint .bi {\n  color: #2E7D6B;\n}\n.verified-banner {\n  background:\n    linear-gradient(\n      135deg,\n      #14362D,\n      #2E7D6B);\n  color: #fff;\n  padding: 14px 24px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  font-size: 0.9rem;\n  font-weight: 700;\n  letter-spacing: 0.5px;\n}\n.verified-banner .bi {\n  font-size: 1.1rem;\n}\n.cert-full-block {\n  padding: 24px 28px 20px;\n  border-bottom: 1px solid #C8DDD8;\n  text-align: center;\n}\n.cert-full-block .cert-badge {\n  margin-bottom: 12px;\n}\n.cert-full-block .cert-full-title {\n  font-size: 1.25rem;\n  font-weight: 700;\n  color: #1A2E28;\n  margin-bottom: 6px;\n  line-height: 1.3;\n}\n.cert-full-block .cert-holder-name {\n  font-size: 1.5rem;\n  font-weight: 800;\n  color: #14362D;\n  margin-bottom: 20px;\n  border-bottom: 2px solid #E8F5F0;\n  display: inline-block;\n  padding-bottom: 6px;\n}\n.cert-full-block .cert-meta-grid {\n  text-align: left;\n  margin-top: 16px;\n}\n.cert-full-block .cert-description {\n  margin-top: 16px;\n  text-align: left;\n}\n.cert-full-block .cert-description p {\n  margin: 4px 0 0;\n  font-size: 0.88rem;\n  color: #6B8C83;\n  line-height: 1.5;\n}\n.verified-actions {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n  padding: 20px 28px;\n  flex-wrap: wrap;\n}\n.btn-download {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  background: #14362D;\n  color: #fff;\n  border: none;\n  border-radius: 10px;\n  padding: 11px 24px;\n  font-size: 0.88rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 0.2s;\n}\n.btn-download:hover {\n  background: #2E7D6B;\n}\n.btn-verify-again {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  background: none;\n  border: 1px solid #C8DDD8;\n  color: #6B8C83;\n  border-radius: 10px;\n  padding: 11px 20px;\n  font-size: 0.88rem;\n  cursor: pointer;\n  transition: border-color 0.2s, color 0.2s;\n}\n.btn-verify-again:hover {\n  border-color: #14362D;\n  color: #14362D;\n}\n.session-notice {\n  padding: 0 28px 16px;\n  text-align: center;\n  font-size: 0.75rem;\n  color: #6B8C83;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n}\n.session-notice .bi {\n  color: #E67E22;\n}\n/*# sourceMappingURL=cert-verify.component.css.map */\n'] }]
  }], () => [{ type: ActivatedRoute }, { type: CertificateService }], { pinInputs: [{
    type: ViewChildren,
    args: ["pinInput"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CertVerifyComponent, { className: "CertVerifyComponent", filePath: "app/pages/cert-verify/cert-verify.component.ts", lineNumber: 26 });
})();
export {
  CertVerifyComponent
};
//# sourceMappingURL=chunk-O53GUCHE.js.map
