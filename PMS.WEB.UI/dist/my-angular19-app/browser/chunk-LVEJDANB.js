import {
  ApiService
} from "./chunk-OZO52FZW.js";
import {
  DuesService
} from "./chunk-X7ZB3IBM.js";
import {
  ProfileService
} from "./chunk-5EU7PDWZ.js";
import {
  TokenService
} from "./chunk-RLOKVC3F.js";
import {
  RouterModule
} from "./chunk-P42OOR57.js";
import {
  ToastService
} from "./chunk-2GDKL3VX.js";
import "./chunk-ISJUEPJY.js";
import "./chunk-OZNHZY64.js";
import {
  CommonModule,
  Component,
  DatePipe,
  NgClass,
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
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-NHDL425O.js";
import "./chunk-YP43Q66R.js";

// src/app/pages/membership-card/membership-card.component.ts
function MembershipCardComponent_button_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 10);
    \u0275\u0275listener("click", function MembershipCardComponent_button_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.printCard());
    });
    \u0275\u0275element(1, "i", 11);
    \u0275\u0275text(2, " Print Card ");
    \u0275\u0275elementEnd();
  }
}
function MembershipCardComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275element(1, "div", 13);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Loading your profile\u2026");
    \u0275\u0275elementEnd()();
  }
}
function MembershipCardComponent_ng_container_12_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275element(1, "div", 13);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Checking card status\u2026");
    \u0275\u0275elementEnd()();
  }
}
function MembershipCardComponent_ng_container_12_ng_container_2_div_27_img_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 35);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("src", ctx_r1.profilePictureUrl, \u0275\u0275sanitizeUrl)("alt", ctx_r1.fullName);
  }
}
function MembershipCardComponent_ng_container_12_ng_container_2_div_27_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.initials);
  }
}
function MembershipCardComponent_ng_container_12_ng_container_2_div_27_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("PRC No. ", ctx_r1.prcLicense, "");
  }
}
function MembershipCardComponent_ng_container_12_ng_container_2_div_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28)(1, "div", 29);
    \u0275\u0275template(2, MembershipCardComponent_ng_container_12_ng_container_2_div_27_img_2_Template, 1, 2, "img", 30)(3, MembershipCardComponent_ng_container_12_ng_container_2_div_27_span_3_Template, 2, 1, "span", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 31)(5, "div", 32);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 33);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, MembershipCardComponent_ng_container_12_ng_container_2_div_27_div_9_Template, 2, 1, "div", 34);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.profilePictureUrl);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.profilePictureUrl);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", ctx_r1.fullName, ", M.D.");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.specialty);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.prcLicense !== "N/A");
  }
}
function MembershipCardComponent_ng_container_12_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 16)(2, "div", 17)(3, "div", 18);
    \u0275\u0275element(4, "i", 4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "h2", 19);
    \u0275\u0275text(6, "Request Your Membership Card");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 20);
    \u0275\u0275text(8, " Apply for your official PMS Digital Membership Card. Once approved by the admin, your card will be issued instantly. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 21)(10, "div", 22)(11, "div", 23);
    \u0275\u0275text(12, "1");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span");
    \u0275\u0275text(14, "Submit request");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(15, "i", 24);
    \u0275\u0275elementStart(16, "div", 22)(17, "div", 23);
    \u0275\u0275text(18, "2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span");
    \u0275\u0275text(20, "Admin reviews");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(21, "i", 24);
    \u0275\u0275elementStart(22, "div", 22)(23, "div", 23);
    \u0275\u0275text(24, "3");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span");
    \u0275\u0275text(26, "Card issued");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(27, MembershipCardComponent_ng_container_12_ng_container_2_div_27_Template, 10, 5, "div", 25);
    \u0275\u0275elementStart(28, "button", 26);
    \u0275\u0275listener("click", function MembershipCardComponent_ng_container_12_ng_container_2_Template_button_click_28_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.requestDigitalId());
    });
    \u0275\u0275element(29, "i", 27);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(27);
    \u0275\u0275property("ngIf", ctx_r1.profile);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.isRequestingId);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.isRequestingId ? "bi-arrow-clockwise" : "bi-send-fill");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.isRequestingId ? "Submitting\u2026" : "Request Membership Card", " ");
  }
}
function MembershipCardComponent_ng_container_12_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 37)(2, "div", 38);
    \u0275\u0275element(3, "i", 39);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 40)(5, "h3");
    \u0275\u0275text(6, "Request Under Review");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8, " Submitted on ");
    \u0275\u0275elementStart(9, "strong");
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275text(12, ". The admin will verify your profile and issue your card shortly. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 41);
    \u0275\u0275element(14, "i", 42);
    \u0275\u0275elementStart(15, "div")(16, "strong");
    \u0275\u0275text(17, "Action Required \u2014 Visit the PMS Office");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span");
    \u0275\u0275text(19, " Please visit the Pampanga Medical Society office in person to settle your membership dues. Your card will be activated once payment has been received and verified by the admin. ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 43)(21, "div", 44);
    \u0275\u0275element(22, "i", 45);
    \u0275\u0275elementStart(23, "span");
    \u0275\u0275text(24, "Request submitted");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 46);
    \u0275\u0275element(26, "i", 39);
    \u0275\u0275elementStart(27, "span");
    \u0275\u0275text(28, "Admin review");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div", 47);
    \u0275\u0275element(30, "i", 48);
    \u0275\u0275elementStart(31, "span");
    \u0275\u0275text(32, "Card issued");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(33, "span", 49);
    \u0275\u0275element(34, "i", 50);
    \u0275\u0275text(35, " Pending ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(11, 1, ctx_r1.digitalIdRequest.requested_at, "MMMM d, yyyy"));
  }
}
function MembershipCardComponent_ng_container_12_ng_container_4_p_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, " Reason: ");
    \u0275\u0275elementStart(2, "em");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.digitalIdRequest.reject_reason);
  }
}
function MembershipCardComponent_ng_container_12_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 51)(2, "div", 38);
    \u0275\u0275element(3, "i", 52);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 40)(5, "h3");
    \u0275\u0275text(6, "Request Rejected");
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, MembershipCardComponent_ng_container_12_ng_container_4_p_7_Template, 4, 1, "p", 9);
    \u0275\u0275elementStart(8, "p");
    \u0275\u0275text(9, "Please resolve the issue and re-submit your application.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "span", 53);
    \u0275\u0275element(11, "i", 54);
    \u0275\u0275text(12, " Rejected ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 55)(14, "button", 56);
    \u0275\u0275listener("click", function MembershipCardComponent_ng_container_12_ng_container_4_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.requestDigitalId());
    });
    \u0275\u0275element(15, "i", 57);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngIf", ctx_r1.digitalIdRequest.reject_reason);
    \u0275\u0275advance(7);
    \u0275\u0275property("disabled", ctx_r1.isRequestingId);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.isRequestingId ? "Submitting\u2026" : "Re-submit Request", " ");
  }
}
function MembershipCardComponent_ng_container_12_ng_container_5_img_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 104);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("src", ctx_r1.profilePictureUrl, \u0275\u0275sanitizeUrl)("alt", ctx_r1.fullName);
  }
}
function MembershipCardComponent_ng_container_12_ng_container_5_span_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 105);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.initials);
  }
}
function MembershipCardComponent_ng_container_12_ng_container_5_img_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 106);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("src", ctx_r1.memberQrUrl, \u0275\u0275sanitizeUrl);
  }
}
function MembershipCardComponent_ng_container_12_ng_container_5_div_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 107);
    \u0275\u0275element(1, "i", 57);
    \u0275\u0275elementEnd();
  }
}
function MembershipCardComponent_ng_container_12_ng_container_5_div_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 108);
    \u0275\u0275element(1, "i", 109);
    \u0275\u0275elementEnd();
  }
}
function MembershipCardComponent_ng_container_12_ng_container_5_button_55_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 110);
    \u0275\u0275listener("click", function MembershipCardComponent_ng_container_12_ng_container_5_button_55_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.loadMemberQr());
    });
    \u0275\u0275element(1, "i", 57);
    \u0275\u0275elementEnd();
  }
}
function MembershipCardComponent_ng_container_12_ng_container_5_button_117_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 111);
    \u0275\u0275listener("click", function MembershipCardComponent_ng_container_12_ng_container_5_button_117_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.downloadQr());
    });
    \u0275\u0275element(1, "i", 112);
    \u0275\u0275text(2, " Download QR ");
    \u0275\u0275elementEnd();
  }
}
function MembershipCardComponent_ng_container_12_ng_container_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 58);
    \u0275\u0275element(2, "i", 59);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Membership Card Active");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 60);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "date");
    \u0275\u0275pipe(8, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 61)(10, "div", 62)(11, "div", 63)(12, "div", 64)(13, "div", 65)(14, "span", 66);
    \u0275\u0275text(15, "PMS");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 67);
    \u0275\u0275text(17, "MEMBERSHIP CARD");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 68)(19, "div", 69);
    \u0275\u0275template(20, MembershipCardComponent_ng_container_12_ng_container_5_img_20_Template, 1, 2, "img", 70)(21, MembershipCardComponent_ng_container_12_ng_container_5_span_21_Template, 2, 1, "span", 71);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 72)(23, "h2", 73);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "p", 74);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "div", 75)(28, "div", 76)(29, "span", 77);
    \u0275\u0275text(30, "PRC No.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "span", 78);
    \u0275\u0275text(32);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 76)(34, "span", 77);
    \u0275\u0275text(35, "Member ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "span", 78);
    \u0275\u0275text(37);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "div", 76)(39, "span", 77);
    \u0275\u0275text(40, "Valid Until");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "span", 78);
    \u0275\u0275text(42);
    \u0275\u0275pipe(43, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "div", 76)(45, "span", 77);
    \u0275\u0275text(46, "Since");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "span", 78);
    \u0275\u0275text(48);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(49, "div", 79);
    \u0275\u0275template(50, MembershipCardComponent_ng_container_12_ng_container_5_img_50_Template, 1, 1, "img", 80)(51, MembershipCardComponent_ng_container_12_ng_container_5_div_51_Template, 2, 0, "div", 81)(52, MembershipCardComponent_ng_container_12_ng_container_5_div_52_Template, 2, 0, "div", 82);
    \u0275\u0275elementStart(53, "span", 83);
    \u0275\u0275text(54, "Scan to verify");
    \u0275\u0275elementEnd();
    \u0275\u0275template(55, MembershipCardComponent_ng_container_12_ng_container_5_button_55_Template, 2, 0, "button", 84);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(56, "div", 85);
    \u0275\u0275element(57, "i", 59);
    \u0275\u0275text(58, " Regular Member ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "button", 86);
    \u0275\u0275listener("click", function MembershipCardComponent_ng_container_12_ng_container_5_Template_button_click_59_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.showMcBack = !ctx_r1.showMcBack);
    });
    \u0275\u0275element(60, "i", 87);
    \u0275\u0275text(61, " View Back ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(62, "div", 88)(63, "div", 65)(64, "span", 66);
    \u0275\u0275text(65, "PMS");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "span", 67);
    \u0275\u0275text(67);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(68, "div", 89)(69, "div", 90)(70, "span", 91);
    \u0275\u0275text(71, "Member ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(72, "span", 92);
    \u0275\u0275text(73);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(74, "div", 90)(75, "span", 91);
    \u0275\u0275text(76, "Specialty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(77, "span", 92);
    \u0275\u0275text(78);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(79, "div", 90)(80, "span", 91);
    \u0275\u0275text(81, "Valid From");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(82, "span", 92);
    \u0275\u0275text(83);
    \u0275\u0275pipe(84, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(85, "div", 90)(86, "span", 91);
    \u0275\u0275text(87, "Valid Until");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(88, "span", 92);
    \u0275\u0275text(89);
    \u0275\u0275pipe(90, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(91, "div", 93)(92, "div", 94);
    \u0275\u0275element(93, "div", 95);
    \u0275\u0275elementStart(94, "span");
    \u0275\u0275text(95, "PMS President");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(96, "div", 94);
    \u0275\u0275element(97, "div", 95);
    \u0275\u0275elementStart(98, "span");
    \u0275\u0275text(99, "Secretary General");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(100, "div", 96)(101, "span");
    \u0275\u0275element(102, "i", 97);
    \u0275\u0275text(103, " pms@pampanga.med.ph");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(104, "span");
    \u0275\u0275element(105, "i", 98);
    \u0275\u0275text(106, " pampanga.med.ph");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(107, "button", 86);
    \u0275\u0275listener("click", function MembershipCardComponent_ng_container_12_ng_container_5_Template_button_click_107_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.showMcBack = !ctx_r1.showMcBack);
    });
    \u0275\u0275element(108, "i", 87);
    \u0275\u0275text(109, " View Front ");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(110, "div", 99)(111, "button", 100);
    \u0275\u0275listener("click", function MembershipCardComponent_ng_container_12_ng_container_5_Template_button_click_111_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.showMcBack = !ctx_r1.showMcBack);
    });
    \u0275\u0275element(112, "i", 101);
    \u0275\u0275text(113);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(114, "button", 102);
    \u0275\u0275listener("click", function MembershipCardComponent_ng_container_12_ng_container_5_Template_button_click_114_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.printMemberCard());
    });
    \u0275\u0275element(115, "i", 11);
    \u0275\u0275text(116, " Print / Save ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(117, MembershipCardComponent_ng_container_12_ng_container_5_button_117_Template, 3, 0, "button", 103);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(7, 27, ctx_r1.digitalIdRequest.valid_from, "MMM yyyy"), " \u2013 ", \u0275\u0275pipeBind2(8, 30, ctx_r1.digitalIdRequest.valid_until, "MMM yyyy"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275classProp("flipped", ctx_r1.showMcBack);
    \u0275\u0275advance(10);
    \u0275\u0275property("ngIf", ctx_r1.profilePictureUrl);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.profilePictureUrl);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", ctx_r1.fullName, ", M.D.");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.specialty);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.prcLicense);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.digitalIdRequest.id_number);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(43, 33, ctx_r1.digitalIdRequest.valid_until, "MMM d, yyyy"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.memberSince);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.memberQrUrl && !ctx_r1.isLoadingQr);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isLoadingQr);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.memberQrUrl && !ctx_r1.isLoadingQr);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", !ctx_r1.isLoadingQr);
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate1("MEMBER SINCE ", ctx_r1.memberSince, "");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.digitalIdRequest.id_number);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.specialty);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(84, 36, ctx_r1.digitalIdRequest.valid_from, "MMM d, yyyy"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(90, 39, ctx_r1.digitalIdRequest.valid_until, "MMM d, yyyy"));
    \u0275\u0275advance(23);
    \u0275\u0275classProp("bi-arrow-repeat", !ctx_r1.showMcBack)("bi-arrow-left", ctx_r1.showMcBack);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.showMcBack ? "View Front" : "View Back", " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r1.memberQrUrl);
  }
}
function MembershipCardComponent_ng_container_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, MembershipCardComponent_ng_container_12_div_1_Template, 4, 0, "div", 14)(2, MembershipCardComponent_ng_container_12_ng_container_2_Template, 31, 4, "ng-container", 9)(3, MembershipCardComponent_ng_container_12_ng_container_3_Template, 36, 4, "ng-container", 9)(4, MembershipCardComponent_ng_container_12_ng_container_4_Template, 17, 3, "ng-container", 9)(5, MembershipCardComponent_ng_container_12_ng_container_5_Template, 118, 42, "ng-container", 9);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isLoadingDigitalId);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isLoadingDigitalId && !ctx_r1.digitalIdRequest);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isLoadingDigitalId && (ctx_r1.digitalIdRequest == null ? null : ctx_r1.digitalIdRequest.status) === "pending");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isLoadingDigitalId && (ctx_r1.digitalIdRequest == null ? null : ctx_r1.digitalIdRequest.status) === "rejected");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isLoadingDigitalId && (ctx_r1.digitalIdRequest == null ? null : ctx_r1.digitalIdRequest.status) === "approved");
  }
}
var MembershipCardComponent = class _MembershipCardComponent {
  api;
  profileService;
  tokenService;
  toast;
  duesSvc;
  isLoading = true;
  profile = null;
  profilePictureUrl = null;
  digitalIdRequest = null;
  isLoadingDigitalId = false;
  isRequestingId = false;
  showMcBack = false;
  duesStatus = null;
  memberQrUrl = "";
  isLoadingQr = false;
  constructor(api, profileService, tokenService, toast, duesSvc) {
    this.api = api;
    this.profileService = profileService;
    this.tokenService = tokenService;
    this.toast = toast;
    this.duesSvc = duesSvc;
  }
  get fullName() {
    if (!this.profile)
      return "\u2014";
    return [this.profile.first_name, this.profile.middle_name, this.profile.last_name].filter(Boolean).join(" ");
  }
  get initials() {
    if (!this.profile)
      return "??";
    return ((this.profile.first_name?.[0] ?? "") + (this.profile.last_name?.[0] ?? "")).toUpperCase() || "??";
  }
  get specialty() {
    return this.profile?.specialty || "General Practice";
  }
  get prcLicense() {
    return this.profile?.license_number || "N/A";
  }
  get memberId() {
    return this.profile?.license_number ? `PRC-${this.profile.license_number}` : `PMS-${this.profile?.user_id ?? "\u2014"}`;
  }
  get memberSince() {
    if (!this.profile?.created_at)
      return "\u2014";
    return new Date(this.profile.created_at).getFullYear().toString();
  }
  get isActive() {
    return this.profile?.status === "active";
  }
  get cpdProgressPercent() {
    return 0;
  }
  ngOnInit() {
    this.hideGlobalFooter();
    this.profileService.avatar$.subscribe((url) => this.profilePictureUrl = url);
    this.loadDuesStatus();
    if (this.profileService.snapshot) {
      this.profile = this.profileService.snapshot;
      this.profilePictureUrl = this.profileService.avatarSnapshot;
      this.isLoading = false;
      this.loadDigitalId();
    } else {
      this.profileService.load().subscribe({
        next: (res) => {
          this.profile = res.data ?? null;
          this.isLoading = false;
          this.loadDigitalId();
        },
        error: () => {
          this.isLoading = false;
          this.loadDigitalId();
        }
      });
    }
  }
  ngOnDestroy() {
    this.showGlobalFooter();
  }
  hideGlobalFooter() {
    const footer = document.querySelector("footer, .site-footer, .app-footer");
    if (footer) {
      footer.classList.add("hidden-footer");
    }
  }
  showGlobalFooter() {
    const footer = document.querySelector("footer, .site-footer, .app-footer");
    if (footer) {
      footer.classList.remove("hidden-footer");
    }
  }
  loadDigitalId() {
    this.isLoadingDigitalId = true;
    this.api.get("digital-id/my").subscribe({
      next: (res) => {
        this.digitalIdRequest = res.data || null;
        this.isLoadingDigitalId = false;
        if (this.digitalIdRequest?.status === "approved") {
          this.loadMemberQr();
        }
      },
      error: () => {
        this.isLoadingDigitalId = false;
      }
    });
  }
  requestDigitalId() {
    if (this.isRequestingId)
      return;
    this.isRequestingId = true;
    this.api.post("digital-id/request", {}).subscribe({
      next: () => {
        this.toast.show("Membership card request submitted!", "success");
        this.isRequestingId = false;
        this.loadDigitalId();
      },
      error: (err) => {
        const msg = err.error?.message || "Request failed. Please try again.";
        this.toast.show(msg, "danger");
        this.isRequestingId = false;
      }
    });
  }
  loadMemberQr() {
    this.isLoadingQr = true;
    this.api.get("members/profile/membership-qr").subscribe({
      next: (res) => {
        this.memberQrUrl = res.data?.qrCode || this.buildFallbackQr();
        this.isLoadingQr = false;
      },
      error: () => {
        this.memberQrUrl = this.buildFallbackQr();
        this.isLoadingQr = false;
      }
    });
  }
  buildFallbackQr() {
    const data = `PMS:${this.profile?.user_id}:${this.prcLicense}`;
    return `https://api.qrserver.com/v1/create-qr-code/?size=180x180&ecc=H&data=${encodeURIComponent(data)}`;
  }
  loadDuesStatus() {
    this.duesSvc.getMyDues().subscribe({
      next: (res) => {
        this.duesStatus = res.data.status;
      },
      error: () => {
      }
    });
  }
  printCard() {
    window.print();
  }
  downloadQr() {
    if (!this.memberQrUrl)
      return;
    const a = document.createElement("a");
    a.href = this.memberQrUrl;
    a.download = `PMS-Membership-QR-${this.fullName.replace(/\s+/g, "_")}.png`;
    a.click();
  }
  printMemberCard() {
    const el = document.getElementById("printable-card");
    if (!el)
      return;
    const w = window.open("", "_blank");
    if (w) {
      w.document.write(`<html><head><style>
        body { margin: 0; display: flex; justify-content: center; align-items: center;
               min-height: 100vh; background: #f4f4f4; font-family: sans-serif; }
      </style></head><body>${el.outerHTML}</body></html>`);
      w.document.close();
      w.print();
    }
  }
  static \u0275fac = function MembershipCardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MembershipCardComponent)(\u0275\u0275directiveInject(ApiService), \u0275\u0275directiveInject(ProfileService), \u0275\u0275directiveInject(TokenService), \u0275\u0275directiveInject(ToastService), \u0275\u0275directiveInject(DuesService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MembershipCardComponent, selectors: [["app-membership-card"]], decls: 13, vars: 3, consts: [[1, "mc-page"], [1, "page-header"], [1, "ph-left"], [1, "ph-icon"], [1, "bi", "bi-credit-card-2-front-fill"], [1, "ph-title"], [1, "ph-sub"], ["class", "btn-print", 3, "click", 4, "ngIf"], ["class", "mc-loading", 4, "ngIf"], [4, "ngIf"], [1, "btn-print", 3, "click"], [1, "bi", "bi-printer-fill"], [1, "mc-loading"], [1, "mc-spinner"], ["class", "did-loading", 4, "ngIf"], [1, "did-loading"], [1, "did-request-hero"], [1, "drh-icon-wrap"], [1, "drh-icon"], [1, "drh-title"], [1, "drh-desc"], [1, "drh-steps"], [1, "drh-step"], [1, "drh-step-num"], [1, "bi", "bi-arrow-right", "drh-step-arr"], ["class", "drh-profile-preview", 4, "ngIf"], [1, "drh-btn", 3, "click", "disabled"], [1, "bi", 3, "ngClass"], [1, "drh-profile-preview"], [1, "drh-avatar"], [3, "src", "alt", 4, "ngIf"], [1, "drh-profile-info"], [1, "drh-name"], [1, "drh-spec"], ["class", "drh-prc", 4, "ngIf"], [3, "src", "alt"], [1, "drh-prc"], [1, "did-status-card", "pending"], [1, "dsc-icon"], [1, "bi", "bi-hourglass-split"], [1, "dsc-body"], [1, "dsc-office-note"], [1, "bi", "bi-building-fill"], [1, "dsc-timeline"], [1, "dsc-tl-step", "done"], [1, "bi", "bi-check-circle-fill"], [1, "dsc-tl-step", "active"], [1, "dsc-tl-step"], [1, "bi", "bi-credit-card-2-front"], [1, "dsc-badge", "pending-badge"], [1, "bi", "bi-clock"], [1, "did-status-card", "rejected"], [1, "bi", "bi-x-circle-fill"], [1, "dsc-badge", "rejected-badge"], [1, "bi", "bi-x-lg"], [1, "did-resubmit"], [1, "drh-btn", "small", 3, "click", "disabled"], [1, "bi", "bi-arrow-clockwise"], [1, "did-approved-banner"], [1, "bi", "bi-patch-check-fill"], [1, "dab-range"], ["id", "printable-card", 1, "mc-card-wrap"], [1, "mc-id-wrap"], [1, "mc-card-inner"], [1, "mc-card-face", "mc-card-front"], [1, "mc-card-band"], [1, "mc-wordmark"], [1, "mc-card-label"], [1, "mc-card-body"], [1, "mc-avatar-wrap"], ["class", "mc-avatar-img", 3, "src", "alt", 4, "ngIf"], ["class", "mc-avatar-init", 4, "ngIf"], [1, "mc-card-info"], [1, "mc-card-name"], [1, "mc-card-spec"], [1, "mc-fields-grid"], [1, "mc-field"], [1, "mc-fkey"], [1, "mc-fval"], [1, "mc-qr-block"], ["width", "88", "height", "88", "alt", "Member QR", "class", "mc-qr-img", 3, "src", 4, "ngIf"], ["class", "mc-qr-spin", 4, "ngIf"], ["class", "mc-qr-empty", 4, "ngIf"], [1, "mc-qr-hint"], ["class", "mc-qr-regen", "title", "Refresh QR", 3, "click", 4, "ngIf"], [1, "mc-tier-strip"], [1, "mc-flip-btn", 3, "click"], [1, "bi", "bi-arrow-repeat"], [1, "mc-card-face", "mc-card-back"], [1, "mc-back-grid"], [1, "mc-back-item"], [1, "mc-bk"], [1, "mc-bv"], [1, "mc-sig-row"], [1, "mc-sig-block"], [1, "mc-sig-line"], [1, "mc-back-contact"], [1, "bi", "bi-envelope-fill"], [1, "bi", "bi-globe"], [1, "did-actions"], [1, "did-act-flip", 3, "click"], [1, "bi"], [1, "did-act-print", 3, "click"], ["class", "did-act-qr", 3, "click", 4, "ngIf"], [1, "mc-avatar-img", 3, "src", "alt"], [1, "mc-avatar-init"], ["width", "88", "height", "88", "alt", "Member QR", 1, "mc-qr-img", 3, "src"], [1, "mc-qr-spin"], [1, "mc-qr-empty"], [1, "bi", "bi-qr-code"], ["title", "Refresh QR", 1, "mc-qr-regen", 3, "click"], [1, "did-act-qr", 3, "click"], [1, "bi", "bi-download"]], template: function MembershipCardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div")(6, "h1", 5);
      \u0275\u0275text(7, "Membership Card");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p", 6);
      \u0275\u0275text(9, "Your official Pampanga Medical Society digital membership ID");
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(10, MembershipCardComponent_button_10_Template, 3, 0, "button", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275template(11, MembershipCardComponent_div_11_Template, 4, 0, "div", 8)(12, MembershipCardComponent_ng_container_12_Template, 6, 5, "ng-container", 9);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(10);
      \u0275\u0275property("ngIf", (ctx.digitalIdRequest == null ? null : ctx.digitalIdRequest.status) === "approved");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
    }
  }, dependencies: [CommonModule, NgClass, NgIf, DatePipe, RouterModule], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.10);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.14);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.mc-page[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (max-width: 768px) {\n  .mc-page[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  margin-bottom: 32px;\n  flex-wrap: wrap;\n}\n.page-header[_ngcontent-%COMP%]   .ph-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.page-header[_ngcontent-%COMP%]   .ph-icon[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 24px;\n  color: white;\n  flex-shrink: 0;\n  box-shadow: 0 4px 12px rgba(20, 54, 45, 0.25);\n}\n.page-header[_ngcontent-%COMP%]   .ph-title[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n}\n.page-header[_ngcontent-%COMP%]   .ph-sub[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 3px 0 0;\n}\n.btn-print[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 20px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.btn-print[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.mc-spinner[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border: 3px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.mc-loading[_ngcontent-%COMP%], \n.did-loading[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 14px;\n  padding: 60px 20px;\n  color: var(--text-muted);\n  font-size: 14px;\n  font-weight: 500;\n}\n.did-request-hero[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-xl);\n  padding: 56px 40px;\n  text-align: center;\n  box-shadow: var(--shadow-md);\n  max-width: 620px;\n  margin: 0 auto;\n}\n.did-request-hero[_ngcontent-%COMP%]   .drh-icon-wrap[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n.did-request-hero[_ngcontent-%COMP%]   .drh-icon[_ngcontent-%COMP%] {\n  width: 80px;\n  height: 80px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 24px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 36px;\n  color: white;\n  margin: 0 auto;\n  box-shadow: 0 8px 24px rgba(20, 54, 45, 0.3);\n}\n.did-request-hero[_ngcontent-%COMP%]   .drh-title[_ngcontent-%COMP%] {\n  font-size: 26px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 10px;\n}\n.did-request-hero[_ngcontent-%COMP%]   .drh-desc[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-medium);\n  line-height: 1.6;\n  margin: 0 0 28px;\n  max-width: 440px;\n  margin-left: auto;\n  margin-right: auto;\n}\n.did-request-hero[_ngcontent-%COMP%]   .drh-steps[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n  margin-bottom: 28px;\n  flex-wrap: wrap;\n}\n.did-request-hero[_ngcontent-%COMP%]   .drh-step[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--text-medium);\n}\n.did-request-hero[_ngcontent-%COMP%]   .drh-step[_ngcontent-%COMP%]   .drh-step-num[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 14px;\n  font-weight: 800;\n}\n.did-request-hero[_ngcontent-%COMP%]   .drh-step-arr[_ngcontent-%COMP%] {\n  font-size: 18px;\n  color: var(--text-muted);\n  margin-top: -20px;\n}\n.did-request-hero[_ngcontent-%COMP%]   .drh-profile-preview[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  background: var(--accent-light);\n  border: 1px solid #C4E0D8;\n  border-radius: var(--r-lg);\n  padding: 16px 20px;\n  margin: 0 auto 28px;\n  max-width: 380px;\n  text-align: left;\n}\n.did-request-hero[_ngcontent-%COMP%]   .drh-avatar[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: 50%;\n  background: var(--primary);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 18px;\n  font-weight: 800;\n  color: white;\n  flex-shrink: 0;\n  overflow: hidden;\n}\n.did-request-hero[_ngcontent-%COMP%]   .drh-avatar[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.did-request-hero[_ngcontent-%COMP%]   .drh-profile-info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.did-request-hero[_ngcontent-%COMP%]   .drh-profile-info[_ngcontent-%COMP%]   .drh-name[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.did-request-hero[_ngcontent-%COMP%]   .drh-profile-info[_ngcontent-%COMP%]   .drh-spec[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-medium);\n  margin-top: 2px;\n}\n.did-request-hero[_ngcontent-%COMP%]   .drh-profile-info[_ngcontent-%COMP%]   .drh-prc[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--accent);\n  margin-top: 4px;\n}\n.did-request-hero[_ngcontent-%COMP%]   .drh-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 9px;\n  padding: 14px 32px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  border: none;\n  border-radius: 12px;\n  font-size: 15px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n  box-shadow: 0 4px 16px rgba(20, 54, 45, 0.3);\n}\n.did-request-hero[_ngcontent-%COMP%]   .drh-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 20px rgba(20, 54, 45, 0.4);\n}\n.did-request-hero[_ngcontent-%COMP%]   .drh-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.65;\n  cursor: not-allowed;\n}\n.did-request-hero[_ngcontent-%COMP%]   .drh-btn.small[_ngcontent-%COMP%] {\n  padding: 10px 24px;\n  font-size: 13px;\n}\n.did-status-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 20px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-xl);\n  padding: 28px 32px;\n  box-shadow: var(--shadow-md);\n  max-width: 640px;\n  margin: 0 auto;\n  position: relative;\n}\n.did-status-card.pending[_ngcontent-%COMP%] {\n  border-left: 4px solid var(--warning);\n  background:\n    linear-gradient(\n      to right,\n      #FFFBEB,\n      var(--card));\n}\n.did-status-card.pending[_ngcontent-%COMP%]   .dsc-icon[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: var(--warning);\n}\n.did-status-card.rejected[_ngcontent-%COMP%] {\n  border-left: 4px solid var(--danger);\n  background:\n    linear-gradient(\n      to right,\n      #FEF2F2,\n      var(--card));\n}\n.did-status-card.rejected[_ngcontent-%COMP%]   .dsc-icon[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.did-status-card[_ngcontent-%COMP%]   .dsc-icon[_ngcontent-%COMP%] {\n  width: 56px;\n  height: 56px;\n  border-radius: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 24px;\n  flex-shrink: 0;\n}\n.did-status-card[_ngcontent-%COMP%]   .dsc-body[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.did-status-card[_ngcontent-%COMP%]   .dsc-body[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 8px;\n}\n.did-status-card[_ngcontent-%COMP%]   .dsc-body[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0 0 6px;\n  line-height: 1.5;\n}\n.did-status-card[_ngcontent-%COMP%]   .dsc-office-note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  margin-top: 14px;\n  padding: 12px 14px;\n  background: #EFF6FF;\n  border: 1px solid #BFDBFE;\n  border-radius: 10px;\n  font-size: 12.5px;\n  color: #1E40AF;\n}\n.did-status-card[_ngcontent-%COMP%]   .dsc-office-note[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 16px;\n  flex-shrink: 0;\n  margin-top: 1px;\n  color: #2563EB;\n}\n.did-status-card[_ngcontent-%COMP%]   .dsc-office-note[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n}\n.did-status-card[_ngcontent-%COMP%]   .dsc-office-note[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  font-weight: 800;\n}\n.did-status-card[_ngcontent-%COMP%]   .dsc-office-note[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  line-height: 1.5;\n  font-weight: 500;\n  color: #1D4ED8;\n}\n.did-status-card[_ngcontent-%COMP%]   .dsc-timeline[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin-top: 16px;\n  flex-wrap: wrap;\n}\n.did-status-card[_ngcontent-%COMP%]   .dsc-timeline[_ngcontent-%COMP%]   .dsc-tl-step[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--text-muted);\n}\n.did-status-card[_ngcontent-%COMP%]   .dsc-timeline[_ngcontent-%COMP%]   .dsc-tl-step[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n.did-status-card[_ngcontent-%COMP%]   .dsc-timeline[_ngcontent-%COMP%]   .dsc-tl-step.done[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.did-status-card[_ngcontent-%COMP%]   .dsc-timeline[_ngcontent-%COMP%]   .dsc-tl-step.active[_ngcontent-%COMP%] {\n  color: var(--warning);\n  font-weight: 800;\n}\n.did-status-card[_ngcontent-%COMP%]   .dsc-badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 24px;\n  right: 24px;\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 5px 12px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 800;\n}\n.did-status-card[_ngcontent-%COMP%]   .dsc-badge.pending-badge[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: var(--warning);\n}\n.did-status-card[_ngcontent-%COMP%]   .dsc-badge.rejected-badge[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.did-resubmit[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-top: 20px;\n}\n.did-approved-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  background:\n    linear-gradient(\n      90deg,\n      #D1FAE5,\n      #A7F3D0);\n  border: 1px solid #6EE7B7;\n  border-radius: var(--r-lg);\n  padding: 14px 20px;\n  font-size: 14px;\n  font-weight: 800;\n  color: #065F46;\n  margin-bottom: 24px;\n}\n.did-approved-banner[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 20px;\n  color: #059669;\n}\n.did-approved-banner[_ngcontent-%COMP%]   .dab-range[_ngcontent-%COMP%] {\n  margin-left: auto;\n  font-size: 12px;\n  font-weight: 700;\n  color: #047857;\n}\n.mc-card-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  margin-bottom: 24px;\n}\n.mc-id-wrap[_ngcontent-%COMP%] {\n  perspective: 1200px;\n  width: 520px;\n  max-width: 100%;\n}\n.mc-id-wrap.flipped[_ngcontent-%COMP%]   .mc-card-inner[_ngcontent-%COMP%] {\n  transform: rotateY(180deg);\n}\n.mc-card-inner[_ngcontent-%COMP%] {\n  position: relative;\n  transition: transform 0.65s cubic-bezier(0.4, 0, 0.2, 1);\n  transform-style: preserve-3d;\n}\n.mc-card-face[_ngcontent-%COMP%] {\n  backface-visibility: hidden;\n  border-radius: 16px;\n  overflow: hidden;\n  box-shadow: var(--shadow-lg);\n  background: var(--card);\n}\n.mc-card-back[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 100%;\n  transform: rotateY(180deg);\n}\n.mc-card-front[_ngcontent-%COMP%] {\n  background: var(--card);\n}\n.mc-card-band[_ngcontent-%COMP%] {\n  background: var(--primary);\n  padding: 14px 20px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.mc-card-band[_ngcontent-%COMP%]   .mc-wordmark[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 900;\n  color: white;\n  letter-spacing: 3px;\n}\n.mc-card-band[_ngcontent-%COMP%]   .mc-card-label[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 800;\n  color: rgba(255, 255, 255, 0.75);\n  letter-spacing: 1.5px;\n  text-transform: uppercase;\n}\n.mc-card-body[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 18px;\n  padding: 20px;\n  background: white;\n}\n.mc-avatar-wrap[_ngcontent-%COMP%] {\n  width: 78px;\n  height: 78px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      var(--accent),\n      var(--primary));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  overflow: hidden;\n  border: 2px solid var(--border);\n}\n.mc-avatar-wrap[_ngcontent-%COMP%]   .mc-avatar-img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  border-radius: 50%;\n}\n.mc-avatar-wrap[_ngcontent-%COMP%]   .mc-avatar-init[_ngcontent-%COMP%] {\n  font-size: 26px;\n  font-weight: 800;\n  color: white;\n}\n.mc-card-info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.mc-card-info[_ngcontent-%COMP%]   .mc-card-name[_ngcontent-%COMP%] {\n  font-size: 17px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 2px;\n  line-height: 1.2;\n}\n.mc-card-info[_ngcontent-%COMP%]   .mc-card-spec[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-medium);\n  margin: 0 0 12px;\n}\n.mc-fields-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 8px;\n}\n.mc-fields-grid[_ngcontent-%COMP%]   .mc-field[_ngcontent-%COMP%]   .mc-fkey[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 9px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  color: var(--text-muted);\n  margin-bottom: 1px;\n}\n.mc-fields-grid[_ngcontent-%COMP%]   .mc-field[_ngcontent-%COMP%]   .mc-fval[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.mc-qr-block[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n  flex-shrink: 0;\n}\n.mc-qr-block[_ngcontent-%COMP%]   .mc-qr-img[_ngcontent-%COMP%] {\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  padding: 2px;\n  background: white;\n}\n.mc-qr-block[_ngcontent-%COMP%]   .mc-qr-empty[_ngcontent-%COMP%] {\n  width: 88px;\n  height: 88px;\n  border: 1px dashed var(--border);\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 28px;\n  color: var(--border);\n}\n.mc-qr-block[_ngcontent-%COMP%]   .mc-qr-spin[_ngcontent-%COMP%] {\n  width: 88px;\n  height: 88px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 28px;\n  color: var(--accent);\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n.mc-qr-block[_ngcontent-%COMP%]   .mc-qr-hint[_ngcontent-%COMP%] {\n  font-size: 9px;\n  font-weight: 600;\n  color: var(--text-muted);\n  text-align: center;\n}\n.mc-qr-block[_ngcontent-%COMP%]   .mc-qr-regen[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 6px;\n  padding: 4px 8px;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--text-muted);\n  cursor: pointer;\n  transition: var(--t);\n}\n.mc-qr-block[_ngcontent-%COMP%]   .mc-qr-regen[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  color: var(--accent);\n  border-color: var(--accent);\n}\n.mc-tier-strip[_ngcontent-%COMP%] {\n  padding: 8px 20px;\n  background: var(--accent-light);\n  color: var(--accent);\n  font-size: 12px;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.mc-tier-strip[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 13px;\n}\n.mc-flip-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 10px;\n  background: var(--bg);\n  border: none;\n  border-top: 1px solid var(--border);\n  cursor: pointer;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-medium);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  transition: var(--t);\n}\n.mc-flip-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n.mc-flip-btn[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  color: var(--accent);\n}\n.mc-back-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 14px 20px;\n  padding: 20px 20px 0;\n}\n.mc-back-grid[_ngcontent-%COMP%]   .mc-back-item[_ngcontent-%COMP%]   .mc-bk[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 9px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  color: var(--text-muted);\n  margin-bottom: 2px;\n}\n.mc-back-grid[_ngcontent-%COMP%]   .mc-back-item[_ngcontent-%COMP%]   .mc-bv[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.mc-sig-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 32px;\n  padding: 16px 20px 0;\n}\n.mc-sig-row[_ngcontent-%COMP%]   .mc-sig-block[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.mc-sig-row[_ngcontent-%COMP%]   .mc-sig-block[_ngcontent-%COMP%]   .mc-sig-line[_ngcontent-%COMP%] {\n  border-bottom: 1.5px solid var(--border);\n  margin-bottom: 4px;\n}\n.mc-sig-row[_ngcontent-%COMP%]   .mc-sig-block[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 9px;\n  font-weight: 800;\n  color: var(--text-muted);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.mc-back-contact[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  padding: 12px 20px 0;\n  flex-wrap: wrap;\n}\n.mc-back-contact[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 600;\n  color: var(--text-muted);\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.mc-back-contact[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 11px;\n}\n.did-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  flex-wrap: wrap;\n  margin-bottom: 28px;\n}\n.did-act-flip[_ngcontent-%COMP%], \n.did-act-print[_ngcontent-%COMP%], \n.did-act-qr[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  padding: 10px 20px;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n  border: 1.5px solid;\n}\n.did-act-flip[_ngcontent-%COMP%] {\n  background: var(--card);\n  border-color: var(--border);\n  color: var(--text-medium);\n}\n.did-act-flip[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.did-act-print[_ngcontent-%COMP%] {\n  background: var(--primary);\n  border-color: var(--primary);\n  color: white;\n}\n.did-act-print[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n}\n.did-act-qr[_ngcontent-%COMP%] {\n  background: #059669;\n  border-color: #059669;\n  color: white;\n}\n.did-act-qr[_ngcontent-%COMP%]:hover {\n  background: #047857;\n  transform: translateY(-1px);\n}\n.quick-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n  margin-bottom: 24px;\n}\n.qa-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 20px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-medium);\n  text-decoration: none;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  flex: 1;\n  min-width: 140px;\n  justify-content: center;\n}\n.qa-card[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 18px;\n  color: var(--accent);\n}\n.qa-card[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n}\n.qa-card[_ngcontent-%COMP%]:hover   i[_ngcontent-%COMP%] {\n  color: var(--primary);\n}\n.dues-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 20px;\n  border-radius: var(--r-lg);\n  margin-bottom: 20px;\n  font-size: 13px;\n  font-weight: 700;\n  flex-wrap: wrap;\n}\n.dues-banner[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 16px;\n  flex-shrink: 0;\n}\n.dues-banner[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.dues-banner.unpaid[_ngcontent-%COMP%] {\n  background: #FEF2F2;\n  border: 1px solid #FCA5A5;\n  color: #991B1B;\n}\n.dues-banner.unpaid[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.dues-banner.pending[_ngcontent-%COMP%] {\n  background: #FEFCE8;\n  border: 1px solid #FDE047;\n  color: #854D0E;\n}\n.dues-banner.pending[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #CA8A04;\n}\n.dues-banner.rejected[_ngcontent-%COMP%] {\n  background: #FEF2F2;\n  border: 1px solid #FCA5A5;\n  color: #991B1B;\n}\n.dues-banner.rejected[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.dues-banner[_ngcontent-%COMP%]   .dues-banner-btn[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: #fff;\n  text-decoration: none;\n  padding: 6px 16px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 800;\n  white-space: nowrap;\n  transition: var(--t);\n}\n.dues-banner[_ngcontent-%COMP%]   .dues-banner-btn[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n}\n@media (max-width: 768px) {\n  .page-header[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n    text-align: center;\n  }\n  .page-header[_ngcontent-%COMP%]   .ph-left[_ngcontent-%COMP%] {\n    justify-content: center;\n  }\n  .did-request-hero[_ngcontent-%COMP%] {\n    padding: 32px 20px;\n  }\n  .did-request-hero[_ngcontent-%COMP%]   .drh-title[_ngcontent-%COMP%] {\n    font-size: 22px;\n  }\n  .mc-card-body[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: center;\n    text-align: center;\n  }\n  .mc-fields-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .mc-qr-block[_ngcontent-%COMP%] {\n    margin-top: 12px;\n  }\n  .did-actions[_ngcontent-%COMP%] {\n    justify-content: center;\n  }\n  .quick-actions[_ngcontent-%COMP%]   .qa-card[_ngcontent-%COMP%] {\n    min-width: calc(50% - 12px);\n  }\n}\n@media (max-width: 480px) {\n  .quick-actions[_ngcontent-%COMP%]   .qa-card[_ngcontent-%COMP%] {\n    min-width: 100%;\n  }\n  .did-status-card[_ngcontent-%COMP%] {\n    flex-direction: column;\n    text-align: center;\n  }\n  .did-status-card[_ngcontent-%COMP%]   .dsc-icon[_ngcontent-%COMP%] {\n    margin: 0 auto;\n  }\n  .did-status-card[_ngcontent-%COMP%]   .dsc-badge[_ngcontent-%COMP%] {\n    position: static;\n    align-self: center;\n    margin-top: 12px;\n  }\n  .did-approved-banner[_ngcontent-%COMP%] {\n    flex-direction: column;\n    text-align: center;\n  }\n  .did-approved-banner[_ngcontent-%COMP%]   .dab-range[_ngcontent-%COMP%] {\n    margin-left: 0;\n  }\n}\n/*# sourceMappingURL=membership-card.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MembershipCardComponent, [{
    type: Component,
    args: [{ selector: "app-membership-card", standalone: true, imports: [CommonModule, RouterModule], template: `<div class="mc-page">

  <div class="page-header">
    <div class="ph-left">
      <div class="ph-icon"><i class="bi bi-credit-card-2-front-fill"></i></div>
      <div>
        <h1 class="ph-title">Membership Card</h1>
        <p class="ph-sub">Your official Pampanga Medical Society digital membership ID</p>
      </div>
    </div>
    <button class="btn-print" (click)="printCard()" *ngIf="digitalIdRequest?.status === 'approved'">
      <i class="bi bi-printer-fill"></i> Print Card
    </button>
  </div>

  <!-- Dues banners hidden from UI; backend logic is preserved -->
  <!-- dues-banner unpaid, pending, rejected intentionally not shown -->

  <div class="mc-loading" *ngIf="isLoading">
    <div class="mc-spinner"></div>
    <p>Loading your profile\u2026</p>
  </div>

  <ng-container *ngIf="!isLoading">

    <div class="did-loading" *ngIf="isLoadingDigitalId">
      <div class="mc-spinner"></div>
      <span>Checking card status\u2026</span>
    </div>

    <ng-container *ngIf="!isLoadingDigitalId && !digitalIdRequest">
      <div class="did-request-hero">
        <div class="drh-icon-wrap">
          <div class="drh-icon"><i class="bi bi-credit-card-2-front-fill"></i></div>
        </div>
        <h2 class="drh-title">Request Your Membership Card</h2>
        <p class="drh-desc">
          Apply for your official PMS Digital Membership Card.
          Once approved by the admin, your card will be issued instantly.
        </p>

        <div class="drh-steps">
          <div class="drh-step">
            <div class="drh-step-num">1</div>
            <span>Submit request</span>
          </div>
          <i class="bi bi-arrow-right drh-step-arr"></i>
          <div class="drh-step">
            <div class="drh-step-num">2</div>
            <span>Admin reviews</span>
          </div>
          <i class="bi bi-arrow-right drh-step-arr"></i>
          <div class="drh-step">
            <div class="drh-step-num">3</div>
            <span>Card issued</span>
          </div>
        </div>

        <div class="drh-profile-preview" *ngIf="profile">
          <div class="drh-avatar">
            <img *ngIf="profilePictureUrl" [src]="profilePictureUrl" [alt]="fullName" />
            <span *ngIf="!profilePictureUrl">{{ initials }}</span>
          </div>
          <div class="drh-profile-info">
            <div class="drh-name">{{ fullName }}, M.D.</div>
            <div class="drh-spec">{{ specialty }}</div>
            <div class="drh-prc" *ngIf="prcLicense !== 'N/A'">PRC No. {{ prcLicense }}</div>
          </div>
        </div>

        <button class="drh-btn" (click)="requestDigitalId()" [disabled]="isRequestingId">
          <i class="bi" [ngClass]="isRequestingId ? 'bi-arrow-clockwise' : 'bi-send-fill'"></i>
          {{ isRequestingId ? 'Submitting\u2026' : 'Request Membership Card' }}
        </button>
      </div>
    </ng-container>

    <ng-container *ngIf="!isLoadingDigitalId && digitalIdRequest?.status === 'pending'">
      <div class="did-status-card pending">
        <div class="dsc-icon"><i class="bi bi-hourglass-split"></i></div>
        <div class="dsc-body">
          <h3>Request Under Review</h3>
          <p>
            Submitted on <strong>{{ digitalIdRequest.requested_at | date:'MMMM d, yyyy' }}</strong>.
            The admin will verify your profile and issue your card shortly.
          </p>
          <div class="dsc-office-note">
            <i class="bi bi-building-fill"></i>
            <div>
              <strong>Action Required \u2014 Visit the PMS Office</strong>
              <span>
                Please visit the Pampanga Medical Society office in person to settle your membership dues.
                Your card will be activated once payment has been received and verified by the admin.
              </span>
            </div>
          </div>
          <div class="dsc-timeline">
            <div class="dsc-tl-step done">
              <i class="bi bi-check-circle-fill"></i>
              <span>Request submitted</span>
            </div>
            <div class="dsc-tl-step active">
              <i class="bi bi-hourglass-split"></i>
              <span>Admin review</span>
            </div>
            <div class="dsc-tl-step">
              <i class="bi bi-credit-card-2-front"></i>
              <span>Card issued</span>
            </div>
          </div>
        </div>
        <span class="dsc-badge pending-badge">
          <i class="bi bi-clock"></i> Pending
        </span>
      </div>
    </ng-container>

    <ng-container *ngIf="!isLoadingDigitalId && digitalIdRequest?.status === 'rejected'">
      <div class="did-status-card rejected">
        <div class="dsc-icon"><i class="bi bi-x-circle-fill"></i></div>
        <div class="dsc-body">
          <h3>Request Rejected</h3>
          <p *ngIf="digitalIdRequest.reject_reason">
            Reason: <em>{{ digitalIdRequest.reject_reason }}</em>
          </p>
          <p>Please resolve the issue and re-submit your application.</p>
        </div>
        <span class="dsc-badge rejected-badge">
          <i class="bi bi-x-lg"></i> Rejected
        </span>
      </div>
      <div class="did-resubmit">
        <button class="drh-btn small" (click)="requestDigitalId()" [disabled]="isRequestingId">
          <i class="bi bi-arrow-clockwise"></i>
          {{ isRequestingId ? 'Submitting\u2026' : 'Re-submit Request' }}
        </button>
      </div>
    </ng-container>

    <ng-container *ngIf="!isLoadingDigitalId && digitalIdRequest?.status === 'approved'">

      <div class="did-approved-banner">
        <i class="bi bi-patch-check-fill"></i>
        <span>Membership Card Active</span>
        <span class="dab-range">
          {{ digitalIdRequest.valid_from | date:'MMM yyyy' }} \u2013
          {{ digitalIdRequest.valid_until | date:'MMM yyyy' }}
        </span>
      </div>

      <div class="mc-card-wrap" id="printable-card">
        <div class="mc-id-wrap" [class.flipped]="showMcBack">
          <div class="mc-card-inner">

            <div class="mc-card-face mc-card-front">
              <div class="mc-card-band">
                <span class="mc-wordmark">PMS</span>
                <span class="mc-card-label">MEMBERSHIP CARD</span>
              </div>

              <div class="mc-card-body">
                <div class="mc-avatar-wrap">
                  <img *ngIf="profilePictureUrl" [src]="profilePictureUrl" [alt]="fullName" class="mc-avatar-img" />
                  <span *ngIf="!profilePictureUrl" class="mc-avatar-init">{{ initials }}</span>
                </div>

                <div class="mc-card-info">
                  <h2 class="mc-card-name">{{ fullName }}, M.D.</h2>
                  <p class="mc-card-spec">{{ specialty }}</p>
                  <div class="mc-fields-grid">
                    <div class="mc-field">
                      <span class="mc-fkey">PRC No.</span>
                      <span class="mc-fval">{{ prcLicense }}</span>
                    </div>
                    <div class="mc-field">
                      <span class="mc-fkey">Member ID</span>
                      <span class="mc-fval">{{ digitalIdRequest.id_number }}</span>
                    </div>
                    <div class="mc-field">
                      <span class="mc-fkey">Valid Until</span>
                      <span class="mc-fval">{{ digitalIdRequest.valid_until | date:'MMM d, yyyy' }}</span>
                    </div>
                    <div class="mc-field">
                      <span class="mc-fkey">Since</span>
                      <span class="mc-fval">{{ memberSince }}</span>
                    </div>
                  </div>
                </div>

                <div class="mc-qr-block">
                  <img *ngIf="memberQrUrl && !isLoadingQr" [src]="memberQrUrl" width="88" height="88" alt="Member QR" class="mc-qr-img" />
                  <div *ngIf="isLoadingQr" class="mc-qr-spin"><i class="bi bi-arrow-clockwise"></i></div>
                  <div *ngIf="!memberQrUrl && !isLoadingQr" class="mc-qr-empty">
                    <i class="bi bi-qr-code"></i>
                  </div>
                  <span class="mc-qr-hint">Scan to verify</span>
                  <button class="mc-qr-regen" (click)="loadMemberQr()" title="Refresh QR" *ngIf="!isLoadingQr">
                    <i class="bi bi-arrow-clockwise"></i>
                  </button>
                </div>
              </div>

              <div class="mc-tier-strip">
                <i class="bi bi-patch-check-fill"></i> Regular Member
              </div>

              <button class="mc-flip-btn" (click)="showMcBack = !showMcBack">
                <i class="bi bi-arrow-repeat"></i> View Back
              </button>
            </div>

            <div class="mc-card-face mc-card-back">
              <div class="mc-card-band">
                <span class="mc-wordmark">PMS</span>
                <span class="mc-card-label">MEMBER SINCE {{ memberSince }}</span>
              </div>

              <div class="mc-back-grid">
                <div class="mc-back-item">
                  <span class="mc-bk">Member ID</span>
                  <span class="mc-bv">{{ digitalIdRequest.id_number }}</span>
                </div>
                <div class="mc-back-item">
                  <span class="mc-bk">Specialty</span>
                  <span class="mc-bv">{{ specialty }}</span>
                </div>
                <div class="mc-back-item">
                  <span class="mc-bk">Valid From</span>
                  <span class="mc-bv">{{ digitalIdRequest.valid_from | date:'MMM d, yyyy' }}</span>
                </div>
                <div class="mc-back-item">
                  <span class="mc-bk">Valid Until</span>
                  <span class="mc-bv">{{ digitalIdRequest.valid_until | date:'MMM d, yyyy' }}</span>
                </div>
              </div>

              <div class="mc-sig-row">
                <div class="mc-sig-block">
                  <div class="mc-sig-line"></div>
                  <span>PMS President</span>
                </div>
                <div class="mc-sig-block">
                  <div class="mc-sig-line"></div>
                  <span>Secretary General</span>
                </div>
              </div>

              <div class="mc-back-contact">
                <span><i class="bi bi-envelope-fill"></i> pms&#64;pampanga.med.ph</span>
                <span><i class="bi bi-globe"></i> pampanga.med.ph</span>
              </div>

              <button class="mc-flip-btn" (click)="showMcBack = !showMcBack">
                <i class="bi bi-arrow-repeat"></i> View Front
              </button>
            </div>

          </div>
        </div>
      </div>

      <div class="did-actions">
        <button class="did-act-flip" (click)="showMcBack = !showMcBack">
          <i class="bi" [class.bi-arrow-repeat]="!showMcBack" [class.bi-arrow-left]="showMcBack"></i>
          {{ showMcBack ? 'View Front' : 'View Back' }}
        </button>
        <button class="did-act-print" (click)="printMemberCard()">
          <i class="bi bi-printer-fill"></i> Print / Save
        </button>
        <button class="did-act-qr" *ngIf="memberQrUrl" (click)="downloadQr()">
          <i class="bi bi-download"></i> Download QR
        </button>
      </div>

    </ng-container>

  </ng-container>

</div>`, styles: ['/* src/app/pages/membership-card/membership-card.component.scss */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.10);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.14);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.mc-page {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (max-width: 768px) {\n  .mc-page {\n    padding: 16px;\n  }\n}\n.page-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  margin-bottom: 32px;\n  flex-wrap: wrap;\n}\n.page-header .ph-left {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.page-header .ph-icon {\n  width: 52px;\n  height: 52px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 24px;\n  color: white;\n  flex-shrink: 0;\n  box-shadow: 0 4px 12px rgba(20, 54, 45, 0.25);\n}\n.page-header .ph-title {\n  font-size: 24px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n}\n.page-header .ph-sub {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 3px 0 0;\n}\n.btn-print {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 20px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.btn-print:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.mc-spinner {\n  width: 36px;\n  height: 36px;\n  border: 3px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.mc-loading,\n.did-loading {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 14px;\n  padding: 60px 20px;\n  color: var(--text-muted);\n  font-size: 14px;\n  font-weight: 500;\n}\n.did-request-hero {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-xl);\n  padding: 56px 40px;\n  text-align: center;\n  box-shadow: var(--shadow-md);\n  max-width: 620px;\n  margin: 0 auto;\n}\n.did-request-hero .drh-icon-wrap {\n  margin-bottom: 20px;\n}\n.did-request-hero .drh-icon {\n  width: 80px;\n  height: 80px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 24px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 36px;\n  color: white;\n  margin: 0 auto;\n  box-shadow: 0 8px 24px rgba(20, 54, 45, 0.3);\n}\n.did-request-hero .drh-title {\n  font-size: 26px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 10px;\n}\n.did-request-hero .drh-desc {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-medium);\n  line-height: 1.6;\n  margin: 0 0 28px;\n  max-width: 440px;\n  margin-left: auto;\n  margin-right: auto;\n}\n.did-request-hero .drh-steps {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n  margin-bottom: 28px;\n  flex-wrap: wrap;\n}\n.did-request-hero .drh-step {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--text-medium);\n}\n.did-request-hero .drh-step .drh-step-num {\n  width: 36px;\n  height: 36px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 14px;\n  font-weight: 800;\n}\n.did-request-hero .drh-step-arr {\n  font-size: 18px;\n  color: var(--text-muted);\n  margin-top: -20px;\n}\n.did-request-hero .drh-profile-preview {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  background: var(--accent-light);\n  border: 1px solid #C4E0D8;\n  border-radius: var(--r-lg);\n  padding: 16px 20px;\n  margin: 0 auto 28px;\n  max-width: 380px;\n  text-align: left;\n}\n.did-request-hero .drh-avatar {\n  width: 52px;\n  height: 52px;\n  border-radius: 50%;\n  background: var(--primary);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 18px;\n  font-weight: 800;\n  color: white;\n  flex-shrink: 0;\n  overflow: hidden;\n}\n.did-request-hero .drh-avatar img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.did-request-hero .drh-profile-info {\n  flex: 1;\n  min-width: 0;\n}\n.did-request-hero .drh-profile-info .drh-name {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.did-request-hero .drh-profile-info .drh-spec {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-medium);\n  margin-top: 2px;\n}\n.did-request-hero .drh-profile-info .drh-prc {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--accent);\n  margin-top: 4px;\n}\n.did-request-hero .drh-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 9px;\n  padding: 14px 32px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  border: none;\n  border-radius: 12px;\n  font-size: 15px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n  box-shadow: 0 4px 16px rgba(20, 54, 45, 0.3);\n}\n.did-request-hero .drh-btn:hover:not(:disabled) {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 20px rgba(20, 54, 45, 0.4);\n}\n.did-request-hero .drh-btn:disabled {\n  opacity: 0.65;\n  cursor: not-allowed;\n}\n.did-request-hero .drh-btn.small {\n  padding: 10px 24px;\n  font-size: 13px;\n}\n.did-status-card {\n  display: flex;\n  align-items: flex-start;\n  gap: 20px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-xl);\n  padding: 28px 32px;\n  box-shadow: var(--shadow-md);\n  max-width: 640px;\n  margin: 0 auto;\n  position: relative;\n}\n.did-status-card.pending {\n  border-left: 4px solid var(--warning);\n  background:\n    linear-gradient(\n      to right,\n      #FFFBEB,\n      var(--card));\n}\n.did-status-card.pending .dsc-icon {\n  background: #FEF3C7;\n  color: var(--warning);\n}\n.did-status-card.rejected {\n  border-left: 4px solid var(--danger);\n  background:\n    linear-gradient(\n      to right,\n      #FEF2F2,\n      var(--card));\n}\n.did-status-card.rejected .dsc-icon {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.did-status-card .dsc-icon {\n  width: 56px;\n  height: 56px;\n  border-radius: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 24px;\n  flex-shrink: 0;\n}\n.did-status-card .dsc-body {\n  flex: 1;\n}\n.did-status-card .dsc-body h3 {\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 8px;\n}\n.did-status-card .dsc-body p {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0 0 6px;\n  line-height: 1.5;\n}\n.did-status-card .dsc-office-note {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  margin-top: 14px;\n  padding: 12px 14px;\n  background: #EFF6FF;\n  border: 1px solid #BFDBFE;\n  border-radius: 10px;\n  font-size: 12.5px;\n  color: #1E40AF;\n}\n.did-status-card .dsc-office-note i {\n  font-size: 16px;\n  flex-shrink: 0;\n  margin-top: 1px;\n  color: #2563EB;\n}\n.did-status-card .dsc-office-note div {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n}\n.did-status-card .dsc-office-note strong {\n  font-size: 12.5px;\n  font-weight: 800;\n}\n.did-status-card .dsc-office-note span {\n  line-height: 1.5;\n  font-weight: 500;\n  color: #1D4ED8;\n}\n.did-status-card .dsc-timeline {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin-top: 16px;\n  flex-wrap: wrap;\n}\n.did-status-card .dsc-timeline .dsc-tl-step {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--text-muted);\n}\n.did-status-card .dsc-timeline .dsc-tl-step i {\n  font-size: 14px;\n}\n.did-status-card .dsc-timeline .dsc-tl-step.done {\n  color: var(--success);\n}\n.did-status-card .dsc-timeline .dsc-tl-step.active {\n  color: var(--warning);\n  font-weight: 800;\n}\n.did-status-card .dsc-badge {\n  position: absolute;\n  top: 24px;\n  right: 24px;\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 5px 12px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 800;\n}\n.did-status-card .dsc-badge.pending-badge {\n  background: #FEF3C7;\n  color: var(--warning);\n}\n.did-status-card .dsc-badge.rejected-badge {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.did-resubmit {\n  text-align: center;\n  margin-top: 20px;\n}\n.did-approved-banner {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  background:\n    linear-gradient(\n      90deg,\n      #D1FAE5,\n      #A7F3D0);\n  border: 1px solid #6EE7B7;\n  border-radius: var(--r-lg);\n  padding: 14px 20px;\n  font-size: 14px;\n  font-weight: 800;\n  color: #065F46;\n  margin-bottom: 24px;\n}\n.did-approved-banner i {\n  font-size: 20px;\n  color: #059669;\n}\n.did-approved-banner .dab-range {\n  margin-left: auto;\n  font-size: 12px;\n  font-weight: 700;\n  color: #047857;\n}\n.mc-card-wrap {\n  display: flex;\n  justify-content: center;\n  margin-bottom: 24px;\n}\n.mc-id-wrap {\n  perspective: 1200px;\n  width: 520px;\n  max-width: 100%;\n}\n.mc-id-wrap.flipped .mc-card-inner {\n  transform: rotateY(180deg);\n}\n.mc-card-inner {\n  position: relative;\n  transition: transform 0.65s cubic-bezier(0.4, 0, 0.2, 1);\n  transform-style: preserve-3d;\n}\n.mc-card-face {\n  backface-visibility: hidden;\n  border-radius: 16px;\n  overflow: hidden;\n  box-shadow: var(--shadow-lg);\n  background: var(--card);\n}\n.mc-card-back {\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 100%;\n  transform: rotateY(180deg);\n}\n.mc-card-front {\n  background: var(--card);\n}\n.mc-card-band {\n  background: var(--primary);\n  padding: 14px 20px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.mc-card-band .mc-wordmark {\n  font-size: 20px;\n  font-weight: 900;\n  color: white;\n  letter-spacing: 3px;\n}\n.mc-card-band .mc-card-label {\n  font-size: 10px;\n  font-weight: 800;\n  color: rgba(255, 255, 255, 0.75);\n  letter-spacing: 1.5px;\n  text-transform: uppercase;\n}\n.mc-card-body {\n  display: flex;\n  align-items: flex-start;\n  gap: 18px;\n  padding: 20px;\n  background: white;\n}\n.mc-avatar-wrap {\n  width: 78px;\n  height: 78px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      var(--accent),\n      var(--primary));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  overflow: hidden;\n  border: 2px solid var(--border);\n}\n.mc-avatar-wrap .mc-avatar-img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  border-radius: 50%;\n}\n.mc-avatar-wrap .mc-avatar-init {\n  font-size: 26px;\n  font-weight: 800;\n  color: white;\n}\n.mc-card-info {\n  flex: 1;\n  min-width: 0;\n}\n.mc-card-info .mc-card-name {\n  font-size: 17px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 2px;\n  line-height: 1.2;\n}\n.mc-card-info .mc-card-spec {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-medium);\n  margin: 0 0 12px;\n}\n.mc-fields-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 8px;\n}\n.mc-fields-grid .mc-field .mc-fkey {\n  display: block;\n  font-size: 9px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  color: var(--text-muted);\n  margin-bottom: 1px;\n}\n.mc-fields-grid .mc-field .mc-fval {\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.mc-qr-block {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n  flex-shrink: 0;\n}\n.mc-qr-block .mc-qr-img {\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  padding: 2px;\n  background: white;\n}\n.mc-qr-block .mc-qr-empty {\n  width: 88px;\n  height: 88px;\n  border: 1px dashed var(--border);\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 28px;\n  color: var(--border);\n}\n.mc-qr-block .mc-qr-spin {\n  width: 88px;\n  height: 88px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 28px;\n  color: var(--accent);\n  animation: spin 0.8s linear infinite;\n}\n.mc-qr-block .mc-qr-hint {\n  font-size: 9px;\n  font-weight: 600;\n  color: var(--text-muted);\n  text-align: center;\n}\n.mc-qr-block .mc-qr-regen {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 6px;\n  padding: 4px 8px;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--text-muted);\n  cursor: pointer;\n  transition: var(--t);\n}\n.mc-qr-block .mc-qr-regen:hover {\n  background: var(--accent-light);\n  color: var(--accent);\n  border-color: var(--accent);\n}\n.mc-tier-strip {\n  padding: 8px 20px;\n  background: var(--accent-light);\n  color: var(--accent);\n  font-size: 12px;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.mc-tier-strip i {\n  font-size: 13px;\n}\n.mc-flip-btn {\n  width: 100%;\n  padding: 10px;\n  background: var(--bg);\n  border: none;\n  border-top: 1px solid var(--border);\n  cursor: pointer;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-medium);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  transition: var(--t);\n}\n.mc-flip-btn i {\n  font-size: 14px;\n}\n.mc-flip-btn:hover {\n  background: var(--accent-light);\n  color: var(--accent);\n}\n.mc-back-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 14px 20px;\n  padding: 20px 20px 0;\n}\n.mc-back-grid .mc-back-item .mc-bk {\n  display: block;\n  font-size: 9px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  color: var(--text-muted);\n  margin-bottom: 2px;\n}\n.mc-back-grid .mc-back-item .mc-bv {\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.mc-sig-row {\n  display: flex;\n  gap: 32px;\n  padding: 16px 20px 0;\n}\n.mc-sig-row .mc-sig-block {\n  flex: 1;\n}\n.mc-sig-row .mc-sig-block .mc-sig-line {\n  border-bottom: 1.5px solid var(--border);\n  margin-bottom: 4px;\n}\n.mc-sig-row .mc-sig-block span {\n  font-size: 9px;\n  font-weight: 800;\n  color: var(--text-muted);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.mc-back-contact {\n  display: flex;\n  gap: 16px;\n  padding: 12px 20px 0;\n  flex-wrap: wrap;\n}\n.mc-back-contact span {\n  font-size: 10px;\n  font-weight: 600;\n  color: var(--text-muted);\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.mc-back-contact span i {\n  color: var(--accent);\n  font-size: 11px;\n}\n.did-actions {\n  display: flex;\n  gap: 10px;\n  flex-wrap: wrap;\n  margin-bottom: 28px;\n}\n.did-act-flip,\n.did-act-print,\n.did-act-qr {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  padding: 10px 20px;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n  border: 1.5px solid;\n}\n.did-act-flip {\n  background: var(--card);\n  border-color: var(--border);\n  color: var(--text-medium);\n}\n.did-act-flip:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.did-act-print {\n  background: var(--primary);\n  border-color: var(--primary);\n  color: white;\n}\n.did-act-print:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n}\n.did-act-qr {\n  background: #059669;\n  border-color: #059669;\n  color: white;\n}\n.did-act-qr:hover {\n  background: #047857;\n  transform: translateY(-1px);\n}\n.quick-actions {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n  margin-bottom: 24px;\n}\n.qa-card {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 20px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-medium);\n  text-decoration: none;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  flex: 1;\n  min-width: 140px;\n  justify-content: center;\n}\n.qa-card i {\n  font-size: 18px;\n  color: var(--accent);\n}\n.qa-card:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n}\n.qa-card:hover i {\n  color: var(--primary);\n}\n.dues-banner {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 20px;\n  border-radius: var(--r-lg);\n  margin-bottom: 20px;\n  font-size: 13px;\n  font-weight: 700;\n  flex-wrap: wrap;\n}\n.dues-banner i {\n  font-size: 16px;\n  flex-shrink: 0;\n}\n.dues-banner span {\n  flex: 1;\n}\n.dues-banner.unpaid {\n  background: #FEF2F2;\n  border: 1px solid #FCA5A5;\n  color: #991B1B;\n}\n.dues-banner.unpaid i {\n  color: var(--danger);\n}\n.dues-banner.pending {\n  background: #FEFCE8;\n  border: 1px solid #FDE047;\n  color: #854D0E;\n}\n.dues-banner.pending i {\n  color: #CA8A04;\n}\n.dues-banner.rejected {\n  background: #FEF2F2;\n  border: 1px solid #FCA5A5;\n  color: #991B1B;\n}\n.dues-banner.rejected i {\n  color: var(--danger);\n}\n.dues-banner .dues-banner-btn {\n  background: var(--primary);\n  color: #fff;\n  text-decoration: none;\n  padding: 6px 16px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 800;\n  white-space: nowrap;\n  transition: var(--t);\n}\n.dues-banner .dues-banner-btn:hover {\n  background: var(--primary-hover);\n}\n@media (max-width: 768px) {\n  .page-header {\n    flex-direction: column;\n    align-items: stretch;\n    text-align: center;\n  }\n  .page-header .ph-left {\n    justify-content: center;\n  }\n  .did-request-hero {\n    padding: 32px 20px;\n  }\n  .did-request-hero .drh-title {\n    font-size: 22px;\n  }\n  .mc-card-body {\n    flex-direction: column;\n    align-items: center;\n    text-align: center;\n  }\n  .mc-fields-grid {\n    grid-template-columns: 1fr;\n  }\n  .mc-qr-block {\n    margin-top: 12px;\n  }\n  .did-actions {\n    justify-content: center;\n  }\n  .quick-actions .qa-card {\n    min-width: calc(50% - 12px);\n  }\n}\n@media (max-width: 480px) {\n  .quick-actions .qa-card {\n    min-width: 100%;\n  }\n  .did-status-card {\n    flex-direction: column;\n    text-align: center;\n  }\n  .did-status-card .dsc-icon {\n    margin: 0 auto;\n  }\n  .did-status-card .dsc-badge {\n    position: static;\n    align-self: center;\n    margin-top: 12px;\n  }\n  .did-approved-banner {\n    flex-direction: column;\n    text-align: center;\n  }\n  .did-approved-banner .dab-range {\n    margin-left: 0;\n  }\n}\n/*# sourceMappingURL=membership-card.component.css.map */\n'] }]
  }], () => [{ type: ApiService }, { type: ProfileService }, { type: TokenService }, { type: ToastService }, { type: DuesService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MembershipCardComponent, { className: "MembershipCardComponent", filePath: "app/pages/membership-card/membership-card.component.ts", lineNumber: 19 });
})();
export {
  MembershipCardComponent
};
//# sourceMappingURL=chunk-LVEJDANB.js.map
