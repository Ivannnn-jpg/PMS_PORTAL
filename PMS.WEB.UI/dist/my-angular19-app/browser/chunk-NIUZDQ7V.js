import {
  ApiService
} from "./chunk-OZO52FZW.js";
import {
  getAvatarByUserId,
  resolvePhotoUrl
} from "./chunk-5EU7PDWZ.js";
import "./chunk-RLOKVC3F.js";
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
  NgForOf,
  NgIf,
  TitleCasePipe,
  forkJoin,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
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
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpropertyInterpolate1,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-NHDL425O.js";
import {
  __spreadValues
} from "./chunk-YP43Q66R.js";

// src/app/pages/admin/digital-id/digital-id.component.ts
function AdminDigitalIdComponent_div_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275element(1, "div", 32);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Loading requests\u2026");
    \u0275\u0275elementEnd()();
  }
}
function AdminDigitalIdComponent_div_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33);
    \u0275\u0275element(1, "i", 34);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "No Digital ID requests found");
    \u0275\u0275elementEnd()();
  }
}
function AdminDigitalIdComponent_div_46_div_2_img_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 50);
  }
  if (rf & 2) {
    const r_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx_r2.getAvatar(r_r2), \u0275\u0275sanitizeUrl);
  }
}
function AdminDigitalIdComponent_div_46_div_2_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.getInitials(r_r2));
  }
}
function AdminDigitalIdComponent_div_46_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275listener("click", function AdminDigitalIdComponent_div_46_div_2_Template_div_click_0_listener() {
      const r_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.select(r_r2));
    });
    \u0275\u0275elementStart(1, "div", 41);
    \u0275\u0275template(2, AdminDigitalIdComponent_div_46_div_2_img_2_Template, 1, 1, "img", 42)(3, AdminDigitalIdComponent_div_46_div_2_span_3_Template, 2, 1, "span", 43);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 44)(5, "span", 45);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 46);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 47);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 48);
    \u0275\u0275element(13, "i", 49);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "titlecase");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const r_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", (ctx_r2.selected == null ? null : ctx_r2.selected.id) === r_r2.id)("status-pending", r_r2.status === "pending")("status-approved", r_r2.status === "approved")("status-rejected", r_r2.status === "rejected");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.getAvatar(r_r2));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.getAvatar(r_r2));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.getFullName(r_r2));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r2.specialty || "General Practice");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(11, 22, r_r2.requested_at, "MMM d, yyyy"));
    \u0275\u0275advance(2);
    \u0275\u0275classMap("badge-" + r_r2.status);
    \u0275\u0275advance();
    \u0275\u0275classProp("bi-clock", r_r2.status === "pending")("bi-check-circle-fill", r_r2.status === "approved")("bi-x-circle-fill", r_r2.status === "rejected");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 25, r_r2.status), " ");
  }
}
function AdminDigitalIdComponent_div_46_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 51)(1, "button", 52);
    \u0275\u0275listener("click", function AdminDigitalIdComponent_div_46_div_3_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.prevPage());
    });
    \u0275\u0275element(2, "i", 53);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 52);
    \u0275\u0275listener("click", function AdminDigitalIdComponent_div_46_div_3_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.nextPage());
    });
    \u0275\u0275element(6, "i", 54);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.page === 1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", ctx_r2.page, " / ", ctx_r2.totalPages, "");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.page === ctx_r2.totalPages);
  }
}
function AdminDigitalIdComponent_div_46_div_4_img_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 50);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("src", ctx_r2.getAvatar(ctx_r2.selected), \u0275\u0275sanitizeUrl);
  }
}
function AdminDigitalIdComponent_div_46_div_4_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.getInitials(ctx_r2.selected));
  }
}
function AdminDigitalIdComponent_div_46_div_4_p_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 72);
    \u0275\u0275element(1, "i", 73);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" PRC ", ctx_r2.selected.license_number, "");
  }
}
function AdminDigitalIdComponent_div_46_div_4_p_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 74);
    \u0275\u0275element(1, "i", 75);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.selected.phone_number, "");
  }
}
function AdminDigitalIdComponent_div_46_div_4_div_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 66)(1, "span", 67);
    \u0275\u0275text(2, "Reviewed");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 68);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 1, ctx_r2.selected.reviewed_at, "MMMM d, yyyy \xB7 h:mm a"));
  }
}
function AdminDigitalIdComponent_div_46_div_4_div_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 66)(1, "span", 67);
    \u0275\u0275text(2, "ID Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 76);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.selected.id_number);
  }
}
function AdminDigitalIdComponent_div_46_div_4_div_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 66)(1, "span", 67);
    \u0275\u0275text(2, "Validity");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 68);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "date");
    \u0275\u0275pipe(6, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind2(5, 2, ctx_r2.selected.valid_from, "MMM d, yyyy"), " \u2014 ", \u0275\u0275pipeBind2(6, 5, ctx_r2.selected.valid_until, "MMM d, yyyy"), "");
  }
}
function AdminDigitalIdComponent_div_46_div_4_div_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 66)(1, "span", 67);
    \u0275\u0275text(2, "Rejection Reason");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 77);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.selected.reject_reason);
  }
}
function AdminDigitalIdComponent_div_46_div_4_div_30_img_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 50);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275property("src", ctx_r2.getAvatar(ctx_r2.selected), \u0275\u0275sanitizeUrl);
  }
}
function AdminDigitalIdComponent_div_46_div_4_div_30_span_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 100);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.getInitials(ctx_r2.selected));
  }
}
function AdminDigitalIdComponent_div_46_div_4_div_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 78)(1, "div", 79)(2, "div", 80)(3, "div", 81)(4, "span", 82);
    \u0275\u0275text(5, "PMS");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div")(7, "div", 83);
    \u0275\u0275text(8, "Pampanga Medical Society");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 84);
    \u0275\u0275text(10, "Digital Membership ID");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 85);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 86)(15, "div", 87);
    \u0275\u0275template(16, AdminDigitalIdComponent_div_46_div_4_div_30_img_16_Template, 1, 1, "img", 42)(17, AdminDigitalIdComponent_div_46_div_4_div_30_span_17_Template, 2, 1, "span", 88);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 89)(19, "div", 90);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 91);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 92)(24, "span");
    \u0275\u0275text(25, "PRC License:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "div", 92)(28, "span");
    \u0275\u0275text(29, "Member ID:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "div", 92)(32, "span");
    \u0275\u0275text(33, "Email:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "div", 92)(36, "span");
    \u0275\u0275text(37, "Status:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "span", 93);
    \u0275\u0275text(39, "ACTIVE MEMBER");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(40, "div", 94)(41, "div", 95);
    \u0275\u0275element(42, "i", 96);
    \u0275\u0275text(43, " Verified");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "div", 97);
    \u0275\u0275text(45);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(46, "button", 98);
    \u0275\u0275listener("click", function AdminDigitalIdComponent_div_46_div_4_div_30_Template_button_click_46_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openPreview(ctx_r2.selected));
    });
    \u0275\u0275element(47, "i", 99);
    \u0275\u0275text(48, " Preview Full ID ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275propertyInterpolate1("id", "preview-card-", ctx_r2.selected.id, "");
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate1(" Valid until ", \u0275\u0275pipeBind2(13, 11, ctx_r2.selected.valid_until, "MM/yyyy"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r2.getAvatar(ctx_r2.selected));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.getAvatar(ctx_r2.selected));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", ctx_r2.getFullName(ctx_r2.selected), ", M.D.");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.selected.specialty || "General Practice");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r2.selected.license_number || "N/A", "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r2.selected.id_number, "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r2.selected.email, "");
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate(ctx_r2.selected.id_number);
  }
}
function AdminDigitalIdComponent_div_46_div_4_div_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 101)(1, "button", 102);
    \u0275\u0275listener("click", function AdminDigitalIdComponent_div_46_div_4_div_31_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.approve(ctx_r2.selected));
    });
    \u0275\u0275element(2, "i", 103);
    \u0275\u0275text(3, " Approve & Generate ID ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 104);
    \u0275\u0275listener("click", function AdminDigitalIdComponent_div_46_div_4_div_31_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openReject(ctx_r2.selected));
    });
    \u0275\u0275element(5, "i", 105);
    \u0275\u0275text(6, " Reject ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.isSubmitting);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r2.isSubmitting);
  }
}
function AdminDigitalIdComponent_div_46_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 55)(1, "div", 56)(2, "div", 57);
    \u0275\u0275template(3, AdminDigitalIdComponent_div_46_div_4_img_3_Template, 1, 1, "img", 42)(4, AdminDigitalIdComponent_div_46_div_4_span_4_Template, 2, 1, "span", 43);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 58)(6, "h2");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 59);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 60);
    \u0275\u0275element(11, "i", 61);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, AdminDigitalIdComponent_div_46_div_4_p_13_Template, 3, 1, "p", 62)(14, AdminDigitalIdComponent_div_46_div_4_p_14_Template, 3, 1, "p", 63);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 64);
    \u0275\u0275element(16, "i", 49);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "titlecase");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 65)(20, "div", 66)(21, "span", 67);
    \u0275\u0275text(22, "Requested");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 68);
    \u0275\u0275text(24);
    \u0275\u0275pipe(25, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(26, AdminDigitalIdComponent_div_46_div_4_div_26_Template, 6, 4, "div", 69)(27, AdminDigitalIdComponent_div_46_div_4_div_27_Template, 5, 1, "div", 69)(28, AdminDigitalIdComponent_div_46_div_4_div_28_Template, 7, 8, "div", 69)(29, AdminDigitalIdComponent_div_46_div_4_div_29_Template, 5, 1, "div", 69);
    \u0275\u0275elementEnd();
    \u0275\u0275template(30, AdminDigitalIdComponent_div_46_div_4_div_30_Template, 49, 14, "div", 70)(31, AdminDigitalIdComponent_div_46_div_4_div_31_Template, 7, 2, "div", 71);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r2.getAvatar(ctx_r2.selected));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.getAvatar(ctx_r2.selected));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.getFullName(ctx_r2.selected));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.selected.specialty || "General Practice");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r2.selected.email, "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.selected.license_number);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.selected.phone_number);
    \u0275\u0275advance();
    \u0275\u0275classMap("status-" + ctx_r2.selected.status);
    \u0275\u0275advance();
    \u0275\u0275classProp("bi-hourglass-split", ctx_r2.selected.status === "pending")("bi-patch-check-fill", ctx_r2.selected.status === "approved")("bi-slash-circle", ctx_r2.selected.status === "rejected");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 23, ctx_r2.selected.status), " ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(25, 25, ctx_r2.selected.requested_at, "MMMM d, yyyy \xB7 h:mm a"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.selected.reviewed_at);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.selected.id_number);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.selected.valid_from);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.selected.reject_reason);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.selected.status === "approved");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.selected.status === "pending");
  }
}
function AdminDigitalIdComponent_div_46_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 106);
    \u0275\u0275element(1, "i", 107);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Select a request to review");
    \u0275\u0275elementEnd()();
  }
}
function AdminDigitalIdComponent_div_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35)(1, "div", 36);
    \u0275\u0275template(2, AdminDigitalIdComponent_div_46_div_2_Template, 16, 27, "div", 37)(3, AdminDigitalIdComponent_div_46_div_3_Template, 7, 4, "div", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, AdminDigitalIdComponent_div_46_div_4_Template, 32, 28, "div", 39)(5, AdminDigitalIdComponent_div_46_ng_template_5_Template, 4, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const noSelect_r7 = \u0275\u0275reference(6);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.requests);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.totalPages > 1);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.selected)("ngIfElse", noSelect_r7);
  }
}
function AdminDigitalIdComponent_div_47_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 108);
    \u0275\u0275listener("click", function AdminDigitalIdComponent_div_47_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeRejectModal());
    });
    \u0275\u0275elementStart(1, "div", 109);
    \u0275\u0275listener("click", function AdminDigitalIdComponent_div_47_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r8);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 110);
    \u0275\u0275element(3, "i", 111);
    \u0275\u0275elementStart(4, "h3");
    \u0275\u0275text(5, "Reject Digital ID Request");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 112)(7, "p");
    \u0275\u0275text(8, "Provide a reason for rejecting ");
    \u0275\u0275elementStart(9, "strong");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275text(11, "'s request:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "textarea", 113);
    \u0275\u0275twoWayListener("ngModelChange", function AdminDigitalIdComponent_div_47_Template_textarea_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.rejectReason, $event) || (ctx_r2.rejectReason = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 114)(14, "button", 115);
    \u0275\u0275listener("click", function AdminDigitalIdComponent_div_47_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeRejectModal());
    });
    \u0275\u0275text(15, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "button", 116);
    \u0275\u0275listener("click", function AdminDigitalIdComponent_div_47_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.confirmReject());
    });
    \u0275\u0275element(17, "i", 105);
    \u0275\u0275text(18, " Confirm Reject ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(ctx_r2.selected ? ctx_r2.getFullName(ctx_r2.selected) : "");
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.rejectReason);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", !ctx_r2.rejectReason.trim() || ctx_r2.isSubmitting);
  }
}
function AdminDigitalIdComponent_div_48_button_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 141);
    \u0275\u0275listener("click", function AdminDigitalIdComponent_div_48_button_38_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.historySearch = "");
    });
    \u0275\u0275element(1, "i", 142);
    \u0275\u0275elementEnd();
  }
}
function AdminDigitalIdComponent_div_48_div_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 143);
    \u0275\u0275element(1, "div", 32);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Loading history\u2026");
    \u0275\u0275elementEnd()();
  }
}
function AdminDigitalIdComponent_div_48_div_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 144);
    \u0275\u0275element(1, "i", 145);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "No history records found");
    \u0275\u0275elementEnd()();
  }
}
function AdminDigitalIdComponent_div_48_div_41_div_1_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 164);
  }
}
function AdminDigitalIdComponent_div_48_div_41_div_1_img_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 50);
  }
  if (rf & 2) {
    const r_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("src", ctx_r2.getAvatar(r_r11), \u0275\u0275sanitizeUrl);
  }
}
function AdminDigitalIdComponent_div_48_div_41_div_1_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.getInitials(r_r11));
  }
}
function AdminDigitalIdComponent_div_48_div_41_div_1_ng_container_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "span", 159);
    \u0275\u0275text(2, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 165);
    \u0275\u0275element(4, "i", 73);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const r_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", r_r11.license_number, "");
  }
}
function AdminDigitalIdComponent_div_48_div_41_div_1_ng_container_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "span", 166);
    \u0275\u0275element(2, "i", 167);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const r_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", r_r11.id_number, "");
  }
}
function AdminDigitalIdComponent_div_48_div_41_div_1_ng_container_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "span", 168);
    \u0275\u0275element(2, "i", 169);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "date");
    \u0275\u0275pipe(5, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const r_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(4, 2, r_r11.valid_from, "MMM d, yyyy"), " \u2014 ", \u0275\u0275pipeBind2(5, 5, r_r11.valid_until, "MMM d, yyyy"), " ");
  }
}
function AdminDigitalIdComponent_div_48_div_41_div_1_ng_container_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "span", 170);
    \u0275\u0275element(2, "i", 171);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const r_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", r_r11.reject_reason, "");
  }
}
function AdminDigitalIdComponent_div_48_div_41_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 148)(1, "div", 149);
    \u0275\u0275element(2, "i", 49);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, AdminDigitalIdComponent_div_48_div_41_div_1_div_3_Template, 1, 0, "div", 150);
    \u0275\u0275elementStart(4, "div", 151)(5, "div", 152);
    \u0275\u0275template(6, AdminDigitalIdComponent_div_48_div_41_div_1_img_6_Template, 1, 1, "img", 42)(7, AdminDigitalIdComponent_div_48_div_41_div_1_span_7_Template, 2, 1, "span", 43);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 153)(9, "div", 154)(10, "span", 155);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 156);
    \u0275\u0275element(13, "i", 49);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 157)(16, "span", 158);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 159);
    \u0275\u0275text(19, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span", 160);
    \u0275\u0275element(21, "i", 61);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275template(23, AdminDigitalIdComponent_div_48_div_41_div_1_ng_container_23_Template, 6, 1, "ng-container", 43);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 161);
    \u0275\u0275template(25, AdminDigitalIdComponent_div_48_div_41_div_1_ng_container_25_Template, 4, 1, "ng-container", 43)(26, AdminDigitalIdComponent_div_48_div_41_div_1_ng_container_26_Template, 6, 8, "ng-container", 43)(27, AdminDigitalIdComponent_div_48_div_41_div_1_ng_container_27_Template, 4, 1, "ng-container", 43);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 162)(29, "span");
    \u0275\u0275text(30);
    \u0275\u0275pipe(31, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "span", 163);
    \u0275\u0275text(33);
    \u0275\u0275pipe(34, "date");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const r_r11 = ctx.$implicit;
    const i_r12 = ctx.index;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("item-approved", r_r11.status === "approved" && !r_r11._isRenewal)("item-rejected", r_r11.status === "rejected")("item-renewed", r_r11._isRenewal);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("bi-check-circle-fill", r_r11.status === "approved" && !r_r11._isRenewal)("bi-x-circle-fill", r_r11.status === "rejected")("bi-arrow-repeat", r_r11._isRenewal);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", i_r12 < ctx_r2.filteredHistoryRecords.length - 1);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r2.getAvatar(r_r11));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.getAvatar(r_r11));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.getFullName(r_r11));
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r2.getHistoryActionClass(r_r11));
    \u0275\u0275advance();
    \u0275\u0275classProp("bi-check-lg", r_r11.status === "approved" && !r_r11._isRenewal)("bi-x-lg", r_r11.status === "rejected")("bi-arrow-repeat", r_r11._isRenewal);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.getHistoryActionLabel(r_r11), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(r_r11.specialty || "General Practice");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", r_r11.email, "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", r_r11.license_number);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", r_r11.id_number);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", r_r11.valid_from && r_r11.valid_until);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", r_r11.reject_reason);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(31, 33, r_r11.reviewed_at || r_r11.requested_at, "MMM d, yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(34, 36, r_r11.reviewed_at || r_r11.requested_at, "h:mm a"));
  }
}
function AdminDigitalIdComponent_div_48_div_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 146);
    \u0275\u0275template(1, AdminDigitalIdComponent_div_48_div_41_div_1_Template, 35, 39, "div", 147);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.filteredHistoryRecords);
  }
}
function AdminDigitalIdComponent_div_48_div_42_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 172)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 173);
    \u0275\u0275listener("click", function AdminDigitalIdComponent_div_48_div_42_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.closeHistory());
    });
    \u0275\u0275element(4, "i", 105);
    \u0275\u0275text(5, " Close ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r2.filteredHistoryRecords.length, " record", ctx_r2.filteredHistoryRecords.length !== 1 ? "s" : "", "");
  }
}
function AdminDigitalIdComponent_div_48_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 117);
    \u0275\u0275listener("click", function AdminDigitalIdComponent_div_48_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeHistory());
    });
    \u0275\u0275elementStart(1, "div", 118);
    \u0275\u0275listener("click", function AdminDigitalIdComponent_div_48_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r9);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 119)(3, "div", 120)(4, "div", 121);
    \u0275\u0275element(5, "i", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div")(7, "h2");
    \u0275\u0275text(8, "Digital ID History");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p");
    \u0275\u0275text(10, "Complete log of approvals, rejections, and renewals");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 122)(12, "button", 123);
    \u0275\u0275listener("click", function AdminDigitalIdComponent_div_48_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.refreshHistory());
    });
    \u0275\u0275element(13, "i", 124);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 125);
    \u0275\u0275listener("click", function AdminDigitalIdComponent_div_48_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeHistory());
    });
    \u0275\u0275element(15, "i", 105);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "div", 126)(17, "div", 127);
    \u0275\u0275listener("click", function AdminDigitalIdComponent_div_48_Template_div_click_17_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.historyFilter = ctx_r2.historyFilter === "approved" ? "all" : "approved");
    });
    \u0275\u0275element(18, "i", 128);
    \u0275\u0275elementStart(19, "span", 129);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span", 130);
    \u0275\u0275text(22, "Approved");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 131);
    \u0275\u0275listener("click", function AdminDigitalIdComponent_div_48_Template_div_click_23_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.historyFilter = ctx_r2.historyFilter === "rejected" ? "all" : "rejected");
    });
    \u0275\u0275element(24, "i", 111);
    \u0275\u0275elementStart(25, "span", 129);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "span", 130);
    \u0275\u0275text(28, "Rejected");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div", 132);
    \u0275\u0275listener("click", function AdminDigitalIdComponent_div_48_Template_div_click_29_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.historyFilter = ctx_r2.historyFilter === "renewed" ? "all" : "renewed");
    });
    \u0275\u0275element(30, "i", 133);
    \u0275\u0275elementStart(31, "span", 129);
    \u0275\u0275text(32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "span", 130);
    \u0275\u0275text(34, "Renewed");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(35, "div", 134);
    \u0275\u0275element(36, "i", 19);
    \u0275\u0275elementStart(37, "input", 135);
    \u0275\u0275twoWayListener("ngModelChange", function AdminDigitalIdComponent_div_48_Template_input_ngModelChange_37_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.historySearch, $event) || (ctx_r2.historySearch = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(38, AdminDigitalIdComponent_div_48_button_38_Template, 2, 0, "button", 136);
    \u0275\u0275elementEnd();
    \u0275\u0275template(39, AdminDigitalIdComponent_div_48_div_39_Template, 4, 0, "div", 137)(40, AdminDigitalIdComponent_div_48_div_40_Template, 4, 0, "div", 138)(41, AdminDigitalIdComponent_div_48_div_41_Template, 2, 1, "div", 139)(42, AdminDigitalIdComponent_div_48_div_42_Template, 6, 2, "div", 140);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(17);
    \u0275\u0275classProp("active", ctx_r2.historyFilter === "approved");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.historyApprovedCount);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("active", ctx_r2.historyFilter === "rejected");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.historyRejectedCount);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("active", ctx_r2.historyFilter === "renewed");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.historyRenewedCount);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.historySearch);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.historySearch);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.historyLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.historyLoading && ctx_r2.filteredHistoryRecords.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.historyLoading && ctx_r2.filteredHistoryRecords.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.historyLoading);
  }
}
function AdminDigitalIdComponent_div_49_img_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 50);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx_r2.getAvatar(ctx_r2.previewReq), \u0275\u0275sanitizeUrl);
  }
}
function AdminDigitalIdComponent_div_49_span_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 100);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.getInitials(ctx_r2.previewReq));
  }
}
function AdminDigitalIdComponent_div_49_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 108);
    \u0275\u0275listener("click", function AdminDigitalIdComponent_div_49_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closePreview());
    });
    \u0275\u0275elementStart(1, "div", 174);
    \u0275\u0275listener("click", function AdminDigitalIdComponent_div_49_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r14);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "button", 175);
    \u0275\u0275listener("click", function AdminDigitalIdComponent_div_49_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closePreview());
    });
    \u0275\u0275element(3, "i", 105);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 176)(5, "div", 80)(6, "div", 81)(7, "span", 82);
    \u0275\u0275text(8, "PMS");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div")(10, "div", 83);
    \u0275\u0275text(11, "Pampanga Medical Society");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 84);
    \u0275\u0275text(13, "Digital Membership ID");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 85);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 86)(18, "div", 87);
    \u0275\u0275template(19, AdminDigitalIdComponent_div_49_img_19_Template, 1, 1, "img", 42)(20, AdminDigitalIdComponent_div_49_span_20_Template, 2, 1, "span", 88);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 89)(22, "div", 90);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 91);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 92)(27, "span");
    \u0275\u0275text(28, "PRC License:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "div", 92)(31, "span");
    \u0275\u0275text(32, "Member ID:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "div", 92)(35, "span");
    \u0275\u0275text(36, "Email:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "div", 92)(39, "span");
    \u0275\u0275text(40, "Status:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "span", 93);
    \u0275\u0275text(42, "ACTIVE MEMBER");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(43, "div", 94)(44, "div", 95);
    \u0275\u0275element(45, "i", 96);
    \u0275\u0275text(46, " Verified");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "div", 97);
    \u0275\u0275text(48);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(15);
    \u0275\u0275textInterpolate1("Valid until ", \u0275\u0275pipeBind2(16, 9, ctx_r2.previewReq.valid_until, "MM/yyyy"), "");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r2.getAvatar(ctx_r2.previewReq));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.getAvatar(ctx_r2.previewReq));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", ctx_r2.getFullName(ctx_r2.previewReq), ", M.D.");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.previewReq.specialty || "General Practice");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r2.previewReq.license_number || "N/A", "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r2.previewReq.id_number, "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r2.previewReq.email, "");
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate(ctx_r2.previewReq.id_number);
  }
}
var AdminDigitalIdComponent = class _AdminDigitalIdComponent {
  api;
  toast;
  requests = [];
  total = 0;
  isLoading = false;
  statusFilter = "all";
  searchTerm = "";
  page = 1;
  pageSize = 20;
  // Detail panel
  selected = null;
  showRejectModal = false;
  rejectReason = "";
  isSubmitting = false;
  // Preview modal
  showPreview = false;
  previewReq = null;
  // ── History Modal ────────────────────────────────────────────────
  showHistory = false;
  historyRecords = [];
  historyLoading = false;
  historySearch = "";
  historyFilter = "all";
  get filteredHistoryRecords() {
    let records = this.historyRecords;
    if (this.historyFilter === "approved") {
      records = records.filter((r) => r.status === "approved" && !r._isRenewal);
    } else if (this.historyFilter === "rejected") {
      records = records.filter((r) => r.status === "rejected");
    } else if (this.historyFilter === "renewed") {
      records = records.filter((r) => r._isRenewal);
    }
    if (this.historySearch.trim()) {
      const term = this.historySearch.toLowerCase();
      records = records.filter((r) => r.first_name?.toLowerCase().includes(term) || r.last_name?.toLowerCase().includes(term) || r.email?.toLowerCase().includes(term) || r.id_number?.toLowerCase().includes(term) || r.license_number?.toLowerCase().includes(term));
    }
    return records;
  }
  get historyApprovedCount() {
    return this.historyRecords.filter((r) => r.status === "approved" && !r._isRenewal).length;
  }
  get historyRejectedCount() {
    return this.historyRecords.filter((r) => r.status === "rejected").length;
  }
  get historyRenewedCount() {
    return this.historyRecords.filter((r) => r._isRenewal).length;
  }
  constructor(api, toast) {
    this.api = api;
    this.toast = toast;
  }
  ngOnInit() {
    this.load();
  }
  load() {
    this.isLoading = true;
    const params = { page: this.page, limit: this.pageSize };
    if (this.statusFilter !== "all")
      params.status = this.statusFilter;
    if (this.searchTerm.trim())
      params.search = this.searchTerm.trim();
    this.api.get("digital-id", params).subscribe({
      next: (res) => {
        this.requests = res.data || [];
        this.total = res.total || 0;
        this.isLoading = false;
      },
      error: () => {
        this.toast.show("Failed to load requests", "danger");
        this.isLoading = false;
      }
    });
  }
  onFilter() {
    this.page = 1;
    this.load();
  }
  getAvatar(r) {
    return resolvePhotoUrl(r.photo_url) || getAvatarByUserId(r.user_id);
  }
  getInitials(r) {
    return ((r.first_name?.[0] ?? "") + (r.last_name?.[0] ?? "")).toUpperCase() || "?";
  }
  getFullName(r) {
    return [r.first_name, r.middle_name, r.last_name].filter(Boolean).join(" ");
  }
  select(r) {
    this.selected = r;
  }
  deselect() {
    this.selected = null;
  }
  openPreview(r) {
    this.previewReq = r;
    this.showPreview = true;
  }
  closePreview() {
    this.showPreview = false;
    this.previewReq = null;
  }
  approve(r) {
    if (this.isSubmitting)
      return;
    this.isSubmitting = true;
    this.api.put(`digital-id/${r.id}/approve`, {}).subscribe({
      next: (res) => {
        this.toast.show("Digital ID approved!", "success");
        r.status = "approved";
        r.id_number = res.idNumber;
        r.valid_from = res.validFrom;
        r.valid_until = res.validUntil;
        if (this.selected?.id === r.id) {
          this.selected = __spreadValues({}, r);
        }
        this.isSubmitting = false;
      },
      error: (err) => {
        this.toast.show(err.error?.message || "Approve failed", "danger");
        this.isSubmitting = false;
      }
    });
  }
  openReject(r) {
    this.selected = r;
    this.rejectReason = "";
    this.showRejectModal = true;
  }
  closeRejectModal() {
    this.showRejectModal = false;
    this.rejectReason = "";
  }
  confirmReject() {
    if (!this.selected || !this.rejectReason.trim())
      return;
    this.isSubmitting = true;
    this.api.put(`digital-id/${this.selected.id}/reject`, { reason: this.rejectReason }).subscribe({
      next: () => {
        this.toast.show("Request rejected", "warning");
        if (this.selected) {
          this.selected.status = "rejected";
          this.selected.reject_reason = this.rejectReason;
        }
        this.showRejectModal = false;
        this.rejectReason = "";
        this.isSubmitting = false;
        this.load();
      },
      error: (err) => {
        this.toast.show(err.error?.message || "Reject failed", "danger");
        this.isSubmitting = false;
      }
    });
  }
  // ── History Methods ──────────────────────────────────────────────
  openHistory() {
    this.showHistory = true;
    this.historyFilter = "all";
    this.historySearch = "";
    if (this.historyRecords.length === 0) {
      this.loadHistory();
    }
  }
  closeHistory() {
    this.showHistory = false;
  }
  loadHistory() {
    this.historyLoading = true;
    forkJoin({
      approved: this.api.get("digital-id", { status: "approved", limit: 200 }),
      rejected: this.api.get("digital-id", { status: "rejected", limit: 200 })
    }).subscribe({
      next: (res) => {
        const approved = res.approved?.data || [];
        const rejected = res.rejected?.data || [];
        const approvalsByUser = /* @__PURE__ */ new Map();
        approved.forEach((r) => {
          const existing = approvalsByUser.get(r.user_id) || [];
          existing.push(r);
          approvalsByUser.set(r.user_id, existing);
        });
        approved.forEach((r) => {
          const userRecords = approvalsByUser.get(r.user_id);
          if (userRecords.length > 1) {
            userRecords.sort((a, b) => new Date(a.reviewed_at || a.requested_at).getTime() - new Date(b.reviewed_at || b.requested_at).getTime());
            userRecords.slice(1).forEach((rec) => {
              rec._isRenewal = true;
            });
          }
        });
        const all = [...approved, ...rejected].sort((a, b) => new Date(b.reviewed_at || b.requested_at).getTime() - new Date(a.reviewed_at || a.requested_at).getTime());
        this.historyRecords = all;
        this.historyLoading = false;
      },
      error: () => {
        this.toast.show("Failed to load history", "danger");
        this.historyLoading = false;
      }
    });
  }
  refreshHistory() {
    this.historyRecords = [];
    this.loadHistory();
  }
  getHistoryActionLabel(r) {
    if (r._isRenewal)
      return "Renewed";
    if (r.status === "approved")
      return "Approved";
    return "Rejected";
  }
  getHistoryActionClass(r) {
    if (r._isRenewal)
      return "action-renewed";
    if (r.status === "approved")
      return "action-approved";
    return "action-rejected";
  }
  get totalPages() {
    return Math.ceil(this.total / this.pageSize) || 1;
  }
  prevPage() {
    if (this.page > 1) {
      this.page--;
      this.load();
    }
  }
  nextPage() {
    if (this.page < this.totalPages) {
      this.page++;
      this.load();
    }
  }
  get pendingCount() {
    return this.requests.filter((r) => r.status === "pending").length;
  }
  get approvedCount() {
    return this.requests.filter((r) => r.status === "approved").length;
  }
  get rejectedCount() {
    return this.requests.filter((r) => r.status === "rejected").length;
  }
  static \u0275fac = function AdminDigitalIdComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminDigitalIdComponent)(\u0275\u0275directiveInject(ApiService), \u0275\u0275directiveInject(ToastService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminDigitalIdComponent, selectors: [["app-admin-digital-id"]], decls: 50, vars: 18, consts: [["noSelect", ""], [1, "did-page"], [1, "did-header"], [1, "did-header-left"], [1, "did-header-icon"], [1, "bi", "bi-credit-card-2-front-fill"], [1, "did-title"], [1, "did-subtitle"], [1, "did-header-right"], [1, "did-stats-row"], [1, "did-stat", "pending", 3, "click"], [1, "did-stat-num"], [1, "did-stat-lbl"], [1, "did-stat", "approved", 3, "click"], [1, "did-stat", "rejected", 3, "click"], [1, "did-history-btn", 3, "click"], [1, "bi", "bi-clock-history"], [1, "did-filters"], [1, "did-search-wrap"], [1, "bi", "bi-search"], ["type", "text", "placeholder", "Search by name, email, license\u2026", 1, "did-search", 3, "ngModelChange", "keyup.enter", "ngModel"], [1, "did-filter-btns"], [1, "did-fbtn", 3, "click"], [1, "did-fbtn", "pending-btn", 3, "click"], [1, "did-fbtn", "approved-btn", 3, "click"], [1, "did-fbtn", "rejected-btn", 3, "click"], ["class", "did-loading", 4, "ngIf"], ["class", "did-empty", 4, "ngIf"], ["class", "did-layout", 4, "ngIf"], ["class", "did-modal-overlay", 3, "click", 4, "ngIf"], ["class", "did-modal-overlay did-history-overlay", 3, "click", 4, "ngIf"], [1, "did-loading"], ["role", "status", 1, "spinner-border", "text-primary"], [1, "did-empty"], [1, "bi", "bi-inbox"], [1, "did-layout"], [1, "did-list"], ["class", "did-list-item", 3, "active", "status-pending", "status-approved", "status-rejected", "click", 4, "ngFor", "ngForOf"], ["class", "did-pagination", 4, "ngIf"], ["class", "did-detail", 4, "ngIf", "ngIfElse"], [1, "did-list-item", 3, "click"], [1, "did-item-avatar"], ["alt", "", 3, "src", 4, "ngIf"], [4, "ngIf"], [1, "did-item-info"], [1, "did-item-name"], [1, "did-item-sub"], [1, "did-item-date"], [1, "did-item-badge"], [1, "bi"], ["alt", "", 3, "src"], [1, "did-pagination"], [1, "pg-btn", 3, "click", "disabled"], [1, "bi", "bi-chevron-left"], [1, "bi", "bi-chevron-right"], [1, "did-detail"], [1, "did-detail-card"], [1, "did-dc-avatar"], [1, "did-dc-info"], [1, "did-dc-specialty"], [1, "did-dc-email"], [1, "bi", "bi-envelope"], ["class", "did-dc-lic", 4, "ngIf"], ["class", "did-dc-phone", 4, "ngIf"], [1, "did-dc-status"], [1, "did-detail-meta"], [1, "meta-item"], [1, "meta-lbl"], [1, "meta-val"], ["class", "meta-item", 4, "ngIf"], ["class", "did-id-preview-wrap", 4, "ngIf"], ["class", "did-detail-actions", 4, "ngIf"], [1, "did-dc-lic"], [1, "bi", "bi-award"], [1, "did-dc-phone"], [1, "bi", "bi-telephone"], [1, "meta-val", "id-number"], [1, "meta-val", "reject-reason"], [1, "did-id-preview-wrap"], [1, "did-id-card", 3, "id"], [1, "id-card-header"], [1, "id-card-org"], [1, "id-org-short"], [1, "id-org-name"], [1, "id-org-sub"], [1, "id-card-validity"], [1, "id-card-body"], [1, "id-card-photo"], ["class", "id-photo-initials", 4, "ngIf"], [1, "id-card-data"], [1, "id-card-name"], [1, "id-card-specialty"], [1, "id-card-field"], [1, "id-active-badge"], [1, "id-card-footer"], [1, "id-card-seal"], [1, "bi", "bi-patch-check-fill"], [1, "id-card-bar"], [1, "did-preview-btn", 3, "click"], [1, "bi", "bi-eye"], [1, "id-photo-initials"], [1, "did-detail-actions"], [1, "did-btn-approve", 3, "click", "disabled"], [1, "bi", "bi-check-lg"], [1, "did-btn-reject", 3, "click", "disabled"], [1, "bi", "bi-x-lg"], [1, "did-no-select"], [1, "bi", "bi-credit-card-2-front"], [1, "did-modal-overlay", 3, "click"], [1, "did-modal", 3, "click"], [1, "did-modal-header"], [1, "bi", "bi-x-circle-fill"], [1, "did-modal-body"], ["rows", "4", "placeholder", "e.g. Incomplete information, invalid PRC license\u2026", 1, "did-reject-textarea", 3, "ngModelChange", "ngModel"], [1, "did-modal-footer"], [1, "btn-cancel", 3, "click"], [1, "btn-reject-confirm", 3, "click", "disabled"], [1, "did-modal-overlay", "did-history-overlay", 3, "click"], [1, "did-history-modal", 3, "click"], [1, "did-history-header"], [1, "did-history-header-left"], [1, "did-history-icon"], [1, "did-history-header-actions"], ["title", "Refresh", 1, "did-history-refresh", 3, "click"], [1, "bi", "bi-arrow-clockwise"], [1, "did-history-close", 3, "click"], [1, "did-history-summary"], [1, "did-hs-chip", "approved-chip", 3, "click"], [1, "bi", "bi-check-circle-fill"], [1, "did-hs-num"], [1, "did-hs-lbl"], [1, "did-hs-chip", "rejected-chip", 3, "click"], [1, "did-hs-chip", "renewed-chip", 3, "click"], [1, "bi", "bi-arrow-repeat"], [1, "did-history-search-wrap"], ["type", "text", "placeholder", "Search by name, email, ID number, license\u2026", 1, "did-history-search", 3, "ngModelChange", "ngModel"], ["class", "did-hs-clear", 3, "click", 4, "ngIf"], ["class", "did-history-loading", 4, "ngIf"], ["class", "did-history-empty", 4, "ngIf"], ["class", "did-history-list", 4, "ngIf"], ["class", "did-history-footer", 4, "ngIf"], [1, "did-hs-clear", 3, "click"], [1, "bi", "bi-x"], [1, "did-history-loading"], [1, "did-history-empty"], [1, "bi", "bi-journal-x"], [1, "did-history-list"], ["class", "did-history-item", 3, "item-approved", "item-rejected", "item-renewed", 4, "ngFor", "ngForOf"], [1, "did-history-item"], [1, "did-ht-dot"], ["class", "did-ht-line", 4, "ngIf"], [1, "did-history-card"], [1, "did-hc-avatar"], [1, "did-hc-body"], [1, "did-hc-top"], [1, "did-hc-name"], [1, "did-hc-action"], [1, "did-hc-meta"], [1, "did-hc-specialty"], [1, "did-hc-sep"], [1, "did-hc-email"], [1, "did-hc-details"], [1, "did-hc-date"], [1, "did-hc-time"], [1, "did-ht-line"], [1, "did-hc-lic"], [1, "did-hc-id"], [1, "bi", "bi-credit-card"], [1, "did-hc-validity"], [1, "bi", "bi-calendar-range"], [1, "did-hc-reason"], [1, "bi", "bi-chat-left-text"], [1, "did-history-footer"], [1, "did-history-close-btn", 3, "click"], [1, "did-preview-modal", 3, "click"], [1, "did-preview-close", 3, "click"], [1, "did-id-card", "large"]], template: function AdminDigitalIdComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "div", 3)(3, "div", 4);
      \u0275\u0275element(4, "i", 5);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div")(6, "h1", 6);
      \u0275\u0275text(7, "Digital ID Requests");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p", 7);
      \u0275\u0275text(9, "Review and approve member digital ID applications");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(10, "div", 8)(11, "div", 9)(12, "div", 10);
      \u0275\u0275listener("click", function AdminDigitalIdComponent_Template_div_click_12_listener() {
        ctx.statusFilter = "pending";
        return ctx.onFilter();
      });
      \u0275\u0275elementStart(13, "span", 11);
      \u0275\u0275text(14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "span", 12);
      \u0275\u0275text(16, "Pending");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(17, "div", 13);
      \u0275\u0275listener("click", function AdminDigitalIdComponent_Template_div_click_17_listener() {
        ctx.statusFilter = "approved";
        return ctx.onFilter();
      });
      \u0275\u0275elementStart(18, "span", 11);
      \u0275\u0275text(19);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "span", 12);
      \u0275\u0275text(21, "Approved");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(22, "div", 14);
      \u0275\u0275listener("click", function AdminDigitalIdComponent_Template_div_click_22_listener() {
        ctx.statusFilter = "rejected";
        return ctx.onFilter();
      });
      \u0275\u0275elementStart(23, "span", 11);
      \u0275\u0275text(24);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "span", 12);
      \u0275\u0275text(26, "Rejected");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(27, "button", 15);
      \u0275\u0275listener("click", function AdminDigitalIdComponent_Template_button_click_27_listener() {
        return ctx.openHistory();
      });
      \u0275\u0275element(28, "i", 16);
      \u0275\u0275elementStart(29, "span");
      \u0275\u0275text(30, "History");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(31, "div", 17)(32, "div", 18);
      \u0275\u0275element(33, "i", 19);
      \u0275\u0275elementStart(34, "input", 20);
      \u0275\u0275twoWayListener("ngModelChange", function AdminDigitalIdComponent_Template_input_ngModelChange_34_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.searchTerm, $event) || (ctx.searchTerm = $event);
        return $event;
      });
      \u0275\u0275listener("keyup.enter", function AdminDigitalIdComponent_Template_input_keyup_enter_34_listener() {
        return ctx.onFilter();
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(35, "div", 21)(36, "button", 22);
      \u0275\u0275listener("click", function AdminDigitalIdComponent_Template_button_click_36_listener() {
        ctx.statusFilter = "all";
        return ctx.onFilter();
      });
      \u0275\u0275text(37, "All");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "button", 23);
      \u0275\u0275listener("click", function AdminDigitalIdComponent_Template_button_click_38_listener() {
        ctx.statusFilter = "pending";
        return ctx.onFilter();
      });
      \u0275\u0275text(39, "Pending");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(40, "button", 24);
      \u0275\u0275listener("click", function AdminDigitalIdComponent_Template_button_click_40_listener() {
        ctx.statusFilter = "approved";
        return ctx.onFilter();
      });
      \u0275\u0275text(41, "Approved");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(42, "button", 25);
      \u0275\u0275listener("click", function AdminDigitalIdComponent_Template_button_click_42_listener() {
        ctx.statusFilter = "rejected";
        return ctx.onFilter();
      });
      \u0275\u0275text(43, "Rejected");
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(44, AdminDigitalIdComponent_div_44_Template, 4, 0, "div", 26)(45, AdminDigitalIdComponent_div_45_Template, 4, 0, "div", 27)(46, AdminDigitalIdComponent_div_46_Template, 7, 4, "div", 28);
      \u0275\u0275elementEnd();
      \u0275\u0275template(47, AdminDigitalIdComponent_div_47_Template, 19, 3, "div", 29)(48, AdminDigitalIdComponent_div_48_Template, 43, 15, "div", 30)(49, AdminDigitalIdComponent_div_49_Template, 49, 12, "div", 29);
    }
    if (rf & 2) {
      \u0275\u0275advance(14);
      \u0275\u0275textInterpolate(ctx.pendingCount);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.approvedCount);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.rejectedCount);
      \u0275\u0275advance(10);
      \u0275\u0275twoWayProperty("ngModel", ctx.searchTerm);
      \u0275\u0275advance(2);
      \u0275\u0275classProp("active", ctx.statusFilter === "all");
      \u0275\u0275advance(2);
      \u0275\u0275classProp("active", ctx.statusFilter === "pending");
      \u0275\u0275advance(2);
      \u0275\u0275classProp("active", ctx.statusFilter === "approved");
      \u0275\u0275advance(2);
      \u0275\u0275classProp("active", ctx.statusFilter === "rejected");
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading && ctx.requests.length === 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading && ctx.requests.length > 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showRejectModal);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showHistory);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showPreview && ctx.previewReq);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, TitleCasePipe, DatePipe, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel], styles: ['@charset "UTF-8";\n\n\n\n.did-page[_ngcontent-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.did-page[_ngcontent-%COMP%] {\n  max-width: 1600px;\n  margin: 0 auto;\n  padding: 28px 32px;\n  min-height: 100vh;\n  background: var(--bg);\n  color: var(--text-dark);\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n}\n@media (max-width: 1024px) {\n  .did-page[_ngcontent-%COMP%] {\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 768px) {\n  .did-page[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.did-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 20px;\n  margin-bottom: 28px;\n  flex-wrap: wrap;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: var(--r-xl);\n  padding: 20px 28px;\n  color: white;\n  box-shadow: var(--shadow-sm);\n}\n.did-header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.did-header-icon[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n  background: rgba(255, 255, 255, 0.15);\n  backdrop-filter: blur(4px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 24px;\n  color: white;\n  flex-shrink: 0;\n}\n.did-title[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  font-weight: 800;\n  margin: 0 0 2px;\n  color: white;\n  letter-spacing: -0.3px;\n}\n.did-subtitle[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  margin: 0;\n  opacity: 0.85;\n  font-weight: 500;\n  color: white;\n}\n.did-stats-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.did-stat[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 10px 20px;\n  border-radius: var(--r);\n  background: rgba(255, 255, 255, 0.12);\n  backdrop-filter: blur(4px);\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  transition: var(--t);\n  cursor: pointer;\n  min-width: 85px;\n}\n.did-stat[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  background: rgba(255, 255, 255, 0.2);\n}\n.did-stat-num[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  font-weight: 800;\n  line-height: 1;\n}\n.did-stat.pending[_ngcontent-%COMP%]   .did-stat-num[_ngcontent-%COMP%] {\n  color: #FDE047;\n}\n.did-stat.approved[_ngcontent-%COMP%]   .did-stat-num[_ngcontent-%COMP%] {\n  color: #4ADE80;\n}\n.did-stat.rejected[_ngcontent-%COMP%]   .did-stat-num[_ngcontent-%COMP%] {\n  color: #FCA5A5;\n}\n.did-stat-lbl[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n  margin-top: 4px;\n  color: rgba(255, 255, 255, 0.8);\n}\n.did-filters[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 12px 20px;\n  box-shadow: var(--shadow-sm);\n}\n.did-search-wrap[_ngcontent-%COMP%] {\n  position: relative;\n  flex: 1;\n  min-width: 220px;\n}\n.did-search-wrap[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 12px;\n  top: 50%;\n  transform: translateY(-50%);\n  color: var(--text-muted);\n  font-size: 14px;\n}\n.did-search[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 10px 12px 10px 36px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  color: var(--text-dark);\n  font-size: 0.875rem;\n  font-weight: 500;\n  outline: none;\n  transition: var(--t);\n}\n.did-search[_ngcontent-%COMP%]:focus {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.did-search[_ngcontent-%COMP%]::placeholder {\n  color: var(--text-muted);\n}\n.did-filter-btns[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.did-fbtn[_ngcontent-%COMP%] {\n  padding: 8px 16px;\n  border-radius: var(--r);\n  border: 1px solid var(--border);\n  background: var(--card);\n  color: var(--text-medium);\n  font-size: 0.82rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n}\n.did-fbtn[_ngcontent-%COMP%]:hover {\n  border-color: var(--accent);\n  color: var(--primary);\n  background: var(--accent-light);\n}\n.did-fbtn.active[_ngcontent-%COMP%] {\n  border-color: var(--primary);\n  background: var(--primary);\n  color: white;\n}\n.did-fbtn.pending-btn.active[_ngcontent-%COMP%] {\n  border-color: var(--warning);\n  background: var(--warning);\n}\n.did-fbtn.approved-btn.active[_ngcontent-%COMP%] {\n  border-color: var(--success);\n  background: var(--success);\n}\n.did-fbtn.rejected-btn.active[_ngcontent-%COMP%] {\n  border-color: var(--danger);\n  background: var(--danger);\n}\n.did-loading[_ngcontent-%COMP%], \n.did-empty[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 48px 20px;\n  justify-content: center;\n  color: var(--text-muted);\n  background: var(--card);\n  border-radius: var(--r-lg);\n  border: 1px solid var(--border);\n}\n.did-empty[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 3rem;\n  display: block;\n  margin-bottom: 12px;\n  opacity: 0.5;\n}\n.did-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 340px 1fr;\n  gap: 24px;\n  align-items: start;\n}\n@media (max-width: 900px) {\n  .did-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.did-list[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.did-list[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.did-list-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 16px 20px;\n  cursor: pointer;\n  border-bottom: 1px solid var(--border);\n  transition: var(--t);\n}\n.did-list-item[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.did-list-item[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n}\n.did-list-item.active[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  border-left: 3px solid var(--primary);\n}\n.did-list-item.status-pending[_ngcontent-%COMP%] {\n  border-left: 3px solid var(--warning);\n}\n.did-list-item.status-approved[_ngcontent-%COMP%] {\n  border-left: 3px solid var(--success);\n}\n.did-list-item.status-rejected[_ngcontent-%COMP%] {\n  border-left: 3px solid var(--danger);\n}\n.did-item-avatar[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border-radius: 50%;\n  flex-shrink: 0;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.9rem;\n  font-weight: 800;\n  color: white;\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n}\n.did-item-avatar[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.did-item-info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.did-item-name[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  font-weight: 800;\n  color: var(--text-dark);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.did-item-sub[_ngcontent-%COMP%], \n.did-item-date[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  font-weight: 500;\n  color: var(--text-medium);\n}\n.did-item-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 4px 12px;\n  border-radius: 20px;\n  font-size: 0.72rem;\n  font-weight: 800;\n  white-space: nowrap;\n}\n.did-item-badge.badge-pending[_ngcontent-%COMP%] {\n  background: rgba(217, 119, 6, 0.1);\n  color: #92400E;\n}\n.did-item-badge.badge-approved[_ngcontent-%COMP%] {\n  background: rgba(22, 163, 74, 0.1);\n  color: #065F46;\n}\n.did-item-badge.badge-rejected[_ngcontent-%COMP%] {\n  background: rgba(220, 38, 38, 0.1);\n  color: #991B1B;\n}\n.did-pagination[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n  padding: 14px 16px;\n  border-top: 1px solid var(--border);\n  font-size: 0.82rem;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.pg-btn[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border-radius: 8px;\n  border: 1px solid var(--border);\n  background: var(--card);\n  color: var(--text-medium);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n}\n.pg-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: var(--accent);\n  color: var(--accent);\n  background: var(--accent-light);\n}\n.pg-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n.did-detail[_ngcontent-%COMP%], \n.did-no-select[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 24px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.did-detail[_ngcontent-%COMP%]:hover, \n.did-no-select[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.did-no-select[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 60px 20px;\n  color: var(--text-muted);\n}\n.did-no-select[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 3rem;\n  opacity: 0.5;\n  margin-bottom: 12px;\n  display: block;\n}\n.did-detail-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 18px;\n  padding: 18px;\n  background: var(--bg);\n  border-radius: var(--r);\n  border: 1px solid var(--border);\n  margin-bottom: 24px;\n  transition: var(--t);\n}\n.did-detail-card[_ngcontent-%COMP%]:hover {\n  border-color: var(--accent);\n}\n.did-dc-avatar[_ngcontent-%COMP%] {\n  width: 64px;\n  height: 64px;\n  border-radius: 50%;\n  flex-shrink: 0;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.1rem;\n  font-weight: 800;\n  color: white;\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n}\n.did-dc-avatar[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.did-dc-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.did-dc-info[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  font-weight: 800;\n  margin: 0 0 4px;\n  color: var(--text-dark);\n}\n.did-dc-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.8rem;\n  font-weight: 500;\n  color: var(--text-medium);\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.did-dc-specialty[_ngcontent-%COMP%] {\n  color: var(--accent) !important;\n  font-weight: 700;\n  margin-bottom: 6px !important;\n}\n.did-dc-status[_ngcontent-%COMP%] {\n  padding: 6px 14px;\n  border-radius: 30px;\n  font-size: 0.8rem;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.did-dc-status.status-pending[_ngcontent-%COMP%] {\n  background: rgba(217, 119, 6, 0.1);\n  color: #92400E;\n  border: 1px solid rgba(217, 119, 6, 0.2);\n}\n.did-dc-status.status-approved[_ngcontent-%COMP%] {\n  background: rgba(22, 163, 74, 0.1);\n  color: #065F46;\n  border: 1px solid rgba(22, 163, 74, 0.2);\n}\n.did-dc-status.status-rejected[_ngcontent-%COMP%] {\n  background: rgba(220, 38, 38, 0.1);\n  color: #991B1B;\n  border: 1px solid rgba(220, 38, 38, 0.2);\n}\n.did-detail-meta[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n  margin-bottom: 24px;\n}\n@media (max-width: 600px) {\n  .did-detail-meta[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.meta-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  padding: 12px 16px;\n  background: var(--bg);\n  border-radius: var(--r);\n  border: 1px solid var(--border);\n  transition: var(--t);\n}\n.meta-item[_ngcontent-%COMP%]:hover {\n  border-color: var(--accent);\n}\n.meta-lbl[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n}\n.meta-val[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  font-weight: 600;\n  color: var(--text-dark);\n}\n.id-number[_ngcontent-%COMP%] {\n  font-family: "Courier New", monospace;\n  color: var(--accent);\n  font-weight: 700;\n}\n.reject-reason[_ngcontent-%COMP%] {\n  color: var(--danger);\n  font-style: italic;\n}\n.did-detail-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n  margin-top: 24px;\n  padding-top: 24px;\n  border-top: 1px solid var(--border);\n}\n.did-btn-approve[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 12px 20px;\n  border-radius: var(--r);\n  border: none;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  font-weight: 800;\n  font-size: 0.9rem;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.did-btn-approve[_ngcontent-%COMP%]:hover:not(:disabled) {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n}\n.did-btn-approve[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.did-btn-reject[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 12px 20px;\n  border-radius: var(--r);\n  border: 1.5px solid var(--danger);\n  background: transparent;\n  color: var(--danger);\n  font-weight: 800;\n  font-size: 0.9rem;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  transition: var(--t);\n}\n.did-btn-reject[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: rgba(220, 38, 38, 0.08);\n  transform: translateY(-1px);\n}\n.did-btn-reject[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.did-id-preview-wrap[_ngcontent-%COMP%] {\n  margin-top: 24px;\n  padding-top: 24px;\n  border-top: 1px solid var(--border);\n}\n.did-id-card[_ngcontent-%COMP%] {\n  border-radius: 16px;\n  overflow: hidden;\n  background:\n    linear-gradient(\n      145deg,\n      #FFFFFF,\n      #F8FBF9);\n  border: 1px solid var(--border);\n  box-shadow: var(--shadow-md);\n  margin-bottom: 16px;\n  transition: var(--t);\n}\n.did-id-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-lg);\n}\n.id-card-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 14px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-bottom: 1px solid rgba(255, 255, 255, 0.1);\n}\n.id-card-org[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.id-org-short[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 900;\n  color: rgba(255, 255, 255, 0.9);\n  letter-spacing: 1px;\n}\n.id-org-name[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  font-weight: 800;\n  color: white;\n}\n.id-org-sub[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  font-weight: 600;\n  color: rgba(255, 255, 255, 0.7);\n  text-transform: uppercase;\n}\n.id-card-validity[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  font-weight: 600;\n  color: rgba(255, 255, 255, 0.8);\n}\n.id-card-body[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 18px;\n  padding: 20px;\n  flex-wrap: wrap;\n}\n.id-card-photo[_ngcontent-%COMP%] {\n  width: 72px;\n  height: 72px;\n  border-radius: 50%;\n  flex-shrink: 0;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border: 3px solid var(--accent);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  box-shadow: 0 2px 8px rgba(20, 54, 45, 0.2);\n}\n.id-card-photo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.id-photo-initials[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 800;\n  color: #fff;\n}\n.id-card-data[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 160px;\n}\n.id-card-name[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 800;\n  margin-bottom: 2px;\n  color: var(--text-dark);\n}\n.id-card-specialty[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: var(--accent);\n  margin-bottom: 8px;\n  font-style: italic;\n}\n.id-card-field[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin-bottom: 4px;\n}\n.id-card-field[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-right: 4px;\n}\n.id-active-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 2px 8px;\n  border-radius: 4px;\n  background: rgba(22, 163, 74, 0.1);\n  color: #065F46;\n  font-size: 0.68rem;\n  font-weight: 800;\n  border: 1px solid rgba(22, 163, 74, 0.2);\n}\n.id-card-footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 10px 20px;\n  background: var(--bg);\n  border-top: 1px solid var(--border);\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.id-card-seal[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 0.75rem;\n  font-weight: 700;\n  color: #065F46;\n}\n.id-card-bar[_ngcontent-%COMP%] {\n  font-family: "Courier New", monospace;\n  font-size: 0.7rem;\n  font-weight: 600;\n  color: var(--text-medium);\n  letter-spacing: 1px;\n}\n.did-preview-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 18px;\n  border-radius: var(--r);\n  background: var(--card);\n  border: 1px solid var(--border);\n  color: var(--primary);\n  font-size: 0.82rem;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n}\n.did-preview-btn[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  transform: translateY(-1px);\n}\n.did-modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.6);\n  backdrop-filter: blur(4px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n  padding: 20px;\n}\n.did-modal[_ngcontent-%COMP%] {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  width: 100%;\n  max-width: 480px;\n  box-shadow: var(--shadow-lg);\n  overflow: hidden;\n}\n.did-modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 20px 24px;\n  background: rgba(220, 38, 38, 0.08);\n  border-bottom: 1px solid var(--border);\n}\n.did-modal-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  color: var(--danger);\n}\n.did-modal-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1rem;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.did-modal-body[_ngcontent-%COMP%] {\n  padding: 20px 24px;\n}\n.did-modal-body[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin-bottom: 14px;\n}\n.did-reject-textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 12px;\n  border-radius: var(--r);\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-dark);\n  font-size: 0.875rem;\n  font-weight: 500;\n  resize: vertical;\n  outline: none;\n  font-family: inherit;\n}\n.did-reject-textarea[_ngcontent-%COMP%]:focus {\n  border-color: var(--danger);\n  box-shadow: 0 0 0 2px rgba(220, 38, 38, 0.1);\n}\n.did-modal-footer[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  justify-content: flex-end;\n}\n.btn-cancel[_ngcontent-%COMP%] {\n  padding: 10px 20px;\n  border-radius: var(--r);\n  border: 1px solid var(--border);\n  background: var(--card);\n  color: var(--text-medium);\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-cancel[_ngcontent-%COMP%]:hover {\n  border-color: var(--text-medium);\n  background: var(--bg);\n}\n.btn-reject-confirm[_ngcontent-%COMP%] {\n  padding: 10px 20px;\n  border-radius: var(--r);\n  border: none;\n  background:\n    linear-gradient(\n      135deg,\n      var(--danger),\n      #b91c1c);\n  color: white;\n  font-weight: 800;\n  font-size: 0.875rem;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  transition: var(--t);\n}\n.btn-reject-confirm[_ngcontent-%COMP%]:hover:not(:disabled) {\n  transform: translateY(-1px);\n  box-shadow: 0 4px 12px rgba(220, 38, 38, 0.3);\n}\n.btn-reject-confirm[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.did-preview-modal[_ngcontent-%COMP%] {\n  background: var(--card);\n  border-radius: 24px;\n  padding: 28px;\n  position: relative;\n  max-width: 540px;\n  width: 100%;\n  box-shadow: var(--shadow-lg);\n}\n.did-preview-close[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 16px;\n  right: 16px;\n  width: 34px;\n  height: 34px;\n  border-radius: 10px;\n  border: 1px solid var(--border);\n  background: var(--card);\n  color: var(--text-medium);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n}\n.did-preview-close[_ngcontent-%COMP%]:hover {\n  border-color: var(--danger);\n  color: var(--danger);\n}\n.did-preview-modal[_ngcontent-%COMP%]   .did-id-card[_ngcontent-%COMP%] {\n  margin-bottom: 0;\n}\n@media (max-width: 768px) {\n  .did-header[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n    padding: 16px 20px;\n  }\n  .did-header-left[_ngcontent-%COMP%] {\n    justify-content: space-between;\n  }\n  .did-stats-row[_ngcontent-%COMP%] {\n    justify-content: center;\n  }\n  .did-detail-card[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: center;\n    text-align: center;\n  }\n  .did-dc-status[_ngcontent-%COMP%] {\n    align-self: center;\n  }\n  .id-card-body[_ngcontent-%COMP%] {\n    flex-direction: column;\n    text-align: center;\n  }\n  .id-card-data[_ngcontent-%COMP%] {\n    text-align: center;\n  }\n  .id-card-footer[_ngcontent-%COMP%] {\n    flex-direction: column;\n    text-align: center;\n  }\n  .did-filters[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .did-filter-btns[_ngcontent-%COMP%] {\n    justify-content: center;\n  }\n}\n.did-page[_ngcontent-%COMP%]   .bi[_ngcontent-%COMP%] {\n  vertical-align: middle;\n}\n.did-header-right[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.did-history-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 18px;\n  border-radius: var(--r);\n  border: 1.5px solid rgba(255, 255, 255, 0.35);\n  background: rgba(255, 255, 255, 0.12);\n  backdrop-filter: blur(4px);\n  color: white;\n  font-size: 0.85rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n  white-space: nowrap;\n}\n.did-history-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.22);\n  border-color: rgba(255, 255, 255, 0.55);\n  transform: translateY(-1px);\n}\n.did-history-overlay[_ngcontent-%COMP%] {\n  align-items: stretch;\n  padding: 0;\n  justify-content: flex-end;\n}\n.did-history-modal[_ngcontent-%COMP%] {\n  background: var(--bg);\n  width: 100%;\n  max-width: 700px;\n  height: 100vh;\n  display: flex;\n  flex-direction: column;\n  box-shadow: -8px 0 40px rgba(0, 0, 0, 0.18);\n  overflow: hidden;\n  animation: _ngcontent-%COMP%_slideInRight 250ms ease;\n}\n@keyframes _ngcontent-%COMP%_slideInRight {\n  from {\n    transform: translateX(100%);\n    opacity: 0;\n  }\n  to {\n    transform: translateX(0);\n    opacity: 1;\n  }\n}\n.did-history-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  padding: 20px 24px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  flex-shrink: 0;\n}\n.did-history-header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.did-history-icon[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  background: rgba(255, 255, 255, 0.15);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.3rem;\n  flex-shrink: 0;\n}\n.did-history-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 800;\n  margin: 0 0 2px;\n  color: white;\n}\n.did-history-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  margin: 0;\n  color: rgba(255, 255, 255, 0.75);\n  font-weight: 500;\n}\n.did-history-header-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.did-history-refresh[_ngcontent-%COMP%], \n.did-history-close[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border-radius: 10px;\n  border: 1px solid rgba(255, 255, 255, 0.25);\n  background: rgba(255, 255, 255, 0.12);\n  color: white;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.9rem;\n  transition: var(--t);\n}\n.did-history-refresh[_ngcontent-%COMP%]:hover, \n.did-history-close[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.25);\n  border-color: rgba(255, 255, 255, 0.5);\n}\n.did-history-summary[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  padding: 16px 24px;\n  background: var(--card);\n  border-bottom: 1px solid var(--border);\n  flex-shrink: 0;\n  flex-wrap: wrap;\n}\n.did-hs-chip[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 16px;\n  border-radius: var(--r);\n  border: 1.5px solid var(--border);\n  background: var(--bg);\n  cursor: pointer;\n  transition: var(--t);\n  font-weight: 700;\n  font-size: 0.82rem;\n}\n.did-hs-chip[_ngcontent-%COMP%]:hover {\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-sm);\n}\n.did-hs-chip[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1rem;\n}\n.did-hs-num[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  font-weight: 800;\n}\n.did-hs-lbl[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.did-hs-chip.approved-chip[_ngcontent-%COMP%] {\n  color: #065F46;\n  border-color: rgba(22, 163, 74, 0.25);\n}\n.did-hs-chip.approved-chip[_ngcontent-%COMP%]:hover, \n.did-hs-chip.approved-chip.active[_ngcontent-%COMP%] {\n  background: rgba(22, 163, 74, 0.1);\n  border-color: rgba(22, 163, 74, 0.4);\n}\n.did-hs-chip.rejected-chip[_ngcontent-%COMP%] {\n  color: #991B1B;\n  border-color: rgba(220, 38, 38, 0.25);\n}\n.did-hs-chip.rejected-chip[_ngcontent-%COMP%]:hover, \n.did-hs-chip.rejected-chip.active[_ngcontent-%COMP%] {\n  background: rgba(220, 38, 38, 0.08);\n  border-color: rgba(220, 38, 38, 0.4);\n}\n.did-hs-chip.renewed-chip[_ngcontent-%COMP%] {\n  color: #1D4ED8;\n  border-color: rgba(59, 130, 246, 0.25);\n}\n.did-hs-chip.renewed-chip[_ngcontent-%COMP%]:hover, \n.did-hs-chip.renewed-chip.active[_ngcontent-%COMP%] {\n  background: rgba(59, 130, 246, 0.08);\n  border-color: rgba(59, 130, 246, 0.4);\n}\n.did-history-search-wrap[_ngcontent-%COMP%] {\n  position: relative;\n  padding: 14px 24px;\n  background: var(--card);\n  border-bottom: 1px solid var(--border);\n  flex-shrink: 0;\n}\n.did-history-search-wrap[_ngcontent-%COMP%]    > i[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 36px;\n  top: 50%;\n  transform: translateY(-50%);\n  color: var(--text-muted);\n  font-size: 13px;\n}\n.did-history-search[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 10px 36px 10px 36px;\n  border-radius: var(--r);\n  border: 1px solid var(--border);\n  background: var(--bg);\n  color: var(--text-dark);\n  font-size: 0.875rem;\n  font-weight: 500;\n  outline: none;\n  transition: var(--t);\n  box-sizing: border-box;\n}\n.did-history-search[_ngcontent-%COMP%]:focus {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.did-history-search[_ngcontent-%COMP%]::placeholder {\n  color: var(--text-muted);\n}\n.did-hs-clear[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 36px;\n  top: 50%;\n  transform: translateY(-50%);\n  background: none;\n  border: none;\n  color: var(--text-muted);\n  cursor: pointer;\n  font-size: 1rem;\n  display: flex;\n  align-items: center;\n  padding: 2px;\n  border-radius: 4px;\n  transition: var(--t);\n}\n.did-hs-clear[_ngcontent-%COMP%]:hover {\n  color: var(--text-dark);\n}\n.did-history-loading[_ngcontent-%COMP%], \n.did-history-empty[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 10px;\n  padding: 60px 20px;\n  color: var(--text-muted);\n  font-size: 0.9rem;\n  font-weight: 500;\n  text-align: center;\n}\n.did-history-empty[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 3rem;\n  opacity: 0.4;\n}\n.did-history-list[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow-y: auto;\n  padding: 20px 24px;\n  display: flex;\n  flex-direction: column;\n  gap: 0;\n}\n.did-history-list[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 6px;\n}\n.did-history-list[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: transparent;\n}\n.did-history-list[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: var(--border);\n  border-radius: 3px;\n}\n.did-history-item[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 28px 1fr;\n  grid-template-rows: auto 1fr;\n  column-gap: 16px;\n  position: relative;\n}\n.did-ht-dot[_ngcontent-%COMP%] {\n  grid-column: 1;\n  grid-row: 1;\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.9rem;\n  flex-shrink: 0;\n  z-index: 1;\n  margin-top: 12px;\n}\n.did-history-item.item-approved[_ngcontent-%COMP%]   .did-ht-dot[_ngcontent-%COMP%] {\n  background: rgba(22, 163, 74, 0.12);\n  color: #16A34A;\n}\n.did-history-item.item-rejected[_ngcontent-%COMP%]   .did-ht-dot[_ngcontent-%COMP%] {\n  background: rgba(220, 38, 38, 0.1);\n  color: #DC2626;\n}\n.did-history-item.item-renewed[_ngcontent-%COMP%]   .did-ht-dot[_ngcontent-%COMP%] {\n  background: rgba(59, 130, 246, 0.1);\n  color: #2563EB;\n}\n.did-ht-line[_ngcontent-%COMP%] {\n  grid-column: 1;\n  grid-row: 2;\n  width: 2px;\n  min-height: 16px;\n  background: var(--border);\n  margin: 0 auto;\n  border-radius: 1px;\n}\n.did-history-card[_ngcontent-%COMP%] {\n  grid-column: 2;\n  grid-row: 1/3;\n  display: flex;\n  align-items: flex-start;\n  gap: 14px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  padding: 14px 16px;\n  margin-bottom: 10px;\n  transition: var(--t);\n}\n.did-history-card[_ngcontent-%COMP%]:hover {\n  border-color: var(--accent);\n  box-shadow: var(--shadow-sm);\n  transform: translateX(2px);\n}\n.did-history-item.item-approved[_ngcontent-%COMP%]   .did-history-card[_ngcontent-%COMP%] {\n  border-left: 3px solid #16A34A;\n}\n.did-history-item.item-rejected[_ngcontent-%COMP%]   .did-history-card[_ngcontent-%COMP%] {\n  border-left: 3px solid #DC2626;\n}\n.did-history-item.item-renewed[_ngcontent-%COMP%]   .did-history-card[_ngcontent-%COMP%] {\n  border-left: 3px solid #2563EB;\n}\n.did-hc-avatar[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  border-radius: 50%;\n  flex-shrink: 0;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.85rem;\n  font-weight: 800;\n  color: white;\n  overflow: hidden;\n}\n.did-hc-avatar[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.did-hc-body[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n.did-hc-top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.did-hc-name[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.did-hc-action[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.action-approved[_ngcontent-%COMP%] {\n  background: rgba(22, 163, 74, 0.1);\n  color: #065F46;\n}\n.action-rejected[_ngcontent-%COMP%] {\n  background: rgba(220, 38, 38, 0.1);\n  color: #991B1B;\n}\n.action-renewed[_ngcontent-%COMP%] {\n  background: rgba(59, 130, 246, 0.1);\n  color: #1D4ED8;\n}\n.did-hc-meta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-wrap: wrap;\n  font-size: 0.75rem;\n  color: var(--text-medium);\n  font-weight: 500;\n}\n.did-hc-sep[_ngcontent-%COMP%] {\n  color: var(--border);\n}\n.did-hc-details[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-wrap: wrap;\n  font-size: 0.75rem;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.did-hc-id[_ngcontent-%COMP%] {\n  font-family: "Courier New", monospace;\n  color: var(--accent);\n}\n.did-hc-validity[_ngcontent-%COMP%] {\n  color: var(--text-medium);\n}\n.did-hc-reason[_ngcontent-%COMP%] {\n  color: #991B1B;\n  font-style: italic;\n  max-width: 260px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.did-hc-date[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 3px;\n  flex-shrink: 0;\n  font-size: 0.75rem;\n  font-weight: 700;\n  color: var(--text-medium);\n  white-space: nowrap;\n}\n.did-hc-time[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  font-weight: 500;\n  color: var(--text-muted);\n}\n.did-history-footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 14px 24px;\n  border-top: 1px solid var(--border);\n  background: var(--card);\n  flex-shrink: 0;\n  font-size: 0.82rem;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.did-history-close-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 18px;\n  border-radius: var(--r);\n  border: 1px solid var(--border);\n  background: var(--card);\n  color: var(--text-dark);\n  font-size: 0.82rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n}\n.did-history-close-btn[_ngcontent-%COMP%]:hover {\n  background: var(--bg);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n@media (max-width: 700px) {\n  .did-history-modal[_ngcontent-%COMP%] {\n    max-width: 100%;\n  }\n  .did-history-overlay[_ngcontent-%COMP%] {\n    justify-content: stretch;\n  }\n  .did-history-card[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n  }\n  .did-hc-date[_ngcontent-%COMP%] {\n    flex-direction: row;\n    gap: 6px;\n    align-self: flex-start;\n  }\n}\n/*# sourceMappingURL=digital-id.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminDigitalIdComponent, [{
    type: Component,
    args: [{ selector: "app-admin-digital-id", standalone: true, imports: [CommonModule, FormsModule], template: `<div class="did-page">

  <!-- \u2500\u2500 Header \u2500\u2500 -->
  <div class="did-header">
    <div class="did-header-left">
      <div class="did-header-icon"><i class="bi bi-credit-card-2-front-fill"></i></div>
      <div>
        <h1 class="did-title">Digital ID Requests</h1>
        <p class="did-subtitle">Review and approve member digital ID applications</p>
      </div>
    </div>
    <div class="did-header-right">
      <div class="did-stats-row">
        <div class="did-stat pending" (click)="statusFilter='pending'; onFilter()">
          <span class="did-stat-num">{{ pendingCount }}</span>
          <span class="did-stat-lbl">Pending</span>
        </div>
        <div class="did-stat approved" (click)="statusFilter='approved'; onFilter()">
          <span class="did-stat-num">{{ approvedCount }}</span>
          <span class="did-stat-lbl">Approved</span>
        </div>
        <div class="did-stat rejected" (click)="statusFilter='rejected'; onFilter()">
          <span class="did-stat-num">{{ rejectedCount }}</span>
          <span class="did-stat-lbl">Rejected</span>
        </div>
      </div>
      <button class="did-history-btn" (click)="openHistory()">
        <i class="bi bi-clock-history"></i>
        <span>History</span>
      </button>
    </div>
  </div>

  <!-- \u2500\u2500 Filters \u2500\u2500 -->
  <div class="did-filters">
    <div class="did-search-wrap">
      <i class="bi bi-search"></i>
      <input type="text" placeholder="Search by name, email, license\u2026"
             [(ngModel)]="searchTerm" (keyup.enter)="onFilter()" class="did-search" />
    </div>
    <div class="did-filter-btns">
      <button class="did-fbtn" [class.active]="statusFilter==='all'"
              (click)="statusFilter='all'; onFilter()">All</button>
      <button class="did-fbtn pending-btn" [class.active]="statusFilter==='pending'"
              (click)="statusFilter='pending'; onFilter()">Pending</button>
      <button class="did-fbtn approved-btn" [class.active]="statusFilter==='approved'"
              (click)="statusFilter='approved'; onFilter()">Approved</button>
      <button class="did-fbtn rejected-btn" [class.active]="statusFilter==='rejected'"
              (click)="statusFilter='rejected'; onFilter()">Rejected</button>
    </div>
  </div>

  <!-- \u2500\u2500 Loading \u2500\u2500 -->
  <div *ngIf="isLoading" class="did-loading">
    <div class="spinner-border text-primary" role="status"></div>
    <span>Loading requests\u2026</span>
  </div>

  <!-- \u2500\u2500 Empty \u2500\u2500 -->
  <div *ngIf="!isLoading && requests.length === 0" class="did-empty">
    <i class="bi bi-inbox"></i>
    <p>No Digital ID requests found</p>
  </div>

  <!-- \u2500\u2500 Main Layout: List + Detail \u2500\u2500 -->
  <div class="did-layout" *ngIf="!isLoading && requests.length > 0">

    <!-- List -->
    <div class="did-list">
      <div *ngFor="let r of requests"
           class="did-list-item"
           [class.active]="selected?.id === r.id"
           [class.status-pending]="r.status==='pending'"
           [class.status-approved]="r.status==='approved'"
           [class.status-rejected]="r.status==='rejected'"
           (click)="select(r)">
        <!-- Avatar -->
        <div class="did-item-avatar">
          <img *ngIf="getAvatar(r)" [src]="getAvatar(r)" alt="" />
          <span *ngIf="!getAvatar(r)">{{ getInitials(r) }}</span>
        </div>
        <!-- Info -->
        <div class="did-item-info">
          <span class="did-item-name">{{ getFullName(r) }}</span>
          <span class="did-item-sub">{{ r.specialty || 'General Practice' }}</span>
          <span class="did-item-date">{{ r.requested_at | date:'MMM d, yyyy' }}</span>
        </div>
        <!-- Badge -->
        <div class="did-item-badge" [class]="'badge-' + r.status">
          <i class="bi"
             [class.bi-clock]="r.status==='pending'"
             [class.bi-check-circle-fill]="r.status==='approved'"
             [class.bi-x-circle-fill]="r.status==='rejected'"></i>
          {{ r.status | titlecase }}
        </div>
      </div>

      <!-- Pagination -->
      <div class="did-pagination" *ngIf="totalPages > 1">
        <button (click)="prevPage()" [disabled]="page===1" class="pg-btn"><i class="bi bi-chevron-left"></i></button>
        <span>{{ page }} / {{ totalPages }}</span>
        <button (click)="nextPage()" [disabled]="page===totalPages" class="pg-btn"><i class="bi bi-chevron-right"></i></button>
      </div>
    </div>

    <!-- Detail Panel -->
    <div class="did-detail" *ngIf="selected; else noSelect">
      <!-- Top: member card -->
      <div class="did-detail-card">
        <div class="did-dc-avatar">
          <img *ngIf="getAvatar(selected)" [src]="getAvatar(selected)" alt="" />
          <span *ngIf="!getAvatar(selected)">{{ getInitials(selected) }}</span>
        </div>
        <div class="did-dc-info">
          <h2>{{ getFullName(selected) }}</h2>
          <p class="did-dc-specialty">{{ selected.specialty || 'General Practice' }}</p>
          <p class="did-dc-email"><i class="bi bi-envelope"></i> {{ selected.email }}</p>
          <p *ngIf="selected.license_number" class="did-dc-lic"><i class="bi bi-award"></i> PRC {{ selected.license_number }}</p>
          <p *ngIf="selected.phone_number" class="did-dc-phone"><i class="bi bi-telephone"></i> {{ selected.phone_number }}</p>
        </div>
        <div class="did-dc-status" [class]="'status-' + selected.status">
          <i class="bi"
             [class.bi-hourglass-split]="selected.status==='pending'"
             [class.bi-patch-check-fill]="selected.status==='approved'"
             [class.bi-slash-circle]="selected.status==='rejected'"></i>
          {{ selected.status | titlecase }}
        </div>
      </div>

      <!-- Request Info -->
      <div class="did-detail-meta">
        <div class="meta-item">
          <span class="meta-lbl">Requested</span>
          <span class="meta-val">{{ selected.requested_at | date:'MMMM d, yyyy \xB7 h:mm a' }}</span>
        </div>
        <div class="meta-item" *ngIf="selected.reviewed_at">
          <span class="meta-lbl">Reviewed</span>
          <span class="meta-val">{{ selected.reviewed_at | date:'MMMM d, yyyy \xB7 h:mm a' }}</span>
        </div>
        <div class="meta-item" *ngIf="selected.id_number">
          <span class="meta-lbl">ID Number</span>
          <span class="meta-val id-number">{{ selected.id_number }}</span>
        </div>
        <div class="meta-item" *ngIf="selected.valid_from">
          <span class="meta-lbl">Validity</span>
          <span class="meta-val">{{ selected.valid_from | date:'MMM d, yyyy' }} \u2014 {{ selected.valid_until | date:'MMM d, yyyy' }}</span>
        </div>
        <div class="meta-item" *ngIf="selected.reject_reason">
          <span class="meta-lbl">Rejection Reason</span>
          <span class="meta-val reject-reason">{{ selected.reject_reason }}</span>
        </div>
      </div>

      <!-- Approved ID Preview -->
      <div class="did-id-preview-wrap" *ngIf="selected.status==='approved'">
        <div class="did-id-card" id="preview-card-{{selected.id}}">
          <!-- Card Header -->
          <div class="id-card-header">
            <div class="id-card-org">
              <span class="id-org-short">PMS</span>
              <div>
                <div class="id-org-name">Pampanga Medical Society</div>
                <div class="id-org-sub">Digital Membership ID</div>
              </div>
            </div>
            <div class="id-card-validity">
              Valid until {{ selected.valid_until | date:'MM/yyyy' }}
            </div>
          </div>
          <!-- Card Body -->
          <div class="id-card-body">
            <div class="id-card-photo">
              <img *ngIf="getAvatar(selected)" [src]="getAvatar(selected)" alt="" />
              <span *ngIf="!getAvatar(selected)" class="id-photo-initials">{{ getInitials(selected) }}</span>
            </div>
            <div class="id-card-data">
              <div class="id-card-name">{{ getFullName(selected) }}, M.D.</div>
              <div class="id-card-specialty">{{ selected.specialty || 'General Practice' }}</div>
              <div class="id-card-field"><span>PRC License:</span> {{ selected.license_number || 'N/A' }}</div>
              <div class="id-card-field"><span>Member ID:</span> {{ selected.id_number }}</div>
              <div class="id-card-field"><span>Email:</span> {{ selected.email }}</div>
              <div class="id-card-field"><span>Status:</span>
                <span class="id-active-badge">ACTIVE MEMBER</span>
              </div>
            </div>
          </div>
          <!-- Card Footer -->
          <div class="id-card-footer">
            <div class="id-card-seal"><i class="bi bi-patch-check-fill"></i> Verified</div>
            <div class="id-card-bar">{{ selected.id_number }}</div>
          </div>
        </div>
        <button class="did-preview-btn" (click)="openPreview(selected)">
          <i class="bi bi-eye"></i> Preview Full ID
        </button>
      </div>

      <!-- Actions -->
      <div class="did-detail-actions" *ngIf="selected.status==='pending'">
        <button class="did-btn-approve" (click)="approve(selected)" [disabled]="isSubmitting">
          <i class="bi bi-check-lg"></i> Approve & Generate ID
        </button>
        <button class="did-btn-reject" (click)="openReject(selected)" [disabled]="isSubmitting">
          <i class="bi bi-x-lg"></i> Reject
        </button>
      </div>
    </div>

    <ng-template #noSelect>
      <div class="did-no-select">
        <i class="bi bi-credit-card-2-front"></i>
        <p>Select a request to review</p>
      </div>
    </ng-template>
  </div>
</div>

<!-- \u2500\u2500 Reject Modal \u2500\u2500 -->
<div class="did-modal-overlay" *ngIf="showRejectModal" (click)="closeRejectModal()">
  <div class="did-modal" (click)="$event.stopPropagation()">
    <div class="did-modal-header">
      <i class="bi bi-x-circle-fill"></i>
      <h3>Reject Digital ID Request</h3>
    </div>
    <div class="did-modal-body">
      <p>Provide a reason for rejecting <strong>{{ selected ? getFullName(selected) : '' }}</strong>'s request:</p>
      <textarea [(ngModel)]="rejectReason" rows="4" placeholder="e.g. Incomplete information, invalid PRC license\u2026"
                class="did-reject-textarea"></textarea>
    </div>
    <div class="did-modal-footer">
      <button class="btn-cancel" (click)="closeRejectModal()">Cancel</button>
      <button class="btn-reject-confirm" (click)="confirmReject()"
              [disabled]="!rejectReason.trim() || isSubmitting">
        <i class="bi bi-x-lg"></i> Confirm Reject
      </button>
    </div>
  </div>
</div>

<!-- \u2500\u2500 History Modal \u2500\u2500 -->
<div class="did-modal-overlay did-history-overlay" *ngIf="showHistory" (click)="closeHistory()">
  <div class="did-history-modal" (click)="$event.stopPropagation()">

    <!-- Modal Header -->
    <div class="did-history-header">
      <div class="did-history-header-left">
        <div class="did-history-icon"><i class="bi bi-clock-history"></i></div>
        <div>
          <h2>Digital ID History</h2>
          <p>Complete log of approvals, rejections, and renewals</p>
        </div>
      </div>
      <div class="did-history-header-actions">
        <button class="did-history-refresh" (click)="refreshHistory()" title="Refresh">
          <i class="bi bi-arrow-clockwise"></i>
        </button>
        <button class="did-history-close" (click)="closeHistory()">
          <i class="bi bi-x-lg"></i>
        </button>
      </div>
    </div>

    <!-- Summary Chips -->
    <div class="did-history-summary">
      <div class="did-hs-chip approved-chip"
           [class.active]="historyFilter==='approved'"
           (click)="historyFilter = historyFilter==='approved' ? 'all' : 'approved'">
        <i class="bi bi-check-circle-fill"></i>
        <span class="did-hs-num">{{ historyApprovedCount }}</span>
        <span class="did-hs-lbl">Approved</span>
      </div>
      <div class="did-hs-chip rejected-chip"
           [class.active]="historyFilter==='rejected'"
           (click)="historyFilter = historyFilter==='rejected' ? 'all' : 'rejected'">
        <i class="bi bi-x-circle-fill"></i>
        <span class="did-hs-num">{{ historyRejectedCount }}</span>
        <span class="did-hs-lbl">Rejected</span>
      </div>
      <div class="did-hs-chip renewed-chip"
           [class.active]="historyFilter==='renewed'"
           (click)="historyFilter = historyFilter==='renewed' ? 'all' : 'renewed'">
        <i class="bi bi-arrow-repeat"></i>
        <span class="did-hs-num">{{ historyRenewedCount }}</span>
        <span class="did-hs-lbl">Renewed</span>
      </div>
    </div>

    <!-- Search -->
    <div class="did-history-search-wrap">
      <i class="bi bi-search"></i>
      <input type="text" placeholder="Search by name, email, ID number, license\u2026"
             [(ngModel)]="historySearch" class="did-history-search" />
      <button *ngIf="historySearch" class="did-hs-clear" (click)="historySearch=''">
        <i class="bi bi-x"></i>
      </button>
    </div>

    <!-- Loading -->
    <div *ngIf="historyLoading" class="did-history-loading">
      <div class="spinner-border text-primary" role="status"></div>
      <span>Loading history\u2026</span>
    </div>

    <!-- Empty -->
    <div *ngIf="!historyLoading && filteredHistoryRecords.length === 0" class="did-history-empty">
      <i class="bi bi-journal-x"></i>
      <p>No history records found</p>
    </div>

    <!-- Timeline List -->
    <div class="did-history-list" *ngIf="!historyLoading && filteredHistoryRecords.length > 0">
      <div *ngFor="let r of filteredHistoryRecords; let i = index"
           class="did-history-item"
           [class.item-approved]="r.status==='approved' && !r._isRenewal"
           [class.item-rejected]="r.status==='rejected'"
           [class.item-renewed]="r._isRenewal">

        <!-- Timeline dot -->
        <div class="did-ht-dot">
          <i class="bi"
             [class.bi-check-circle-fill]="r.status==='approved' && !r._isRenewal"
             [class.bi-x-circle-fill]="r.status==='rejected'"
             [class.bi-arrow-repeat]="r._isRenewal"></i>
        </div>
        <div class="did-ht-line" *ngIf="i < filteredHistoryRecords.length - 1"></div>

        <!-- Card -->
        <div class="did-history-card">
          <!-- Avatar + Name -->
          <div class="did-hc-avatar">
            <img *ngIf="getAvatar(r)" [src]="getAvatar(r)" alt="" />
            <span *ngIf="!getAvatar(r)">{{ getInitials(r) }}</span>
          </div>
          <div class="did-hc-body">
            <div class="did-hc-top">
              <span class="did-hc-name">{{ getFullName(r) }}</span>
              <span class="did-hc-action" [class]="getHistoryActionClass(r)">
                <i class="bi"
                   [class.bi-check-lg]="r.status==='approved' && !r._isRenewal"
                   [class.bi-x-lg]="r.status==='rejected'"
                   [class.bi-arrow-repeat]="r._isRenewal"></i>
                {{ getHistoryActionLabel(r) }}
              </span>
            </div>
            <div class="did-hc-meta">
              <span class="did-hc-specialty">{{ r.specialty || 'General Practice' }}</span>
              <span class="did-hc-sep">\xB7</span>
              <span class="did-hc-email"><i class="bi bi-envelope"></i> {{ r.email }}</span>
              <ng-container *ngIf="r.license_number">
                <span class="did-hc-sep">\xB7</span>
                <span class="did-hc-lic"><i class="bi bi-award"></i> {{ r.license_number }}</span>
              </ng-container>
            </div>
            <div class="did-hc-details">
              <ng-container *ngIf="r.id_number">
                <span class="did-hc-id"><i class="bi bi-credit-card"></i> {{ r.id_number }}</span>
              </ng-container>
              <ng-container *ngIf="r.valid_from && r.valid_until">
                <span class="did-hc-validity">
                  <i class="bi bi-calendar-range"></i>
                  {{ r.valid_from | date:'MMM d, yyyy' }} \u2014 {{ r.valid_until | date:'MMM d, yyyy' }}
                </span>
              </ng-container>
              <ng-container *ngIf="r.reject_reason">
                <span class="did-hc-reason"><i class="bi bi-chat-left-text"></i> {{ r.reject_reason }}</span>
              </ng-container>
            </div>
          </div>
          <div class="did-hc-date">
            <span>{{ (r.reviewed_at || r.requested_at) | date:'MMM d, yyyy' }}</span>
            <span class="did-hc-time">{{ (r.reviewed_at || r.requested_at) | date:'h:mm a' }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <div class="did-history-footer" *ngIf="!historyLoading">
      <span>{{ filteredHistoryRecords.length }} record{{ filteredHistoryRecords.length !== 1 ? 's' : '' }}</span>
      <button class="did-history-close-btn" (click)="closeHistory()">
        <i class="bi bi-x-lg"></i> Close
      </button>
    </div>
  </div>
</div>

<!-- \u2500\u2500 Full Preview Modal \u2500\u2500 -->
<div class="did-modal-overlay" *ngIf="showPreview && previewReq" (click)="closePreview()">
  <div class="did-preview-modal" (click)="$event.stopPropagation()">
    <button class="did-preview-close" (click)="closePreview()"><i class="bi bi-x-lg"></i></button>
    <div class="did-id-card large">
      <div class="id-card-header">
        <div class="id-card-org">
          <span class="id-org-short">PMS</span>
          <div>
            <div class="id-org-name">Pampanga Medical Society</div>
            <div class="id-org-sub">Digital Membership ID</div>
          </div>
        </div>
        <div class="id-card-validity">Valid until {{ previewReq.valid_until | date:'MM/yyyy' }}</div>
      </div>
      <div class="id-card-body">
        <div class="id-card-photo">
          <img *ngIf="getAvatar(previewReq)" [src]="getAvatar(previewReq)" alt="" />
          <span *ngIf="!getAvatar(previewReq)" class="id-photo-initials">{{ getInitials(previewReq) }}</span>
        </div>
        <div class="id-card-data">
          <div class="id-card-name">{{ getFullName(previewReq) }}, M.D.</div>
          <div class="id-card-specialty">{{ previewReq.specialty || 'General Practice' }}</div>
          <div class="id-card-field"><span>PRC License:</span> {{ previewReq.license_number || 'N/A' }}</div>
          <div class="id-card-field"><span>Member ID:</span> {{ previewReq.id_number }}</div>
          <div class="id-card-field"><span>Email:</span> {{ previewReq.email }}</div>
          <div class="id-card-field"><span>Status:</span> <span class="id-active-badge">ACTIVE MEMBER</span></div>
        </div>
      </div>
      <div class="id-card-footer">
        <div class="id-card-seal"><i class="bi bi-patch-check-fill"></i> Verified</div>
        <div class="id-card-bar">{{ previewReq.id_number }}</div>
      </div>
    </div>
  </div>
</div>
`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/admin/digital-id/digital-id.component.scss */\n.did-page {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.did-page {\n  max-width: 1600px;\n  margin: 0 auto;\n  padding: 28px 32px;\n  min-height: 100vh;\n  background: var(--bg);\n  color: var(--text-dark);\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n}\n@media (max-width: 1024px) {\n  .did-page {\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 768px) {\n  .did-page {\n    padding: 16px;\n  }\n}\n.did-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 20px;\n  margin-bottom: 28px;\n  flex-wrap: wrap;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: var(--r-xl);\n  padding: 20px 28px;\n  color: white;\n  box-shadow: var(--shadow-sm);\n}\n.did-header-left {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.did-header-icon {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n  background: rgba(255, 255, 255, 0.15);\n  backdrop-filter: blur(4px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 24px;\n  color: white;\n  flex-shrink: 0;\n}\n.did-title {\n  font-size: 1.5rem;\n  font-weight: 800;\n  margin: 0 0 2px;\n  color: white;\n  letter-spacing: -0.3px;\n}\n.did-subtitle {\n  font-size: 0.85rem;\n  margin: 0;\n  opacity: 0.85;\n  font-weight: 500;\n  color: white;\n}\n.did-stats-row {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.did-stat {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 10px 20px;\n  border-radius: var(--r);\n  background: rgba(255, 255, 255, 0.12);\n  backdrop-filter: blur(4px);\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  transition: var(--t);\n  cursor: pointer;\n  min-width: 85px;\n}\n.did-stat:hover {\n  transform: translateY(-2px);\n  background: rgba(255, 255, 255, 0.2);\n}\n.did-stat-num {\n  font-size: 1.5rem;\n  font-weight: 800;\n  line-height: 1;\n}\n.did-stat.pending .did-stat-num {\n  color: #FDE047;\n}\n.did-stat.approved .did-stat-num {\n  color: #4ADE80;\n}\n.did-stat.rejected .did-stat-num {\n  color: #FCA5A5;\n}\n.did-stat-lbl {\n  font-size: 0.72rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n  margin-top: 4px;\n  color: rgba(255, 255, 255, 0.8);\n}\n.did-filters {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 12px 20px;\n  box-shadow: var(--shadow-sm);\n}\n.did-search-wrap {\n  position: relative;\n  flex: 1;\n  min-width: 220px;\n}\n.did-search-wrap i {\n  position: absolute;\n  left: 12px;\n  top: 50%;\n  transform: translateY(-50%);\n  color: var(--text-muted);\n  font-size: 14px;\n}\n.did-search {\n  width: 100%;\n  padding: 10px 12px 10px 36px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  color: var(--text-dark);\n  font-size: 0.875rem;\n  font-weight: 500;\n  outline: none;\n  transition: var(--t);\n}\n.did-search:focus {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.did-search::placeholder {\n  color: var(--text-muted);\n}\n.did-filter-btns {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.did-fbtn {\n  padding: 8px 16px;\n  border-radius: var(--r);\n  border: 1px solid var(--border);\n  background: var(--card);\n  color: var(--text-medium);\n  font-size: 0.82rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n}\n.did-fbtn:hover {\n  border-color: var(--accent);\n  color: var(--primary);\n  background: var(--accent-light);\n}\n.did-fbtn.active {\n  border-color: var(--primary);\n  background: var(--primary);\n  color: white;\n}\n.did-fbtn.pending-btn.active {\n  border-color: var(--warning);\n  background: var(--warning);\n}\n.did-fbtn.approved-btn.active {\n  border-color: var(--success);\n  background: var(--success);\n}\n.did-fbtn.rejected-btn.active {\n  border-color: var(--danger);\n  background: var(--danger);\n}\n.did-loading,\n.did-empty {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 48px 20px;\n  justify-content: center;\n  color: var(--text-muted);\n  background: var(--card);\n  border-radius: var(--r-lg);\n  border: 1px solid var(--border);\n}\n.did-empty i {\n  font-size: 3rem;\n  display: block;\n  margin-bottom: 12px;\n  opacity: 0.5;\n}\n.did-layout {\n  display: grid;\n  grid-template-columns: 340px 1fr;\n  gap: 24px;\n  align-items: start;\n}\n@media (max-width: 900px) {\n  .did-layout {\n    grid-template-columns: 1fr;\n  }\n}\n.did-list {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.did-list:hover {\n  box-shadow: var(--shadow-md);\n}\n.did-list-item {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 16px 20px;\n  cursor: pointer;\n  border-bottom: 1px solid var(--border);\n  transition: var(--t);\n}\n.did-list-item:last-child {\n  border-bottom: none;\n}\n.did-list-item:hover {\n  background: var(--accent-light);\n}\n.did-list-item.active {\n  background: var(--accent-light);\n  border-left: 3px solid var(--primary);\n}\n.did-list-item.status-pending {\n  border-left: 3px solid var(--warning);\n}\n.did-list-item.status-approved {\n  border-left: 3px solid var(--success);\n}\n.did-list-item.status-rejected {\n  border-left: 3px solid var(--danger);\n}\n.did-item-avatar {\n  width: 44px;\n  height: 44px;\n  border-radius: 50%;\n  flex-shrink: 0;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.9rem;\n  font-weight: 800;\n  color: white;\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n}\n.did-item-avatar img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.did-item-info {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.did-item-name {\n  font-size: 0.9rem;\n  font-weight: 800;\n  color: var(--text-dark);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.did-item-sub,\n.did-item-date {\n  font-size: 0.75rem;\n  font-weight: 500;\n  color: var(--text-medium);\n}\n.did-item-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 4px 12px;\n  border-radius: 20px;\n  font-size: 0.72rem;\n  font-weight: 800;\n  white-space: nowrap;\n}\n.did-item-badge.badge-pending {\n  background: rgba(217, 119, 6, 0.1);\n  color: #92400E;\n}\n.did-item-badge.badge-approved {\n  background: rgba(22, 163, 74, 0.1);\n  color: #065F46;\n}\n.did-item-badge.badge-rejected {\n  background: rgba(220, 38, 38, 0.1);\n  color: #991B1B;\n}\n.did-pagination {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n  padding: 14px 16px;\n  border-top: 1px solid var(--border);\n  font-size: 0.82rem;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.pg-btn {\n  width: 32px;\n  height: 32px;\n  border-radius: 8px;\n  border: 1px solid var(--border);\n  background: var(--card);\n  color: var(--text-medium);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n}\n.pg-btn:hover:not(:disabled) {\n  border-color: var(--accent);\n  color: var(--accent);\n  background: var(--accent-light);\n}\n.pg-btn:disabled {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n.did-detail,\n.did-no-select {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 24px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.did-detail:hover,\n.did-no-select:hover {\n  box-shadow: var(--shadow-md);\n}\n.did-no-select {\n  text-align: center;\n  padding: 60px 20px;\n  color: var(--text-muted);\n}\n.did-no-select i {\n  font-size: 3rem;\n  opacity: 0.5;\n  margin-bottom: 12px;\n  display: block;\n}\n.did-detail-card {\n  display: flex;\n  align-items: flex-start;\n  gap: 18px;\n  padding: 18px;\n  background: var(--bg);\n  border-radius: var(--r);\n  border: 1px solid var(--border);\n  margin-bottom: 24px;\n  transition: var(--t);\n}\n.did-detail-card:hover {\n  border-color: var(--accent);\n}\n.did-dc-avatar {\n  width: 64px;\n  height: 64px;\n  border-radius: 50%;\n  flex-shrink: 0;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.1rem;\n  font-weight: 800;\n  color: white;\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n}\n.did-dc-avatar img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.did-dc-info {\n  flex: 1;\n}\n.did-dc-info h2 {\n  font-size: 1.1rem;\n  font-weight: 800;\n  margin: 0 0 4px;\n  color: var(--text-dark);\n}\n.did-dc-info p {\n  margin: 0;\n  font-size: 0.8rem;\n  font-weight: 500;\n  color: var(--text-medium);\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.did-dc-specialty {\n  color: var(--accent) !important;\n  font-weight: 700;\n  margin-bottom: 6px !important;\n}\n.did-dc-status {\n  padding: 6px 14px;\n  border-radius: 30px;\n  font-size: 0.8rem;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.did-dc-status.status-pending {\n  background: rgba(217, 119, 6, 0.1);\n  color: #92400E;\n  border: 1px solid rgba(217, 119, 6, 0.2);\n}\n.did-dc-status.status-approved {\n  background: rgba(22, 163, 74, 0.1);\n  color: #065F46;\n  border: 1px solid rgba(22, 163, 74, 0.2);\n}\n.did-dc-status.status-rejected {\n  background: rgba(220, 38, 38, 0.1);\n  color: #991B1B;\n  border: 1px solid rgba(220, 38, 38, 0.2);\n}\n.did-detail-meta {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n  margin-bottom: 24px;\n}\n@media (max-width: 600px) {\n  .did-detail-meta {\n    grid-template-columns: 1fr;\n  }\n}\n.meta-item {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  padding: 12px 16px;\n  background: var(--bg);\n  border-radius: var(--r);\n  border: 1px solid var(--border);\n  transition: var(--t);\n}\n.meta-item:hover {\n  border-color: var(--accent);\n}\n.meta-lbl {\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n}\n.meta-val {\n  font-size: 0.85rem;\n  font-weight: 600;\n  color: var(--text-dark);\n}\n.id-number {\n  font-family: "Courier New", monospace;\n  color: var(--accent);\n  font-weight: 700;\n}\n.reject-reason {\n  color: var(--danger);\n  font-style: italic;\n}\n.did-detail-actions {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n  margin-top: 24px;\n  padding-top: 24px;\n  border-top: 1px solid var(--border);\n}\n.did-btn-approve {\n  flex: 1;\n  padding: 12px 20px;\n  border-radius: var(--r);\n  border: none;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  font-weight: 800;\n  font-size: 0.9rem;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.did-btn-approve:hover:not(:disabled) {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n}\n.did-btn-approve:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.did-btn-reject {\n  flex: 1;\n  padding: 12px 20px;\n  border-radius: var(--r);\n  border: 1.5px solid var(--danger);\n  background: transparent;\n  color: var(--danger);\n  font-weight: 800;\n  font-size: 0.9rem;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  transition: var(--t);\n}\n.did-btn-reject:hover:not(:disabled) {\n  background: rgba(220, 38, 38, 0.08);\n  transform: translateY(-1px);\n}\n.did-btn-reject:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.did-id-preview-wrap {\n  margin-top: 24px;\n  padding-top: 24px;\n  border-top: 1px solid var(--border);\n}\n.did-id-card {\n  border-radius: 16px;\n  overflow: hidden;\n  background:\n    linear-gradient(\n      145deg,\n      #FFFFFF,\n      #F8FBF9);\n  border: 1px solid var(--border);\n  box-shadow: var(--shadow-md);\n  margin-bottom: 16px;\n  transition: var(--t);\n}\n.did-id-card:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-lg);\n}\n.id-card-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 14px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-bottom: 1px solid rgba(255, 255, 255, 0.1);\n}\n.id-card-org {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.id-org-short {\n  font-size: 1.4rem;\n  font-weight: 900;\n  color: rgba(255, 255, 255, 0.9);\n  letter-spacing: 1px;\n}\n.id-org-name {\n  font-size: 0.82rem;\n  font-weight: 800;\n  color: white;\n}\n.id-org-sub {\n  font-size: 0.68rem;\n  font-weight: 600;\n  color: rgba(255, 255, 255, 0.7);\n  text-transform: uppercase;\n}\n.id-card-validity {\n  font-size: 0.72rem;\n  font-weight: 600;\n  color: rgba(255, 255, 255, 0.8);\n}\n.id-card-body {\n  display: flex;\n  align-items: center;\n  gap: 18px;\n  padding: 20px;\n  flex-wrap: wrap;\n}\n.id-card-photo {\n  width: 72px;\n  height: 72px;\n  border-radius: 50%;\n  flex-shrink: 0;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border: 3px solid var(--accent);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  box-shadow: 0 2px 8px rgba(20, 54, 45, 0.2);\n}\n.id-card-photo img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.id-photo-initials {\n  font-size: 1.4rem;\n  font-weight: 800;\n  color: #fff;\n}\n.id-card-data {\n  flex: 1;\n  min-width: 160px;\n}\n.id-card-name {\n  font-size: 1rem;\n  font-weight: 800;\n  margin-bottom: 2px;\n  color: var(--text-dark);\n}\n.id-card-specialty {\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: var(--accent);\n  margin-bottom: 8px;\n  font-style: italic;\n}\n.id-card-field {\n  font-size: 0.75rem;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin-bottom: 4px;\n}\n.id-card-field span {\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-right: 4px;\n}\n.id-active-badge {\n  display: inline-block;\n  padding: 2px 8px;\n  border-radius: 4px;\n  background: rgba(22, 163, 74, 0.1);\n  color: #065F46;\n  font-size: 0.68rem;\n  font-weight: 800;\n  border: 1px solid rgba(22, 163, 74, 0.2);\n}\n.id-card-footer {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 10px 20px;\n  background: var(--bg);\n  border-top: 1px solid var(--border);\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.id-card-seal {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 0.75rem;\n  font-weight: 700;\n  color: #065F46;\n}\n.id-card-bar {\n  font-family: "Courier New", monospace;\n  font-size: 0.7rem;\n  font-weight: 600;\n  color: var(--text-medium);\n  letter-spacing: 1px;\n}\n.did-preview-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 18px;\n  border-radius: var(--r);\n  background: var(--card);\n  border: 1px solid var(--border);\n  color: var(--primary);\n  font-size: 0.82rem;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n}\n.did-preview-btn:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  transform: translateY(-1px);\n}\n.did-modal-overlay {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.6);\n  backdrop-filter: blur(4px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n  padding: 20px;\n}\n.did-modal {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  width: 100%;\n  max-width: 480px;\n  box-shadow: var(--shadow-lg);\n  overflow: hidden;\n}\n.did-modal-header {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 20px 24px;\n  background: rgba(220, 38, 38, 0.08);\n  border-bottom: 1px solid var(--border);\n}\n.did-modal-header i {\n  font-size: 1.2rem;\n  color: var(--danger);\n}\n.did-modal-header h3 {\n  margin: 0;\n  font-size: 1rem;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.did-modal-body {\n  padding: 20px 24px;\n}\n.did-modal-body p {\n  font-size: 0.9rem;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin-bottom: 14px;\n}\n.did-reject-textarea {\n  width: 100%;\n  padding: 12px;\n  border-radius: var(--r);\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-dark);\n  font-size: 0.875rem;\n  font-weight: 500;\n  resize: vertical;\n  outline: none;\n  font-family: inherit;\n}\n.did-reject-textarea:focus {\n  border-color: var(--danger);\n  box-shadow: 0 0 0 2px rgba(220, 38, 38, 0.1);\n}\n.did-modal-footer {\n  display: flex;\n  gap: 10px;\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  justify-content: flex-end;\n}\n.btn-cancel {\n  padding: 10px 20px;\n  border-radius: var(--r);\n  border: 1px solid var(--border);\n  background: var(--card);\n  color: var(--text-medium);\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-cancel:hover {\n  border-color: var(--text-medium);\n  background: var(--bg);\n}\n.btn-reject-confirm {\n  padding: 10px 20px;\n  border-radius: var(--r);\n  border: none;\n  background:\n    linear-gradient(\n      135deg,\n      var(--danger),\n      #b91c1c);\n  color: white;\n  font-weight: 800;\n  font-size: 0.875rem;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  transition: var(--t);\n}\n.btn-reject-confirm:hover:not(:disabled) {\n  transform: translateY(-1px);\n  box-shadow: 0 4px 12px rgba(220, 38, 38, 0.3);\n}\n.btn-reject-confirm:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.did-preview-modal {\n  background: var(--card);\n  border-radius: 24px;\n  padding: 28px;\n  position: relative;\n  max-width: 540px;\n  width: 100%;\n  box-shadow: var(--shadow-lg);\n}\n.did-preview-close {\n  position: absolute;\n  top: 16px;\n  right: 16px;\n  width: 34px;\n  height: 34px;\n  border-radius: 10px;\n  border: 1px solid var(--border);\n  background: var(--card);\n  color: var(--text-medium);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n}\n.did-preview-close:hover {\n  border-color: var(--danger);\n  color: var(--danger);\n}\n.did-preview-modal .did-id-card {\n  margin-bottom: 0;\n}\n@media (max-width: 768px) {\n  .did-header {\n    flex-direction: column;\n    align-items: stretch;\n    padding: 16px 20px;\n  }\n  .did-header-left {\n    justify-content: space-between;\n  }\n  .did-stats-row {\n    justify-content: center;\n  }\n  .did-detail-card {\n    flex-direction: column;\n    align-items: center;\n    text-align: center;\n  }\n  .did-dc-status {\n    align-self: center;\n  }\n  .id-card-body {\n    flex-direction: column;\n    text-align: center;\n  }\n  .id-card-data {\n    text-align: center;\n  }\n  .id-card-footer {\n    flex-direction: column;\n    text-align: center;\n  }\n  .did-filters {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .did-filter-btns {\n    justify-content: center;\n  }\n}\n.did-page .bi {\n  vertical-align: middle;\n}\n.did-header-right {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.did-history-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 18px;\n  border-radius: var(--r);\n  border: 1.5px solid rgba(255, 255, 255, 0.35);\n  background: rgba(255, 255, 255, 0.12);\n  backdrop-filter: blur(4px);\n  color: white;\n  font-size: 0.85rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n  white-space: nowrap;\n}\n.did-history-btn:hover {\n  background: rgba(255, 255, 255, 0.22);\n  border-color: rgba(255, 255, 255, 0.55);\n  transform: translateY(-1px);\n}\n.did-history-overlay {\n  align-items: stretch;\n  padding: 0;\n  justify-content: flex-end;\n}\n.did-history-modal {\n  background: var(--bg);\n  width: 100%;\n  max-width: 700px;\n  height: 100vh;\n  display: flex;\n  flex-direction: column;\n  box-shadow: -8px 0 40px rgba(0, 0, 0, 0.18);\n  overflow: hidden;\n  animation: slideInRight 250ms ease;\n}\n@keyframes slideInRight {\n  from {\n    transform: translateX(100%);\n    opacity: 0;\n  }\n  to {\n    transform: translateX(0);\n    opacity: 1;\n  }\n}\n.did-history-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  padding: 20px 24px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  flex-shrink: 0;\n}\n.did-history-header-left {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.did-history-icon {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  background: rgba(255, 255, 255, 0.15);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.3rem;\n  flex-shrink: 0;\n}\n.did-history-header h2 {\n  font-size: 1.2rem;\n  font-weight: 800;\n  margin: 0 0 2px;\n  color: white;\n}\n.did-history-header p {\n  font-size: 0.78rem;\n  margin: 0;\n  color: rgba(255, 255, 255, 0.75);\n  font-weight: 500;\n}\n.did-history-header-actions {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.did-history-refresh,\n.did-history-close {\n  width: 36px;\n  height: 36px;\n  border-radius: 10px;\n  border: 1px solid rgba(255, 255, 255, 0.25);\n  background: rgba(255, 255, 255, 0.12);\n  color: white;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.9rem;\n  transition: var(--t);\n}\n.did-history-refresh:hover,\n.did-history-close:hover {\n  background: rgba(255, 255, 255, 0.25);\n  border-color: rgba(255, 255, 255, 0.5);\n}\n.did-history-summary {\n  display: flex;\n  gap: 10px;\n  padding: 16px 24px;\n  background: var(--card);\n  border-bottom: 1px solid var(--border);\n  flex-shrink: 0;\n  flex-wrap: wrap;\n}\n.did-hs-chip {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 16px;\n  border-radius: var(--r);\n  border: 1.5px solid var(--border);\n  background: var(--bg);\n  cursor: pointer;\n  transition: var(--t);\n  font-weight: 700;\n  font-size: 0.82rem;\n}\n.did-hs-chip:hover {\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-sm);\n}\n.did-hs-chip i {\n  font-size: 1rem;\n}\n.did-hs-num {\n  font-size: 1.1rem;\n  font-weight: 800;\n}\n.did-hs-lbl {\n  font-size: 0.78rem;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.did-hs-chip.approved-chip {\n  color: #065F46;\n  border-color: rgba(22, 163, 74, 0.25);\n}\n.did-hs-chip.approved-chip:hover,\n.did-hs-chip.approved-chip.active {\n  background: rgba(22, 163, 74, 0.1);\n  border-color: rgba(22, 163, 74, 0.4);\n}\n.did-hs-chip.rejected-chip {\n  color: #991B1B;\n  border-color: rgba(220, 38, 38, 0.25);\n}\n.did-hs-chip.rejected-chip:hover,\n.did-hs-chip.rejected-chip.active {\n  background: rgba(220, 38, 38, 0.08);\n  border-color: rgba(220, 38, 38, 0.4);\n}\n.did-hs-chip.renewed-chip {\n  color: #1D4ED8;\n  border-color: rgba(59, 130, 246, 0.25);\n}\n.did-hs-chip.renewed-chip:hover,\n.did-hs-chip.renewed-chip.active {\n  background: rgba(59, 130, 246, 0.08);\n  border-color: rgba(59, 130, 246, 0.4);\n}\n.did-history-search-wrap {\n  position: relative;\n  padding: 14px 24px;\n  background: var(--card);\n  border-bottom: 1px solid var(--border);\n  flex-shrink: 0;\n}\n.did-history-search-wrap > i {\n  position: absolute;\n  left: 36px;\n  top: 50%;\n  transform: translateY(-50%);\n  color: var(--text-muted);\n  font-size: 13px;\n}\n.did-history-search {\n  width: 100%;\n  padding: 10px 36px 10px 36px;\n  border-radius: var(--r);\n  border: 1px solid var(--border);\n  background: var(--bg);\n  color: var(--text-dark);\n  font-size: 0.875rem;\n  font-weight: 500;\n  outline: none;\n  transition: var(--t);\n  box-sizing: border-box;\n}\n.did-history-search:focus {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.did-history-search::placeholder {\n  color: var(--text-muted);\n}\n.did-hs-clear {\n  position: absolute;\n  right: 36px;\n  top: 50%;\n  transform: translateY(-50%);\n  background: none;\n  border: none;\n  color: var(--text-muted);\n  cursor: pointer;\n  font-size: 1rem;\n  display: flex;\n  align-items: center;\n  padding: 2px;\n  border-radius: 4px;\n  transition: var(--t);\n}\n.did-hs-clear:hover {\n  color: var(--text-dark);\n}\n.did-history-loading,\n.did-history-empty {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 10px;\n  padding: 60px 20px;\n  color: var(--text-muted);\n  font-size: 0.9rem;\n  font-weight: 500;\n  text-align: center;\n}\n.did-history-empty i {\n  font-size: 3rem;\n  opacity: 0.4;\n}\n.did-history-list {\n  flex: 1;\n  overflow-y: auto;\n  padding: 20px 24px;\n  display: flex;\n  flex-direction: column;\n  gap: 0;\n}\n.did-history-list::-webkit-scrollbar {\n  width: 6px;\n}\n.did-history-list::-webkit-scrollbar-track {\n  background: transparent;\n}\n.did-history-list::-webkit-scrollbar-thumb {\n  background: var(--border);\n  border-radius: 3px;\n}\n.did-history-item {\n  display: grid;\n  grid-template-columns: 28px 1fr;\n  grid-template-rows: auto 1fr;\n  column-gap: 16px;\n  position: relative;\n}\n.did-ht-dot {\n  grid-column: 1;\n  grid-row: 1;\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.9rem;\n  flex-shrink: 0;\n  z-index: 1;\n  margin-top: 12px;\n}\n.did-history-item.item-approved .did-ht-dot {\n  background: rgba(22, 163, 74, 0.12);\n  color: #16A34A;\n}\n.did-history-item.item-rejected .did-ht-dot {\n  background: rgba(220, 38, 38, 0.1);\n  color: #DC2626;\n}\n.did-history-item.item-renewed .did-ht-dot {\n  background: rgba(59, 130, 246, 0.1);\n  color: #2563EB;\n}\n.did-ht-line {\n  grid-column: 1;\n  grid-row: 2;\n  width: 2px;\n  min-height: 16px;\n  background: var(--border);\n  margin: 0 auto;\n  border-radius: 1px;\n}\n.did-history-card {\n  grid-column: 2;\n  grid-row: 1/3;\n  display: flex;\n  align-items: flex-start;\n  gap: 14px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  padding: 14px 16px;\n  margin-bottom: 10px;\n  transition: var(--t);\n}\n.did-history-card:hover {\n  border-color: var(--accent);\n  box-shadow: var(--shadow-sm);\n  transform: translateX(2px);\n}\n.did-history-item.item-approved .did-history-card {\n  border-left: 3px solid #16A34A;\n}\n.did-history-item.item-rejected .did-history-card {\n  border-left: 3px solid #DC2626;\n}\n.did-history-item.item-renewed .did-history-card {\n  border-left: 3px solid #2563EB;\n}\n.did-hc-avatar {\n  width: 42px;\n  height: 42px;\n  border-radius: 50%;\n  flex-shrink: 0;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.85rem;\n  font-weight: 800;\n  color: white;\n  overflow: hidden;\n}\n.did-hc-avatar img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.did-hc-body {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n.did-hc-top {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.did-hc-name {\n  font-size: 0.9rem;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.did-hc-action {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.action-approved {\n  background: rgba(22, 163, 74, 0.1);\n  color: #065F46;\n}\n.action-rejected {\n  background: rgba(220, 38, 38, 0.1);\n  color: #991B1B;\n}\n.action-renewed {\n  background: rgba(59, 130, 246, 0.1);\n  color: #1D4ED8;\n}\n.did-hc-meta {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-wrap: wrap;\n  font-size: 0.75rem;\n  color: var(--text-medium);\n  font-weight: 500;\n}\n.did-hc-sep {\n  color: var(--border);\n}\n.did-hc-details {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-wrap: wrap;\n  font-size: 0.75rem;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.did-hc-id {\n  font-family: "Courier New", monospace;\n  color: var(--accent);\n}\n.did-hc-validity {\n  color: var(--text-medium);\n}\n.did-hc-reason {\n  color: #991B1B;\n  font-style: italic;\n  max-width: 260px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.did-hc-date {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 3px;\n  flex-shrink: 0;\n  font-size: 0.75rem;\n  font-weight: 700;\n  color: var(--text-medium);\n  white-space: nowrap;\n}\n.did-hc-time {\n  font-size: 0.68rem;\n  font-weight: 500;\n  color: var(--text-muted);\n}\n.did-history-footer {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 14px 24px;\n  border-top: 1px solid var(--border);\n  background: var(--card);\n  flex-shrink: 0;\n  font-size: 0.82rem;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.did-history-close-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 18px;\n  border-radius: var(--r);\n  border: 1px solid var(--border);\n  background: var(--card);\n  color: var(--text-dark);\n  font-size: 0.82rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n}\n.did-history-close-btn:hover {\n  background: var(--bg);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n@media (max-width: 700px) {\n  .did-history-modal {\n    max-width: 100%;\n  }\n  .did-history-overlay {\n    justify-content: stretch;\n  }\n  .did-history-card {\n    flex-wrap: wrap;\n  }\n  .did-hc-date {\n    flex-direction: row;\n    gap: 6px;\n    align-self: flex-start;\n  }\n}\n/*# sourceMappingURL=digital-id.component.css.map */\n'] }]
  }], () => [{ type: ApiService }, { type: ToastService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminDigitalIdComponent, { className: "AdminDigitalIdComponent", filePath: "app/pages/admin/digital-id/digital-id.component.ts", lineNumber: 41 });
})();
export {
  AdminDigitalIdComponent
};
//# sourceMappingURL=chunk-NIUZDQ7V.js.map
