import {
  CpdService
} from "./chunk-Z2OVFSE7.js";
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
  NgForOf,
  NgIf,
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

// src/app/pages/professional-track/professional-track.component.ts
function ProfessionalTrackComponent_option_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r1 = ctx.$implicit;
    \u0275\u0275property("value", t_r1.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r1.label);
  }
}
function ProfessionalTrackComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275element(1, "div", 12);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Loading CPD data\u2026");
    \u0275\u0275elementEnd()();
  }
}
function ProfessionalTrackComponent_ng_container_12_button_59_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 37);
    \u0275\u0275listener("click", function ProfessionalTrackComponent_ng_container_12_button_59_Template_button_click_0_listener() {
      const t_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.activeTab = t_r3.id);
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", ctx_r3.activeTab === t_r3.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3.label, " ");
  }
}
function ProfessionalTrackComponent_ng_container_12_div_60_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53)(1, "div", 54);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 55)(4, "div", 56);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 57);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 58);
    \u0275\u0275element(9, "i", 59);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 60);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const m_r5 = ctx.$implicit;
    \u0275\u0275classProp("done", m_r5.completed);
    \u0275\u0275advance();
    \u0275\u0275classProp("done", m_r5.completed);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r5.step);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(m_r5.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r5.description);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(11, 13, m_r5.date, "MMM d, y"), "");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("done", m_r5.completed)("pending", !m_r5.completed);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", m_r5.completed ? "\u2713 Done" : "Pending", " ");
  }
}
function ProfessionalTrackComponent_ng_container_12_div_60_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 61)(1, "div", 62)(2, "span", 63);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 64);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 65);
    \u0275\u0275element(7, "div", 66);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 67);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r6 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(c_r6.name);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r3.getStatusClass(c_r6.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.getStatusLabel(c_r6.status));
    \u0275\u0275advance(2);
    \u0275\u0275classMap(c_r6.status);
    \u0275\u0275styleProp("width", c_r6.progress, "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", c_r6.progress, "%");
  }
}
function ProfessionalTrackComponent_ng_container_12_div_60_div_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 68)(1, "div", 69);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 70)(4, "div", 71);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 72);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const d_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275classProp("urgent", d_r7.daysLeft <= 14);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", d_r7.daysLeft, "d");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(d_r7.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r7.description);
  }
}
function ProfessionalTrackComponent_ng_container_12_div_60_div_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 73);
    \u0275\u0275element(1, "i", 74);
    \u0275\u0275text(2, " No urgent deadlines ");
    \u0275\u0275elementEnd();
  }
}
function ProfessionalTrackComponent_ng_container_12_div_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38)(1, "div", 39)(2, "div", 40)(3, "div", 41);
    \u0275\u0275element(4, "i", 42);
    \u0275\u0275text(5, " Track Milestones");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 43);
    \u0275\u0275template(7, ProfessionalTrackComponent_ng_container_12_div_60_div_7_Template, 14, 16, "div", 44);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div")(9, "div", 45)(10, "div", 41);
    \u0275\u0275element(11, "i", 46);
    \u0275\u0275text(12, " Core Competencies");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 47);
    \u0275\u0275template(14, ProfessionalTrackComponent_ng_container_12_div_60_div_14_Template, 10, 9, "div", 48);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 40)(16, "div", 41);
    \u0275\u0275element(17, "i", 49);
    \u0275\u0275text(18, " Upcoming Deadlines");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 50);
    \u0275\u0275template(20, ProfessionalTrackComponent_ng_container_12_div_60_div_20_Template, 8, 5, "div", 51)(21, ProfessionalTrackComponent_ng_container_12_div_60_div_21_Template, 3, 0, "div", 52);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngForOf", ctx_r3.trackMilestones);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngForOf", ctx_r3.competencies);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngForOf", ctx_r3.upcomingDeadlines);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.upcomingDeadlines.length === 0);
  }
}
function ProfessionalTrackComponent_ng_container_12_div_61_div_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 89)(1, "div", 90);
    \u0275\u0275element(2, "i", 91);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 92)(4, "div", 93);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 94)(7, "span");
    \u0275\u0275element(8, "i", 95);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275element(11, "i", 59);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 96);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 97);
    \u0275\u0275text(17, "Verified");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const a_r9 = ctx.$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(a_r9.title);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", a_r9.location || "\u2014", "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(13, 4, a_r9.date_attended, "MMM d, y"), "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("+", a_r9.cpd_units, " units");
  }
}
function ProfessionalTrackComponent_ng_container_12_div_61_div_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 73);
    \u0275\u0275element(1, "i", 98);
    \u0275\u0275text(2, " No event participations recorded. ");
    \u0275\u0275elementEnd();
  }
}
function ProfessionalTrackComponent_ng_container_12_div_61_div_27_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 101);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", s_r10.provider, "");
  }
}
function ProfessionalTrackComponent_ng_container_12_div_61_div_27_span_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 59);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 1, s_r10.activity_date, "MMM d, y"), "");
  }
}
function ProfessionalTrackComponent_ng_container_12_div_61_div_27_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 102);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", s_r10.category, "");
  }
}
function ProfessionalTrackComponent_ng_container_12_div_61_div_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 89)(1, "div", 90);
    \u0275\u0275element(2, "i", 99);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 92)(4, "div", 93);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 94);
    \u0275\u0275template(7, ProfessionalTrackComponent_ng_container_12_div_61_div_27_span_7_Template, 3, 1, "span", 9)(8, ProfessionalTrackComponent_ng_container_12_div_61_div_27_span_8_Template, 4, 4, "span", 9)(9, ProfessionalTrackComponent_ng_container_12_div_61_div_27_span_9_Template, 3, 1, "span", 9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 96);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 100);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r10 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(s_r10.title);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", s_r10.provider);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", s_r10.activity_date);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", s_r10.category);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("+", s_r10.units, " units");
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r3.getStatusClass(s_r10.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.getStatusLabel(s_r10.status));
  }
}
function ProfessionalTrackComponent_ng_container_12_div_61_div_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 73);
    \u0275\u0275element(1, "i", 98);
    \u0275\u0275text(2, " No CPD submissions yet. ");
    \u0275\u0275elementEnd();
  }
}
function ProfessionalTrackComponent_ng_container_12_div_61_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 38)(1, "div", 40)(2, "div", 75)(3, "div", 41);
    \u0275\u0275element(4, "i", 24);
    \u0275\u0275text(5, " CPD Activities & Submissions");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 76)(7, "div", 77);
    \u0275\u0275element(8, "i", 78);
    \u0275\u0275elementStart(9, "input", 79);
    \u0275\u0275twoWayListener("ngModelChange", function ProfessionalTrackComponent_ng_container_12_div_61_Template_input_ngModelChange_9_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r3.cpdSearch, $event) || (ctx_r3.cpdSearch = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "select", 80);
    \u0275\u0275twoWayListener("ngModelChange", function ProfessionalTrackComponent_ng_container_12_div_61_Template_select_ngModelChange_10_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r3.cpdStatusFilter, $event) || (ctx_r3.cpdStatusFilter = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(11, "option", 81);
    \u0275\u0275text(12, "All Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "option", 82);
    \u0275\u0275text(14, "Pending");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "option", 83);
    \u0275\u0275text(16, "Approved");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "option", 84);
    \u0275\u0275text(18, "Rejected");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(19, "div", 85);
    \u0275\u0275text(20, "From PMS Events");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 86);
    \u0275\u0275template(22, ProfessionalTrackComponent_ng_container_12_div_61_div_22_Template, 18, 7, "div", 87)(23, ProfessionalTrackComponent_ng_container_12_div_61_div_23_Template, 3, 0, "div", 52);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 88);
    \u0275\u0275text(25, "Self-submitted CPD");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 86);
    \u0275\u0275template(27, ProfessionalTrackComponent_ng_container_12_div_61_div_27_Template, 14, 8, "div", 87)(28, ProfessionalTrackComponent_ng_container_12_div_61_div_28_Template, 3, 0, "div", 52);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(9);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.cpdSearch);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.cpdStatusFilter);
    \u0275\u0275advance(12);
    \u0275\u0275property("ngForOf", ctx_r3.filteredActivities);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.filteredActivities.length === 0);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", ctx_r3.filteredSubmissions);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.filteredSubmissions.length === 0);
  }
}
function ProfessionalTrackComponent_ng_container_12_div_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38)(1, "div", 40)(2, "div", 41);
    \u0275\u0275element(3, "i", 103);
    \u0275\u0275text(4, " Professional Certifications");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 104);
    \u0275\u0275element(6, "i", 105);
    \u0275\u0275text(7, " Certifications are automatically issued after attending PMS events and completing CPD activities. Visit the ");
    \u0275\u0275elementStart(8, "strong");
    \u0275\u0275text(9, "Member Profile \u2192 Certificates");
    \u0275\u0275elementEnd();
    \u0275\u0275text(10, " tab to view and download them. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 106)(12, "div", 107)(13, "span");
    \u0275\u0275text(14, "Total CPD units earned");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "strong");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 107)(18, "span");
    \u0275\u0275text(19, "PRC requirement (3-year cycle)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "strong");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 107)(23, "span");
    \u0275\u0275text(24, "Units still needed");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "strong");
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 108);
    \u0275\u0275element(28, "div", 32);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(16);
    \u0275\u0275textInterpolate1("", ctx_r3.cpdEarned, " units");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", ctx_r3.cpdRequired, " units");
    \u0275\u0275advance(4);
    \u0275\u0275classProp("text-danger", ctx_r3.cpdEarned < ctx_r3.cpdRequired)("text-success", ctx_r3.cpdEarned >= ctx_r3.cpdRequired);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.cpdEarned >= ctx_r3.cpdRequired ? "Requirement met \u2713" : ctx_r3.cpdRequired - ctx_r3.cpdEarned + " units", " ");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r3.cpdProgressPercent, "%");
  }
}
function ProfessionalTrackComponent_ng_container_12_div_63_div_7_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 125);
    \u0275\u0275text(1, "\u2190 Current");
    \u0275\u0275elementEnd();
  }
}
function ProfessionalTrackComponent_ng_container_12_div_63_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 119);
    \u0275\u0275element(1, "div", 120);
    \u0275\u0275elementStart(2, "div", 121)(3, "div", 122);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 123);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, ProfessionalTrackComponent_ng_container_12_div_63_div_7_span_7_Template, 2, 0, "span", 124);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const step_r11 = ctx.$implicit;
    \u0275\u0275classProp("current", step_r11.current);
    \u0275\u0275advance();
    \u0275\u0275classProp("current", step_r11.current);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(step_r11.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(step_r11.year);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", step_r11.current);
  }
}
function ProfessionalTrackComponent_ng_container_12_div_63_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 126)(1, "div", 127)(2, "span", 128);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 129);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 130);
    \u0275\u0275element(7, "div", 131);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 132);
    \u0275\u0275element(9, "i", 133);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r12 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(s_r12.name);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r3.getStatusClass(s_r12.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.getStatusLabel(s_r12.status));
    \u0275\u0275advance(2);
    \u0275\u0275classMap(s_r12.status);
    \u0275\u0275styleProp("width", s_r12.progress, "%");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", s_r12.note, "");
  }
}
function ProfessionalTrackComponent_ng_container_12_div_63_div_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 134)(1, "div", 135);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 136)(4, "div", 137);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 138);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 139);
    \u0275\u0275listener("click", function ProfessionalTrackComponent_ng_container_12_div_63_div_19_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.showComingSoon());
    });
    \u0275\u0275text(9, "Take Action \u2192");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const r_r14 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r14.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(r_r14.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r14.description);
  }
}
function ProfessionalTrackComponent_ng_container_12_div_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38)(1, "div", 39)(2, "div", 40)(3, "div", 41);
    \u0275\u0275element(4, "i", 109);
    \u0275\u0275text(5, " Career Path");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 110);
    \u0275\u0275template(7, ProfessionalTrackComponent_ng_container_12_div_63_div_7_Template, 8, 7, "div", 111);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 40)(9, "div", 41);
    \u0275\u0275element(10, "i", 112);
    \u0275\u0275text(11, " Skill Development");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 113);
    \u0275\u0275template(13, ProfessionalTrackComponent_ng_container_12_div_63_div_13_Template, 11, 9, "div", 114);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 115)(15, "div", 41);
    \u0275\u0275element(16, "i", 116);
    \u0275\u0275text(17, " Personalized Recommendations");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 117);
    \u0275\u0275template(19, ProfessionalTrackComponent_ng_container_12_div_63_div_19_Template, 10, 3, "div", 118);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngForOf", ctx_r3.careerPath);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngForOf", ctx_r3.skillGaps);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngForOf", ctx_r3.personalRecommendations);
  }
}
function ProfessionalTrackComponent_ng_container_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 13)(2, "div", 14)(3, "div", 15);
    \u0275\u0275element(4, "i", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 17)(6, "div", 18);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 19);
    \u0275\u0275text(9, "CPD Progress");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 20);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div", 14)(13, "div", 21);
    \u0275\u0275element(14, "i", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 17)(16, "div", 18);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 19);
    \u0275\u0275text(19, "Milestones");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 20);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(22, "div", 14)(23, "div", 23);
    \u0275\u0275element(24, "i", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 17)(26, "div", 18);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "div", 19);
    \u0275\u0275text(29, "CPD Activities");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "div", 20);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(32, "div", 14)(33, "div", 25);
    \u0275\u0275element(34, "i", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "div", 17)(36, "div", 18);
    \u0275\u0275text(37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "div", 19);
    \u0275\u0275text(39);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "div", 20);
    \u0275\u0275text(41, "PRC 3-year cycle");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(42, "div", 27)(43, "div", 28)(44, "span");
    \u0275\u0275element(45, "i", 29);
    \u0275\u0275text(46);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "span", 30);
    \u0275\u0275text(48);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(49, "div", 31);
    \u0275\u0275element(50, "div", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "div", 33)(52, "span");
    \u0275\u0275text(53, "0");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "span");
    \u0275\u0275text(55);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "span");
    \u0275\u0275text(57);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(58, "div", 34);
    \u0275\u0275template(59, ProfessionalTrackComponent_ng_container_12_button_59_Template, 2, 3, "button", 35);
    \u0275\u0275elementEnd();
    \u0275\u0275template(60, ProfessionalTrackComponent_ng_container_12_div_60_Template, 22, 4, "div", 36)(61, ProfessionalTrackComponent_ng_container_12_div_61_Template, 29, 6, "div", 36)(62, ProfessionalTrackComponent_ng_container_12_div_62_Template, 29, 9, "div", 36)(63, ProfessionalTrackComponent_ng_container_12_div_63_Template, 20, 3, "div", 36);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("", ctx_r3.cpdProgressPercent, "%");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("", ctx_r3.cpdEarned, " / ", ctx_r3.cpdRequired, " units");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2("", ctx_r3.completedMilestones, "/", ctx_r3.totalMilestones, "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", ctx_r3.completionRate, "% complete");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r3.participations.length);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", ctx_r3.pendingSubmissions, " pending approval");
    \u0275\u0275advance();
    \u0275\u0275classProp("warning", ctx_r3.cpdEarned < ctx_r3.cpdRequired);
    \u0275\u0275advance();
    \u0275\u0275classProp("red", ctx_r3.cpdEarned < ctx_r3.cpdRequired)("green", ctx_r3.cpdEarned >= ctx_r3.cpdRequired);
    \u0275\u0275advance();
    \u0275\u0275classProp("bi-exclamation-circle-fill", ctx_r3.cpdEarned < ctx_r3.cpdRequired)("bi-patch-check-fill", ctx_r3.cpdEarned >= ctx_r3.cpdRequired);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((ctx_r3.cpdRecord == null ? null : ctx_r3.cpdRecord.compliance_status) === "compliant" ? "\u2713" : ctx_r3.cpdRequired - ctx_r3.cpdEarned);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((ctx_r3.cpdRecord == null ? null : ctx_r3.cpdRecord.compliance_status) === "compliant" ? "Compliant" : "Units Needed");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate2(" CPD Progress \u2014 ", ctx_r3.cpdEarned, " of ", ctx_r3.cpdRequired, " units earned");
    \u0275\u0275advance();
    \u0275\u0275classProp("compliant", ctx_r3.cpdEarned >= ctx_r3.cpdRequired)("non-compliant", ctx_r3.cpdEarned < ctx_r3.cpdRequired);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (ctx_r3.cpdRecord == null ? null : ctx_r3.cpdRecord.compliance_status) === "compliant" ? "Compliant" : "Non-compliant", " ");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r3.cpdProgressPercent, "%");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r3.cpdRequired / 2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r3.cpdRequired, " units");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r3.tabs);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.activeTab === "overview");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.activeTab === "cpd");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.activeTab === "certifications");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.activeTab === "personal");
  }
}
var ProfessionalTrackComponent = class _ProfessionalTrackComponent {
  cpdService;
  toast;
  isLoading = true;
  selectedTrack = "clinical";
  trackOptions = [
    { value: "clinical", label: "\u{1F468}\u200D\u2695\uFE0F Clinical Track" },
    { value: "research", label: "\u{1F52C} Research Track" },
    { value: "academic", label: "\u{1F4DA} Academic Track" },
    { value: "leadership", label: "\u{1F3DB}\uFE0F Leadership Track" }
  ];
  tabs = [
    { id: "overview", label: "Overview" },
    { id: "cpd", label: "CPD Activities" },
    { id: "certifications", label: "Certifications" },
    { id: "personal", label: "Personal Growth" }
  ];
  activeTab = "overview";
  // Real data from API
  cpdRecord = null;
  participations = [];
  submissions = [];
  cpdSearch = "";
  cpdStatusFilter = "all";
  // Static track-specific data
  trackMilestones = [];
  competencies = [];
  upcomingDeadlines = [];
  careerPath = [
    { title: "Junior Resident", year: "2022", current: false },
    { title: "Senior Resident", year: "2023", current: false },
    { title: "Chief Resident", year: "2024", current: true },
    { title: "Fellow", year: "2025", current: false },
    { title: "Consultant", year: "2027", current: false }
  ];
  skillGaps = [
    { name: "Advanced ECG Interpretation", status: "in-progress", progress: 40, note: "Enrolled in online course" },
    { name: "Pediatric Emergencies", status: "pending", progress: 0, note: "Workshop available next month" },
    { name: "Quality Improvement", status: "completed", progress: 100, note: "Completed hospital QI project" }
  ];
  personalRecommendations = [
    { icon: "\u{1F4D8}", title: "Complete ACLS Recertification", description: "Expiring in 3 months \u2014 book now" },
    { icon: "\u{1F3A4}", title: "Submit Abstract to APMC 2025", description: "Deadline: June 30 \u2014 share your case study" },
    { icon: "\u{1F91D}", title: "Join Mentorship Program", description: "Get paired with a senior consultant" }
  ];
  get cpdRequired() {
    return 45;
  }
  get cpdEarned() {
    return this.cpdRecord?.total_units ?? 0;
  }
  get cpdProgressPercent() {
    return Math.min(100, Math.round(this.cpdEarned / this.cpdRequired * 100));
  }
  get completedMilestones() {
    return this.trackMilestones.filter((m) => m.completed).length;
  }
  get totalMilestones() {
    return this.trackMilestones.length;
  }
  get completionRate() {
    return this.totalMilestones ? Math.round(this.completedMilestones / this.totalMilestones * 100) : 0;
  }
  get pendingSubmissions() {
    return this.submissions.filter((s) => s.status === "pending").length;
  }
  get filteredActivities() {
    let list = [...this.participations];
    if (this.cpdSearch) {
      const q = this.cpdSearch.toLowerCase();
      list = list.filter((a) => a.title.toLowerCase().includes(q));
    }
    return list;
  }
  get filteredSubmissions() {
    let list = [...this.submissions];
    if (this.cpdStatusFilter !== "all")
      list = list.filter((s) => s.status === this.cpdStatusFilter);
    if (this.cpdSearch) {
      const q = this.cpdSearch.toLowerCase();
      list = list.filter((s) => s.title.toLowerCase().includes(q));
    }
    return list;
  }
  constructor(cpdService, toast) {
    this.cpdService = cpdService;
    this.toast = toast;
  }
  ngOnInit() {
    forkJoin({
      record: this.cpdService.getMyRecord(),
      participation: this.cpdService.getMyParticipation(),
      submissions: this.cpdService.getMySubmissions()
    }).subscribe({
      next: ({ record, participation, submissions }) => {
        this.cpdRecord = record.data;
        this.participations = participation.data;
        this.submissions = submissions.data;
        this.isLoading = false;
        this.loadTrackData(this.selectedTrack);
      },
      error: () => {
        this.toast.show("Failed to load CPD data", "danger");
        this.isLoading = false;
        this.loadTrackData(this.selectedTrack);
      }
    });
  }
  onTrackChange() {
    this.loadTrackData(this.selectedTrack);
  }
  loadTrackData(track) {
    if (track === "clinical") {
      this.trackMilestones = [
        { step: 1, title: "Internship Completion", description: "Complete 12-month rotating internship", date: new Date(2022, 5, 30), completed: true },
        { step: 2, title: "Residency Entry", description: "Enroll in accredited residency program", date: new Date(2022, 8, 1), completed: true },
        { step: 3, title: "Board Exam Eligibility", description: "Complete required clinical hours", date: new Date(2024, 2, 15), completed: false },
        { step: 4, title: "Specialty Certification", description: "Pass specialty board exams", date: new Date(2025, 5, 1), completed: false }
      ];
      this.competencies = [
        { name: "Patient Management", status: "completed", progress: 100 },
        { name: "Diagnostic Procedures", status: "completed", progress: 100 },
        { name: "Surgical Skills", status: "in-progress", progress: 65 },
        { name: "Emergency Response", status: "in-progress", progress: 40 },
        { name: "Research Methodology", status: "pending", progress: 0 }
      ];
    } else if (track === "research") {
      this.trackMilestones = [
        { step: 1, title: "Good Clinical Practice", description: "Complete GCP certification", date: new Date(2023, 5, 1), completed: true },
        { step: 2, title: "First Author Publication", description: "Publish in peer-reviewed journal", date: new Date(2024, 3, 15), completed: false },
        { step: 3, title: "Grant Proposal", description: "Submit research grant application", date: new Date(2024, 8, 30), completed: false }
      ];
      this.competencies = [
        { name: "Study Design", status: "completed", progress: 100 },
        { name: "Data Analysis", status: "in-progress", progress: 70 },
        { name: "Bioethics", status: "completed", progress: 100 },
        { name: "Scientific Writing", status: "in-progress", progress: 50 }
      ];
    } else if (track === "academic") {
      this.trackMilestones = [
        { step: 1, title: "Teaching Certificate", description: "Complete medical education training", date: new Date(2023, 8, 1), completed: true },
        { step: 2, title: "Curriculum Design", description: "Develop module for residents", date: new Date(2024, 4, 1), completed: false },
        { step: 3, title: "Professor Eligibility", description: "Pass academic board interview", date: new Date(2025, 1, 1), completed: false }
      ];
      this.competencies = [
        { name: "Lecture Delivery", status: "completed", progress: 100 },
        { name: "Assessment Design", status: "in-progress", progress: 60 },
        { name: "Mentorship", status: "in-progress", progress: 40 }
      ];
    } else if (track === "leadership") {
      this.trackMilestones = [
        { step: 1, title: "Leadership Essentials", description: "Complete hospital management course", date: new Date(2024, 1, 1), completed: true },
        { step: 2, title: "Committee Chair", description: "Lead departmental committee for 1 year", date: new Date(2024, 6, 1), completed: false },
        { step: 3, title: "Executive Program", description: "Enroll in healthcare leadership program", date: new Date(2025, 8, 1), completed: false }
      ];
      this.competencies = [
        { name: "Strategic Planning", status: "completed", progress: 100 },
        { name: "Financial Management", status: "in-progress", progress: 55 },
        { name: "Conflict Resolution", status: "in-progress", progress: 30 }
      ];
    }
    this.upcomingDeadlines = [
      { title: "CPD Compliance Deadline", description: "Submit CPD units for current 3-year cycle", daysLeft: Math.max(0, this.cpdRequired - this.cpdEarned) > 0 ? 45 : 0 },
      { title: "Board Exam Registration", description: "Specialty board application window", daysLeft: 14 },
      { title: "Fellowship Application", description: "Submit documents for fellowship program", daysLeft: 60 }
    ].filter((d) => d.daysLeft > 0);
  }
  getStatusClass(status) {
    return { completed: "status-done", approved: "status-done", pending: "status-pending", rejected: "status-rejected", "in-progress": "status-progress" }[status] ?? "";
  }
  getStatusLabel(status) {
    return { completed: "Completed", approved: "Approved", pending: "Pending", rejected: "Rejected", "in-progress": "In Progress" }[status] ?? status;
  }
  showComingSoon() {
    this.toast.show("Feature coming soon", "warning");
  }
  static \u0275fac = function ProfessionalTrackComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProfessionalTrackComponent)(\u0275\u0275directiveInject(CpdService), \u0275\u0275directiveInject(ToastService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProfessionalTrackComponent, selectors: [["app-professional-track"]], decls: 13, vars: 4, consts: [[1, "professional-track-container"], [1, "page-header"], [1, "header-title"], [1, "bi", "bi-mortarboard-fill"], [1, "header-sub"], [1, "track-selector"], [1, "track-select", 3, "ngModelChange", "change", "ngModel"], [3, "value", 4, "ngFor", "ngForOf"], ["class", "loading-state", 4, "ngIf"], [4, "ngIf"], [3, "value"], [1, "loading-state"], [1, "spinner"], [1, "stats-grid"], [1, "stat-card"], [1, "stat-icon", "green"], [1, "bi", "bi-graph-up-arrow"], [1, "stat-body"], [1, "stat-value"], [1, "stat-label"], [1, "stat-sub"], [1, "stat-icon", "blue"], [1, "bi", "bi-flag-fill"], [1, "stat-icon", "orange"], [1, "bi", "bi-journal-bookmark-fill"], [1, "stat-icon"], [1, "bi"], [1, "cpd-progress-card"], [1, "cpd-progress-header"], [1, "bi", "bi-bar-chart-steps"], [1, "cpd-badge"], [1, "cpd-bar-outer"], [1, "cpd-bar-inner"], [1, "cpd-bar-labels"], [1, "tabs-row"], ["class", "tab-btn", 3, "active", "click", 4, "ngFor", "ngForOf"], ["class", "tab-panel", 4, "ngIf"], [1, "tab-btn", 3, "click"], [1, "tab-panel"], [1, "two-col"], [1, "card"], [1, "card-head"], [1, "bi", "bi-flag"], [1, "milestone-list"], ["class", "milestone-item", 3, "done", 4, "ngFor", "ngForOf"], [1, "card", "mb-card"], [1, "bi", "bi-speedometer2"], [1, "competency-list"], ["class", "competency-item", 4, "ngFor", "ngForOf"], [1, "bi", "bi-alarm"], [1, "deadline-list"], ["class", "deadline-item", 4, "ngFor", "ngForOf"], ["class", "empty-state", 4, "ngIf"], [1, "milestone-item"], [1, "milestone-step"], [1, "milestone-body"], [1, "milestone-title"], [1, "milestone-desc"], [1, "milestone-date"], [1, "bi", "bi-calendar3"], [1, "milestone-badge"], [1, "competency-item"], [1, "comp-header"], [1, "comp-name"], [1, "comp-badge"], [1, "comp-bar-outer"], [1, "comp-bar-inner"], [1, "comp-pct"], [1, "deadline-item"], [1, "deadline-days"], [1, "deadline-body"], [1, "deadline-title"], [1, "deadline-desc"], [1, "empty-state"], [1, "bi", "bi-check-circle-fill", "text-success"], [1, "card-head-row"], [1, "cpd-filters"], [1, "search-box"], [1, "bi", "bi-search"], ["type", "text", "placeholder", "Search\u2026", 3, "ngModelChange", "ngModel"], [1, "filter-select", 3, "ngModelChange", "ngModel"], ["value", "all"], ["value", "pending"], ["value", "approved"], ["value", "rejected"], [1, "section-subtitle"], [1, "activity-list"], ["class", "activity-row", 4, "ngFor", "ngForOf"], [1, "section-subtitle", "mt-card"], [1, "activity-row"], [1, "act-icon"], [1, "bi", "bi-calendar-event-fill"], [1, "act-body"], [1, "act-title"], [1, "act-meta"], [1, "bi", "bi-geo-alt"], [1, "act-units"], [1, "status-badge", "status-done"], [1, "bi", "bi-inbox"], [1, "bi", "bi-file-earmark-text-fill"], [1, "status-badge"], [1, "bi", "bi-building"], [1, "bi", "bi-tag"], [1, "bi", "bi-award-fill"], [1, "certs-note"], [1, "bi", "bi-info-circle"], [1, "cpd-summary-block"], [1, "summary-row"], [1, "cpd-bar-outer", "mt-2"], [1, "bi", "bi-diagram-3-fill"], [1, "career-path"], ["class", "career-step", 3, "current", 4, "ngFor", "ngForOf"], [1, "bi", "bi-bullseye"], [1, "skill-list"], ["class", "skill-item", 4, "ngFor", "ngForOf"], [1, "card", "mt-card"], [1, "bi", "bi-stars"], [1, "recommendations-list"], ["class", "rec-item", 4, "ngFor", "ngForOf"], [1, "career-step"], [1, "cs-dot"], [1, "cs-body"], [1, "cs-title"], [1, "cs-year"], ["class", "cs-badge", 4, "ngIf"], [1, "cs-badge"], [1, "skill-item"], [1, "skill-header"], [1, "skill-name"], [1, "skill-badge"], [1, "skill-bar-outer"], [1, "skill-bar-inner"], [1, "skill-note"], [1, "bi", "bi-lightbulb"], [1, "rec-item"], [1, "rec-icon"], [1, "rec-body"], [1, "rec-title"], [1, "rec-desc"], [1, "btn-action", 3, "click"]], template: function ProfessionalTrackComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h1");
      \u0275\u0275element(4, "i", 3);
      \u0275\u0275text(5, " Professional Track");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "p", 4);
      \u0275\u0275text(7, "PRC CPD compliance, milestones, and career development");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "div", 5)(9, "select", 6);
      \u0275\u0275twoWayListener("ngModelChange", function ProfessionalTrackComponent_Template_select_ngModelChange_9_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.selectedTrack, $event) || (ctx.selectedTrack = $event);
        return $event;
      });
      \u0275\u0275listener("change", function ProfessionalTrackComponent_Template_select_change_9_listener() {
        return ctx.onTrackChange();
      });
      \u0275\u0275template(10, ProfessionalTrackComponent_option_10_Template, 2, 2, "option", 7);
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(11, ProfessionalTrackComponent_div_11_Template, 4, 0, "div", 8)(12, ProfessionalTrackComponent_ng_container_12_Template, 64, 36, "ng-container", 9);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(9);
      \u0275\u0275twoWayProperty("ngModel", ctx.selectedTrack);
      \u0275\u0275advance();
      \u0275\u0275property("ngForOf", ctx.trackOptions);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, DatePipe, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-h: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #E2E8E6;\n  --text: #0F2018;\n  --text-2: #4B5C55;\n  --text-3: #7B9085;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,.08);\n  --r: 12px;\n  --r-lg: 16px;\n  --t: 200ms ease;\n}\n.professional-track-container[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  box-sizing: border-box;\n}\n@media (max-width: 1024px) {\n  .professional-track-container[_ngcontent-%COMP%] {\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 768px) {\n  .professional-track-container[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.loading-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 64px 20px;\n  color: var(--text-3);\n}\n.loading-state[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  border: 3px solid var(--border);\n  border-top-color: var(--accent);\n  animation: _ngcontent-%COMP%_spin 0.7s linear infinite;\n  margin: 0 auto 12px;\n}\n.loading-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  margin: 0;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-end;\n  margin-bottom: 28px;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n.page-header[_ngcontent-%COMP%]   .header-title[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 700;\n  color: var(--text);\n  margin: 0 0 4px;\n}\n.page-header[_ngcontent-%COMP%]   .header-title[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 8px;\n  color: var(--accent);\n}\n.page-header[_ngcontent-%COMP%]   .header-sub[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-3);\n  margin: 0;\n}\n.page-header[_ngcontent-%COMP%]   .track-select[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  padding: 8px 14px;\n  border-radius: var(--r);\n  font-size: 13px;\n  color: var(--text);\n  cursor: pointer;\n}\n.page-header[_ngcontent-%COMP%]   .track-select[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--accent);\n}\n.stats-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 18px;\n  margin-bottom: 24px;\n}\n.stat-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 18px 20px;\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.stat-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n}\n.stat-card.warning[_ngcontent-%COMP%] {\n  border-color: #FCD34D;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: var(--r);\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-icon.green[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-icon.blue[_ngcontent-%COMP%] {\n  background: #DBEAFE;\n  color: #2563EB;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-icon.orange[_ngcontent-%COMP%] {\n  background: #FFEDD5;\n  color: var(--warning);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-icon.red[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-body[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-body[_ngcontent-%COMP%]   .stat-value[_ngcontent-%COMP%] {\n  font-size: 26px;\n  font-weight: 800;\n  color: var(--text);\n  line-height: 1.1;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-body[_ngcontent-%COMP%]   .stat-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-3);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  margin: 2px 0;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-body[_ngcontent-%COMP%]   .stat-sub[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-3);\n}\n.cpd-progress-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 18px 22px;\n  margin-bottom: 24px;\n  box-shadow: var(--shadow-sm);\n}\n.cpd-progress-card[_ngcontent-%COMP%]   .cpd-progress-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-2);\n  margin-bottom: 10px;\n}\n.cpd-progress-card[_ngcontent-%COMP%]   .cpd-progress-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 6px;\n  color: var(--accent);\n}\n.cpd-progress-card[_ngcontent-%COMP%]   .cpd-badge[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  padding: 3px 12px;\n  border-radius: 30px;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.cpd-progress-card[_ngcontent-%COMP%]   .cpd-badge.compliant[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.cpd-progress-card[_ngcontent-%COMP%]   .cpd-badge.non-compliant[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.cpd-progress-card[_ngcontent-%COMP%]   .cpd-bar-outer[_ngcontent-%COMP%] {\n  height: 10px;\n  background: var(--border);\n  border-radius: 30px;\n  overflow: hidden;\n  margin-bottom: 6px;\n}\n.cpd-progress-card[_ngcontent-%COMP%]   .cpd-bar-inner[_ngcontent-%COMP%] {\n  height: 100%;\n  background: var(--accent);\n  border-radius: 30px;\n  transition: width 0.6s ease;\n}\n.cpd-progress-card[_ngcontent-%COMP%]   .cpd-bar-labels[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  font-size: 10px;\n  color: var(--text-3);\n}\n.tabs-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 2px;\n  border-bottom: 2px solid var(--border);\n  margin-bottom: 24px;\n  overflow-x: auto;\n}\n.tab-btn[_ngcontent-%COMP%] {\n  padding: 10px 20px;\n  background: none;\n  border: none;\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-3);\n  cursor: pointer;\n  border-bottom: 2px solid transparent;\n  margin-bottom: -2px;\n  white-space: nowrap;\n  transition: var(--t);\n  border-radius: 8px 8px 0 0;\n}\n.tab-btn[_ngcontent-%COMP%]:hover {\n  color: var(--primary);\n  background: var(--accent-light);\n}\n.tab-btn.active[_ngcontent-%COMP%] {\n  color: var(--primary);\n  border-bottom-color: var(--primary);\n  font-weight: 700;\n}\n.tab-panel[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_fadeIn 0.2s ease;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(4px);\n  }\n  to {\n    opacity: 1;\n  }\n}\n.two-col[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1.4fr 1fr;\n  gap: 24px;\n}\n@media (max-width: 1024px) {\n  .two-col[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 20px 22px;\n  box-shadow: var(--shadow-sm);\n}\n.card[_ngcontent-%COMP%]   .card-head[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 700;\n  color: var(--text);\n  padding-bottom: 10px;\n  border-bottom: 1px solid var(--border);\n  margin-bottom: 16px;\n}\n.card[_ngcontent-%COMP%]   .card-head[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 8px;\n  color: var(--accent);\n}\n.card[_ngcontent-%COMP%]   .card-head-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 12px;\n  padding-bottom: 10px;\n  border-bottom: 1px solid var(--border);\n  margin-bottom: 16px;\n}\n.card[_ngcontent-%COMP%]   .card-head-row[_ngcontent-%COMP%]   .card-head[_ngcontent-%COMP%] {\n  padding-bottom: 0;\n  border-bottom: none;\n  margin-bottom: 0;\n}\n.mb-card[_ngcontent-%COMP%] {\n  margin-bottom: 24px;\n}\n.mt-card[_ngcontent-%COMP%] {\n  margin-top: 24px;\n}\n.mt-2[_ngcontent-%COMP%] {\n  margin-top: 8px;\n}\n.text-success[_ngcontent-%COMP%] {\n  color: var(--success) !important;\n}\n.text-danger[_ngcontent-%COMP%] {\n  color: var(--danger) !important;\n}\n.milestone-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.milestone-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 14px;\n  padding: 12px 14px;\n  border-radius: var(--r);\n  border: 1px solid var(--border);\n  transition: var(--t);\n}\n.milestone-item.done[_ngcontent-%COMP%] {\n  border-color: rgba(46, 125, 107, 0.3);\n  background: rgba(46, 125, 107, 0.03);\n}\n.milestone-item[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-sm);\n}\n.milestone-item[_ngcontent-%COMP%]   .milestone-step[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  flex-shrink: 0;\n  background: var(--bg);\n  border: 2px solid var(--border);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-2);\n}\n.milestone-item[_ngcontent-%COMP%]   .milestone-step.done[_ngcontent-%COMP%] {\n  background: var(--accent);\n  border-color: var(--accent);\n  color: #fff;\n}\n.milestone-item[_ngcontent-%COMP%]   .milestone-body[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.milestone-item[_ngcontent-%COMP%]   .milestone-title[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--text);\n}\n.milestone-item[_ngcontent-%COMP%]   .milestone-desc[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-2);\n  margin: 2px 0 4px;\n}\n.milestone-item[_ngcontent-%COMP%]   .milestone-date[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-3);\n}\n.milestone-item[_ngcontent-%COMP%]   .milestone-date[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 4px;\n}\n.milestone-item[_ngcontent-%COMP%]   .milestone-badge[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  padding: 3px 10px;\n  border-radius: 30px;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n.milestone-item[_ngcontent-%COMP%]   .milestone-badge.done[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.milestone-item[_ngcontent-%COMP%]   .milestone-badge.pending[_ngcontent-%COMP%] {\n  background: #FFFBEB;\n  color: var(--warning);\n}\n.competency-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.competency-item[_ngcontent-%COMP%]   .comp-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 6px;\n}\n.competency-item[_ngcontent-%COMP%]   .comp-name[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text);\n}\n.competency-item[_ngcontent-%COMP%]   .comp-badge[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  padding: 2px 10px;\n  border-radius: 30px;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.competency-item[_ngcontent-%COMP%]   .comp-badge.status-done[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.competency-item[_ngcontent-%COMP%]   .comp-badge.status-progress[_ngcontent-%COMP%] {\n  background: #FFFBEB;\n  color: var(--warning);\n}\n.competency-item[_ngcontent-%COMP%]   .comp-badge.status-pending[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.competency-item[_ngcontent-%COMP%]   .comp-bar-outer[_ngcontent-%COMP%] {\n  height: 5px;\n  background: var(--border);\n  border-radius: 30px;\n  overflow: hidden;\n  margin-bottom: 4px;\n}\n.competency-item[_ngcontent-%COMP%]   .comp-bar-inner[_ngcontent-%COMP%] {\n  height: 100%;\n  border-radius: 30px;\n  transition: width 0.4s;\n  background: var(--accent);\n}\n.competency-item[_ngcontent-%COMP%]   .comp-bar-inner.completed[_ngcontent-%COMP%] {\n  background: var(--success);\n}\n.competency-item[_ngcontent-%COMP%]   .comp-bar-inner.in-progress[_ngcontent-%COMP%] {\n  background: var(--warning);\n}\n.competency-item[_ngcontent-%COMP%]   .comp-bar-inner.pending[_ngcontent-%COMP%] {\n  background: var(--border);\n}\n.competency-item[_ngcontent-%COMP%]   .comp-pct[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-3);\n}\n.deadline-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0;\n}\n.deadline-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 12px 0;\n  border-bottom: 1px solid var(--border);\n}\n.deadline-item[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.deadline-item[_ngcontent-%COMP%]   .deadline-days[_ngcontent-%COMP%] {\n  min-width: 42px;\n  height: 42px;\n  border-radius: var(--r);\n  background: var(--accent-light);\n  color: var(--accent);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 13px;\n  font-weight: 800;\n  flex-shrink: 0;\n}\n.deadline-item[_ngcontent-%COMP%]   .deadline-days.urgent[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.deadline-item[_ngcontent-%COMP%]   .deadline-body[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.deadline-item[_ngcontent-%COMP%]   .deadline-title[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text);\n}\n.deadline-item[_ngcontent-%COMP%]   .deadline-desc[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-3);\n  margin-top: 2px;\n}\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 28px;\n  color: var(--text-3);\n  font-size: 13px;\n}\n.empty-state[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 6px;\n}\n.cpd-filters[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.cpd-filters[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  padding: 6px 12px;\n}\n.cpd-filters[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--text-3);\n  font-size: 13px;\n}\n.cpd-filters[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 13px;\n  color: var(--text);\n}\n.cpd-filters[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  outline: none;\n}\n.cpd-filters[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  color: var(--text-3);\n}\n.cpd-filters[_ngcontent-%COMP%]   .filter-select[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  padding: 6px 12px;\n  font-size: 13px;\n  color: var(--text);\n}\n.cpd-filters[_ngcontent-%COMP%]   .filter-select[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--accent);\n}\n.section-subtitle[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-3);\n  margin: 16px 0 10px;\n  padding-bottom: 6px;\n  border-bottom: 1px solid var(--border);\n}\n.activity-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.activity-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 12px 14px;\n  background: var(--bg);\n  border-radius: var(--r);\n  transition: var(--t);\n}\n.activity-row[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n}\n.activity-row[_ngcontent-%COMP%]   .act-icon[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border-radius: var(--r);\n  flex-shrink: 0;\n  background: var(--accent-light);\n  color: var(--accent);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 18px;\n}\n.activity-row[_ngcontent-%COMP%]   .act-body[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.activity-row[_ngcontent-%COMP%]   .act-title[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--text);\n}\n.activity-row[_ngcontent-%COMP%]   .act-meta[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n  margin-top: 3px;\n  font-size: 11px;\n  color: var(--text-3);\n}\n.activity-row[_ngcontent-%COMP%]   .act-meta[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.activity-row[_ngcontent-%COMP%]   .act-units[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--accent);\n  white-space: nowrap;\n}\n.status-badge[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  padding: 3px 10px;\n  border-radius: 30px;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n.status-badge.status-done[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.status-badge.status-progress[_ngcontent-%COMP%] {\n  background: #FFFBEB;\n  color: var(--warning);\n}\n.status-badge.status-pending[_ngcontent-%COMP%] {\n  background: #FFFBEB;\n  color: var(--warning);\n}\n.status-badge.status-rejected[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.certs-note[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  border: 1px solid rgba(46, 125, 107, 0.2);\n  border-radius: var(--r);\n  padding: 14px 16px;\n  font-size: 13px;\n  color: var(--text-2);\n  margin-bottom: 20px;\n}\n.certs-note[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 8px;\n  color: var(--accent);\n}\n.cpd-summary-block[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.summary-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 10px 0;\n  border-bottom: 1px solid var(--border);\n  font-size: 13px;\n  color: var(--text-2);\n}\n.summary-row[_ngcontent-%COMP%]:last-of-type {\n  border-bottom: none;\n}\n.summary-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: var(--text);\n}\n.career-path[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.career-step[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 10px 14px;\n  border-radius: var(--r);\n  transition: var(--t);\n}\n.career-step.current[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  border: 1px solid rgba(46, 125, 107, 0.25);\n}\n.career-step[_ngcontent-%COMP%]   .cs-dot[_ngcontent-%COMP%] {\n  width: 12px;\n  height: 12px;\n  border-radius: 50%;\n  background: var(--border);\n  flex-shrink: 0;\n}\n.career-step[_ngcontent-%COMP%]   .cs-dot.current[_ngcontent-%COMP%] {\n  background: var(--accent);\n  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.2);\n}\n.career-step[_ngcontent-%COMP%]   .cs-body[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.career-step[_ngcontent-%COMP%]   .cs-title[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text);\n}\n.career-step[_ngcontent-%COMP%]   .cs-year[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-3);\n}\n.career-step[_ngcontent-%COMP%]   .cs-badge[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--accent);\n  background: rgba(46, 125, 107, 0.1);\n  padding: 2px 10px;\n  border-radius: 30px;\n}\n.skill-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.skill-item[_ngcontent-%COMP%]   .skill-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 6px;\n}\n.skill-item[_ngcontent-%COMP%]   .skill-name[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text);\n}\n.skill-item[_ngcontent-%COMP%]   .skill-badge[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  padding: 2px 10px;\n  border-radius: 30px;\n  text-transform: uppercase;\n}\n.skill-item[_ngcontent-%COMP%]   .skill-badge.status-done[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.skill-item[_ngcontent-%COMP%]   .skill-badge.status-progress[_ngcontent-%COMP%] {\n  background: #FFFBEB;\n  color: var(--warning);\n}\n.skill-item[_ngcontent-%COMP%]   .skill-badge.status-pending[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.skill-item[_ngcontent-%COMP%]   .skill-bar-outer[_ngcontent-%COMP%] {\n  height: 5px;\n  background: var(--border);\n  border-radius: 30px;\n  overflow: hidden;\n  margin-bottom: 5px;\n}\n.skill-item[_ngcontent-%COMP%]   .skill-bar-inner[_ngcontent-%COMP%] {\n  height: 100%;\n  border-radius: 30px;\n  background: var(--accent);\n}\n.skill-item[_ngcontent-%COMP%]   .skill-bar-inner.completed[_ngcontent-%COMP%] {\n  background: var(--success);\n}\n.skill-item[_ngcontent-%COMP%]   .skill-bar-inner.in-progress[_ngcontent-%COMP%] {\n  background: var(--warning);\n}\n.skill-item[_ngcontent-%COMP%]   .skill-note[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-3);\n}\n.skill-item[_ngcontent-%COMP%]   .skill-note[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 4px;\n}\n.recommendations-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.rec-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 14px;\n  padding: 14px;\n  background: var(--bg);\n  border-radius: var(--r);\n  transition: var(--t);\n}\n.rec-item[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n}\n.rec-item[_ngcontent-%COMP%]   .rec-icon[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border-radius: var(--r);\n  flex-shrink: 0;\n  background: var(--accent-light);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n}\n.rec-item[_ngcontent-%COMP%]   .rec-body[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.rec-item[_ngcontent-%COMP%]   .rec-title[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--text);\n}\n.rec-item[_ngcontent-%COMP%]   .rec-desc[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-2);\n  margin-top: 3px;\n}\n.btn-action[_ngcontent-%COMP%] {\n  background: none;\n  border: 1px solid var(--accent);\n  color: var(--accent);\n  padding: 6px 14px;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: var(--t);\n  flex-shrink: 0;\n}\n.btn-action[_ngcontent-%COMP%]:hover {\n  background: var(--accent);\n  color: #fff;\n}\n/*# sourceMappingURL=professional-track.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProfessionalTrackComponent, [{
    type: Component,
    args: [{ selector: "app-professional-track", standalone: true, imports: [CommonModule, FormsModule], template: `<div class="professional-track-container">
  <!-- Header -->
  <div class="page-header">
    <div class="header-title">
      <h1><i class="bi bi-mortarboard-fill"></i> Professional Track</h1>
      <p class="header-sub">PRC CPD compliance, milestones, and career development</p>
    </div>
    <div class="track-selector">
      <select [(ngModel)]="selectedTrack" (change)="onTrackChange()" class="track-select">
        <option *ngFor="let t of trackOptions" [value]="t.value">{{ t.label }}</option>
      </select>
    </div>
  </div>

  <!-- Loading -->
  <div class="loading-state" *ngIf="isLoading">
    <div class="spinner"></div>
    <p>Loading CPD data\u2026</p>
  </div>

  <ng-container *ngIf="!isLoading">
    <!-- Stats Row -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon green"><i class="bi bi-graph-up-arrow"></i></div>
        <div class="stat-body">
          <div class="stat-value">{{ cpdProgressPercent }}%</div>
          <div class="stat-label">CPD Progress</div>
          <div class="stat-sub">{{ cpdEarned }} / {{ cpdRequired }} units</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon blue"><i class="bi bi-flag-fill"></i></div>
        <div class="stat-body">
          <div class="stat-value">{{ completedMilestones }}/{{ totalMilestones }}</div>
          <div class="stat-label">Milestones</div>
          <div class="stat-sub">{{ completionRate }}% complete</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon orange"><i class="bi bi-journal-bookmark-fill"></i></div>
        <div class="stat-body">
          <div class="stat-value">{{ participations.length }}</div>
          <div class="stat-label">CPD Activities</div>
          <div class="stat-sub">{{ pendingSubmissions }} pending approval</div>
        </div>
      </div>
      <div class="stat-card" [class.warning]="cpdEarned < cpdRequired">
        <div class="stat-icon" [class.red]="cpdEarned < cpdRequired" [class.green]="cpdEarned >= cpdRequired">
          <i class="bi" [class.bi-exclamation-circle-fill]="cpdEarned < cpdRequired" [class.bi-patch-check-fill]="cpdEarned >= cpdRequired"></i>
        </div>
        <div class="stat-body">
          <div class="stat-value">{{ cpdRecord?.compliance_status === 'compliant' ? '\u2713' : (cpdRequired - cpdEarned) }}</div>
          <div class="stat-label">{{ cpdRecord?.compliance_status === 'compliant' ? 'Compliant' : 'Units Needed' }}</div>
          <div class="stat-sub">PRC 3-year cycle</div>
        </div>
      </div>
    </div>

    <!-- CPD Progress Bar -->
    <div class="cpd-progress-card">
      <div class="cpd-progress-header">
        <span><i class="bi bi-bar-chart-steps"></i> CPD Progress \u2014 {{ cpdEarned }} of {{ cpdRequired }} units earned</span>
        <span class="cpd-badge" [class.compliant]="cpdEarned >= cpdRequired" [class.non-compliant]="cpdEarned < cpdRequired">
          {{ cpdRecord?.compliance_status === 'compliant' ? 'Compliant' : 'Non-compliant' }}
        </span>
      </div>
      <div class="cpd-bar-outer">
        <div class="cpd-bar-inner" [style.width.%]="cpdProgressPercent"></div>
      </div>
      <div class="cpd-bar-labels">
        <span>0</span><span>{{ cpdRequired / 2 }}</span><span>{{ cpdRequired }} units</span>
      </div>
    </div>

    <!-- Tabs -->
    <div class="tabs-row">
      <button *ngFor="let t of tabs" class="tab-btn" [class.active]="activeTab === t.id" (click)="activeTab = t.id">
        {{ t.label }}
      </button>
    </div>

    <!-- OVERVIEW TAB -->
    <div *ngIf="activeTab === 'overview'" class="tab-panel">
      <div class="two-col">

        <!-- Track Milestones -->
        <div class="card">
          <div class="card-head"><i class="bi bi-flag"></i> Track Milestones</div>
          <div class="milestone-list">
            <div class="milestone-item" *ngFor="let m of trackMilestones" [class.done]="m.completed">
              <div class="milestone-step" [class.done]="m.completed">{{ m.step }}</div>
              <div class="milestone-body">
                <div class="milestone-title">{{ m.title }}</div>
                <div class="milestone-desc">{{ m.description }}</div>
                <div class="milestone-date"><i class="bi bi-calendar3"></i> {{ m.date | date:'MMM d, y' }}</div>
              </div>
              <div class="milestone-badge" [class.done]="m.completed" [class.pending]="!m.completed">
                {{ m.completed ? '\u2713 Done' : 'Pending' }}
              </div>
            </div>
          </div>
        </div>

        <!-- Competencies + Deadlines -->
        <div>
          <div class="card mb-card">
            <div class="card-head"><i class="bi bi-speedometer2"></i> Core Competencies</div>
            <div class="competency-list">
              <div class="competency-item" *ngFor="let c of competencies">
                <div class="comp-header">
                  <span class="comp-name">{{ c.name }}</span>
                  <span class="comp-badge" [class]="getStatusClass(c.status)">{{ getStatusLabel(c.status) }}</span>
                </div>
                <div class="comp-bar-outer">
                  <div class="comp-bar-inner" [style.width.%]="c.progress" [class]="c.status"></div>
                </div>
                <span class="comp-pct">{{ c.progress }}%</span>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-head"><i class="bi bi-alarm"></i> Upcoming Deadlines</div>
            <div class="deadline-list">
              <div class="deadline-item" *ngFor="let d of upcomingDeadlines">
                <div class="deadline-days" [class.urgent]="d.daysLeft <= 14">{{ d.daysLeft }}d</div>
                <div class="deadline-body">
                  <div class="deadline-title">{{ d.title }}</div>
                  <div class="deadline-desc">{{ d.description }}</div>
                </div>
              </div>
              <div class="empty-state" *ngIf="upcomingDeadlines.length === 0">
                <i class="bi bi-check-circle-fill text-success"></i> No urgent deadlines
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- CPD ACTIVITIES TAB -->
    <div *ngIf="activeTab === 'cpd'" class="tab-panel">
      <div class="card">
        <div class="card-head-row">
          <div class="card-head"><i class="bi bi-journal-bookmark-fill"></i> CPD Activities & Submissions</div>
          <div class="cpd-filters">
            <div class="search-box">
              <i class="bi bi-search"></i>
              <input type="text" placeholder="Search\u2026" [(ngModel)]="cpdSearch">
            </div>
            <select [(ngModel)]="cpdStatusFilter" class="filter-select">
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>

        <!-- PMS Event Participations -->
        <div class="section-subtitle">From PMS Events</div>
        <div class="activity-list">
          <div class="activity-row" *ngFor="let a of filteredActivities">
            <div class="act-icon"><i class="bi bi-calendar-event-fill"></i></div>
            <div class="act-body">
              <div class="act-title">{{ a.title }}</div>
              <div class="act-meta">
                <span><i class="bi bi-geo-alt"></i> {{ a.location || '\u2014' }}</span>
                <span><i class="bi bi-calendar3"></i> {{ a.date_attended | date:'MMM d, y' }}</span>
              </div>
            </div>
            <div class="act-units">+{{ a.cpd_units }} units</div>
            <span class="status-badge status-done">Verified</span>
          </div>
          <div class="empty-state" *ngIf="filteredActivities.length === 0">
            <i class="bi bi-inbox"></i> No event participations recorded.
          </div>
        </div>

        <!-- Self-submitted CPD -->
        <div class="section-subtitle mt-card">Self-submitted CPD</div>
        <div class="activity-list">
          <div class="activity-row" *ngFor="let s of filteredSubmissions">
            <div class="act-icon"><i class="bi bi-file-earmark-text-fill"></i></div>
            <div class="act-body">
              <div class="act-title">{{ s.title }}</div>
              <div class="act-meta">
                <span *ngIf="s.provider"><i class="bi bi-building"></i> {{ s.provider }}</span>
                <span *ngIf="s.activity_date"><i class="bi bi-calendar3"></i> {{ s.activity_date | date:'MMM d, y' }}</span>
                <span *ngIf="s.category"><i class="bi bi-tag"></i> {{ s.category }}</span>
              </div>
            </div>
            <div class="act-units">+{{ s.units }} units</div>
            <span class="status-badge" [class]="getStatusClass(s.status)">{{ getStatusLabel(s.status) }}</span>
          </div>
          <div class="empty-state" *ngIf="filteredSubmissions.length === 0">
            <i class="bi bi-inbox"></i> No CPD submissions yet.
          </div>
        </div>
      </div>
    </div>

    <!-- CERTIFICATIONS TAB -->
    <div *ngIf="activeTab === 'certifications'" class="tab-panel">
      <div class="card">
        <div class="card-head"><i class="bi bi-award-fill"></i> Professional Certifications</div>
        <div class="certs-note">
          <i class="bi bi-info-circle"></i>
          Certifications are automatically issued after attending PMS events and completing CPD activities.
          Visit the <strong>Member Profile \u2192 Certificates</strong> tab to view and download them.
        </div>
        <div class="cpd-summary-block">
          <div class="summary-row">
            <span>Total CPD units earned</span>
            <strong>{{ cpdEarned }} units</strong>
          </div>
          <div class="summary-row">
            <span>PRC requirement (3-year cycle)</span>
            <strong>{{ cpdRequired }} units</strong>
          </div>
          <div class="summary-row">
            <span>Units still needed</span>
            <strong [class.text-danger]="cpdEarned < cpdRequired" [class.text-success]="cpdEarned >= cpdRequired">
              {{ cpdEarned >= cpdRequired ? 'Requirement met \u2713' : (cpdRequired - cpdEarned) + ' units' }}
            </strong>
          </div>
          <div class="cpd-bar-outer mt-2">
            <div class="cpd-bar-inner" [style.width.%]="cpdProgressPercent"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- PERSONAL GROWTH TAB -->
    <div *ngIf="activeTab === 'personal'" class="tab-panel">
      <div class="two-col">

        <!-- Career Path -->
        <div class="card">
          <div class="card-head"><i class="bi bi-diagram-3-fill"></i> Career Path</div>
          <div class="career-path">
            <div class="career-step" *ngFor="let step of careerPath" [class.current]="step.current">
              <div class="cs-dot" [class.current]="step.current"></div>
              <div class="cs-body">
                <div class="cs-title">{{ step.title }}</div>
                <div class="cs-year">{{ step.year }}</div>
              </div>
              <span class="cs-badge" *ngIf="step.current">\u2190 Current</span>
            </div>
          </div>
        </div>

        <!-- Skill Gaps -->
        <div class="card">
          <div class="card-head"><i class="bi bi-bullseye"></i> Skill Development</div>
          <div class="skill-list">
            <div class="skill-item" *ngFor="let s of skillGaps">
              <div class="skill-header">
                <span class="skill-name">{{ s.name }}</span>
                <span class="skill-badge" [class]="getStatusClass(s.status)">{{ getStatusLabel(s.status) }}</span>
              </div>
              <div class="skill-bar-outer">
                <div class="skill-bar-inner" [style.width.%]="s.progress" [class]="s.status"></div>
              </div>
              <div class="skill-note"><i class="bi bi-lightbulb"></i> {{ s.note }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Recommendations -->
      <div class="card mt-card">
        <div class="card-head"><i class="bi bi-stars"></i> Personalized Recommendations</div>
        <div class="recommendations-list">
          <div class="rec-item" *ngFor="let r of personalRecommendations">
            <div class="rec-icon">{{ r.icon }}</div>
            <div class="rec-body">
              <div class="rec-title">{{ r.title }}</div>
              <div class="rec-desc">{{ r.description }}</div>
            </div>
            <button class="btn-action" (click)="showComingSoon()">Take Action \u2192</button>
          </div>
        </div>
      </div>
    </div>
  </ng-container>
</div>
`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/professional-track/professional-track.component.scss */\n:host {\n  --primary: #14362D;\n  --primary-h: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #E2E8E6;\n  --text: #0F2018;\n  --text-2: #4B5C55;\n  --text-3: #7B9085;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,.08);\n  --r: 12px;\n  --r-lg: 16px;\n  --t: 200ms ease;\n}\n.professional-track-container {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  box-sizing: border-box;\n}\n@media (max-width: 1024px) {\n  .professional-track-container {\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 768px) {\n  .professional-track-container {\n    padding: 16px;\n  }\n}\n.loading-state {\n  text-align: center;\n  padding: 64px 20px;\n  color: var(--text-3);\n}\n.loading-state .spinner {\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  border: 3px solid var(--border);\n  border-top-color: var(--accent);\n  animation: spin 0.7s linear infinite;\n  margin: 0 auto 12px;\n}\n.loading-state p {\n  font-size: 14px;\n  margin: 0;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.page-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-end;\n  margin-bottom: 28px;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n.page-header .header-title h1 {\n  font-size: 22px;\n  font-weight: 700;\n  color: var(--text);\n  margin: 0 0 4px;\n}\n.page-header .header-title h1 i {\n  margin-right: 8px;\n  color: var(--accent);\n}\n.page-header .header-sub {\n  font-size: 13px;\n  color: var(--text-3);\n  margin: 0;\n}\n.page-header .track-select {\n  background: var(--card);\n  border: 1px solid var(--border);\n  padding: 8px 14px;\n  border-radius: var(--r);\n  font-size: 13px;\n  color: var(--text);\n  cursor: pointer;\n}\n.page-header .track-select:focus {\n  outline: none;\n  border-color: var(--accent);\n}\n.stats-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 18px;\n  margin-bottom: 24px;\n}\n.stat-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 18px 20px;\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.stat-card:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n}\n.stat-card.warning {\n  border-color: #FCD34D;\n}\n.stat-card .stat-icon {\n  width: 52px;\n  height: 52px;\n  border-radius: var(--r);\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n}\n.stat-card .stat-icon.green {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.stat-card .stat-icon.blue {\n  background: #DBEAFE;\n  color: #2563EB;\n}\n.stat-card .stat-icon.orange {\n  background: #FFEDD5;\n  color: var(--warning);\n}\n.stat-card .stat-icon.red {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.stat-card .stat-body {\n  flex: 1;\n}\n.stat-card .stat-body .stat-value {\n  font-size: 26px;\n  font-weight: 800;\n  color: var(--text);\n  line-height: 1.1;\n}\n.stat-card .stat-body .stat-label {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-3);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  margin: 2px 0;\n}\n.stat-card .stat-body .stat-sub {\n  font-size: 11px;\n  color: var(--text-3);\n}\n.cpd-progress-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 18px 22px;\n  margin-bottom: 24px;\n  box-shadow: var(--shadow-sm);\n}\n.cpd-progress-card .cpd-progress-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-2);\n  margin-bottom: 10px;\n}\n.cpd-progress-card .cpd-progress-header i {\n  margin-right: 6px;\n  color: var(--accent);\n}\n.cpd-progress-card .cpd-badge {\n  font-size: 11px;\n  font-weight: 700;\n  padding: 3px 12px;\n  border-radius: 30px;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.cpd-progress-card .cpd-badge.compliant {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.cpd-progress-card .cpd-badge.non-compliant {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.cpd-progress-card .cpd-bar-outer {\n  height: 10px;\n  background: var(--border);\n  border-radius: 30px;\n  overflow: hidden;\n  margin-bottom: 6px;\n}\n.cpd-progress-card .cpd-bar-inner {\n  height: 100%;\n  background: var(--accent);\n  border-radius: 30px;\n  transition: width 0.6s ease;\n}\n.cpd-progress-card .cpd-bar-labels {\n  display: flex;\n  justify-content: space-between;\n  font-size: 10px;\n  color: var(--text-3);\n}\n.tabs-row {\n  display: flex;\n  gap: 2px;\n  border-bottom: 2px solid var(--border);\n  margin-bottom: 24px;\n  overflow-x: auto;\n}\n.tab-btn {\n  padding: 10px 20px;\n  background: none;\n  border: none;\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-3);\n  cursor: pointer;\n  border-bottom: 2px solid transparent;\n  margin-bottom: -2px;\n  white-space: nowrap;\n  transition: var(--t);\n  border-radius: 8px 8px 0 0;\n}\n.tab-btn:hover {\n  color: var(--primary);\n  background: var(--accent-light);\n}\n.tab-btn.active {\n  color: var(--primary);\n  border-bottom-color: var(--primary);\n  font-weight: 700;\n}\n.tab-panel {\n  animation: fadeIn 0.2s ease;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(4px);\n  }\n  to {\n    opacity: 1;\n  }\n}\n.two-col {\n  display: grid;\n  grid-template-columns: 1.4fr 1fr;\n  gap: 24px;\n}\n@media (max-width: 1024px) {\n  .two-col {\n    grid-template-columns: 1fr;\n  }\n}\n.card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 20px 22px;\n  box-shadow: var(--shadow-sm);\n}\n.card .card-head {\n  font-size: 15px;\n  font-weight: 700;\n  color: var(--text);\n  padding-bottom: 10px;\n  border-bottom: 1px solid var(--border);\n  margin-bottom: 16px;\n}\n.card .card-head i {\n  margin-right: 8px;\n  color: var(--accent);\n}\n.card .card-head-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 12px;\n  padding-bottom: 10px;\n  border-bottom: 1px solid var(--border);\n  margin-bottom: 16px;\n}\n.card .card-head-row .card-head {\n  padding-bottom: 0;\n  border-bottom: none;\n  margin-bottom: 0;\n}\n.mb-card {\n  margin-bottom: 24px;\n}\n.mt-card {\n  margin-top: 24px;\n}\n.mt-2 {\n  margin-top: 8px;\n}\n.text-success {\n  color: var(--success) !important;\n}\n.text-danger {\n  color: var(--danger) !important;\n}\n.milestone-list {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.milestone-item {\n  display: flex;\n  align-items: flex-start;\n  gap: 14px;\n  padding: 12px 14px;\n  border-radius: var(--r);\n  border: 1px solid var(--border);\n  transition: var(--t);\n}\n.milestone-item.done {\n  border-color: rgba(46, 125, 107, 0.3);\n  background: rgba(46, 125, 107, 0.03);\n}\n.milestone-item:hover {\n  box-shadow: var(--shadow-sm);\n}\n.milestone-item .milestone-step {\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  flex-shrink: 0;\n  background: var(--bg);\n  border: 2px solid var(--border);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-2);\n}\n.milestone-item .milestone-step.done {\n  background: var(--accent);\n  border-color: var(--accent);\n  color: #fff;\n}\n.milestone-item .milestone-body {\n  flex: 1;\n}\n.milestone-item .milestone-title {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--text);\n}\n.milestone-item .milestone-desc {\n  font-size: 12px;\n  color: var(--text-2);\n  margin: 2px 0 4px;\n}\n.milestone-item .milestone-date {\n  font-size: 11px;\n  color: var(--text-3);\n}\n.milestone-item .milestone-date i {\n  margin-right: 4px;\n}\n.milestone-item .milestone-badge {\n  font-size: 10px;\n  font-weight: 700;\n  padding: 3px 10px;\n  border-radius: 30px;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n.milestone-item .milestone-badge.done {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.milestone-item .milestone-badge.pending {\n  background: #FFFBEB;\n  color: var(--warning);\n}\n.competency-list {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.competency-item .comp-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 6px;\n}\n.competency-item .comp-name {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text);\n}\n.competency-item .comp-badge {\n  font-size: 10px;\n  font-weight: 700;\n  padding: 2px 10px;\n  border-radius: 30px;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.competency-item .comp-badge.status-done {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.competency-item .comp-badge.status-progress {\n  background: #FFFBEB;\n  color: var(--warning);\n}\n.competency-item .comp-badge.status-pending {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.competency-item .comp-bar-outer {\n  height: 5px;\n  background: var(--border);\n  border-radius: 30px;\n  overflow: hidden;\n  margin-bottom: 4px;\n}\n.competency-item .comp-bar-inner {\n  height: 100%;\n  border-radius: 30px;\n  transition: width 0.4s;\n  background: var(--accent);\n}\n.competency-item .comp-bar-inner.completed {\n  background: var(--success);\n}\n.competency-item .comp-bar-inner.in-progress {\n  background: var(--warning);\n}\n.competency-item .comp-bar-inner.pending {\n  background: var(--border);\n}\n.competency-item .comp-pct {\n  font-size: 11px;\n  color: var(--text-3);\n}\n.deadline-list {\n  display: flex;\n  flex-direction: column;\n  gap: 0;\n}\n.deadline-item {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 12px 0;\n  border-bottom: 1px solid var(--border);\n}\n.deadline-item:last-child {\n  border-bottom: none;\n}\n.deadline-item .deadline-days {\n  min-width: 42px;\n  height: 42px;\n  border-radius: var(--r);\n  background: var(--accent-light);\n  color: var(--accent);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 13px;\n  font-weight: 800;\n  flex-shrink: 0;\n}\n.deadline-item .deadline-days.urgent {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.deadline-item .deadline-body {\n  flex: 1;\n}\n.deadline-item .deadline-title {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text);\n}\n.deadline-item .deadline-desc {\n  font-size: 11px;\n  color: var(--text-3);\n  margin-top: 2px;\n}\n.empty-state {\n  text-align: center;\n  padding: 28px;\n  color: var(--text-3);\n  font-size: 13px;\n}\n.empty-state i {\n  margin-right: 6px;\n}\n.cpd-filters {\n  display: flex;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.cpd-filters .search-box {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  padding: 6px 12px;\n}\n.cpd-filters .search-box i {\n  color: var(--text-3);\n  font-size: 13px;\n}\n.cpd-filters .search-box input {\n  background: none;\n  border: none;\n  font-size: 13px;\n  color: var(--text);\n}\n.cpd-filters .search-box input:focus {\n  outline: none;\n}\n.cpd-filters .search-box input::placeholder {\n  color: var(--text-3);\n}\n.cpd-filters .filter-select {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  padding: 6px 12px;\n  font-size: 13px;\n  color: var(--text);\n}\n.cpd-filters .filter-select:focus {\n  outline: none;\n  border-color: var(--accent);\n}\n.section-subtitle {\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-3);\n  margin: 16px 0 10px;\n  padding-bottom: 6px;\n  border-bottom: 1px solid var(--border);\n}\n.activity-list {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.activity-row {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 12px 14px;\n  background: var(--bg);\n  border-radius: var(--r);\n  transition: var(--t);\n}\n.activity-row:hover {\n  background: var(--accent-light);\n}\n.activity-row .act-icon {\n  width: 40px;\n  height: 40px;\n  border-radius: var(--r);\n  flex-shrink: 0;\n  background: var(--accent-light);\n  color: var(--accent);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 18px;\n}\n.activity-row .act-body {\n  flex: 1;\n}\n.activity-row .act-title {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--text);\n}\n.activity-row .act-meta {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n  margin-top: 3px;\n  font-size: 11px;\n  color: var(--text-3);\n}\n.activity-row .act-meta span {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.activity-row .act-units {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--accent);\n  white-space: nowrap;\n}\n.status-badge {\n  font-size: 10px;\n  font-weight: 700;\n  padding: 3px 10px;\n  border-radius: 30px;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n.status-badge.status-done {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.status-badge.status-progress {\n  background: #FFFBEB;\n  color: var(--warning);\n}\n.status-badge.status-pending {\n  background: #FFFBEB;\n  color: var(--warning);\n}\n.status-badge.status-rejected {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.certs-note {\n  background: var(--accent-light);\n  border: 1px solid rgba(46, 125, 107, 0.2);\n  border-radius: var(--r);\n  padding: 14px 16px;\n  font-size: 13px;\n  color: var(--text-2);\n  margin-bottom: 20px;\n}\n.certs-note i {\n  margin-right: 8px;\n  color: var(--accent);\n}\n.cpd-summary-block {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.summary-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 10px 0;\n  border-bottom: 1px solid var(--border);\n  font-size: 13px;\n  color: var(--text-2);\n}\n.summary-row:last-of-type {\n  border-bottom: none;\n}\n.summary-row strong {\n  font-weight: 700;\n  color: var(--text);\n}\n.career-path {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.career-step {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 10px 14px;\n  border-radius: var(--r);\n  transition: var(--t);\n}\n.career-step.current {\n  background: var(--accent-light);\n  border: 1px solid rgba(46, 125, 107, 0.25);\n}\n.career-step .cs-dot {\n  width: 12px;\n  height: 12px;\n  border-radius: 50%;\n  background: var(--border);\n  flex-shrink: 0;\n}\n.career-step .cs-dot.current {\n  background: var(--accent);\n  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.2);\n}\n.career-step .cs-body {\n  flex: 1;\n}\n.career-step .cs-title {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text);\n}\n.career-step .cs-year {\n  font-size: 11px;\n  color: var(--text-3);\n}\n.career-step .cs-badge {\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--accent);\n  background: rgba(46, 125, 107, 0.1);\n  padding: 2px 10px;\n  border-radius: 30px;\n}\n.skill-list {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.skill-item .skill-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 6px;\n}\n.skill-item .skill-name {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text);\n}\n.skill-item .skill-badge {\n  font-size: 10px;\n  font-weight: 700;\n  padding: 2px 10px;\n  border-radius: 30px;\n  text-transform: uppercase;\n}\n.skill-item .skill-badge.status-done {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.skill-item .skill-badge.status-progress {\n  background: #FFFBEB;\n  color: var(--warning);\n}\n.skill-item .skill-badge.status-pending {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.skill-item .skill-bar-outer {\n  height: 5px;\n  background: var(--border);\n  border-radius: 30px;\n  overflow: hidden;\n  margin-bottom: 5px;\n}\n.skill-item .skill-bar-inner {\n  height: 100%;\n  border-radius: 30px;\n  background: var(--accent);\n}\n.skill-item .skill-bar-inner.completed {\n  background: var(--success);\n}\n.skill-item .skill-bar-inner.in-progress {\n  background: var(--warning);\n}\n.skill-item .skill-note {\n  font-size: 11px;\n  color: var(--text-3);\n}\n.skill-item .skill-note i {\n  margin-right: 4px;\n}\n.recommendations-list {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.rec-item {\n  display: flex;\n  align-items: flex-start;\n  gap: 14px;\n  padding: 14px;\n  background: var(--bg);\n  border-radius: var(--r);\n  transition: var(--t);\n}\n.rec-item:hover {\n  background: var(--accent-light);\n}\n.rec-item .rec-icon {\n  width: 44px;\n  height: 44px;\n  border-radius: var(--r);\n  flex-shrink: 0;\n  background: var(--accent-light);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n}\n.rec-item .rec-body {\n  flex: 1;\n}\n.rec-item .rec-title {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--text);\n}\n.rec-item .rec-desc {\n  font-size: 12px;\n  color: var(--text-2);\n  margin-top: 3px;\n}\n.btn-action {\n  background: none;\n  border: 1px solid var(--accent);\n  color: var(--accent);\n  padding: 6px 14px;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: var(--t);\n  flex-shrink: 0;\n}\n.btn-action:hover {\n  background: var(--accent);\n  color: #fff;\n}\n/*# sourceMappingURL=professional-track.component.css.map */\n'] }]
  }], () => [{ type: CpdService }, { type: ToastService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProfessionalTrackComponent, { className: "ProfessionalTrackComponent", filePath: "app/pages/professional-track/professional-track.component.ts", lineNumber: 35 });
})();
export {
  ProfessionalTrackComponent
};
//# sourceMappingURL=chunk-WUSYHYXG.js.map
