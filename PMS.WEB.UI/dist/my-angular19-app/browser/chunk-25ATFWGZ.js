import {
  ProfileService
} from "./chunk-5EU7PDWZ.js";
import "./chunk-RLOKVC3F.js";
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
import "./chunk-ISJUEPJY.js";
import "./chunk-OZNHZY64.js";
import {
  CommonModule,
  Component,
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
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-NHDL425O.js";
import "./chunk-YP43Q66R.js";

// src/app/pages/specialty-profile/specialty-profile.component.ts
function SpecialtyProfileComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 58);
    \u0275\u0275element(1, "i", 59);
    \u0275\u0275elementStart(2, "div", 60)(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275elementStart(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275text(8, " more CPD units to be eligible for renewal. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 61);
    \u0275\u0275listener("click", function SpecialtyProfileComponent_div_14_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.requestRenewal());
    });
    \u0275\u0275text(10, "Request Renewal");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("License expires in ", ctx_r1.licenseDaysLeft, " days");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" (", ctx_r1.profile.licenseExpiry, "). You need ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.remainingCpdForRenewal);
  }
}
function SpecialtyProfileComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 62);
    \u0275\u0275element(1, "i", 63);
    \u0275\u0275elementStart(2, "div", 60)(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " Submit renewal immediately. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 61);
    \u0275\u0275listener("click", function SpecialtyProfileComponent_div_15_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.requestRenewal());
    });
    \u0275\u0275text(7, "Renew Now");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("URGENT: License expires in ", ctx_r1.licenseDaysLeft, " days!");
  }
}
function SpecialtyProfileComponent_div_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 64);
    \u0275\u0275element(1, "i", 65);
    \u0275\u0275elementStart(2, "div", 60)(3, "strong");
    \u0275\u0275text(4, "License has expired.");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " You cannot practice until you renew. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 61);
    \u0275\u0275listener("click", function SpecialtyProfileComponent_div_16_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.requestRenewal());
    });
    \u0275\u0275text(7, "Reinstate License");
    \u0275\u0275elementEnd()();
  }
}
function SpecialtyProfileComponent_span_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 66);
    \u0275\u0275text(1, "\u2714 Verified");
    \u0275\u0275elementEnd();
  }
}
function SpecialtyProfileComponent_div_23_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 81);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Sub\u2011specialty: ", ctx_r1.profile.subSpecialty, "");
  }
}
function SpecialtyProfileComponent_div_23_span_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 82);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Expires in ", ctx_r1.licenseDaysLeft, " days");
  }
}
function SpecialtyProfileComponent_div_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 67)(1, "div", 68)(2, "div", 69);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 70)(5, "div", 71);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, SpecialtyProfileComponent_div_23_div_7_Template, 2, 1, "div", 72);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 73)(9, "span", 74);
    \u0275\u0275text(10, "PRC License");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 75);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, SpecialtyProfileComponent_div_23_span_13_Template, 2, 1, "span", 76);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 77)(15, "div", 78)(16, "span", 79);
    \u0275\u0275text(17, "Board Certified");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 80);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 78)(21, "span", 79);
    \u0275\u0275text(22, "Board Exam");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 80);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 78)(26, "span", 79);
    \u0275\u0275text(27, "License Expiry");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "span", 80);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 78)(31, "span", 79);
    \u0275\u0275text(32, "Training Institution");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "span", 80);
    \u0275\u0275text(34);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.profile.specialtyIcon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.profile.specialty);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.profile.subSpecialty);
    \u0275\u0275advance();
    \u0275\u0275classProp("expiring", ctx_r1.licenseDaysLeft <= 90);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.profile.prcLicense);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.licenseDaysLeft <= 90);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.profile.boardCertYear);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.profile.boardExam);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("expiring", ctx_r1.licenseDaysLeft <= 90);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.profile.licenseExpiry);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.profile.trainingInstitution);
  }
}
function SpecialtyProfileComponent_div_24_option_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 92);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const spec_r6 = ctx.$implicit;
    \u0275\u0275property("value", spec_r6);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(spec_r6);
  }
}
function SpecialtyProfileComponent_div_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 83)(1, "div", 84)(2, "div", 85)(3, "label");
    \u0275\u0275text(4, "Primary Specialty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "select", 86);
    \u0275\u0275twoWayListener("ngModelChange", function SpecialtyProfileComponent_div_24_Template_select_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.profile.specialty, $event) || (ctx_r1.profile.specialty = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275template(6, SpecialtyProfileComponent_div_24_option_6_Template, 2, 2, "option", 87);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 85)(8, "label");
    \u0275\u0275text(9, "Sub\u2011Specialty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "input", 88);
    \u0275\u0275twoWayListener("ngModelChange", function SpecialtyProfileComponent_div_24_Template_input_ngModelChange_10_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.profile.subSpecialty, $event) || (ctx_r1.profile.subSpecialty = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 84)(12, "div", 85)(13, "label");
    \u0275\u0275text(14, "PRC License No.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "input", 89);
    \u0275\u0275twoWayListener("ngModelChange", function SpecialtyProfileComponent_div_24_Template_input_ngModelChange_15_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.profile.prcLicense, $event) || (ctx_r1.profile.prcLicense = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 85)(17, "label");
    \u0275\u0275text(18, "License Expiry Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "input", 90);
    \u0275\u0275twoWayListener("ngModelChange", function SpecialtyProfileComponent_div_24_Template_input_ngModelChange_19_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.profile.licenseExpiryRaw, $event) || (ctx_r1.profile.licenseExpiryRaw = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 84)(21, "div", 85)(22, "label");
    \u0275\u0275text(23, "Training Institution");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "input", 89);
    \u0275\u0275twoWayListener("ngModelChange", function SpecialtyProfileComponent_div_24_Template_input_ngModelChange_24_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.profile.trainingInstitution, $event) || (ctx_r1.profile.trainingInstitution = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 85)(26, "label");
    \u0275\u0275text(27, "Board Exam (Month/Year)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "input", 89);
    \u0275\u0275twoWayListener("ngModelChange", function SpecialtyProfileComponent_div_24_Template_input_ngModelChange_28_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.profile.boardExam, $event) || (ctx_r1.profile.boardExam = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(29, "div", 84)(30, "div", 85)(31, "label");
    \u0275\u0275text(32, "Board Certification Year");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "input", 89);
    \u0275\u0275twoWayListener("ngModelChange", function SpecialtyProfileComponent_div_24_Template_input_ngModelChange_33_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.profile.boardCertYear, $event) || (ctx_r1.profile.boardCertYear = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "div", 85)(35, "label");
    \u0275\u0275text(36, "Years in Practice");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "input", 91);
    \u0275\u0275twoWayListener("ngModelChange", function SpecialtyProfileComponent_div_24_Template_input_ngModelChange_37_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.profile.yearsInPractice, $event) || (ctx_r1.profile.yearsInPractice = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.profile.specialty);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.specialties);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.profile.subSpecialty);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.profile.prcLicense);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.profile.licenseExpiryRaw);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.profile.trainingInstitution);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.profile.boardExam);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.profile.boardCertYear);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.profile.yearsInPractice);
  }
}
function SpecialtyProfileComponent_button_55_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 93);
    \u0275\u0275listener("click", function SpecialtyProfileComponent_button_55_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleFeePaid());
    });
    \u0275\u0275text(1, "Edit");
    \u0275\u0275elementEnd();
  }
}
function SpecialtyProfileComponent_button_68_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 94);
    \u0275\u0275listener("click", function SpecialtyProfileComponent_button_68_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.editExperience());
    });
    \u0275\u0275text(1, "Edit");
    \u0275\u0275elementEnd();
  }
}
function SpecialtyProfileComponent_button_104_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 95);
    \u0275\u0275listener("click", function SpecialtyProfileComponent_button_104_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.addMembership());
    });
    \u0275\u0275text(1, "+ Add");
    \u0275\u0275elementEnd();
  }
}
function SpecialtyProfileComponent_div_106_button_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 103);
    \u0275\u0275listener("click", function SpecialtyProfileComponent_div_106_button_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const i_r11 = \u0275\u0275nextContext().index;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.removeMembership(i_r11));
    });
    \u0275\u0275text(1, "\u{1F5D1}");
    \u0275\u0275elementEnd();
  }
}
function SpecialtyProfileComponent_div_106_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 96)(1, "div", 97);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 98)(4, "div", 99);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 100);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span", 101);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, SpecialtyProfileComponent_div_106_button_10_Template, 2, 0, "button", 102);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r12 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r12.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(m_r12.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r12.role);
    \u0275\u0275advance();
    \u0275\u0275classProp("active", m_r12.active)("inactive", !m_r12.active);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", m_r12.active ? "Active" : "Expired", " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.editMode);
  }
}
function SpecialtyProfileComponent_div_107_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 104);
    \u0275\u0275text(1, "No memberships yet.");
    \u0275\u0275elementEnd();
  }
}
function SpecialtyProfileComponent_button_112_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 95);
    \u0275\u0275listener("click", function SpecialtyProfileComponent_button_112_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.addFellowship());
    });
    \u0275\u0275text(1, "+ Add");
    \u0275\u0275elementEnd();
  }
}
function SpecialtyProfileComponent_div_114_button_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 103);
    \u0275\u0275listener("click", function SpecialtyProfileComponent_div_114_button_13_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const i_r15 = \u0275\u0275nextContext().index;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.removeFellowship(i_r15));
    });
    \u0275\u0275text(1, "\u{1F5D1}");
    \u0275\u0275elementEnd();
  }
}
function SpecialtyProfileComponent_div_114_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 105)(1, "div", 106);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 107)(4, "div", 108);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 109);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 110);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 111)(11, "span", 101);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(13, SpecialtyProfileComponent_div_114_button_13_Template, 2, 0, "button", 102);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r16 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r16.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(f_r16.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r16.organization);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Awarded: ", f_r16.year, "");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", f_r16.isActive)("inactive", !f_r16.isActive);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", f_r16.isActive ? "Active" : "Expired", " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.editMode);
  }
}
function SpecialtyProfileComponent_div_115_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 104);
    \u0275\u0275text(1, "No fellowships added yet.");
    \u0275\u0275elementEnd();
  }
}
function SpecialtyProfileComponent_span_121_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 114);
    \u0275\u0275listener("click", function SpecialtyProfileComponent_span_121_button_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r17);
      const i_r18 = \u0275\u0275nextContext().index;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.removeInterest(i_r18));
    });
    \u0275\u0275text(1, "\xD7");
    \u0275\u0275elementEnd();
  }
}
function SpecialtyProfileComponent_span_121_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 112);
    \u0275\u0275text(1);
    \u0275\u0275template(2, SpecialtyProfileComponent_span_121_button_2_Template, 2, 0, "button", 113);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const interest_r19 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", interest_r19, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.editMode);
  }
}
function SpecialtyProfileComponent_ng_container_122_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 117);
    \u0275\u0275listener("click", function SpecialtyProfileComponent_ng_container_122_button_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.showInterestInput = true);
    });
    \u0275\u0275text(1, " + Add Interest ");
    \u0275\u0275elementEnd();
  }
}
function SpecialtyProfileComponent_ng_container_122_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 118)(1, "input", 119);
    \u0275\u0275twoWayListener("ngModelChange", function SpecialtyProfileComponent_ng_container_122_div_2_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r21);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.newInterestInput, $event) || (ctx_r1.newInterestInput = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("keyup.enter", function SpecialtyProfileComponent_ng_container_122_div_2_Template_input_keyup_enter_1_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.confirmAddInterest());
    })("keyup.escape", function SpecialtyProfileComponent_ng_container_122_div_2_Template_input_keyup_escape_1_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.cancelAddInterest());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 94);
    \u0275\u0275listener("click", function SpecialtyProfileComponent_ng_container_122_div_2_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.confirmAddInterest());
    });
    \u0275\u0275text(3, "Add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 94);
    \u0275\u0275listener("click", function SpecialtyProfileComponent_ng_container_122_div_2_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.cancelAddInterest());
    });
    \u0275\u0275text(5, "Cancel");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.newInterestInput);
  }
}
function SpecialtyProfileComponent_ng_container_122_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, SpecialtyProfileComponent_ng_container_122_button_1_Template, 2, 0, "button", 115)(2, SpecialtyProfileComponent_ng_container_122_div_2_Template, 6, 1, "div", 116);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.showInterestInput);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.showInterestInput);
  }
}
function SpecialtyProfileComponent_div_130_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 128);
    \u0275\u0275text(1, "You");
    \u0275\u0275elementEnd();
  }
}
function SpecialtyProfileComponent_div_130_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 120)(1, "div", 121)(2, "span", 122);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 123);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, SpecialtyProfileComponent_div_130_span_6_Template, 2, 0, "span", 124);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 125);
    \u0275\u0275element(8, "div", 126);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 127);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const spec_r22 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(spec_r22.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(spec_r22.name);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", spec_r22.isYours);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", spec_r22.percentage, "%");
    \u0275\u0275classProp("yours", spec_r22.isYours);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", spec_r22.count, " members");
  }
}
function SpecialtyProfileComponent_div_142_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 129);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("show", ctx_r1.showToast);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.toastMessage);
  }
}
var SpecialtyProfileComponent = class _SpecialtyProfileComponent {
  profileService;
  editMode = false;
  showToast = false;
  toastMessage = "";
  showInterestInput = false;
  newInterestInput = "";
  constructor(profileService) {
    this.profileService = profileService;
  }
  ngOnInit() {
    this.profileService.profile$.subscribe((p) => {
      if (!p)
        return;
      if (p.specialty) {
        this.profile.specialty = p.specialty;
        this.updateSpecialtyIcon(p.specialty);
      }
      if (p.license_number) {
        this.profile.prcLicense = p.license_number;
      }
    });
    if (!this.profileService.snapshot) {
      this.profileService.load().subscribe();
    }
  }
  updateSpecialtyIcon(specialty) {
    const icons = {
      "Cardiology": "\u2764\uFE0F",
      "Neurology": "\u{1F9E0}",
      "Pediatrics": "\u{1F476}",
      "Surgery": "\u{1F52A}",
      "OB-GYN": "\u{1F931}",
      "Ophthalmology": "\u{1F441}\uFE0F",
      "Dermatology": "\u{1F9F4}",
      "Orthopedics": "\u{1F9B4}",
      "Psychiatry": "\u{1F9D8}",
      "Radiology": "\u{1FA7B}",
      "Anesthesiology": "\u{1F489}",
      "Family Medicine": "\u{1F3E0}",
      "Emergency Medicine": "\u{1F691}",
      "Internal Medicine": "\u{1FAC0}",
      "Infectious Disease": "\u{1F9A0}",
      "Endocrinology": "\u{1F52C}",
      "Nephrology": "\u{1FAD8}",
      "Pulmonology": "\u{1FAC1}",
      "Rheumatology": "\u{1F48A}",
      "Oncology": "\u{1F397}\uFE0F",
      "Urology": "\u{1FA7A}",
      "ENT": "\u{1F442}",
      "Pathology": "\u{1F52D}"
    };
    this.profile.specialtyIcon = icons[specialty] ?? "\u{1F3E5}";
  }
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
  profile = {
    specialty: "Internal Medicine",
    subSpecialty: "Endocrinology",
    specialtyIcon: "\u{1FAC0}",
    prcLicense: "0-12345",
    boardCertYear: "2016",
    boardExam: "Nov 2016",
    licenseExpiry: "Dec 31, 2025",
    licenseExpiryRaw: "2025-12-31",
    trainingInstitution: "University of Santo Tomas Hospital",
    isVerified: true,
    cpdEarned: 45,
    licenseRenewalFeePaid: false,
    goodStanding: true,
    yearsInPractice: 8,
    medicalSchool: "University of the Philippines College of Medicine",
    residency: "UST Hospital - Internal Medicine",
    hospitalAffiliations: ["St. Luke's Medical Center", "The Medical City", "UST Hospital"],
    languages: ["English", "Filipino", "Cebuano"],
    consultationModes: ["In-Person", "Telehealth"],
    memberships: [
      { name: "Philippine College of Physicians", role: "Fellow", icon: "\u{1F396}\uFE0F", active: true },
      { name: "Philippine Society of Endocrinology", role: "Member", icon: "\u{1F52C}", active: true },
      { name: "American Association of Clinical Endocrinologists", role: "Member", icon: "\u{1F30E}", active: false }
    ],
    fellowships: [
      { name: "Fellow, Philippine College of Physicians", organization: "PCP", year: "2018", icon: "\u{1F396}\uFE0F", isActive: true },
      { name: "Fellow, Philippine Society of Endocrinology", organization: "PSEM", year: "2020", icon: "\u{1F52C}", isActive: true },
      { name: "ACLS Certification", organization: "Philippine Heart Association", year: "2024", icon: "\u2764\uFE0F", isActive: true }
    ],
    clinicalInterests: [
      "Diabetes Management",
      "Thyroid Disorders",
      "Metabolic Syndrome",
      "Hypertension",
      "Lipid Disorders",
      "Osteoporosis"
    ]
  };
  specialtyDistribution = [
    { name: "Internal Medicine", icon: "\u{1FAC0}", count: 65, percentage: 65, isYours: true },
    { name: "Cardiology", icon: "\u2764\uFE0F", count: 38, percentage: 38, isYours: false },
    { name: "Surgery", icon: "\u{1F52A}", count: 52, percentage: 52, isYours: false },
    { name: "Pediatrics", icon: "\u{1F476}", count: 47, percentage: 47, isYours: false },
    { name: "OB-GYN", icon: "\u{1F931}", count: 34, percentage: 34, isYours: false },
    { name: "Ophthalmology", icon: "\u{1F441}\uFE0F", count: 22, percentage: 22, isYours: false },
    { name: "Dermatology", icon: "\u{1F9F4}", count: 18, percentage: 18, isYours: false }
  ];
  cpdRequired = 50;
  get licenseDaysLeft() {
    const expiry = new Date(this.profile.licenseExpiryRaw);
    return Math.ceil((expiry.getTime() - Date.now()) / (1e3 * 3600 * 24));
  }
  get remainingCpdForRenewal() {
    return Math.max(0, this.cpdRequired - this.profile.cpdEarned);
  }
  get cpdProgressPercent() {
    return Math.min(100, this.profile.cpdEarned / this.cpdRequired * 100);
  }
  get isEligibleForRenewal() {
    return this.remainingCpdForRenewal === 0 && this.profile.licenseRenewalFeePaid && this.profile.goodStanding;
  }
  toggleEditMode() {
    if (this.editMode) {
      if (this.profile.licenseExpiryRaw) {
        const date = new Date(this.profile.licenseExpiryRaw);
        this.profile.licenseExpiry = date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
      }
      this.profileService.update({
        specialty: this.profile.specialty,
        license_number: this.profile.prcLicense
      }).subscribe({
        next: () => this.showToastMessage("Specialty profile updated successfully"),
        error: () => this.showToastMessage("Failed to save \u2014 please try again")
      });
    }
    this.editMode = !this.editMode;
  }
  requestRenewal() {
    if (this.isEligibleForRenewal) {
      this.showToastMessage("Redirecting to renewal payment gateway...");
    } else {
      this.showToastMessage("Complete all requirements first (CPD, fee, good standing).");
    }
  }
  toggleFeePaid() {
    this.profile.licenseRenewalFeePaid = !this.profile.licenseRenewalFeePaid;
  }
  editExperience() {
    this.showToastMessage("Full experience editor coming soon.");
  }
  addFellowship() {
    this.profile.fellowships.push({
      name: "New Fellowship",
      organization: "",
      year: (/* @__PURE__ */ new Date()).getFullYear().toString(),
      icon: "\u{1F3C6}",
      isActive: true
    });
  }
  removeFellowship(index) {
    this.profile.fellowships.splice(index, 1);
  }
  addMembership() {
    this.profile.memberships.push({ name: "New Organization", role: "Member", icon: "\u{1F3DB}\uFE0F", active: true });
  }
  removeMembership(index) {
    this.profile.memberships.splice(index, 1);
  }
  confirmAddInterest() {
    const trimmed = this.newInterestInput.trim();
    if (trimmed) {
      this.profile.clinicalInterests.push(trimmed);
    }
    this.newInterestInput = "";
    this.showInterestInput = false;
  }
  cancelAddInterest() {
    this.newInterestInput = "";
    this.showInterestInput = false;
  }
  removeInterest(index) {
    this.profile.clinicalInterests.splice(index, 1);
  }
  syncLinkedIn() {
    this.showToastMessage("Specialty synced to LinkedIn successfully!");
  }
  showToastMessage(msg) {
    this.toastMessage = msg;
    this.showToast = true;
    setTimeout(() => {
      this.showToast = false;
    }, 3e3);
  }
  static \u0275fac = function SpecialtyProfileComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SpecialtyProfileComponent)(\u0275\u0275directiveInject(ProfileService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SpecialtyProfileComponent, selectors: [["app-specialty-profile"]], decls: 143, vars: 43, consts: [[1, "specialty-page"], [1, "page-header"], [1, "header-left"], [1, "page-icon"], [1, "page-title"], [1, "page-subtitle"], [1, "btn-primary", "btn-edit-save", 3, "click"], [1, "btn-icon"], ["class", "alert-banner warning", 4, "ngIf"], ["class", "alert-banner danger", 4, "ngIf"], ["class", "alert-banner expired", 4, "ngIf"], [1, "profile-grid"], [1, "card", "primary-specialty-card"], [1, "card-header"], ["class", "verified-badge", 4, "ngIf"], ["class", "specialty-view", 4, "ngIf"], ["class", "specialty-edit", 4, "ngIf"], [1, "card", "requirements-card"], ["title", "Based on PRC CPD guidelines for physicians", 1, "info-tooltip"], [1, "requirements-content"], [1, "requirement-row"], [1, "earned"], [1, "progress-bar-container"], [1, "progress-fill"], [1, "other-requirements"], [1, "req-item"], [1, "req-check"], ["class", "btn-icon-small", 3, "click", 4, "ngIf"], [1, "btn-primary", "full-width", 3, "click", "disabled"], [1, "card", "experience-card"], ["class", "btn-ghost small", 3, "click", 4, "ngIf"], [1, "experience-grid"], [1, "exp-item"], [1, "exp-label"], [1, "exp-value"], [1, "card", "memberships-card"], ["class", "btn-ghost", 3, "click", 4, "ngIf"], [1, "membership-list"], ["class", "membership-item", 4, "ngFor", "ngForOf"], ["class", "empty-item", 4, "ngIf"], [1, "card", "fellowships-card"], [1, "fellowship-list"], ["class", "fellowship-item", 4, "ngFor", "ngForOf"], [1, "card", "interests-card"], [1, "interest-tags"], ["class", "interest-tag", 4, "ngFor", "ngForOf"], [4, "ngIf"], [1, "card", "distribution-card"], [1, "section-note"], [1, "distribution-chart"], ["class", "dist-row", 4, "ngFor", "ngForOf"], [1, "card", "linkedin-panel"], [1, "linkedin-left"], [1, "li-icon"], [1, "li-title"], [1, "li-sub"], [1, "btn-linkedin", 3, "click"], ["class", "toast", 3, "show", 4, "ngIf"], [1, "alert-banner", "warning"], [1, "bi", "bi-exclamation-triangle-fill"], [1, "alert-text"], [1, "btn-alert", 3, "click"], [1, "alert-banner", "danger"], [1, "bi", "bi-shield-exclamation"], [1, "alert-banner", "expired"], [1, "bi", "bi-shield-x"], [1, "verified-badge"], [1, "specialty-view"], [1, "specialty-main"], [1, "specialty-icon-wrap"], [1, "specialty-title"], [1, "specialty-name"], ["class", "sub-specialty", 4, "ngIf"], [1, "prc-badge"], [1, "prc-label"], [1, "prc-number"], ["class", "license-status", 4, "ngIf"], [1, "specialty-meta-grid"], [1, "meta-item"], [1, "meta-label"], [1, "meta-value"], [1, "sub-specialty"], [1, "license-status"], [1, "specialty-edit"], [1, "form-row"], [1, "form-group"], [1, "form-select", 3, "ngModelChange", "ngModel"], [3, "value", 4, "ngFor", "ngForOf"], ["placeholder", "e.g. Endocrinology", 1, "form-input", 3, "ngModelChange", "ngModel"], [1, "form-input", 3, "ngModelChange", "ngModel"], ["type", "date", 1, "form-input", 3, "ngModelChange", "ngModel"], ["type", "number", 1, "form-input", 3, "ngModelChange", "ngModel"], [3, "value"], [1, "btn-icon-small", 3, "click"], [1, "btn-ghost", "small", 3, "click"], [1, "btn-ghost", 3, "click"], [1, "membership-item"], [1, "membership-icon"], [1, "membership-info"], [1, "membership-name"], [1, "membership-role"], [1, "status-badge"], ["class", "icon-btn danger", 3, "click", 4, "ngIf"], [1, "icon-btn", "danger", 3, "click"], [1, "empty-item"], [1, "fellowship-item"], [1, "fellowship-icon"], [1, "fellowship-info"], [1, "fellowship-name"], [1, "fellowship-org"], [1, "fellowship-year"], [1, "fellowship-badges"], [1, "interest-tag"], ["class", "remove-interest", "title", "Remove", 3, "click", 4, "ngIf"], ["title", "Remove", 1, "remove-interest", 3, "click"], ["class", "interest-tag add-tag", 3, "click", 4, "ngIf"], ["class", "interest-add-row", 4, "ngIf"], [1, "interest-tag", "add-tag", 3, "click"], [1, "interest-add-row"], ["placeholder", "e.g. Diabetes Management", "autofocus", "", 1, "interest-input", 3, "ngModelChange", "keyup.enter", "keyup.escape", "ngModel"], [1, "dist-row"], [1, "dist-label"], [1, "dist-icon"], [1, "dist-name"], ["class", "you-badge", 4, "ngIf"], [1, "dist-bar-wrap"], [1, "dist-bar"], [1, "dist-count"], [1, "you-badge"], [1, "toast"]], template: function SpecialtyProfileComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
      \u0275\u0275text(4, "\u{1F52C}");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div")(6, "h1", 4);
      \u0275\u0275text(7, "Specialty Profile");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p", 5);
      \u0275\u0275text(9, "Manage your medical specialty, licenses, and CPD compliance");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(10, "button", 6);
      \u0275\u0275listener("click", function SpecialtyProfileComponent_Template_button_click_10_listener() {
        return ctx.toggleEditMode();
      });
      \u0275\u0275elementStart(11, "span", 7);
      \u0275\u0275text(12);
      \u0275\u0275elementEnd();
      \u0275\u0275text(13);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(14, SpecialtyProfileComponent_div_14_Template, 11, 3, "div", 8)(15, SpecialtyProfileComponent_div_15_Template, 8, 1, "div", 9)(16, SpecialtyProfileComponent_div_16_Template, 8, 0, "div", 10);
      \u0275\u0275elementStart(17, "div", 11)(18, "div", 12)(19, "div", 13)(20, "h2");
      \u0275\u0275text(21, "\u{1F3E5} Primary Specialty");
      \u0275\u0275elementEnd();
      \u0275\u0275template(22, SpecialtyProfileComponent_span_22_Template, 2, 0, "span", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275template(23, SpecialtyProfileComponent_div_23_Template, 35, 13, "div", 15)(24, SpecialtyProfileComponent_div_24_Template, 38, 9, "div", 16);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "div", 17)(26, "div", 13)(27, "h2");
      \u0275\u0275text(28, "\u{1F4CB} License Renewal Requirements");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "span", 18);
      \u0275\u0275text(30, "\u24D8");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(31, "div", 19)(32, "div", 20)(33, "span");
      \u0275\u0275text(34, "Required CPD units (3\u2011year cycle)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "strong");
      \u0275\u0275text(36);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(37, "div", 20)(38, "span");
      \u0275\u0275text(39, "Your earned CPD units");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(40, "strong", 21);
      \u0275\u0275text(41);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(42, "div", 20)(43, "span");
      \u0275\u0275text(44, "Remaining for renewal");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(45, "strong");
      \u0275\u0275text(46);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(47, "div", 22);
      \u0275\u0275element(48, "div", 23);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(49, "div", 24)(50, "div", 25)(51, "span", 26);
      \u0275\u0275text(52);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(53, "span");
      \u0275\u0275text(54, "Renewal fee paid (\u20B1 1,200)");
      \u0275\u0275elementEnd();
      \u0275\u0275template(55, SpecialtyProfileComponent_button_55_Template, 2, 0, "button", 27);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(56, "div", 25)(57, "span", 26);
      \u0275\u0275text(58);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(59, "span");
      \u0275\u0275text(60, "Certificate of Good Standing");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(61, "button", 28);
      \u0275\u0275listener("click", function SpecialtyProfileComponent_Template_button_click_61_listener() {
        return ctx.requestRenewal();
      });
      \u0275\u0275text(62);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(63, "div", 11)(64, "div", 29)(65, "div", 13)(66, "h2");
      \u0275\u0275text(67, "\u{1F552} Clinical Experience");
      \u0275\u0275elementEnd();
      \u0275\u0275template(68, SpecialtyProfileComponent_button_68_Template, 2, 0, "button", 30);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(69, "div", 31)(70, "div", 32)(71, "span", 33);
      \u0275\u0275text(72, "Years in Practice");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(73, "span", 34);
      \u0275\u0275text(74);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(75, "div", 32)(76, "span", 33);
      \u0275\u0275text(77, "Medical School");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(78, "span", 34);
      \u0275\u0275text(79);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(80, "div", 32)(81, "span", 33);
      \u0275\u0275text(82, "Residency Program");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(83, "span", 34);
      \u0275\u0275text(84);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(85, "div", 32)(86, "span", 33);
      \u0275\u0275text(87, "Hospital Affiliations");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(88, "span", 34);
      \u0275\u0275text(89);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(90, "div", 32)(91, "span", 33);
      \u0275\u0275text(92, "Languages Spoken");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(93, "span", 34);
      \u0275\u0275text(94);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(95, "div", 32)(96, "span", 33);
      \u0275\u0275text(97, "Consultation Modes");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(98, "span", 34);
      \u0275\u0275text(99);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(100, "div", 35)(101, "div", 13)(102, "h2");
      \u0275\u0275text(103, "\u{1F91D} Professional Memberships");
      \u0275\u0275elementEnd();
      \u0275\u0275template(104, SpecialtyProfileComponent_button_104_Template, 2, 0, "button", 36);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(105, "div", 37);
      \u0275\u0275template(106, SpecialtyProfileComponent_div_106_Template, 11, 9, "div", 38)(107, SpecialtyProfileComponent_div_107_Template, 2, 0, "div", 39);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(108, "div", 40)(109, "div", 13)(110, "h2");
      \u0275\u0275text(111, "\u{1F3C6} Fellowships & Advanced Certifications");
      \u0275\u0275elementEnd();
      \u0275\u0275template(112, SpecialtyProfileComponent_button_112_Template, 2, 0, "button", 36);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(113, "div", 41);
      \u0275\u0275template(114, SpecialtyProfileComponent_div_114_Template, 14, 10, "div", 42)(115, SpecialtyProfileComponent_div_115_Template, 2, 0, "div", 39);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(116, "div", 43)(117, "div", 13)(118, "h2");
      \u0275\u0275text(119, "\u{1F3AF} Clinical Interests & Expertise");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(120, "div", 44);
      \u0275\u0275template(121, SpecialtyProfileComponent_span_121_Template, 3, 2, "span", 45)(122, SpecialtyProfileComponent_ng_container_122_Template, 3, 2, "ng-container", 46);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(123, "div", 47)(124, "div", 13)(125, "h2");
      \u0275\u0275text(126, "\u{1F4CA} Specialty Distribution in PMS");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(127, "span", 48);
      \u0275\u0275text(128, "348 total members \xB7 23 specialties");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(129, "div", 49);
      \u0275\u0275template(130, SpecialtyProfileComponent_div_130_Template, 11, 8, "div", 50);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(131, "div", 51)(132, "div", 52)(133, "span", 53);
      \u0275\u0275text(134, "in");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(135, "div")(136, "div", 54);
      \u0275\u0275text(137, "Sync Specialty to LinkedIn");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(138, "div", 55);
      \u0275\u0275text(139, "Update your LinkedIn headline with your verified PMS credentials");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(140, "button", 56);
      \u0275\u0275listener("click", function SpecialtyProfileComponent_Template_button_click_140_listener() {
        return ctx.syncLinkedIn();
      });
      \u0275\u0275text(141, "Sync to LinkedIn \u2192");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(142, SpecialtyProfileComponent_div_142_Template, 2, 3, "div", 57);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(12);
      \u0275\u0275textInterpolate(ctx.editMode ? "\u2713" : "\u270F\uFE0F");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.editMode ? "Save Changes" : "Edit Profile", " ");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.licenseDaysLeft <= 90 && ctx.licenseDaysLeft > 30 && !ctx.editMode);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.licenseDaysLeft <= 30 && ctx.licenseDaysLeft > 0 && !ctx.editMode);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.licenseDaysLeft <= 0 && !ctx.editMode);
      \u0275\u0275advance(6);
      \u0275\u0275property("ngIf", ctx.profile.isVerified);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.editMode);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.editMode);
      \u0275\u0275advance(12);
      \u0275\u0275textInterpolate1("", ctx.cpdRequired, " units");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1("", ctx.profile.cpdEarned, " units");
      \u0275\u0275advance(4);
      \u0275\u0275classProp("warning", ctx.remainingCpdForRenewal > 0)("success", ctx.remainingCpdForRenewal === 0);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.remainingCpdForRenewal, " units ");
      \u0275\u0275advance(2);
      \u0275\u0275styleProp("width", ctx.cpdProgressPercent, "%");
      \u0275\u0275advance(2);
      \u0275\u0275classProp("completed", ctx.profile.licenseRenewalFeePaid);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.profile.licenseRenewalFeePaid ? "\u2713" : "\u25CB");
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", ctx.editMode);
      \u0275\u0275advance();
      \u0275\u0275classProp("completed", ctx.profile.goodStanding);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.profile.goodStanding ? "\u2713" : "\u25CB");
      \u0275\u0275advance(3);
      \u0275\u0275property("disabled", !ctx.isEligibleForRenewal);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.isEligibleForRenewal ? "Proceed to License Renewal" : "Not yet eligible", " ");
      \u0275\u0275advance(6);
      \u0275\u0275property("ngIf", ctx.editMode);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(ctx.profile.yearsInPractice);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.profile.medicalSchool);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.profile.residency);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.profile.hospitalAffiliations.join(", "));
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.profile.languages.join(", "));
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.profile.consultationModes.join(", "));
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ctx.editMode);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.profile.memberships);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.profile.memberships.length === 0);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ctx.editMode);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.profile.fellowships);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.profile.fellowships.length === 0);
      \u0275\u0275advance(6);
      \u0275\u0275property("ngForOf", ctx.profile.clinicalInterests);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.editMode);
      \u0275\u0275advance(8);
      \u0275\u0275property("ngForOf", ctx.specialtyDistribution);
      \u0275\u0275advance(12);
      \u0275\u0275property("ngIf", ctx.showToast);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.specialty-page[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (min-width: 1600px) {\n  .specialty-page[_ngcontent-%COMP%] {\n    padding: 32px 48px;\n  }\n}\n@media (max-width: 1024px) {\n  .specialty-page[_ngcontent-%COMP%] {\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 768px) {\n  .specialty-page[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.alert-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 14px 20px;\n  border-radius: var(--r);\n  margin-bottom: 20px;\n  font-size: 14px;\n  font-weight: 600;\n  border-left: 4px solid;\n  flex-wrap: wrap;\n}\n.alert-banner[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], \n.alert-banner[_ngcontent-%COMP%]   .bi[_ngcontent-%COMP%] {\n  font-size: 20px;\n  flex-shrink: 0;\n}\n.alert-banner[_ngcontent-%COMP%]   .alert-text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 160px;\n  color: var(--text-dark);\n}\n.alert-banner[_ngcontent-%COMP%]   .alert-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-weight: 800;\n}\n.alert-banner[_ngcontent-%COMP%]   .btn-alert[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  padding: 8px 18px;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  border: none;\n  background: rgba(0, 0, 0, 0.15);\n  color: inherit;\n  transition: var(--t);\n}\n.alert-banner[_ngcontent-%COMP%]   .btn-alert[_ngcontent-%COMP%]:hover {\n  background: rgba(0, 0, 0, 0.25);\n  transform: translateY(-1px);\n}\n.alert-banner.warning[_ngcontent-%COMP%] {\n  background: #FFFBEB;\n  color: #92400E;\n  border-color: var(--warning);\n}\n.alert-banner.danger[_ngcontent-%COMP%] {\n  background: #FEF2F2;\n  color: #991B1B;\n  border-color: var(--danger);\n}\n.alert-banner.expired[_ngcontent-%COMP%] {\n  background: #FEF2F2;\n  color: #991B1B;\n  border-color: #9B1C1C;\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 28px;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n.page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .page-icon[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 24px;\n  box-shadow: var(--shadow-sm);\n}\n.page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .page-title[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 800;\n  margin: 0 0 2px;\n  color: var(--text-dark);\n}\n.page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .page-subtitle[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n}\n.page-header[_ngcontent-%COMP%]   .btn-edit-save[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  border: none;\n  padding: 10px 20px;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  min-height: 44px;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  box-shadow: var(--shadow-sm);\n}\n.page-header[_ngcontent-%COMP%]   .btn-edit-save[_ngcontent-%COMP%]   .btn-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n.page-header[_ngcontent-%COMP%]   .btn-edit-save[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.profile-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 24px;\n  margin-bottom: 24px;\n}\n@media (max-width: 1024px) {\n  .profile-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n  overflow: hidden;\n}\n.card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n  transform: translateY(-2px);\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 16px 24px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: var(--r-lg) var(--r-lg) 0 0;\n  color: white;\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n  margin: 0;\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .verified-badge[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: var(--success);\n  padding: 4px 10px;\n  border-radius: 30px;\n  font-size: 11px;\n  font-weight: 800;\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .info-tooltip[_ngcontent-%COMP%] {\n  cursor: help;\n  background: rgba(255, 255, 255, 0.2);\n  width: 20px;\n  height: 20px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  font-size: 12px;\n  font-weight: 700;\n}\n.specialty-view[_ngcontent-%COMP%] {\n  padding: 20px 24px;\n}\n.specialty-view[_ngcontent-%COMP%]   .specialty-main[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 20px;\n  align-items: center;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n}\n.specialty-view[_ngcontent-%COMP%]   .specialty-main[_ngcontent-%COMP%]   .specialty-icon-wrap[_ngcontent-%COMP%] {\n  font-size: 48px;\n  background: var(--accent-light);\n  width: 80px;\n  height: 80px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 40px;\n}\n.specialty-view[_ngcontent-%COMP%]   .specialty-main[_ngcontent-%COMP%]   .specialty-title[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.specialty-view[_ngcontent-%COMP%]   .specialty-main[_ngcontent-%COMP%]   .specialty-title[_ngcontent-%COMP%]   .specialty-name[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--primary);\n}\n.specialty-view[_ngcontent-%COMP%]   .specialty-main[_ngcontent-%COMP%]   .specialty-title[_ngcontent-%COMP%]   .sub-specialty[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-medium);\n  margin-top: 4px;\n}\n.specialty-view[_ngcontent-%COMP%]   .specialty-main[_ngcontent-%COMP%]   .prc-badge[_ngcontent-%COMP%] {\n  background: var(--bg);\n  padding: 12px 16px;\n  border-radius: var(--r);\n  text-align: center;\n  min-width: 160px;\n}\n.specialty-view[_ngcontent-%COMP%]   .specialty-main[_ngcontent-%COMP%]   .prc-badge.expiring[_ngcontent-%COMP%] {\n  background: #FFFBEB;\n}\n.specialty-view[_ngcontent-%COMP%]   .specialty-main[_ngcontent-%COMP%]   .prc-badge[_ngcontent-%COMP%]   .prc-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--text-medium);\n  display: block;\n}\n.specialty-view[_ngcontent-%COMP%]   .specialty-main[_ngcontent-%COMP%]   .prc-badge[_ngcontent-%COMP%]   .prc-number[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--primary);\n}\n.specialty-view[_ngcontent-%COMP%]   .specialty-main[_ngcontent-%COMP%]   .prc-badge[_ngcontent-%COMP%]   .license-status[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  color: var(--warning);\n  display: block;\n}\n.specialty-view[_ngcontent-%COMP%]   .specialty-meta-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 16px;\n}\n@media (max-width: 768px) {\n  .specialty-view[_ngcontent-%COMP%]   .specialty-meta-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n.specialty-view[_ngcontent-%COMP%]   .specialty-meta-grid[_ngcontent-%COMP%]   .meta-item[_ngcontent-%COMP%]   .meta-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--text-medium);\n  display: block;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.specialty-view[_ngcontent-%COMP%]   .specialty-meta-grid[_ngcontent-%COMP%]   .meta-item[_ngcontent-%COMP%]   .meta-value[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text-dark);\n}\n.specialty-view[_ngcontent-%COMP%]   .specialty-meta-grid[_ngcontent-%COMP%]   .meta-item[_ngcontent-%COMP%]   .meta-value.expiring[_ngcontent-%COMP%] {\n  color: var(--warning);\n}\n.specialty-edit[_ngcontent-%COMP%] {\n  padding: 20px 24px;\n}\n.specialty-edit[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  margin-bottom: 16px;\n  flex-wrap: wrap;\n}\n.specialty-edit[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 160px;\n}\n.specialty-edit[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 800;\n  display: block;\n  margin-bottom: 6px;\n  color: var(--text-medium);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.specialty-edit[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .form-input[_ngcontent-%COMP%], \n.specialty-edit[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .form-select[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 8px 12px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  font-size: 14px;\n  font-weight: 500;\n  background: var(--card);\n  transition: var(--t);\n  color: var(--text-dark);\n}\n.specialty-edit[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .form-input[_ngcontent-%COMP%]:focus, \n.specialty-edit[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .form-select[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.requirements-content[_ngcontent-%COMP%] {\n  padding: 20px 24px;\n}\n.requirements-content[_ngcontent-%COMP%]   .requirement-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  margin-bottom: 12px;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.requirements-content[_ngcontent-%COMP%]   .requirement-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-weight: 800;\n}\n.requirements-content[_ngcontent-%COMP%]   .requirement-row[_ngcontent-%COMP%]   strong.earned[_ngcontent-%COMP%] {\n  color: var(--primary);\n}\n.requirements-content[_ngcontent-%COMP%]   .requirement-row[_ngcontent-%COMP%]   strong.warning[_ngcontent-%COMP%] {\n  color: var(--warning);\n}\n.requirements-content[_ngcontent-%COMP%]   .requirement-row[_ngcontent-%COMP%]   strong.success[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.requirements-content[_ngcontent-%COMP%]   .progress-bar-container[_ngcontent-%COMP%] {\n  background: var(--border);\n  border-radius: 30px;\n  height: 8px;\n  margin: 16px 0;\n  overflow: hidden;\n}\n.requirements-content[_ngcontent-%COMP%]   .progress-bar-container[_ngcontent-%COMP%]   .progress-fill[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      var(--accent),\n      var(--primary));\n  height: 100%;\n  border-radius: 30px;\n  transition: width 0.5s ease;\n}\n.requirements-content[_ngcontent-%COMP%]   .other-requirements[_ngcontent-%COMP%] {\n  margin: 16px 0;\n}\n.requirements-content[_ngcontent-%COMP%]   .other-requirements[_ngcontent-%COMP%]   .req-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin-bottom: 10px;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.requirements-content[_ngcontent-%COMP%]   .other-requirements[_ngcontent-%COMP%]   .req-item.completed[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.requirements-content[_ngcontent-%COMP%]   .other-requirements[_ngcontent-%COMP%]   .req-item[_ngcontent-%COMP%]   .req-check[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n.requirements-content[_ngcontent-%COMP%]   .other-requirements[_ngcontent-%COMP%]   .req-item[_ngcontent-%COMP%]   .btn-icon-small[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  cursor: pointer;\n  color: var(--text-muted);\n  padding: 0 8px;\n  min-height: 32px;\n  transition: var(--t);\n  font-weight: 700;\n}\n.requirements-content[_ngcontent-%COMP%]   .other-requirements[_ngcontent-%COMP%]   .req-item[_ngcontent-%COMP%]   .btn-icon-small[_ngcontent-%COMP%]:hover {\n  color: var(--primary);\n}\n.requirements-content[_ngcontent-%COMP%]   .full-width[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.experience-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 16px;\n  padding: 20px 24px;\n}\n@media (max-width: 640px) {\n  .experience-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.experience-grid[_ngcontent-%COMP%]   .exp-item[_ngcontent-%COMP%]   .exp-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--text-medium);\n  display: block;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.experience-grid[_ngcontent-%COMP%]   .exp-item[_ngcontent-%COMP%]   .exp-value[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text-dark);\n}\n.membership-list[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%] {\n  padding: 8px 0;\n}\n.membership-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%], \n.membership-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 20px;\n  border-bottom: 1px solid var(--border);\n  flex-wrap: wrap;\n  transition: var(--t);\n}\n.membership-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]:hover, \n.membership-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]:hover, \n.fellowship-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]:hover, \n.fellowship-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n}\n.membership-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .membership-icon[_ngcontent-%COMP%], \n.membership-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .fellowship-icon[_ngcontent-%COMP%], \n.membership-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .membership-icon[_ngcontent-%COMP%], \n.membership-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .fellowship-icon[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .membership-icon[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .fellowship-icon[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .membership-icon[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .fellowship-icon[_ngcontent-%COMP%] {\n  font-size: 24px;\n}\n.membership-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .membership-info[_ngcontent-%COMP%], \n.membership-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .fellowship-info[_ngcontent-%COMP%], \n.membership-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .membership-info[_ngcontent-%COMP%], \n.membership-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .fellowship-info[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .membership-info[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .fellowship-info[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .membership-info[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .fellowship-info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 140px;\n}\n.membership-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .membership-info[_ngcontent-%COMP%]   .membership-name[_ngcontent-%COMP%], \n.membership-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .membership-info[_ngcontent-%COMP%]   .fellowship-name[_ngcontent-%COMP%], \n.membership-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .fellowship-info[_ngcontent-%COMP%]   .membership-name[_ngcontent-%COMP%], \n.membership-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .fellowship-info[_ngcontent-%COMP%]   .fellowship-name[_ngcontent-%COMP%], \n.membership-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .membership-info[_ngcontent-%COMP%]   .membership-name[_ngcontent-%COMP%], \n.membership-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .membership-info[_ngcontent-%COMP%]   .fellowship-name[_ngcontent-%COMP%], \n.membership-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .fellowship-info[_ngcontent-%COMP%]   .membership-name[_ngcontent-%COMP%], \n.membership-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .fellowship-info[_ngcontent-%COMP%]   .fellowship-name[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .membership-info[_ngcontent-%COMP%]   .membership-name[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .membership-info[_ngcontent-%COMP%]   .fellowship-name[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .fellowship-info[_ngcontent-%COMP%]   .membership-name[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .fellowship-info[_ngcontent-%COMP%]   .fellowship-name[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .membership-info[_ngcontent-%COMP%]   .membership-name[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .membership-info[_ngcontent-%COMP%]   .fellowship-name[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .fellowship-info[_ngcontent-%COMP%]   .membership-name[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .fellowship-info[_ngcontent-%COMP%]   .fellowship-name[_ngcontent-%COMP%] {\n  font-weight: 800;\n  font-size: 14px;\n  color: var(--text-dark);\n}\n.membership-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .membership-info[_ngcontent-%COMP%]   .membership-role[_ngcontent-%COMP%], \n.membership-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .membership-info[_ngcontent-%COMP%]   .fellowship-org[_ngcontent-%COMP%], \n.membership-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .fellowship-info[_ngcontent-%COMP%]   .membership-role[_ngcontent-%COMP%], \n.membership-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .fellowship-info[_ngcontent-%COMP%]   .fellowship-org[_ngcontent-%COMP%], \n.membership-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .membership-info[_ngcontent-%COMP%]   .membership-role[_ngcontent-%COMP%], \n.membership-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .membership-info[_ngcontent-%COMP%]   .fellowship-org[_ngcontent-%COMP%], \n.membership-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .fellowship-info[_ngcontent-%COMP%]   .membership-role[_ngcontent-%COMP%], \n.membership-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .fellowship-info[_ngcontent-%COMP%]   .fellowship-org[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .membership-info[_ngcontent-%COMP%]   .membership-role[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .membership-info[_ngcontent-%COMP%]   .fellowship-org[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .fellowship-info[_ngcontent-%COMP%]   .membership-role[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .fellowship-info[_ngcontent-%COMP%]   .fellowship-org[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .membership-info[_ngcontent-%COMP%]   .membership-role[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .membership-info[_ngcontent-%COMP%]   .fellowship-org[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .fellowship-info[_ngcontent-%COMP%]   .membership-role[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .fellowship-info[_ngcontent-%COMP%]   .fellowship-org[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.membership-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .membership-info[_ngcontent-%COMP%]   .fellowship-year[_ngcontent-%COMP%], \n.membership-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .fellowship-info[_ngcontent-%COMP%]   .fellowship-year[_ngcontent-%COMP%], \n.membership-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .membership-info[_ngcontent-%COMP%]   .fellowship-year[_ngcontent-%COMP%], \n.membership-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .fellowship-info[_ngcontent-%COMP%]   .fellowship-year[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .membership-info[_ngcontent-%COMP%]   .fellowship-year[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .fellowship-info[_ngcontent-%COMP%]   .fellowship-year[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .membership-info[_ngcontent-%COMP%]   .fellowship-year[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .fellowship-info[_ngcontent-%COMP%]   .fellowship-year[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--text-muted);\n  margin-top: 2px;\n}\n.membership-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .status-badge[_ngcontent-%COMP%], \n.membership-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .status-badge[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .status-badge[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .status-badge[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  padding: 3px 10px;\n  border-radius: 30px;\n}\n.membership-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .status-badge.active[_ngcontent-%COMP%], \n.membership-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .status-badge.active[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .status-badge.active[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .status-badge.active[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.membership-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .status-badge.inactive[_ngcontent-%COMP%], \n.membership-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .status-badge.inactive[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .status-badge.inactive[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .status-badge.inactive[_ngcontent-%COMP%] {\n  background: #FEF2F2;\n  color: var(--danger);\n}\n.membership-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .icon-btn[_ngcontent-%COMP%], \n.membership-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .icon-btn[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .icon-btn[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .icon-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  cursor: pointer;\n  font-size: 16px;\n  min-width: 36px;\n  min-height: 36px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  transition: var(--t);\n  color: var(--text-muted);\n}\n.membership-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .icon-btn[_ngcontent-%COMP%]:hover, \n.membership-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .icon-btn[_ngcontent-%COMP%]:hover, \n.fellowship-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .icon-btn[_ngcontent-%COMP%]:hover, \n.fellowship-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .icon-btn[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  color: var(--danger);\n  transform: scale(1.05);\n}\n.membership-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .icon-btn.danger[_ngcontent-%COMP%], \n.membership-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .icon-btn.danger[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .membership-item[_ngcontent-%COMP%]   .icon-btn.danger[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .fellowship-item[_ngcontent-%COMP%]   .icon-btn.danger[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.membership-list[_ngcontent-%COMP%]   .empty-item[_ngcontent-%COMP%], \n.fellowship-list[_ngcontent-%COMP%]   .empty-item[_ngcontent-%COMP%] {\n  padding: 32px;\n  text-align: center;\n  font-weight: 600;\n  color: var(--text-muted);\n}\n.interest-tags[_ngcontent-%COMP%] {\n  padding: 20px 24px;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n}\n.interest-tags[_ngcontent-%COMP%]   .interest-tag[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  padding: 6px 14px;\n  border-radius: 30px;\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--accent);\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  transition: var(--t);\n}\n.interest-tags[_ngcontent-%COMP%]   .interest-tag[_ngcontent-%COMP%]   .remove-interest[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  cursor: pointer;\n  font-size: 16px;\n  line-height: 1;\n  color: var(--text-muted);\n  padding: 0;\n  transition: var(--t);\n}\n.interest-tags[_ngcontent-%COMP%]   .interest-tag[_ngcontent-%COMP%]   .remove-interest[_ngcontent-%COMP%]:hover {\n  color: var(--danger);\n  transform: scale(1.1);\n}\n.interest-tags[_ngcontent-%COMP%]   .interest-tag.add-tag[_ngcontent-%COMP%] {\n  background: white;\n  border: 1px dashed var(--primary);\n  color: var(--primary);\n  cursor: pointer;\n  transition: var(--t);\n}\n.interest-tags[_ngcontent-%COMP%]   .interest-tag.add-tag[_ngcontent-%COMP%]:hover {\n  background: var(--primary);\n  color: white;\n  transform: scale(1.02);\n  border-color: var(--primary);\n}\n.interest-tags[_ngcontent-%COMP%]   .interest-add-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.interest-tags[_ngcontent-%COMP%]   .interest-add-row[_ngcontent-%COMP%]   .interest-input[_ngcontent-%COMP%] {\n  padding: 5px 10px;\n  border: 1px solid var(--accent);\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-dark);\n  outline: none;\n}\n.interest-tags[_ngcontent-%COMP%]   .interest-add-row[_ngcontent-%COMP%]   .interest-input[_ngcontent-%COMP%]:focus {\n  border-color: var(--primary);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.interest-tags[_ngcontent-%COMP%]   .interest-add-row[_ngcontent-%COMP%]   .btn-ghost.small[_ngcontent-%COMP%] {\n  padding: 5px 12px;\n}\n.distribution-chart[_ngcontent-%COMP%] {\n  padding: 20px 24px;\n}\n.distribution-chart[_ngcontent-%COMP%]   .dist-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 12px;\n  flex-wrap: wrap;\n}\n.distribution-chart[_ngcontent-%COMP%]   .dist-row[_ngcontent-%COMP%]   .dist-label[_ngcontent-%COMP%] {\n  width: 140px;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.distribution-chart[_ngcontent-%COMP%]   .dist-row[_ngcontent-%COMP%]   .dist-label[_ngcontent-%COMP%]   .dist-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n.distribution-chart[_ngcontent-%COMP%]   .dist-row[_ngcontent-%COMP%]   .dist-label[_ngcontent-%COMP%]   .dist-name[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-dark);\n}\n.distribution-chart[_ngcontent-%COMP%]   .dist-row[_ngcontent-%COMP%]   .dist-label[_ngcontent-%COMP%]   .you-badge[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  font-size: 9px;\n  font-weight: 800;\n  padding: 2px 6px;\n  border-radius: 10px;\n}\n.distribution-chart[_ngcontent-%COMP%]   .dist-row[_ngcontent-%COMP%]   .dist-bar-wrap[_ngcontent-%COMP%] {\n  flex: 1;\n  background: var(--border);\n  border-radius: 30px;\n  height: 8px;\n  overflow: hidden;\n}\n.distribution-chart[_ngcontent-%COMP%]   .dist-row[_ngcontent-%COMP%]   .dist-bar-wrap[_ngcontent-%COMP%]   .dist-bar[_ngcontent-%COMP%] {\n  height: 100%;\n  border-radius: 30px;\n  transition: width 0.5s ease;\n  background: var(--accent);\n}\n.distribution-chart[_ngcontent-%COMP%]   .dist-row[_ngcontent-%COMP%]   .dist-bar-wrap[_ngcontent-%COMP%]   .dist-bar.specialty-cardiology[_ngcontent-%COMP%] {\n  background: #E11D48;\n}\n.distribution-chart[_ngcontent-%COMP%]   .dist-row[_ngcontent-%COMP%]   .dist-bar-wrap[_ngcontent-%COMP%]   .dist-bar.specialty-surgery[_ngcontent-%COMP%] {\n  background: #F97316;\n}\n.distribution-chart[_ngcontent-%COMP%]   .dist-row[_ngcontent-%COMP%]   .dist-bar-wrap[_ngcontent-%COMP%]   .dist-bar.specialty-pediatrics[_ngcontent-%COMP%] {\n  background: #06B6D4;\n}\n.distribution-chart[_ngcontent-%COMP%]   .dist-row[_ngcontent-%COMP%]   .dist-bar-wrap[_ngcontent-%COMP%]   .dist-bar.specialty-obgyn[_ngcontent-%COMP%] {\n  background: #EC489A;\n}\n.distribution-chart[_ngcontent-%COMP%]   .dist-row[_ngcontent-%COMP%]   .dist-bar-wrap[_ngcontent-%COMP%]   .dist-bar.specialty-ophthalmology[_ngcontent-%COMP%] {\n  background: #8B5CF6;\n}\n.distribution-chart[_ngcontent-%COMP%]   .dist-row[_ngcontent-%COMP%]   .dist-bar-wrap[_ngcontent-%COMP%]   .dist-bar.specialty-dermatology[_ngcontent-%COMP%] {\n  background: #10B981;\n}\n.distribution-chart[_ngcontent-%COMP%]   .dist-row[_ngcontent-%COMP%]   .dist-bar-wrap[_ngcontent-%COMP%]   .dist-bar.specialty-internalmed[_ngcontent-%COMP%] {\n  background: #F59E0B;\n}\n.distribution-chart[_ngcontent-%COMP%]   .dist-row[_ngcontent-%COMP%]   .dist-bar-wrap[_ngcontent-%COMP%]   .dist-bar.yours[_ngcontent-%COMP%] {\n  background: var(--primary);\n}\n.distribution-chart[_ngcontent-%COMP%]   .dist-row[_ngcontent-%COMP%]   .dist-count[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--text-dark);\n  width: 70px;\n  text-align: right;\n}\n.linkedin-panel[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 20px 24px;\n  gap: 16px;\n  flex-wrap: wrap;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.linkedin-panel[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.linkedin-panel[_ngcontent-%COMP%]   .linkedin-left[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n}\n.linkedin-panel[_ngcontent-%COMP%]   .linkedin-left[_ngcontent-%COMP%]   .li-icon[_ngcontent-%COMP%] {\n  background: #0077B5;\n  color: white;\n  width: 44px;\n  height: 44px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 8px;\n  font-weight: 800;\n  font-size: 18px;\n}\n.linkedin-panel[_ngcontent-%COMP%]   .linkedin-left[_ngcontent-%COMP%]   .li-title[_ngcontent-%COMP%] {\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.linkedin-panel[_ngcontent-%COMP%]   .linkedin-left[_ngcontent-%COMP%]   .li-sub[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n}\n.linkedin-panel[_ngcontent-%COMP%]   .btn-linkedin[_ngcontent-%COMP%] {\n  background: #0077B5;\n  color: white;\n  border: none;\n  padding: 10px 24px;\n  border-radius: 10px;\n  font-weight: 800;\n  font-size: 13px;\n  cursor: pointer;\n  min-height: 44px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.linkedin-panel[_ngcontent-%COMP%]   .btn-linkedin[_ngcontent-%COMP%]:hover {\n  background: #005E8C;\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.toast[_ngcontent-%COMP%] {\n  position: fixed;\n  bottom: 24px;\n  right: 24px;\n  background: var(--card);\n  border-left: 4px solid var(--primary);\n  padding: 12px 20px;\n  border-radius: var(--r);\n  box-shadow: var(--shadow-lg);\n  z-index: 1200;\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text-dark);\n  opacity: 0;\n  transition: opacity 0.3s ease;\n  pointer-events: none;\n}\n.toast.show[_ngcontent-%COMP%] {\n  opacity: 1;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  border: none;\n  padding: 10px 20px;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  min-height: 44px;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  box-shadow: var(--shadow-sm);\n}\n.btn-primary[_ngcontent-%COMP%]:not(:disabled):hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.btn-primary[_ngcontent-%COMP%]:disabled {\n  background: #CBD5E1;\n  color: #94A3B8;\n  cursor: not-allowed;\n  transform: none;\n}\n.btn-primary.full-width[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.btn-ghost[_ngcontent-%COMP%] {\n  background: none;\n  border: 1px solid var(--border);\n  color: var(--text-medium);\n  padding: 5px 14px;\n  border-radius: 20px;\n  cursor: pointer;\n  min-height: 36px;\n  transition: var(--t);\n  font-weight: 700;\n}\n.btn-ghost[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  color: var(--primary);\n  border-color: var(--accent);\n}\n.btn-ghost.small[_ngcontent-%COMP%] {\n  padding: 4px 10px;\n  font-size: 12px;\n  min-height: auto;\n}\n/*# sourceMappingURL=specialty-profile.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SpecialtyProfileComponent, [{
    type: Component,
    args: [{ selector: "app-specialty-profile", standalone: true, imports: [CommonModule, FormsModule], template: `<div class="specialty-page">\r
  <!-- Page Header -->\r
  <div class="page-header">\r
    <div class="header-left">\r
      <span class="page-icon">\u{1F52C}</span>\r
      <div>\r
        <h1 class="page-title">Specialty Profile</h1>\r
        <p class="page-subtitle">Manage your medical specialty, licenses, and CPD compliance</p>\r
      </div>\r
    </div>\r
    <button class="btn-primary btn-edit-save" (click)="toggleEditMode()">\r
      <span class="btn-icon">{{ editMode ? '\u2713' : '\u270F\uFE0F' }}</span>\r
      {{ editMode ? 'Save Changes' : 'Edit Profile' }}\r
    </button>\r
  </div>\r
\r
  <!-- License Renewal Alerts -->\r
  <div class="alert-banner warning" *ngIf="licenseDaysLeft <= 90 && licenseDaysLeft > 30 && !editMode">\r
    <i class="bi bi-exclamation-triangle-fill"></i>\r
    <div class="alert-text">\r
      <strong>License expires in {{ licenseDaysLeft }} days</strong> ({{ profile.licenseExpiry }}).\r
      You need <strong>{{ remainingCpdForRenewal }}</strong> more CPD units to be eligible for renewal.\r
    </div>\r
    <button class="btn-alert" (click)="requestRenewal()">Request Renewal</button>\r
  </div>\r
\r
  <div class="alert-banner danger" *ngIf="licenseDaysLeft <= 30 && licenseDaysLeft > 0 && !editMode">\r
    <i class="bi bi-shield-exclamation"></i>\r
    <div class="alert-text">\r
      <strong>URGENT: License expires in {{ licenseDaysLeft }} days!</strong> Submit renewal immediately.\r
    </div>\r
    <button class="btn-alert" (click)="requestRenewal()">Renew Now</button>\r
  </div>\r
\r
  <div class="alert-banner expired" *ngIf="licenseDaysLeft <= 0 && !editMode">\r
    <i class="bi bi-shield-x"></i>\r
    <div class="alert-text">\r
      <strong>License has expired.</strong> You cannot practice until you renew.\r
    </div>\r
    <button class="btn-alert" (click)="requestRenewal()">Reinstate License</button>\r
  </div>\r
\r
  <!-- Profile Grid Row 1 -->\r
  <div class="profile-grid">\r
    <!-- Primary Specialty Card -->\r
    <div class="card primary-specialty-card">\r
      <div class="card-header">\r
        <h2>\u{1F3E5} Primary Specialty</h2>\r
        <span class="verified-badge" *ngIf="profile.isVerified">\u2714 Verified</span>\r
      </div>\r
\r
      <div *ngIf="!editMode" class="specialty-view">\r
        <div class="specialty-main">\r
          <div class="specialty-icon-wrap">{{ profile.specialtyIcon }}</div>\r
          <div class="specialty-title">\r
            <div class="specialty-name">{{ profile.specialty }}</div>\r
            <div class="sub-specialty" *ngIf="profile.subSpecialty">Sub\u2011specialty: {{ profile.subSpecialty }}</div>\r
          </div>\r
          <div class="prc-badge" [class.expiring]="licenseDaysLeft <= 90">\r
            <span class="prc-label">PRC License</span>\r
            <span class="prc-number">{{ profile.prcLicense }}</span>\r
            <span class="license-status" *ngIf="licenseDaysLeft <= 90">Expires in {{ licenseDaysLeft }} days</span>\r
          </div>\r
        </div>\r
        <div class="specialty-meta-grid">\r
          <div class="meta-item">\r
            <span class="meta-label">Board Certified</span>\r
            <span class="meta-value">{{ profile.boardCertYear }}</span>\r
          </div>\r
          <div class="meta-item">\r
            <span class="meta-label">Board Exam</span>\r
            <span class="meta-value">{{ profile.boardExam }}</span>\r
          </div>\r
          <div class="meta-item">\r
            <span class="meta-label">License Expiry</span>\r
            <span class="meta-value" [class.expiring]="licenseDaysLeft <= 90">{{ profile.licenseExpiry }}</span>\r
          </div>\r
          <div class="meta-item">\r
            <span class="meta-label">Training Institution</span>\r
            <span class="meta-value">{{ profile.trainingInstitution }}</span>\r
          </div>\r
        </div>\r
      </div>\r
\r
      <div *ngIf="editMode" class="specialty-edit">\r
        <div class="form-row">\r
          <div class="form-group">\r
            <label>Primary Specialty</label>\r
            <select [(ngModel)]="profile.specialty" class="form-select">\r
              <option *ngFor="let spec of specialties" [value]="spec">{{ spec }}</option>\r
            </select>\r
          </div>\r
          <div class="form-group">\r
            <label>Sub\u2011Specialty</label>\r
            <input [(ngModel)]="profile.subSpecialty" class="form-input" placeholder="e.g. Endocrinology">\r
          </div>\r
        </div>\r
        <div class="form-row">\r
          <div class="form-group">\r
            <label>PRC License No.</label>\r
            <input [(ngModel)]="profile.prcLicense" class="form-input">\r
          </div>\r
          <div class="form-group">\r
            <label>License Expiry Date</label>\r
            <input [(ngModel)]="profile.licenseExpiryRaw" type="date" class="form-input">\r
          </div>\r
        </div>\r
        <div class="form-row">\r
          <div class="form-group">\r
            <label>Training Institution</label>\r
            <input [(ngModel)]="profile.trainingInstitution" class="form-input">\r
          </div>\r
          <div class="form-group">\r
            <label>Board Exam (Month/Year)</label>\r
            <input [(ngModel)]="profile.boardExam" class="form-input">\r
          </div>\r
        </div>\r
        <div class="form-row">\r
          <div class="form-group">\r
            <label>Board Certification Year</label>\r
            <input [(ngModel)]="profile.boardCertYear" class="form-input">\r
          </div>\r
          <div class="form-group">\r
            <label>Years in Practice</label>\r
            <input type="number" [(ngModel)]="profile.yearsInPractice" class="form-input">\r
          </div>\r
        </div>\r
      </div>\r
    </div>\r
\r
    <!-- CPD & License Requirements Card -->\r
    <div class="card requirements-card">\r
      <div class="card-header">\r
        <h2>\u{1F4CB} License Renewal Requirements</h2>\r
        <span class="info-tooltip" title="Based on PRC CPD guidelines for physicians">\u24D8</span>\r
      </div>\r
      <div class="requirements-content">\r
        <div class="requirement-row">\r
          <span>Required CPD units (3\u2011year cycle)</span>\r
          <strong>{{ cpdRequired }} units</strong>\r
        </div>\r
        <div class="requirement-row">\r
          <span>Your earned CPD units</span>\r
          <strong class="earned">{{ profile.cpdEarned }} units</strong>\r
        </div>\r
        <div class="requirement-row">\r
          <span>Remaining for renewal</span>\r
          <strong [class.warning]="remainingCpdForRenewal > 0" [class.success]="remainingCpdForRenewal === 0">\r
            {{ remainingCpdForRenewal }} units\r
          </strong>\r
        </div>\r
        <div class="progress-bar-container">\r
          <div class="progress-fill" [style.width.%]="cpdProgressPercent"></div>\r
        </div>\r
        <div class="other-requirements">\r
          <div class="req-item" [class.completed]="profile.licenseRenewalFeePaid">\r
            <span class="req-check">{{ profile.licenseRenewalFeePaid ? '\u2713' : '\u25CB' }}</span>\r
            <span>Renewal fee paid (\u20B1 1,200)</span>\r
            <button class="btn-icon-small" *ngIf="editMode" (click)="toggleFeePaid()">Edit</button>\r
          </div>\r
          <div class="req-item" [class.completed]="profile.goodStanding">\r
            <span class="req-check">{{ profile.goodStanding ? '\u2713' : '\u25CB' }}</span>\r
            <span>Certificate of Good Standing</span>\r
          </div>\r
        </div>\r
        <button class="btn-primary full-width" (click)="requestRenewal()" [disabled]="!isEligibleForRenewal">\r
          {{ isEligibleForRenewal ? 'Proceed to License Renewal' : 'Not yet eligible' }}\r
        </button>\r
      </div>\r
    </div>\r
  </div>\r
\r
  <!-- Row 2: Clinical Experience + Professional Memberships -->\r
  <div class="profile-grid">\r
    <div class="card experience-card">\r
      <div class="card-header">\r
        <h2>\u{1F552} Clinical Experience</h2>\r
        <button class="btn-ghost small" *ngIf="editMode" (click)="editExperience()">Edit</button>\r
      </div>\r
      <div class="experience-grid">\r
        <div class="exp-item">\r
          <span class="exp-label">Years in Practice</span>\r
          <span class="exp-value">{{ profile.yearsInPractice }}</span>\r
        </div>\r
        <div class="exp-item">\r
          <span class="exp-label">Medical School</span>\r
          <span class="exp-value">{{ profile.medicalSchool }}</span>\r
        </div>\r
        <div class="exp-item">\r
          <span class="exp-label">Residency Program</span>\r
          <span class="exp-value">{{ profile.residency }}</span>\r
        </div>\r
        <div class="exp-item">\r
          <span class="exp-label">Hospital Affiliations</span>\r
          <span class="exp-value">{{ profile.hospitalAffiliations.join(', ') }}</span>\r
        </div>\r
        <div class="exp-item">\r
          <span class="exp-label">Languages Spoken</span>\r
          <span class="exp-value">{{ profile.languages.join(', ') }}</span>\r
        </div>\r
        <div class="exp-item">\r
          <span class="exp-label">Consultation Modes</span>\r
          <span class="exp-value">{{ profile.consultationModes.join(', ') }}</span>\r
        </div>\r
      </div>\r
    </div>\r
\r
    <div class="card memberships-card">\r
      <div class="card-header">\r
        <h2>\u{1F91D} Professional Memberships</h2>\r
        <button class="btn-ghost" *ngIf="editMode" (click)="addMembership()">+ Add</button>\r
      </div>\r
      <div class="membership-list">\r
        <div class="membership-item" *ngFor="let m of profile.memberships; let i = index">\r
          <div class="membership-icon">{{ m.icon }}</div>\r
          <div class="membership-info">\r
            <div class="membership-name">{{ m.name }}</div>\r
            <div class="membership-role">{{ m.role }}</div>\r
          </div>\r
          <span class="status-badge" [class.active]="m.active" [class.inactive]="!m.active">\r
            {{ m.active ? 'Active' : 'Expired' }}\r
          </span>\r
          <button class="icon-btn danger" *ngIf="editMode" (click)="removeMembership(i)">\u{1F5D1}</button>\r
        </div>\r
        <div class="empty-item" *ngIf="profile.memberships.length === 0">No memberships yet.</div>\r
      </div>\r
    </div>\r
  </div>\r
\r
  <!-- Fellowships & Certifications -->\r
  <div class="card fellowships-card">\r
    <div class="card-header">\r
      <h2>\u{1F3C6} Fellowships & Advanced Certifications</h2>\r
      <button class="btn-ghost" *ngIf="editMode" (click)="addFellowship()">+ Add</button>\r
    </div>\r
    <div class="fellowship-list">\r
      <div class="fellowship-item" *ngFor="let f of profile.fellowships; let i = index">\r
        <div class="fellowship-icon">{{ f.icon }}</div>\r
        <div class="fellowship-info">\r
          <div class="fellowship-name">{{ f.name }}</div>\r
          <div class="fellowship-org">{{ f.organization }}</div>\r
          <div class="fellowship-year">Awarded: {{ f.year }}</div>\r
        </div>\r
        <div class="fellowship-badges">\r
          <span class="status-badge" [class.active]="f.isActive" [class.inactive]="!f.isActive">\r
            {{ f.isActive ? 'Active' : 'Expired' }}\r
          </span>\r
        </div>\r
        <button class="icon-btn danger" *ngIf="editMode" (click)="removeFellowship(i)">\u{1F5D1}</button>\r
      </div>\r
      <div class="empty-item" *ngIf="profile.fellowships.length === 0">No fellowships added yet.</div>\r
    </div>\r
  </div>\r
\r
  <!-- Clinical Interests -->\r
  <div class="card interests-card">\r
    <div class="card-header">\r
      <h2>\u{1F3AF} Clinical Interests & Expertise</h2>\r
    </div>\r
    <div class="interest-tags">\r
      <span class="interest-tag" *ngFor="let interest of profile.clinicalInterests; let i = index">\r
        {{ interest }}\r
        <button *ngIf="editMode" class="remove-interest" (click)="removeInterest(i)" title="Remove">\xD7</button>\r
      </span>\r
\r
      <ng-container *ngIf="editMode">\r
        <button *ngIf="!showInterestInput" class="interest-tag add-tag" (click)="showInterestInput = true">\r
          + Add Interest\r
        </button>\r
        <div *ngIf="showInterestInput" class="interest-add-row">\r
          <input\r
            class="interest-input"\r
            [(ngModel)]="newInterestInput"\r
            placeholder="e.g. Diabetes Management"\r
            (keyup.enter)="confirmAddInterest()"\r
            (keyup.escape)="cancelAddInterest()"\r
            autofocus\r
          />\r
          <button class="btn-ghost small" (click)="confirmAddInterest()">Add</button>\r
          <button class="btn-ghost small" (click)="cancelAddInterest()">Cancel</button>\r
        </div>\r
      </ng-container>\r
    </div>\r
  </div>\r
\r
  <!-- Specialty Distribution in PMS -->\r
  <div class="card distribution-card">\r
    <div class="card-header">\r
      <h2>\u{1F4CA} Specialty Distribution in PMS</h2>\r
      <span class="section-note">348 total members \xB7 23 specialties</span>\r
    </div>\r
    <div class="distribution-chart">\r
      <div class="dist-row" *ngFor="let spec of specialtyDistribution">\r
        <div class="dist-label">\r
          <span class="dist-icon">{{ spec.icon }}</span>\r
          <span class="dist-name">{{ spec.name }}</span>\r
          <span class="you-badge" *ngIf="spec.isYours">You</span>\r
        </div>\r
        <div class="dist-bar-wrap">\r
          <div class="dist-bar" [style.width.%]="spec.percentage" [class.yours]="spec.isYours"></div>\r
        </div>\r
        <span class="dist-count">{{ spec.count }} members</span>\r
      </div>\r
    </div>\r
  </div>\r
\r
  <!-- LinkedIn Sync Panel -->\r
  <div class="card linkedin-panel">\r
    <div class="linkedin-left">\r
      <span class="li-icon">in</span>\r
      <div>\r
        <div class="li-title">Sync Specialty to LinkedIn</div>\r
        <div class="li-sub">Update your LinkedIn headline with your verified PMS credentials</div>\r
      </div>\r
    </div>\r
    <button class="btn-linkedin" (click)="syncLinkedIn()">Sync to LinkedIn \u2192</button>\r
  </div>\r
\r
  <div class="toast" *ngIf="showToast" [class.show]="showToast">{{ toastMessage }}</div>\r
</div>`, styles: ['/* src/app/pages/specialty-profile/specialty-profile.component.scss */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.specialty-page {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (min-width: 1600px) {\n  .specialty-page {\n    padding: 32px 48px;\n  }\n}\n@media (max-width: 1024px) {\n  .specialty-page {\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 768px) {\n  .specialty-page {\n    padding: 16px;\n  }\n}\n.alert-banner {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 14px 20px;\n  border-radius: var(--r);\n  margin-bottom: 20px;\n  font-size: 14px;\n  font-weight: 600;\n  border-left: 4px solid;\n  flex-wrap: wrap;\n}\n.alert-banner i,\n.alert-banner .bi {\n  font-size: 20px;\n  flex-shrink: 0;\n}\n.alert-banner .alert-text {\n  flex: 1;\n  min-width: 160px;\n  color: var(--text-dark);\n}\n.alert-banner .alert-text strong {\n  font-weight: 800;\n}\n.alert-banner .btn-alert {\n  flex-shrink: 0;\n  padding: 8px 18px;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  border: none;\n  background: rgba(0, 0, 0, 0.15);\n  color: inherit;\n  transition: var(--t);\n}\n.alert-banner .btn-alert:hover {\n  background: rgba(0, 0, 0, 0.25);\n  transform: translateY(-1px);\n}\n.alert-banner.warning {\n  background: #FFFBEB;\n  color: #92400E;\n  border-color: var(--warning);\n}\n.alert-banner.danger {\n  background: #FEF2F2;\n  color: #991B1B;\n  border-color: var(--danger);\n}\n.alert-banner.expired {\n  background: #FEF2F2;\n  color: #991B1B;\n  border-color: #9B1C1C;\n}\n.page-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 28px;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n.page-header .header-left {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.page-header .header-left .page-icon {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 24px;\n  box-shadow: var(--shadow-sm);\n}\n.page-header .header-left .page-title {\n  font-size: 24px;\n  font-weight: 800;\n  margin: 0 0 2px;\n  color: var(--text-dark);\n}\n.page-header .header-left .page-subtitle {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n}\n.page-header .btn-edit-save {\n  background: var(--primary);\n  color: white;\n  border: none;\n  padding: 10px 20px;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  min-height: 44px;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  box-shadow: var(--shadow-sm);\n}\n.page-header .btn-edit-save .btn-icon {\n  font-size: 16px;\n}\n.page-header .btn-edit-save:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.profile-grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 24px;\n  margin-bottom: 24px;\n}\n@media (max-width: 1024px) {\n  .profile-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n  overflow: hidden;\n}\n.card:hover {\n  box-shadow: var(--shadow-md);\n  transform: translateY(-2px);\n}\n.card .card-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 16px 24px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: var(--r-lg) var(--r-lg) 0 0;\n  color: white;\n}\n.card .card-header h2 {\n  font-size: 16px;\n  font-weight: 800;\n  margin: 0;\n}\n.card .card-header .verified-badge {\n  background: #DCFCE7;\n  color: var(--success);\n  padding: 4px 10px;\n  border-radius: 30px;\n  font-size: 11px;\n  font-weight: 800;\n}\n.card .card-header .info-tooltip {\n  cursor: help;\n  background: rgba(255, 255, 255, 0.2);\n  width: 20px;\n  height: 20px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  font-size: 12px;\n  font-weight: 700;\n}\n.specialty-view {\n  padding: 20px 24px;\n}\n.specialty-view .specialty-main {\n  display: flex;\n  gap: 20px;\n  align-items: center;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n}\n.specialty-view .specialty-main .specialty-icon-wrap {\n  font-size: 48px;\n  background: var(--accent-light);\n  width: 80px;\n  height: 80px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 40px;\n}\n.specialty-view .specialty-main .specialty-title {\n  flex: 1;\n}\n.specialty-view .specialty-main .specialty-title .specialty-name {\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--primary);\n}\n.specialty-view .specialty-main .specialty-title .sub-specialty {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-medium);\n  margin-top: 4px;\n}\n.specialty-view .specialty-main .prc-badge {\n  background: var(--bg);\n  padding: 12px 16px;\n  border-radius: var(--r);\n  text-align: center;\n  min-width: 160px;\n}\n.specialty-view .specialty-main .prc-badge.expiring {\n  background: #FFFBEB;\n}\n.specialty-view .specialty-main .prc-badge .prc-label {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--text-medium);\n  display: block;\n}\n.specialty-view .specialty-main .prc-badge .prc-number {\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--primary);\n}\n.specialty-view .specialty-main .prc-badge .license-status {\n  font-size: 10px;\n  font-weight: 700;\n  color: var(--warning);\n  display: block;\n}\n.specialty-view .specialty-meta-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 16px;\n}\n@media (max-width: 768px) {\n  .specialty-view .specialty-meta-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n.specialty-view .specialty-meta-grid .meta-item .meta-label {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--text-medium);\n  display: block;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.specialty-view .specialty-meta-grid .meta-item .meta-value {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text-dark);\n}\n.specialty-view .specialty-meta-grid .meta-item .meta-value.expiring {\n  color: var(--warning);\n}\n.specialty-edit {\n  padding: 20px 24px;\n}\n.specialty-edit .form-row {\n  display: flex;\n  gap: 16px;\n  margin-bottom: 16px;\n  flex-wrap: wrap;\n}\n.specialty-edit .form-row .form-group {\n  flex: 1;\n  min-width: 160px;\n}\n.specialty-edit .form-row .form-group label {\n  font-size: 12px;\n  font-weight: 800;\n  display: block;\n  margin-bottom: 6px;\n  color: var(--text-medium);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.specialty-edit .form-row .form-group .form-input,\n.specialty-edit .form-row .form-group .form-select {\n  width: 100%;\n  padding: 8px 12px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  font-size: 14px;\n  font-weight: 500;\n  background: var(--card);\n  transition: var(--t);\n  color: var(--text-dark);\n}\n.specialty-edit .form-row .form-group .form-input:focus,\n.specialty-edit .form-row .form-group .form-select:focus {\n  outline: none;\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.requirements-content {\n  padding: 20px 24px;\n}\n.requirements-content .requirement-row {\n  display: flex;\n  justify-content: space-between;\n  margin-bottom: 12px;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.requirements-content .requirement-row strong {\n  font-weight: 800;\n}\n.requirements-content .requirement-row strong.earned {\n  color: var(--primary);\n}\n.requirements-content .requirement-row strong.warning {\n  color: var(--warning);\n}\n.requirements-content .requirement-row strong.success {\n  color: var(--success);\n}\n.requirements-content .progress-bar-container {\n  background: var(--border);\n  border-radius: 30px;\n  height: 8px;\n  margin: 16px 0;\n  overflow: hidden;\n}\n.requirements-content .progress-bar-container .progress-fill {\n  background:\n    linear-gradient(\n      90deg,\n      var(--accent),\n      var(--primary));\n  height: 100%;\n  border-radius: 30px;\n  transition: width 0.5s ease;\n}\n.requirements-content .other-requirements {\n  margin: 16px 0;\n}\n.requirements-content .other-requirements .req-item {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin-bottom: 10px;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.requirements-content .other-requirements .req-item.completed {\n  color: var(--success);\n}\n.requirements-content .other-requirements .req-item .req-check {\n  font-size: 16px;\n}\n.requirements-content .other-requirements .req-item .btn-icon-small {\n  background: none;\n  border: none;\n  cursor: pointer;\n  color: var(--text-muted);\n  padding: 0 8px;\n  min-height: 32px;\n  transition: var(--t);\n  font-weight: 700;\n}\n.requirements-content .other-requirements .req-item .btn-icon-small:hover {\n  color: var(--primary);\n}\n.requirements-content .full-width {\n  width: 100%;\n}\n.experience-grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 16px;\n  padding: 20px 24px;\n}\n@media (max-width: 640px) {\n  .experience-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.experience-grid .exp-item .exp-label {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--text-medium);\n  display: block;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.experience-grid .exp-item .exp-value {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text-dark);\n}\n.membership-list,\n.fellowship-list {\n  padding: 8px 0;\n}\n.membership-list .membership-item,\n.membership-list .fellowship-item,\n.fellowship-list .membership-item,\n.fellowship-list .fellowship-item {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 20px;\n  border-bottom: 1px solid var(--border);\n  flex-wrap: wrap;\n  transition: var(--t);\n}\n.membership-list .membership-item:hover,\n.membership-list .fellowship-item:hover,\n.fellowship-list .membership-item:hover,\n.fellowship-list .fellowship-item:hover {\n  background: var(--accent-light);\n}\n.membership-list .membership-item .membership-icon,\n.membership-list .membership-item .fellowship-icon,\n.membership-list .fellowship-item .membership-icon,\n.membership-list .fellowship-item .fellowship-icon,\n.fellowship-list .membership-item .membership-icon,\n.fellowship-list .membership-item .fellowship-icon,\n.fellowship-list .fellowship-item .membership-icon,\n.fellowship-list .fellowship-item .fellowship-icon {\n  font-size: 24px;\n}\n.membership-list .membership-item .membership-info,\n.membership-list .membership-item .fellowship-info,\n.membership-list .fellowship-item .membership-info,\n.membership-list .fellowship-item .fellowship-info,\n.fellowship-list .membership-item .membership-info,\n.fellowship-list .membership-item .fellowship-info,\n.fellowship-list .fellowship-item .membership-info,\n.fellowship-list .fellowship-item .fellowship-info {\n  flex: 1;\n  min-width: 140px;\n}\n.membership-list .membership-item .membership-info .membership-name,\n.membership-list .membership-item .membership-info .fellowship-name,\n.membership-list .membership-item .fellowship-info .membership-name,\n.membership-list .membership-item .fellowship-info .fellowship-name,\n.membership-list .fellowship-item .membership-info .membership-name,\n.membership-list .fellowship-item .membership-info .fellowship-name,\n.membership-list .fellowship-item .fellowship-info .membership-name,\n.membership-list .fellowship-item .fellowship-info .fellowship-name,\n.fellowship-list .membership-item .membership-info .membership-name,\n.fellowship-list .membership-item .membership-info .fellowship-name,\n.fellowship-list .membership-item .fellowship-info .membership-name,\n.fellowship-list .membership-item .fellowship-info .fellowship-name,\n.fellowship-list .fellowship-item .membership-info .membership-name,\n.fellowship-list .fellowship-item .membership-info .fellowship-name,\n.fellowship-list .fellowship-item .fellowship-info .membership-name,\n.fellowship-list .fellowship-item .fellowship-info .fellowship-name {\n  font-weight: 800;\n  font-size: 14px;\n  color: var(--text-dark);\n}\n.membership-list .membership-item .membership-info .membership-role,\n.membership-list .membership-item .membership-info .fellowship-org,\n.membership-list .membership-item .fellowship-info .membership-role,\n.membership-list .membership-item .fellowship-info .fellowship-org,\n.membership-list .fellowship-item .membership-info .membership-role,\n.membership-list .fellowship-item .membership-info .fellowship-org,\n.membership-list .fellowship-item .fellowship-info .membership-role,\n.membership-list .fellowship-item .fellowship-info .fellowship-org,\n.fellowship-list .membership-item .membership-info .membership-role,\n.fellowship-list .membership-item .membership-info .fellowship-org,\n.fellowship-list .membership-item .fellowship-info .membership-role,\n.fellowship-list .membership-item .fellowship-info .fellowship-org,\n.fellowship-list .fellowship-item .membership-info .membership-role,\n.fellowship-list .fellowship-item .membership-info .fellowship-org,\n.fellowship-list .fellowship-item .fellowship-info .membership-role,\n.fellowship-list .fellowship-item .fellowship-info .fellowship-org {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.membership-list .membership-item .membership-info .fellowship-year,\n.membership-list .membership-item .fellowship-info .fellowship-year,\n.membership-list .fellowship-item .membership-info .fellowship-year,\n.membership-list .fellowship-item .fellowship-info .fellowship-year,\n.fellowship-list .membership-item .membership-info .fellowship-year,\n.fellowship-list .membership-item .fellowship-info .fellowship-year,\n.fellowship-list .fellowship-item .membership-info .fellowship-year,\n.fellowship-list .fellowship-item .fellowship-info .fellowship-year {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--text-muted);\n  margin-top: 2px;\n}\n.membership-list .membership-item .status-badge,\n.membership-list .fellowship-item .status-badge,\n.fellowship-list .membership-item .status-badge,\n.fellowship-list .fellowship-item .status-badge {\n  font-size: 11px;\n  font-weight: 800;\n  padding: 3px 10px;\n  border-radius: 30px;\n}\n.membership-list .membership-item .status-badge.active,\n.membership-list .fellowship-item .status-badge.active,\n.fellowship-list .membership-item .status-badge.active,\n.fellowship-list .fellowship-item .status-badge.active {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.membership-list .membership-item .status-badge.inactive,\n.membership-list .fellowship-item .status-badge.inactive,\n.fellowship-list .membership-item .status-badge.inactive,\n.fellowship-list .fellowship-item .status-badge.inactive {\n  background: #FEF2F2;\n  color: var(--danger);\n}\n.membership-list .membership-item .icon-btn,\n.membership-list .fellowship-item .icon-btn,\n.fellowship-list .membership-item .icon-btn,\n.fellowship-list .fellowship-item .icon-btn {\n  background: none;\n  border: none;\n  cursor: pointer;\n  font-size: 16px;\n  min-width: 36px;\n  min-height: 36px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  transition: var(--t);\n  color: var(--text-muted);\n}\n.membership-list .membership-item .icon-btn:hover,\n.membership-list .fellowship-item .icon-btn:hover,\n.fellowship-list .membership-item .icon-btn:hover,\n.fellowship-list .fellowship-item .icon-btn:hover {\n  background: var(--accent-light);\n  color: var(--danger);\n  transform: scale(1.05);\n}\n.membership-list .membership-item .icon-btn.danger,\n.membership-list .fellowship-item .icon-btn.danger,\n.fellowship-list .membership-item .icon-btn.danger,\n.fellowship-list .fellowship-item .icon-btn.danger {\n  color: var(--danger);\n}\n.membership-list .empty-item,\n.fellowship-list .empty-item {\n  padding: 32px;\n  text-align: center;\n  font-weight: 600;\n  color: var(--text-muted);\n}\n.interest-tags {\n  padding: 20px 24px;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n}\n.interest-tags .interest-tag {\n  background: var(--accent-light);\n  padding: 6px 14px;\n  border-radius: 30px;\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--accent);\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  transition: var(--t);\n}\n.interest-tags .interest-tag .remove-interest {\n  background: none;\n  border: none;\n  cursor: pointer;\n  font-size: 16px;\n  line-height: 1;\n  color: var(--text-muted);\n  padding: 0;\n  transition: var(--t);\n}\n.interest-tags .interest-tag .remove-interest:hover {\n  color: var(--danger);\n  transform: scale(1.1);\n}\n.interest-tags .interest-tag.add-tag {\n  background: white;\n  border: 1px dashed var(--primary);\n  color: var(--primary);\n  cursor: pointer;\n  transition: var(--t);\n}\n.interest-tags .interest-tag.add-tag:hover {\n  background: var(--primary);\n  color: white;\n  transform: scale(1.02);\n  border-color: var(--primary);\n}\n.interest-tags .interest-add-row {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.interest-tags .interest-add-row .interest-input {\n  padding: 5px 10px;\n  border: 1px solid var(--accent);\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-dark);\n  outline: none;\n}\n.interest-tags .interest-add-row .interest-input:focus {\n  border-color: var(--primary);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.interest-tags .interest-add-row .btn-ghost.small {\n  padding: 5px 12px;\n}\n.distribution-chart {\n  padding: 20px 24px;\n}\n.distribution-chart .dist-row {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 12px;\n  flex-wrap: wrap;\n}\n.distribution-chart .dist-row .dist-label {\n  width: 140px;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.distribution-chart .dist-row .dist-label .dist-icon {\n  font-size: 16px;\n}\n.distribution-chart .dist-row .dist-label .dist-name {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-dark);\n}\n.distribution-chart .dist-row .dist-label .you-badge {\n  background: var(--primary);\n  color: white;\n  font-size: 9px;\n  font-weight: 800;\n  padding: 2px 6px;\n  border-radius: 10px;\n}\n.distribution-chart .dist-row .dist-bar-wrap {\n  flex: 1;\n  background: var(--border);\n  border-radius: 30px;\n  height: 8px;\n  overflow: hidden;\n}\n.distribution-chart .dist-row .dist-bar-wrap .dist-bar {\n  height: 100%;\n  border-radius: 30px;\n  transition: width 0.5s ease;\n  background: var(--accent);\n}\n.distribution-chart .dist-row .dist-bar-wrap .dist-bar.specialty-cardiology {\n  background: #E11D48;\n}\n.distribution-chart .dist-row .dist-bar-wrap .dist-bar.specialty-surgery {\n  background: #F97316;\n}\n.distribution-chart .dist-row .dist-bar-wrap .dist-bar.specialty-pediatrics {\n  background: #06B6D4;\n}\n.distribution-chart .dist-row .dist-bar-wrap .dist-bar.specialty-obgyn {\n  background: #EC489A;\n}\n.distribution-chart .dist-row .dist-bar-wrap .dist-bar.specialty-ophthalmology {\n  background: #8B5CF6;\n}\n.distribution-chart .dist-row .dist-bar-wrap .dist-bar.specialty-dermatology {\n  background: #10B981;\n}\n.distribution-chart .dist-row .dist-bar-wrap .dist-bar.specialty-internalmed {\n  background: #F59E0B;\n}\n.distribution-chart .dist-row .dist-bar-wrap .dist-bar.yours {\n  background: var(--primary);\n}\n.distribution-chart .dist-row .dist-count {\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--text-dark);\n  width: 70px;\n  text-align: right;\n}\n.linkedin-panel {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 20px 24px;\n  gap: 16px;\n  flex-wrap: wrap;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.linkedin-panel:hover {\n  box-shadow: var(--shadow-md);\n}\n.linkedin-panel .linkedin-left {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n}\n.linkedin-panel .linkedin-left .li-icon {\n  background: #0077B5;\n  color: white;\n  width: 44px;\n  height: 44px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 8px;\n  font-weight: 800;\n  font-size: 18px;\n}\n.linkedin-panel .linkedin-left .li-title {\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.linkedin-panel .linkedin-left .li-sub {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n}\n.linkedin-panel .btn-linkedin {\n  background: #0077B5;\n  color: white;\n  border: none;\n  padding: 10px 24px;\n  border-radius: 10px;\n  font-weight: 800;\n  font-size: 13px;\n  cursor: pointer;\n  min-height: 44px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.linkedin-panel .btn-linkedin:hover {\n  background: #005E8C;\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.toast {\n  position: fixed;\n  bottom: 24px;\n  right: 24px;\n  background: var(--card);\n  border-left: 4px solid var(--primary);\n  padding: 12px 20px;\n  border-radius: var(--r);\n  box-shadow: var(--shadow-lg);\n  z-index: 1200;\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text-dark);\n  opacity: 0;\n  transition: opacity 0.3s ease;\n  pointer-events: none;\n}\n.toast.show {\n  opacity: 1;\n}\n.btn-primary {\n  background: var(--primary);\n  color: white;\n  border: none;\n  padding: 10px 20px;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  min-height: 44px;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  box-shadow: var(--shadow-sm);\n}\n.btn-primary:not(:disabled):hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.btn-primary:disabled {\n  background: #CBD5E1;\n  color: #94A3B8;\n  cursor: not-allowed;\n  transform: none;\n}\n.btn-primary.full-width {\n  width: 100%;\n}\n.btn-ghost {\n  background: none;\n  border: 1px solid var(--border);\n  color: var(--text-medium);\n  padding: 5px 14px;\n  border-radius: 20px;\n  cursor: pointer;\n  min-height: 36px;\n  transition: var(--t);\n  font-weight: 700;\n}\n.btn-ghost:hover {\n  background: var(--accent-light);\n  color: var(--primary);\n  border-color: var(--accent);\n}\n.btn-ghost.small {\n  padding: 4px 10px;\n  font-size: 12px;\n  min-height: auto;\n}\n/*# sourceMappingURL=specialty-profile.component.css.map */\n'] }]
  }], () => [{ type: ProfileService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SpecialtyProfileComponent, { className: "SpecialtyProfileComponent", filePath: "app/pages/specialty-profile/specialty-profile.component.ts", lineNumber: 13 });
})();
export {
  SpecialtyProfileComponent
};
//# sourceMappingURL=chunk-25ATFWGZ.js.map
