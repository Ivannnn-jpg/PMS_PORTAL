import {
  CpdService
} from "./chunk-Z2OVFSE7.js";
import {
  ApiService
} from "./chunk-OZO52FZW.js";
import {
  require_browser
} from "./chunk-NIOCZ3PW.js";
import {
  DuesService
} from "./chunk-X7ZB3IBM.js";
import {
  ProfileService
} from "./chunk-5EU7PDWZ.js";
import "./chunk-RLOKVC3F.js";
import {
  RouterLink,
  RouterModule
} from "./chunk-P42OOR57.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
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
  TitleCasePipe,
  forkJoin,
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
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction3,
  ɵɵpureFunction4,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleMap,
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
import {
  __async,
  __toESM
} from "./chunk-YP43Q66R.js";

// src/app/pages/member-profile/member-profile.component.ts
var QRCode = __toESM(require_browser());
var _c0 = (a0, a1, a2, a3) => ({ "bi-check-circle-fill": a0, "bi-hourglass-split": a1, "bi-exclamation-triangle-fill": a2, "bi-x-circle-fill": a3 });
var _c1 = (a0, a1, a2) => ({ "bi-hourglass-split": a0, "bi-box-arrow-in-right": a1, "bi-patch-check-fill": a2 });
function MemberProfileComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 4)(2, "span", 5);
    \u0275\u0275text(3, "Loading profile...");
    \u0275\u0275elementEnd()()();
  }
}
function MemberProfileComponent_div_1_div_1_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Complete ", ctx_r2.remainingCpdForRenewal, " more CPD units to qualify.");
  }
}
function MemberProfileComponent_div_1_div_1_span_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "You meet the CPD requirement for renewal.");
    \u0275\u0275elementEnd();
  }
}
function MemberProfileComponent_div_1_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 50);
    \u0275\u0275element(1, "i", 51);
    \u0275\u0275elementStart(2, "div", 52)(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275template(7, MemberProfileComponent_div_1_div_1_span_7_Template, 2, 1, "span", 22)(8, MemberProfileComponent_div_1_div_1_span_8_Template, 2, 0, "span", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 53);
    \u0275\u0275listener("click", function MemberProfileComponent_div_1_div_1_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.renewLicense());
    });
    \u0275\u0275text(10, "Renew License");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("PRC License expires in ", ctx_r2.licenseDaysLeft, " days");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u2014 ", \u0275\u0275pipeBind2(6, 4, ctx_r2.current.licExpiry, "MMMM d, yyyy"), ". ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.remainingCpdForRenewal > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.remainingCpdForRenewal === 0);
  }
}
function MemberProfileComponent_div_1_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 54);
    \u0275\u0275element(1, "i", 55);
    \u0275\u0275elementStart(2, "div", 52)(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " Submit renewal immediately to avoid suspension. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 53);
    \u0275\u0275listener("click", function MemberProfileComponent_div_1_div_2_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.renewLicense());
    });
    \u0275\u0275text(7, "Renew Now");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("URGENT \u2014 License expires in ", ctx_r2.licenseDaysLeft, " days.");
  }
}
function MemberProfileComponent_div_1_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 56);
    \u0275\u0275element(1, "i", 57);
    \u0275\u0275elementStart(2, "div", 52)(3, "strong");
    \u0275\u0275text(4, "License Expired.");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " You cannot practice medicine until your PRC license is reinstated. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 53);
    \u0275\u0275listener("click", function MemberProfileComponent_div_1_div_3_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.renewLicense());
    });
    \u0275\u0275text(7, " Reinstate License ");
    \u0275\u0275elementEnd()();
  }
}
function MemberProfileComponent_div_1_img_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 58);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx_r2.profilePictureUrl, \u0275\u0275sanitizeUrl);
  }
}
function MemberProfileComponent_div_1_span_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.current.initials);
  }
}
function MemberProfileComponent_div_1_span_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \xB7 ", ctx_r2.current.subSpecialty, "");
  }
}
function MemberProfileComponent_div_1_button_86_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 59);
    \u0275\u0275listener("click", function MemberProfileComponent_div_1_button_86_Template_button_click_0_listener() {
      const i_r7 = \u0275\u0275restoreView(_r6).index;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setTab(i_r7));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r8 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", ctx_r2.activeTab === t_r8);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r8, " ");
  }
}
function MemberProfileComponent_div_1_div_89_div_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 66)(1, "span");
    \u0275\u0275text(2, "Sub-specialty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.current.subSpecialty);
  }
}
function MemberProfileComponent_div_1_div_89_div_85_small_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Verified ", \u0275\u0275pipeBind2(2, 1, ctx_r2.duesData.latest_payment == null ? null : ctx_r2.duesData.latest_payment.verified_at, "MMMM d, yyyy"), " ");
  }
}
function MemberProfileComponent_div_1_div_89_div_85_small_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Submitted ", \u0275\u0275pipeBind2(2, 1, ctx_r2.duesData.latest_payment == null ? null : ctx_r2.duesData.latest_payment.submitted_at, "MMMM d, yyyy"), " \u2014 awaiting admin review ");
  }
}
function MemberProfileComponent_div_1_div_89_div_85_a_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 83);
    \u0275\u0275element(1, "i", 84);
    \u0275\u0275text(2, " Pay Dues Now ");
    \u0275\u0275elementEnd();
  }
}
function MemberProfileComponent_div_1_div_89_div_85_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 74)(1, "div", 75);
    \u0275\u0275element(2, "i", 76);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "a", 77);
    \u0275\u0275text(6, "View full history \u2192");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 78)(8, "div", 79);
    \u0275\u0275element(9, "i", 80);
    \u0275\u0275elementStart(10, "div", 81)(11, "strong");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span");
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, MemberProfileComponent_div_1_div_89_div_85_small_16_Template, 3, 4, "small", 22)(17, MemberProfileComponent_div_1_div_89_div_85_small_17_Template, 3, 4, "small", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(18, MemberProfileComponent_div_1_div_89_div_85_a_18_Template, 3, 0, "a", 82);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Annual Membership Dues \u2014 ", ctx_r2.duesData.year, "");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", ctx_r2.duesStatusClass);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction4(10, _c0, ctx_r2.duesData.status === "paid", ctx_r2.duesData.status === "pending", ctx_r2.duesData.status === "unpaid", ctx_r2.duesData.status === "rejected"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.duesStatusLabel);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u20B1", \u0275\u0275pipeBind1(15, 8, ctx_r2.duesData.dues_amount), ".00 annual dues");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.duesData.status === "paid");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.duesData.status === "pending");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.canPayDues);
  }
}
function MemberProfileComponent_div_1_div_89_div_86_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 91)(1, "div", 92);
    \u0275\u0275listener("click", function MemberProfileComponent_div_1_div_89_div_86_div_8_Template_div_click_1_listener() {
      const reg_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.openEventQr(reg_r10));
    });
    \u0275\u0275element(2, "img", 93);
    \u0275\u0275elementStart(3, "div", 94);
    \u0275\u0275element(4, "i", 95);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 96)(6, "strong", 97);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 98);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 99);
    \u0275\u0275element(12, "i", 80);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 100)(15, "button", 101);
    \u0275\u0275listener("click", function MemberProfileComponent_div_1_div_89_div_86_div_8_Template_button_click_15_listener() {
      const reg_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.openEventQr(reg_r10));
    });
    \u0275\u0275element(16, "i", 102);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 103);
    \u0275\u0275listener("click", function MemberProfileComponent_div_1_div_89_div_86_div_8_Template_button_click_17_listener() {
      const reg_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.downloadEventQr(reg_r10));
    });
    \u0275\u0275element(18, "i", 104);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const reg_r10 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", reg_r10.qr_code, \u0275\u0275sanitizeUrl)("alt", reg_r10.title);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(reg_r10.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(10, 7, reg_r10.event_date, "MMM d, y"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r2.getAttStatusClass(reg_r10));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(10, _c1, !reg_r10.check_in_time, reg_r10.check_in_time && !reg_r10.check_out_time, reg_r10.check_out_time));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.getAttStatusLabel(reg_r10), " ");
  }
}
function MemberProfileComponent_div_1_div_89_div_86_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 85)(1, "div", 86);
    \u0275\u0275element(2, "i", 87);
    \u0275\u0275elementStart(3, "h4");
    \u0275\u0275text(4, "My Event QR Badges");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 88);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 89);
    \u0275\u0275template(8, MemberProfileComponent_div_1_div_89_div_86_div_8_Template, 19, 14, "div", 90);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2("", ctx_r2.myEventRegistrations.length, " registration", ctx_r2.myEventRegistrations.length !== 1 ? "s" : "", "");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.myEventRegistrations);
  }
}
function MemberProfileComponent_div_1_div_89_div_87_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 105);
    \u0275\u0275element(1, "div", 106);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Loading event QR badges\u2026");
    \u0275\u0275elementEnd()();
  }
}
function MemberProfileComponent_div_1_div_89_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 60)(1, "div", 61)(2, "div", 62)(3, "div", 63);
    \u0275\u0275element(4, "i", 64);
    \u0275\u0275text(5, " Personal Information ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 65)(7, "div", 66)(8, "span");
    \u0275\u0275text(9, "Full Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "strong");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 66)(13, "span");
    \u0275\u0275text(14, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "strong");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 66)(18, "span");
    \u0275\u0275text(19, "Phone");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "strong");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 66)(23, "span");
    \u0275\u0275text(24, "Address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "strong");
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 66)(28, "span");
    \u0275\u0275text(29, "Specialty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "strong");
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(32, MemberProfileComponent_div_1_div_89_div_32_Template, 5, 1, "div", 67);
    \u0275\u0275elementStart(33, "div", 66)(34, "span");
    \u0275\u0275text(35, "PRC License No.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "strong");
    \u0275\u0275text(37);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "div", 66)(39, "span");
    \u0275\u0275text(40, "Member Since");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "strong");
    \u0275\u0275text(42);
    \u0275\u0275pipe(43, "date");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(44, "div", 62)(45, "div", 63);
    \u0275\u0275element(46, "i", 68);
    \u0275\u0275text(47, " Membership Status ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "div", 65)(49, "div", 66)(50, "span");
    \u0275\u0275text(51, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "span", 69);
    \u0275\u0275element(53, "i", 70);
    \u0275\u0275text(54);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(55, "div", 66)(56, "span");
    \u0275\u0275text(57, "CPD Compliance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "span", 69);
    \u0275\u0275text(59);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(60, "div", 66)(61, "span");
    \u0275\u0275text(62, "CPD Units Earned");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "strong");
    \u0275\u0275text(64);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(65, "div", 66)(66, "span");
    \u0275\u0275text(67, "Events Attended");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "strong");
    \u0275\u0275text(69);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(70, "div", 66)(71, "span");
    \u0275\u0275text(72, "Certificates Earned");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(73, "strong");
    \u0275\u0275text(74);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(75, "div", 66)(76, "span");
    \u0275\u0275text(77, "Professional Track");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(78, "strong");
    \u0275\u0275text(79);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(80, "div", 66)(81, "span");
    \u0275\u0275text(82, "Membership Tier");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(83, "strong");
    \u0275\u0275text(84);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275template(85, MemberProfileComponent_div_1_div_89_div_85_Template, 19, 15, "div", 71)(86, MemberProfileComponent_div_1_div_89_div_86_Template, 9, 3, "div", 72)(87, MemberProfileComponent_div_1_div_89_div_87_Template, 4, 0, "div", 73);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate1("", ctx_r2.current.name, ", M.D.");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.current.email);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.current.phoneNumber);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.current.address);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.current.specialty);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.current.subSpecialty);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.current.prcLicense);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(43, 31, ctx_r2.current.since, "MMMM d, yyyy"));
    \u0275\u0275advance(10);
    \u0275\u0275classProp("green", ctx_r2.current.isActive)("red", !ctx_r2.current.isActive);
    \u0275\u0275advance();
    \u0275\u0275classProp("bi-check-circle-fill", ctx_r2.current.isActive)("bi-x-circle-fill", !ctx_r2.current.isActive);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.current.isActive ? "Active" : "Inactive", " ");
    \u0275\u0275advance(4);
    \u0275\u0275classProp("green", ctx_r2.current.isCpdCompliant)("orange", !ctx_r2.current.isCpdCompliant);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.current.isCpdCompliant ? "Compliant" : "Non-compliant", " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2("", ctx_r2.current.cpdUnits, " / ", ctx_r2.current.cpdRequired, "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.current.eventsAttended);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.current.certsEarned);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.current.track);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.current.tier);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.isDuesLoading && ctx_r2.duesData);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.myEventRegistrations.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.isLoadingRegs);
  }
}
function MemberProfileComponent_div_1_div_90_div_23_a_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 126);
    \u0275\u0275text(1, "Pay Now");
    \u0275\u0275elementEnd();
  }
}
function MemberProfileComponent_div_1_div_90_div_23_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 127);
    \u0275\u0275text(1, "Pending verification");
    \u0275\u0275elementEnd();
  }
}
function MemberProfileComponent_div_1_div_90_div_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 123);
    \u0275\u0275element(1, "i", 76);
    \u0275\u0275elementStart(2, "span")(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " \u2014 Unpaid dues may affect your membership standing and CPD enrollment eligibility. ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, MemberProfileComponent_div_1_div_90_div_23_a_6_Template, 2, 0, "a", 124)(7, MemberProfileComponent_div_1_div_90_div_23_span_7_Template, 2, 0, "span", 125);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Dues ", ctx_r2.duesStatusLabel, "");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.canPayDues);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.duesData.status === "pending");
  }
}
function MemberProfileComponent_div_1_div_90_div_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 128)(1, "div", 129);
    \u0275\u0275element(2, "i", 130);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 131)(4, "div", 132);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 133);
    \u0275\u0275element(7, "i", 134);
    \u0275\u0275text(8);
    \u0275\u0275element(9, "i", 27);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "span", 135);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 136);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const act_r11 = ctx.$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(act_r11.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", act_r11.org, " \xA0\xB7\xA0 ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", act_r11.date, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", act_r11.type.replace(" ", "").toLowerCase());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(act_r11.type);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("+", act_r11.units, " units");
  }
}
function MemberProfileComponent_div_1_div_90_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 60)(1, "div", 107)(2, "div", 108)(3, "div", 109);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(4, "svg", 110);
    \u0275\u0275element(5, "circle", 111)(6, "circle", 112);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(7, "div", 113)(8, "strong");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275text(11, "units");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(12, "div", 114)(13, "h3");
    \u0275\u0275text(14, "CPD Compliance Progress");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "p", 115);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 116);
    \u0275\u0275element(18, "div", 117);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 118)(20, "span", 119);
    \u0275\u0275element(21, "i", 70);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(23, MemberProfileComponent_div_1_div_90_div_23_Template, 8, 3, "div", 120);
    \u0275\u0275elementStart(24, "div", 121);
    \u0275\u0275template(25, MemberProfileComponent_div_1_div_90_div_25_Template, 15, 6, "div", 122);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275styleMap("--pct:" + ctx_r2.current.cpdUnits / ctx_r2.current.cpdRequired * 100);
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("stroke-dashoffset", 213.6 - 213.6 * ctx_r2.current.cpdUnits / ctx_r2.current.cpdRequired);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.current.cpdUnits);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" PRC 3-year requirement period \xB7 Target: ", ctx_r2.current.cpdRequired, " units ");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r2.current.cpdUnits / ctx_r2.current.cpdRequired * 100, "%");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("met", ctx_r2.current.cpdUnits >= ctx_r2.current.cpdRequired)("short", ctx_r2.current.cpdUnits < ctx_r2.current.cpdRequired);
    \u0275\u0275advance();
    \u0275\u0275classProp("bi-check-circle-fill", ctx_r2.current.cpdUnits >= ctx_r2.current.cpdRequired)("bi-hourglass-split", ctx_r2.current.cpdUnits < ctx_r2.current.cpdRequired);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.current.cpdUnits >= ctx_r2.current.cpdRequired ? "Requirement Met" : ctx_r2.remainingCpdForRenewal + " units remaining", " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.isDuesLoading && ctx_r2.duesData && ctx_r2.duesData.status !== "paid");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.current.cpdActivities);
  }
}
function MemberProfileComponent_div_1_div_91_div_7_a_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 126);
    \u0275\u0275text(1, "Pay Now");
    \u0275\u0275elementEnd();
  }
}
function MemberProfileComponent_div_1_div_91_div_7_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 127);
    \u0275\u0275text(1, "Pending verification");
    \u0275\u0275elementEnd();
  }
}
function MemberProfileComponent_div_1_div_91_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 164);
    \u0275\u0275element(1, "i", 76);
    \u0275\u0275elementStart(2, "span")(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " \u2014 Good standing requires up-to-date dues. License renewal may be blocked until dues are settled. ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, MemberProfileComponent_div_1_div_91_div_7_a_6_Template, 2, 0, "a", 124)(7, MemberProfileComponent_div_1_div_91_div_7_span_7_Template, 2, 0, "span", 125);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Dues ", ctx_r2.duesStatusLabel, "");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.canPayDues);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.duesData.status === "pending");
  }
}
function MemberProfileComponent_div_1_div_91_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 50);
    \u0275\u0275element(1, "i", 51);
    \u0275\u0275elementStart(2, "div");
    \u0275\u0275text(3, " License expires in ");
    \u0275\u0275elementStart(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, " \u2014 need ");
    \u0275\u0275elementStart(7, "strong");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275text(9, " more CPD units. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 53);
    \u0275\u0275listener("click", function MemberProfileComponent_div_1_div_91_div_8_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.requestRenewal());
    });
    \u0275\u0275text(11, " Request Renewal ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", ctx_r2.specialtyLicenseDaysLeft, " days");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.remainingCpdForRenewal);
  }
}
function MemberProfileComponent_div_1_div_91_div_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 54);
    \u0275\u0275element(1, "i", 55);
    \u0275\u0275elementStart(2, "div")(3, "strong");
    \u0275\u0275text(4, "URGENT:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 53);
    \u0275\u0275listener("click", function MemberProfileComponent_div_1_div_91_div_9_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.requestRenewal());
    });
    \u0275\u0275text(7, "Renew Now");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" License expires in ", ctx_r2.specialtyLicenseDaysLeft, " days! ");
  }
}
function MemberProfileComponent_div_1_div_91_span_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 165);
    \u0275\u0275text(1, "\u2714 Verified");
    \u0275\u0275elementEnd();
  }
}
function MemberProfileComponent_div_1_div_91_div_16_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 171);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.specialtyProfile.subSpecialty, " ");
  }
}
function MemberProfileComponent_div_1_div_91_div_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "div", 166)(2, "div", 167);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "div", 168);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, MemberProfileComponent_div_1_div_91_div_16_div_7_Template, 2, 1, "div", 169);
    \u0275\u0275elementStart(8, "div", 170);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 65)(11, "div", 66)(12, "span");
    \u0275\u0275text(13, "Board Certified");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "strong");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 66)(17, "span");
    \u0275\u0275text(18, "License Expiry");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "strong");
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 66)(22, "span");
    \u0275\u0275text(23, "Training Institution");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "strong");
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 66)(27, "span");
    \u0275\u0275text(28, "Years in Practice");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "strong");
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r2.specialtyProfile.specialtyIcon, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.specialtyProfile.specialty);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.specialtyProfile.subSpecialty);
    \u0275\u0275advance();
    \u0275\u0275classProp("expiring", ctx_r2.specialtyLicenseDaysLeft <= 90);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" PRC: ", ctx_r2.specialtyProfile.prcLicense || ctx_r2.current.prcLicense, " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r2.specialtyProfile.boardCertYear || "N/A");
    \u0275\u0275advance(4);
    \u0275\u0275classProp("expiring", ctx_r2.specialtyLicenseDaysLeft <= 90);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.specialtyProfile.licenseExpiry);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.specialtyProfile.trainingInstitution || "N/A");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.specialtyProfile.yearsInPractice || "N/A");
  }
}
function MemberProfileComponent_div_1_div_91_div_17_option_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 180);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r16 = ctx.$implicit;
    \u0275\u0275property("value", s_r16);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", s_r16, " ");
  }
}
function MemberProfileComponent_div_1_div_91_div_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 172)(1, "div", 173)(2, "div", 174)(3, "label");
    \u0275\u0275text(4, "Specialty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "select", 175);
    \u0275\u0275twoWayListener("ngModelChange", function MemberProfileComponent_div_1_div_91_div_17_Template_select_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r15);
      const ctx_r2 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r2.specialtyProfile.specialty, $event) || (ctx_r2.specialtyProfile.specialty = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275template(6, MemberProfileComponent_div_1_div_91_div_17_option_6_Template, 2, 2, "option", 176);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 174)(8, "label");
    \u0275\u0275text(9, "Sub-specialty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "input", 177);
    \u0275\u0275twoWayListener("ngModelChange", function MemberProfileComponent_div_1_div_91_div_17_Template_input_ngModelChange_10_listener($event) {
      \u0275\u0275restoreView(_r15);
      const ctx_r2 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r2.specialtyProfile.subSpecialty, $event) || (ctx_r2.specialtyProfile.subSpecialty = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 173)(12, "div", 174)(13, "label");
    \u0275\u0275text(14, "PRC License No.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "input", 175);
    \u0275\u0275twoWayListener("ngModelChange", function MemberProfileComponent_div_1_div_91_div_17_Template_input_ngModelChange_15_listener($event) {
      \u0275\u0275restoreView(_r15);
      const ctx_r2 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r2.specialtyProfile.prcLicense, $event) || (ctx_r2.specialtyProfile.prcLicense = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 174)(17, "label");
    \u0275\u0275text(18, "License Expiry");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "input", 178);
    \u0275\u0275twoWayListener("ngModelChange", function MemberProfileComponent_div_1_div_91_div_17_Template_input_ngModelChange_19_listener($event) {
      \u0275\u0275restoreView(_r15);
      const ctx_r2 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r2.specialtyProfile.licenseExpiryRaw, $event) || (ctx_r2.specialtyProfile.licenseExpiryRaw = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 173)(21, "div", 174)(22, "label");
    \u0275\u0275text(23, "Training Institution");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "input", 175);
    \u0275\u0275twoWayListener("ngModelChange", function MemberProfileComponent_div_1_div_91_div_17_Template_input_ngModelChange_24_listener($event) {
      \u0275\u0275restoreView(_r15);
      const ctx_r2 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r2.specialtyProfile.trainingInstitution, $event) || (ctx_r2.specialtyProfile.trainingInstitution = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 174)(26, "label");
    \u0275\u0275text(27, "Years in Practice");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "input", 179);
    \u0275\u0275twoWayListener("ngModelChange", function MemberProfileComponent_div_1_div_91_div_17_Template_input_ngModelChange_28_listener($event) {
      \u0275\u0275restoreView(_r15);
      const ctx_r2 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r2.specialtyProfile.yearsInPractice, $event) || (ctx_r2.specialtyProfile.yearsInPractice = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.specialtyProfile.specialty);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.specialties);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.specialtyProfile.subSpecialty);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.specialtyProfile.prcLicense);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.specialtyProfile.licenseExpiryRaw);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.specialtyProfile.trainingInstitution);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.specialtyProfile.yearsInPractice);
  }
}
function MemberProfileComponent_div_1_div_91_button_56_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 181);
    \u0275\u0275listener("click", function MemberProfileComponent_div_1_div_91_button_56_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.addMembership());
    });
    \u0275\u0275text(1, " + Add ");
    \u0275\u0275elementEnd();
  }
}
function MemberProfileComponent_div_1_div_91_div_58_button_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 189);
    \u0275\u0275listener("click", function MemberProfileComponent_div_1_div_91_div_58_button_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r18);
      const i_r19 = \u0275\u0275nextContext().index;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.removeMembership(i_r19));
    });
    \u0275\u0275element(1, "i", 190);
    \u0275\u0275elementEnd();
  }
}
function MemberProfileComponent_div_1_div_91_div_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 182)(1, "span", 183);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 184)(4, "div", 185);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 186);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span", 187);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, MemberProfileComponent_div_1_div_91_div_58_button_10_Template, 2, 0, "button", 188);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r20 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r20.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(m_r20.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r20.role);
    \u0275\u0275advance();
    \u0275\u0275classProp("active", m_r20.active)("expired", !m_r20.active);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r20.active ? "Active" : "Expired");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.specialtyEditMode);
  }
}
function MemberProfileComponent_div_1_div_91_div_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 191);
    \u0275\u0275text(1, " No memberships added. ");
    \u0275\u0275elementEnd();
  }
}
function MemberProfileComponent_div_1_div_91_button_65_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 181);
    \u0275\u0275listener("click", function MemberProfileComponent_div_1_div_91_button_65_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.addFellowship());
    });
    \u0275\u0275text(1, " + Add ");
    \u0275\u0275elementEnd();
  }
}
function MemberProfileComponent_div_1_div_91_div_67_button_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 189);
    \u0275\u0275listener("click", function MemberProfileComponent_div_1_div_91_div_67_button_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r22);
      const i_r23 = \u0275\u0275nextContext().index;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.removeFellowship(i_r23));
    });
    \u0275\u0275element(1, "i", 190);
    \u0275\u0275elementEnd();
  }
}
function MemberProfileComponent_div_1_div_91_div_67_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 182)(1, "span", 183);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 184)(4, "div", 185);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 186);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span", 187);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, MemberProfileComponent_div_1_div_91_div_67_button_10_Template, 2, 0, "button", 188);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r24 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r24.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(f_r24.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", f_r24.organization, " \xB7 ", f_r24.year, "");
    \u0275\u0275advance();
    \u0275\u0275classProp("active", f_r24.isActive)("expired", !f_r24.isActive);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(f_r24.isActive ? "Active" : "Expired");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.specialtyEditMode);
  }
}
function MemberProfileComponent_div_1_div_91_div_68_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 191);
    \u0275\u0275text(1, " No fellowships added yet. ");
    \u0275\u0275elementEnd();
  }
}
function MemberProfileComponent_div_1_div_91_span_74_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 194);
    \u0275\u0275listener("click", function MemberProfileComponent_div_1_div_91_span_74_button_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r25);
      const i_r26 = \u0275\u0275nextContext().index;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.removeInterest(i_r26));
    });
    \u0275\u0275text(1, " \xD7 ");
    \u0275\u0275elementEnd();
  }
}
function MemberProfileComponent_div_1_div_91_span_74_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 192);
    \u0275\u0275text(1);
    \u0275\u0275template(2, MemberProfileComponent_div_1_div_91_span_74_button_2_Template, 2, 0, "button", 193);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const interest_r27 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", interest_r27, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.specialtyEditMode);
  }
}
function MemberProfileComponent_div_1_div_91_ng_container_75_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 197);
    \u0275\u0275listener("click", function MemberProfileComponent_div_1_div_91_ng_container_75_button_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r28);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.showInterestInput = true);
    });
    \u0275\u0275text(1, " + Add Interest ");
    \u0275\u0275elementEnd();
  }
}
function MemberProfileComponent_div_1_div_91_ng_container_75_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 198)(1, "input", 199);
    \u0275\u0275twoWayListener("ngModelChange", function MemberProfileComponent_div_1_div_91_ng_container_75_div_2_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r29);
      const ctx_r2 = \u0275\u0275nextContext(4);
      \u0275\u0275twoWayBindingSet(ctx_r2.newInterestInput, $event) || (ctx_r2.newInterestInput = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("keyup.enter", function MemberProfileComponent_div_1_div_91_ng_container_75_div_2_Template_input_keyup_enter_1_listener() {
      \u0275\u0275restoreView(_r29);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.confirmAddInterest());
    })("keyup.escape", function MemberProfileComponent_div_1_div_91_ng_container_75_div_2_Template_input_keyup_escape_1_listener() {
      \u0275\u0275restoreView(_r29);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.cancelAddInterest());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 181);
    \u0275\u0275listener("click", function MemberProfileComponent_div_1_div_91_ng_container_75_div_2_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r29);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.confirmAddInterest());
    });
    \u0275\u0275text(3, " Add ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 181);
    \u0275\u0275listener("click", function MemberProfileComponent_div_1_div_91_ng_container_75_div_2_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r29);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.cancelAddInterest());
    });
    \u0275\u0275text(5, " Cancel ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.newInterestInput);
  }
}
function MemberProfileComponent_div_1_div_91_ng_container_75_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, MemberProfileComponent_div_1_div_91_ng_container_75_button_1_Template, 2, 0, "button", 195)(2, MemberProfileComponent_div_1_div_91_ng_container_75_div_2_Template, 6, 1, "div", 196);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.showInterestInput);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.showInterestInput);
  }
}
function MemberProfileComponent_div_1_div_91_div_81_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 206);
    \u0275\u0275text(1, "You");
    \u0275\u0275elementEnd();
  }
}
function MemberProfileComponent_div_1_div_91_div_81_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 200)(1, "div", 201)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, MemberProfileComponent_div_1_div_91_div_81_span_6_Template, 2, 0, "span", 202);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 203);
    \u0275\u0275element(8, "div", 204);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 205);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const spec_r30 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(spec_r30.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(spec_r30.name);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", spec_r30.isYours);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", spec_r30.percentage, "%");
    \u0275\u0275classProp("yours", spec_r30.isYours);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(spec_r30.count);
  }
}
function MemberProfileComponent_div_1_div_91_div_82_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 207);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.specialtyToastMsg, " ");
  }
}
function MemberProfileComponent_div_1_div_91_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 60)(1, "div", 137)(2, "h3");
    \u0275\u0275element(3, "i", 138);
    \u0275\u0275text(4, " Specialty & Professional Profile ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 139);
    \u0275\u0275listener("click", function MemberProfileComponent_div_1_div_91_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggleSpecialtyEdit());
    });
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, MemberProfileComponent_div_1_div_91_div_7_Template, 8, 3, "div", 140)(8, MemberProfileComponent_div_1_div_91_div_8_Template, 12, 2, "div", 7)(9, MemberProfileComponent_div_1_div_91_div_9_Template, 8, 1, "div", 8);
    \u0275\u0275elementStart(10, "div", 141)(11, "div", 62)(12, "div", 63);
    \u0275\u0275element(13, "i", 138);
    \u0275\u0275text(14, " Primary Specialty ");
    \u0275\u0275template(15, MemberProfileComponent_div_1_div_91_span_15_Template, 2, 0, "span", 142);
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, MemberProfileComponent_div_1_div_91_div_16_Template, 31, 12, "div", 22)(17, MemberProfileComponent_div_1_div_91_div_17_Template, 29, 7, "div", 143);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 62)(19, "div", 63);
    \u0275\u0275element(20, "i", 144);
    \u0275\u0275text(21, " License Renewal Requirements ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 65)(23, "div", 66)(24, "span");
    \u0275\u0275text(25, "Required CPD (3-year cycle)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "strong");
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 66)(29, "span");
    \u0275\u0275text(30, "Earned CPD units");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "strong", 145);
    \u0275\u0275text(32);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 66)(34, "span");
    \u0275\u0275text(35, "Remaining");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "strong");
    \u0275\u0275text(37);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(38, "div", 146);
    \u0275\u0275element(39, "div", 117);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "div", 147)(41, "div", 148)(42, "span", 149);
    \u0275\u0275text(43);
    \u0275\u0275elementEnd();
    \u0275\u0275text(44, " Renewal fee paid (\u20B11,200) ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "div", 148)(46, "span", 149);
    \u0275\u0275text(47);
    \u0275\u0275elementEnd();
    \u0275\u0275text(48, " Certificate of Good Standing ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(49, "button", 150);
    \u0275\u0275listener("click", function MemberProfileComponent_div_1_div_91_Template_button_click_49_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.requestRenewal());
    });
    \u0275\u0275text(50);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(51, "div", 151)(52, "div", 63)(53, "span");
    \u0275\u0275element(54, "i", 152);
    \u0275\u0275text(55, " Professional Memberships");
    \u0275\u0275elementEnd();
    \u0275\u0275template(56, MemberProfileComponent_div_1_div_91_button_56_Template, 2, 0, "button", 153);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "div", 154);
    \u0275\u0275template(58, MemberProfileComponent_div_1_div_91_div_58_Template, 11, 9, "div", 155)(59, MemberProfileComponent_div_1_div_91_div_59_Template, 2, 0, "div", 156);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(60, "div", 151)(61, "div", 63)(62, "span");
    \u0275\u0275element(63, "i", 41);
    \u0275\u0275text(64, " Fellowships & Advanced Certifications");
    \u0275\u0275elementEnd();
    \u0275\u0275template(65, MemberProfileComponent_div_1_div_91_button_65_Template, 2, 0, "button", 153);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "div", 154);
    \u0275\u0275template(67, MemberProfileComponent_div_1_div_91_div_67_Template, 11, 10, "div", 155)(68, MemberProfileComponent_div_1_div_91_div_68_Template, 2, 0, "div", 156);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(69, "div", 151)(70, "div", 63);
    \u0275\u0275element(71, "i", 157);
    \u0275\u0275text(72, " Clinical Interests & Expertise ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(73, "div", 158);
    \u0275\u0275template(74, MemberProfileComponent_div_1_div_91_span_74_Template, 3, 2, "span", 159)(75, MemberProfileComponent_div_1_div_91_ng_container_75_Template, 3, 2, "ng-container", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(76, "div", 151)(77, "div", 63);
    \u0275\u0275element(78, "i", 160);
    \u0275\u0275text(79, " Specialty Distribution in PMS ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(80, "div", 161);
    \u0275\u0275template(81, MemberProfileComponent_div_1_div_91_div_81_Template, 11, 8, "div", 162);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(82, MemberProfileComponent_div_1_div_91_div_82_Template, 2, 1, "div", 163);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", ctx_r2.specialtyEditMode ? "\u2713 Save Changes" : "\u270F\uFE0F Edit Profile", " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.isDuesLoading && ctx_r2.duesData && ctx_r2.duesData.status !== "paid");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.specialtyLicenseDaysLeft <= 90 && ctx_r2.specialtyLicenseDaysLeft > 30);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.specialtyLicenseDaysLeft <= 30 && ctx_r2.specialtyLicenseDaysLeft > 0);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", ctx_r2.specialtyProfile.isVerified);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.specialtyEditMode);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.specialtyEditMode);
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate1("", ctx_r2.cpdRequired, " units");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", ctx_r2.current.cpdUnits, " units");
    \u0275\u0275advance(4);
    \u0275\u0275classProp("text-danger", ctx_r2.remainingCpdForRenewal > 0)("text-success", ctx_r2.remainingCpdForRenewal === 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.remainingCpdForRenewal === 0 ? "Requirement met \u2713" : ctx_r2.remainingCpdForRenewal + " units", " ");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r2.cpdProgressPercent, "%");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("done", ctx_r2.specialtyProfile.licenseRenewalFeePaid);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.specialtyProfile.licenseRenewalFeePaid ? "\u2713" : "\u25CB");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("done", ctx_r2.specialtyProfile.goodStanding);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.specialtyProfile.goodStanding ? "\u2713" : "\u25CB");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r2.isEligibleForRenewal);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.isEligibleForRenewal ? "Proceed to License Renewal" : "Not yet eligible", " ");
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", ctx_r2.specialtyEditMode);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.specialtyProfile.memberships);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.specialtyProfile.memberships.length === 0);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", ctx_r2.specialtyEditMode);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.specialtyProfile.fellowships);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.specialtyProfile.fellowships.length === 0);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngForOf", ctx_r2.specialtyProfile.clinicalInterests);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.specialtyEditMode);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngForOf", ctx_r2.specialtyDistribution);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.showSpecialtyToast);
  }
}
function MemberProfileComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275template(1, MemberProfileComponent_div_1_div_1_Template, 11, 7, "div", 7)(2, MemberProfileComponent_div_1_div_2_Template, 8, 1, "div", 8)(3, MemberProfileComponent_div_1_div_3_Template, 8, 0, "div", 9);
    \u0275\u0275elementStart(4, "div", 10)(5, "div", 11)(6, "div", 12);
    \u0275\u0275element(7, "i", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div")(9, "h1", 14);
    \u0275\u0275text(10, "Member Profile");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 15);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "div", 16);
    \u0275\u0275element(14, "i", 17);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 18)(17, "div", 19)(18, "div", 20);
    \u0275\u0275template(19, MemberProfileComponent_div_1_img_19_Template, 1, 1, "img", 21)(20, MemberProfileComponent_div_1_span_20_Template, 2, 1, "span", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "h2", 23);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "p", 24);
    \u0275\u0275text(24);
    \u0275\u0275template(25, MemberProfileComponent_div_1_span_25_Template, 2, 1, "span", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 25)(27, "span");
    \u0275\u0275element(28, "i", 26);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "span");
    \u0275\u0275element(31, "i", 27);
    \u0275\u0275text(32);
    \u0275\u0275pipe(33, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "a", 28);
    \u0275\u0275element(35, "i", 29);
    \u0275\u0275text(36, " View Membership Card ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "div", 30)(38, "div", 31)(39, "div", 32);
    \u0275\u0275element(40, "i", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "div", 34)(42, "span", 35);
    \u0275\u0275text(43, "CPD Compliance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "span", 36);
    \u0275\u0275text(45);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "span", 37);
    \u0275\u0275text(47);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(48, "div", 38);
    \u0275\u0275element(49, "div", 39);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(50, "div", 31)(51, "div", 32);
    \u0275\u0275element(52, "i", 40);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "div", 34)(54, "span", 35);
    \u0275\u0275text(55, "Membership Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "span", 36);
    \u0275\u0275text(57);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "span", 37);
    \u0275\u0275text(59);
    \u0275\u0275pipe(60, "titlecase");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(61, "div", 31)(62, "div", 32);
    \u0275\u0275element(63, "i", 41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(64, "div", 34)(65, "span", 35);
    \u0275\u0275text(66, "Certificates");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(67, "span", 36);
    \u0275\u0275text(68);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(69, "span", 37);
    \u0275\u0275text(70);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(71, "div", 31)(72, "div", 32);
    \u0275\u0275element(73, "i", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(74, "div", 34)(75, "span", 35);
    \u0275\u0275text(76, "License Expiry");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(77, "span", 36);
    \u0275\u0275text(78);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(79, "span", 37);
    \u0275\u0275text(80);
    \u0275\u0275pipe(81, "date");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(82, "div", 42)(83, "button", 43);
    \u0275\u0275listener("click", function MemberProfileComponent_div_1_Template_button_click_83_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.prevTab());
    });
    \u0275\u0275element(84, "i", 44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(85, "div", 45);
    \u0275\u0275template(86, MemberProfileComponent_div_1_button_86_Template, 2, 3, "button", 46);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(87, "button", 47);
    \u0275\u0275listener("click", function MemberProfileComponent_div_1_Template_button_click_87_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.nextTab());
    });
    \u0275\u0275element(88, "i", 48);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(89, MemberProfileComponent_div_1_div_89_Template, 88, 34, "div", 49)(90, MemberProfileComponent_div_1_div_90_Template, 26, 19, "div", 49)(91, MemberProfileComponent_div_1_div_91_Template, 83, 34, "div", 49);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.licenseDaysLeft <= 90 && ctx_r2.licenseDaysLeft > 30);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.licenseDaysLeft <= 30 && ctx_r2.licenseDaysLeft > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.licenseDaysLeft <= 0);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate2("", ctx_r2.current.name, ", M.D. \xB7 ", ctx_r2.current.specialty, "");
    \u0275\u0275advance();
    \u0275\u0275classProp("mp-active", ctx_r2.current.isActive);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.current.isActive ? "Active Member" : "Inactive", " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r2.profilePictureUrl);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.profilePictureUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r2.current.name, ", M.D.");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.current.specialty);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.current.subSpecialty);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r2.current.prcLicense, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" Since ", \u0275\u0275pipeBind2(33, 42, ctx_r2.current.since, "yyyy"), "");
    \u0275\u0275advance(6);
    \u0275\u0275classProp("compliant", ctx_r2.current.isCpdCompliant)("non-compliant", !ctx_r2.current.isCpdCompliant);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate2("", ctx_r2.current.cpdUnits, "/", ctx_r2.current.cpdRequired, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.current.isCpdCompliant ? "Compliant" : "Needs units");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r2.current.cpdUnits / ctx_r2.current.cpdRequired * 100, "%");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r2.current.isActive ? "Active" : "Inactive");
    \u0275\u0275advance();
    \u0275\u0275classProp("paid", ctx_r2.current.paymentStatus === "paid")("unpaid", ctx_r2.current.paymentStatus !== "paid");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Dues ", \u0275\u0275pipeBind1(60, 45, ctx_r2.current.paymentStatus), "");
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r2.current.certsEarned);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r2.current.eventsAttended, " events attended");
    \u0275\u0275advance(7);
    \u0275\u0275classProp("expiring", ctx_r2.licenseDaysLeft <= 90);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx_r2.licenseDaysLeft, " days");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(81, 47, ctx_r2.current.licExpiry, "MMM yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r2.tabIndex === 0);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r2.tabs);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.tabIndex === ctx_r2.tabs.length - 1);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.activeTab === "Overview");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.activeTab === "CPD / Training");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.activeTab === "Specialty");
  }
}
function MemberProfileComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r31 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 208);
    \u0275\u0275listener("click", function MemberProfileComponent_div_2_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r31);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeEventQr());
    });
    \u0275\u0275elementStart(1, "div", 209);
    \u0275\u0275listener("click", function MemberProfileComponent_div_2_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r31);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 210)(3, "div", 211)(4, "div", 212);
    \u0275\u0275element(5, "i", 87);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div")(7, "h4");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "button", 213);
    \u0275\u0275listener("click", function MemberProfileComponent_div_2_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r31);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeEventQr());
    });
    \u0275\u0275element(13, "i", 214);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 215);
    \u0275\u0275element(15, "img", 216);
    \u0275\u0275elementStart(16, "div", 217)(17, "span", 218);
    \u0275\u0275element(18, "i", 80);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "p", 219);
    \u0275\u0275text(21, "Present this QR to the admin at the event entrance.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 220)(23, "button", 221);
    \u0275\u0275listener("click", function MemberProfileComponent_div_2_Template_button_click_23_listener() {
      \u0275\u0275restoreView(_r31);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeEventQr());
    });
    \u0275\u0275text(24, "Close");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "button", 222);
    \u0275\u0275listener("click", function MemberProfileComponent_div_2_Template_button_click_25_listener() {
      \u0275\u0275restoreView(_r31);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.downloadEventQr(ctx_r2.activeEventQr));
    });
    \u0275\u0275element(26, "i", 104);
    \u0275\u0275text(27, " Download ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r2.activeEventQr.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(11, 7, ctx_r2.activeEventQr.event_date, "MMMM d, y"));
    \u0275\u0275advance(5);
    \u0275\u0275property("src", ctx_r2.activeEventQr.qr_code, \u0275\u0275sanitizeUrl)("alt", ctx_r2.activeEventQr.title);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r2.getAttStatusClass(ctx_r2.activeEventQr));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(10, _c1, !ctx_r2.activeEventQr.check_in_time, ctx_r2.activeEventQr.check_in_time && !ctx_r2.activeEventQr.check_out_time, ctx_r2.activeEventQr.check_out_time));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.getAttStatusLabel(ctx_r2.activeEventQr), " ");
  }
}
function buildMemberFromProfile(p, record, participation, cpdRequired = 45) {
  const fullName = [p.first_name, p.middle_name, p.last_name].filter(Boolean).join(" ");
  const initials = ((p.first_name?.[0] ?? "") + (p.last_name?.[0] ?? "")).toUpperCase() || "??";
  const memberId = p.license_number ? `PRC-${p.license_number}` : `PMS-${p.user_id}`;
  return {
    initials,
    name: fullName,
    email: p.email,
    specialty: p.specialty || "General Practice",
    subSpecialty: "",
    memberId,
    since: new Date(p.created_at),
    licExpiry: new Date((/* @__PURE__ */ new Date()).getFullYear() + 2, 11, 31),
    prcLicense: p.license_number || "N/A",
    address: p.address || "N/A",
    phoneNumber: p.phone_number || "N/A",
    bloodType: "N/A",
    emergencyContact: "N/A",
    isActive: p.status === "active",
    isCpdCompliant: record?.compliance_status === "compliant",
    linkedinConnected: false,
    track: "Regular Track",
    tier: "Regular",
    cpdUnits: record?.total_units ?? 0,
    cpdRequired,
    eventsAttended: participation?.length ?? 0,
    certsEarned: 0,
    cpdActivities: (participation ?? []).map((a) => ({
      name: a.title,
      org: a.location || "\u2014",
      date: a.date_attended,
      units: a.cpd_units,
      type: "Activity"
    })),
    paymentStatus: "unpaid",
    paymentStatusLabel: `${fullName} \u2014 ${p.status === "active" ? "ACTIVE" : "INACTIVE"}`,
    paymentNote: "Annual dues status pending",
    paymentHistory: [],
    documents: [],
    certificates: []
  };
}
var MemberProfileComponent = class _MemberProfileComponent {
  profileService;
  cpdService;
  api;
  toast;
  duesSvc;
  tabIndex = 0;
  get activeTab() {
    return this.tabs[this.tabIndex];
  }
  currentIndex = 0;
  showBack = false;
  tabs = [
    "Overview",
    "CPD / Training",
    "Specialty"
  ];
  profilePictureUrl = null;
  certSearch = "";
  certTypeFilter = "all";
  selectedCert = null;
  qrCodeDataUrl = "";
  certQrDataUrls = /* @__PURE__ */ new Map();
  isLoading = true;
  members = [];
  // ── Dues state ──
  duesData = null;
  isDuesLoading = true;
  // ── QR state ──
  isGeneratingQr = false;
  qrAlreadySaved = false;
  // ── Event Registrations (for QR display) ──
  myEventRegistrations = [];
  activeEventQr = null;
  // expanded registration QR
  isLoadingRegs = false;
  // ── Specialty tab state ──
  specialtyEditMode = false;
  showInterestInput = false;
  newInterestInput = "";
  showSpecialtyToast = false;
  specialtyToastMsg = "";
  specialties = [
    "Internal Medicine",
    "Cardiology",
    "Pediatrics",
    "Surgery",
    "OB-GYN",
    "Ophthalmology",
    "Dermatology",
    "Neurology",
    "Orthopedics",
    "Psychiatry",
    "Radiology",
    "Anesthesiology",
    "Family Medicine",
    "Emergency Medicine",
    "Infectious Disease",
    "Endocrinology",
    "Nephrology",
    "Pulmonology",
    "Rheumatology",
    "Oncology",
    "Urology",
    "ENT",
    "Pathology"
  ];
  specialtyIcons = {
    Cardiology: "\u2764\uFE0F",
    Neurology: "\u{1F9E0}",
    Pediatrics: "\u{1F476}",
    Surgery: "\u{1F52A}",
    "OB-GYN": "\u{1F931}",
    Ophthalmology: "\u{1F441}\uFE0F",
    Dermatology: "\u{1F9F4}",
    Orthopedics: "\u{1F9B4}",
    Psychiatry: "\u{1F9D8}",
    Radiology: "\u{1FA7B}",
    Anesthesiology: "\u{1F489}",
    "Family Medicine": "\u{1F3E0}",
    "Emergency Medicine": "\u{1F691}",
    "Internal Medicine": "\u{1FAC0}",
    "Infectious Disease": "\u{1F9A0}",
    Endocrinology: "\u{1F52C}",
    Nephrology: "\u{1FAD8}",
    Pulmonology: "\u{1FAC1}",
    Rheumatology: "\u{1F48A}",
    Oncology: "\u{1F397}\uFE0F",
    Urology: "\u{1FA7A}",
    ENT: "\u{1F442}",
    Pathology: "\u{1F52D}"
  };
  specialtyProfile = {
    specialty: "",
    subSpecialty: "",
    specialtyIcon: "\u{1F3E5}",
    prcLicense: "",
    boardCertYear: "",
    boardExam: "",
    licenseExpiry: "Dec 31, 2027",
    licenseExpiryRaw: "2027-12-31",
    trainingInstitution: "",
    isVerified: true,
    yearsInPractice: 0,
    medicalSchool: "",
    residency: "",
    hospitalAffiliations: [],
    languages: ["English", "Filipino"],
    consultationModes: ["In-Person", "Telehealth"],
    memberships: [],
    fellowships: [],
    clinicalInterests: [],
    licenseRenewalFeePaid: false,
    goodStanding: true
  };
  cpdRequired = 45;
  // will be updated from DB on load
  specialtyDistribution = [
    {
      name: "Internal Medicine",
      icon: "\u{1FAC0}",
      count: 65,
      percentage: 65,
      isYours: false
    },
    {
      name: "Cardiology",
      icon: "\u2764\uFE0F",
      count: 38,
      percentage: 38,
      isYours: false
    },
    { name: "Surgery", icon: "\u{1F52A}", count: 52, percentage: 52, isYours: false },
    {
      name: "Pediatrics",
      icon: "\u{1F476}",
      count: 47,
      percentage: 47,
      isYours: false
    },
    { name: "OB-GYN", icon: "\u{1F931}", count: 34, percentage: 34, isYours: false },
    {
      name: "Ophthalmology",
      icon: "\u{1F441}\uFE0F",
      count: 22,
      percentage: 22,
      isYours: false
    },
    {
      name: "Dermatology",
      icon: "\u{1F9F4}",
      count: 18,
      percentage: 18,
      isYours: false
    }
  ];
  get current() {
    return this.members[this.currentIndex % this.members.length];
  }
  get licenseDaysLeft() {
    if (!this.current)
      return 0;
    return Math.ceil((this.current.licExpiry.getTime() - (/* @__PURE__ */ new Date()).getTime()) / (1e3 * 3600 * 24));
  }
  get specialtyLicenseDaysLeft() {
    return Math.ceil((new Date(this.specialtyProfile.licenseExpiryRaw).getTime() - Date.now()) / (1e3 * 3600 * 24));
  }
  get remainingCpdForRenewal() {
    return Math.max(0, this.cpdRequired - (this.current?.cpdUnits ?? 0));
  }
  get cpdProgressPercent() {
    if (!this.current)
      return 0;
    return Math.min(100, Math.round(this.current.cpdUnits / this.cpdRequired * 100));
  }
  get isEligibleForRenewal() {
    return this.remainingCpdForRenewal === 0 && this.specialtyProfile.licenseRenewalFeePaid && this.specialtyProfile.goodStanding;
  }
  get filteredCertificates() {
    if (!this.current)
      return [];
    let f = this.current.certificates;
    if (this.certSearch)
      f = f.filter((c) => c.title.toLowerCase().includes(this.certSearch.toLowerCase()));
    if (this.certTypeFilter !== "all")
      f = f.filter((c) => c.type === this.certTypeFilter);
    return f;
  }
  constructor(profileService, cpdService, api, toast, duesSvc) {
    this.profileService = profileService;
    this.cpdService = cpdService;
    this.api = api;
    this.toast = toast;
    this.duesSvc = duesSvc;
  }
  // ─────────────────────────────────────────────
  // Lifecycle
  // ─────────────────────────────────────────────
  ngOnInit() {
    return __async(this, null, function* () {
      const build = (p) => __async(this, null, function* () {
        forkJoin({
          record: this.cpdService.getMyRecord(),
          participation: this.cpdService.getMyParticipation(),
          requirements: this.cpdService.getRequirements()
        }).subscribe({
          next: (_0) => __async(this, [_0], function* ({ record, participation, requirements }) {
            const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
            const reqRow = (requirements.data ?? []).find((r) => r.year === currentYear) ?? (requirements.data ?? [])[0];
            const cpdRequired = reqRow?.required_units ?? 45;
            this.cpdRequired = cpdRequired;
            this.members = [
              buildMemberFromProfile(p, record.data, participation.data, cpdRequired)
            ];
            this.syncSpecialty(p, record.data);
            this.isLoading = false;
            this.tryLoadExistingQr(p);
            yield this.generateCertQrCodes();
            this.loadMyEventRegistrations();
          }),
          error: () => __async(this, null, function* () {
            this.members = [buildMemberFromProfile(p)];
            this.syncSpecialty(p);
            this.isLoading = false;
            this.tryLoadExistingQr(p);
            yield this.generateCertQrCodes();
            this.loadMyEventRegistrations();
          })
        });
      });
      this.profileService.avatar$.subscribe((url) => this.profilePictureUrl = url);
      this.loadDues();
      if (this.profileService.snapshot) {
        this.profilePictureUrl = this.profileService.avatarSnapshot;
        yield build(this.profileService.snapshot);
      } else {
        this.profileService.load().subscribe((res) => __async(this, null, function* () {
          if (res.data)
            yield build(res.data);
        }));
      }
    });
  }
  // ─────────────────────────────────────────────
  // QR — load existing token from DB via profile
  // ─────────────────────────────────────────────
  tryLoadExistingQr(p) {
    const token = p.qr_token;
    if (token) {
      QRCode.toDataURL(token, { width: 90, margin: 1 }).then((url) => {
        this.qrCodeDataUrl = url;
        this.qrAlreadySaved = true;
      });
    }
  }
  // ─────────────────────────────────────────────
  // QR — user clicks "Generate QR" button
  // ─────────────────────────────────────────────
  onGenerateQr() {
    return __async(this, null, function* () {
      this.isGeneratingQr = true;
      this.profileService.generateQr().subscribe({
        next: (res) => __async(this, null, function* () {
          if (res.success && res.data?.qr_token) {
            this.qrCodeDataUrl = yield QRCode.toDataURL(res.data.qr_token, {
              width: 90,
              margin: 1
            });
            this.qrAlreadySaved = true;
            this.showSpecialtyMsg("QR code generated and saved!");
          }
          this.isGeneratingQr = false;
        }),
        error: () => {
          this.showSpecialtyMsg("Failed to generate QR. Try again.");
          this.isGeneratingQr = false;
        }
      });
    });
  }
  // ─────────────────────────────────────────────
  // QR — only for certificates (member QR is now DB-driven)
  // ─────────────────────────────────────────────
  generateCertQrCodes() {
    return __async(this, null, function* () {
      if (!this.current)
        return;
      this.certQrDataUrls.clear();
      for (const cert of this.current.certificates) {
        this.certQrDataUrls.set(cert.id, yield QRCode.toDataURL(cert.verificationUrl, { width: 80, margin: 1 }));
      }
    });
  }
  onMemberChange() {
    return __async(this, null, function* () {
      yield this.generateCertQrCodes();
    });
  }
  loadDues() {
    this.duesSvc.getMyDues().subscribe({
      next: (res) => {
        this.duesData = res.data;
        this.isDuesLoading = false;
      },
      error: () => {
        this.isDuesLoading = false;
      }
    });
  }
  get duesStatusClass() {
    const m = { paid: "paid", pending: "pending", unpaid: "unpaid", rejected: "rejected" };
    return m[this.duesData?.status ?? "unpaid"] ?? "unpaid";
  }
  get duesStatusLabel() {
    const m = { paid: "Paid", pending: "Pending Verification", unpaid: "Unpaid", rejected: "Rejected \u2014 Resubmit" };
    return m[this.duesData?.status ?? "unpaid"] ?? "Unpaid";
  }
  get canPayDues() {
    return this.duesData?.status === "unpaid" || this.duesData?.status === "rejected";
  }
  setTab(i) {
    this.tabIndex = i;
  }
  prevTab() {
    if (this.tabIndex > 0)
      this.tabIndex--;
  }
  nextTab() {
    if (this.tabIndex < this.tabs.length - 1)
      this.tabIndex++;
  }
  prevMember() {
    this.currentIndex = (this.currentIndex - 1 + this.members.length) % this.members.length;
    this.tabIndex = 0;
    this.showBack = false;
    this.onMemberChange();
  }
  nextMember() {
    this.currentIndex = (this.currentIndex + 1) % this.members.length;
    this.tabIndex = 0;
    this.showBack = false;
    this.onMemberChange();
  }
  // ─────────────────────────────────────────────
  // Specialty
  // ─────────────────────────────────────────────
  syncSpecialty(p, record) {
    const specialty = p.specialty || "Internal Medicine";
    this.specialtyProfile.specialty = specialty;
    this.specialtyProfile.prcLicense = p.license_number || "";
    this.specialtyProfile.specialtyIcon = this.specialtyIcons[specialty] ?? "\u{1F3E5}";
    this.specialtyDistribution.forEach((d) => d.isYours = d.name === specialty);
    this.specialtyProfile.memberships = [
      {
        name: "Pampanga Medical Society",
        role: "Member",
        icon: "\u{1F3E5}",
        active: true
      },
      {
        name: "Philippine Medical Association",
        role: "Member",
        icon: "\u{1FA7A}",
        active: true
      }
    ];
    this.specialtyProfile.clinicalInterests = [
      "Patient Care",
      "Community Health"
    ];
  }
  toggleSpecialtyEdit() {
    if (this.specialtyEditMode) {
      this.specialtyProfile.specialtyIcon = this.specialtyIcons[this.specialtyProfile.specialty] ?? "\u{1F3E5}";
      this.profileService.update({
        specialty: this.specialtyProfile.specialty,
        license_number: this.specialtyProfile.prcLicense
      }).subscribe({
        next: () => {
          this.showSpecialtyMsg("Specialty profile saved");
          if (this.current)
            this.current.specialty = this.specialtyProfile.specialty;
        },
        error: () => this.showSpecialtyMsg("Save failed \u2014 try again")
      });
    }
    this.specialtyEditMode = !this.specialtyEditMode;
  }
  requestRenewal() {
    if (this.isEligibleForRenewal)
      this.showSpecialtyMsg("Redirecting to PRC renewal portal\u2026");
    else
      this.showSpecialtyMsg("Complete all requirements first.");
  }
  // ─────────────────────────────────────────────
  // Certificates / docs / license
  // ─────────────────────────────────────────────
  renewLicense() {
    if (this.remainingCpdForRenewal === 0)
      alert("Redirecting to PRC online renewal portal...");
    else
      alert(`You need ${this.remainingCpdForRenewal} more CPD units first.`);
  }
  viewCertificate(cert) {
    this.selectedCert = cert;
  }
  closeModal() {
    this.selectedCert = null;
  }
  downloadCertificate(cert) {
    alert(`Downloading: ${cert.title}`);
  }
  shareCertificate(cert) {
    navigator.share?.({ title: cert.title, url: cert.verificationUrl });
  }
  printCertificate(cert) {
    const w = window.open("", "_blank");
    if (w) {
      w.document.write(`<html><body style="font-family:sans-serif;padding:40px;text-align:center"><h1>${cert.title}</h1><p>${this.current.name}, M.D.</p><p>PRC: ${this.current.prcLicense}</p><p>${cert.issueDate.toDateString()}</p></body></html>`);
      w.document.close();
      w.print();
    }
  }
  viewDoc(doc) {
    alert(`Viewing: ${doc.name}`);
  }
  getCertIcon(type) {
    return {
      membership: "\u{1F194}",
      cpd: "\u{1F4D8}",
      license: "\u{1F4DC}",
      goodstanding: "\u2B50",
      attendance: "\u{1F4CB}",
      service: "\u{1F91D}"
    }[type] ?? "\u{1F4C4}";
  }
  // ─────────────────────────────────────────────
  // Memberships / fellowships / interests
  // ─────────────────────────────────────────────
  addMembership() {
    this.specialtyProfile.memberships.push({
      name: "New Organization",
      role: "Member",
      icon: "\u{1F3DB}\uFE0F",
      active: true
    });
  }
  removeMembership(i) {
    this.specialtyProfile.memberships.splice(i, 1);
  }
  addFellowship() {
    this.specialtyProfile.fellowships.push({
      name: "New Fellowship",
      organization: "",
      year: (/* @__PURE__ */ new Date()).getFullYear().toString(),
      icon: "\u{1F3C6}",
      isActive: true
    });
  }
  removeFellowship(i) {
    this.specialtyProfile.fellowships.splice(i, 1);
  }
  confirmAddInterest() {
    const t = this.newInterestInput.trim();
    if (t)
      this.specialtyProfile.clinicalInterests.push(t);
    this.newInterestInput = "";
    this.showInterestInput = false;
  }
  cancelAddInterest() {
    this.newInterestInput = "";
    this.showInterestInput = false;
  }
  removeInterest(i) {
    this.specialtyProfile.clinicalInterests.splice(i, 1);
  }
  // ─────────────────────────────────────────────
  // Event Registrations / QR
  // ─────────────────────────────────────────────
  loadMyEventRegistrations() {
    this.isLoadingRegs = true;
    this.api.get("events/user/registrations").subscribe({
      next: (res) => {
        this.myEventRegistrations = (res.data || []).filter((r) => r.qr_code).sort((a, b) => new Date(b.event_date).getTime() - new Date(a.event_date).getTime());
        this.isLoadingRegs = false;
      },
      error: () => {
        this.isLoadingRegs = false;
      }
    });
  }
  openEventQr(reg) {
    this.activeEventQr = reg;
  }
  closeEventQr() {
    this.activeEventQr = null;
  }
  downloadEventQr(reg) {
    if (!reg.qr_code)
      return;
    const link = document.createElement("a");
    link.href = reg.qr_code;
    link.download = `QR-${(reg.title || "event").replace(/\s+/g, "_")}.png`;
    link.click();
  }
  getAttStatusLabel(reg) {
    if (reg.check_out_time)
      return "Completed";
    if (reg.check_in_time)
      return "Checked In";
    return "Awaiting Check-in";
  }
  getAttStatusClass(reg) {
    if (reg.check_out_time)
      return "att-done";
    if (reg.check_in_time)
      return "att-in";
    return "att-pending";
  }
  showSpecialtyMsg(msg) {
    this.specialtyToastMsg = msg;
    this.showSpecialtyToast = true;
    setTimeout(() => {
      this.showSpecialtyToast = false;
    }, 3e3);
  }
  static \u0275fac = function MemberProfileComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MemberProfileComponent)(\u0275\u0275directiveInject(ProfileService), \u0275\u0275directiveInject(CpdService), \u0275\u0275directiveInject(ApiService), \u0275\u0275directiveInject(ToastService), \u0275\u0275directiveInject(DuesService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MemberProfileComponent, selectors: [["app-member-profile"]], decls: 3, vars: 3, consts: [["class", "d-flex justify-content-center align-items-center p-5", 4, "ngIf"], ["class", "member-profile-page", 4, "ngIf"], ["class", "prof-qr-overlay", 3, "click", 4, "ngIf"], [1, "d-flex", "justify-content-center", "align-items-center", "p-5"], ["role", "status", 1, "spinner-border", "text-primary"], [1, "visually-hidden"], [1, "member-profile-page"], ["class", "alert-banner warning", 4, "ngIf"], ["class", "alert-banner danger", 4, "ngIf"], ["class", "alert-banner expired", 4, "ngIf"], [1, "mp-title-bar"], [1, "mp-title-left"], [1, "mp-title-icon"], [1, "bi", "bi-person-badge-fill"], [1, "mp-title"], [1, "mp-subtitle"], [1, "mp-status-pill"], [1, "bi", "bi-circle-fill"], [1, "hero-row"], [1, "profile-summary-card"], [1, "avatar-circle"], ["alt", "Profile photo", "class", "avatar-photo", 3, "src", 4, "ngIf"], [4, "ngIf"], [1, "psc-name"], [1, "psc-spec"], [1, "psc-meta"], [1, "bi", "bi-card-text"], [1, "bi", "bi-calendar3"], ["routerLink", "/member/membership", 1, "psc-card-link"], [1, "bi", "bi-credit-card-2-front-fill"], [1, "quick-stats"], [1, "qs-item"], [1, "qs-icon"], [1, "bi", "bi-graph-up-arrow"], [1, "qs-detail"], [1, "qs-label"], [1, "qs-value"], [1, "qs-badge"], [1, "mini-bar-track"], [1, "mini-bar-fill"], [1, "bi", "bi-card-checklist"], [1, "bi", "bi-award-fill"], [1, "tabs-bar"], ["title", "Previous tab", 1, "tab-nav-btn", 3, "click", "disabled"], [1, "bi", "bi-chevron-left"], [1, "tabs-scroll"], ["class", "tab-btn", 3, "active", "click", 4, "ngFor", "ngForOf"], ["title", "Next tab", 1, "tab-nav-btn", 3, "click", "disabled"], [1, "bi", "bi-chevron-right"], ["class", "tab-panel", 4, "ngIf"], [1, "alert-banner", "warning"], [1, "bi", "bi-exclamation-triangle-fill"], [1, "alert-text"], [1, "btn-alert", 3, "click"], [1, "alert-banner", "danger"], [1, "bi", "bi-shield-exclamation"], [1, "alert-banner", "expired"], [1, "bi", "bi-shield-x"], ["alt", "Profile photo", 1, "avatar-photo", 3, "src"], [1, "tab-btn", 3, "click"], [1, "tab-panel"], [1, "two-col"], [1, "info-card"], [1, "card-head"], [1, "bi", "bi-person-vcard"], [1, "info-rows"], [1, "ir"], ["class", "ir", 4, "ngIf"], [1, "bi", "bi-clipboard2-pulse"], [1, "pill"], [1, "bi"], ["class", "mp-dues-card", 4, "ngIf"], ["class", "event-qr-section", 4, "ngIf"], ["class", "eqs-loading", 4, "ngIf"], [1, "mp-dues-card"], [1, "mp-dues-header"], [1, "bi", "bi-wallet2"], ["routerLink", "/member/accounting", 1, "mp-dues-view-all"], [1, "mp-dues-body"], [1, "mp-dues-status", 3, "ngClass"], [1, "bi", 3, "ngClass"], [1, "mp-dues-status-info"], ["routerLink", "/member/pay-dues", "class", "mp-pay-btn", 4, "ngIf"], ["routerLink", "/member/pay-dues", 1, "mp-pay-btn"], [1, "bi", "bi-credit-card-fill"], [1, "event-qr-section"], [1, "eqs-header"], [1, "bi", "bi-qr-code-scan"], [1, "eqs-count"], [1, "eqs-grid"], ["class", "eqs-card", 4, "ngFor", "ngForOf"], [1, "eqs-card"], [1, "eqs-qr-wrap", 3, "click"], [1, "eqs-qr-img", 3, "src", "alt"], [1, "eqs-qr-overlay"], [1, "bi", "bi-zoom-in"], [1, "eqs-info"], [1, "eqs-title"], [1, "eqs-date"], [1, "eqs-att", 3, "ngClass"], [1, "eqs-actions"], ["title", "View QR", 1, "eqs-btn", 3, "click"], [1, "bi", "bi-eye-fill"], ["title", "Download QR", 1, "eqs-btn", 3, "click"], [1, "bi", "bi-download"], [1, "eqs-loading"], [1, "eqs-spinner"], [1, "cpd-hero-card"], [1, "cpd-hero-left"], [1, "cpd-ring"], ["viewBox", "0 0 80 80"], ["cx", "40", "cy", "40", "r", "34", 1, "track"], ["cx", "40", "cy", "40", "r", "34", 1, "fill"], [1, "ring-label"], [1, "cpd-hero-right"], [1, "cpd-period"], [1, "cpd-bar-outer"], [1, "cpd-bar-inner"], [1, "cpd-status-row"], [1, "cpd-chip"], ["class", "mp-dues-compact", 4, "ngIf"], [1, "activity-list"], ["class", "activity-item", 4, "ngFor", "ngForOf"], [1, "mp-dues-compact"], ["routerLink", "/member/pay-dues", "class", "mp-dues-compact-btn", 4, "ngIf"], ["class", "mp-dues-pending-note", 4, "ngIf"], ["routerLink", "/member/pay-dues", 1, "mp-dues-compact-btn"], [1, "mp-dues-pending-note"], [1, "activity-item"], [1, "act-icon"], [1, "bi", "bi-journal-bookmark-fill"], [1, "act-body"], [1, "act-name"], [1, "act-meta"], [1, "bi", "bi-building"], [1, "act-type", 3, "ngClass"], [1, "act-units"], [1, "specialty-tab-header"], [1, "bi", "bi-hospital-fill"], [1, "btn-edit-save", 3, "click"], ["class", "mp-dues-compact", "style", "margin-bottom: 16px;", 4, "ngIf"], [1, "specialty-grid"], ["class", "verified-chip", 4, "ngIf"], ["class", "edit-form", 4, "ngIf"], [1, "bi", "bi-clipboard2-check"], [1, "text-success"], [1, "cpd-bar-outer", "mt-2"], [1, "req-checklist"], [1, "req-item"], [1, "req-dot"], [1, "btn-primary", "full-width", "mt-2", 3, "click", "disabled"], [1, "info-card", "mt-card"], [1, "bi", "bi-people-fill"], ["class", "btn-ghost-sm", 3, "click", 4, "ngIf"], [1, "membership-list"], ["class", "membership-row", 4, "ngFor", "ngForOf"], ["class", "empty-row", 4, "ngIf"], [1, "bi", "bi-bullseye"], [1, "interest-tags"], ["class", "interest-tag", 4, "ngFor", "ngForOf"], [1, "bi", "bi-bar-chart-steps"], [1, "dist-list"], ["class", "dist-row", 4, "ngFor", "ngForOf"], ["class", "toast-inline", 4, "ngIf"], [1, "mp-dues-compact", 2, "margin-bottom", "16px"], [1, "verified-chip"], [1, "specialty-hero"], [1, "specialty-emoji"], [1, "spec-name"], ["class", "spec-sub", 4, "ngIf"], [1, "prc-tag"], [1, "spec-sub"], [1, "edit-form"], [1, "form-row-2"], [1, "form-grp"], [1, "form-input", 3, "ngModelChange", "ngModel"], [3, "value", 4, "ngFor", "ngForOf"], ["placeholder", "e.g. Endocrinology", 1, "form-input", 3, "ngModelChange", "ngModel"], ["type", "date", 1, "form-input", 3, "ngModelChange", "ngModel"], ["type", "number", 1, "form-input", 3, "ngModelChange", "ngModel"], [3, "value"], [1, "btn-ghost-sm", 3, "click"], [1, "membership-row"], [1, "m-icon"], [1, "m-body"], [1, "m-name"], [1, "m-role"], [1, "status-chip"], ["class", "icon-btn danger", 3, "click", 4, "ngIf"], [1, "icon-btn", "danger", 3, "click"], [1, "bi", "bi-trash"], [1, "empty-row"], [1, "interest-tag"], ["class", "remove-interest", 3, "click", 4, "ngIf"], [1, "remove-interest", 3, "click"], ["class", "interest-tag add-tag", 3, "click", 4, "ngIf"], ["class", "interest-add-row", 4, "ngIf"], [1, "interest-tag", "add-tag", 3, "click"], [1, "interest-add-row"], ["placeholder", "e.g. Diabetes Management", 1, "interest-input", 3, "ngModelChange", "keyup.enter", "keyup.escape", "ngModel"], [1, "dist-row"], [1, "dist-label"], ["class", "you-tag", 4, "ngIf"], [1, "dist-bar-wrap"], [1, "dist-bar"], [1, "dist-count"], [1, "you-tag"], [1, "toast-inline"], [1, "prof-qr-overlay", 3, "click"], [1, "prof-qr-card", 3, "click"], [1, "prof-qr-header"], [1, "pqh-left"], [1, "pqh-icon"], [3, "click"], [1, "bi", "bi-x-lg"], [1, "prof-qr-body"], [1, "prof-qr-img", 3, "src", "alt"], [1, "prof-qr-att"], [1, "pqa-chip", 3, "ngClass"], [1, "prof-qr-hint"], [1, "prof-qr-footer"], [1, "prof-qr-close", 3, "click"], [1, "prof-qr-dl", 3, "click"]], template: function MemberProfileComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, MemberProfileComponent_div_0_Template, 4, 0, "div", 0)(1, MemberProfileComponent_div_1_Template, 92, 50, "div", 1)(2, MemberProfileComponent_div_2_Template, 28, 14, "div", 2);
    }
    if (rf & 2) {
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading && ctx.current);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.activeEventQr);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DecimalPipe, TitleCasePipe, DatePipe, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel, RouterModule, RouterLink], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.member-profile-page[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n.alert-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 14px 20px;\n  border-radius: var(--r);\n  margin-bottom: 20px;\n  font-size: 14px;\n  font-weight: 500;\n  border-left: 4px solid;\n  box-shadow: var(--shadow-sm);\n}\n.alert-banner[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 20px;\n  flex-shrink: 0;\n}\n.alert-banner[_ngcontent-%COMP%]   .alert-text[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.alert-banner[_ngcontent-%COMP%]   .btn-alert[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  padding: 8px 18px;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  border: none;\n  background: rgba(0, 0, 0, 0.15);\n  color: inherit;\n  transition: var(--t);\n}\n.alert-banner[_ngcontent-%COMP%]   .btn-alert[_ngcontent-%COMP%]:hover {\n  background: rgba(0, 0, 0, 0.25);\n  transform: translateY(-1px);\n}\n.alert-banner.warning[_ngcontent-%COMP%] {\n  background: #FFFBEB;\n  color: #92400E;\n  border-color: var(--warning);\n}\n.alert-banner.danger[_ngcontent-%COMP%] {\n  background: #FEF2F2;\n  color: #991B1B;\n  border-color: var(--danger);\n}\n.alert-banner.expired[_ngcontent-%COMP%] {\n  background: #FEF2F2;\n  color: #991B1B;\n  border-color: #9B1C1C;\n}\n.mp-title-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 20px;\n  gap: 16px;\n  flex-wrap: wrap;\n}\n.mp-title-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.mp-title-icon[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 20px;\n  color: white;\n  flex-shrink: 0;\n  box-shadow: var(--shadow-sm);\n}\n.mp-title[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 2px;\n}\n.mp-subtitle[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n}\n.mp-status-pill[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 6px 14px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 800;\n  background: #fee2e2;\n  color: #991b1b;\n}\n.mp-status-pill[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 7px;\n}\n.mp-status-pill.mp-active[_ngcontent-%COMP%] {\n  background: #d1fae5;\n  color: #065f46;\n}\n.mp-status-pill.mp-active[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #22c55e;\n}\n.hero-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 24px;\n  margin-bottom: 28px;\n}\n@media (max-width: 1024px) {\n  .hero-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.profile-summary-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-xl);\n  padding: 28px 20px;\n  box-shadow: var(--shadow-sm);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 10px;\n  text-align: center;\n  transition: var(--t);\n}\n.profile-summary-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n}\n.avatar-circle[_ngcontent-%COMP%] {\n  width: 90px;\n  height: 90px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--accent),\n      var(--primary));\n  color: white;\n  font-size: 32px;\n  font-weight: 800;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  position: relative;\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n}\n.avatar-photo[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  border-radius: 50%;\n}\n.psc-name[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n}\n.psc-spec[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-muted);\n  margin: 0;\n}\n.psc-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n}\n.psc-meta[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n}\n.psc-meta[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 12px;\n}\n.psc-card-link[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  margin-top: 6px;\n  padding: 9px 18px;\n  background: var(--primary);\n  color: white;\n  border-radius: 30px;\n  font-size: 12px;\n  font-weight: 800;\n  text-decoration: none;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.psc-card-link[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n  color: white;\n}\n.quick-stats[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.qs-item[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 16px 18px;\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n  position: relative;\n  overflow: hidden;\n}\n.qs-item[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n  transform: translateY(-1px);\n}\n.qs-item[_ngcontent-%COMP%]   .qs-icon[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  flex-shrink: 0;\n  border-radius: 12px;\n  background: var(--accent-light);\n  color: var(--accent);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.qs-item[_ngcontent-%COMP%]   .qs-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 20px;\n}\n.qs-item[_ngcontent-%COMP%]   .qs-detail[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.qs-item[_ngcontent-%COMP%]   .qs-detail[_ngcontent-%COMP%]   .qs-label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--text-medium);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.qs-item[_ngcontent-%COMP%]   .qs-detail[_ngcontent-%COMP%]   .qs-value[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--text-dark);\n  line-height: 1.2;\n}\n.qs-item[_ngcontent-%COMP%]   .qs-detail[_ngcontent-%COMP%]   .qs-value.expiring[_ngcontent-%COMP%] {\n  color: var(--warning);\n}\n.qs-item[_ngcontent-%COMP%]   .qs-detail[_ngcontent-%COMP%]   .qs-badge[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  padding: 2px 8px;\n  border-radius: 20px;\n  background: var(--accent-light);\n  color: var(--accent);\n}\n.qs-item[_ngcontent-%COMP%]   .qs-detail[_ngcontent-%COMP%]   .qs-badge.paid[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.qs-item[_ngcontent-%COMP%]   .qs-detail[_ngcontent-%COMP%]   .qs-badge.unpaid[_ngcontent-%COMP%] {\n  background: #FEF2F2;\n  color: var(--danger);\n}\n.qs-item[_ngcontent-%COMP%]   .mini-bar-track[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  height: 3px;\n  background: var(--border);\n  border-radius: 0 0 var(--r-lg) var(--r-lg);\n  overflow: hidden;\n}\n.qs-item[_ngcontent-%COMP%]   .mini-bar-track[_ngcontent-%COMP%]   .mini-bar-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      var(--accent),\n      var(--primary));\n  transition: width 0.5s ease;\n}\n.qs-item.compliant[_ngcontent-%COMP%]   .qs-icon[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.qs-item.non-compliant[_ngcontent-%COMP%]   .qs-icon[_ngcontent-%COMP%] {\n  background: #FEF2F2;\n  color: var(--danger);\n}\n.tabs-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin-bottom: 20px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 12px;\n  padding: 6px;\n}\n.tabs-scroll[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4px;\n  flex: 1;\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n.tabs-scroll[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.tab-nav-btn[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  background: var(--bg);\n  color: var(--text-medium);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 13px;\n  cursor: pointer;\n  flex-shrink: 0;\n  transition: var(--t);\n}\n.tab-nav-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.tab-nav-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.3;\n  cursor: not-allowed;\n}\n.tab-btn[_ngcontent-%COMP%] {\n  padding: 8px 18px;\n  background: none;\n  border: none;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-medium);\n  cursor: pointer;\n  border-radius: 8px;\n  white-space: nowrap;\n  transition: var(--t);\n}\n.tab-btn[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  color: var(--primary);\n}\n.tab-btn.active[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  box-shadow: 0 2px 6px rgba(20, 54, 45, 0.2);\n}\n.tab-panel[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_fadeIn 0.2s ease;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(4px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.two-col[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 20px;\n}\n@media (max-width: 768px) {\n  .two-col[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.info-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n}\n.info-card[_ngcontent-%COMP%]   .card-head[_ngcontent-%COMP%] {\n  padding: 14px 20px;\n  font-size: 14px;\n  font-weight: 800;\n  color: white;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.info-card[_ngcontent-%COMP%]   .card-head[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n.info-card[_ngcontent-%COMP%]   .info-rows[_ngcontent-%COMP%] {\n  padding: 4px 0;\n}\n.info-card[_ngcontent-%COMP%]   .ir[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 11px 20px;\n  border-bottom: 1px solid var(--border);\n  font-size: 13.5px;\n  font-weight: 500;\n}\n.info-card[_ngcontent-%COMP%]   .ir[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.info-card[_ngcontent-%COMP%]   .ir[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:first-child {\n  color: var(--text-medium);\n}\n.info-card[_ngcontent-%COMP%]   .ir[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--text-dark);\n  font-weight: 700;\n}\n.info-card[_ngcontent-%COMP%]   .ir[_ngcontent-%COMP%]   .text-warning[_ngcontent-%COMP%] {\n  color: var(--warning);\n}\n.pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 800;\n}\n.pill.green[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #166534;\n}\n.pill.red[_ngcontent-%COMP%] {\n  background: #FEF2F2;\n  color: #991B1B;\n}\n.pill.orange[_ngcontent-%COMP%] {\n  background: #FFFBEB;\n  color: #92400E;\n}\n.cpd-hero-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-xl);\n  padding: 24px;\n  display: flex;\n  gap: 28px;\n  margin-bottom: 24px;\n  box-shadow: var(--shadow-sm);\n  align-items: center;\n}\n@media (max-width: 640px) {\n  .cpd-hero-card[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n}\n.cpd-hero-card[_ngcontent-%COMP%]   .cpd-hero-left[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n.cpd-hero-card[_ngcontent-%COMP%]   .cpd-hero-left[_ngcontent-%COMP%]   .cpd-ring[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100px;\n  height: 100px;\n}\n.cpd-hero-card[_ngcontent-%COMP%]   .cpd-hero-left[_ngcontent-%COMP%]   .cpd-ring[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  transform: rotate(-90deg);\n}\n.cpd-hero-card[_ngcontent-%COMP%]   .cpd-hero-left[_ngcontent-%COMP%]   .cpd-ring[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]   .track[_ngcontent-%COMP%] {\n  fill: none;\n  stroke: var(--border);\n  stroke-width: 8;\n}\n.cpd-hero-card[_ngcontent-%COMP%]   .cpd-hero-left[_ngcontent-%COMP%]   .cpd-ring[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]   .fill[_ngcontent-%COMP%] {\n  fill: none;\n  stroke: var(--accent);\n  stroke-width: 8;\n  stroke-linecap: round;\n  stroke-dasharray: 213.6;\n  transition: stroke-dashoffset 0.8s ease;\n}\n.cpd-hero-card[_ngcontent-%COMP%]   .cpd-hero-left[_ngcontent-%COMP%]   .cpd-ring[_ngcontent-%COMP%]   .ring-label[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n}\n.cpd-hero-card[_ngcontent-%COMP%]   .cpd-hero-left[_ngcontent-%COMP%]   .cpd-ring[_ngcontent-%COMP%]   .ring-label[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.cpd-hero-card[_ngcontent-%COMP%]   .cpd-hero-left[_ngcontent-%COMP%]   .cpd-ring[_ngcontent-%COMP%]   .ring-label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  color: var(--text-muted);\n}\n.cpd-hero-card[_ngcontent-%COMP%]   .cpd-hero-right[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.cpd-hero-card[_ngcontent-%COMP%]   .cpd-hero-right[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 4px;\n}\n.cpd-hero-card[_ngcontent-%COMP%]   .cpd-hero-right[_ngcontent-%COMP%]   .cpd-period[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0 0 14px;\n}\n.cpd-hero-card[_ngcontent-%COMP%]   .cpd-hero-right[_ngcontent-%COMP%]   .cpd-bar-outer[_ngcontent-%COMP%] {\n  height: 8px;\n  background: var(--border);\n  border-radius: 30px;\n  overflow: hidden;\n  margin-bottom: 12px;\n}\n.cpd-hero-card[_ngcontent-%COMP%]   .cpd-hero-right[_ngcontent-%COMP%]   .cpd-bar-outer[_ngcontent-%COMP%]   .cpd-bar-inner[_ngcontent-%COMP%] {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      var(--accent),\n      var(--primary));\n  border-radius: 30px;\n  transition: width 0.6s ease;\n}\n.cpd-hero-card[_ngcontent-%COMP%]   .cpd-hero-right[_ngcontent-%COMP%]   .cpd-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 5px 12px;\n  border-radius: 20px;\n  font-size: 13px;\n  font-weight: 800;\n}\n.cpd-hero-card[_ngcontent-%COMP%]   .cpd-hero-right[_ngcontent-%COMP%]   .cpd-chip[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n.cpd-hero-card[_ngcontent-%COMP%]   .cpd-hero-right[_ngcontent-%COMP%]   .cpd-chip.met[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #166534;\n}\n.cpd-hero-card[_ngcontent-%COMP%]   .cpd-hero-right[_ngcontent-%COMP%]   .cpd-chip.short[_ngcontent-%COMP%] {\n  background: #FFFBEB;\n  color: #92400E;\n}\n.activity-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.activity-list[_ngcontent-%COMP%]   .activity-item[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  padding: 14px 18px;\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.activity-list[_ngcontent-%COMP%]   .activity-item[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n  transform: translateX(2px);\n}\n.activity-list[_ngcontent-%COMP%]   .activity-item[_ngcontent-%COMP%]   .act-icon[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  background: var(--accent-light);\n  border-radius: 10px;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.activity-list[_ngcontent-%COMP%]   .activity-item[_ngcontent-%COMP%]   .act-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 17px;\n}\n.activity-list[_ngcontent-%COMP%]   .activity-item[_ngcontent-%COMP%]   .act-body[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.activity-list[_ngcontent-%COMP%]   .activity-item[_ngcontent-%COMP%]   .act-body[_ngcontent-%COMP%]   .act-name[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 3px;\n}\n.activity-list[_ngcontent-%COMP%]   .activity-item[_ngcontent-%COMP%]   .act-body[_ngcontent-%COMP%]   .act-meta[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-muted);\n}\n.activity-list[_ngcontent-%COMP%]   .activity-item[_ngcontent-%COMP%]   .act-body[_ngcontent-%COMP%]   .act-meta[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--accent);\n}\n.activity-list[_ngcontent-%COMP%]   .activity-item[_ngcontent-%COMP%]   .act-type[_ngcontent-%COMP%] {\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.activity-list[_ngcontent-%COMP%]   .activity-item[_ngcontent-%COMP%]   .act-type.seminar[_ngcontent-%COMP%] {\n  background: #EDE9FE;\n  color: #5B21B6;\n}\n.activity-list[_ngcontent-%COMP%]   .activity-item[_ngcontent-%COMP%]   .act-type.webinar[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #166534;\n}\n.activity-list[_ngcontent-%COMP%]   .activity-item[_ngcontent-%COMP%]   .act-type.convention[_ngcontent-%COMP%] {\n  background: #DBEAFE;\n  color: #1E40AF;\n}\n.activity-list[_ngcontent-%COMP%]   .activity-item[_ngcontent-%COMP%]   .act-type.liveactivity[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.activity-list[_ngcontent-%COMP%]   .activity-item[_ngcontent-%COMP%]   .act-type.service[_ngcontent-%COMP%] {\n  background: #FCE7F3;\n  color: #9D174D;\n}\n.activity-list[_ngcontent-%COMP%]   .activity-item[_ngcontent-%COMP%]   .act-units[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--accent);\n  white-space: nowrap;\n}\n.specialty-tab-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 20px;\n}\n.specialty-tab-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.specialty-tab-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n}\n.btn-edit-save[_ngcontent-%COMP%] {\n  padding: 9px 20px;\n  border-radius: 10px;\n  font-size: 14px;\n  font-weight: 800;\n  background: var(--primary);\n  color: white;\n  border: none;\n  cursor: pointer;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.btn-edit-save[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.specialty-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 20px;\n  margin-bottom: 20px;\n}\n@media (max-width: 768px) {\n  .specialty-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.specialty-hero[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 14px;\n  margin-bottom: 16px;\n}\n.specialty-hero[_ngcontent-%COMP%]   .specialty-emoji[_ngcontent-%COMP%] {\n  font-size: 40px;\n  line-height: 1;\n}\n.specialty-hero[_ngcontent-%COMP%]   .spec-name[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.specialty-hero[_ngcontent-%COMP%]   .spec-sub[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin-top: 2px;\n}\n.specialty-hero[_ngcontent-%COMP%]   .prc-tag[_ngcontent-%COMP%] {\n  margin-top: 4px;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--accent);\n  background: var(--accent-light);\n  padding: 2px 8px;\n  border-radius: 6px;\n  display: inline-block;\n}\n.specialty-hero[_ngcontent-%COMP%]   .prc-tag.expiring[_ngcontent-%COMP%] {\n  color: var(--warning);\n  background: #FFFBEB;\n}\n.verified-chip[_ngcontent-%COMP%] {\n  margin-left: auto;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--success);\n  background: #F0FDF4;\n  padding: 2px 8px;\n  border-radius: 6px;\n}\n.edit-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.edit-form[_ngcontent-%COMP%]   .form-row-2[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n}\n@media (max-width: 600px) {\n  .edit-form[_ngcontent-%COMP%]   .form-row-2[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.edit-form[_ngcontent-%COMP%]   .form-grp[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.edit-form[_ngcontent-%COMP%]   .form-grp[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--text-medium);\n}\n.edit-form[_ngcontent-%COMP%]   .form-grp[_ngcontent-%COMP%]   .form-input[_ngcontent-%COMP%] {\n  padding: 8px 12px;\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n  background: var(--card);\n  transition: var(--t);\n}\n.edit-form[_ngcontent-%COMP%]   .form-grp[_ngcontent-%COMP%]   .form-input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.req-checklist[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  margin: 12px 0;\n}\n.req-checklist[_ngcontent-%COMP%]   .req-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  padding: 6px 0;\n}\n.req-checklist[_ngcontent-%COMP%]   .req-item[_ngcontent-%COMP%]   .req-dot[_ngcontent-%COMP%] {\n  font-size: 16px;\n  color: var(--text-muted);\n}\n.req-checklist[_ngcontent-%COMP%]   .req-item.done[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.req-checklist[_ngcontent-%COMP%]   .req-item.done[_ngcontent-%COMP%]   .req-dot[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.membership-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.membership-list[_ngcontent-%COMP%]   .membership-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 0;\n  border-bottom: 1px solid var(--border);\n}\n.membership-list[_ngcontent-%COMP%]   .membership-row[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.membership-list[_ngcontent-%COMP%]   .membership-row[_ngcontent-%COMP%]   .m-icon[_ngcontent-%COMP%] {\n  font-size: 22px;\n}\n.membership-list[_ngcontent-%COMP%]   .membership-row[_ngcontent-%COMP%]   .m-body[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.membership-list[_ngcontent-%COMP%]   .membership-row[_ngcontent-%COMP%]   .m-body[_ngcontent-%COMP%]   .m-name[_ngcontent-%COMP%] {\n  font-weight: 800;\n  font-size: 14px;\n  color: var(--text-dark);\n}\n.membership-list[_ngcontent-%COMP%]   .membership-row[_ngcontent-%COMP%]   .m-body[_ngcontent-%COMP%]   .m-role[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n}\n.membership-list[_ngcontent-%COMP%]   .empty-row[_ngcontent-%COMP%] {\n  color: var(--text-muted);\n  font-size: 13px;\n  font-weight: 500;\n  padding: 12px 0;\n  text-align: center;\n}\n.mt-card[_ngcontent-%COMP%] {\n  margin-top: 20px;\n}\n.cpd-bar-outer[_ngcontent-%COMP%] {\n  background: var(--border);\n  border-radius: 6px;\n  height: 8px;\n  overflow: hidden;\n  margin: 8px 0;\n}\n.cpd-bar-outer[_ngcontent-%COMP%]   .cpd-bar-inner[_ngcontent-%COMP%] {\n  height: 100%;\n  background: var(--accent);\n  border-radius: 6px;\n  transition: width 0.5s;\n}\n.text-success[_ngcontent-%COMP%] {\n  color: var(--success) !important;\n}\n.text-danger[_ngcontent-%COMP%] {\n  color: var(--danger) !important;\n}\n.full-width[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.mt-2[_ngcontent-%COMP%] {\n  margin-top: 8px;\n}\n.interest-tags[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  padding-top: 8px;\n}\n.interest-tags[_ngcontent-%COMP%]   .interest-tag[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 5px 12px;\n  background: var(--accent-light);\n  color: var(--primary);\n  border-radius: 20px;\n  font-size: 13px;\n  font-weight: 700;\n}\n.interest-tags[_ngcontent-%COMP%]   .interest-tag[_ngcontent-%COMP%]   .remove-interest[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  cursor: pointer;\n  font-size: 16px;\n  line-height: 1;\n  color: var(--text-muted);\n  padding: 0 0 0 2px;\n}\n.interest-tags[_ngcontent-%COMP%]   .interest-tag[_ngcontent-%COMP%]   .remove-interest[_ngcontent-%COMP%]:hover {\n  color: var(--danger);\n}\n.interest-tags[_ngcontent-%COMP%]   .interest-tag.add-tag[_ngcontent-%COMP%] {\n  background: none;\n  border: 1.5px dashed var(--accent);\n  color: var(--accent);\n  cursor: pointer;\n}\n.interest-tags[_ngcontent-%COMP%]   .interest-tag.add-tag[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n}\n.interest-tags[_ngcontent-%COMP%]   .interest-add-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.interest-tags[_ngcontent-%COMP%]   .interest-add-row[_ngcontent-%COMP%]   .interest-input[_ngcontent-%COMP%] {\n  padding: 5px 10px;\n  border: 1px solid var(--accent);\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-dark);\n  outline: none;\n}\n.dist-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding-top: 8px;\n}\n.dist-list[_ngcontent-%COMP%]   .dist-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 180px 1fr 48px;\n  align-items: center;\n  gap: 12px;\n}\n@media (max-width: 600px) {\n  .dist-list[_ngcontent-%COMP%]   .dist-row[_ngcontent-%COMP%] {\n    grid-template-columns: 140px 1fr 36px;\n  }\n}\n.dist-list[_ngcontent-%COMP%]   .dist-row[_ngcontent-%COMP%]   .dist-label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-medium);\n}\n.dist-list[_ngcontent-%COMP%]   .dist-row[_ngcontent-%COMP%]   .dist-label[_ngcontent-%COMP%]   .you-tag[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 800;\n  background: var(--primary);\n  color: white;\n  border-radius: 4px;\n  padding: 1px 5px;\n}\n.dist-list[_ngcontent-%COMP%]   .dist-row[_ngcontent-%COMP%]   .dist-bar-wrap[_ngcontent-%COMP%] {\n  background: var(--border);\n  border-radius: 4px;\n  height: 8px;\n  overflow: hidden;\n}\n.dist-list[_ngcontent-%COMP%]   .dist-row[_ngcontent-%COMP%]   .dist-bar-wrap[_ngcontent-%COMP%]   .dist-bar[_ngcontent-%COMP%] {\n  height: 100%;\n  background: #B0C8C0;\n  border-radius: 4px;\n  transition: width 0.5s;\n}\n.dist-list[_ngcontent-%COMP%]   .dist-row[_ngcontent-%COMP%]   .dist-bar-wrap[_ngcontent-%COMP%]   .dist-bar.yours[_ngcontent-%COMP%] {\n  background: var(--primary);\n}\n.dist-list[_ngcontent-%COMP%]   .dist-row[_ngcontent-%COMP%]   .dist-count[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-medium);\n  text-align: right;\n}\n.toast-inline[_ngcontent-%COMP%] {\n  margin-top: 16px;\n  padding: 12px 18px;\n  background: var(--primary);\n  color: white;\n  border-radius: 10px;\n  font-size: 14px;\n  font-weight: 700;\n  text-align: center;\n}\n.btn-ghost-sm[_ngcontent-%COMP%] {\n  padding: 4px 12px;\n  border-radius: 6px;\n  font-size: 12px;\n  font-weight: 700;\n  background: none;\n  border: 1px solid var(--border);\n  cursor: pointer;\n  color: var(--text-medium);\n  transition: var(--t);\n}\n.btn-ghost-sm[_ngcontent-%COMP%]:hover {\n  background: var(--bg);\n  color: var(--primary);\n}\n.event-qr-section[_ngcontent-%COMP%] {\n  margin-top: 24px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 16px;\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n}\n.eqs-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 14px 20px;\n  border-bottom: 1px solid var(--border);\n  background: var(--bg);\n}\n.eqs-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 18px;\n  color: var(--accent);\n}\n.eqs-header[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n  flex: 1;\n}\n.eqs-header[_ngcontent-%COMP%]   .eqs-count[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  color: var(--primary);\n  padding: 2px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 800;\n}\n.eqs-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));\n  gap: 16px;\n  padding: 16px 20px;\n}\n.eqs-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 12px;\n  padding: 12px;\n  transition: var(--t);\n}\n.eqs-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: rgba(46, 125, 107, 0.3);\n}\n.eqs-qr-wrap[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  aspect-ratio: 1;\n  border-radius: 8px;\n  overflow: hidden;\n  background: white;\n  border: 1px solid var(--border);\n  cursor: pointer;\n}\n.eqs-qr-img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n}\n.eqs-qr-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  background: rgba(20, 54, 45, 0.55);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  opacity: 0;\n  transition: var(--t);\n  color: white;\n  font-size: 22px;\n}\n.eqs-qr-wrap[_ngcontent-%COMP%]:hover   .eqs-qr-overlay[_ngcontent-%COMP%] {\n  opacity: 1;\n}\n.eqs-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.eqs-title[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--text-dark);\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n  line-height: 1.35;\n}\n.eqs-date[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-muted);\n}\n.eqs-att[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 10px;\n  font-weight: 800;\n  padding: 2px 8px;\n  border-radius: 20px;\n  width: fit-content;\n}\n.eqs-att.att-pending[_ngcontent-%COMP%] {\n  background: #FEF9C3;\n  color: #92400E;\n}\n.eqs-att.att-in[_ngcontent-%COMP%] {\n  background: #EFF6FF;\n  color: #1D4ED8;\n}\n.eqs-att.att-done[_ngcontent-%COMP%] {\n  background: #F0FDF4;\n  color: #15803D;\n}\n.eqs-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n  margin-top: 4px;\n}\n.eqs-btn[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 5px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 7px;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--text-medium);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n}\n.eqs-btn[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.eqs-loading[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 16px 0;\n  color: var(--text-muted);\n  font-size: 13px;\n  font-weight: 500;\n}\n.eqs-loading[_ngcontent-%COMP%]   .eqs-spinner[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  border: 2px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_eqs-spin 0.7s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_eqs-spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.prof-qr-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.7);\n  backdrop-filter: blur(6px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 3000;\n  padding: 16px;\n  animation: _ngcontent-%COMP%_fadeIn 0.15s ease;\n}\n.prof-qr-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border-radius: 20px;\n  width: 100%;\n  max-width: 380px;\n  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);\n  overflow: hidden;\n  animation: _ngcontent-%COMP%_slideUp 0.2s ease;\n}\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    transform: translateY(16px);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n.prof-qr-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 16px 18px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n}\n.prof-qr-header[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  background: rgba(255, 255, 255, 0.15);\n  border: none;\n  border-radius: 8px;\n  color: white;\n  font-size: 14px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n}\n.prof-qr-header[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.25);\n}\n.pqh-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.pqh-left[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 800;\n  margin: 0;\n  color: white;\n}\n.pqh-left[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 11px;\n  opacity: 0.8;\n}\n.pqh-icon[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  background: rgba(255, 255, 255, 0.15);\n  border-radius: 9px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 17px;\n  flex-shrink: 0;\n}\n.prof-qr-body[_ngcontent-%COMP%] {\n  padding: 24px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 14px;\n}\n.prof-qr-img[_ngcontent-%COMP%] {\n  width: 240px;\n  height: 240px;\n  object-fit: contain;\n  border-radius: 12px;\n  border: 2px solid var(--border);\n  background: white;\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);\n}\n.prof-qr-att[_ngcontent-%COMP%]   .pqa-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 5px 12px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 800;\n}\n.prof-qr-att[_ngcontent-%COMP%]   .pqa-chip.att-pending[_ngcontent-%COMP%] {\n  background: #FEF9C3;\n  color: #92400E;\n}\n.prof-qr-att[_ngcontent-%COMP%]   .pqa-chip.att-in[_ngcontent-%COMP%] {\n  background: #EFF6FF;\n  color: #1D4ED8;\n}\n.prof-qr-att[_ngcontent-%COMP%]   .pqa-chip.att-done[_ngcontent-%COMP%] {\n  background: #F0FDF4;\n  color: #15803D;\n}\n.prof-qr-hint[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-muted);\n  text-align: center;\n  margin: 0;\n}\n.prof-qr-footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 8px;\n  padding: 12px 18px;\n  border-top: 1px solid var(--border);\n  background: var(--bg);\n}\n.prof-qr-close[_ngcontent-%COMP%] {\n  padding: 8px 16px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--text-medium);\n  cursor: pointer;\n  transition: var(--t);\n}\n.prof-qr-close[_ngcontent-%COMP%]:hover {\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.prof-qr-dl[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 16px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n}\n.prof-qr-dl[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n}\n.mp-dues-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  margin-bottom: 24px;\n  box-shadow: var(--shadow-sm);\n}\n.mp-dues-card[_ngcontent-%COMP%]   .mp-dues-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 14px 20px;\n  background: var(--accent-light);\n  border-bottom: 1px solid var(--border);\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--primary);\n}\n.mp-dues-card[_ngcontent-%COMP%]   .mp-dues-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n.mp-dues-card[_ngcontent-%COMP%]   .mp-dues-header[_ngcontent-%COMP%]   .mp-dues-view-all[_ngcontent-%COMP%] {\n  margin-left: auto;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--accent);\n  text-decoration: none;\n  transition: var(--t);\n}\n.mp-dues-card[_ngcontent-%COMP%]   .mp-dues-header[_ngcontent-%COMP%]   .mp-dues-view-all[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.mp-dues-card[_ngcontent-%COMP%]   .mp-dues-body[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  padding: 20px;\n  flex-wrap: wrap;\n}\n.mp-dues-card[_ngcontent-%COMP%]   .mp-dues-status[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.mp-dues-card[_ngcontent-%COMP%]   .mp-dues-status[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 32px;\n  flex-shrink: 0;\n}\n.mp-dues-card[_ngcontent-%COMP%]   .mp-dues-status.paid[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.mp-dues-card[_ngcontent-%COMP%]   .mp-dues-status.pending[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--warning);\n}\n.mp-dues-card[_ngcontent-%COMP%]   .mp-dues-status.unpaid[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.mp-dues-card[_ngcontent-%COMP%]   .mp-dues-status.rejected[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.mp-dues-card[_ngcontent-%COMP%]   .mp-dues-status[_ngcontent-%COMP%]   .mp-dues-status-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.mp-dues-card[_ngcontent-%COMP%]   .mp-dues-status[_ngcontent-%COMP%]   .mp-dues-status-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.mp-dues-card[_ngcontent-%COMP%]   .mp-dues-status[_ngcontent-%COMP%]   .mp-dues-status-info[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n}\n.mp-dues-card[_ngcontent-%COMP%]   .mp-dues-status[_ngcontent-%COMP%]   .mp-dues-status-info[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-muted);\n}\n.mp-pay-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  background: var(--primary);\n  color: white;\n  text-decoration: none;\n  padding: 10px 22px;\n  border-radius: 30px;\n  font-size: 13px;\n  font-weight: 800;\n  transition: var(--t);\n  white-space: nowrap;\n  flex-shrink: 0;\n  box-shadow: var(--shadow-sm);\n}\n.mp-pay-btn[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.mp-pay-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 15px;\n}\n.mp-dues-compact[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 18px;\n  border-radius: 10px;\n  background: #FEF9C3;\n  border: 1px solid #FDE047;\n  margin-bottom: 20px;\n  font-size: 13px;\n  font-weight: 500;\n  color: #854D0E;\n  flex-wrap: wrap;\n}\n.mp-dues-compact[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 16px;\n  color: #CA8A04;\n  flex-shrink: 0;\n}\n.mp-dues-compact[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  flex: 1;\n  line-height: 1.5;\n}\n.mp-dues-compact[_ngcontent-%COMP%]:has(.mp-dues-compact-btn) {\n  background: #FEF2F2;\n  border-color: #FCA5A5;\n  color: #991B1B;\n}\n.mp-dues-compact[_ngcontent-%COMP%]:has(.mp-dues-compact-btn)   i[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.mp-dues-compact[_ngcontent-%COMP%]   .mp-dues-compact-btn[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  text-decoration: none;\n  padding: 6px 16px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 800;\n  white-space: nowrap;\n  transition: var(--t);\n}\n.mp-dues-compact[_ngcontent-%COMP%]   .mp-dues-compact-btn[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n}\n.mp-dues-compact[_ngcontent-%COMP%]   .mp-dues-pending-note[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  color: #A16207;\n  background: #FEF9C3;\n  padding: 4px 10px;\n  border-radius: 20px;\n  border: 1px solid #FDE047;\n  white-space: nowrap;\n}\n.mc-req-loading[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  justify-content: center;\n  padding: 48px 20px;\n  color: var(--text-muted);\n  font-size: 14px;\n  font-weight: 500;\n}\n.mc-req-hero[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 36px 24px;\n  max-width: 560px;\n  margin: 0 auto;\n}\n.mc-req-icon[_ngcontent-%COMP%] {\n  width: 76px;\n  height: 76px;\n  border-radius: 22px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 2.1rem;\n  color: white;\n  margin: 0 auto 22px;\n  box-shadow: 0 8px 28px rgba(20, 54, 45, 0.35);\n}\n.mc-req-title[_ngcontent-%COMP%] {\n  font-size: 1.45rem;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 10px;\n}\n.mc-req-desc[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  font-weight: 500;\n  color: var(--text-medium);\n  line-height: 1.65;\n  margin: 0 0 30px;\n}\n.mc-req-steps[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  margin-bottom: 34px;\n  flex-wrap: wrap;\n}\n.mc-step[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 7px;\n}\n.mc-step[_ngcontent-%COMP%]   .mc-step-num[_ngcontent-%COMP%] {\n  width: 38px;\n  height: 38px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: white;\n  font-weight: 800;\n  font-size: 0.85rem;\n  box-shadow: 0 4px 12px rgba(20, 54, 45, 0.3);\n}\n.mc-step[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  font-weight: 500;\n  color: var(--text-medium);\n  max-width: 90px;\n  text-align: center;\n  margin: 0;\n  line-height: 1.4;\n}\n.mc-step-arr[_ngcontent-%COMP%] {\n  color: var(--border);\n  font-size: 1.1rem;\n  margin-bottom: 22px;\n}\n.mc-req-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 14px 34px;\n  border-radius: 12px;\n  border: none;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  font-weight: 800;\n  font-size: 0.95rem;\n  cursor: pointer;\n  box-shadow: 0 4px 18px rgba(20, 54, 45, 0.35);\n  transition: var(--t);\n}\n.mc-req-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  transform: translateY(-2px);\n  box-shadow: 0 8px 26px rgba(20, 54, 45, 0.45);\n}\n.mc-req-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.mc-req-btn.small[_ngcontent-%COMP%] {\n  padding: 10px 24px;\n  font-size: 0.875rem;\n}\n.mc-req-status[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 16px;\n  padding: 20px 24px;\n  border-radius: 14px;\n  border: 1.5px solid;\n  margin: 0 auto 20px;\n  max-width: 600px;\n}\n.mc-req-status.pending[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.07);\n  border-color: rgba(217, 119, 6, 0.3);\n}\n.mc-req-status.rejected[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.07);\n  border-color: rgba(239, 68, 68, 0.3);\n}\n.mc-req-status[_ngcontent-%COMP%]   .mc-rs-icon[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.mc-req-status.pending[_ngcontent-%COMP%]   .mc-req-status[_ngcontent-%COMP%]   .mc-rs-icon[_ngcontent-%COMP%] {\n  color: #f59e0b;\n}\n.mc-req-status.rejected[_ngcontent-%COMP%]   .mc-req-status[_ngcontent-%COMP%]   .mc-rs-icon[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.mc-req-status[_ngcontent-%COMP%]   .mc-rs-body[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.mc-req-status[_ngcontent-%COMP%]   .mc-rs-body[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 6px;\n  font-size: 1rem;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.mc-req-status[_ngcontent-%COMP%]   .mc-rs-body[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 0 4px;\n  font-size: 0.875rem;\n  font-weight: 500;\n  color: var(--text-medium);\n  line-height: 1.5;\n}\n.mc-req-status[_ngcontent-%COMP%]   .mc-rs-badge[_ngcontent-%COMP%] {\n  padding: 5px 12px;\n  border-radius: 20px;\n  background: rgba(245, 158, 11, 0.15);\n  color: #d97706;\n  font-size: 0.75rem;\n  font-weight: 800;\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.mc-approved-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 11px 18px;\n  border-radius: 10px;\n  flex-wrap: wrap;\n  background: rgba(16, 185, 129, 0.1);\n  border: 1px solid rgba(16, 185, 129, 0.25);\n  margin-bottom: 22px;\n}\n.mc-approved-banner[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #10b981;\n  font-size: 1.15rem;\n}\n.mc-approved-banner[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:first-of-type {\n  font-weight: 800;\n  color: var(--primary);\n  font-size: 0.9rem;\n}\n.mc-valid-range[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin-left: auto;\n}\n.did-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 20px;\n  padding: 8px 0 24px;\n}\n.did-flipper-scene[_ngcontent-%COMP%] {\n  width: 460px;\n  height: 290px;\n  perspective: 1200px;\n}\n@media (max-width: 500px) {\n  .did-flipper-scene[_ngcontent-%COMP%] {\n    width: 100%;\n    height: auto;\n  }\n}\n.did-flipper[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  position: relative;\n  transform-style: preserve-3d;\n  transition: transform 0.55s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.did-flipper.flipped[_ngcontent-%COMP%] {\n  transform: rotateY(180deg);\n}\n.did-face[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  backface-visibility: hidden;\n  border-radius: 14px;\n  overflow: hidden;\n  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.18), 0 2px 8px rgba(0, 0, 0, 0.1);\n  display: flex;\n  flex-direction: column;\n}\n@media (max-width: 500px) {\n  .did-face[_ngcontent-%COMP%] {\n    position: relative;\n  }\n}\n.did-back[_ngcontent-%COMP%] {\n  transform: rotateY(180deg);\n}\n.did-banner[_ngcontent-%COMP%] {\n  background: var(--primary);\n  height: 48px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0 14px;\n  flex-shrink: 0;\n  border-bottom: 3px solid var(--accent);\n}\n.did-banner-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n}\n.did-seal[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  background: rgba(255, 255, 255, 0.15);\n  border: 1.5px solid rgba(255, 255, 255, 0.3);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 12px;\n  color: white;\n}\n.did-org-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.did-org-text[_ngcontent-%COMP%]   .did-org-name[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 800;\n  color: white;\n  letter-spacing: 0.2px;\n  line-height: 1.2;\n}\n.did-org-text[_ngcontent-%COMP%]   .did-org-sub[_ngcontent-%COMP%] {\n  font-size: 8px;\n  color: rgba(255, 255, 255, 0.6);\n  letter-spacing: 0.3px;\n}\n.did-id-label[_ngcontent-%COMP%] {\n  font-size: 8.5px;\n  font-weight: 800;\n  color: rgba(255, 255, 255, 0.7);\n  letter-spacing: 1px;\n  text-transform: uppercase;\n  border: 1px solid rgba(255, 255, 255, 0.25);\n  padding: 3px 9px;\n  border-radius: 4px;\n}\n.did-front[_ngcontent-%COMP%] {\n  background: white;\n}\n.did-body[_ngcontent-%COMP%] {\n  flex: 1;\n  display: grid;\n  grid-template-columns: 86px 1fr 82px;\n  gap: 12px;\n  padding: 12px 14px;\n  background: white;\n}\n.did-photo-col[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n}\n.did-photo-frame[_ngcontent-%COMP%] {\n  width: 72px;\n  height: 90px;\n  border: 2px solid #dde4e0;\n  border-radius: 6px;\n  overflow: hidden;\n  background: var(--bg);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.did-photo-frame[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.did-photo-init[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n  font-weight: 800;\n  color: var(--accent);\n}\n.did-tier-badge[_ngcontent-%COMP%] {\n  font-size: 8px;\n  font-weight: 800;\n  color: var(--primary);\n  background: var(--accent-light);\n  border: 1px solid #c8e6de;\n  padding: 2px 7px;\n  border-radius: 20px;\n  display: flex;\n  align-items: center;\n  gap: 3px;\n}\n.did-tier-badge[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 7px;\n  color: var(--accent);\n}\n.did-info-col[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  padding-top: 2px;\n}\n.did-name[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  font-weight: 800;\n  color: var(--text-dark);\n  line-height: 1.2;\n  margin-bottom: 2px;\n}\n.did-specialty[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 600;\n  color: var(--accent);\n  font-style: italic;\n  margin-bottom: 10px;\n}\n.did-fields[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 7px 10px;\n}\n.did-field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n}\n.did-field[_ngcontent-%COMP%]   .did-fkey[_ngcontent-%COMP%] {\n  font-size: 7.5px;\n  font-weight: 800;\n  color: #94a3b8;\n  letter-spacing: 0.5px;\n  text-transform: uppercase;\n}\n.did-field[_ngcontent-%COMP%]   .did-fval[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.did-qr-col[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n  padding-top: 2px;\n}\n.did-qr-box[_ngcontent-%COMP%] {\n  width: 70px;\n  height: 70px;\n  border: 1.5px solid #dde4e0;\n  border-radius: 6px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: #f9fbfa;\n  overflow: hidden;\n}\n.did-qr-img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n}\n.did-qr-gen[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  cursor: pointer;\n  font-size: 1.4rem;\n  color: #b0c8be;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.did-qr-gen[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n}\n.did-qr-label[_ngcontent-%COMP%] {\n  font-size: 8px;\n  font-weight: 600;\n  color: #94a3b8;\n  text-align: center;\n  letter-spacing: 0.2px;\n}\n.did-footer[_ngcontent-%COMP%] {\n  height: 34px;\n  background: #f0faf5;\n  border-top: 1.5px solid #c8e6de;\n  display: flex;\n  align-items: center;\n  padding: 0 14px;\n  gap: 7px;\n  flex-shrink: 0;\n}\n.did-status-dot[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: #cbd5e1;\n  flex-shrink: 0;\n}\n.did-status-dot.active[_ngcontent-%COMP%] {\n  background: #22c55e;\n  box-shadow: 0 0 6px rgba(34, 197, 94, 0.5);\n}\n.did-status-text[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 800;\n  color: var(--primary);\n}\n.did-footer-sep[_ngcontent-%COMP%] {\n  color: #b0c8be;\n  font-size: 10px;\n}\n.did-footer-email[_ngcontent-%COMP%] {\n  font-size: 9px;\n  font-weight: 500;\n  color: #7b9085;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.did-back[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: rgba(255, 255, 255, 0.88);\n}\n.back-banner[_ngcontent-%COMP%] {\n  border-bottom-color: rgba(255, 255, 255, 0.15);\n}\n.did-back-body[_ngcontent-%COMP%] {\n  flex: 1;\n  display: grid;\n  grid-template-columns: 1fr 140px;\n  gap: 14px;\n  padding: 12px 14px;\n}\n.did-back-left[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.did-sig-area[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  margin-top: 4px;\n}\n.did-sig-area[_ngcontent-%COMP%]   .did-sig-line[_ngcontent-%COMP%] {\n  height: 1px;\n  background: rgba(255, 255, 255, 0.35);\n  width: 120px;\n}\n.did-sig-area[_ngcontent-%COMP%]   .did-sig-label[_ngcontent-%COMP%] {\n  font-size: 7.5px;\n  font-weight: 700;\n  color: rgba(255, 255, 255, 0.5);\n  letter-spacing: 0.4px;\n  text-transform: uppercase;\n}\n.did-terms[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 7.5px;\n  line-height: 1.55;\n  color: rgba(255, 255, 255, 0.55);\n  margin: 0 0 5px;\n}\n.did-terms[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]:last-child {\n  margin: 0;\n}\n.did-terms[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.8);\n}\n.did-back-contact[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  margin-top: auto;\n}\n.did-back-contact[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 8.5px;\n  font-weight: 500;\n  color: rgba(255, 255, 255, 0.65);\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.did-back-contact[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 9px;\n  color: var(--accent);\n}\n.did-back-right[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.did-back-cpd[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.did-back-cpd[_ngcontent-%COMP%]   .did-bc-label[_ngcontent-%COMP%] {\n  font-size: 7.5px;\n  font-weight: 800;\n  color: rgba(255, 255, 255, 0.5);\n  letter-spacing: 0.5px;\n}\n.did-back-cpd[_ngcontent-%COMP%]   .did-bc-bar-wrap[_ngcontent-%COMP%] {\n  height: 5px;\n  background: rgba(255, 255, 255, 0.12);\n  border-radius: 3px;\n  overflow: hidden;\n}\n.did-back-cpd[_ngcontent-%COMP%]   .did-bc-bar-wrap[_ngcontent-%COMP%]   .did-bc-bar[_ngcontent-%COMP%] {\n  height: 100%;\n  background: var(--accent);\n  border-radius: 3px;\n  transition: width 0.4s ease;\n}\n.did-back-cpd[_ngcontent-%COMP%]   .did-bc-val[_ngcontent-%COMP%] {\n  font-size: 8.5px;\n  font-weight: 800;\n  color: rgba(255, 255, 255, 0.75);\n}\n.did-back-stats[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\n.did-back-stats[_ngcontent-%COMP%]   .did-bs-item[_ngcontent-%COMP%] {\n  flex: 1;\n  background: rgba(255, 255, 255, 0.07);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 6px;\n  padding: 5px 4px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 1px;\n}\n.did-back-stats[_ngcontent-%COMP%]   .did-bs-item[_ngcontent-%COMP%]   .did-bs-num[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 800;\n  color: white;\n  line-height: 1;\n}\n.did-back-stats[_ngcontent-%COMP%]   .did-bs-item[_ngcontent-%COMP%]   .did-bs-lbl[_ngcontent-%COMP%] {\n  font-size: 7px;\n  font-weight: 700;\n  color: rgba(255, 255, 255, 0.5);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.did-barcode[_ngcontent-%COMP%] {\n  margin-top: auto;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 3px;\n  background: rgba(255, 255, 255, 0.06);\n  border-radius: 6px;\n  padding: 6px 4px;\n}\n.did-barcode[_ngcontent-%COMP%]   .did-barcode-bars[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 2px;\n  align-items: stretch;\n  height: 26px;\n}\n.did-barcode[_ngcontent-%COMP%]   .did-bar[_ngcontent-%COMP%] {\n  width: 3px;\n  background: rgba(255, 255, 255, 0.7);\n  border-radius: 1px;\n}\n.did-barcode[_ngcontent-%COMP%]   .did-bar[_ngcontent-%COMP%]:nth-child(2n) {\n  width: 2px;\n  height: 20px;\n  align-self: center;\n}\n.did-barcode[_ngcontent-%COMP%]   .did-bar[_ngcontent-%COMP%]:nth-child(3n) {\n  width: 4px;\n  background: rgba(255, 255, 255, 0.5);\n}\n.did-barcode[_ngcontent-%COMP%]   .did-bar[_ngcontent-%COMP%]:nth-child(5n) {\n  width: 2px;\n}\n.did-barcode[_ngcontent-%COMP%]   .did-bar[_ngcontent-%COMP%]:nth-child(7n+1) {\n  height: 22px;\n  align-self: center;\n}\n.did-barcode[_ngcontent-%COMP%]   .did-barcode-num[_ngcontent-%COMP%] {\n  font-family: "Courier New", monospace;\n  font-size: 7px;\n  color: rgba(255, 255, 255, 0.45);\n  letter-spacing: 1.5px;\n}\n.did-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  flex-wrap: wrap;\n  justify-content: center;\n}\n.did-act-flip[_ngcontent-%COMP%], \n.did-act-print[_ngcontent-%COMP%], \n.did-act-qr[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 9px 20px;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n}\n.did-act-flip[_ngcontent-%COMP%] {\n  border: 1.5px solid var(--primary);\n  background: transparent;\n  color: var(--primary);\n}\n.did-act-flip[_ngcontent-%COMP%]:hover {\n  background: var(--primary);\n  color: white;\n}\n.did-act-print[_ngcontent-%COMP%] {\n  border: none;\n  background: var(--primary);\n  color: white;\n  box-shadow: var(--shadow-sm);\n}\n.did-act-print[_ngcontent-%COMP%]:hover {\n  background: var(--accent);\n  transform: translateY(-1px);\n}\n.did-act-qr[_ngcontent-%COMP%] {\n  border: 1.5px solid var(--accent);\n  background: transparent;\n  color: var(--accent);\n}\n.did-act-qr[_ngcontent-%COMP%]:hover {\n  background: var(--accent);\n  color: white;\n}\n.did-act-qr[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.mc-dot-active[_ngcontent-%COMP%] {\n  color: #22c55e !important;\n}\n.mc-text-active[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n@media (min-width: 1600px) {\n  .member-profile-page[_ngcontent-%COMP%] {\n    padding: 32px 48px;\n  }\n}\n/*# sourceMappingURL=member-profile.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MemberProfileComponent, [{
    type: Component,
    args: [{ selector: "app-member-profile", standalone: true, imports: [CommonModule, FormsModule, RouterModule], template: `<!-- Loading state -->
<div
  *ngIf="isLoading"
  class="d-flex justify-content-center align-items-center p-5"
>
  <div class="spinner-border text-primary" role="status">
    <span class="visually-hidden">Loading profile...</span>
  </div>
</div>

<div class="member-profile-page" *ngIf="!isLoading && current">
  <!-- \u2500\u2500 License Expiry Banner \u2500\u2500 -->
  <div
    class="alert-banner warning"
    *ngIf="licenseDaysLeft <= 90 && licenseDaysLeft > 30"
  >
    <i class="bi bi-exclamation-triangle-fill"></i>
    <div class="alert-text">
      <strong>PRC License expires in {{ licenseDaysLeft }} days</strong> \u2014
      {{ current.licExpiry | date: "MMMM d, yyyy" }}.
      <span *ngIf="remainingCpdForRenewal > 0"
        >Complete {{ remainingCpdForRenewal }} more CPD units to qualify.</span
      >
      <span *ngIf="remainingCpdForRenewal === 0"
        >You meet the CPD requirement for renewal.</span
      >
    </div>
    <button class="btn-alert" (click)="renewLicense()">Renew License</button>
  </div>
  <div
    class="alert-banner danger"
    *ngIf="licenseDaysLeft <= 30 && licenseDaysLeft > 0"
  >
    <i class="bi bi-shield-exclamation"></i>
    <div class="alert-text">
      <strong>URGENT \u2014 License expires in {{ licenseDaysLeft }} days.</strong>
      Submit renewal immediately to avoid suspension.
    </div>
    <button class="btn-alert" (click)="renewLicense()">Renew Now</button>
  </div>
  <div class="alert-banner expired" *ngIf="licenseDaysLeft <= 0">
    <i class="bi bi-shield-x"></i>
    <div class="alert-text">
      <strong>License Expired.</strong> You cannot practice medicine until your
      PRC license is reinstated.
    </div>
    <button class="btn-alert" (click)="renewLicense()">
      Reinstate License
    </button>
  </div>

  <!-- \u2500\u2500 Page Title Bar \u2500\u2500 -->
  <div class="mp-title-bar">
    <div class="mp-title-left">
      <div class="mp-title-icon"><i class="bi bi-person-badge-fill"></i></div>
      <div>
        <h1 class="mp-title">Member Profile</h1>
        <p class="mp-subtitle">{{ current.name }}, M.D. \xB7 {{ current.specialty }}</p>
      </div>
    </div>
    <div class="mp-status-pill" [class.mp-active]="current.isActive">
      <i class="bi bi-circle-fill"></i>
      {{ current.isActive ? 'Active Member' : 'Inactive' }}
    </div>
  </div>

  <!-- \u2500\u2500 Hero Row: Avatar + Quick Stats \u2500\u2500 -->
  <div class="hero-row">
    <!-- Avatar / Profile Summary Card -->
    <div class="profile-summary-card">
      <div class="avatar-circle">
        <img
          *ngIf="profilePictureUrl"
          [src]="profilePictureUrl"
          alt="Profile photo"
          class="avatar-photo"
        />
        <span *ngIf="!profilePictureUrl">{{ current.initials }}</span>
      </div>
      <h2 class="psc-name">{{ current.name }}, M.D.</h2>
      <p class="psc-spec">{{ current.specialty }}<span *ngIf="current.subSpecialty"> \xB7 {{ current.subSpecialty }}</span></p>
      <div class="psc-meta">
        <span><i class="bi bi-card-text"></i> {{ current.prcLicense }}</span>
        <span><i class="bi bi-calendar3"></i> Since {{ current.since | date:'yyyy' }}</span>
      </div>
      <a routerLink="/member/membership" class="psc-card-link">
        <i class="bi bi-credit-card-2-front-fill"></i> View Membership Card
      </a>
    </div>

    <!-- Quick Stats Panel -->
    <div class="quick-stats">
      <div
        class="qs-item"
        [class.compliant]="current.isCpdCompliant"
        [class.non-compliant]="!current.isCpdCompliant"
      >
        <div class="qs-icon"><i class="bi bi-graph-up-arrow"></i></div>
        <div class="qs-detail">
          <span class="qs-label">CPD Compliance</span>
          <span class="qs-value"
            >{{ current.cpdUnits }}/{{ current.cpdRequired }}</span
          >
          <span class="qs-badge">{{
            current.isCpdCompliant ? "Compliant" : "Needs units"
          }}</span>
        </div>
        <div class="mini-bar-track">
          <div
            class="mini-bar-fill"
            [style.width.%]="(current.cpdUnits / current.cpdRequired) * 100"
          ></div>
        </div>
      </div>
      <div class="qs-item">
        <div class="qs-icon"><i class="bi bi-card-checklist"></i></div>
        <div class="qs-detail">
          <span class="qs-label">Membership Status</span>
          <span class="qs-value">{{
            current.isActive ? "Active" : "Inactive"
          }}</span>
          <span
            class="qs-badge"
            [class.paid]="current.paymentStatus === 'paid'"
            [class.unpaid]="current.paymentStatus !== 'paid'"
            >Dues {{ current.paymentStatus | titlecase }}</span
          >
        </div>
      </div>
      <div class="qs-item">
        <div class="qs-icon"><i class="bi bi-award-fill"></i></div>
        <div class="qs-detail">
          <span class="qs-label">Certificates</span>
          <span class="qs-value">{{ current.certsEarned }}</span>
          <span class="qs-badge"
            >{{ current.eventsAttended }} events attended</span
          >
        </div>
      </div>
      <div class="qs-item">
        <div class="qs-icon"><i class="bi bi-calendar3"></i></div>
        <div class="qs-detail">
          <span class="qs-label">License Expiry</span>
          <span class="qs-value" [class.expiring]="licenseDaysLeft <= 90"
            >{{ licenseDaysLeft }} days</span
          >
          <span class="qs-badge">{{
            current.licExpiry | date: "MMM yyyy"
          }}</span>
        </div>
      </div>
    </div>
  </div>

  <!-- \u2500\u2500 Tabs \u2500\u2500 -->
  <div class="tabs-bar">
    <button class="tab-nav-btn" (click)="prevTab()" [disabled]="tabIndex === 0" title="Previous tab">
      <i class="bi bi-chevron-left"></i>
    </button>
    <div class="tabs-scroll">
      <button
        *ngFor="let t of tabs; let i = index"
        class="tab-btn"
        [class.active]="activeTab === t"
        (click)="setTab(i)">
        {{ t }}
      </button>
    </div>
    <button class="tab-nav-btn" (click)="nextTab()" [disabled]="tabIndex === tabs.length - 1" title="Next tab">
      <i class="bi bi-chevron-right"></i>
    </button>
  </div>

  <!-- \u2500\u2500 Overview \u2500\u2500 -->
  <div class="tab-panel" *ngIf="activeTab === 'Overview'">
    <div class="two-col">
      <div class="info-card">
        <div class="card-head">
          <i class="bi bi-person-vcard"></i> Personal Information
        </div>
        <div class="info-rows">
          <div class="ir">
            <span>Full Name</span><strong>{{ current.name }}, M.D.</strong>
          </div>
          <div class="ir">
            <span>Email</span><strong>{{ current.email }}</strong>
          </div>
          <div class="ir">
            <span>Phone</span><strong>{{ current.phoneNumber }}</strong>
          </div>
          <div class="ir">
            <span>Address</span><strong>{{ current.address }}</strong>
          </div>
          <div class="ir">
            <span>Specialty</span><strong>{{ current.specialty }}</strong>
          </div>
          <div class="ir" *ngIf="current.subSpecialty">
            <span>Sub-specialty</span
            ><strong>{{ current.subSpecialty }}</strong>
          </div>
          <div class="ir">
            <span>PRC License No.</span
            ><strong>{{ current.prcLicense }}</strong>
          </div>
          <div class="ir">
            <span>Member Since</span
            ><strong>{{ current.since | date: "MMMM d, yyyy" }}</strong>
          </div>
        </div>
      </div>
      <div class="info-card">
        <div class="card-head">
          <i class="bi bi-clipboard2-pulse"></i> Membership Status
        </div>
        <div class="info-rows">
          <div class="ir">
            <span>Status</span>
            <span
              class="pill"
              [class.green]="current.isActive"
              [class.red]="!current.isActive"
            >
              <i
                class="bi"
                [class.bi-check-circle-fill]="current.isActive"
                [class.bi-x-circle-fill]="!current.isActive"
              ></i>
              {{ current.isActive ? "Active" : "Inactive" }}
            </span>
          </div>
          <div class="ir">
            <span>CPD Compliance</span>
            <span
              class="pill"
              [class.green]="current.isCpdCompliant"
              [class.orange]="!current.isCpdCompliant"
            >
              {{ current.isCpdCompliant ? "Compliant" : "Non-compliant" }}
            </span>
          </div>
          <div class="ir">
            <span>CPD Units Earned</span
            ><strong>{{ current.cpdUnits }} / {{ current.cpdRequired }}</strong>
          </div>
          <div class="ir">
            <span>Events Attended</span
            ><strong>{{ current.eventsAttended }}</strong>
          </div>
          <div class="ir">
            <span>Certificates Earned</span
            ><strong>{{ current.certsEarned }}</strong>
          </div>
          <div class="ir">
            <span>Professional Track</span><strong>{{ current.track }}</strong>
          </div>
          <div class="ir">
            <span>Membership Tier</span><strong>{{ current.tier }}</strong>
          </div>
        </div>
      </div>
    </div>

    <!-- \u2500\u2500 My Dues Status \u2500\u2500 -->
    <div class="mp-dues-card" *ngIf="!isDuesLoading && duesData">
      <div class="mp-dues-header">
        <i class="bi bi-wallet2"></i>
        <span>Annual Membership Dues \u2014 {{ duesData.year }}</span>
        <a routerLink="/member/accounting" class="mp-dues-view-all">View full history \u2192</a>
      </div>
      <div class="mp-dues-body">
        <div class="mp-dues-status" [ngClass]="duesStatusClass">
          <i class="bi" [ngClass]="{
            'bi-check-circle-fill': duesData.status === 'paid',
            'bi-hourglass-split':   duesData.status === 'pending',
            'bi-exclamation-triangle-fill': duesData.status === 'unpaid',
            'bi-x-circle-fill':     duesData.status === 'rejected'
          }"></i>
          <div class="mp-dues-status-info">
            <strong>{{ duesStatusLabel }}</strong>
            <span>\u20B1{{ duesData.dues_amount | number }}.00 annual dues</span>
            <small *ngIf="duesData.status === 'paid'">
              Verified {{ duesData.latest_payment?.verified_at | date:'MMMM d, yyyy' }}
            </small>
            <small *ngIf="duesData.status === 'pending'">
              Submitted {{ duesData.latest_payment?.submitted_at | date:'MMMM d, yyyy' }} \u2014 awaiting admin review
            </small>
          </div>
        </div>
        <a routerLink="/member/pay-dues" class="mp-pay-btn" *ngIf="canPayDues">
          <i class="bi bi-credit-card-fill"></i> Pay Dues Now
        </a>
      </div>
    </div>

    <!-- \u2500\u2500 My Event QR Badges \u2500\u2500 -->
    <div class="event-qr-section" *ngIf="myEventRegistrations.length > 0">
      <div class="eqs-header">
        <i class="bi bi-qr-code-scan"></i>
        <h4>My Event QR Badges</h4>
        <span class="eqs-count">{{ myEventRegistrations.length }} registration{{ myEventRegistrations.length !== 1 ? 's' : '' }}</span>
      </div>
      <div class="eqs-grid">
        <div class="eqs-card" *ngFor="let reg of myEventRegistrations">
          <div class="eqs-qr-wrap" (click)="openEventQr(reg)">
            <img [src]="reg.qr_code" [alt]="reg.title" class="eqs-qr-img" />
            <div class="eqs-qr-overlay">
              <i class="bi bi-zoom-in"></i>
            </div>
          </div>
          <div class="eqs-info">
            <strong class="eqs-title">{{ reg.title }}</strong>
            <span class="eqs-date">{{ reg.event_date | date:'MMM d, y' }}</span>
            <span class="eqs-att" [ngClass]="getAttStatusClass(reg)">
              <i class="bi" [ngClass]="{
                'bi-hourglass-split': !reg.check_in_time,
                'bi-box-arrow-in-right': reg.check_in_time && !reg.check_out_time,
                'bi-patch-check-fill': reg.check_out_time
              }"></i>
              {{ getAttStatusLabel(reg) }}
            </span>
            <div class="eqs-actions">
              <button class="eqs-btn" (click)="openEventQr(reg)" title="View QR">
                <i class="bi bi-eye-fill"></i>
              </button>
              <button class="eqs-btn" (click)="downloadEventQr(reg)" title="Download QR">
                <i class="bi bi-download"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Loading registrations -->
    <div class="eqs-loading" *ngIf="isLoadingRegs">
      <div class="eqs-spinner"></div>
      <span>Loading event QR badges\u2026</span>
    </div>
  </div>

  <!-- \u2500\u2500 CPD / Training \u2500\u2500 -->
  <div class="tab-panel" *ngIf="activeTab === 'CPD / Training'">
    <div class="cpd-hero-card">
      <div class="cpd-hero-left">
        <div
          class="cpd-ring"
          [style]="'--pct:' + (current.cpdUnits / current.cpdRequired) * 100"
        >
          <svg viewBox="0 0 80 80">
            <circle class="track" cx="40" cy="40" r="34" />
            <circle
              class="fill"
              cx="40"
              cy="40"
              r="34"
              [style.strokeDashoffset]="
                213.6 - (213.6 * current.cpdUnits) / current.cpdRequired
              "
            />
          </svg>
          <div class="ring-label">
            <strong>{{ current.cpdUnits }}</strong
            ><span>units</span>
          </div>
        </div>
      </div>
      <div class="cpd-hero-right">
        <h3>CPD Compliance Progress</h3>
        <p class="cpd-period">
          PRC 3-year requirement period \xB7 Target:
          {{ current.cpdRequired }} units
        </p>
        <div class="cpd-bar-outer">
          <div
            class="cpd-bar-inner"
            [style.width.%]="(current.cpdUnits / current.cpdRequired) * 100"
          ></div>
        </div>
        <div class="cpd-status-row">
          <span
            class="cpd-chip"
            [class.met]="current.cpdUnits >= current.cpdRequired"
            [class.short]="current.cpdUnits < current.cpdRequired"
          >
            <i
              class="bi"
              [class.bi-check-circle-fill]="
                current.cpdUnits >= current.cpdRequired
              "
              [class.bi-hourglass-split]="
                current.cpdUnits < current.cpdRequired
              "
            ></i>
            {{
              current.cpdUnits >= current.cpdRequired
                ? "Requirement Met"
                : remainingCpdForRenewal + " units remaining"
            }}
          </span>
        </div>
      </div>
    </div>

    <!-- \u2500\u2500 Dues notice in CPD tab \u2500\u2500 -->
    <div class="mp-dues-compact" *ngIf="!isDuesLoading && duesData && duesData.status !== 'paid'">
      <i class="bi bi-wallet2"></i>
      <span>
        <strong>Dues {{ duesStatusLabel }}</strong> \u2014 Unpaid dues may affect your membership standing and CPD enrollment eligibility.
      </span>
      <a routerLink="/member/pay-dues" class="mp-dues-compact-btn" *ngIf="canPayDues">Pay Now</a>
      <span class="mp-dues-pending-note" *ngIf="duesData.status === 'pending'">Pending verification</span>
    </div>

    <div class="activity-list">
      <div class="activity-item" *ngFor="let act of current.cpdActivities">
        <div class="act-icon"><i class="bi bi-journal-bookmark-fill"></i></div>
        <div class="act-body">
          <div class="act-name">{{ act.name }}</div>
          <div class="act-meta">
            <i class="bi bi-building"></i> {{ act.org }} &nbsp;\xB7&nbsp;
            <i class="bi bi-calendar3"></i> {{ act.date }}
          </div>
        </div>
        <span
          class="act-type"
          [ngClass]="act.type.replace(' ', '').toLowerCase()"
          >{{ act.type }}</span
        >
        <span class="act-units">+{{ act.units }} units</span>
      </div>
    </div>
  </div>


  <!-- \u2500\u2500 Specialty \u2500\u2500 -->
  <div class="tab-panel" *ngIf="activeTab === 'Specialty'">
    <div class="specialty-tab-header">
      <h3>
        <i class="bi bi-hospital-fill"></i> Specialty & Professional Profile
      </h3>
      <button class="btn-edit-save" (click)="toggleSpecialtyEdit()">
        {{ specialtyEditMode ? "\u2713 Save Changes" : "\u270F\uFE0F Edit Profile" }}
      </button>
    </div>

    <!-- \u2500\u2500 Dues notice in Specialty tab \u2500\u2500 -->
    <div class="mp-dues-compact" *ngIf="!isDuesLoading && duesData && duesData.status !== 'paid'" style="margin-bottom: 16px;">
      <i class="bi bi-wallet2"></i>
      <span>
        <strong>Dues {{ duesStatusLabel }}</strong> \u2014 Good standing requires up-to-date dues. License renewal may be blocked until dues are settled.
      </span>
      <a routerLink="/member/pay-dues" class="mp-dues-compact-btn" *ngIf="canPayDues">Pay Now</a>
      <span class="mp-dues-pending-note" *ngIf="duesData.status === 'pending'">Pending verification</span>
    </div>

    <div
      class="alert-banner warning"
      *ngIf="specialtyLicenseDaysLeft <= 90 && specialtyLicenseDaysLeft > 30"
    >
      <i class="bi bi-exclamation-triangle-fill"></i>
      <div>
        License expires in
        <strong>{{ specialtyLicenseDaysLeft }} days</strong> \u2014 need
        <strong>{{ remainingCpdForRenewal }}</strong> more CPD units.
      </div>
      <button class="btn-alert" (click)="requestRenewal()">
        Request Renewal
      </button>
    </div>
    <div
      class="alert-banner danger"
      *ngIf="specialtyLicenseDaysLeft <= 30 && specialtyLicenseDaysLeft > 0"
    >
      <i class="bi bi-shield-exclamation"></i>
      <div>
        <strong>URGENT:</strong> License expires in
        {{ specialtyLicenseDaysLeft }} days!
      </div>
      <button class="btn-alert" (click)="requestRenewal()">Renew Now</button>
    </div>

    <div class="specialty-grid">
      <!-- Primary Specialty Card -->
      <div class="info-card">
        <div class="card-head">
          <i class="bi bi-hospital-fill"></i> Primary Specialty
          <span class="verified-chip" *ngIf="specialtyProfile.isVerified"
            >\u2714 Verified</span
          >
        </div>
        <div *ngIf="!specialtyEditMode">
          <div class="specialty-hero">
            <div class="specialty-emoji">
              {{ specialtyProfile.specialtyIcon }}
            </div>
            <div>
              <div class="spec-name">{{ specialtyProfile.specialty }}</div>
              <div class="spec-sub" *ngIf="specialtyProfile.subSpecialty">
                {{ specialtyProfile.subSpecialty }}
              </div>
              <div
                class="prc-tag"
                [class.expiring]="specialtyLicenseDaysLeft <= 90"
              >
                PRC: {{ specialtyProfile.prcLicense || current.prcLicense }}
              </div>
            </div>
          </div>
          <div class="info-rows">
            <div class="ir">
              <span>Board Certified</span
              ><strong>{{ specialtyProfile.boardCertYear || "N/A" }}</strong>
            </div>
            <div class="ir">
              <span>License Expiry</span
              ><strong [class.expiring]="specialtyLicenseDaysLeft <= 90">{{
                specialtyProfile.licenseExpiry
              }}</strong>
            </div>
            <div class="ir">
              <span>Training Institution</span
              ><strong>{{
                specialtyProfile.trainingInstitution || "N/A"
              }}</strong>
            </div>
            <div class="ir">
              <span>Years in Practice</span
              ><strong>{{ specialtyProfile.yearsInPractice || "N/A" }}</strong>
            </div>
          </div>
        </div>
        <div *ngIf="specialtyEditMode" class="edit-form">
          <div class="form-row-2">
            <div class="form-grp">
              <label>Specialty</label>
              <select
                [(ngModel)]="specialtyProfile.specialty"
                class="form-input"
              >
                <option *ngFor="let s of specialties" [value]="s">
                  {{ s }}
                </option>
              </select>
            </div>
            <div class="form-grp">
              <label>Sub-specialty</label>
              <input
                [(ngModel)]="specialtyProfile.subSpecialty"
                class="form-input"
                placeholder="e.g. Endocrinology"
              />
            </div>
          </div>
          <div class="form-row-2">
            <div class="form-grp">
              <label>PRC License No.</label>
              <input
                [(ngModel)]="specialtyProfile.prcLicense"
                class="form-input"
              />
            </div>
            <div class="form-grp">
              <label>License Expiry</label>
              <input
                [(ngModel)]="specialtyProfile.licenseExpiryRaw"
                type="date"
                class="form-input"
              />
            </div>
          </div>
          <div class="form-row-2">
            <div class="form-grp">
              <label>Training Institution</label>
              <input
                [(ngModel)]="specialtyProfile.trainingInstitution"
                class="form-input"
              />
            </div>
            <div class="form-grp">
              <label>Years in Practice</label>
              <input
                type="number"
                [(ngModel)]="specialtyProfile.yearsInPractice"
                class="form-input"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- CPD & Renewal -->
      <div class="info-card">
        <div class="card-head">
          <i class="bi bi-clipboard2-check"></i> License Renewal Requirements
        </div>
        <div class="info-rows">
          <div class="ir">
            <span>Required CPD (3-year cycle)</span
            ><strong>{{ cpdRequired }} units</strong>
          </div>
          <div class="ir">
            <span>Earned CPD units</span
            ><strong class="text-success">{{ current.cpdUnits }} units</strong>
          </div>
          <div class="ir">
            <span>Remaining</span>
            <strong
              [class.text-danger]="remainingCpdForRenewal > 0"
              [class.text-success]="remainingCpdForRenewal === 0"
            >
              {{
                remainingCpdForRenewal === 0
                  ? "Requirement met \u2713"
                  : remainingCpdForRenewal + " units"
              }}
            </strong>
          </div>
        </div>
        <div class="cpd-bar-outer mt-2">
          <div class="cpd-bar-inner" [style.width.%]="cpdProgressPercent"></div>
        </div>
        <div class="req-checklist">
          <div
            class="req-item"
            [class.done]="specialtyProfile.licenseRenewalFeePaid"
          >
            <span class="req-dot">{{
              specialtyProfile.licenseRenewalFeePaid ? "\u2713" : "\u25CB"
            }}</span>
            Renewal fee paid (\u20B11,200)
          </div>
          <div class="req-item" [class.done]="specialtyProfile.goodStanding">
            <span class="req-dot">{{
              specialtyProfile.goodStanding ? "\u2713" : "\u25CB"
            }}</span>
            Certificate of Good Standing
          </div>
        </div>
        <button
          class="btn-primary full-width mt-2"
          (click)="requestRenewal()"
          [disabled]="!isEligibleForRenewal"
        >
          {{
            isEligibleForRenewal
              ? "Proceed to License Renewal"
              : "Not yet eligible"
          }}
        </button>
      </div>
    </div>

    <!-- Memberships -->
    <div class="info-card mt-card">
      <div class="card-head">
        <span><i class="bi bi-people-fill"></i> Professional Memberships</span>
        <button
          class="btn-ghost-sm"
          *ngIf="specialtyEditMode"
          (click)="addMembership()"
        >
          + Add
        </button>
      </div>
      <div class="membership-list">
        <div
          class="membership-row"
          *ngFor="let m of specialtyProfile.memberships; let i = index"
        >
          <span class="m-icon">{{ m.icon }}</span>
          <div class="m-body">
            <div class="m-name">{{ m.name }}</div>
            <div class="m-role">{{ m.role }}</div>
          </div>
          <span
            class="status-chip"
            [class.active]="m.active"
            [class.expired]="!m.active"
            >{{ m.active ? "Active" : "Expired" }}</span
          >
          <button
            class="icon-btn danger"
            *ngIf="specialtyEditMode"
            (click)="removeMembership(i)"
          >
            <i class="bi bi-trash"></i>
          </button>
        </div>
        <div
          class="empty-row"
          *ngIf="specialtyProfile.memberships.length === 0"
        >
          No memberships added.
        </div>
      </div>
    </div>

    <!-- Fellowships -->
    <div class="info-card mt-card">
      <div class="card-head">
        <span
          ><i class="bi bi-award-fill"></i> Fellowships & Advanced
          Certifications</span
        >
        <button
          class="btn-ghost-sm"
          *ngIf="specialtyEditMode"
          (click)="addFellowship()"
        >
          + Add
        </button>
      </div>
      <div class="membership-list">
        <div
          class="membership-row"
          *ngFor="let f of specialtyProfile.fellowships; let i = index"
        >
          <span class="m-icon">{{ f.icon }}</span>
          <div class="m-body">
            <div class="m-name">{{ f.name }}</div>
            <div class="m-role">{{ f.organization }} \xB7 {{ f.year }}</div>
          </div>
          <span
            class="status-chip"
            [class.active]="f.isActive"
            [class.expired]="!f.isActive"
            >{{ f.isActive ? "Active" : "Expired" }}</span
          >
          <button
            class="icon-btn danger"
            *ngIf="specialtyEditMode"
            (click)="removeFellowship(i)"
          >
            <i class="bi bi-trash"></i>
          </button>
        </div>
        <div
          class="empty-row"
          *ngIf="specialtyProfile.fellowships.length === 0"
        >
          No fellowships added yet.
        </div>
      </div>
    </div>

    <!-- Clinical Interests -->
    <div class="info-card mt-card">
      <div class="card-head">
        <i class="bi bi-bullseye"></i> Clinical Interests & Expertise
      </div>
      <div class="interest-tags">
        <span
          class="interest-tag"
          *ngFor="
            let interest of specialtyProfile.clinicalInterests;
            let i = index
          "
        >
          {{ interest }}
          <button
            *ngIf="specialtyEditMode"
            (click)="removeInterest(i)"
            class="remove-interest"
          >
            \xD7
          </button>
        </span>
        <ng-container *ngIf="specialtyEditMode">
          <button
            *ngIf="!showInterestInput"
            class="interest-tag add-tag"
            (click)="showInterestInput = true"
          >
            + Add Interest
          </button>
          <div *ngIf="showInterestInput" class="interest-add-row">
            <input
              class="interest-input"
              [(ngModel)]="newInterestInput"
              placeholder="e.g. Diabetes Management"
              (keyup.enter)="confirmAddInterest()"
              (keyup.escape)="cancelAddInterest()"
            />
            <button class="btn-ghost-sm" (click)="confirmAddInterest()">
              Add
            </button>
            <button class="btn-ghost-sm" (click)="cancelAddInterest()">
              Cancel
            </button>
          </div>
        </ng-container>
      </div>
    </div>

    <!-- Distribution -->
    <div class="info-card mt-card">
      <div class="card-head">
        <i class="bi bi-bar-chart-steps"></i> Specialty Distribution in PMS
      </div>
      <div class="dist-list">
        <div class="dist-row" *ngFor="let spec of specialtyDistribution">
          <div class="dist-label">
            <span>{{ spec.icon }}</span
            ><span>{{ spec.name }}</span>
            <span class="you-tag" *ngIf="spec.isYours">You</span>
          </div>
          <div class="dist-bar-wrap">
            <div
              class="dist-bar"
              [style.width.%]="spec.percentage"
              [class.yours]="spec.isYours"
            ></div>
          </div>
          <span class="dist-count">{{ spec.count }}</span>
        </div>
      </div>
    </div>

    <div class="toast-inline" *ngIf="showSpecialtyToast">
      {{ specialtyToastMsg }}
    </div>
  </div>

</div>

<!-- \u2500\u2500 Event QR Expand Modal \u2500\u2500 -->
<div class="prof-qr-overlay" *ngIf="activeEventQr" (click)="closeEventQr()">
  <div class="prof-qr-card" (click)="$event.stopPropagation()">
    <div class="prof-qr-header">
      <div class="pqh-left">
        <div class="pqh-icon"><i class="bi bi-qr-code-scan"></i></div>
        <div>
          <h4>{{ activeEventQr.title }}</h4>
          <span>{{ activeEventQr.event_date | date:'MMMM d, y' }}</span>
        </div>
      </div>
      <button (click)="closeEventQr()"><i class="bi bi-x-lg"></i></button>
    </div>
    <div class="prof-qr-body">
      <img [src]="activeEventQr.qr_code" [alt]="activeEventQr.title" class="prof-qr-img" />
      <div class="prof-qr-att">
        <span class="pqa-chip" [ngClass]="getAttStatusClass(activeEventQr)">
          <i class="bi" [ngClass]="{
            'bi-hourglass-split': !activeEventQr.check_in_time,
            'bi-box-arrow-in-right': activeEventQr.check_in_time && !activeEventQr.check_out_time,
            'bi-patch-check-fill': activeEventQr.check_out_time
          }"></i>
          {{ getAttStatusLabel(activeEventQr) }}
        </span>
      </div>
      <p class="prof-qr-hint">Present this QR to the admin at the event entrance.</p>
    </div>
    <div class="prof-qr-footer">
      <button class="prof-qr-close" (click)="closeEventQr()">Close</button>
      <button class="prof-qr-dl" (click)="downloadEventQr(activeEventQr)">
        <i class="bi bi-download"></i> Download
      </button>
    </div>
  </div>
</div>

`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/member-profile/member-profile.component.scss */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.member-profile-page {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n.alert-banner {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 14px 20px;\n  border-radius: var(--r);\n  margin-bottom: 20px;\n  font-size: 14px;\n  font-weight: 500;\n  border-left: 4px solid;\n  box-shadow: var(--shadow-sm);\n}\n.alert-banner i {\n  font-size: 20px;\n  flex-shrink: 0;\n}\n.alert-banner .alert-text {\n  flex: 1;\n}\n.alert-banner .btn-alert {\n  flex-shrink: 0;\n  padding: 8px 18px;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  border: none;\n  background: rgba(0, 0, 0, 0.15);\n  color: inherit;\n  transition: var(--t);\n}\n.alert-banner .btn-alert:hover {\n  background: rgba(0, 0, 0, 0.25);\n  transform: translateY(-1px);\n}\n.alert-banner.warning {\n  background: #FFFBEB;\n  color: #92400E;\n  border-color: var(--warning);\n}\n.alert-banner.danger {\n  background: #FEF2F2;\n  color: #991B1B;\n  border-color: var(--danger);\n}\n.alert-banner.expired {\n  background: #FEF2F2;\n  color: #991B1B;\n  border-color: #9B1C1C;\n}\n.mp-title-bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 20px;\n  gap: 16px;\n  flex-wrap: wrap;\n}\n.mp-title-left {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.mp-title-icon {\n  width: 48px;\n  height: 48px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 20px;\n  color: white;\n  flex-shrink: 0;\n  box-shadow: var(--shadow-sm);\n}\n.mp-title {\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 2px;\n}\n.mp-subtitle {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n}\n.mp-status-pill {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 6px 14px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 800;\n  background: #fee2e2;\n  color: #991b1b;\n}\n.mp-status-pill i {\n  font-size: 7px;\n}\n.mp-status-pill.mp-active {\n  background: #d1fae5;\n  color: #065f46;\n}\n.mp-status-pill.mp-active i {\n  color: #22c55e;\n}\n.hero-row {\n  display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 24px;\n  margin-bottom: 28px;\n}\n@media (max-width: 1024px) {\n  .hero-row {\n    grid-template-columns: 1fr;\n  }\n}\n.profile-summary-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-xl);\n  padding: 28px 20px;\n  box-shadow: var(--shadow-sm);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 10px;\n  text-align: center;\n  transition: var(--t);\n}\n.profile-summary-card:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n}\n.avatar-circle {\n  width: 90px;\n  height: 90px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--accent),\n      var(--primary));\n  color: white;\n  font-size: 32px;\n  font-weight: 800;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  position: relative;\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n}\n.avatar-photo {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  border-radius: 50%;\n}\n.psc-name {\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n}\n.psc-spec {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-muted);\n  margin: 0;\n}\n.psc-meta {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n}\n.psc-meta span {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n}\n.psc-meta i {\n  color: var(--accent);\n  font-size: 12px;\n}\n.psc-card-link {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  margin-top: 6px;\n  padding: 9px 18px;\n  background: var(--primary);\n  color: white;\n  border-radius: 30px;\n  font-size: 12px;\n  font-weight: 800;\n  text-decoration: none;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.psc-card-link:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n  color: white;\n}\n.quick-stats {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.qs-item {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 16px 18px;\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n  position: relative;\n  overflow: hidden;\n}\n.qs-item:hover {\n  box-shadow: var(--shadow-md);\n  transform: translateY(-1px);\n}\n.qs-item .qs-icon {\n  width: 42px;\n  height: 42px;\n  flex-shrink: 0;\n  border-radius: 12px;\n  background: var(--accent-light);\n  color: var(--accent);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.qs-item .qs-icon i {\n  font-size: 20px;\n}\n.qs-item .qs-detail {\n  flex: 1;\n  min-width: 0;\n}\n.qs-item .qs-detail .qs-label {\n  display: block;\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--text-medium);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.qs-item .qs-detail .qs-value {\n  display: block;\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--text-dark);\n  line-height: 1.2;\n}\n.qs-item .qs-detail .qs-value.expiring {\n  color: var(--warning);\n}\n.qs-item .qs-detail .qs-badge {\n  font-size: 11px;\n  font-weight: 700;\n  padding: 2px 8px;\n  border-radius: 20px;\n  background: var(--accent-light);\n  color: var(--accent);\n}\n.qs-item .qs-detail .qs-badge.paid {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.qs-item .qs-detail .qs-badge.unpaid {\n  background: #FEF2F2;\n  color: var(--danger);\n}\n.qs-item .mini-bar-track {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  height: 3px;\n  background: var(--border);\n  border-radius: 0 0 var(--r-lg) var(--r-lg);\n  overflow: hidden;\n}\n.qs-item .mini-bar-track .mini-bar-fill {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      var(--accent),\n      var(--primary));\n  transition: width 0.5s ease;\n}\n.qs-item.compliant .qs-icon {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.qs-item.non-compliant .qs-icon {\n  background: #FEF2F2;\n  color: var(--danger);\n}\n.tabs-bar {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin-bottom: 20px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 12px;\n  padding: 6px;\n}\n.tabs-scroll {\n  display: flex;\n  gap: 4px;\n  flex: 1;\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n.tabs-scroll::-webkit-scrollbar {\n  display: none;\n}\n.tab-nav-btn {\n  width: 32px;\n  height: 32px;\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  background: var(--bg);\n  color: var(--text-medium);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 13px;\n  cursor: pointer;\n  flex-shrink: 0;\n  transition: var(--t);\n}\n.tab-nav-btn:hover:not(:disabled) {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.tab-nav-btn:disabled {\n  opacity: 0.3;\n  cursor: not-allowed;\n}\n.tab-btn {\n  padding: 8px 18px;\n  background: none;\n  border: none;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-medium);\n  cursor: pointer;\n  border-radius: 8px;\n  white-space: nowrap;\n  transition: var(--t);\n}\n.tab-btn:hover {\n  background: var(--accent-light);\n  color: var(--primary);\n}\n.tab-btn.active {\n  background: var(--primary);\n  color: white;\n  box-shadow: 0 2px 6px rgba(20, 54, 45, 0.2);\n}\n.tab-panel {\n  animation: fadeIn 0.2s ease;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(4px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.two-col {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 20px;\n}\n@media (max-width: 768px) {\n  .two-col {\n    grid-template-columns: 1fr;\n  }\n}\n.info-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n}\n.info-card .card-head {\n  padding: 14px 20px;\n  font-size: 14px;\n  font-weight: 800;\n  color: white;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.info-card .card-head i {\n  font-size: 16px;\n}\n.info-card .info-rows {\n  padding: 4px 0;\n}\n.info-card .ir {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 11px 20px;\n  border-bottom: 1px solid var(--border);\n  font-size: 13.5px;\n  font-weight: 500;\n}\n.info-card .ir:last-child {\n  border-bottom: none;\n}\n.info-card .ir span:first-child {\n  color: var(--text-medium);\n}\n.info-card .ir strong {\n  color: var(--text-dark);\n  font-weight: 700;\n}\n.info-card .ir .text-warning {\n  color: var(--warning);\n}\n.pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 800;\n}\n.pill.green {\n  background: #DCFCE7;\n  color: #166534;\n}\n.pill.red {\n  background: #FEF2F2;\n  color: #991B1B;\n}\n.pill.orange {\n  background: #FFFBEB;\n  color: #92400E;\n}\n.cpd-hero-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-xl);\n  padding: 24px;\n  display: flex;\n  gap: 28px;\n  margin-bottom: 24px;\n  box-shadow: var(--shadow-sm);\n  align-items: center;\n}\n@media (max-width: 640px) {\n  .cpd-hero-card {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n}\n.cpd-hero-card .cpd-hero-left {\n  flex-shrink: 0;\n}\n.cpd-hero-card .cpd-hero-left .cpd-ring {\n  position: relative;\n  width: 100px;\n  height: 100px;\n}\n.cpd-hero-card .cpd-hero-left .cpd-ring svg {\n  width: 100%;\n  height: 100%;\n  transform: rotate(-90deg);\n}\n.cpd-hero-card .cpd-hero-left .cpd-ring svg .track {\n  fill: none;\n  stroke: var(--border);\n  stroke-width: 8;\n}\n.cpd-hero-card .cpd-hero-left .cpd-ring svg .fill {\n  fill: none;\n  stroke: var(--accent);\n  stroke-width: 8;\n  stroke-linecap: round;\n  stroke-dasharray: 213.6;\n  transition: stroke-dashoffset 0.8s ease;\n}\n.cpd-hero-card .cpd-hero-left .cpd-ring .ring-label {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n}\n.cpd-hero-card .cpd-hero-left .cpd-ring .ring-label strong {\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.cpd-hero-card .cpd-hero-left .cpd-ring .ring-label span {\n  font-size: 10px;\n  font-weight: 700;\n  color: var(--text-muted);\n}\n.cpd-hero-card .cpd-hero-right {\n  flex: 1;\n}\n.cpd-hero-card .cpd-hero-right h3 {\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 4px;\n}\n.cpd-hero-card .cpd-hero-right .cpd-period {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0 0 14px;\n}\n.cpd-hero-card .cpd-hero-right .cpd-bar-outer {\n  height: 8px;\n  background: var(--border);\n  border-radius: 30px;\n  overflow: hidden;\n  margin-bottom: 12px;\n}\n.cpd-hero-card .cpd-hero-right .cpd-bar-outer .cpd-bar-inner {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      var(--accent),\n      var(--primary));\n  border-radius: 30px;\n  transition: width 0.6s ease;\n}\n.cpd-hero-card .cpd-hero-right .cpd-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 5px 12px;\n  border-radius: 20px;\n  font-size: 13px;\n  font-weight: 800;\n}\n.cpd-hero-card .cpd-hero-right .cpd-chip i {\n  font-size: 14px;\n}\n.cpd-hero-card .cpd-hero-right .cpd-chip.met {\n  background: #DCFCE7;\n  color: #166534;\n}\n.cpd-hero-card .cpd-hero-right .cpd-chip.short {\n  background: #FFFBEB;\n  color: #92400E;\n}\n.activity-list {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.activity-list .activity-item {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  padding: 14px 18px;\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.activity-list .activity-item:hover {\n  box-shadow: var(--shadow-md);\n  transform: translateX(2px);\n}\n.activity-list .activity-item .act-icon {\n  width: 36px;\n  height: 36px;\n  background: var(--accent-light);\n  border-radius: 10px;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.activity-list .activity-item .act-icon i {\n  color: var(--accent);\n  font-size: 17px;\n}\n.activity-list .activity-item .act-body {\n  flex: 1;\n}\n.activity-list .activity-item .act-body .act-name {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 3px;\n}\n.activity-list .activity-item .act-body .act-meta {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-muted);\n}\n.activity-list .activity-item .act-body .act-meta i {\n  font-size: 11px;\n  color: var(--accent);\n}\n.activity-list .activity-item .act-type {\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.activity-list .activity-item .act-type.seminar {\n  background: #EDE9FE;\n  color: #5B21B6;\n}\n.activity-list .activity-item .act-type.webinar {\n  background: #DCFCE7;\n  color: #166534;\n}\n.activity-list .activity-item .act-type.convention {\n  background: #DBEAFE;\n  color: #1E40AF;\n}\n.activity-list .activity-item .act-type.liveactivity {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.activity-list .activity-item .act-type.service {\n  background: #FCE7F3;\n  color: #9D174D;\n}\n.activity-list .activity-item .act-units {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--accent);\n  white-space: nowrap;\n}\n.specialty-tab-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 20px;\n}\n.specialty-tab-header h3 {\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.specialty-tab-header h3 i {\n  color: var(--accent);\n}\n.btn-edit-save {\n  padding: 9px 20px;\n  border-radius: 10px;\n  font-size: 14px;\n  font-weight: 800;\n  background: var(--primary);\n  color: white;\n  border: none;\n  cursor: pointer;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.btn-edit-save:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.specialty-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 20px;\n  margin-bottom: 20px;\n}\n@media (max-width: 768px) {\n  .specialty-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.specialty-hero {\n  display: flex;\n  align-items: flex-start;\n  gap: 14px;\n  margin-bottom: 16px;\n}\n.specialty-hero .specialty-emoji {\n  font-size: 40px;\n  line-height: 1;\n}\n.specialty-hero .spec-name {\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.specialty-hero .spec-sub {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin-top: 2px;\n}\n.specialty-hero .prc-tag {\n  margin-top: 4px;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--accent);\n  background: var(--accent-light);\n  padding: 2px 8px;\n  border-radius: 6px;\n  display: inline-block;\n}\n.specialty-hero .prc-tag.expiring {\n  color: var(--warning);\n  background: #FFFBEB;\n}\n.verified-chip {\n  margin-left: auto;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--success);\n  background: #F0FDF4;\n  padding: 2px 8px;\n  border-radius: 6px;\n}\n.edit-form {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.edit-form .form-row-2 {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n}\n@media (max-width: 600px) {\n  .edit-form .form-row-2 {\n    grid-template-columns: 1fr;\n  }\n}\n.edit-form .form-grp {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.edit-form .form-grp label {\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--text-medium);\n}\n.edit-form .form-grp .form-input {\n  padding: 8px 12px;\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n  background: var(--card);\n  transition: var(--t);\n}\n.edit-form .form-grp .form-input:focus {\n  outline: none;\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.req-checklist {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  margin: 12px 0;\n}\n.req-checklist .req-item {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  padding: 6px 0;\n}\n.req-checklist .req-item .req-dot {\n  font-size: 16px;\n  color: var(--text-muted);\n}\n.req-checklist .req-item.done {\n  color: var(--success);\n}\n.req-checklist .req-item.done .req-dot {\n  color: var(--success);\n}\n.membership-list {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.membership-list .membership-row {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 0;\n  border-bottom: 1px solid var(--border);\n}\n.membership-list .membership-row:last-child {\n  border-bottom: none;\n}\n.membership-list .membership-row .m-icon {\n  font-size: 22px;\n}\n.membership-list .membership-row .m-body {\n  flex: 1;\n}\n.membership-list .membership-row .m-body .m-name {\n  font-weight: 800;\n  font-size: 14px;\n  color: var(--text-dark);\n}\n.membership-list .membership-row .m-body .m-role {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n}\n.membership-list .empty-row {\n  color: var(--text-muted);\n  font-size: 13px;\n  font-weight: 500;\n  padding: 12px 0;\n  text-align: center;\n}\n.mt-card {\n  margin-top: 20px;\n}\n.cpd-bar-outer {\n  background: var(--border);\n  border-radius: 6px;\n  height: 8px;\n  overflow: hidden;\n  margin: 8px 0;\n}\n.cpd-bar-outer .cpd-bar-inner {\n  height: 100%;\n  background: var(--accent);\n  border-radius: 6px;\n  transition: width 0.5s;\n}\n.text-success {\n  color: var(--success) !important;\n}\n.text-danger {\n  color: var(--danger) !important;\n}\n.full-width {\n  width: 100%;\n}\n.mt-2 {\n  margin-top: 8px;\n}\n.interest-tags {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  padding-top: 8px;\n}\n.interest-tags .interest-tag {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 5px 12px;\n  background: var(--accent-light);\n  color: var(--primary);\n  border-radius: 20px;\n  font-size: 13px;\n  font-weight: 700;\n}\n.interest-tags .interest-tag .remove-interest {\n  background: none;\n  border: none;\n  cursor: pointer;\n  font-size: 16px;\n  line-height: 1;\n  color: var(--text-muted);\n  padding: 0 0 0 2px;\n}\n.interest-tags .interest-tag .remove-interest:hover {\n  color: var(--danger);\n}\n.interest-tags .interest-tag.add-tag {\n  background: none;\n  border: 1.5px dashed var(--accent);\n  color: var(--accent);\n  cursor: pointer;\n}\n.interest-tags .interest-tag.add-tag:hover {\n  background: var(--accent-light);\n}\n.interest-tags .interest-add-row {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.interest-tags .interest-add-row .interest-input {\n  padding: 5px 10px;\n  border: 1px solid var(--accent);\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-dark);\n  outline: none;\n}\n.dist-list {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding-top: 8px;\n}\n.dist-list .dist-row {\n  display: grid;\n  grid-template-columns: 180px 1fr 48px;\n  align-items: center;\n  gap: 12px;\n}\n@media (max-width: 600px) {\n  .dist-list .dist-row {\n    grid-template-columns: 140px 1fr 36px;\n  }\n}\n.dist-list .dist-row .dist-label {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-medium);\n}\n.dist-list .dist-row .dist-label .you-tag {\n  font-size: 10px;\n  font-weight: 800;\n  background: var(--primary);\n  color: white;\n  border-radius: 4px;\n  padding: 1px 5px;\n}\n.dist-list .dist-row .dist-bar-wrap {\n  background: var(--border);\n  border-radius: 4px;\n  height: 8px;\n  overflow: hidden;\n}\n.dist-list .dist-row .dist-bar-wrap .dist-bar {\n  height: 100%;\n  background: #B0C8C0;\n  border-radius: 4px;\n  transition: width 0.5s;\n}\n.dist-list .dist-row .dist-bar-wrap .dist-bar.yours {\n  background: var(--primary);\n}\n.dist-list .dist-row .dist-count {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-medium);\n  text-align: right;\n}\n.toast-inline {\n  margin-top: 16px;\n  padding: 12px 18px;\n  background: var(--primary);\n  color: white;\n  border-radius: 10px;\n  font-size: 14px;\n  font-weight: 700;\n  text-align: center;\n}\n.btn-ghost-sm {\n  padding: 4px 12px;\n  border-radius: 6px;\n  font-size: 12px;\n  font-weight: 700;\n  background: none;\n  border: 1px solid var(--border);\n  cursor: pointer;\n  color: var(--text-medium);\n  transition: var(--t);\n}\n.btn-ghost-sm:hover {\n  background: var(--bg);\n  color: var(--primary);\n}\n.event-qr-section {\n  margin-top: 24px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 16px;\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n}\n.eqs-header {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 14px 20px;\n  border-bottom: 1px solid var(--border);\n  background: var(--bg);\n}\n.eqs-header i {\n  font-size: 18px;\n  color: var(--accent);\n}\n.eqs-header h4 {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n  flex: 1;\n}\n.eqs-header .eqs-count {\n  background: var(--accent-light);\n  color: var(--primary);\n  padding: 2px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 800;\n}\n.eqs-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));\n  gap: 16px;\n  padding: 16px 20px;\n}\n.eqs-card {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 12px;\n  padding: 12px;\n  transition: var(--t);\n}\n.eqs-card:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: rgba(46, 125, 107, 0.3);\n}\n.eqs-qr-wrap {\n  position: relative;\n  width: 100%;\n  aspect-ratio: 1;\n  border-radius: 8px;\n  overflow: hidden;\n  background: white;\n  border: 1px solid var(--border);\n  cursor: pointer;\n}\n.eqs-qr-img {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n}\n.eqs-qr-overlay {\n  position: absolute;\n  inset: 0;\n  background: rgba(20, 54, 45, 0.55);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  opacity: 0;\n  transition: var(--t);\n  color: white;\n  font-size: 22px;\n}\n.eqs-qr-wrap:hover .eqs-qr-overlay {\n  opacity: 1;\n}\n.eqs-info {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.eqs-title {\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--text-dark);\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n  line-height: 1.35;\n}\n.eqs-date {\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-muted);\n}\n.eqs-att {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 10px;\n  font-weight: 800;\n  padding: 2px 8px;\n  border-radius: 20px;\n  width: fit-content;\n}\n.eqs-att.att-pending {\n  background: #FEF9C3;\n  color: #92400E;\n}\n.eqs-att.att-in {\n  background: #EFF6FF;\n  color: #1D4ED8;\n}\n.eqs-att.att-done {\n  background: #F0FDF4;\n  color: #15803D;\n}\n.eqs-actions {\n  display: flex;\n  gap: 6px;\n  margin-top: 4px;\n}\n.eqs-btn {\n  flex: 1;\n  padding: 5px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 7px;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--text-medium);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n}\n.eqs-btn:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.eqs-loading {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 16px 0;\n  color: var(--text-muted);\n  font-size: 13px;\n  font-weight: 500;\n}\n.eqs-loading .eqs-spinner {\n  width: 18px;\n  height: 18px;\n  border: 2px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: eqs-spin 0.7s linear infinite;\n}\n@keyframes eqs-spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.prof-qr-overlay {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.7);\n  backdrop-filter: blur(6px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 3000;\n  padding: 16px;\n  animation: fadeIn 0.15s ease;\n}\n.prof-qr-card {\n  background: var(--card);\n  border-radius: 20px;\n  width: 100%;\n  max-width: 380px;\n  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);\n  overflow: hidden;\n  animation: slideUp 0.2s ease;\n}\n@keyframes slideUp {\n  from {\n    transform: translateY(16px);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n.prof-qr-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 16px 18px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n}\n.prof-qr-header button {\n  width: 30px;\n  height: 30px;\n  background: rgba(255, 255, 255, 0.15);\n  border: none;\n  border-radius: 8px;\n  color: white;\n  font-size: 14px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n}\n.prof-qr-header button:hover {\n  background: rgba(255, 255, 255, 0.25);\n}\n.pqh-left {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.pqh-left h4 {\n  font-size: 13px;\n  font-weight: 800;\n  margin: 0;\n  color: white;\n}\n.pqh-left span {\n  font-size: 11px;\n  opacity: 0.8;\n}\n.pqh-icon {\n  width: 36px;\n  height: 36px;\n  background: rgba(255, 255, 255, 0.15);\n  border-radius: 9px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 17px;\n  flex-shrink: 0;\n}\n.prof-qr-body {\n  padding: 24px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 14px;\n}\n.prof-qr-img {\n  width: 240px;\n  height: 240px;\n  object-fit: contain;\n  border-radius: 12px;\n  border: 2px solid var(--border);\n  background: white;\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);\n}\n.prof-qr-att .pqa-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 5px 12px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 800;\n}\n.prof-qr-att .pqa-chip.att-pending {\n  background: #FEF9C3;\n  color: #92400E;\n}\n.prof-qr-att .pqa-chip.att-in {\n  background: #EFF6FF;\n  color: #1D4ED8;\n}\n.prof-qr-att .pqa-chip.att-done {\n  background: #F0FDF4;\n  color: #15803D;\n}\n.prof-qr-hint {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-muted);\n  text-align: center;\n  margin: 0;\n}\n.prof-qr-footer {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 8px;\n  padding: 12px 18px;\n  border-top: 1px solid var(--border);\n  background: var(--bg);\n}\n.prof-qr-close {\n  padding: 8px 16px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--text-medium);\n  cursor: pointer;\n  transition: var(--t);\n}\n.prof-qr-close:hover {\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.prof-qr-dl {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 16px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n}\n.prof-qr-dl:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n}\n.mp-dues-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  margin-bottom: 24px;\n  box-shadow: var(--shadow-sm);\n}\n.mp-dues-card .mp-dues-header {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 14px 20px;\n  background: var(--accent-light);\n  border-bottom: 1px solid var(--border);\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--primary);\n}\n.mp-dues-card .mp-dues-header i {\n  font-size: 16px;\n}\n.mp-dues-card .mp-dues-header .mp-dues-view-all {\n  margin-left: auto;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--accent);\n  text-decoration: none;\n  transition: var(--t);\n}\n.mp-dues-card .mp-dues-header .mp-dues-view-all:hover {\n  text-decoration: underline;\n}\n.mp-dues-card .mp-dues-body {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  padding: 20px;\n  flex-wrap: wrap;\n}\n.mp-dues-card .mp-dues-status {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.mp-dues-card .mp-dues-status i {\n  font-size: 32px;\n  flex-shrink: 0;\n}\n.mp-dues-card .mp-dues-status.paid i {\n  color: var(--success);\n}\n.mp-dues-card .mp-dues-status.pending i {\n  color: var(--warning);\n}\n.mp-dues-card .mp-dues-status.unpaid i {\n  color: var(--danger);\n}\n.mp-dues-card .mp-dues-status.rejected i {\n  color: var(--danger);\n}\n.mp-dues-card .mp-dues-status .mp-dues-status-info {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.mp-dues-card .mp-dues-status .mp-dues-status-info strong {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.mp-dues-card .mp-dues-status .mp-dues-status-info span {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n}\n.mp-dues-card .mp-dues-status .mp-dues-status-info small {\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-muted);\n}\n.mp-pay-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  background: var(--primary);\n  color: white;\n  text-decoration: none;\n  padding: 10px 22px;\n  border-radius: 30px;\n  font-size: 13px;\n  font-weight: 800;\n  transition: var(--t);\n  white-space: nowrap;\n  flex-shrink: 0;\n  box-shadow: var(--shadow-sm);\n}\n.mp-pay-btn:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.mp-pay-btn i {\n  font-size: 15px;\n}\n.mp-dues-compact {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 18px;\n  border-radius: 10px;\n  background: #FEF9C3;\n  border: 1px solid #FDE047;\n  margin-bottom: 20px;\n  font-size: 13px;\n  font-weight: 500;\n  color: #854D0E;\n  flex-wrap: wrap;\n}\n.mp-dues-compact i {\n  font-size: 16px;\n  color: #CA8A04;\n  flex-shrink: 0;\n}\n.mp-dues-compact span {\n  flex: 1;\n  line-height: 1.5;\n}\n.mp-dues-compact:has(.mp-dues-compact-btn) {\n  background: #FEF2F2;\n  border-color: #FCA5A5;\n  color: #991B1B;\n}\n.mp-dues-compact:has(.mp-dues-compact-btn) i {\n  color: var(--danger);\n}\n.mp-dues-compact .mp-dues-compact-btn {\n  background: var(--primary);\n  color: white;\n  text-decoration: none;\n  padding: 6px 16px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 800;\n  white-space: nowrap;\n  transition: var(--t);\n}\n.mp-dues-compact .mp-dues-compact-btn:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n}\n.mp-dues-compact .mp-dues-pending-note {\n  font-size: 11px;\n  font-weight: 700;\n  color: #A16207;\n  background: #FEF9C3;\n  padding: 4px 10px;\n  border-radius: 20px;\n  border: 1px solid #FDE047;\n  white-space: nowrap;\n}\n.mc-req-loading {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  justify-content: center;\n  padding: 48px 20px;\n  color: var(--text-muted);\n  font-size: 14px;\n  font-weight: 500;\n}\n.mc-req-hero {\n  text-align: center;\n  padding: 36px 24px;\n  max-width: 560px;\n  margin: 0 auto;\n}\n.mc-req-icon {\n  width: 76px;\n  height: 76px;\n  border-radius: 22px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 2.1rem;\n  color: white;\n  margin: 0 auto 22px;\n  box-shadow: 0 8px 28px rgba(20, 54, 45, 0.35);\n}\n.mc-req-title {\n  font-size: 1.45rem;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 10px;\n}\n.mc-req-desc {\n  font-size: 0.9rem;\n  font-weight: 500;\n  color: var(--text-medium);\n  line-height: 1.65;\n  margin: 0 0 30px;\n}\n.mc-req-steps {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  margin-bottom: 34px;\n  flex-wrap: wrap;\n}\n.mc-step {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 7px;\n}\n.mc-step .mc-step-num {\n  width: 38px;\n  height: 38px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: white;\n  font-weight: 800;\n  font-size: 0.85rem;\n  box-shadow: 0 4px 12px rgba(20, 54, 45, 0.3);\n}\n.mc-step p {\n  font-size: 0.75rem;\n  font-weight: 500;\n  color: var(--text-medium);\n  max-width: 90px;\n  text-align: center;\n  margin: 0;\n  line-height: 1.4;\n}\n.mc-step-arr {\n  color: var(--border);\n  font-size: 1.1rem;\n  margin-bottom: 22px;\n}\n.mc-req-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 14px 34px;\n  border-radius: 12px;\n  border: none;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  font-weight: 800;\n  font-size: 0.95rem;\n  cursor: pointer;\n  box-shadow: 0 4px 18px rgba(20, 54, 45, 0.35);\n  transition: var(--t);\n}\n.mc-req-btn:hover:not(:disabled) {\n  transform: translateY(-2px);\n  box-shadow: 0 8px 26px rgba(20, 54, 45, 0.45);\n}\n.mc-req-btn:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.mc-req-btn.small {\n  padding: 10px 24px;\n  font-size: 0.875rem;\n}\n.mc-req-status {\n  display: flex;\n  align-items: flex-start;\n  gap: 16px;\n  padding: 20px 24px;\n  border-radius: 14px;\n  border: 1.5px solid;\n  margin: 0 auto 20px;\n  max-width: 600px;\n}\n.mc-req-status.pending {\n  background: rgba(245, 158, 11, 0.07);\n  border-color: rgba(217, 119, 6, 0.3);\n}\n.mc-req-status.rejected {\n  background: rgba(239, 68, 68, 0.07);\n  border-color: rgba(239, 68, 68, 0.3);\n}\n.mc-req-status .mc-rs-icon {\n  font-size: 1.8rem;\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.mc-req-status.pending .mc-req-status .mc-rs-icon {\n  color: #f59e0b;\n}\n.mc-req-status.rejected .mc-req-status .mc-rs-icon {\n  color: #ef4444;\n}\n.mc-req-status .mc-rs-body {\n  flex: 1;\n}\n.mc-req-status .mc-rs-body h3 {\n  margin: 0 0 6px;\n  font-size: 1rem;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.mc-req-status .mc-rs-body p {\n  margin: 0 0 4px;\n  font-size: 0.875rem;\n  font-weight: 500;\n  color: var(--text-medium);\n  line-height: 1.5;\n}\n.mc-req-status .mc-rs-badge {\n  padding: 5px 12px;\n  border-radius: 20px;\n  background: rgba(245, 158, 11, 0.15);\n  color: #d97706;\n  font-size: 0.75rem;\n  font-weight: 800;\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.mc-approved-banner {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 11px 18px;\n  border-radius: 10px;\n  flex-wrap: wrap;\n  background: rgba(16, 185, 129, 0.1);\n  border: 1px solid rgba(16, 185, 129, 0.25);\n  margin-bottom: 22px;\n}\n.mc-approved-banner i {\n  color: #10b981;\n  font-size: 1.15rem;\n}\n.mc-approved-banner > span:first-of-type {\n  font-weight: 800;\n  color: var(--primary);\n  font-size: 0.9rem;\n}\n.mc-valid-range {\n  font-size: 0.8rem;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin-left: auto;\n}\n.did-wrap {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 20px;\n  padding: 8px 0 24px;\n}\n.did-flipper-scene {\n  width: 460px;\n  height: 290px;\n  perspective: 1200px;\n}\n@media (max-width: 500px) {\n  .did-flipper-scene {\n    width: 100%;\n    height: auto;\n  }\n}\n.did-flipper {\n  width: 100%;\n  height: 100%;\n  position: relative;\n  transform-style: preserve-3d;\n  transition: transform 0.55s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.did-flipper.flipped {\n  transform: rotateY(180deg);\n}\n.did-face {\n  position: absolute;\n  inset: 0;\n  backface-visibility: hidden;\n  border-radius: 14px;\n  overflow: hidden;\n  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.18), 0 2px 8px rgba(0, 0, 0, 0.1);\n  display: flex;\n  flex-direction: column;\n}\n@media (max-width: 500px) {\n  .did-face {\n    position: relative;\n  }\n}\n.did-back {\n  transform: rotateY(180deg);\n}\n.did-banner {\n  background: var(--primary);\n  height: 48px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0 14px;\n  flex-shrink: 0;\n  border-bottom: 3px solid var(--accent);\n}\n.did-banner-left {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n}\n.did-seal {\n  width: 28px;\n  height: 28px;\n  background: rgba(255, 255, 255, 0.15);\n  border: 1.5px solid rgba(255, 255, 255, 0.3);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 12px;\n  color: white;\n}\n.did-org-text {\n  display: flex;\n  flex-direction: column;\n}\n.did-org-text .did-org-name {\n  font-size: 10px;\n  font-weight: 800;\n  color: white;\n  letter-spacing: 0.2px;\n  line-height: 1.2;\n}\n.did-org-text .did-org-sub {\n  font-size: 8px;\n  color: rgba(255, 255, 255, 0.6);\n  letter-spacing: 0.3px;\n}\n.did-id-label {\n  font-size: 8.5px;\n  font-weight: 800;\n  color: rgba(255, 255, 255, 0.7);\n  letter-spacing: 1px;\n  text-transform: uppercase;\n  border: 1px solid rgba(255, 255, 255, 0.25);\n  padding: 3px 9px;\n  border-radius: 4px;\n}\n.did-front {\n  background: white;\n}\n.did-body {\n  flex: 1;\n  display: grid;\n  grid-template-columns: 86px 1fr 82px;\n  gap: 12px;\n  padding: 12px 14px;\n  background: white;\n}\n.did-photo-col {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n}\n.did-photo-frame {\n  width: 72px;\n  height: 90px;\n  border: 2px solid #dde4e0;\n  border-radius: 6px;\n  overflow: hidden;\n  background: var(--bg);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.did-photo-frame img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.did-photo-init {\n  font-size: 1.6rem;\n  font-weight: 800;\n  color: var(--accent);\n}\n.did-tier-badge {\n  font-size: 8px;\n  font-weight: 800;\n  color: var(--primary);\n  background: var(--accent-light);\n  border: 1px solid #c8e6de;\n  padding: 2px 7px;\n  border-radius: 20px;\n  display: flex;\n  align-items: center;\n  gap: 3px;\n}\n.did-tier-badge i {\n  font-size: 7px;\n  color: var(--accent);\n}\n.did-info-col {\n  display: flex;\n  flex-direction: column;\n  padding-top: 2px;\n}\n.did-name {\n  font-size: 13.5px;\n  font-weight: 800;\n  color: var(--text-dark);\n  line-height: 1.2;\n  margin-bottom: 2px;\n}\n.did-specialty {\n  font-size: 10px;\n  font-weight: 600;\n  color: var(--accent);\n  font-style: italic;\n  margin-bottom: 10px;\n}\n.did-fields {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 7px 10px;\n}\n.did-field {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n}\n.did-field .did-fkey {\n  font-size: 7.5px;\n  font-weight: 800;\n  color: #94a3b8;\n  letter-spacing: 0.5px;\n  text-transform: uppercase;\n}\n.did-field .did-fval {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.did-qr-col {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n  padding-top: 2px;\n}\n.did-qr-box {\n  width: 70px;\n  height: 70px;\n  border: 1.5px solid #dde4e0;\n  border-radius: 6px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: #f9fbfa;\n  overflow: hidden;\n}\n.did-qr-img {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n}\n.did-qr-gen {\n  background: none;\n  border: none;\n  cursor: pointer;\n  font-size: 1.4rem;\n  color: #b0c8be;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.did-qr-gen:disabled {\n  opacity: 0.5;\n}\n.did-qr-label {\n  font-size: 8px;\n  font-weight: 600;\n  color: #94a3b8;\n  text-align: center;\n  letter-spacing: 0.2px;\n}\n.did-footer {\n  height: 34px;\n  background: #f0faf5;\n  border-top: 1.5px solid #c8e6de;\n  display: flex;\n  align-items: center;\n  padding: 0 14px;\n  gap: 7px;\n  flex-shrink: 0;\n}\n.did-status-dot {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: #cbd5e1;\n  flex-shrink: 0;\n}\n.did-status-dot.active {\n  background: #22c55e;\n  box-shadow: 0 0 6px rgba(34, 197, 94, 0.5);\n}\n.did-status-text {\n  font-size: 10px;\n  font-weight: 800;\n  color: var(--primary);\n}\n.did-footer-sep {\n  color: #b0c8be;\n  font-size: 10px;\n}\n.did-footer-email {\n  font-size: 9px;\n  font-weight: 500;\n  color: #7b9085;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.did-back {\n  background: var(--primary);\n  color: rgba(255, 255, 255, 0.88);\n}\n.back-banner {\n  border-bottom-color: rgba(255, 255, 255, 0.15);\n}\n.did-back-body {\n  flex: 1;\n  display: grid;\n  grid-template-columns: 1fr 140px;\n  gap: 14px;\n  padding: 12px 14px;\n}\n.did-back-left {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.did-sig-area {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  margin-top: 4px;\n}\n.did-sig-area .did-sig-line {\n  height: 1px;\n  background: rgba(255, 255, 255, 0.35);\n  width: 120px;\n}\n.did-sig-area .did-sig-label {\n  font-size: 7.5px;\n  font-weight: 700;\n  color: rgba(255, 255, 255, 0.5);\n  letter-spacing: 0.4px;\n  text-transform: uppercase;\n}\n.did-terms p {\n  font-size: 7.5px;\n  line-height: 1.55;\n  color: rgba(255, 255, 255, 0.55);\n  margin: 0 0 5px;\n}\n.did-terms p:last-child {\n  margin: 0;\n}\n.did-terms p strong {\n  color: rgba(255, 255, 255, 0.8);\n}\n.did-back-contact {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  margin-top: auto;\n}\n.did-back-contact span {\n  font-size: 8.5px;\n  font-weight: 500;\n  color: rgba(255, 255, 255, 0.65);\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.did-back-contact span i {\n  font-size: 9px;\n  color: var(--accent);\n}\n.did-back-right {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.did-back-cpd {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.did-back-cpd .did-bc-label {\n  font-size: 7.5px;\n  font-weight: 800;\n  color: rgba(255, 255, 255, 0.5);\n  letter-spacing: 0.5px;\n}\n.did-back-cpd .did-bc-bar-wrap {\n  height: 5px;\n  background: rgba(255, 255, 255, 0.12);\n  border-radius: 3px;\n  overflow: hidden;\n}\n.did-back-cpd .did-bc-bar-wrap .did-bc-bar {\n  height: 100%;\n  background: var(--accent);\n  border-radius: 3px;\n  transition: width 0.4s ease;\n}\n.did-back-cpd .did-bc-val {\n  font-size: 8.5px;\n  font-weight: 800;\n  color: rgba(255, 255, 255, 0.75);\n}\n.did-back-stats {\n  display: flex;\n  gap: 8px;\n}\n.did-back-stats .did-bs-item {\n  flex: 1;\n  background: rgba(255, 255, 255, 0.07);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 6px;\n  padding: 5px 4px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 1px;\n}\n.did-back-stats .did-bs-item .did-bs-num {\n  font-size: 13px;\n  font-weight: 800;\n  color: white;\n  line-height: 1;\n}\n.did-back-stats .did-bs-item .did-bs-lbl {\n  font-size: 7px;\n  font-weight: 700;\n  color: rgba(255, 255, 255, 0.5);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.did-barcode {\n  margin-top: auto;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 3px;\n  background: rgba(255, 255, 255, 0.06);\n  border-radius: 6px;\n  padding: 6px 4px;\n}\n.did-barcode .did-barcode-bars {\n  display: flex;\n  gap: 2px;\n  align-items: stretch;\n  height: 26px;\n}\n.did-barcode .did-bar {\n  width: 3px;\n  background: rgba(255, 255, 255, 0.7);\n  border-radius: 1px;\n}\n.did-barcode .did-bar:nth-child(2n) {\n  width: 2px;\n  height: 20px;\n  align-self: center;\n}\n.did-barcode .did-bar:nth-child(3n) {\n  width: 4px;\n  background: rgba(255, 255, 255, 0.5);\n}\n.did-barcode .did-bar:nth-child(5n) {\n  width: 2px;\n}\n.did-barcode .did-bar:nth-child(7n+1) {\n  height: 22px;\n  align-self: center;\n}\n.did-barcode .did-barcode-num {\n  font-family: "Courier New", monospace;\n  font-size: 7px;\n  color: rgba(255, 255, 255, 0.45);\n  letter-spacing: 1.5px;\n}\n.did-actions {\n  display: flex;\n  gap: 10px;\n  flex-wrap: wrap;\n  justify-content: center;\n}\n.did-act-flip,\n.did-act-print,\n.did-act-qr {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 9px 20px;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n}\n.did-act-flip {\n  border: 1.5px solid var(--primary);\n  background: transparent;\n  color: var(--primary);\n}\n.did-act-flip:hover {\n  background: var(--primary);\n  color: white;\n}\n.did-act-print {\n  border: none;\n  background: var(--primary);\n  color: white;\n  box-shadow: var(--shadow-sm);\n}\n.did-act-print:hover {\n  background: var(--accent);\n  transform: translateY(-1px);\n}\n.did-act-qr {\n  border: 1.5px solid var(--accent);\n  background: transparent;\n  color: var(--accent);\n}\n.did-act-qr:hover {\n  background: var(--accent);\n  color: white;\n}\n.did-act-qr:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.mc-dot-active {\n  color: #22c55e !important;\n}\n.mc-text-active {\n  color: var(--success);\n}\n@media (min-width: 1600px) {\n  .member-profile-page {\n    padding: 32px 48px;\n  }\n}\n/*# sourceMappingURL=member-profile.component.css.map */\n'] }]
  }], () => [{ type: ProfileService }, { type: CpdService }, { type: ApiService }, { type: ToastService }, { type: DuesService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MemberProfileComponent, { className: "MemberProfileComponent", filePath: "app/pages/member-profile/member-profile.component.ts", lineNumber: 166 });
})();
export {
  MemberProfileComponent
};
//# sourceMappingURL=chunk-UELZCH57.js.map
