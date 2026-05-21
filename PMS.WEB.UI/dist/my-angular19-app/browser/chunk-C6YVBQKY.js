import {
  MEDICAL_SPECIALTIES,
  MembersService
} from "./chunk-QDLNBDC6.js";
import "./chunk-RE6FPQOA.js";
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
  MinValidator,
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
  NgForOf,
  NgIf,
  TitleCasePipe,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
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
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-NHDL425O.js";
import {
  __spreadValues
} from "./chunk-YP43Q66R.js";

// src/app/pages/admin/members/member-detail/member-detail.component.ts
function MemberDetailComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275element(1, "div", 12);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Loading member profile\u2026");
    \u0275\u0275elementEnd()();
  }
}
function MemberDetailComponent_div_12_img_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 54);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx_r0.member.photo_url, \u0275\u0275sanitizeUrl);
  }
}
function MemberDetailComponent_div_12_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 55);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ctx_r0.member.first_name == null ? null : ctx_r0.member.first_name[0], "", ctx_r0.member.last_name == null ? null : ctx_r0.member.last_name[0], " ");
  }
}
function MemberDetailComponent_div_12_div_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 56)(1, "div", 34);
    \u0275\u0275element(2, "i", 57);
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "Profile Information");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 58);
    \u0275\u0275listener("click", function MemberDetailComponent_div_12_div_25_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.enterEdit());
    });
    \u0275\u0275element(6, "i", 59);
    \u0275\u0275text(7, " Edit ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 60)(9, "div", 61)(10, "span", 62);
    \u0275\u0275element(11, "i", 63);
    \u0275\u0275text(12, " Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 64);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 61)(16, "span", 62);
    \u0275\u0275element(17, "i", 65);
    \u0275\u0275text(18, " Phone");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span", 64);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 61)(22, "span", 62);
    \u0275\u0275element(23, "i", 66);
    \u0275\u0275text(24, " License #");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span", 64);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 61)(28, "span", 62);
    \u0275\u0275element(29, "i", 67);
    \u0275\u0275text(30, " Specialty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "span", 64);
    \u0275\u0275text(32);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 68)(34, "span", 62);
    \u0275\u0275element(35, "i", 69);
    \u0275\u0275text(36, " Address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "span", 64);
    \u0275\u0275text(38);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "div", 61)(40, "span", 62);
    \u0275\u0275element(41, "i", 70);
    \u0275\u0275text(42, " Member Since");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "span", 64);
    \u0275\u0275text(44);
    \u0275\u0275pipe(45, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "div", 61)(47, "span", 62);
    \u0275\u0275element(48, "i", 71);
    \u0275\u0275text(49, " Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "span", 64);
    \u0275\u0275text(51);
    \u0275\u0275pipe(52, "titlecase");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(14);
    \u0275\u0275textInterpolate(ctx_r0.member.email);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.member.phone_number || "\u2014");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.member.license_number || "\u2014");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.member.specialty || "\u2014");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.member.address || "\u2014");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(45, 7, ctx_r0.member.created_at, "MMM d, y"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(52, 10, ctx_r0.member.status));
  }
}
function MemberDetailComponent_div_12_div_26_option_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 91);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r4 = ctx.$implicit;
    \u0275\u0275property("value", s_r4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r4);
  }
}
function MemberDetailComponent_div_12_div_26_span_67_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 92);
    \u0275\u0275text(2, " Save Changes");
    \u0275\u0275elementEnd();
  }
}
function MemberDetailComponent_div_12_div_26_span_68_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 93);
    \u0275\u0275text(2, " Saving\u2026");
    \u0275\u0275elementEnd();
  }
}
function MemberDetailComponent_div_12_div_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 56)(1, "div", 34);
    \u0275\u0275element(2, "i", 59);
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "Edit Profile");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 72)(6, "div", 73)(7, "div", 74)(8, "label", 75);
    \u0275\u0275text(9, "First Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "input", 76);
    \u0275\u0275twoWayListener("ngModelChange", function MemberDetailComponent_div_12_div_26_Template_input_ngModelChange_10_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.form.first_name, $event) || (ctx_r0.form.first_name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 74)(12, "label", 75);
    \u0275\u0275text(13, "Middle Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "input", 77);
    \u0275\u0275twoWayListener("ngModelChange", function MemberDetailComponent_div_12_div_26_Template_input_ngModelChange_14_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.form.middle_name, $event) || (ctx_r0.form.middle_name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "div", 73)(16, "div", 74)(17, "label", 75);
    \u0275\u0275text(18, "Last Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "input", 76);
    \u0275\u0275twoWayListener("ngModelChange", function MemberDetailComponent_div_12_div_26_Template_input_ngModelChange_19_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.form.last_name, $event) || (ctx_r0.form.last_name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 74)(21, "label", 75);
    \u0275\u0275text(22, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "input", 78);
    \u0275\u0275twoWayListener("ngModelChange", function MemberDetailComponent_div_12_div_26_Template_input_ngModelChange_23_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.form.email, $event) || (ctx_r0.form.email = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(24, "div", 73)(25, "div", 74)(26, "label", 75);
    \u0275\u0275text(27, "Phone Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "input", 76);
    \u0275\u0275twoWayListener("ngModelChange", function MemberDetailComponent_div_12_div_26_Template_input_ngModelChange_28_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.form.phone_number, $event) || (ctx_r0.form.phone_number = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div", 74)(30, "label", 75);
    \u0275\u0275text(31, "License Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "input", 76);
    \u0275\u0275twoWayListener("ngModelChange", function MemberDetailComponent_div_12_div_26_Template_input_ngModelChange_32_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.form.license_number, $event) || (ctx_r0.form.license_number = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(33, "div", 73)(34, "div", 74)(35, "label", 75);
    \u0275\u0275text(36, "Specialty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "select", 79);
    \u0275\u0275twoWayListener("ngModelChange", function MemberDetailComponent_div_12_div_26_Template_select_ngModelChange_37_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.form.specialty, $event) || (ctx_r0.form.specialty = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(38, "option", 80);
    \u0275\u0275text(39, "Select specialty");
    \u0275\u0275elementEnd();
    \u0275\u0275template(40, MemberDetailComponent_div_12_div_26_option_40_Template, 2, 2, "option", 81);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "div", 74)(42, "label", 75);
    \u0275\u0275text(43, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "select", 79);
    \u0275\u0275twoWayListener("ngModelChange", function MemberDetailComponent_div_12_div_26_Template_select_ngModelChange_44_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.form.status, $event) || (ctx_r0.form.status = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(45, "option", 82);
    \u0275\u0275text(46, "Active");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "option", 83);
    \u0275\u0275text(48, "Inactive");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(49, "div", 74)(50, "label", 75);
    \u0275\u0275text(51, "Address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "textarea", 84);
    \u0275\u0275twoWayListener("ngModelChange", function MemberDetailComponent_div_12_div_26_Template_textarea_ngModelChange_52_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.form.address, $event) || (ctx_r0.form.address = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(53, "div", 73)(54, "div", 74)(55, "label", 75);
    \u0275\u0275text(56, "CPD Points Earned");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "input", 85);
    \u0275\u0275twoWayListener("ngModelChange", function MemberDetailComponent_div_12_div_26_Template_input_ngModelChange_57_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.form.cpd_points_earned, $event) || (ctx_r0.form.cpd_points_earned = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(58, "div", 74)(59, "label", 75);
    \u0275\u0275text(60, "CPD Points Required");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "input", 85);
    \u0275\u0275twoWayListener("ngModelChange", function MemberDetailComponent_div_12_div_26_Template_input_ngModelChange_61_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.form.cpd_required, $event) || (ctx_r0.form.cpd_required = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(62, "div", 86)(63, "button", 87);
    \u0275\u0275listener("click", function MemberDetailComponent_div_12_div_26_Template_button_click_63_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.cancelEdit());
    });
    \u0275\u0275element(64, "i", 88);
    \u0275\u0275text(65, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "button", 89);
    \u0275\u0275listener("click", function MemberDetailComponent_div_12_div_26_Template_button_click_66_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.save());
    });
    \u0275\u0275template(67, MemberDetailComponent_div_12_div_26_span_67_Template, 3, 0, "span", 90)(68, MemberDetailComponent_div_12_div_26_span_68_Template, 3, 0, "span", 90);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(10);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.first_name);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.middle_name);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.last_name);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.email);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.phone_number);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.license_number);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.specialty);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r0.specialties);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.status);
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.address);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.cpd_points_earned);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.cpd_required);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.isSaving);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r0.isSaving);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.isSaving);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.isSaving);
  }
}
function MemberDetailComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 14)(2, "div", 15);
    \u0275\u0275element(3, "div", 16);
    \u0275\u0275elementStart(4, "div", 17)(5, "div", 18);
    \u0275\u0275template(6, MemberDetailComponent_div_12_img_6_Template, 1, 1, "img", 19)(7, MemberDetailComponent_div_12_div_7_Template, 2, 2, "div", 20);
    \u0275\u0275element(8, "span", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 22)(10, "div", 23)(11, "h2");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 24);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "p", 25);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 26)(18, "span", 27);
    \u0275\u0275element(19, "i", 28);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span", 29);
    \u0275\u0275element(23, "i", 30);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275template(25, MemberDetailComponent_div_12_div_25_Template, 53, 12, "div", 31)(26, MemberDetailComponent_div_12_div_26_Template, 69, 16, "div", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "div", 32)(28, "div", 33)(29, "div", 34);
    \u0275\u0275element(30, "i", 35);
    \u0275\u0275elementStart(31, "h3");
    \u0275\u0275text(32, "CPD Overview");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 36)(34, "div", 37);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(35, "svg", 38);
    \u0275\u0275element(36, "circle", 39)(37, "circle", 40);
    \u0275\u0275elementStart(38, "text", 41);
    \u0275\u0275text(39);
    \u0275\u0275elementEnd()()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(40, "div", 42)(41, "div", 43)(42, "span");
    \u0275\u0275text(43, "Points Earned");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "strong");
    \u0275\u0275text(45);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "div", 43)(47, "span");
    \u0275\u0275text(48, "Required");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "strong");
    \u0275\u0275text(50);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(51, "div", 43)(52, "span");
    \u0275\u0275text(53, "Remaining");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "strong");
    \u0275\u0275text(55);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(56, "div", 44)(57, "div", 45);
    \u0275\u0275element(58, "div", 46);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "div", 47);
    \u0275\u0275text(60);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(61, "div", 33)(62, "div", 34);
    \u0275\u0275element(63, "i", 48);
    \u0275\u0275elementStart(64, "h3");
    \u0275\u0275text(65, "Quick Stats");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(66, "div", 49)(67, "div", 50)(68, "div", 51);
    \u0275\u0275element(69, "i", 52);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(70, "div")(71, "strong");
    \u0275\u0275text(72);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(73, "span");
    \u0275\u0275text(74, "Events Attended");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(75, "div", 50)(76, "div", 51);
    \u0275\u0275element(77, "i", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(78, "div")(79, "strong");
    \u0275\u0275text(80);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(81, "span");
    \u0275\u0275text(82, "Missions Joined");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(83, "div", 50)(84, "div", 51);
    \u0275\u0275element(85, "i", 53);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(86, "div")(87, "strong");
    \u0275\u0275text(88);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(89, "span");
    \u0275\u0275text(90, "Certificates");
    \u0275\u0275elementEnd()()()()()()();
  }
  if (rf & 2) {
    let tmp_29_0;
    let tmp_30_0;
    let tmp_31_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", ctx_r0.member.photo_url);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.member.photo_url);
    \u0275\u0275advance();
    \u0275\u0275classProp("dot-active", ctx_r0.member.status === "active")("dot-inactive", ctx_r0.member.status !== "active");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate3("", ctx_r0.member.first_name, " ", ctx_r0.member.middle_name ? ctx_r0.member.middle_name + " " : "", "", ctx_r0.member.last_name, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.memberId4Digit);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.member.specialty || "No specialty listed");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r0.member.status === "active")("inactive", ctx_r0.member.status !== "active");
    \u0275\u0275advance();
    \u0275\u0275classProp("bi-check-circle-fill", ctx_r0.member.status === "active")("bi-x-circle-fill", ctx_r0.member.status !== "active");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(21, 43, ctx_r0.member.status), " ");
    \u0275\u0275advance(2);
    \u0275\u0275classMap(ctx_r0.healthLabel);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" CPD ", ctx_r0.healthLabel === "on-track" ? "On Track" : ctx_r0.healthLabel === "caution" ? "Caution" : "At Risk", " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.isEditMode);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.isEditMode);
    \u0275\u0275advance(11);
    \u0275\u0275attribute("stroke", ctx_r0.healthLabel === "on-track" ? "#059669" : ctx_r0.healthLabel === "caution" ? "#D97706" : "#DC2626")("stroke-dasharray", 213.6)("stroke-dashoffset", 213.6 - 213.6 * ctx_r0.cpdPct / 100);
    \u0275\u0275advance();
    \u0275\u0275attribute("fill", ctx_r0.healthLabel === "on-track" ? "#059669" : ctx_r0.healthLabel === "caution" ? "#D97706" : "#DC2626");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.cpdPct, "% ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.member.cpd_points_earned || 0);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.member.cpd_required || 0);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.cpdRemaining);
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("width", ctx_r0.cpdPct, "%")("background", ctx_r0.healthLabel === "on-track" ? "#059669" : ctx_r0.healthLabel === "caution" ? "#D97706" : "#DC2626");
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r0.healthLabel);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.healthLabel === "on-track" ? "\u2713 On Track" : ctx_r0.healthLabel === "caution" ? "\u26A0 Needs Attention" : "\u2717 At Risk", " ");
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate((tmp_29_0 = ctx_r0.member.events_attended) !== null && tmp_29_0 !== void 0 ? tmp_29_0 : "\u2014");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate((tmp_30_0 = ctx_r0.member.missions_joined) !== null && tmp_30_0 !== void 0 ? tmp_30_0 : "\u2014");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate((tmp_31_0 = ctx_r0.member.certificates_issued) !== null && tmp_31_0 !== void 0 ? tmp_31_0 : "\u2014");
  }
}
var MemberDetailComponent = class _MemberDetailComponent {
  route;
  router;
  svc;
  toast;
  memberId;
  member = null;
  isLoading = true;
  isSaving = false;
  isEditMode = false;
  form = {};
  specialties = MEDICAL_SPECIALTIES;
  constructor(route, router, svc, toast) {
    this.route = route;
    this.router = router;
    this.svc = svc;
    this.toast = toast;
  }
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get("id");
    if (!id) {
      this.router.navigate(["/admin/members"]);
      return;
    }
    this.memberId = +id;
    this.loadMember();
  }
  loadMember() {
    this.isLoading = true;
    this.svc.getMemberById(this.memberId).subscribe({
      next: (res) => {
        this.member = res.data ?? res;
        this.form = __spreadValues({}, this.member);
        this.isLoading = false;
      },
      error: () => {
        this.toast.show("Failed to load member profile", "danger");
        this.isLoading = false;
        this.router.navigate(["/admin/members"]);
      }
    });
  }
  get memberId4Digit() {
    return `PMS-${String(this.member?.user_id).padStart(4, "0")}`;
  }
  get cpdPct() {
    const req = this.member?.cpd_required || 0;
    const earned = this.member?.cpd_points_earned || 0;
    return req > 0 ? Math.min(100, Math.round(earned / req * 100)) : 0;
  }
  get healthLabel() {
    if (this.cpdPct >= 75)
      return "on-track";
    if (this.cpdPct >= 50)
      return "caution";
    return "at-risk";
  }
  get cpdRemaining() {
    const rem = (this.member?.cpd_required || 0) - (this.member?.cpd_points_earned || 0);
    return Math.max(0, rem);
  }
  enterEdit() {
    this.form = __spreadValues({}, this.member);
    this.isEditMode = true;
  }
  cancelEdit() {
    this.isEditMode = false;
    this.form = __spreadValues({}, this.member);
  }
  save() {
    this.isSaving = true;
    this.svc.updateMember(this.memberId, this.form).subscribe({
      next: () => {
        this.toast.show("Member profile updated", "success");
        this.isEditMode = false;
        this.isSaving = false;
        this.loadMember();
      },
      error: (err) => {
        this.toast.show(err.error?.message || "Failed to update member", "danger");
        this.isSaving = false;
      }
    });
  }
  goBack() {
    this.router.navigate(["/admin/members"]);
  }
  static \u0275fac = function MemberDetailComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MemberDetailComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(MembersService), \u0275\u0275directiveInject(ToastService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MemberDetailComponent, selectors: [["app-member-detail"]], decls: 13, vars: 3, consts: [[1, "detail-page"], [1, "page-header"], [1, "breadcrumb"], [1, "back-btn", 3, "click"], [1, "bi", "bi-arrow-left"], [1, "breadcrumb-trail"], ["routerLink", "/admin/members", 1, "crumb-link"], [1, "bi", "bi-chevron-right", "crumb-sep"], [1, "crumb-current"], ["class", "loading-overlay", 4, "ngIf"], ["class", "detail-layout", 4, "ngIf"], [1, "loading-overlay"], [1, "spinner-ring"], [1, "detail-layout"], [1, "detail-main"], [1, "profile-card"], [1, "profile-banner"], [1, "profile-body"], [1, "avatar-wrap"], ["alt", "photo", "class", "avatar-img", 3, "src", 4, "ngIf"], ["class", "avatar-initials", 4, "ngIf"], [1, "status-dot"], [1, "profile-info"], [1, "profile-name-row"], [1, "member-id-badge"], [1, "specialty"], [1, "profile-badges"], [1, "badge-status"], [1, "bi"], [1, "badge-health"], [1, "bi", "bi-heart-pulse"], ["class", "form-card", 4, "ngIf"], [1, "detail-sidebar"], [1, "stat-card"], [1, "card-section-header"], [1, "bi", "bi-mortarboard-fill"], [1, "cpd-body"], [1, "cpd-ring-wrap"], ["viewBox", "0 0 80 80", 1, "cpd-ring"], ["cx", "40", "cy", "40", "r", "34", "fill", "none", "stroke", "#E2E8E6", "stroke-width", "8"], ["cx", "40", "cy", "40", "r", "34", "fill", "none", "stroke-width", "8", "stroke-linecap", "round", "transform", "rotate(-90 40 40)"], ["x", "40", "y", "44", "text-anchor", "middle", "font-size", "16", "font-weight", "800"], [1, "cpd-stats"], [1, "cpd-stat-row"], [1, "cpd-bar-wrap"], [1, "cpd-bar-track"], [1, "cpd-bar-fill"], [1, "cpd-bar-label"], [1, "bi", "bi-bar-chart-fill"], [1, "quick-stats-body"], [1, "qs-item"], [1, "qs-icon"], [1, "bi", "bi-calendar-event"], [1, "bi", "bi-award"], ["alt", "photo", 1, "avatar-img", 3, "src"], [1, "avatar-initials"], [1, "form-card"], [1, "bi", "bi-person-lines-fill"], [1, "btn-edit-profile", 3, "click"], [1, "bi", "bi-pencil-fill"], [1, "info-grid"], [1, "info-item"], [1, "info-label"], [1, "bi", "bi-envelope"], [1, "info-value"], [1, "bi", "bi-telephone"], [1, "bi", "bi-card-text"], [1, "bi", "bi-hospital"], [1, "info-item", "info-full"], [1, "bi", "bi-geo-alt"], [1, "bi", "bi-calendar-check"], [1, "bi", "bi-activity"], [1, "edit-form-body"], [1, "form-row-2"], [1, "form-group"], [1, "form-label"], ["type", "text", 1, "form-input", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "Optional", 1, "form-input", 3, "ngModelChange", "ngModel"], ["type", "email", 1, "form-input", 3, "ngModelChange", "ngModel"], [1, "form-input", 3, "ngModelChange", "ngModel"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], ["value", "active"], ["value", "inactive"], ["rows", "2", "placeholder", "Full address", 1, "form-textarea", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "0", 1, "form-input", 3, "ngModelChange", "ngModel"], [1, "edit-actions"], [1, "btn-cancel", 3, "click", "disabled"], [1, "bi", "bi-x"], [1, "btn-save", 3, "click", "disabled"], [4, "ngIf"], [3, "value"], [1, "bi", "bi-check-lg"], [1, "bi", "bi-arrow-repeat", "spin"]], template: function MemberDetailComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "button", 3);
      \u0275\u0275listener("click", function MemberDetailComponent_Template_button_click_3_listener() {
        return ctx.goBack();
      });
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "span", 5)(6, "a", 6);
      \u0275\u0275text(7, "Members");
      \u0275\u0275elementEnd();
      \u0275\u0275element(8, "i", 7);
      \u0275\u0275elementStart(9, "span", 8);
      \u0275\u0275text(10);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275template(11, MemberDetailComponent_div_11_Template, 4, 0, "div", 9)(12, MemberDetailComponent_div_12_Template, 91, 45, "div", 10);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate(ctx.isLoading ? "Loading\u2026" : (ctx.member == null ? null : ctx.member.first_name) + " " + (ctx.member == null ? null : ctx.member.last_name));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading && ctx.member);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, TitleCasePipe, DatePipe, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, NgControlStatus, MinValidator, NgModel, RouterModule, RouterLink], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --danger: #DC2626;\n  --warning: #D97706;\n  --success: #059669;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --r: 12px;\n  --r-lg: 18px;\n  --t: 200ms ease;\n}\n.detail-page[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 100vh;\n  background: var(--bg);\n  padding: 28px 32px 60px;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (max-width: 768px) {\n  .detail-page[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.page-header[_ngcontent-%COMP%] {\n  margin-bottom: 28px;\n}\n.breadcrumb[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 8px;\n}\n.back-btn[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  cursor: pointer;\n  color: var(--text-medium);\n  transition: var(--t);\n  font-size: 16px;\n}\n.back-btn[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.breadcrumb-trail[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 13px;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-link[_ngcontent-%COMP%] {\n  color: var(--accent);\n  text-decoration: none;\n  font-weight: 600;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-link[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-sep[_ngcontent-%COMP%] {\n  color: var(--text-muted);\n  font-size: 11px;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-current[_ngcontent-%COMP%] {\n  color: var(--text-medium);\n  font-weight: 700;\n}\n.loading-overlay[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 80px;\n  gap: 16px;\n  color: var(--text-muted);\n}\n.loading-overlay[_ngcontent-%COMP%]   .spinner-ring[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border: 3px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n.loading-overlay[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n.detail-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 300px;\n  gap: 24px;\n  align-items: start;\n}\n@media (max-width: 1024px) {\n  .detail-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.detail-main[_ngcontent-%COMP%], \n.detail-sidebar[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.profile-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.profile-card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.profile-banner[_ngcontent-%COMP%] {\n  height: 80px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n}\n.profile-body[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 20px;\n  padding: 0 24px 24px;\n}\n.avatar-wrap[_ngcontent-%COMP%] {\n  position: relative;\n  flex-shrink: 0;\n  margin-top: -40px;\n}\n.avatar-wrap[_ngcontent-%COMP%]   .avatar-img[_ngcontent-%COMP%] {\n  width: 80px;\n  height: 80px;\n  border-radius: 50%;\n  border: 3px solid white;\n  object-fit: cover;\n  box-shadow: var(--shadow-sm);\n}\n.avatar-wrap[_ngcontent-%COMP%]   .avatar-initials[_ngcontent-%COMP%] {\n  width: 80px;\n  height: 80px;\n  border-radius: 50%;\n  border: 3px solid white;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  font-size: 28px;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.avatar-wrap[_ngcontent-%COMP%]   .status-dot[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 4px;\n  right: 4px;\n  width: 14px;\n  height: 14px;\n  border-radius: 50%;\n  border: 2px solid white;\n}\n.avatar-wrap[_ngcontent-%COMP%]   .status-dot.dot-active[_ngcontent-%COMP%] {\n  background: var(--success);\n}\n.avatar-wrap[_ngcontent-%COMP%]   .status-dot.dot-inactive[_ngcontent-%COMP%] {\n  background: var(--danger);\n}\n.profile-info[_ngcontent-%COMP%] {\n  padding-top: 16px;\n  flex: 1;\n}\n.profile-name-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.profile-name-row[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n}\n.member-id-badge[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  padding: 3px 10px;\n  border-radius: 20px;\n  background: var(--accent-light);\n  color: var(--primary);\n  border: 1px solid rgba(46, 125, 107, 0.2);\n}\n.specialty[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 4px 0 12px;\n}\n.profile-badges[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.badge-status[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 11px;\n  font-weight: 800;\n  padding: 4px 10px;\n  border-radius: 20px;\n}\n.badge-status.active[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.badge-status.inactive[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: #991B1B;\n}\n.badge-health[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 11px;\n  font-weight: 800;\n  padding: 4px 10px;\n  border-radius: 20px;\n}\n.badge-health.on-track[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.badge-health.caution[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.badge-health.at-risk[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: #991B1B;\n}\n.form-card[_ngcontent-%COMP%], \n.stat-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.form-card[_ngcontent-%COMP%]:hover, \n.stat-card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.card-section-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 14px 20px;\n  border-bottom: 1px solid var(--border);\n  background:\n    linear-gradient(\n      90deg,\n      var(--bg) 0%,\n      var(--card) 100%);\n}\n.card-section-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 18px;\n}\n.card-section-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n  flex: 1;\n}\n.btn-edit-profile[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 6px 14px;\n  background: var(--accent-light);\n  border: 1px solid var(--accent);\n  border-radius: 8px;\n  color: var(--primary);\n  font-size: 12px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-edit-profile[_ngcontent-%COMP%]:hover {\n  background: var(--accent);\n  color: white;\n  transform: translateY(-1px);\n}\n.info-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  padding: 20px;\n  gap: 20px;\n}\n@media (max-width: 600px) {\n  .info-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.info-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.info-full[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n}\n.info-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  color: var(--text-medium);\n}\n.info-label[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 5px;\n  color: var(--accent);\n}\n.info-value[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n}\n.edit-form-body[_ngcontent-%COMP%] {\n  padding: 20px;\n}\n.form-row-2[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n}\n@media (max-width: 600px) {\n  .form-row-2[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.form-group[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n}\n.form-label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n  margin-bottom: 6px;\n}\n.form-input[_ngcontent-%COMP%], \n.form-textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 10px 14px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  background: var(--bg);\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n  font-family: inherit;\n  transition: var(--t);\n  box-sizing: border-box;\n  resize: vertical;\n}\n.form-input[_ngcontent-%COMP%]:focus, \n.form-textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--accent);\n  background: var(--card);\n  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.1);\n}\n.form-input[_ngcontent-%COMP%]::placeholder, \n.form-textarea[_ngcontent-%COMP%]::placeholder {\n  color: var(--text-muted);\n}\n.edit-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  margin-top: 20px;\n}\n.btn-cancel[_ngcontent-%COMP%], \n.btn-save[_ngcontent-%COMP%] {\n  padding: 10px 20px;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  transition: var(--t);\n  border: none;\n}\n.btn-cancel[_ngcontent-%COMP%]:disabled, \n.btn-save[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.btn-cancel[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-medium);\n}\n.btn-cancel[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: var(--danger);\n  color: var(--danger);\n  background: #FFF5F5;\n}\n.btn-save[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  box-shadow: 0 2px 8px rgba(20, 54, 45, 0.3);\n}\n.btn-save[_ngcontent-%COMP%]:hover:not(:disabled) {\n  transform: translateY(-1px);\n  box-shadow: 0 4px 16px rgba(20, 54, 45, 0.35);\n}\n.cpd-body[_ngcontent-%COMP%] {\n  padding: 20px;\n}\n.cpd-ring-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  margin-bottom: 16px;\n}\n.cpd-ring-wrap[_ngcontent-%COMP%]   .cpd-ring[_ngcontent-%COMP%] {\n  width: 100px;\n  height: 100px;\n}\n.cpd-stats[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n}\n.cpd-stat-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 6px 0;\n  border-bottom: 1px solid var(--border);\n  font-size: 13px;\n  font-weight: 500;\n}\n.cpd-stat-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--text-medium);\n}\n.cpd-stat-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--text-dark);\n  font-weight: 800;\n}\n.cpd-stat-row[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.cpd-bar-wrap[_ngcontent-%COMP%] {\n  margin-top: 12px;\n}\n.cpd-bar-track[_ngcontent-%COMP%] {\n  height: 8px;\n  background: var(--border);\n  border-radius: 20px;\n  overflow: hidden;\n  margin-bottom: 6px;\n}\n.cpd-bar-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  border-radius: 20px;\n  transition: width 0.4s ease;\n}\n.cpd-bar-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  text-align: center;\n}\n.cpd-bar-label.on-track[_ngcontent-%COMP%] {\n  color: #065F46;\n}\n.cpd-bar-label.caution[_ngcontent-%COMP%] {\n  color: #92400E;\n}\n.cpd-bar-label.at-risk[_ngcontent-%COMP%] {\n  color: #991B1B;\n}\n.quick-stats-body[_ngcontent-%COMP%] {\n  padding: 16px 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.qs-item[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n}\n.qs-item[_ngcontent-%COMP%]   .qs-icon[_ngcontent-%COMP%] {\n  width: 38px;\n  height: 38px;\n  flex-shrink: 0;\n  background: var(--accent-light);\n  border-radius: var(--r);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--accent);\n  font-size: 16px;\n}\n.qs-item[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.qs-item[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.spin[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n  display: inline-block;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=member-detail.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MemberDetailComponent, [{
    type: Component,
    args: [{ selector: "app-member-detail", standalone: true, imports: [CommonModule, FormsModule, RouterModule], template: `<div class="detail-page">

  <!-- Header -->
  <div class="page-header">
    <div class="breadcrumb">
      <button class="back-btn" (click)="goBack()">
        <i class="bi bi-arrow-left"></i>
      </button>
      <span class="breadcrumb-trail">
        <a routerLink="/admin/members" class="crumb-link">Members</a>
        <i class="bi bi-chevron-right crumb-sep"></i>
        <span class="crumb-current">{{ isLoading ? 'Loading\u2026' : (member?.first_name + ' ' + member?.last_name) }}</span>
      </span>
    </div>
  </div>

  <!-- Loading -->
  <div class="loading-overlay" *ngIf="isLoading">
    <div class="spinner-ring"></div>
    <p>Loading member profile\u2026</p>
  </div>

  <!-- Content -->
  <div class="detail-layout" *ngIf="!isLoading && member">

    <!-- LEFT: Profile -->
    <div class="detail-main">

      <!-- Profile Card -->
      <div class="profile-card">
        <div class="profile-banner"></div>
        <div class="profile-body">
          <div class="avatar-wrap">
            <img *ngIf="member.photo_url" [src]="member.photo_url" alt="photo" class="avatar-img" />
            <div *ngIf="!member.photo_url" class="avatar-initials">
              {{ member.first_name?.[0] }}{{ member.last_name?.[0] }}
            </div>
            <span class="status-dot" [class.dot-active]="member.status === 'active'"
                  [class.dot-inactive]="member.status !== 'active'"></span>
          </div>
          <div class="profile-info">
            <div class="profile-name-row">
              <h2>{{ member.first_name }} {{ member.middle_name ? member.middle_name + ' ' : '' }}{{ member.last_name }}</h2>
              <span class="member-id-badge">{{ memberId4Digit }}</span>
            </div>
            <p class="specialty">{{ member.specialty || 'No specialty listed' }}</p>
            <div class="profile-badges">
              <span class="badge-status" [class.active]="member.status === 'active'"
                    [class.inactive]="member.status !== 'active'">
                <i class="bi" [class.bi-check-circle-fill]="member.status === 'active'"
                              [class.bi-x-circle-fill]="member.status !== 'active'"></i>
                {{ member.status | titlecase }}
              </span>
              <span class="badge-health" [class]="healthLabel">
                <i class="bi bi-heart-pulse"></i>
                CPD {{ healthLabel === 'on-track' ? 'On Track' : healthLabel === 'caution' ? 'Caution' : 'At Risk' }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Edit / View Form -->
      <div class="form-card" *ngIf="!isEditMode">
        <div class="card-section-header">
          <i class="bi bi-person-lines-fill"></i>
          <h3>Profile Information</h3>
          <button class="btn-edit-profile" (click)="enterEdit()">
            <i class="bi bi-pencil-fill"></i> Edit
          </button>
        </div>

        <div class="info-grid">
          <div class="info-item">
            <span class="info-label"><i class="bi bi-envelope"></i> Email</span>
            <span class="info-value">{{ member.email }}</span>
          </div>
          <div class="info-item">
            <span class="info-label"><i class="bi bi-telephone"></i> Phone</span>
            <span class="info-value">{{ member.phone_number || '\u2014' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label"><i class="bi bi-card-text"></i> License #</span>
            <span class="info-value">{{ member.license_number || '\u2014' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label"><i class="bi bi-hospital"></i> Specialty</span>
            <span class="info-value">{{ member.specialty || '\u2014' }}</span>
          </div>
          <div class="info-item info-full">
            <span class="info-label"><i class="bi bi-geo-alt"></i> Address</span>
            <span class="info-value">{{ member.address || '\u2014' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label"><i class="bi bi-calendar-check"></i> Member Since</span>
            <span class="info-value">{{ member.created_at | date:'MMM d, y' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label"><i class="bi bi-activity"></i> Status</span>
            <span class="info-value">{{ member.status | titlecase }}</span>
          </div>
        </div>
      </div>

      <!-- Edit Form -->
      <div class="form-card" *ngIf="isEditMode">
        <div class="card-section-header">
          <i class="bi bi-pencil-fill"></i>
          <h3>Edit Profile</h3>
        </div>

        <div class="edit-form-body">
          <div class="form-row-2">
            <div class="form-group">
              <label class="form-label">First Name</label>
              <input type="text" class="form-input" [(ngModel)]="form.first_name" />
            </div>
            <div class="form-group">
              <label class="form-label">Middle Name</label>
              <input type="text" class="form-input" [(ngModel)]="form.middle_name" placeholder="Optional" />
            </div>
          </div>
          <div class="form-row-2">
            <div class="form-group">
              <label class="form-label">Last Name</label>
              <input type="text" class="form-input" [(ngModel)]="form.last_name" />
            </div>
            <div class="form-group">
              <label class="form-label">Email</label>
              <input type="email" class="form-input" [(ngModel)]="form.email" />
            </div>
          </div>
          <div class="form-row-2">
            <div class="form-group">
              <label class="form-label">Phone Number</label>
              <input type="text" class="form-input" [(ngModel)]="form.phone_number" />
            </div>
            <div class="form-group">
              <label class="form-label">License Number</label>
              <input type="text" class="form-input" [(ngModel)]="form.license_number" />
            </div>
          </div>
          <div class="form-row-2">
            <div class="form-group">
              <label class="form-label">Specialty</label>
              <select class="form-input" [(ngModel)]="form.specialty">
                <option value="">Select specialty</option>
                <option *ngFor="let s of specialties" [value]="s">{{ s }}</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Status</label>
              <select class="form-input" [(ngModel)]="form.status">
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Address</label>
            <textarea class="form-textarea" [(ngModel)]="form.address" rows="2"
                      placeholder="Full address"></textarea>
          </div>
          <div class="form-row-2">
            <div class="form-group">
              <label class="form-label">CPD Points Earned</label>
              <input type="number" class="form-input" [(ngModel)]="form.cpd_points_earned" min="0" />
            </div>
            <div class="form-group">
              <label class="form-label">CPD Points Required</label>
              <input type="number" class="form-input" [(ngModel)]="form.cpd_required" min="0" />
            </div>
          </div>

          <div class="edit-actions">
            <button class="btn-cancel" (click)="cancelEdit()" [disabled]="isSaving">
              <i class="bi bi-x"></i> Cancel
            </button>
            <button class="btn-save" (click)="save()" [disabled]="isSaving">
              <span *ngIf="!isSaving"><i class="bi bi-check-lg"></i> Save Changes</span>
              <span *ngIf="isSaving"><i class="bi bi-arrow-repeat spin"></i> Saving\u2026</span>
            </button>
          </div>
        </div>
      </div>

    </div>

    <!-- RIGHT: Stats Sidebar -->
    <div class="detail-sidebar">

      <!-- CPD Overview -->
      <div class="stat-card">
        <div class="card-section-header">
          <i class="bi bi-mortarboard-fill"></i>
          <h3>CPD Overview</h3>
        </div>
        <div class="cpd-body">
          <div class="cpd-ring-wrap">
            <svg class="cpd-ring" viewBox="0 0 80 80">
              <circle cx="40" cy="40" r="34" fill="none" stroke="#E2E8E6" stroke-width="8"/>
              <circle cx="40" cy="40" r="34" fill="none"
                      [attr.stroke]="healthLabel === 'on-track' ? '#059669' : healthLabel === 'caution' ? '#D97706' : '#DC2626'"
                      stroke-width="8" stroke-linecap="round"
                      [attr.stroke-dasharray]="213.6"
                      [attr.stroke-dashoffset]="213.6 - (213.6 * cpdPct / 100)"
                      transform="rotate(-90 40 40)"/>
              <text x="40" y="44" text-anchor="middle" font-size="16" font-weight="800"
                    [attr.fill]="healthLabel === 'on-track' ? '#059669' : healthLabel === 'caution' ? '#D97706' : '#DC2626'">
                {{ cpdPct }}%
              </text>
            </svg>
          </div>
          <div class="cpd-stats">
            <div class="cpd-stat-row">
              <span>Points Earned</span>
              <strong>{{ member.cpd_points_earned || 0 }}</strong>
            </div>
            <div class="cpd-stat-row">
              <span>Required</span>
              <strong>{{ member.cpd_required || 0 }}</strong>
            </div>
            <div class="cpd-stat-row">
              <span>Remaining</span>
              <strong>{{ cpdRemaining }}</strong>
            </div>
          </div>
          <div class="cpd-bar-wrap">
            <div class="cpd-bar-track">
              <div class="cpd-bar-fill" [style.width.%]="cpdPct"
                   [style.background]="healthLabel === 'on-track' ? '#059669' : healthLabel === 'caution' ? '#D97706' : '#DC2626'">
              </div>
            </div>
            <div class="cpd-bar-label" [class]="healthLabel">
              {{ healthLabel === 'on-track' ? '\u2713 On Track' : healthLabel === 'caution' ? '\u26A0 Needs Attention' : '\u2717 At Risk' }}
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Stats -->
      <div class="stat-card">
        <div class="card-section-header">
          <i class="bi bi-bar-chart-fill"></i>
          <h3>Quick Stats</h3>
        </div>
        <div class="quick-stats-body">
          <div class="qs-item">
            <div class="qs-icon"><i class="bi bi-calendar-event"></i></div>
            <div><strong>{{ member.events_attended ?? '\u2014' }}</strong><span>Events Attended</span></div>
          </div>
          <div class="qs-item">
            <div class="qs-icon"><i class="bi bi-heart-pulse"></i></div>
            <div><strong>{{ member.missions_joined ?? '\u2014' }}</strong><span>Missions Joined</span></div>
          </div>
          <div class="qs-item">
            <div class="qs-icon"><i class="bi bi-award"></i></div>
            <div><strong>{{ member.certificates_issued ?? '\u2014' }}</strong><span>Certificates</span></div>
          </div>
        </div>
      </div>

    </div>
  </div>

</div>
`, styles: ['/* src/app/pages/admin/members/member-detail/member-detail.component.scss */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --danger: #DC2626;\n  --warning: #D97706;\n  --success: #059669;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --r: 12px;\n  --r-lg: 18px;\n  --t: 200ms ease;\n}\n.detail-page {\n  width: 100%;\n  min-height: 100vh;\n  background: var(--bg);\n  padding: 28px 32px 60px;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (max-width: 768px) {\n  .detail-page {\n    padding: 16px;\n  }\n}\n.page-header {\n  margin-bottom: 28px;\n}\n.breadcrumb {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 8px;\n}\n.back-btn {\n  width: 36px;\n  height: 36px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  cursor: pointer;\n  color: var(--text-medium);\n  transition: var(--t);\n  font-size: 16px;\n}\n.back-btn:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.breadcrumb-trail {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 13px;\n}\n.breadcrumb-trail .crumb-link {\n  color: var(--accent);\n  text-decoration: none;\n  font-weight: 600;\n}\n.breadcrumb-trail .crumb-link:hover {\n  text-decoration: underline;\n}\n.breadcrumb-trail .crumb-sep {\n  color: var(--text-muted);\n  font-size: 11px;\n}\n.breadcrumb-trail .crumb-current {\n  color: var(--text-medium);\n  font-weight: 700;\n}\n.loading-overlay {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 80px;\n  gap: 16px;\n  color: var(--text-muted);\n}\n.loading-overlay .spinner-ring {\n  width: 40px;\n  height: 40px;\n  border: 3px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n}\n.loading-overlay p {\n  font-size: 14px;\n}\n.detail-layout {\n  display: grid;\n  grid-template-columns: 1fr 300px;\n  gap: 24px;\n  align-items: start;\n}\n@media (max-width: 1024px) {\n  .detail-layout {\n    grid-template-columns: 1fr;\n  }\n}\n.detail-main,\n.detail-sidebar {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.profile-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.profile-card:hover {\n  box-shadow: var(--shadow-md);\n}\n.profile-banner {\n  height: 80px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n}\n.profile-body {\n  display: flex;\n  align-items: flex-start;\n  gap: 20px;\n  padding: 0 24px 24px;\n}\n.avatar-wrap {\n  position: relative;\n  flex-shrink: 0;\n  margin-top: -40px;\n}\n.avatar-wrap .avatar-img {\n  width: 80px;\n  height: 80px;\n  border-radius: 50%;\n  border: 3px solid white;\n  object-fit: cover;\n  box-shadow: var(--shadow-sm);\n}\n.avatar-wrap .avatar-initials {\n  width: 80px;\n  height: 80px;\n  border-radius: 50%;\n  border: 3px solid white;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  font-size: 28px;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.avatar-wrap .status-dot {\n  position: absolute;\n  bottom: 4px;\n  right: 4px;\n  width: 14px;\n  height: 14px;\n  border-radius: 50%;\n  border: 2px solid white;\n}\n.avatar-wrap .status-dot.dot-active {\n  background: var(--success);\n}\n.avatar-wrap .status-dot.dot-inactive {\n  background: var(--danger);\n}\n.profile-info {\n  padding-top: 16px;\n  flex: 1;\n}\n.profile-name-row {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.profile-name-row h2 {\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n}\n.member-id-badge {\n  font-size: 11px;\n  font-weight: 800;\n  padding: 3px 10px;\n  border-radius: 20px;\n  background: var(--accent-light);\n  color: var(--primary);\n  border: 1px solid rgba(46, 125, 107, 0.2);\n}\n.specialty {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 4px 0 12px;\n}\n.profile-badges {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.badge-status {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 11px;\n  font-weight: 800;\n  padding: 4px 10px;\n  border-radius: 20px;\n}\n.badge-status.active {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.badge-status.inactive {\n  background: #FEE2E2;\n  color: #991B1B;\n}\n.badge-health {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 11px;\n  font-weight: 800;\n  padding: 4px 10px;\n  border-radius: 20px;\n}\n.badge-health.on-track {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.badge-health.caution {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.badge-health.at-risk {\n  background: #FEE2E2;\n  color: #991B1B;\n}\n.form-card,\n.stat-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.form-card:hover,\n.stat-card:hover {\n  box-shadow: var(--shadow-md);\n}\n.card-section-header {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 14px 20px;\n  border-bottom: 1px solid var(--border);\n  background:\n    linear-gradient(\n      90deg,\n      var(--bg) 0%,\n      var(--card) 100%);\n}\n.card-section-header i {\n  color: var(--accent);\n  font-size: 18px;\n}\n.card-section-header h3 {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n  flex: 1;\n}\n.btn-edit-profile {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 6px 14px;\n  background: var(--accent-light);\n  border: 1px solid var(--accent);\n  border-radius: 8px;\n  color: var(--primary);\n  font-size: 12px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-edit-profile:hover {\n  background: var(--accent);\n  color: white;\n  transform: translateY(-1px);\n}\n.info-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  padding: 20px;\n  gap: 20px;\n}\n@media (max-width: 600px) {\n  .info-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.info-item {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.info-full {\n  grid-column: 1/-1;\n}\n.info-label {\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  color: var(--text-medium);\n}\n.info-label i {\n  margin-right: 5px;\n  color: var(--accent);\n}\n.info-value {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n}\n.edit-form-body {\n  padding: 20px;\n}\n.form-row-2 {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n}\n@media (max-width: 600px) {\n  .form-row-2 {\n    grid-template-columns: 1fr;\n  }\n}\n.form-group {\n  margin-bottom: 16px;\n}\n.form-label {\n  display: block;\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n  margin-bottom: 6px;\n}\n.form-input,\n.form-textarea {\n  width: 100%;\n  padding: 10px 14px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  background: var(--bg);\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n  font-family: inherit;\n  transition: var(--t);\n  box-sizing: border-box;\n  resize: vertical;\n}\n.form-input:focus,\n.form-textarea:focus {\n  outline: none;\n  border-color: var(--accent);\n  background: var(--card);\n  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.1);\n}\n.form-input::placeholder,\n.form-textarea::placeholder {\n  color: var(--text-muted);\n}\n.edit-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  margin-top: 20px;\n}\n.btn-cancel,\n.btn-save {\n  padding: 10px 20px;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  transition: var(--t);\n  border: none;\n}\n.btn-cancel:disabled,\n.btn-save:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.btn-cancel {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-medium);\n}\n.btn-cancel:hover:not(:disabled) {\n  border-color: var(--danger);\n  color: var(--danger);\n  background: #FFF5F5;\n}\n.btn-save {\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  box-shadow: 0 2px 8px rgba(20, 54, 45, 0.3);\n}\n.btn-save:hover:not(:disabled) {\n  transform: translateY(-1px);\n  box-shadow: 0 4px 16px rgba(20, 54, 45, 0.35);\n}\n.cpd-body {\n  padding: 20px;\n}\n.cpd-ring-wrap {\n  display: flex;\n  justify-content: center;\n  margin-bottom: 16px;\n}\n.cpd-ring-wrap .cpd-ring {\n  width: 100px;\n  height: 100px;\n}\n.cpd-stats {\n  margin-bottom: 12px;\n}\n.cpd-stat-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 6px 0;\n  border-bottom: 1px solid var(--border);\n  font-size: 13px;\n  font-weight: 500;\n}\n.cpd-stat-row span {\n  color: var(--text-medium);\n}\n.cpd-stat-row strong {\n  color: var(--text-dark);\n  font-weight: 800;\n}\n.cpd-stat-row:last-child {\n  border-bottom: none;\n}\n.cpd-bar-wrap {\n  margin-top: 12px;\n}\n.cpd-bar-track {\n  height: 8px;\n  background: var(--border);\n  border-radius: 20px;\n  overflow: hidden;\n  margin-bottom: 6px;\n}\n.cpd-bar-fill {\n  height: 100%;\n  border-radius: 20px;\n  transition: width 0.4s ease;\n}\n.cpd-bar-label {\n  font-size: 11px;\n  font-weight: 800;\n  text-align: center;\n}\n.cpd-bar-label.on-track {\n  color: #065F46;\n}\n.cpd-bar-label.caution {\n  color: #92400E;\n}\n.cpd-bar-label.at-risk {\n  color: #991B1B;\n}\n.quick-stats-body {\n  padding: 16px 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.qs-item {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n}\n.qs-item .qs-icon {\n  width: 38px;\n  height: 38px;\n  flex-shrink: 0;\n  background: var(--accent-light);\n  border-radius: var(--r);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--accent);\n  font-size: 16px;\n}\n.qs-item div strong {\n  display: block;\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.qs-item div span {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.spin {\n  animation: spin 0.8s linear infinite;\n  display: inline-block;\n}\n@keyframes spin {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=member-detail.component.css.map */\n'] }]
  }], () => [{ type: ActivatedRoute }, { type: Router }, { type: MembersService }, { type: ToastService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MemberDetailComponent, { className: "MemberDetailComponent", filePath: "app/pages/admin/members/member-detail/member-detail.component.ts", lineNumber: 15 });
})();
export {
  MemberDetailComponent
};
//# sourceMappingURL=chunk-C6YVBQKY.js.map
