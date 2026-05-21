import {
  TokenService
} from "./chunk-RLOKVC3F.js";
import {
  MissionService
} from "./chunk-L54A3STK.js";
import {
  ActivatedRoute,
  Router,
  RouterModule
} from "./chunk-P42OOR57.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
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
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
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
import "./chunk-YP43Q66R.js";

// src/app/pages/medical-mission/medical-mission.component.ts
function MedicalMissionComponent_button_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 23);
    \u0275\u0275listener("click", function MedicalMissionComponent_button_11_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.showCreateMission = true);
    });
    \u0275\u0275element(1, "i", 24);
    \u0275\u0275text(2, " Create Mission ");
    \u0275\u0275elementEnd();
  }
}
function MedicalMissionComponent_button_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 25);
    \u0275\u0275listener("click", function MedicalMissionComponent_button_33_Template_button_click_0_listener() {
      const t_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.activeTab = t_r4);
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r1.activeTab === t_r4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4, " ");
  }
}
function MedicalMissionComponent_div_35_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 44);
    \u0275\u0275text(1, "\u2705 Enrolled");
    \u0275\u0275elementEnd();
  }
}
function MedicalMissionComponent_div_35_div_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34);
    \u0275\u0275element(1, "i", 45);
    \u0275\u0275elementStart(2, "span", 46);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "number");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const m_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(4, 1, m_r6.patients_served), " patients served");
  }
}
function MedicalMissionComponent_div_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 26)(1, "div", 27)(2, "span", 28);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 29);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, MedicalMissionComponent_div_35_span_6_Template, 2, 0, "span", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "h3", 31);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 32);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 33)(12, "div", 34);
    \u0275\u0275element(13, "i", 35);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 34);
    \u0275\u0275element(17, "i", 36);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 34);
    \u0275\u0275element(20, "i", 37);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275template(22, MedicalMissionComponent_div_35_div_22_Template, 5, 3, "div", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 39)(24, "button", 40);
    \u0275\u0275listener("click", function MedicalMissionComponent_div_35_Template_button_click_24_listener() {
      const m_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleEnroll(m_r6));
    });
    \u0275\u0275element(25, "i", 41);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "button", 42);
    \u0275\u0275listener("click", function MedicalMissionComponent_div_35_Template_button_click_27_listener() {
      const m_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.viewMission(m_r6));
    });
    \u0275\u0275element(28, "i", 43);
    \u0275\u0275text(29, " Details");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const m_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.getTypeClass(m_r6.type));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getTypeLabel(m_r6.type));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.getStatusClass(m_r6.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r6.status);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", m_r6.is_enrolled && m_r6.status !== "completed");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r6.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r6.description);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(15, 19, m_r6.mission_date, "mediumDate"), "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", m_r6.location, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", m_r6.enrolled_count, " volunteers");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", m_r6.patients_served > 0);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("enrolled", m_r6.is_enrolled);
    \u0275\u0275property("disabled", m_r6.status === "completed");
    \u0275\u0275advance();
    \u0275\u0275classProp("bi-check-lg", m_r6.is_enrolled)("bi-calendar-plus", !m_r6.is_enrolled);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", m_r6.is_enrolled ? " Withdraw" : m_r6.status === "completed" ? " Completed" : " Enroll Now", " ");
  }
}
function MedicalMissionComponent_div_36_div_45_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 62);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r8 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r8);
  }
}
function MedicalMissionComponent_div_36_div_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 58)(1, "div", 59);
    \u0275\u0275text(2, "Services Offered");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 60);
    \u0275\u0275template(4, MedicalMissionComponent_div_36_div_45_span_4_Template, 2, 1, "span", 61);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", ctx_r1.selectedMission.services);
  }
}
function MedicalMissionComponent_div_36_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 47);
    \u0275\u0275listener("click", function MedicalMissionComponent_div_36_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectedMission = null);
    });
    \u0275\u0275elementStart(1, "div", 48);
    \u0275\u0275listener("click", function MedicalMissionComponent_div_36_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r7);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 49)(3, "div")(4, "span", 28);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "h2");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 50);
    \u0275\u0275listener("click", function MedicalMissionComponent_div_36_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectedMission = null);
    });
    \u0275\u0275element(9, "i", 51);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 52)(11, "div", 53)(12, "span", 54);
    \u0275\u0275text(13, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 53)(18, "span", 54);
    \u0275\u0275text(19, "Location");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 53)(23, "span", 54);
    \u0275\u0275text(24, "Volunteers");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span");
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 53)(28, "span", 54);
    \u0275\u0275text(29, "Patients Served");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "span");
    \u0275\u0275text(31);
    \u0275\u0275pipe(32, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 53)(34, "span", 54);
    \u0275\u0275text(35, "Organizer");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "span");
    \u0275\u0275text(37);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "div", 53)(39, "span", 54);
    \u0275\u0275text(40, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "span");
    \u0275\u0275text(42);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(43, "p", 55);
    \u0275\u0275text(44);
    \u0275\u0275elementEnd();
    \u0275\u0275template(45, MedicalMissionComponent_div_36_div_45_Template, 5, 1, "div", 56);
    \u0275\u0275elementStart(46, "div", 57)(47, "button", 40);
    \u0275\u0275listener("click", function MedicalMissionComponent_div_36_Template_button_click_47_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.toggleEnroll(ctx_r1.selectedMission);
      return \u0275\u0275resetView(ctx_r1.selectedMission = null);
    });
    \u0275\u0275element(48, "i", 41);
    \u0275\u0275text(49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "button", 42);
    \u0275\u0275listener("click", function MedicalMissionComponent_div_36_Template_button_click_50_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectedMission = null);
    });
    \u0275\u0275text(51, "Close");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", ctx_r1.getTypeClass(ctx_r1.selectedMission.type));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getTypeLabel(ctx_r1.selectedMission.type));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.selectedMission.title);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(16, 19, ctx_r1.selectedMission.mission_date, "mediumDate"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.selectedMission.location);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedMission.enrolled_count);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(32, 22, ctx_r1.selectedMission.patients_served));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.selectedMission.organizer);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedMission.status);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.selectedMission.full_description);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectedMission.services == null ? null : ctx_r1.selectedMission.services.length);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("enrolled", ctx_r1.selectedMission.is_enrolled);
    \u0275\u0275property("disabled", ctx_r1.selectedMission.status === "completed");
    \u0275\u0275advance();
    \u0275\u0275classProp("bi-check-lg", ctx_r1.selectedMission.is_enrolled)("bi-calendar-plus", !ctx_r1.selectedMission.is_enrolled);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.selectedMission.is_enrolled ? " Withdraw" : ctx_r1.selectedMission.status === "completed" ? " Completed" : " Enroll Now", " ");
  }
}
function MedicalMissionComponent_div_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 47);
    \u0275\u0275listener("click", function MedicalMissionComponent_div_37_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.showCreateMission = false);
    });
    \u0275\u0275elementStart(1, "div", 48);
    \u0275\u0275listener("click", function MedicalMissionComponent_div_37_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r9);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 49)(3, "h2");
    \u0275\u0275element(4, "i", 63);
    \u0275\u0275text(5, " Create Medical Mission");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 50);
    \u0275\u0275listener("click", function MedicalMissionComponent_div_37_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.showCreateMission = false);
    });
    \u0275\u0275element(7, "i", 51);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 64)(9, "label");
    \u0275\u0275text(10, "Mission Title");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "input", 65);
    \u0275\u0275twoWayListener("ngModelChange", function MedicalMissionComponent_div_37_Template_input_ngModelChange_11_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.newMission.title, $event) || (ctx_r1.newMission.title = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 64)(13, "label");
    \u0275\u0275text(14, "Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "select", 66);
    \u0275\u0275twoWayListener("ngModelChange", function MedicalMissionComponent_div_37_Template_select_ngModelChange_15_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.newMission.type, $event) || (ctx_r1.newMission.type = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(16, "option", 67);
    \u0275\u0275text(17, "Medical Mission");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "option", 68);
    \u0275\u0275text(19, "Community Service");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "option", 69);
    \u0275\u0275text(21, "Awareness Drive");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(22, "div", 64)(23, "label");
    \u0275\u0275text(24, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "input", 70);
    \u0275\u0275twoWayListener("ngModelChange", function MedicalMissionComponent_div_37_Template_input_ngModelChange_25_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.newMission.mission_date, $event) || (ctx_r1.newMission.mission_date = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 64)(27, "label");
    \u0275\u0275text(28, "Location");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "input", 66);
    \u0275\u0275twoWayListener("ngModelChange", function MedicalMissionComponent_div_37_Template_input_ngModelChange_29_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.newMission.location, $event) || (ctx_r1.newMission.location = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 64)(31, "label");
    \u0275\u0275text(32, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "textarea", 71);
    \u0275\u0275twoWayListener("ngModelChange", function MedicalMissionComponent_div_37_Template_textarea_ngModelChange_33_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.newMission.description, $event) || (ctx_r1.newMission.description = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "div", 57)(35, "button", 23);
    \u0275\u0275listener("click", function MedicalMissionComponent_div_37_Template_button_click_35_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.createMission());
    });
    \u0275\u0275text(36, "Create Mission");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "button", 42);
    \u0275\u0275listener("click", function MedicalMissionComponent_div_37_Template_button_click_37_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.showCreateMission = false);
    });
    \u0275\u0275text(38, "Cancel");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(11);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.newMission.title);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.newMission.type);
    \u0275\u0275advance(10);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.newMission.mission_date);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.newMission.location);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.newMission.description);
  }
}
var MedicalMissionComponent = class _MedicalMissionComponent {
  missionService;
  toast;
  tokenService;
  isAdmin = false;
  isLoading = true;
  activeTab = "All";
  tabs = ["All", "Upcoming", "Completed"];
  selectedMission = null;
  showCreateMission = false;
  isSaving = false;
  newMission = {
    title: "",
    type: "medical_mission",
    mission_date: "",
    location: "",
    description: "",
    full_description: "",
    organizer: "",
    services: [],
    volunteers_target: 0
  };
  missions = [];
  myEnrolledIds = /* @__PURE__ */ new Set();
  constructor(missionService, toast, tokenService) {
    this.missionService = missionService;
    this.toast = toast;
    this.tokenService = tokenService;
  }
  ngOnInit() {
    const user = this.tokenService.getUser();
    this.isAdmin = user?.role === "admin";
    this.loadMissions();
  }
  loadMissions() {
    this.isLoading = true;
    this.missionService.getAll().subscribe({
      next: (res) => {
        this.missions = res.data;
        this.isLoading = false;
        this.loadMyEnrollments();
      },
      error: () => {
        this.toast.show("Failed to load missions", "danger");
        this.isLoading = false;
      }
    });
  }
  loadMyEnrollments() {
    this.missionService.getMyEnrollments().subscribe({
      next: (res) => {
        this.myEnrolledIds = new Set(res.data.map((m) => m.id));
        this.missions.forEach((m) => m.is_enrolled = this.myEnrolledIds.has(m.id));
      },
      error: () => {
      }
    });
  }
  get totalMissions() {
    return this.missions.filter((m) => m.status === "completed").length;
  }
  get totalPatients() {
    return this.missions.reduce((s, m) => s + (m.patients_served || 0), 0);
  }
  get totalVolunteers() {
    return this.missions.reduce((s, m) => s + (m.enrolled_count || 0), 0);
  }
  get filteredMissions() {
    if (this.activeTab === "Upcoming")
      return this.missions.filter((m) => m.status === "upcoming" || m.status === "ongoing");
    if (this.activeTab === "Completed")
      return this.missions.filter((m) => m.status === "completed");
    return this.missions;
  }
  toggleEnroll(m) {
    if (m.status === "completed" || m.status === "cancelled")
      return;
    if (m.is_enrolled) {
      this.missionService.unenroll(m.id).subscribe({
        next: () => {
          m.is_enrolled = false;
          m.enrolled_count--;
          this.toast.show("Withdrawn from mission", "success");
        },
        error: (err) => this.toast.show(err.error?.message || "Failed to withdraw", "danger")
      });
    } else {
      this.missionService.enroll(m.id).subscribe({
        next: () => {
          m.is_enrolled = true;
          m.enrolled_count++;
          this.toast.show("Enrolled as volunteer!", "success");
        },
        error: (err) => this.toast.show(err.error?.message || "Failed to enroll", "danger")
      });
    }
  }
  viewMission(m) {
    this.selectedMission = m;
  }
  closeModal() {
    this.selectedMission = null;
  }
  getTypeLabel(type) {
    return { medical_mission: "Medical Mission", community_service: "Community Service", awareness_drive: "Awareness Drive" }[type] || type;
  }
  getTypeClass(type) {
    return { medical_mission: "mission", community_service: "community", awareness_drive: "awareness" }[type] || "mission";
  }
  getStatusClass(status) {
    switch (status) {
      case "upcoming":
        return "status-upcoming";
      case "ongoing":
        return "status-ongoing";
      case "completed":
        return "status-completed";
      case "cancelled":
        return "status-cancelled";
      default:
        return "";
    }
  }
  createMission() {
    if (!this.newMission.title || !this.newMission.mission_date) {
      this.toast.show("Title and date are required", "danger");
      return;
    }
    this.isSaving = true;
    this.missionService.create(this.newMission).subscribe({
      next: () => {
        this.isSaving = false;
        this.showCreateMission = false;
        this.newMission = { title: "", type: "medical_mission", mission_date: "", location: "", description: "", services: [], volunteers_target: 0 };
        this.loadMissions();
        this.toast.show("Mission created!", "success");
      },
      error: (err) => {
        this.isSaving = false;
        this.toast.show(err.error?.message || "Failed to create", "danger");
      }
    });
  }
  static \u0275fac = function MedicalMissionComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MedicalMissionComponent)(\u0275\u0275directiveInject(MissionService), \u0275\u0275directiveInject(ToastService), \u0275\u0275directiveInject(TokenService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MedicalMissionComponent, selectors: [["app-medical-missions"]], decls: 38, vars: 9, consts: [[1, "missions-page"], [1, "page-header"], [1, "header-left"], [1, "page-icon"], [1, "page-title"], [1, "page-subtitle"], [1, "header-actions"], ["class", "btn-primary", 3, "click", 4, "ngIf"], [1, "hero-banner"], [1, "hero-text"], [1, "hero-label"], [1, "hero-title"], [1, "hero-sub"], [1, "hero-stats"], [1, "hero-stat"], [1, "hs-num"], [1, "hs-label"], [1, "hero-stat", "patients"], [1, "filter-tabs"], ["class", "tab-btn", 3, "active", "click", 4, "ngFor", "ngForOf"], [1, "missions-grid"], ["class", "mission-card", 4, "ngFor", "ngForOf"], ["class", "modal-overlay", 3, "click", 4, "ngIf"], [1, "btn-primary", 3, "click"], [1, "bi", "bi-plus-lg", "me-1"], [1, "tab-btn", 3, "click"], [1, "mission-card"], [1, "card-top"], [1, "type-badge", 3, "ngClass"], [1, "status-badge", 3, "ngClass"], ["class", "enrolled-indicator", 4, "ngIf"], [1, "mission-title"], [1, "mission-desc"], [1, "mission-meta"], [1, "meta-item"], [1, "bi", "bi-calendar3"], [1, "bi", "bi-geo-alt"], [1, "bi", "bi-people"], ["class", "meta-item", 4, "ngIf"], [1, "card-footer"], [1, "btn-enroll", 3, "click", "disabled"], [1, "bi"], [1, "btn-outline", 3, "click"], [1, "bi", "bi-eye"], [1, "enrolled-indicator"], [1, "bi", "bi-heart"], [1, "patients-count"], [1, "modal-overlay", 3, "click"], [1, "modal-card", 3, "click"], [1, "modal-header"], [1, "close-btn", 3, "click"], [1, "bi", "bi-x-lg"], [1, "modal-details"], [1, "detail-item"], [1, "detail-label"], [1, "modal-desc"], ["class", "modal-services", 4, "ngIf"], [1, "modal-footer"], [1, "modal-services"], [1, "services-label"], [1, "services-tags"], ["class", "service-tag", 4, "ngFor", "ngForOf"], [1, "service-tag"], [1, "bi", "bi-plus-circle", "me-2"], [1, "form-group"], ["placeholder", "e.g. Medical Mission \u2014 Barangay Sto. Tomas", 1, "form-input", 3, "ngModelChange", "ngModel"], [1, "form-input", 3, "ngModelChange", "ngModel"], ["value", "medical_mission"], ["value", "community_service"], ["value", "awareness_drive"], ["type", "date", 1, "form-input", 3, "ngModelChange", "ngModel"], ["rows", "3", 1, "form-input", 3, "ngModelChange", "ngModel"]], template: function MedicalMissionComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
      \u0275\u0275text(4, "\u{1F3E5}");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div")(6, "h1", 4);
      \u0275\u0275text(7, "Medical Missions");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p", 5);
      \u0275\u0275text(9, "PMS Outreach Program \u2014 Providing free medical services to underserved communities across Pampanga");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(10, "div", 6);
      \u0275\u0275template(11, MedicalMissionComponent_button_11_Template, 3, 0, "button", 7);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(12, "div", 8)(13, "div", 9)(14, "div", 10);
      \u0275\u0275text(15, "PMS Outreach Program");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "div", 11);
      \u0275\u0275text(17, "Medical Mission Services");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "div", 12);
      \u0275\u0275text(19, "Bringing healthcare to every barangay, one mission at a time");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(20, "div", 13)(21, "div", 14)(22, "span", 15);
      \u0275\u0275text(23);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "span", 16);
      \u0275\u0275text(25, "Missions Done");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(26, "div", 17)(27, "span", 15);
      \u0275\u0275text(28);
      \u0275\u0275pipe(29, "number");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "span", 16);
      \u0275\u0275text(31, "Patients Served");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(32, "div", 18);
      \u0275\u0275template(33, MedicalMissionComponent_button_33_Template, 2, 3, "button", 19);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "div", 20);
      \u0275\u0275template(35, MedicalMissionComponent_div_35_Template, 30, 22, "div", 21);
      \u0275\u0275elementEnd();
      \u0275\u0275template(36, MedicalMissionComponent_div_36_Template, 52, 24, "div", 22)(37, MedicalMissionComponent_div_37_Template, 39, 5, "div", 22);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(11);
      \u0275\u0275property("ngIf", ctx.isAdmin);
      \u0275\u0275advance(12);
      \u0275\u0275textInterpolate(ctx.totalMissions);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(29, 7, ctx.totalPatients));
      \u0275\u0275advance(5);
      \u0275\u0275property("ngForOf", ctx.tabs);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.filteredMissions);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.selectedMission);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showCreateMission);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DecimalPipe, DatePipe, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 2px 6px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.05);\n  --shadow-md: 0 8px 20px rgba(0, 0, 0, 0.08);\n  --shadow-lg: 0 16px 32px rgba(0, 0, 0, 0.12);\n  --r: 12px;\n  --r-lg: 16px;\n  --r-xl: 24px;\n  --t: 280ms cubic-bezier(0.2, 0.9, 0.4, 1.1);\n}\n.missions-page[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    -apple-system,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (min-width: 1600px) {\n  .missions-page[_ngcontent-%COMP%] {\n    padding: 36px 48px;\n  }\n}\n@media (max-width: 768px) {\n  .missions-page[_ngcontent-%COMP%] {\n    padding: 20px;\n  }\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 32px;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n.page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 18px;\n}\n.page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .page-icon[_ngcontent-%COMP%] {\n  width: 56px;\n  height: 56px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 18px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 28px;\n  color: white;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .page-title[_ngcontent-%COMP%] {\n  font-size: 26px;\n  font-weight: 800;\n  margin: 0 0 4px;\n  color: var(--text-dark);\n  letter-spacing: -0.3px;\n}\n.page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .page-subtitle[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n  max-width: 560px;\n  line-height: 1.4;\n}\n.hero-banner[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      125deg,\n      var(--primary) 0%,\n      var(--accent) 100%);\n  border-radius: var(--r-xl);\n  padding: 32px 36px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 32px;\n  color: white;\n  box-shadow: var(--shadow-md);\n  position: relative;\n  overflow: hidden;\n}\n.hero-banner[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  top: -30%;\n  right: -10%;\n  width: 280px;\n  height: 280px;\n  background:\n    radial-gradient(\n      circle,\n      rgba(255, 255, 255, 0.08) 0%,\n      transparent 70%);\n  border-radius: 50%;\n  pointer-events: none;\n}\n@media (max-width: 768px) {\n  .hero-banner[_ngcontent-%COMP%] {\n    flex-direction: column;\n    text-align: center;\n    gap: 24px;\n    padding: 28px 24px;\n  }\n}\n.hero-banner[_ngcontent-%COMP%]   .hero-text[_ngcontent-%COMP%]   .hero-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 1.5px;\n  opacity: 0.8;\n  margin-bottom: 8px;\n}\n.hero-banner[_ngcontent-%COMP%]   .hero-text[_ngcontent-%COMP%]   .hero-title[_ngcontent-%COMP%] {\n  font-size: 32px;\n  font-weight: 800;\n  margin-bottom: 10px;\n  letter-spacing: -0.5px;\n}\n.hero-banner[_ngcontent-%COMP%]   .hero-text[_ngcontent-%COMP%]   .hero-sub[_ngcontent-%COMP%] {\n  font-size: 14px;\n  opacity: 0.9;\n  max-width: 460px;\n  line-height: 1.5;\n}\n.hero-banner[_ngcontent-%COMP%]   .hero-stats[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 20px;\n}\n@media (max-width: 768px) {\n  .hero-banner[_ngcontent-%COMP%]   .hero-stats[_ngcontent-%COMP%] {\n    width: 100%;\n    justify-content: center;\n  }\n}\n.hero-banner[_ngcontent-%COMP%]   .hero-stats[_ngcontent-%COMP%]   .hero-stat[_ngcontent-%COMP%] {\n  text-align: center;\n  background: rgba(255, 255, 255, 0.12);\n  backdrop-filter: blur(4px);\n  padding: 18px 28px;\n  border-radius: 20px;\n  min-width: 130px;\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  transition: var(--t);\n}\n.hero-banner[_ngcontent-%COMP%]   .hero-stats[_ngcontent-%COMP%]   .hero-stat[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.2);\n  transform: translateY(-3px);\n}\n.hero-banner[_ngcontent-%COMP%]   .hero-stats[_ngcontent-%COMP%]   .hero-stat[_ngcontent-%COMP%]   .hs-num[_ngcontent-%COMP%] {\n  font-size: 34px;\n  font-weight: 800;\n  display: block;\n  line-height: 1;\n  margin-bottom: 6px;\n}\n.hero-banner[_ngcontent-%COMP%]   .hero-stats[_ngcontent-%COMP%]   .hero-stat[_ngcontent-%COMP%]   .hs-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n  opacity: 0.9;\n  letter-spacing: 0.3px;\n}\n.filter-tabs[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4px;\n  border-bottom: 2px solid var(--border);\n  margin-bottom: 28px;\n  overflow-x: auto;\n  padding-bottom: 0;\n}\n.filter-tabs[_ngcontent-%COMP%]   .tab-btn[_ngcontent-%COMP%] {\n  padding: 10px 24px;\n  background: none;\n  border: none;\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text-muted);\n  cursor: pointer;\n  border-bottom: 2px solid transparent;\n  margin-bottom: -2px;\n  white-space: nowrap;\n  transition: var(--t);\n  border-radius: 12px 12px 0 0;\n}\n.filter-tabs[_ngcontent-%COMP%]   .tab-btn[_ngcontent-%COMP%]:hover {\n  color: var(--primary);\n  background: var(--accent-light);\n}\n.filter-tabs[_ngcontent-%COMP%]   .tab-btn.active[_ngcontent-%COMP%] {\n  color: var(--primary);\n  border-bottom-color: var(--primary);\n  font-weight: 800;\n}\n.missions-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 28px;\n}\n@media (max-width: 1024px) {\n  .missions-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 24px;\n  }\n}\n.mission-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  padding: 24px;\n  transition: var(--t);\n  cursor: pointer;\n  box-shadow: var(--shadow-sm);\n  border: 1px solid var(--border);\n  display: flex;\n  flex-direction: column;\n  position: relative;\n}\n.mission-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-5px);\n  box-shadow: var(--shadow-lg);\n  border-color: var(--accent);\n}\n.mission-card.completed[_ngcontent-%COMP%] {\n  border-left: 5px solid var(--success);\n}\n.mission-card.upcoming[_ngcontent-%COMP%] {\n  border-left: 5px solid var(--warning);\n}\n.mission-card[_ngcontent-%COMP%]   .card-top[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  align-items: center;\n  flex-wrap: wrap;\n  margin-bottom: 16px;\n}\n.mission-card[_ngcontent-%COMP%]   .card-top[_ngcontent-%COMP%]   .enrolled-indicator[_ngcontent-%COMP%] {\n  margin-left: auto;\n  font-size: 11px;\n  font-weight: 800;\n  background: #DCFCE7;\n  color: var(--success);\n  padding: 4px 12px;\n  border-radius: 30px;\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.mission-card[_ngcontent-%COMP%]   .card-top[_ngcontent-%COMP%]   .enrolled-indicator[_ngcontent-%COMP%]::before {\n  content: "\\2713";\n  font-weight: 900;\n}\n.mission-card[_ngcontent-%COMP%]   .type-badge[_ngcontent-%COMP%], \n.mission-card[_ngcontent-%COMP%]   .status-badge[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 800;\n  padding: 4px 12px;\n  border-radius: 30px;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.mission-card[_ngcontent-%COMP%]   .type-badge.mission[_ngcontent-%COMP%] {\n  background: #EDE9FE;\n  color: #5B21B6;\n}\n.mission-card[_ngcontent-%COMP%]   .type-badge.community[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #166534;\n}\n.mission-card[_ngcontent-%COMP%]   .type-badge.awareness[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.mission-card[_ngcontent-%COMP%]   .status-badge.completed[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.mission-card[_ngcontent-%COMP%]   .status-badge.upcoming[_ngcontent-%COMP%] {\n  background: #FFFBEB;\n  color: var(--warning);\n}\n.mission-card[_ngcontent-%COMP%]   .mission-title[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 800;\n  margin: 0 0 12px;\n  color: var(--text-dark);\n  line-height: 1.3;\n  letter-spacing: -0.3px;\n}\n.mission-card[_ngcontent-%COMP%]   .mission-desc[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-medium);\n  line-height: 1.5;\n  margin-bottom: 20px;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.mission-card[_ngcontent-%COMP%]   .mission-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 18px;\n  margin-bottom: 24px;\n}\n.mission-card[_ngcontent-%COMP%]   .mission-meta[_ngcontent-%COMP%]   .meta-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-muted);\n}\n.mission-card[_ngcontent-%COMP%]   .mission-meta[_ngcontent-%COMP%]   .meta-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--accent);\n}\n.mission-card[_ngcontent-%COMP%]   .mission-meta[_ngcontent-%COMP%]   .meta-item[_ngcontent-%COMP%]   .patients-count[_ngcontent-%COMP%] {\n  font-weight: 800;\n  color: var(--primary);\n}\n.mission-card[_ngcontent-%COMP%]   .card-footer[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  margin-top: auto;\n}\n.mission-card[_ngcontent-%COMP%]   .card-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 11px 0;\n  border-radius: 12px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  border: none;\n}\n.mission-card[_ngcontent-%COMP%]   .card-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:active {\n  transform: scale(0.97);\n}\n.mission-card[_ngcontent-%COMP%]   .card-footer[_ngcontent-%COMP%]   .btn-enroll[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  box-shadow: var(--shadow-sm);\n}\n.mission-card[_ngcontent-%COMP%]   .card-footer[_ngcontent-%COMP%]   .btn-enroll[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--primary-hover);\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n}\n.mission-card[_ngcontent-%COMP%]   .card-footer[_ngcontent-%COMP%]   .btn-enroll.enrolled[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  color: var(--accent);\n  border: 1px solid rgba(46, 125, 107, 0.3);\n  box-shadow: none;\n}\n.mission-card[_ngcontent-%COMP%]   .card-footer[_ngcontent-%COMP%]   .btn-enroll[_ngcontent-%COMP%]:disabled {\n  background: var(--bg);\n  color: var(--text-muted);\n  cursor: not-allowed;\n  transform: none;\n  box-shadow: none;\n}\n.mission-card[_ngcontent-%COMP%]   .card-footer[_ngcontent-%COMP%]   .btn-outline[_ngcontent-%COMP%] {\n  background: white;\n  border: 1px solid var(--border);\n  color: var(--text-medium);\n}\n.mission-card[_ngcontent-%COMP%]   .card-footer[_ngcontent-%COMP%]   .btn-outline[_ngcontent-%COMP%]:hover {\n  background: var(--bg);\n  border-color: var(--accent);\n  color: var(--primary);\n  transform: translateY(-2px);\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.7);\n  backdrop-filter: blur(5px);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 20px;\n  animation: _ngcontent-%COMP%_fadeIn 220ms ease;\n}\n.modal-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  max-width: 620px;\n  width: 100%;\n  max-height: 85vh;\n  overflow-y: auto;\n  box-shadow: var(--shadow-lg);\n  animation: _ngcontent-%COMP%_slideUp 260ms cubic-bezier(0.2, 0.95, 0.4, 1.05);\n}\n.modal-card[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 6px;\n}\n.modal-card[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: var(--bg);\n  border-radius: 3px;\n}\n.modal-card[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: var(--border);\n  border-radius: 3px;\n}\n.modal-card[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover {\n  background: var(--accent);\n}\n.modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 20px 28px;\n  background:\n    linear-gradient(\n      115deg,\n      var(--primary),\n      var(--accent));\n  border-radius: var(--r-xl) var(--r-xl) 0 0;\n  position: sticky;\n  top: 0;\n  z-index: 5;\n}\n.modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .type-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  background: rgba(255, 255, 255, 0.2);\n  padding: 4px 12px;\n  border-radius: 30px;\n  font-size: 10px;\n  font-weight: 800;\n  text-transform: uppercase;\n  color: white;\n  margin-bottom: 10px;\n}\n.modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 800;\n  margin: 0;\n  color: white;\n  letter-spacing: -0.3px;\n  line-height: 1.3;\n}\n.modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.2);\n  border: none;\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: var(--t);\n  color: white;\n  font-size: 18px;\n}\n.modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]:hover {\n  background: var(--danger);\n  transform: rotate(90deg);\n}\n.modal-card[_ngcontent-%COMP%]   .modal-details[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 16px;\n  margin: 28px 28px 24px;\n}\n.modal-card[_ngcontent-%COMP%]   .modal-details[_ngcontent-%COMP%]   .detail-item[_ngcontent-%COMP%] {\n  background: var(--bg);\n  padding: 14px 16px;\n  border-radius: var(--r);\n  border: 1px solid var(--border);\n  transition: var(--t);\n}\n.modal-card[_ngcontent-%COMP%]   .modal-details[_ngcontent-%COMP%]   .detail-item[_ngcontent-%COMP%]:hover {\n  border-color: var(--accent);\n  background: var(--accent-light);\n}\n.modal-card[_ngcontent-%COMP%]   .modal-details[_ngcontent-%COMP%]   .detail-item[_ngcontent-%COMP%]   .detail-label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 10px;\n  font-weight: 800;\n  color: var(--text-medium);\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  margin-bottom: 6px;\n}\n.modal-card[_ngcontent-%COMP%]   .modal-details[_ngcontent-%COMP%]   .detail-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:last-child {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n@media (max-width: 520px) {\n  .modal-card[_ngcontent-%COMP%]   .modal-details[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 12px;\n    margin: 20px 20px 16px;\n  }\n}\n.modal-card[_ngcontent-%COMP%]   .modal-desc[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 1.65;\n  color: var(--text-medium);\n  margin: 0 28px 24px;\n  padding-bottom: 12px;\n  border-bottom: 1px solid var(--border);\n}\n.modal-card[_ngcontent-%COMP%]   .modal-services[_ngcontent-%COMP%] {\n  margin: 0 28px 28px;\n}\n.modal-card[_ngcontent-%COMP%]   .modal-services[_ngcontent-%COMP%]   .services-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 800;\n  margin-bottom: 12px;\n  color: var(--text-dark);\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.modal-card[_ngcontent-%COMP%]   .modal-services[_ngcontent-%COMP%]   .services-tags[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n}\n.modal-card[_ngcontent-%COMP%]   .modal-services[_ngcontent-%COMP%]   .services-tags[_ngcontent-%COMP%]   .service-tag[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  color: var(--accent);\n  padding: 6px 14px;\n  border-radius: 40px;\n  font-size: 12px;\n  font-weight: 800;\n  transition: var(--t);\n}\n.modal-card[_ngcontent-%COMP%]   .modal-services[_ngcontent-%COMP%]   .services-tags[_ngcontent-%COMP%]   .service-tag[_ngcontent-%COMP%]:hover {\n  background: var(--accent);\n  color: white;\n  transform: translateY(-2px);\n}\n.modal-card[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n  padding: 0 28px;\n}\n.modal-card[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 12px;\n  font-weight: 800;\n  margin-bottom: 8px;\n  color: var(--text-medium);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.modal-card[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .form-input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 12px 14px;\n  border: 1.5px solid var(--border);\n  border-radius: var(--r);\n  font-size: 14px;\n  font-weight: 500;\n  transition: var(--t);\n  color: var(--text-dark);\n  background: var(--card);\n}\n.modal-card[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .form-input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--accent);\n  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.12);\n}\n.modal-card[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .form-input[_ngcontent-%COMP%]::placeholder {\n  color: var(--text-muted);\n  font-weight: 400;\n}\n.modal-card[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   textarea.form-input[_ngcontent-%COMP%] {\n  resize: vertical;\n  min-height: 90px;\n}\n.modal-card[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 14px;\n  justify-content: flex-end;\n  padding: 20px 28px;\n  border-top: 1px solid var(--border);\n  background: var(--bg);\n  border-radius: 0 0 var(--r-xl) var(--r-xl);\n}\n.modal-card[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  min-width: 130px;\n  padding: 11px 20px;\n  border-radius: 12px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  border: none;\n}\n.modal-card[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:active {\n  transform: scale(0.97);\n}\n.modal-card[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  box-shadow: var(--shadow-sm);\n}\n.modal-card[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n}\n.modal-card[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-outline[_ngcontent-%COMP%] {\n  background: white;\n  border: 1px solid var(--border);\n  color: var(--text-medium);\n}\n.modal-card[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-outline[_ngcontent-%COMP%]:hover {\n  background: var(--bg);\n  border-color: var(--accent);\n  color: var(--primary);\n  transform: translateY(-2px);\n}\n@media (max-width: 640px) {\n  .modal-card[_ngcontent-%COMP%] {\n    max-width: 95%;\n  }\n  .modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%] {\n    padding: 16px 20px;\n  }\n  .modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 18px;\n  }\n  .modal-card[_ngcontent-%COMP%]   .modal-details[_ngcontent-%COMP%] {\n    margin: 16px 20px;\n  }\n  .modal-card[_ngcontent-%COMP%]   .modal-desc[_ngcontent-%COMP%] {\n    margin: 0 20px 16px;\n  }\n  .modal-card[_ngcontent-%COMP%]   .modal-services[_ngcontent-%COMP%] {\n    margin: 0 20px 20px;\n  }\n  .modal-card[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n    padding: 0 20px;\n  }\n  .modal-card[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%] {\n    padding: 16px 20px;\n    flex-wrap: wrap;\n  }\n  .modal-card[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n    flex: 1;\n    min-width: auto;\n  }\n  .hero-banner[_ngcontent-%COMP%]   .hero-stats[_ngcontent-%COMP%]   .hero-stat[_ngcontent-%COMP%] {\n    padding: 12px 16px;\n    min-width: 100px;\n  }\n  .hero-banner[_ngcontent-%COMP%]   .hero-stats[_ngcontent-%COMP%]   .hero-stat[_ngcontent-%COMP%]   .hs-num[_ngcontent-%COMP%] {\n    font-size: 26px;\n  }\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(24px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*# sourceMappingURL=medical-mission.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MedicalMissionComponent, [{
    type: Component,
    args: [{ selector: "app-medical-missions", standalone: true, imports: [CommonModule, FormsModule], template: `<div class="missions-page">\r
  <!-- Page Header -->\r
  <div class="page-header">\r
    <div class="header-left">\r
      <span class="page-icon">\u{1F3E5}</span>\r
      <div>\r
        <h1 class="page-title">Medical Missions</h1>\r
        <p class="page-subtitle">PMS Outreach Program \u2014 Providing free medical services to underserved communities across Pampanga</p>\r
      </div>\r
    </div>\r
    <div class="header-actions">\r
      <button class="btn-primary" *ngIf="isAdmin" (click)="showCreateMission = true">\r
        <i class="bi bi-plus-lg me-1"></i> Create Mission\r
      </button>\r
    </div>\r
  </div>\r
\r
  <!-- Hero Banner (Green) -->\r
  <div class="hero-banner">\r
    <div class="hero-text">\r
      <div class="hero-label">PMS Outreach Program</div>\r
      <div class="hero-title">Medical Mission Services</div>\r
      <div class="hero-sub">Bringing healthcare to every barangay, one mission at a time</div>\r
    </div>\r
    <div class="hero-stats">\r
      <div class="hero-stat">\r
        <span class="hs-num">{{ totalMissions }}</span>\r
        <span class="hs-label">Missions Done</span>\r
      </div>\r
      <div class="hero-stat patients">\r
        <span class="hs-num">{{ totalPatients | number }}</span>\r
        <span class="hs-label">Patients Served</span>\r
      </div>\r
    </div>\r
  </div>\r
\r
  <!-- Filter Tabs -->\r
  <div class="filter-tabs">\r
    <button *ngFor="let t of tabs"\r
            class="tab-btn"\r
            [class.active]="activeTab === t"\r
            (click)="activeTab = t">\r
      {{ t }}\r
    </button>\r
  </div>\r
\r
  <!-- Missions Grid -->\r
  <div class="missions-grid">\r
    <div class="mission-card" *ngFor="let m of filteredMissions">\r
      <div class="card-top">\r
        <span class="type-badge" [ngClass]="getTypeClass(m.type)">{{ getTypeLabel(m.type) }}</span>\r
        <span class="status-badge" [ngClass]="getStatusClass(m.status)">{{ m.status }}</span>\r
        <span class="enrolled-indicator" *ngIf="m.is_enrolled && m.status !== 'completed'">\u2705 Enrolled</span>\r
      </div>\r
\r
      <h3 class="mission-title">{{ m.title }}</h3>\r
      <p class="mission-desc">{{ m.description }}</p>\r
\r
      <div class="mission-meta">\r
        <div class="meta-item"><i class="bi bi-calendar3"></i> {{ m.mission_date | date:'mediumDate' }}</div>\r
        <div class="meta-item"><i class="bi bi-geo-alt"></i> {{ m.location }}</div>\r
        <div class="meta-item"><i class="bi bi-people"></i> {{ m.enrolled_count }} volunteers</div>\r
        <div class="meta-item" *ngIf="m.patients_served > 0">\r
          <i class="bi bi-heart"></i>\r
          <span class="patients-count">{{ m.patients_served | number }} patients served</span>\r
        </div>\r
      </div>\r
\r
      <div class="card-footer">\r
        <button class="btn-enroll"\r
                [class.enrolled]="m.is_enrolled"\r
                [disabled]="m.status === 'completed'"\r
                (click)="toggleEnroll(m)">\r
          <i class="bi" [class.bi-check-lg]="m.is_enrolled" [class.bi-calendar-plus]="!m.is_enrolled"></i>\r
          {{ m.is_enrolled ? ' Withdraw' : (m.status === 'completed' ? ' Completed' : ' Enroll Now') }}\r
        </button>\r
        <button class="btn-outline" (click)="viewMission(m)"><i class="bi bi-eye"></i> Details</button>\r
      </div>\r
    </div>\r
  </div>\r
\r
  <!-- Mission Detail Modal -->\r
  <div class="modal-overlay" *ngIf="selectedMission" (click)="selectedMission = null">\r
    <div class="modal-card" (click)="$event.stopPropagation()">\r
      <div class="modal-header">\r
        <div>\r
          <span class="type-badge" [ngClass]="getTypeClass(selectedMission.type)">{{ getTypeLabel(selectedMission.type) }}</span>\r
          <h2>{{ selectedMission.title }}</h2>\r
        </div>\r
        <button class="close-btn" (click)="selectedMission = null"><i class="bi bi-x-lg"></i></button>\r
      </div>\r
      <div class="modal-details">\r
        <div class="detail-item"><span class="detail-label">Date</span><span>{{ selectedMission.mission_date | date:'mediumDate' }}</span></div>\r
        <div class="detail-item"><span class="detail-label">Location</span><span>{{ selectedMission.location }}</span></div>\r
        <div class="detail-item"><span class="detail-label">Volunteers</span><span>{{ selectedMission.enrolled_count }}</span></div>\r
        <div class="detail-item"><span class="detail-label">Patients Served</span><span>{{ selectedMission.patients_served | number }}</span></div>\r
        <div class="detail-item"><span class="detail-label">Organizer</span><span>{{ selectedMission.organizer }}</span></div>\r
        <div class="detail-item"><span class="detail-label">Status</span><span>{{ selectedMission.status }}</span></div>\r
      </div>\r
      <p class="modal-desc">{{ selectedMission.full_description }}</p>\r
      <div class="modal-services" *ngIf="selectedMission.services?.length">\r
        <div class="services-label">Services Offered</div>\r
        <div class="services-tags">\r
          <span class="service-tag" *ngFor="let s of selectedMission.services">{{ s }}</span>\r
        </div>\r
      </div>\r
      <div class="modal-footer">\r
        <button class="btn-enroll"\r
                [class.enrolled]="selectedMission.is_enrolled"\r
                [disabled]="selectedMission.status === 'completed'"\r
                (click)="toggleEnroll(selectedMission); selectedMission = null">\r
          <i class="bi" [class.bi-check-lg]="selectedMission.is_enrolled" [class.bi-calendar-plus]="!selectedMission.is_enrolled"></i>\r
          {{ selectedMission.is_enrolled ? ' Withdraw' : (selectedMission.status === 'completed' ? ' Completed' : ' Enroll Now') }}\r
        </button>\r
        <button class="btn-outline" (click)="selectedMission = null">Close</button>\r
      </div>\r
    </div>\r
  </div>\r
\r
  <!-- Create Mission Modal (Admin only) -->\r
  <div class="modal-overlay" *ngIf="showCreateMission" (click)="showCreateMission = false">\r
    <div class="modal-card" (click)="$event.stopPropagation()">\r
      <div class="modal-header">\r
        <h2><i class="bi bi-plus-circle me-2"></i> Create Medical Mission</h2>\r
        <button class="close-btn" (click)="showCreateMission = false"><i class="bi bi-x-lg"></i></button>\r
      </div>\r
      <div class="form-group">\r
        <label>Mission Title</label>\r
        <input [(ngModel)]="newMission.title" class="form-input" placeholder="e.g. Medical Mission \u2014 Barangay Sto. Tomas" />\r
      </div>\r
      <div class="form-group">\r
        <label>Type</label>\r
        <select [(ngModel)]="newMission.type" class="form-input">\r
          <option value="medical_mission">Medical Mission</option>\r
          <option value="community_service">Community Service</option>\r
          <option value="awareness_drive">Awareness Drive</option>\r
        </select>\r
      </div>\r
      <div class="form-group">\r
        <label>Date</label>\r
        <input [(ngModel)]="newMission.mission_date" type="date" class="form-input" />\r
      </div>\r
      <div class="form-group">\r
        <label>Location</label>\r
        <input [(ngModel)]="newMission.location" class="form-input" />\r
      </div>\r
      <div class="form-group">\r
        <label>Description</label>\r
        <textarea [(ngModel)]="newMission.description" class="form-input" rows="3"></textarea>\r
      </div>\r
      <div class="modal-footer">\r
        <button class="btn-primary" (click)="createMission()">Create Mission</button>\r
        <button class="btn-outline" (click)="showCreateMission = false">Cancel</button>\r
      </div>\r
    </div>\r
  </div>\r
</div>`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/medical-mission/medical-mission.component.scss */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 2px 6px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.05);\n  --shadow-md: 0 8px 20px rgba(0, 0, 0, 0.08);\n  --shadow-lg: 0 16px 32px rgba(0, 0, 0, 0.12);\n  --r: 12px;\n  --r-lg: 16px;\n  --r-xl: 24px;\n  --t: 280ms cubic-bezier(0.2, 0.9, 0.4, 1.1);\n}\n.missions-page {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    -apple-system,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (min-width: 1600px) {\n  .missions-page {\n    padding: 36px 48px;\n  }\n}\n@media (max-width: 768px) {\n  .missions-page {\n    padding: 20px;\n  }\n}\n.page-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 32px;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n.page-header .header-left {\n  display: flex;\n  align-items: center;\n  gap: 18px;\n}\n.page-header .header-left .page-icon {\n  width: 56px;\n  height: 56px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 18px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 28px;\n  color: white;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.page-header .header-left .page-title {\n  font-size: 26px;\n  font-weight: 800;\n  margin: 0 0 4px;\n  color: var(--text-dark);\n  letter-spacing: -0.3px;\n}\n.page-header .header-left .page-subtitle {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n  max-width: 560px;\n  line-height: 1.4;\n}\n.hero-banner {\n  background:\n    linear-gradient(\n      125deg,\n      var(--primary) 0%,\n      var(--accent) 100%);\n  border-radius: var(--r-xl);\n  padding: 32px 36px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 32px;\n  color: white;\n  box-shadow: var(--shadow-md);\n  position: relative;\n  overflow: hidden;\n}\n.hero-banner::before {\n  content: "";\n  position: absolute;\n  top: -30%;\n  right: -10%;\n  width: 280px;\n  height: 280px;\n  background:\n    radial-gradient(\n      circle,\n      rgba(255, 255, 255, 0.08) 0%,\n      transparent 70%);\n  border-radius: 50%;\n  pointer-events: none;\n}\n@media (max-width: 768px) {\n  .hero-banner {\n    flex-direction: column;\n    text-align: center;\n    gap: 24px;\n    padding: 28px 24px;\n  }\n}\n.hero-banner .hero-text .hero-label {\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 1.5px;\n  opacity: 0.8;\n  margin-bottom: 8px;\n}\n.hero-banner .hero-text .hero-title {\n  font-size: 32px;\n  font-weight: 800;\n  margin-bottom: 10px;\n  letter-spacing: -0.5px;\n}\n.hero-banner .hero-text .hero-sub {\n  font-size: 14px;\n  opacity: 0.9;\n  max-width: 460px;\n  line-height: 1.5;\n}\n.hero-banner .hero-stats {\n  display: flex;\n  gap: 20px;\n}\n@media (max-width: 768px) {\n  .hero-banner .hero-stats {\n    width: 100%;\n    justify-content: center;\n  }\n}\n.hero-banner .hero-stats .hero-stat {\n  text-align: center;\n  background: rgba(255, 255, 255, 0.12);\n  backdrop-filter: blur(4px);\n  padding: 18px 28px;\n  border-radius: 20px;\n  min-width: 130px;\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  transition: var(--t);\n}\n.hero-banner .hero-stats .hero-stat:hover {\n  background: rgba(255, 255, 255, 0.2);\n  transform: translateY(-3px);\n}\n.hero-banner .hero-stats .hero-stat .hs-num {\n  font-size: 34px;\n  font-weight: 800;\n  display: block;\n  line-height: 1;\n  margin-bottom: 6px;\n}\n.hero-banner .hero-stats .hero-stat .hs-label {\n  font-size: 12px;\n  font-weight: 700;\n  opacity: 0.9;\n  letter-spacing: 0.3px;\n}\n.filter-tabs {\n  display: flex;\n  gap: 4px;\n  border-bottom: 2px solid var(--border);\n  margin-bottom: 28px;\n  overflow-x: auto;\n  padding-bottom: 0;\n}\n.filter-tabs .tab-btn {\n  padding: 10px 24px;\n  background: none;\n  border: none;\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text-muted);\n  cursor: pointer;\n  border-bottom: 2px solid transparent;\n  margin-bottom: -2px;\n  white-space: nowrap;\n  transition: var(--t);\n  border-radius: 12px 12px 0 0;\n}\n.filter-tabs .tab-btn:hover {\n  color: var(--primary);\n  background: var(--accent-light);\n}\n.filter-tabs .tab-btn.active {\n  color: var(--primary);\n  border-bottom-color: var(--primary);\n  font-weight: 800;\n}\n.missions-grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 28px;\n}\n@media (max-width: 1024px) {\n  .missions-grid {\n    grid-template-columns: 1fr;\n    gap: 24px;\n  }\n}\n.mission-card {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  padding: 24px;\n  transition: var(--t);\n  cursor: pointer;\n  box-shadow: var(--shadow-sm);\n  border: 1px solid var(--border);\n  display: flex;\n  flex-direction: column;\n  position: relative;\n}\n.mission-card:hover {\n  transform: translateY(-5px);\n  box-shadow: var(--shadow-lg);\n  border-color: var(--accent);\n}\n.mission-card.completed {\n  border-left: 5px solid var(--success);\n}\n.mission-card.upcoming {\n  border-left: 5px solid var(--warning);\n}\n.mission-card .card-top {\n  display: flex;\n  gap: 10px;\n  align-items: center;\n  flex-wrap: wrap;\n  margin-bottom: 16px;\n}\n.mission-card .card-top .enrolled-indicator {\n  margin-left: auto;\n  font-size: 11px;\n  font-weight: 800;\n  background: #DCFCE7;\n  color: var(--success);\n  padding: 4px 12px;\n  border-radius: 30px;\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.mission-card .card-top .enrolled-indicator::before {\n  content: "\\2713";\n  font-weight: 900;\n}\n.mission-card .type-badge,\n.mission-card .status-badge {\n  font-size: 10px;\n  font-weight: 800;\n  padding: 4px 12px;\n  border-radius: 30px;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.mission-card .type-badge.mission {\n  background: #EDE9FE;\n  color: #5B21B6;\n}\n.mission-card .type-badge.community {\n  background: #DCFCE7;\n  color: #166534;\n}\n.mission-card .type-badge.awareness {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.mission-card .status-badge.completed {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.mission-card .status-badge.upcoming {\n  background: #FFFBEB;\n  color: var(--warning);\n}\n.mission-card .mission-title {\n  font-size: 20px;\n  font-weight: 800;\n  margin: 0 0 12px;\n  color: var(--text-dark);\n  line-height: 1.3;\n  letter-spacing: -0.3px;\n}\n.mission-card .mission-desc {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-medium);\n  line-height: 1.5;\n  margin-bottom: 20px;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.mission-card .mission-meta {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 18px;\n  margin-bottom: 24px;\n}\n.mission-card .mission-meta .meta-item {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-muted);\n}\n.mission-card .mission-meta .meta-item i {\n  font-size: 14px;\n  color: var(--accent);\n}\n.mission-card .mission-meta .meta-item .patients-count {\n  font-weight: 800;\n  color: var(--primary);\n}\n.mission-card .card-footer {\n  display: flex;\n  gap: 12px;\n  margin-top: auto;\n}\n.mission-card .card-footer button {\n  flex: 1;\n  padding: 11px 0;\n  border-radius: 12px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  border: none;\n}\n.mission-card .card-footer button:active {\n  transform: scale(0.97);\n}\n.mission-card .card-footer .btn-enroll {\n  background: var(--primary);\n  color: white;\n  box-shadow: var(--shadow-sm);\n}\n.mission-card .card-footer .btn-enroll:hover:not(:disabled) {\n  background: var(--primary-hover);\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n}\n.mission-card .card-footer .btn-enroll.enrolled {\n  background: var(--accent-light);\n  color: var(--accent);\n  border: 1px solid rgba(46, 125, 107, 0.3);\n  box-shadow: none;\n}\n.mission-card .card-footer .btn-enroll:disabled {\n  background: var(--bg);\n  color: var(--text-muted);\n  cursor: not-allowed;\n  transform: none;\n  box-shadow: none;\n}\n.mission-card .card-footer .btn-outline {\n  background: white;\n  border: 1px solid var(--border);\n  color: var(--text-medium);\n}\n.mission-card .card-footer .btn-outline:hover {\n  background: var(--bg);\n  border-color: var(--accent);\n  color: var(--primary);\n  transform: translateY(-2px);\n}\n.modal-overlay {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.7);\n  backdrop-filter: blur(5px);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 20px;\n  animation: fadeIn 220ms ease;\n}\n.modal-card {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  max-width: 620px;\n  width: 100%;\n  max-height: 85vh;\n  overflow-y: auto;\n  box-shadow: var(--shadow-lg);\n  animation: slideUp 260ms cubic-bezier(0.2, 0.95, 0.4, 1.05);\n}\n.modal-card::-webkit-scrollbar {\n  width: 6px;\n}\n.modal-card::-webkit-scrollbar-track {\n  background: var(--bg);\n  border-radius: 3px;\n}\n.modal-card::-webkit-scrollbar-thumb {\n  background: var(--border);\n  border-radius: 3px;\n}\n.modal-card::-webkit-scrollbar-thumb:hover {\n  background: var(--accent);\n}\n.modal-card .modal-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 20px 28px;\n  background:\n    linear-gradient(\n      115deg,\n      var(--primary),\n      var(--accent));\n  border-radius: var(--r-xl) var(--r-xl) 0 0;\n  position: sticky;\n  top: 0;\n  z-index: 5;\n}\n.modal-card .modal-header .type-badge {\n  display: inline-block;\n  background: rgba(255, 255, 255, 0.2);\n  padding: 4px 12px;\n  border-radius: 30px;\n  font-size: 10px;\n  font-weight: 800;\n  text-transform: uppercase;\n  color: white;\n  margin-bottom: 10px;\n}\n.modal-card .modal-header h2 {\n  font-size: 22px;\n  font-weight: 800;\n  margin: 0;\n  color: white;\n  letter-spacing: -0.3px;\n  line-height: 1.3;\n}\n.modal-card .modal-header .close-btn {\n  background: rgba(255, 255, 255, 0.2);\n  border: none;\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: var(--t);\n  color: white;\n  font-size: 18px;\n}\n.modal-card .modal-header .close-btn:hover {\n  background: var(--danger);\n  transform: rotate(90deg);\n}\n.modal-card .modal-details {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 16px;\n  margin: 28px 28px 24px;\n}\n.modal-card .modal-details .detail-item {\n  background: var(--bg);\n  padding: 14px 16px;\n  border-radius: var(--r);\n  border: 1px solid var(--border);\n  transition: var(--t);\n}\n.modal-card .modal-details .detail-item:hover {\n  border-color: var(--accent);\n  background: var(--accent-light);\n}\n.modal-card .modal-details .detail-item .detail-label {\n  display: block;\n  font-size: 10px;\n  font-weight: 800;\n  color: var(--text-medium);\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  margin-bottom: 6px;\n}\n.modal-card .modal-details .detail-item span:last-child {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n@media (max-width: 520px) {\n  .modal-card .modal-details {\n    grid-template-columns: 1fr;\n    gap: 12px;\n    margin: 20px 20px 16px;\n  }\n}\n.modal-card .modal-desc {\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 1.65;\n  color: var(--text-medium);\n  margin: 0 28px 24px;\n  padding-bottom: 12px;\n  border-bottom: 1px solid var(--border);\n}\n.modal-card .modal-services {\n  margin: 0 28px 28px;\n}\n.modal-card .modal-services .services-label {\n  font-size: 12px;\n  font-weight: 800;\n  margin-bottom: 12px;\n  color: var(--text-dark);\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.modal-card .modal-services .services-tags {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n}\n.modal-card .modal-services .services-tags .service-tag {\n  background: var(--accent-light);\n  color: var(--accent);\n  padding: 6px 14px;\n  border-radius: 40px;\n  font-size: 12px;\n  font-weight: 800;\n  transition: var(--t);\n}\n.modal-card .modal-services .services-tags .service-tag:hover {\n  background: var(--accent);\n  color: white;\n  transform: translateY(-2px);\n}\n.modal-card .form-group {\n  margin-bottom: 20px;\n  padding: 0 28px;\n}\n.modal-card .form-group label {\n  display: block;\n  font-size: 12px;\n  font-weight: 800;\n  margin-bottom: 8px;\n  color: var(--text-medium);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.modal-card .form-group .form-input {\n  width: 100%;\n  padding: 12px 14px;\n  border: 1.5px solid var(--border);\n  border-radius: var(--r);\n  font-size: 14px;\n  font-weight: 500;\n  transition: var(--t);\n  color: var(--text-dark);\n  background: var(--card);\n}\n.modal-card .form-group .form-input:focus {\n  outline: none;\n  border-color: var(--accent);\n  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.12);\n}\n.modal-card .form-group .form-input::placeholder {\n  color: var(--text-muted);\n  font-weight: 400;\n}\n.modal-card .form-group textarea.form-input {\n  resize: vertical;\n  min-height: 90px;\n}\n.modal-card .modal-footer {\n  display: flex;\n  gap: 14px;\n  justify-content: flex-end;\n  padding: 20px 28px;\n  border-top: 1px solid var(--border);\n  background: var(--bg);\n  border-radius: 0 0 var(--r-xl) var(--r-xl);\n}\n.modal-card .modal-footer button {\n  min-width: 130px;\n  padding: 11px 20px;\n  border-radius: 12px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  border: none;\n}\n.modal-card .modal-footer button:active {\n  transform: scale(0.97);\n}\n.modal-card .modal-footer .btn-primary {\n  background: var(--primary);\n  color: white;\n  box-shadow: var(--shadow-sm);\n}\n.modal-card .modal-footer .btn-primary:hover {\n  background: var(--primary-hover);\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n}\n.modal-card .modal-footer .btn-outline {\n  background: white;\n  border: 1px solid var(--border);\n  color: var(--text-medium);\n}\n.modal-card .modal-footer .btn-outline:hover {\n  background: var(--bg);\n  border-color: var(--accent);\n  color: var(--primary);\n  transform: translateY(-2px);\n}\n@media (max-width: 640px) {\n  .modal-card {\n    max-width: 95%;\n  }\n  .modal-card .modal-header {\n    padding: 16px 20px;\n  }\n  .modal-card .modal-header h2 {\n    font-size: 18px;\n  }\n  .modal-card .modal-details {\n    margin: 16px 20px;\n  }\n  .modal-card .modal-desc {\n    margin: 0 20px 16px;\n  }\n  .modal-card .modal-services {\n    margin: 0 20px 20px;\n  }\n  .modal-card .form-group {\n    padding: 0 20px;\n  }\n  .modal-card .modal-footer {\n    padding: 16px 20px;\n    flex-wrap: wrap;\n  }\n  .modal-card .modal-footer button {\n    flex: 1;\n    min-width: auto;\n  }\n  .hero-banner .hero-stats .hero-stat {\n    padding: 12px 16px;\n    min-width: 100px;\n  }\n  .hero-banner .hero-stats .hero-stat .hs-num {\n    font-size: 26px;\n  }\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(24px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*# sourceMappingURL=medical-mission.component.css.map */\n'] }]
  }], () => [{ type: MissionService }, { type: ToastService }, { type: TokenService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MedicalMissionComponent, { className: "MedicalMissionComponent", filePath: "app/pages/medical-mission/medical-mission.component.ts", lineNumber: 15 });
})();

// src/app/pages/voluntary-activities/voluntary-activities.component.ts
function VoluntaryActivitiesComponent_button_57_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 29);
    \u0275\u0275listener("click", function VoluntaryActivitiesComponent_button_57_Template_button_click_0_listener() {
      const t_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.activeTab = t_r2);
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r2.activeTab === t_r2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2, " ");
  }
}
function VoluntaryActivitiesComponent_div_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30);
    \u0275\u0275element(1, "div", 31);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Loading activities\u2026");
    \u0275\u0275elementEnd()();
  }
}
function VoluntaryActivitiesComponent_div_59_div_1_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 52);
    \u0275\u0275element(1, "i", 53);
    \u0275\u0275text(2, " Enrolled ");
    \u0275\u0275elementEnd();
  }
}
function VoluntaryActivitiesComponent_div_59_div_1_div_22_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 60);
    \u0275\u0275element(1, "i", 61);
    \u0275\u0275text(2, " Capacity reached ");
    \u0275\u0275elementEnd();
  }
}
function VoluntaryActivitiesComponent_div_59_div_1_div_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 54)(1, "div", 55)(2, "span");
    \u0275\u0275element(3, "i", 56);
    \u0275\u0275text(4, " Volunteers");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 57);
    \u0275\u0275element(8, "div", 58);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, VoluntaryActivitiesComponent_div_59_div_1_div_22_div_9_Template, 3, 0, "div", 59);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const act_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2("", act_r5.enrolled_count, " / ", act_r5.volunteers_target, "");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r2.getCapacityPct(act_r5), "%");
    \u0275\u0275classProp("full", ctx_r2.isCapacityFull(act_r5));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.isCapacityFull(act_r5));
  }
}
function VoluntaryActivitiesComponent_div_59_div_1_div_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 62);
    \u0275\u0275element(1, "i", 20);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "number");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const act_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(4, 1, act_r5.patients_served), " patients served");
  }
}
function VoluntaryActivitiesComponent_div_59_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 35)(1, "div", 36)(2, "span", 37);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 38);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, VoluntaryActivitiesComponent_div_59_div_1_span_6_Template, 3, 0, "span", 39);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "h3", 40);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 41);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 42)(12, "div", 43);
    \u0275\u0275element(13, "i", 44);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 43);
    \u0275\u0275element(17, "i", 45);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 43);
    \u0275\u0275element(20, "i", 46);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(22, VoluntaryActivitiesComponent_div_59_div_1_div_22_Template, 10, 7, "div", 47)(23, VoluntaryActivitiesComponent_div_59_div_1_div_23_Template, 5, 3, "div", 48);
    \u0275\u0275elementStart(24, "div", 49)(25, "button", 50);
    \u0275\u0275listener("click", function VoluntaryActivitiesComponent_div_59_div_1_Template_button_click_25_listener() {
      const act_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggleJoin(act_r5));
    });
    \u0275\u0275element(26, "i", 51);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const act_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("enrolled", act_r5.is_enrolled);
    \u0275\u0275property("ngClass", ctx_r2.getTypeClass(act_r5.type));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r2.getTypeClass(act_r5.type));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.getTypeLabel(act_r5.type), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.getStatusClass(act_r5.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", act_r5.status, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", act_r5.is_enrolled && act_r5.status !== "completed");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(act_r5.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(act_r5.description);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(15, 27, act_r5.mission_date, "mediumDate"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", act_r5.location || "\u2014", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", act_r5.organizer || "PMS", " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", act_r5.status !== "completed");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", act_r5.patients_served > 0);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("enrolled", act_r5.is_enrolled)("full", ctx_r2.isCapacityFull(act_r5) && !act_r5.is_enrolled);
    \u0275\u0275property("disabled", act_r5.status === "completed" || act_r5.status === "cancelled" || ctx_r2.isCapacityFull(act_r5) && !act_r5.is_enrolled);
    \u0275\u0275advance();
    \u0275\u0275classProp("bi-check-lg", act_r5.is_enrolled)("bi-calendar-plus", !act_r5.is_enrolled && !ctx_r2.isCapacityFull(act_r5))("bi-slash-circle", ctx_r2.isCapacityFull(act_r5) && !act_r5.is_enrolled);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", act_r5.is_enrolled ? "Withdraw" : act_r5.status === "completed" || act_r5.status === "cancelled" ? act_r5.status === "completed" ? "Completed" : "Cancelled" : ctx_r2.isCapacityFull(act_r5) ? "Full" : "Join Now", " ");
  }
}
function VoluntaryActivitiesComponent_div_59_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 63);
    \u0275\u0275element(1, "i", 64);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("No activities found", ctx_r2.searchTerm ? " matching your search" : " in this category", ".");
  }
}
function VoluntaryActivitiesComponent_div_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32);
    \u0275\u0275template(1, VoluntaryActivitiesComponent_div_59_div_1_Template, 28, 30, "div", 33)(2, VoluntaryActivitiesComponent_div_59_div_2_Template, 4, 1, "div", 34);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.filteredActivities);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.filteredActivities.length === 0);
  }
}
var VoluntaryActivitiesComponent = class _VoluntaryActivitiesComponent {
  missionService;
  toast;
  isLoading = false;
  activeTab = "All";
  tabs = ["All", "Upcoming", "Completed"];
  searchTerm = "";
  activities = [];
  constructor(missionService, toast) {
    this.missionService = missionService;
    this.toast = toast;
  }
  ngOnInit() {
    this.loadActivities();
  }
  loadActivities() {
    this.isLoading = true;
    this.missionService.getAll().subscribe({
      next: (res) => {
        this.activities = res.data;
        this.isLoading = false;
      },
      error: () => {
        this.toast.show("Failed to load activities", "danger");
        this.isLoading = false;
      }
    });
  }
  get filteredActivities() {
    let list = [...this.activities];
    if (this.searchTerm.trim()) {
      const q = this.searchTerm.toLowerCase();
      list = list.filter((a) => a.title.toLowerCase().includes(q) || (a.location ?? "").toLowerCase().includes(q) || (a.description ?? "").toLowerCase().includes(q));
    }
    if (this.activeTab === "Upcoming") {
      list = list.filter((a) => a.status === "upcoming" || a.status === "ongoing");
    } else if (this.activeTab === "Completed") {
      list = list.filter((a) => a.status === "completed");
    }
    return list;
  }
  get totalJoined() {
    return this.activities.filter((a) => a.is_enrolled).length;
  }
  get upcomingCount() {
    return this.activities.filter((a) => a.status === "upcoming" || a.status === "ongoing").length;
  }
  get completedCount() {
    return this.activities.filter((a) => a.status === "completed").length;
  }
  get totalPatientsServed() {
    return this.activities.reduce((sum, a) => sum + (a.patients_served || 0), 0);
  }
  getTypeClass(type) {
    const map = {
      medical_mission: "type-medical",
      community_service: "type-community",
      awareness_drive: "type-awareness"
    };
    return map[type] ?? "";
  }
  getTypeLabel(type) {
    const map = {
      medical_mission: "Medical Mission",
      community_service: "Community Service",
      awareness_drive: "Awareness Drive"
    };
    return map[type] ?? type;
  }
  getStatusClass(status) {
    return `status-${status}`;
  }
  getCapacityPct(activity) {
    if (!activity.volunteers_target)
      return 0;
    return Math.min(100, Math.round(activity.enrolled_count / activity.volunteers_target * 100));
  }
  isCapacityFull(activity) {
    return activity.enrolled_count >= activity.volunteers_target;
  }
  toggleJoin(activity) {
    if (activity.status === "completed" || activity.status === "cancelled")
      return;
    if (activity.is_enrolled) {
      this.missionService.unenroll(activity.id).subscribe({
        next: () => {
          activity.is_enrolled = false;
          activity.enrolled_count = Math.max(0, (activity.enrolled_count || 1) - 1);
          this.toast.show(`Left "${activity.title}"`, "info");
        },
        error: (err) => this.toast.show(err.error?.message || "Failed to leave activity", "danger")
      });
    } else {
      if (this.isCapacityFull(activity)) {
        this.toast.show("Activity is full \u2014 no spots available", "warning");
        return;
      }
      this.missionService.enroll(activity.id).subscribe({
        next: () => {
          activity.is_enrolled = true;
          activity.enrolled_count = (activity.enrolled_count || 0) + 1;
          this.toast.show(`Joined "${activity.title}"!`, "success");
        },
        error: (err) => this.toast.show(err.error?.message || "Failed to join activity", "danger")
      });
    }
  }
  static \u0275fac = function VoluntaryActivitiesComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _VoluntaryActivitiesComponent)(\u0275\u0275directiveInject(MissionService), \u0275\u0275directiveInject(ToastService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VoluntaryActivitiesComponent, selectors: [["app-voluntary-activities"]], decls: 60, vars: 10, consts: [[1, "voluntary-page"], [1, "page-header"], [1, "header-left"], [1, "page-icon"], [1, "bi", "bi-heart-pulse-fill"], [1, "page-title"], [1, "page-subtitle"], [1, "stats-grid"], [1, "stat-card"], [1, "stat-header"], [1, "stat-icon-wrap", "green"], [1, "bi", "bi-check-circle-fill"], [1, "stat-value"], [1, "stat-label"], [1, "stat-sub"], [1, "stat-icon-wrap", "blue"], [1, "bi", "bi-calendar-event-fill"], [1, "stat-icon-wrap", "orange"], [1, "bi", "bi-award-fill"], [1, "stat-icon-wrap", "purple"], [1, "bi", "bi-heart-fill"], [1, "search-filter-row"], [1, "search-box"], [1, "bi", "bi-search"], ["type", "text", "placeholder", "Search activities by name or location\u2026", 3, "ngModelChange", "ngModel"], [1, "filter-tabs"], ["class", "tab-btn", 3, "active", "click", 4, "ngFor", "ngForOf"], ["class", "loading-state", 4, "ngIf"], ["class", "activities-grid", 4, "ngIf"], [1, "tab-btn", 3, "click"], [1, "loading-state"], ["role", "status", 1, "spinner-border", "text-success"], [1, "activities-grid"], ["class", "activity-card", 3, "enrolled", "ngClass", 4, "ngFor", "ngForOf"], ["class", "empty-state", 4, "ngIf"], [1, "activity-card", 3, "ngClass"], [1, "card-top"], [1, "type-badge", 3, "ngClass"], [1, "status-badge", 3, "ngClass"], ["class", "joined-badge", 4, "ngIf"], [1, "activity-title"], [1, "activity-desc"], [1, "activity-meta"], [1, "meta-item"], [1, "bi", "bi-calendar3"], [1, "bi", "bi-geo-alt-fill"], [1, "bi", "bi-person-fill"], ["class", "capacity-section", 4, "ngIf"], ["class", "patients-served", 4, "ngIf"], [1, "card-footer"], [1, "btn-join", 3, "click", "disabled"], [1, "bi"], [1, "joined-badge"], [1, "bi", "bi-check-lg"], [1, "capacity-section"], [1, "capacity-label"], [1, "bi", "bi-people"], [1, "capacity-bar"], [1, "capacity-fill"], ["class", "capacity-note", 4, "ngIf"], [1, "capacity-note"], [1, "bi", "bi-exclamation-circle"], [1, "patients-served"], [1, "empty-state"], [1, "bi", "bi-calendar-x"]], template: function VoluntaryActivitiesComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div")(6, "h1", 5);
      \u0275\u0275text(7, "Voluntary Activities");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p", 6);
      \u0275\u0275text(9, "Community service, awareness drives, and volunteer health events");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(10, "div", 7)(11, "div", 8)(12, "div", 9)(13, "div", 10);
      \u0275\u0275element(14, "i", 11);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(15, "div", 12);
      \u0275\u0275text(16);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "div", 13);
      \u0275\u0275text(18, "Activities Joined");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "div", 14);
      \u0275\u0275text(20, "Your total enrollments");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(21, "div", 8)(22, "div", 9)(23, "div", 15);
      \u0275\u0275element(24, "i", 16);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(25, "div", 12);
      \u0275\u0275text(26);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "div", 13);
      \u0275\u0275text(28, "Upcoming");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "div", 14);
      \u0275\u0275text(30, "Open to join");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(31, "div", 8)(32, "div", 9)(33, "div", 17);
      \u0275\u0275element(34, "i", 18);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(35, "div", 12);
      \u0275\u0275text(36);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "div", 13);
      \u0275\u0275text(38, "Completed");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "div", 14);
      \u0275\u0275text(40, "Finished activities");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(41, "div", 8)(42, "div", 9)(43, "div", 19);
      \u0275\u0275element(44, "i", 20);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(45, "div", 12);
      \u0275\u0275text(46);
      \u0275\u0275pipe(47, "number");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(48, "div", 13);
      \u0275\u0275text(49, "Patients Served");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(50, "div", 14);
      \u0275\u0275text(51, "Through all missions");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(52, "div", 21)(53, "div", 22);
      \u0275\u0275element(54, "i", 23);
      \u0275\u0275elementStart(55, "input", 24);
      \u0275\u0275twoWayListener("ngModelChange", function VoluntaryActivitiesComponent_Template_input_ngModelChange_55_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.searchTerm, $event) || (ctx.searchTerm = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(56, "div", 25);
      \u0275\u0275template(57, VoluntaryActivitiesComponent_button_57_Template, 2, 3, "button", 26);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(58, VoluntaryActivitiesComponent_div_58_Template, 4, 0, "div", 27)(59, VoluntaryActivitiesComponent_div_59_Template, 3, 2, "div", 28);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(16);
      \u0275\u0275textInterpolate(ctx.totalJoined);
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate(ctx.upcomingCount);
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate(ctx.completedCount);
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(47, 8, ctx.totalPatientsServed));
      \u0275\u0275advance(9);
      \u0275\u0275twoWayProperty("ngModel", ctx.searchTerm);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.tabs);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DecimalPipe, DatePipe, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover:#0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #E2E8E6;\n  --text: #0F2018;\n  --text-2: #4B5C55;\n  --text-3: #7B9085;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,.08);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.voluntary-page[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n}\n@media (max-width: 768px) {\n  .voluntary-page[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.page-header[_ngcontent-%COMP%] {\n  margin-bottom: 28px;\n}\n.header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.header-left[_ngcontent-%COMP%]   .page-icon[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n  background: var(--primary);\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  flex-shrink: 0;\n  box-shadow: var(--shadow-sm);\n}\n.header-left[_ngcontent-%COMP%]   .page-title[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 700;\n  margin: 0 0 2px;\n  color: var(--text);\n}\n.header-left[_ngcontent-%COMP%]   .page-subtitle[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-3);\n  margin: 0;\n}\n.stats-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 20px;\n  margin-bottom: 32px;\n}\n@media (max-width: 768px) {\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 480px) {\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.stat-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 20px;\n  min-height: 80px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.stat-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-header[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-value[_ngcontent-%COMP%] {\n  font-size: 32px;\n  font-weight: 800;\n  color: var(--text);\n  line-height: 1.1;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-2);\n  margin: 8px 0 3px;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-sub[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-3);\n}\n.stat-icon-wrap[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 18px;\n}\n.stat-icon-wrap.green[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #16A34A;\n}\n.stat-icon-wrap.blue[_ngcontent-%COMP%] {\n  background: #DBEAFE;\n  color: #2563EB;\n}\n.stat-icon-wrap.orange[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: #D97706;\n}\n.stat-icon-wrap.purple[_ngcontent-%COMP%] {\n  background: #EDE9FE;\n  color: #7C3AED;\n}\n.filter-tabs[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 2px;\n  border-bottom: 2px solid var(--border);\n  margin-bottom: 24px;\n  overflow-x: auto;\n}\n.tab-btn[_ngcontent-%COMP%] {\n  height: 44px;\n  padding: 0 22px;\n  background: none;\n  border: none;\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-3);\n  cursor: pointer;\n  border-bottom: 2px solid transparent;\n  margin-bottom: -2px;\n  white-space: nowrap;\n  transition: var(--t);\n  border-radius: 8px 8px 0 0;\n}\n.tab-btn[_ngcontent-%COMP%]:hover {\n  color: var(--primary);\n  background: var(--accent-light);\n}\n.tab-btn.active[_ngcontent-%COMP%] {\n  color: var(--primary);\n  border-bottom-color: var(--primary);\n  font-weight: 700;\n}\n.activities-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 20px;\n}\n@media (max-width: 1024px) {\n  .activities-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.activity-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 20px 24px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n  display: flex;\n  flex-direction: column;\n}\n.activity-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.activity-card.type-medical[_ngcontent-%COMP%] {\n  border-left: 4px solid var(--info);\n}\n.activity-card.type-community[_ngcontent-%COMP%] {\n  border-left: 4px solid var(--success);\n}\n.activity-card.type-awareness[_ngcontent-%COMP%] {\n  border-left: 4px solid var(--warning);\n}\n.card-top[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  align-items: center;\n  flex-wrap: wrap;\n  margin-bottom: 12px;\n}\n.card-top[_ngcontent-%COMP%]   .joined-badge[_ngcontent-%COMP%] {\n  margin-left: auto;\n  font-size: 11px;\n  font-weight: 700;\n  background: #DCFCE7;\n  color: var(--success);\n  padding: 3px 10px;\n  border-radius: 20px;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.type-badge[_ngcontent-%COMP%], \n.status-badge[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  padding: 4px 10px;\n  border-radius: 20px;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.type-badge.type-medical[_ngcontent-%COMP%] {\n  background: #DBEAFE;\n  color: #1D4ED8;\n}\n.type-badge.type-community[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #166534;\n}\n.type-badge.type-awareness[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.status-badge.status-upcoming[_ngcontent-%COMP%] {\n  background: #FFFBEB;\n  color: var(--warning);\n}\n.status-badge.status-ongoing[_ngcontent-%COMP%] {\n  background: #EFF6FF;\n  color: var(--info);\n}\n.status-badge.status-completed[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.activity-title[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  margin: 0 0 8px;\n  color: var(--text);\n}\n.activity-desc[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-2);\n  line-height: 1.55;\n  margin-bottom: 14px;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.activity-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 14px;\n  margin-bottom: 12px;\n}\n.activity-meta[_ngcontent-%COMP%]   .meta-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 12px;\n  color: var(--text-3);\n}\n.activity-meta[_ngcontent-%COMP%]   .meta-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--accent);\n}\n.patients-served[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  background: #DCFCE7;\n  color: var(--success);\n  padding: 5px 12px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 600;\n  margin-bottom: 16px;\n  align-self: flex-start;\n}\n.patients-served[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 12px;\n}\n.card-footer[_ngcontent-%COMP%] {\n  margin-top: auto;\n}\n.btn-join[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 44px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: var(--r);\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: var(--t);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  box-shadow: var(--shadow-sm);\n}\n.btn-join[_ngcontent-%COMP%]:hover:not(:disabled):not(.joined) {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.btn-join[_ngcontent-%COMP%]:active {\n  transform: scale(0.97);\n}\n.btn-join.joined[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  color: var(--accent);\n  border: 1px solid rgba(46, 125, 107, 0.3);\n  box-shadow: none;\n}\n.btn-join[_ngcontent-%COMP%]:disabled {\n  background: var(--bg);\n  color: var(--text-3);\n  cursor: not-allowed;\n  transform: none;\n  box-shadow: none;\n}\n.empty-state[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n  text-align: center;\n  padding: 48px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  color: var(--text-3);\n}\n.empty-state[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 40px;\n  display: block;\n  margin-bottom: 12px;\n  opacity: 0.4;\n}\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  margin: 0;\n}\n.search-filter-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  align-items: center;\n  margin-bottom: 20px;\n  flex-wrap: wrap;\n}\n@media (max-width: 768px) {\n  .search-filter-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n}\n.search-box[_ngcontent-%COMP%] {\n  flex: 1;\n  position: relative;\n  min-width: 200px;\n}\n.search-box[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 14px;\n  top: 50%;\n  transform: translateY(-50%);\n  color: var(--text-3);\n  font-size: 14px;\n  pointer-events: none;\n}\n.search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 10px 14px 10px 40px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  background: var(--card);\n  font-size: 13px;\n  color: var(--text);\n  transition: var(--t);\n  outline: none;\n  box-sizing: border-box;\n}\n.search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.loading-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 16px;\n  padding: 60px;\n  color: var(--text-3);\n}\n.loading-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  margin: 0;\n}\n.activity-card.enrolled[_ngcontent-%COMP%] {\n  border-left: 4px solid var(--accent);\n}\n.capacity-section[_ngcontent-%COMP%] {\n  margin: 8px 0;\n}\n.capacity-section[_ngcontent-%COMP%]   .capacity-label[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  font-size: 12px;\n  color: var(--text-2);\n  margin-bottom: 5px;\n  font-weight: 500;\n}\n.capacity-section[_ngcontent-%COMP%]   .capacity-label[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  margin-right: 4px;\n}\n.capacity-section[_ngcontent-%COMP%]   .capacity-bar[_ngcontent-%COMP%] {\n  background: var(--border);\n  border-radius: 20px;\n  height: 8px;\n  overflow: hidden;\n}\n.capacity-section[_ngcontent-%COMP%]   .capacity-bar[_ngcontent-%COMP%]   .capacity-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 20px;\n  transition: width 0.4s ease;\n}\n.capacity-section[_ngcontent-%COMP%]   .capacity-bar[_ngcontent-%COMP%]   .capacity-fill.full[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #D97706,\n      #EF4444);\n}\n.capacity-section[_ngcontent-%COMP%]   .capacity-note[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #D97706;\n  margin-top: 4px;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.btn-join.full[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: #92400E;\n  border: 1px solid #FCD34D;\n  cursor: not-allowed;\n}\n.btn-join.full[_ngcontent-%COMP%]:hover {\n  transform: none;\n}\n/*# sourceMappingURL=voluntary-activities.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VoluntaryActivitiesComponent, [{
    type: Component,
    args: [{ selector: "app-voluntary-activities", standalone: true, imports: [CommonModule, FormsModule], template: `<div class="voluntary-page">

  <!-- Page Header -->
  <div class="page-header">
    <div class="header-left">
      <div class="page-icon"><i class="bi bi-heart-pulse-fill"></i></div>
      <div>
        <h1 class="page-title">Voluntary Activities</h1>
        <p class="page-subtitle">Community service, awareness drives, and volunteer health events</p>
      </div>
    </div>
  </div>

  <!-- Stats Grid -->
  <div class="stats-grid">
    <div class="stat-card">
      <div class="stat-header">
        <div class="stat-icon-wrap green"><i class="bi bi-check-circle-fill"></i></div>
      </div>
      <div class="stat-value">{{ totalJoined }}</div>
      <div class="stat-label">Activities Joined</div>
      <div class="stat-sub">Your total enrollments</div>
    </div>
    <div class="stat-card">
      <div class="stat-header">
        <div class="stat-icon-wrap blue"><i class="bi bi-calendar-event-fill"></i></div>
      </div>
      <div class="stat-value">{{ upcomingCount }}</div>
      <div class="stat-label">Upcoming</div>
      <div class="stat-sub">Open to join</div>
    </div>
    <div class="stat-card">
      <div class="stat-header">
        <div class="stat-icon-wrap orange"><i class="bi bi-award-fill"></i></div>
      </div>
      <div class="stat-value">{{ completedCount }}</div>
      <div class="stat-label">Completed</div>
      <div class="stat-sub">Finished activities</div>
    </div>
    <div class="stat-card">
      <div class="stat-header">
        <div class="stat-icon-wrap purple"><i class="bi bi-heart-fill"></i></div>
      </div>
      <div class="stat-value">{{ totalPatientsServed | number }}</div>
      <div class="stat-label">Patients Served</div>
      <div class="stat-sub">Through all missions</div>
    </div>
  </div>

  <!-- Search & Filter Tabs -->
  <div class="search-filter-row">
    <div class="search-box">
      <i class="bi bi-search"></i>
      <input type="text" [(ngModel)]="searchTerm" placeholder="Search activities by name or location\u2026" />
    </div>
    <div class="filter-tabs">
      <button
        *ngFor="let t of tabs"
        class="tab-btn"
        [class.active]="activeTab === t"
        (click)="activeTab = t">
        {{ t }}
      </button>
    </div>
  </div>

  <!-- Loading -->
  <div class="loading-state" *ngIf="isLoading">
    <div class="spinner-border text-success" role="status"></div>
    <p>Loading activities\u2026</p>
  </div>

  <!-- Activities Grid -->
  <div class="activities-grid" *ngIf="!isLoading">
    <div
      class="activity-card"
      *ngFor="let act of filteredActivities"
      [class.enrolled]="act.is_enrolled"
      [ngClass]="getTypeClass(act.type)">

      <div class="card-top">
        <span class="type-badge" [ngClass]="getTypeClass(act.type)">
          {{ getTypeLabel(act.type) }}
        </span>
        <span class="status-badge" [ngClass]="getStatusClass(act.status)">
          {{ act.status }}
        </span>
        <span class="joined-badge" *ngIf="act.is_enrolled && act.status !== 'completed'">
          <i class="bi bi-check-lg"></i> Enrolled
        </span>
      </div>

      <h3 class="activity-title">{{ act.title }}</h3>
      <p class="activity-desc">{{ act.description }}</p>

      <div class="activity-meta">
        <div class="meta-item">
          <i class="bi bi-calendar3"></i>
          {{ act.mission_date | date:'mediumDate' }}
        </div>
        <div class="meta-item">
          <i class="bi bi-geo-alt-fill"></i>
          {{ act.location || '\u2014' }}
        </div>
        <div class="meta-item">
          <i class="bi bi-person-fill"></i>
          {{ act.organizer || 'PMS' }}
        </div>
      </div>

      <!-- Volunteer Capacity Bar -->
      <div class="capacity-section" *ngIf="act.status !== 'completed'">
        <div class="capacity-label">
          <span><i class="bi bi-people"></i> Volunteers</span>
          <span>{{ act.enrolled_count }} / {{ act.volunteers_target }}</span>
        </div>
        <div class="capacity-bar">
          <div class="capacity-fill"
               [style.width.%]="getCapacityPct(act)"
               [class.full]="isCapacityFull(act)">
          </div>
        </div>
        <div class="capacity-note" *ngIf="isCapacityFull(act)">
          <i class="bi bi-exclamation-circle"></i> Capacity reached
        </div>
      </div>

      <div class="patients-served" *ngIf="act.patients_served > 0">
        <i class="bi bi-heart-fill"></i>
        <span>{{ act.patients_served | number }} patients served</span>
      </div>

      <div class="card-footer">
        <button
          class="btn-join"
          [class.enrolled]="act.is_enrolled"
          [class.full]="isCapacityFull(act) && !act.is_enrolled"
          [disabled]="act.status === 'completed' || act.status === 'cancelled' || (isCapacityFull(act) && !act.is_enrolled)"
          (click)="toggleJoin(act)">
          <i class="bi"
             [class.bi-check-lg]="act.is_enrolled"
             [class.bi-calendar-plus]="!act.is_enrolled && !isCapacityFull(act)"
             [class.bi-slash-circle]="isCapacityFull(act) && !act.is_enrolled"></i>
          {{ act.is_enrolled
              ? 'Withdraw'
              : act.status === 'completed' || act.status === 'cancelled'
                ? act.status === 'completed' ? 'Completed' : 'Cancelled'
                : isCapacityFull(act)
                  ? 'Full'
                  : 'Join Now' }}
        </button>
      </div>

    </div>

    <!-- Empty state -->
    <div class="empty-state" *ngIf="filteredActivities.length === 0">
      <i class="bi bi-calendar-x"></i>
      <p>No activities found{{ searchTerm ? ' matching your search' : ' in this category' }}.</p>
    </div>
  </div>

</div>
`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/voluntary-activities/voluntary-activities.component.scss */\n:host {\n  --primary: #14362D;\n  --primary-hover:#0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #E2E8E6;\n  --text: #0F2018;\n  --text-2: #4B5C55;\n  --text-3: #7B9085;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,.08);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.voluntary-page {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n}\n@media (max-width: 768px) {\n  .voluntary-page {\n    padding: 16px;\n  }\n}\n.page-header {\n  margin-bottom: 28px;\n}\n.header-left {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.header-left .page-icon {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n  background: var(--primary);\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  flex-shrink: 0;\n  box-shadow: var(--shadow-sm);\n}\n.header-left .page-title {\n  font-size: 24px;\n  font-weight: 700;\n  margin: 0 0 2px;\n  color: var(--text);\n}\n.header-left .page-subtitle {\n  font-size: 13px;\n  color: var(--text-3);\n  margin: 0;\n}\n.stats-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 20px;\n  margin-bottom: 32px;\n}\n@media (max-width: 768px) {\n  .stats-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 480px) {\n  .stats-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.stat-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 20px;\n  min-height: 80px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.stat-card:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.stat-card .stat-header {\n  margin-bottom: 12px;\n}\n.stat-card .stat-value {\n  font-size: 32px;\n  font-weight: 800;\n  color: var(--text);\n  line-height: 1.1;\n}\n.stat-card .stat-label {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-2);\n  margin: 8px 0 3px;\n}\n.stat-card .stat-sub {\n  font-size: 11px;\n  color: var(--text-3);\n}\n.stat-icon-wrap {\n  width: 40px;\n  height: 40px;\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 18px;\n}\n.stat-icon-wrap.green {\n  background: #DCFCE7;\n  color: #16A34A;\n}\n.stat-icon-wrap.blue {\n  background: #DBEAFE;\n  color: #2563EB;\n}\n.stat-icon-wrap.orange {\n  background: #FEF3C7;\n  color: #D97706;\n}\n.stat-icon-wrap.purple {\n  background: #EDE9FE;\n  color: #7C3AED;\n}\n.filter-tabs {\n  display: flex;\n  gap: 2px;\n  border-bottom: 2px solid var(--border);\n  margin-bottom: 24px;\n  overflow-x: auto;\n}\n.tab-btn {\n  height: 44px;\n  padding: 0 22px;\n  background: none;\n  border: none;\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-3);\n  cursor: pointer;\n  border-bottom: 2px solid transparent;\n  margin-bottom: -2px;\n  white-space: nowrap;\n  transition: var(--t);\n  border-radius: 8px 8px 0 0;\n}\n.tab-btn:hover {\n  color: var(--primary);\n  background: var(--accent-light);\n}\n.tab-btn.active {\n  color: var(--primary);\n  border-bottom-color: var(--primary);\n  font-weight: 700;\n}\n.activities-grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 20px;\n}\n@media (max-width: 1024px) {\n  .activities-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.activity-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 20px 24px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n  display: flex;\n  flex-direction: column;\n}\n.activity-card:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.activity-card.type-medical {\n  border-left: 4px solid var(--info);\n}\n.activity-card.type-community {\n  border-left: 4px solid var(--success);\n}\n.activity-card.type-awareness {\n  border-left: 4px solid var(--warning);\n}\n.card-top {\n  display: flex;\n  gap: 8px;\n  align-items: center;\n  flex-wrap: wrap;\n  margin-bottom: 12px;\n}\n.card-top .joined-badge {\n  margin-left: auto;\n  font-size: 11px;\n  font-weight: 700;\n  background: #DCFCE7;\n  color: var(--success);\n  padding: 3px 10px;\n  border-radius: 20px;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.type-badge,\n.status-badge {\n  font-size: 10px;\n  font-weight: 700;\n  padding: 4px 10px;\n  border-radius: 20px;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.type-badge.type-medical {\n  background: #DBEAFE;\n  color: #1D4ED8;\n}\n.type-badge.type-community {\n  background: #DCFCE7;\n  color: #166534;\n}\n.type-badge.type-awareness {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.status-badge.status-upcoming {\n  background: #FFFBEB;\n  color: var(--warning);\n}\n.status-badge.status-ongoing {\n  background: #EFF6FF;\n  color: var(--info);\n}\n.status-badge.status-completed {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.activity-title {\n  font-size: 16px;\n  font-weight: 700;\n  margin: 0 0 8px;\n  color: var(--text);\n}\n.activity-desc {\n  font-size: 13px;\n  color: var(--text-2);\n  line-height: 1.55;\n  margin-bottom: 14px;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.activity-meta {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 14px;\n  margin-bottom: 12px;\n}\n.activity-meta .meta-item {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 12px;\n  color: var(--text-3);\n}\n.activity-meta .meta-item i {\n  font-size: 12px;\n  color: var(--accent);\n}\n.patients-served {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  background: #DCFCE7;\n  color: var(--success);\n  padding: 5px 12px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 600;\n  margin-bottom: 16px;\n  align-self: flex-start;\n}\n.patients-served i {\n  font-size: 12px;\n}\n.card-footer {\n  margin-top: auto;\n}\n.btn-join {\n  width: 100%;\n  height: 44px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: var(--r);\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: var(--t);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  box-shadow: var(--shadow-sm);\n}\n.btn-join:hover:not(:disabled):not(.joined) {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.btn-join:active {\n  transform: scale(0.97);\n}\n.btn-join.joined {\n  background: var(--accent-light);\n  color: var(--accent);\n  border: 1px solid rgba(46, 125, 107, 0.3);\n  box-shadow: none;\n}\n.btn-join:disabled {\n  background: var(--bg);\n  color: var(--text-3);\n  cursor: not-allowed;\n  transform: none;\n  box-shadow: none;\n}\n.empty-state {\n  grid-column: 1/-1;\n  text-align: center;\n  padding: 48px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  color: var(--text-3);\n}\n.empty-state i {\n  font-size: 40px;\n  display: block;\n  margin-bottom: 12px;\n  opacity: 0.4;\n}\n.empty-state p {\n  font-size: 14px;\n  margin: 0;\n}\n.search-filter-row {\n  display: flex;\n  gap: 16px;\n  align-items: center;\n  margin-bottom: 20px;\n  flex-wrap: wrap;\n}\n@media (max-width: 768px) {\n  .search-filter-row {\n    flex-direction: column;\n    align-items: stretch;\n  }\n}\n.search-box {\n  flex: 1;\n  position: relative;\n  min-width: 200px;\n}\n.search-box i {\n  position: absolute;\n  left: 14px;\n  top: 50%;\n  transform: translateY(-50%);\n  color: var(--text-3);\n  font-size: 14px;\n  pointer-events: none;\n}\n.search-box input {\n  width: 100%;\n  padding: 10px 14px 10px 40px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  background: var(--card);\n  font-size: 13px;\n  color: var(--text);\n  transition: var(--t);\n  outline: none;\n  box-sizing: border-box;\n}\n.search-box input:focus {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.loading-state {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 16px;\n  padding: 60px;\n  color: var(--text-3);\n}\n.loading-state p {\n  font-size: 14px;\n  margin: 0;\n}\n.activity-card.enrolled {\n  border-left: 4px solid var(--accent);\n}\n.capacity-section {\n  margin: 8px 0;\n}\n.capacity-section .capacity-label {\n  display: flex;\n  justify-content: space-between;\n  font-size: 12px;\n  color: var(--text-2);\n  margin-bottom: 5px;\n  font-weight: 500;\n}\n.capacity-section .capacity-label i {\n  color: var(--accent);\n  margin-right: 4px;\n}\n.capacity-section .capacity-bar {\n  background: var(--border);\n  border-radius: 20px;\n  height: 8px;\n  overflow: hidden;\n}\n.capacity-section .capacity-bar .capacity-fill {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 20px;\n  transition: width 0.4s ease;\n}\n.capacity-section .capacity-bar .capacity-fill.full {\n  background:\n    linear-gradient(\n      90deg,\n      #D97706,\n      #EF4444);\n}\n.capacity-section .capacity-note {\n  font-size: 11px;\n  color: #D97706;\n  margin-top: 4px;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.btn-join.full {\n  background: #FEF3C7;\n  color: #92400E;\n  border: 1px solid #FCD34D;\n  cursor: not-allowed;\n}\n.btn-join.full:hover {\n  transform: none;\n}\n/*# sourceMappingURL=voluntary-activities.component.css.map */\n'] }]
  }], () => [{ type: MissionService }, { type: ToastService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VoluntaryActivitiesComponent, { className: "VoluntaryActivitiesComponent", filePath: "app/pages/voluntary-activities/voluntary-activities.component.ts", lineNumber: 14 });
})();

// src/app/pages/missions-hub/missions-hub.component.ts
function MissionsHubComponent_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 5);
    \u0275\u0275listener("click", function MissionsHubComponent_button_2_Template_button_click_0_listener() {
      const tab_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setTab(tab_r2.key));
    });
    \u0275\u0275element(1, "i", 6);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const tab_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r2.activeTab === tab_r2.key);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", tab_r2.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(tab_r2.label);
  }
}
function MissionsHubComponent_app_medical_missions_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-medical-missions");
  }
}
function MissionsHubComponent_app_voluntary_activities_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-voluntary-activities");
  }
}
var MissionsHubComponent = class _MissionsHubComponent {
  route;
  router;
  activeTab = "browse";
  tabs = [
    { key: "browse", label: "Browse & Join", icon: "bi-map-fill" },
    { key: "my-activity", label: "My Activity", icon: "bi-person-check-fill" }
  ];
  constructor(route, router) {
    this.route = route;
    this.router = router;
  }
  ngOnInit() {
    this.route.queryParamMap.subscribe((params) => {
      const tab = params.get("tab");
      if (tab && this.tabs.some((t) => t.key === tab)) {
        this.activeTab = tab;
      }
    });
  }
  setTab(tab) {
    this.activeTab = tab;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab },
      replaceUrl: true
    });
  }
  static \u0275fac = function MissionsHubComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MissionsHubComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MissionsHubComponent, selectors: [["app-missions-hub"]], decls: 6, vars: 3, consts: [[1, "missions-hub-page"], [1, "missions-hub-tabs"], ["class", "missions-tab-btn", 3, "active", "click", 4, "ngFor", "ngForOf"], [1, "missions-hub-content"], [4, "ngIf"], [1, "missions-tab-btn", 3, "click"], [1, "bi", 3, "ngClass"]], template: function MissionsHubComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
      \u0275\u0275template(2, MissionsHubComponent_button_2_Template, 4, 4, "button", 2);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "div", 3);
      \u0275\u0275template(4, MissionsHubComponent_app_medical_missions_4_Template, 1, 0, "app-medical-missions", 4)(5, MissionsHubComponent_app_voluntary_activities_5_Template, 1, 0, "app-voluntary-activities", 4);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.tabs);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.activeTab === "browse");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.activeTab === "my-activity");
    }
  }, dependencies: [
    CommonModule,
    NgClass,
    NgForOf,
    NgIf,
    RouterModule,
    MedicalMissionComponent,
    VoluntaryActivitiesComponent
  ], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.missions-hub-page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-height: 100%;\n}\n.missions-hub-tabs[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.25rem;\n  background: #fff;\n  border-radius: 12px 12px 0 0;\n  padding: 0.5rem 1rem 0;\n  border-bottom: 2px solid #e8f0ed;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);\n  flex-wrap: wrap;\n}\n.missions-tab-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.45rem;\n  padding: 0.6rem 1.2rem;\n  border: none;\n  background: transparent;\n  border-radius: 8px 8px 0 0;\n  font-size: 0.875rem;\n  font-weight: 500;\n  color: #6b7280;\n  cursor: pointer;\n  transition: color 0.2s, background 0.2s;\n  position: relative;\n  white-space: nowrap;\n}\n.missions-tab-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 0.95rem;\n}\n.missions-tab-btn[_ngcontent-%COMP%]:hover {\n  color: #14362d;\n  background: #f0f7f4;\n}\n.missions-tab-btn.active[_ngcontent-%COMP%] {\n  color: #14362d;\n  font-weight: 600;\n}\n.missions-tab-btn.active[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  bottom: -2px;\n  left: 0;\n  right: 0;\n  height: 2px;\n  background: #14362d;\n  border-radius: 2px 2px 0 0;\n}\n.missions-hub-content[_ngcontent-%COMP%] {\n  flex: 1;\n  background: #f4f7f6;\n}\n/*# sourceMappingURL=missions-hub.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MissionsHubComponent, [{
    type: Component,
    args: [{ selector: "app-missions-hub", standalone: true, imports: [
      CommonModule,
      RouterModule,
      MedicalMissionComponent,
      VoluntaryActivitiesComponent
    ], template: `<div class="missions-hub-page">

  <!-- Tab Strip -->
  <div class="missions-hub-tabs">
    <button
      *ngFor="let tab of tabs"
      class="missions-tab-btn"
      [class.active]="activeTab === tab.key"
      (click)="setTab(tab.key)">
      <i class="bi" [ngClass]="tab.icon"></i>
      <span>{{ tab.label }}</span>
    </button>
  </div>

  <!-- Tab Panels -->
  <div class="missions-hub-content">
    <app-medical-missions      *ngIf="activeTab === 'browse'"></app-medical-missions>
    <app-voluntary-activities  *ngIf="activeTab === 'my-activity'"></app-voluntary-activities>
  </div>

</div>
`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/missions-hub/missions-hub.component.scss */\n:host {\n  display: block;\n}\n.missions-hub-page {\n  display: flex;\n  flex-direction: column;\n  min-height: 100%;\n}\n.missions-hub-tabs {\n  display: flex;\n  gap: 0.25rem;\n  background: #fff;\n  border-radius: 12px 12px 0 0;\n  padding: 0.5rem 1rem 0;\n  border-bottom: 2px solid #e8f0ed;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);\n  flex-wrap: wrap;\n}\n.missions-tab-btn {\n  display: flex;\n  align-items: center;\n  gap: 0.45rem;\n  padding: 0.6rem 1.2rem;\n  border: none;\n  background: transparent;\n  border-radius: 8px 8px 0 0;\n  font-size: 0.875rem;\n  font-weight: 500;\n  color: #6b7280;\n  cursor: pointer;\n  transition: color 0.2s, background 0.2s;\n  position: relative;\n  white-space: nowrap;\n}\n.missions-tab-btn i {\n  font-size: 0.95rem;\n}\n.missions-tab-btn:hover {\n  color: #14362d;\n  background: #f0f7f4;\n}\n.missions-tab-btn.active {\n  color: #14362d;\n  font-weight: 600;\n}\n.missions-tab-btn.active::after {\n  content: "";\n  position: absolute;\n  bottom: -2px;\n  left: 0;\n  right: 0;\n  height: 2px;\n  background: #14362d;\n  border-radius: 2px 2px 0 0;\n}\n.missions-hub-content {\n  flex: 1;\n  background: #f4f7f6;\n}\n/*# sourceMappingURL=missions-hub.component.css.map */\n'] }]
  }], () => [{ type: ActivatedRoute }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MissionsHubComponent, { className: "MissionsHubComponent", filePath: "app/pages/missions-hub/missions-hub.component.ts", lineNumber: 21 });
})();
export {
  MissionsHubComponent
};
//# sourceMappingURL=chunk-ZQLYO2Q6.js.map
