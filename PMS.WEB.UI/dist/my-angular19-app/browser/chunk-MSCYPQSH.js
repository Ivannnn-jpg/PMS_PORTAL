import {
  SurveyService
} from "./chunk-EWMUBQ3V.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  RadioControlValueAccessor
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
  NgClass,
  NgForOf,
  NgIf,
  NgSwitch,
  NgSwitchCase,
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
  ɵɵpureFunction0,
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

// src/app/pages/module-survey/module-survey.component.ts
var _c0 = () => [1, 2, 3, 4, 5];
var _c1 = () => ["Yes", "No"];
var _c2 = () => ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"];
function ModuleSurveyComponent_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275element(1, "i", 12);
    \u0275\u0275text(2, " Loading surveys\u2026 ");
    \u0275\u0275elementEnd();
  }
}
function ModuleSurveyComponent_ng_container_11_span_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.availableSurveys.length);
  }
}
function ModuleSurveyComponent_ng_container_11_div_36_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31)(1, "div", 32);
    \u0275\u0275element(2, "i", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "All caught up!");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "No pending surveys at the moment. Check back after your next CPD event.");
    \u0275\u0275elementEnd()();
  }
}
function ModuleSurveyComponent_ng_container_11_div_36_div_2_div_1_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 47);
    \u0275\u0275element(1, "i", 48);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const survey_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" Due ", \u0275\u0275pipeBind2(3, 1, survey_r4.due_date, "mediumDate"), " ");
  }
}
function ModuleSurveyComponent_ng_container_11_div_36_div_2_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275listener("click", function ModuleSurveyComponent_ng_container_11_div_36_div_2_div_1_Template_div_click_0_listener() {
      const survey_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.openSurvey(survey_r4));
    });
    \u0275\u0275elementStart(1, "div", 37)(2, "span", 38);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, ModuleSurveyComponent_ng_container_11_div_36_div_2_div_1_span_4_Template, 4, 4, "span", 39);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h3", 40);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 41);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 42)(10, "span");
    \u0275\u0275element(11, "i", 43);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span");
    \u0275\u0275element(14, "i", 44);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "button", 45);
    \u0275\u0275text(17, "Start Survey ");
    \u0275\u0275element(18, "i", 46);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const survey_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.getTypeClass(survey_r4.type));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(survey_r4.type);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", survey_r4.due_date);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(survey_r4.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(survey_r4.description);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", survey_r4.duration_minutes, " min");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", survey_r4.questions_count, " questions");
  }
}
function ModuleSurveyComponent_ng_container_11_div_36_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34);
    \u0275\u0275template(1, ModuleSurveyComponent_ng_container_11_div_36_div_2_div_1_Template, 19, 7, "div", 35);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.availableSurveys);
  }
}
function ModuleSurveyComponent_ng_container_11_div_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275template(1, ModuleSurveyComponent_ng_container_11_div_36_div_1_Template, 7, 0, "div", 29)(2, ModuleSurveyComponent_ng_container_11_div_36_div_2_Template, 2, 1, "div", 30);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.availableSurveys.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.availableSurveys.length > 0);
  }
}
function ModuleSurveyComponent_ng_container_11_div_37_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31)(1, "div", 32);
    \u0275\u0275element(2, "i", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "No history yet");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Completed surveys will appear here. Take your first survey above!");
    \u0275\u0275elementEnd()();
  }
}
function ModuleSurveyComponent_ng_container_11_div_37_div_2_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 52)(1, "div", 53);
    \u0275\u0275element(2, "i", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 54)(4, "h4");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 55);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 56);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 57)(12, "span", 58);
    \u0275\u0275element(13, "i", 23);
    \u0275\u0275text(14, " Completed");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const survey_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(survey_r5.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Completed ", \u0275\u0275pipeBind2(8, 4, survey_r5.submitted_at, "mediumDate"), "");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.getTypeClass(survey_r5.type));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(survey_r5.type);
  }
}
function ModuleSurveyComponent_ng_container_11_div_37_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50);
    \u0275\u0275template(1, ModuleSurveyComponent_ng_container_11_div_37_div_2_div_1_Template, 15, 7, "div", 51);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.completedSurveys);
  }
}
function ModuleSurveyComponent_ng_container_11_div_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275template(1, ModuleSurveyComponent_ng_container_11_div_37_div_1_Template, 7, 0, "div", 29)(2, ModuleSurveyComponent_ng_container_11_div_37_div_2_Template, 2, 1, "div", 49);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.completedSurveys.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.completedSurveys.length > 0);
  }
}
function ModuleSurveyComponent_ng_container_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 13)(2, "div", 14)(3, "div", 15);
    \u0275\u0275element(4, "i", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 17)(6, "span", 18);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 19);
    \u0275\u0275text(9, "Pending");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 14)(11, "div", 20);
    \u0275\u0275element(12, "i", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 17)(14, "span", 18);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 19);
    \u0275\u0275text(17, "Completed");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 14)(19, "div", 22);
    \u0275\u0275element(20, "i", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 17)(22, "span", 18);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "span", 19);
    \u0275\u0275text(25, "CPD Certs Earned");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(26, "div", 24)(27, "button", 25);
    \u0275\u0275listener("click", function ModuleSurveyComponent_ng_container_11_Template_button_click_27_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.activeTab = "available");
    });
    \u0275\u0275element(28, "i", 16);
    \u0275\u0275elementStart(29, "span");
    \u0275\u0275text(30, "Available");
    \u0275\u0275elementEnd();
    \u0275\u0275template(31, ModuleSurveyComponent_ng_container_11_span_31_Template, 2, 1, "span", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "button", 25);
    \u0275\u0275listener("click", function ModuleSurveyComponent_ng_container_11_Template_button_click_32_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.activeTab = "history");
    });
    \u0275\u0275element(33, "i", 27);
    \u0275\u0275elementStart(34, "span");
    \u0275\u0275text(35, "Completed");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(36, ModuleSurveyComponent_ng_container_11_div_36_Template, 3, 2, "div", 8)(37, ModuleSurveyComponent_ng_container_11_div_37_Template, 3, 2, "div", 8);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.availableSurveys.length);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.completedSurveys.length);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.completedSurveys.length);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("active", ctx_r1.activeTab === "available");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r1.availableSurveys.length);
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r1.activeTab === "history");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r1.activeTab === "available");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.activeTab === "history");
  }
}
function ModuleSurveyComponent_div_12_div_21_div_7_label_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 90)(1, "input", 91);
    \u0275\u0275twoWayListener("ngModelChange", function ModuleSurveyComponent_div_12_div_21_div_7_label_1_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r7);
      const i_r8 = \u0275\u0275nextContext(2).index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.answers[i_r8], $event) || (ctx_r1.answers[i_r8] = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 92);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 93);
    \u0275\u0275element(5, "i", 94);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const r_r9 = ctx.$implicit;
    const i_r8 = \u0275\u0275nextContext(2).index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("selected", ctx_r1.answers[i_r8] == r_r9);
    \u0275\u0275advance();
    \u0275\u0275property("name", "q" + i_r8)("value", r_r9);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.answers[i_r8]);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r9);
  }
}
function ModuleSurveyComponent_div_12_div_21_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 88);
    \u0275\u0275template(1, ModuleSurveyComponent_div_12_div_21_div_7_label_1_Template, 6, 6, "label", 89);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", \u0275\u0275pureFunction0(1, _c0));
  }
}
function ModuleSurveyComponent_div_12_div_21_div_8_label_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 97)(1, "input", 91);
    \u0275\u0275twoWayListener("ngModelChange", function ModuleSurveyComponent_div_12_div_21_div_8_label_1_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r10);
      const i_r8 = \u0275\u0275nextContext(2).index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.answers[i_r8], $event) || (ctx_r1.answers[i_r8] = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 98);
    \u0275\u0275element(3, "i", 99);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const opt_r11 = ctx.$implicit;
    const i_r8 = \u0275\u0275nextContext(2).index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("selected", ctx_r1.answers[i_r8] === opt_r11);
    \u0275\u0275advance();
    \u0275\u0275property("name", "q" + i_r8)("value", opt_r11);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.answers[i_r8]);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(opt_r11);
  }
}
function ModuleSurveyComponent_div_12_div_21_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 95);
    \u0275\u0275template(1, ModuleSurveyComponent_div_12_div_21_div_8_label_1_Template, 6, 6, "label", 96);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const q_r12 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", q_r12.options);
  }
}
function ModuleSurveyComponent_div_12_div_21_div_9_label_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 97)(1, "input", 91);
    \u0275\u0275twoWayListener("ngModelChange", function ModuleSurveyComponent_div_12_div_21_div_9_label_1_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r13);
      const i_r8 = \u0275\u0275nextContext(2).index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.answers[i_r8], $event) || (ctx_r1.answers[i_r8] = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 98);
    \u0275\u0275element(3, "i", 99);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const opt_r14 = ctx.$implicit;
    const i_r8 = \u0275\u0275nextContext(2).index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("selected", ctx_r1.answers[i_r8] === opt_r14);
    \u0275\u0275advance();
    \u0275\u0275property("name", "q" + i_r8)("value", opt_r14);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.answers[i_r8]);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(opt_r14);
  }
}
function ModuleSurveyComponent_div_12_div_21_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 95);
    \u0275\u0275template(1, ModuleSurveyComponent_div_12_div_21_div_9_label_1_Template, 6, 6, "label", 96);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", \u0275\u0275pureFunction0(1, _c1));
  }
}
function ModuleSurveyComponent_div_12_div_21_div_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 100)(1, "textarea", 101);
    \u0275\u0275twoWayListener("ngModelChange", function ModuleSurveyComponent_div_12_div_21_div_10_Template_textarea_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r15);
      const i_r8 = \u0275\u0275nextContext().index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.answers[i_r8], $event) || (ctx_r1.answers[i_r8] = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const i_r8 = \u0275\u0275nextContext().index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.answers[i_r8]);
  }
}
function ModuleSurveyComponent_div_12_div_21_div_11_label_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 104)(1, "input", 91);
    \u0275\u0275twoWayListener("ngModelChange", function ModuleSurveyComponent_div_12_div_21_div_11_label_1_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r16);
      const i_r8 = \u0275\u0275nextContext(2).index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.answers[i_r8], $event) || (ctx_r1.answers[i_r8] = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 105);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const opt_r17 = ctx.$implicit;
    const i_r8 = \u0275\u0275nextContext(2).index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("selected", ctx_r1.answers[i_r8] === opt_r17);
    \u0275\u0275advance();
    \u0275\u0275property("name", "q" + i_r8)("value", opt_r17);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.answers[i_r8]);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(opt_r17);
  }
}
function ModuleSurveyComponent_div_12_div_21_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 102);
    \u0275\u0275template(1, ModuleSurveyComponent_div_12_div_21_div_11_label_1_Template, 4, 6, "label", 103);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", \u0275\u0275pureFunction0(1, _c2));
  }
}
function ModuleSurveyComponent_div_12_div_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 79)(1, "div", 80);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 81)(4, "div", 82);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 83);
    \u0275\u0275template(7, ModuleSurveyComponent_div_12_div_21_div_7_Template, 2, 2, "div", 84)(8, ModuleSurveyComponent_div_12_div_21_div_8_Template, 2, 1, "div", 85)(9, ModuleSurveyComponent_div_12_div_21_div_9_Template, 2, 2, "div", 85)(10, ModuleSurveyComponent_div_12_div_21_div_10_Template, 2, 1, "div", 86)(11, ModuleSurveyComponent_div_12_div_21_div_11_Template, 2, 2, "div", 87);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const q_r12 = ctx.$implicit;
    const i_r8 = ctx.index;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Q", i_r8 + 1, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(q_r12.question_text);
    \u0275\u0275advance();
    \u0275\u0275property("ngSwitch", q_r12.question_type);
    \u0275\u0275advance();
    \u0275\u0275property("ngSwitchCase", "rating");
    \u0275\u0275advance();
    \u0275\u0275property("ngSwitchCase", "multiple_choice");
    \u0275\u0275advance();
    \u0275\u0275property("ngSwitchCase", "yes_no");
    \u0275\u0275advance();
    \u0275\u0275property("ngSwitchCase", "text");
    \u0275\u0275advance();
    \u0275\u0275property("ngSwitchCase", "likert");
  }
}
function ModuleSurveyComponent_div_12_i_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 12);
  }
}
function ModuleSurveyComponent_div_12_i_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 106);
  }
}
function ModuleSurveyComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 59);
    \u0275\u0275listener("click", function ModuleSurveyComponent_div_12_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeSurvey());
    });
    \u0275\u0275elementStart(1, "div", 60);
    \u0275\u0275listener("click", function ModuleSurveyComponent_div_12_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r6);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 61)(3, "div", 62)(4, "h2");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 63);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 64);
    \u0275\u0275listener("click", function ModuleSurveyComponent_div_12_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeSurvey());
    });
    \u0275\u0275element(9, "i", 65);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 66)(11, "div", 67)(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 68);
    \u0275\u0275element(17, "div", 69);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 70)(19, "p", 71);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275template(21, ModuleSurveyComponent_div_12_div_21_Template, 12, 8, "div", 72);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 73)(23, "button", 74);
    \u0275\u0275listener("click", function ModuleSurveyComponent_div_12_Template_button_click_23_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeSurvey());
    });
    \u0275\u0275element(24, "i", 75);
    \u0275\u0275text(25, " Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "button", 76);
    \u0275\u0275listener("click", function ModuleSurveyComponent_div_12_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitSurvey());
    });
    \u0275\u0275template(27, ModuleSurveyComponent_div_12_i_27_Template, 1, 0, "i", 77)(28, ModuleSurveyComponent_div_12_i_28_Template, 1, 0, "i", 78);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedSurvey.title);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.getTypeClass(ctx_r1.selectedSurvey.type));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.selectedSurvey.type);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2("", ctx_r1.answeredCount, " of ", ctx_r1.selectedSurvey.questions == null ? null : ctx_r1.selectedSurvey.questions.length, " answered");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r1.surveyProgress, "%");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r1.surveyProgress, "%");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.selectedSurvey.description);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.selectedSurvey.questions);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", !ctx_r1.isSurveyComplete || ctx_r1.isSubmitting);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isSubmitting);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isSubmitting);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.isSubmitting ? "Submitting\u2026" : "Submit Feedback", " ");
  }
}
function ModuleSurveyComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 107);
    \u0275\u0275listener("click", function ModuleSurveyComponent_div_13_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitted = false);
    });
    \u0275\u0275elementStart(1, "div", 108);
    \u0275\u0275listener("click", function ModuleSurveyComponent_div_13_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r18);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 109);
    \u0275\u0275element(3, "i", 110);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h2");
    \u0275\u0275text(5, "Thank You!");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7, "Your feedback has been recorded successfully.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 111);
    \u0275\u0275listener("click", function ModuleSurveyComponent_div_13_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitted = false);
    });
    \u0275\u0275element(9, "i", 112);
    \u0275\u0275text(10, " Back to Surveys ");
    \u0275\u0275elementEnd()()();
  }
}
var ModuleSurveyComponent = class _ModuleSurveyComponent {
  surveySvc;
  toast;
  activeTab = "available";
  isLoading = true;
  availableSurveys = [];
  completedSurveys = [];
  selectedSurvey = null;
  answers = [];
  isSubmitting = false;
  submitted = false;
  constructor(surveySvc, toast) {
    this.surveySvc = surveySvc;
    this.toast = toast;
  }
  ngOnInit() {
    this.loadAvailable();
    this.loadCompleted();
  }
  loadAvailable() {
    this.isLoading = true;
    this.surveySvc.getAvailable().subscribe({
      next: (res) => {
        this.availableSurveys = res.data;
        this.isLoading = false;
      },
      error: () => {
        this.toast.show("Failed to load surveys", "danger");
        this.isLoading = false;
      }
    });
  }
  loadCompleted() {
    this.surveySvc.getCompleted().subscribe({
      next: (res) => {
        this.completedSurveys = res.data;
      },
      error: () => {
      }
    });
  }
  openSurvey(survey) {
    this.surveySvc.getSurveyForTaking(survey.id).subscribe({
      next: (res) => {
        this.selectedSurvey = res.data;
        this.answers = new Array(res.data.questions?.length ?? 0).fill("");
        this.submitted = false;
      },
      error: (err) => {
        this.toast.show(err.error?.message || "Could not load survey", "danger");
      }
    });
  }
  closeSurvey() {
    if (confirm("Cancel survey? Your progress will be lost.")) {
      this.selectedSurvey = null;
      this.answers = [];
    }
  }
  get answeredCount() {
    return this.answers.filter((a) => a !== null && a !== void 0 && a.toString().trim() !== "").length;
  }
  get surveyProgress() {
    if (!this.selectedSurvey?.questions?.length)
      return 0;
    return Math.round(this.answeredCount / this.selectedSurvey.questions.length * 100);
  }
  get isSurveyComplete() {
    if (!this.selectedSurvey?.questions?.length)
      return false;
    return this.selectedSurvey.questions.every((_, idx) => {
      const a = this.answers[idx];
      return a !== null && a !== void 0 && a.toString().trim() !== "";
    });
  }
  submitSurvey() {
    if (!this.isSurveyComplete || !this.selectedSurvey)
      return;
    this.isSubmitting = true;
    const answersPayload = this.selectedSurvey.questions.map((q, i) => ({
      question_id: q.id,
      question_text: q.question_text,
      answer: this.answers[i]
    }));
    this.surveySvc.submitResponse(this.selectedSurvey.id, answersPayload).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.submitted = true;
        this.selectedSurvey = null;
        this.answers = [];
        this.loadAvailable();
        this.loadCompleted();
      },
      error: (err) => {
        this.isSubmitting = false;
        this.toast.show(err.error?.message || "Failed to submit survey", "danger");
      }
    });
  }
  getTypeClass(type) {
    const map = {
      "CPD Feedback": "cpd",
      "General Survey": "general",
      "Event Feedback": "event"
    };
    return map[type] ?? "general";
  }
  static \u0275fac = function ModuleSurveyComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ModuleSurveyComponent)(\u0275\u0275directiveInject(SurveyService), \u0275\u0275directiveInject(ToastService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ModuleSurveyComponent, selectors: [["app-module-survey"]], decls: 14, vars: 4, consts: [[1, "survey-page"], [1, "page-header"], [1, "header-left"], [1, "page-icon-wrap"], [1, "bi", "bi-clipboard-data-fill"], [1, "page-title"], [1, "page-subtitle"], ["class", "loading-state", 4, "ngIf"], [4, "ngIf"], ["class", "modal-overlay", 3, "click", 4, "ngIf"], ["class", "modal-overlay success-overlay", 3, "click", 4, "ngIf"], [1, "loading-state"], [1, "bi", "bi-arrow-repeat", "spin"], [1, "survey-stats"], [1, "stat-pill"], [1, "sp-icon", "blue"], [1, "bi", "bi-list-check"], [1, "sp-body"], [1, "sp-value"], [1, "sp-label"], [1, "sp-icon", "green"], [1, "bi", "bi-check-circle-fill"], [1, "sp-icon", "orange"], [1, "bi", "bi-award-fill"], [1, "tab-bar"], [1, "tab-btn", 3, "click"], ["class", "tab-badge", 4, "ngIf"], [1, "bi", "bi-clock-history"], [1, "tab-badge"], ["class", "empty-state", 4, "ngIf"], ["class", "surveys-grid", 4, "ngIf"], [1, "empty-state"], [1, "empty-icon"], [1, "bi", "bi-clipboard-check"], [1, "surveys-grid"], ["class", "survey-card", 3, "click", 4, "ngFor", "ngForOf"], [1, "survey-card", 3, "click"], [1, "card-top"], [1, "survey-type", 3, "ngClass"], ["class", "survey-due", 4, "ngIf"], [1, "survey-title"], [1, "survey-desc"], [1, "survey-meta"], [1, "bi", "bi-stopwatch"], [1, "bi", "bi-question-circle"], [1, "btn-start"], [1, "bi", "bi-arrow-right"], [1, "survey-due"], [1, "bi", "bi-clock-fill"], ["class", "history-list", 4, "ngIf"], [1, "history-list"], ["class", "history-card", 4, "ngFor", "ngForOf"], [1, "history-card"], [1, "history-icon-wrap"], [1, "history-info"], [1, "hist-date"], [1, "survey-type-badge", 3, "ngClass"], [1, "hist-actions"], [1, "cert-badge"], [1, "modal-overlay", 3, "click"], [1, "modal-card", "large", 3, "click"], [1, "modal-header"], [1, "modal-title-row"], [1, "modal-type", 3, "ngClass"], ["aria-label", "Close", 1, "close-btn", 3, "click"], [1, "bi", "bi-x-lg"], [1, "progress-track"], [1, "progress-info"], [1, "progress-outer"], [1, "progress-inner"], [1, "modal-body", "survey-questions"], [1, "survey-instruction"], ["class", "question-item", 4, "ngFor", "ngForOf"], [1, "modal-footer"], [1, "btn-cancel", 3, "click"], [1, "bi", "bi-x"], [1, "btn-submit", 3, "click", "disabled"], ["class", "bi bi-arrow-repeat spin", 4, "ngIf"], ["class", "bi bi-send-fill", 4, "ngIf"], [1, "question-item"], [1, "question-num"], [1, "question-body"], [1, "question-text"], [1, "options", 3, "ngSwitch"], ["class", "rating-group", 4, "ngSwitchCase"], ["class", "choice-group", 4, "ngSwitchCase"], ["class", "text-group", 4, "ngSwitchCase"], ["class", "likert-group", 4, "ngSwitchCase"], [1, "rating-group"], ["class", "rating-option", 3, "selected", 4, "ngFor", "ngForOf"], [1, "rating-option"], ["type", "radio", 3, "ngModelChange", "name", "value", "ngModel"], [1, "rating-num"], [1, "rating-star"], [1, "bi", "bi-star-fill"], [1, "choice-group"], ["class", "choice-option", 3, "selected", 4, "ngFor", "ngForOf"], [1, "choice-option"], [1, "choice-box"], [1, "bi", "bi-check2"], [1, "text-group"], ["rows", "3", "placeholder", "Type your answer here...", 1, "survey-textarea", 3, "ngModelChange", "ngModel"], [1, "likert-group"], ["class", "likert-option", 3, "selected", 4, "ngFor", "ngForOf"], [1, "likert-option"], [1, "likert-label"], [1, "bi", "bi-send-fill"], [1, "modal-overlay", "success-overlay", 3, "click"], [1, "modal-card", "success-card", 3, "click"], [1, "success-icon"], [1, "bi", "bi-patch-check-fill"], [1, "btn-submit", 3, "click"], [1, "bi", "bi-house-fill"]], template: function ModuleSurveyComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div")(6, "h1", 5);
      \u0275\u0275text(7, "Module Survey");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p", 6);
      \u0275\u0275text(9, "Share feedback on CPD events and society activities");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275template(10, ModuleSurveyComponent_div_10_Template, 3, 0, "div", 7)(11, ModuleSurveyComponent_ng_container_11_Template, 38, 10, "ng-container", 8)(12, ModuleSurveyComponent_div_12_Template, 30, 14, "div", 9)(13, ModuleSurveyComponent_div_13_Template, 11, 0, "div", 10);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(10);
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.selectedSurvey);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.submitted);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, NgSwitch, NgSwitchCase, DatePipe, FormsModule, DefaultValueAccessor, RadioControlValueAccessor, NgControlStatus, NgModel], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.survey-page[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n}\n@media (min-width: 1600px) {\n  .survey-page[_ngcontent-%COMP%] {\n    padding: 32px 48px;\n  }\n}\n@media (max-width: 768px) {\n  .survey-page[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 24px;\n}\n.page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.page-header[_ngcontent-%COMP%]   .page-icon-wrap[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  box-shadow: var(--shadow-sm);\n}\n.page-header[_ngcontent-%COMP%]   .page-title[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 800;\n  margin: 0 0 2px;\n  color: var(--text-dark);\n}\n.page-header[_ngcontent-%COMP%]   .page-subtitle[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n}\n.survey-stats[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n}\n.stat-pill[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 14px 20px;\n  flex: 1;\n  min-width: 160px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.stat-pill[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n  transform: translateY(-1px);\n}\n.stat-pill[_ngcontent-%COMP%]   .sp-icon[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  border-radius: 11px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 18px;\n  flex-shrink: 0;\n}\n.stat-pill[_ngcontent-%COMP%]   .sp-icon.blue[_ngcontent-%COMP%] {\n  background: #DBEAFE;\n  color: #2563EB;\n}\n.stat-pill[_ngcontent-%COMP%]   .sp-icon.green[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.stat-pill[_ngcontent-%COMP%]   .sp-icon.orange[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: var(--warning);\n}\n.stat-pill[_ngcontent-%COMP%]   .sp-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.stat-pill[_ngcontent-%COMP%]   .sp-body[_ngcontent-%COMP%]   .sp-value[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 800;\n  color: var(--text-dark);\n  line-height: 1.1;\n}\n.stat-pill[_ngcontent-%COMP%]   .sp-body[_ngcontent-%COMP%]   .sp-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--text-medium);\n}\n.tab-bar[_ngcontent-%COMP%] {\n  display: flex;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 6px;\n  gap: 4px;\n  margin-bottom: 24px;\n  width: fit-content;\n  box-shadow: var(--shadow-sm);\n}\n.tab-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 20px;\n  min-height: 40px;\n  border: none;\n  background: none;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-medium);\n  cursor: pointer;\n  transition: var(--t);\n}\n.tab-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n.tab-btn[_ngcontent-%COMP%]:hover {\n  background: var(--bg);\n  color: var(--text-dark);\n}\n.tab-btn.active[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  font-weight: 800;\n  box-shadow: var(--shadow-sm);\n}\n.tab-btn[_ngcontent-%COMP%]   .tab-badge[_ngcontent-%COMP%] {\n  background: var(--danger);\n  color: white;\n  font-size: 10px;\n  font-weight: 800;\n  padding: 1px 6px;\n  border-radius: 30px;\n  min-width: 18px;\n  text-align: center;\n}\n.tab-btn.active[_ngcontent-%COMP%]   .tab-badge[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.25);\n}\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 56px 24px;\n  background: var(--card);\n  border: 2px dashed var(--border);\n  border-radius: var(--r-xl);\n}\n.empty-state[_ngcontent-%COMP%]   .empty-icon[_ngcontent-%COMP%] {\n  width: 72px;\n  height: 72px;\n  background: var(--accent-light);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 28px;\n  color: var(--accent);\n  margin: 0 auto 20px;\n}\n.empty-state[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 8px;\n}\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n}\n.surveys-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));\n  gap: 20px;\n}\n@media (max-width: 768px) {\n  .surveys-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.survey-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 22px 24px;\n  cursor: pointer;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  display: flex;\n  flex-direction: column;\n}\n.survey-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-3px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.survey-card[_ngcontent-%COMP%]   .card-top[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 14px;\n}\n.survey-card[_ngcontent-%COMP%]   .survey-type[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 800;\n  padding: 4px 10px;\n  border-radius: 20px;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.survey-card[_ngcontent-%COMP%]   .survey-type.cpd[_ngcontent-%COMP%] {\n  background: #EDE9FE;\n  color: #5B21B6;\n}\n.survey-card[_ngcontent-%COMP%]   .survey-type.general[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #166534;\n}\n.survey-card[_ngcontent-%COMP%]   .survey-type.event[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.survey-card[_ngcontent-%COMP%]   .survey-due[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--warning);\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.survey-card[_ngcontent-%COMP%]   .survey-title[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n  margin: 0 0 10px;\n  color: var(--text-dark);\n  line-height: 1.3;\n}\n.survey-card[_ngcontent-%COMP%]   .survey-desc[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0 0 16px;\n  line-height: 1.5;\n  flex: 1;\n}\n.survey-card[_ngcontent-%COMP%]   .survey-meta[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-muted);\n  margin-bottom: 18px;\n}\n.survey-card[_ngcontent-%COMP%]   .survey-meta[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 4px;\n  color: var(--accent);\n}\n.survey-card[_ngcontent-%COMP%]   .btn-start[_ngcontent-%COMP%] {\n  align-self: flex-start;\n  background: var(--primary);\n  color: white;\n  border: none;\n  padding: 10px 20px;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  transition: var(--t);\n  min-height: 40px;\n}\n.survey-card[_ngcontent-%COMP%]   .btn-start[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateX(2px);\n  box-shadow: var(--shadow-sm);\n}\n.history-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.history-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 18px 24px;\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.history-card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.history-card[_ngcontent-%COMP%]   .history-icon-wrap[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  background: #DCFCE7;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: var(--success);\n  flex-shrink: 0;\n}\n.history-card[_ngcontent-%COMP%]   .history-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.history-card[_ngcontent-%COMP%]   .history-info[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 800;\n  margin: 0 0 4px;\n  color: var(--text-dark);\n}\n.history-card[_ngcontent-%COMP%]   .history-info[_ngcontent-%COMP%]   .hist-date[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-muted);\n  margin: 0 0 8px;\n}\n.history-card[_ngcontent-%COMP%]   .history-info[_ngcontent-%COMP%]   .rating-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 3px;\n}\n.history-card[_ngcontent-%COMP%]   .history-info[_ngcontent-%COMP%]   .rating-row[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #D1D5DB;\n}\n.history-card[_ngcontent-%COMP%]   .history-info[_ngcontent-%COMP%]   .rating-row[_ngcontent-%COMP%]   i.filled[_ngcontent-%COMP%] {\n  color: var(--warning);\n}\n.history-card[_ngcontent-%COMP%]   .history-info[_ngcontent-%COMP%]   .rating-row[_ngcontent-%COMP%]   .rating-val[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-medium);\n  margin-left: 6px;\n}\n.history-card[_ngcontent-%COMP%]   .hist-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 10px;\n}\n.history-card[_ngcontent-%COMP%]   .hist-actions[_ngcontent-%COMP%]   .cert-badge[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  color: #7C3AED;\n  background: #EDE9FE;\n  padding: 4px 10px;\n  border-radius: 20px;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.history-card[_ngcontent-%COMP%]   .hist-actions[_ngcontent-%COMP%]   .btn-cert[_ngcontent-%COMP%] {\n  background: white;\n  border: 1px solid var(--border);\n  color: var(--primary);\n  padding: 8px 16px;\n  border-radius: 10px;\n  font-size: 12px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  min-height: 36px;\n}\n.history-card[_ngcontent-%COMP%]   .hist-actions[_ngcontent-%COMP%]   .btn-cert[_ngcontent-%COMP%]:hover {\n  background: var(--primary);\n  color: white;\n  border-color: var(--primary);\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.6);\n  backdrop-filter: blur(4px);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 20px;\n  animation: _ngcontent-%COMP%_fadeIn 200ms ease;\n}\n.modal-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  width: 100%;\n  max-width: 680px;\n  max-height: 88vh;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n  box-shadow: var(--shadow-lg);\n  animation: _ngcontent-%COMP%_slideUp 260ms cubic-bezier(0.2, 0.9, 0.4, 1.1);\n}\n.modal-card.large[_ngcontent-%COMP%] {\n  max-width: 780px;\n}\n.modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  padding: 20px 24px 16px;\n  border-bottom: 1px solid var(--border);\n  gap: 12px;\n}\n.modal-header[_ngcontent-%COMP%]   .modal-title-row[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.modal-header[_ngcontent-%COMP%]   .modal-title-row[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 19px;\n  font-weight: 800;\n  margin: 0;\n  color: var(--text-dark);\n  line-height: 1.3;\n}\n.modal-header[_ngcontent-%COMP%]   .modal-title-row[_ngcontent-%COMP%]   .modal-type[_ngcontent-%COMP%] {\n  align-self: flex-start;\n  font-size: 10px;\n  font-weight: 800;\n  padding: 3px 10px;\n  border-radius: 20px;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.modal-header[_ngcontent-%COMP%]   .modal-title-row[_ngcontent-%COMP%]   .modal-type.cpd[_ngcontent-%COMP%] {\n  background: #EDE9FE;\n  color: #5B21B6;\n}\n.modal-header[_ngcontent-%COMP%]   .modal-title-row[_ngcontent-%COMP%]   .modal-type.general[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #166534;\n}\n.modal-header[_ngcontent-%COMP%]   .modal-title-row[_ngcontent-%COMP%]   .modal-type.event[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.modal-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  width: 36px;\n  height: 36px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  font-size: 14px;\n  color: var(--text-medium);\n  transition: var(--t);\n  flex-shrink: 0;\n}\n.modal-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]:hover {\n  background: var(--border);\n  color: var(--text-dark);\n}\n.progress-track[_ngcontent-%COMP%] {\n  padding: 12px 24px;\n  border-bottom: 1px solid var(--border);\n  background: var(--bg);\n}\n.progress-track[_ngcontent-%COMP%]   .progress-info[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-medium);\n  margin-bottom: 6px;\n}\n.progress-track[_ngcontent-%COMP%]   .progress-outer[_ngcontent-%COMP%] {\n  background: var(--border);\n  border-radius: 30px;\n  height: 6px;\n  overflow: hidden;\n}\n.progress-track[_ngcontent-%COMP%]   .progress-outer[_ngcontent-%COMP%]   .progress-inner[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      var(--primary),\n      var(--accent));\n  height: 100%;\n  border-radius: 30px;\n  transition: width 0.3s ease;\n}\n.modal-body[_ngcontent-%COMP%] {\n  padding: 24px;\n  overflow-y: auto;\n  flex: 1;\n}\n.survey-instruction[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0 0 24px;\n  padding-bottom: 16px;\n  border-bottom: 1px solid var(--border);\n  line-height: 1.5;\n}\n.question-item[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  margin-bottom: 28px;\n}\n.question-item[_ngcontent-%COMP%]:last-child {\n  margin-bottom: 0;\n}\n.question-item[_ngcontent-%COMP%]   .question-num[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 12px;\n  font-weight: 800;\n  flex-shrink: 0;\n  margin-top: 1px;\n}\n.question-item[_ngcontent-%COMP%]   .question-body[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.question-item[_ngcontent-%COMP%]   .question-text[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 14px;\n  line-height: 1.4;\n}\n.rating-group[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.rating-group[_ngcontent-%COMP%]   .rating-option[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n  cursor: pointer;\n  padding: 10px 14px;\n  border: 2px solid var(--border);\n  border-radius: var(--r);\n  min-width: 52px;\n  min-height: 52px;\n  justify-content: center;\n  transition: var(--t);\n}\n.rating-group[_ngcontent-%COMP%]   .rating-option[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  display: none;\n}\n.rating-group[_ngcontent-%COMP%]   .rating-option[_ngcontent-%COMP%]   .rating-num[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--text-medium);\n}\n.rating-group[_ngcontent-%COMP%]   .rating-option[_ngcontent-%COMP%]   .rating-star[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: var(--border);\n}\n.rating-group[_ngcontent-%COMP%]   .rating-option[_ngcontent-%COMP%]:hover, \n.rating-group[_ngcontent-%COMP%]   .rating-option.selected[_ngcontent-%COMP%] {\n  border-color: var(--accent);\n  background: var(--accent-light);\n}\n.rating-group[_ngcontent-%COMP%]   .rating-option[_ngcontent-%COMP%]:hover   .rating-num[_ngcontent-%COMP%], \n.rating-group[_ngcontent-%COMP%]   .rating-option.selected[_ngcontent-%COMP%]   .rating-num[_ngcontent-%COMP%] {\n  color: var(--primary);\n}\n.rating-group[_ngcontent-%COMP%]   .rating-option[_ngcontent-%COMP%]:hover   .rating-star[_ngcontent-%COMP%], \n.rating-group[_ngcontent-%COMP%]   .rating-option.selected[_ngcontent-%COMP%]   .rating-star[_ngcontent-%COMP%] {\n  color: var(--warning);\n}\n.choice-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.choice-group[_ngcontent-%COMP%]   .choice-option[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  cursor: pointer;\n  padding: 11px 16px;\n  border: 2px solid var(--border);\n  border-radius: var(--r);\n  min-height: 44px;\n  transition: var(--t);\n}\n.choice-group[_ngcontent-%COMP%]   .choice-option[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  display: none;\n}\n.choice-group[_ngcontent-%COMP%]   .choice-option[_ngcontent-%COMP%]   .choice-box[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  border: 2px solid var(--border);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 11px;\n  color: transparent;\n  flex-shrink: 0;\n  transition: var(--t);\n}\n.choice-group[_ngcontent-%COMP%]   .choice-option[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:last-child {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n}\n.choice-group[_ngcontent-%COMP%]   .choice-option[_ngcontent-%COMP%]:hover, \n.choice-group[_ngcontent-%COMP%]   .choice-option.selected[_ngcontent-%COMP%] {\n  border-color: var(--accent);\n  background: var(--accent-light);\n}\n.choice-group[_ngcontent-%COMP%]   .choice-option[_ngcontent-%COMP%]:hover   .choice-box[_ngcontent-%COMP%], \n.choice-group[_ngcontent-%COMP%]   .choice-option.selected[_ngcontent-%COMP%]   .choice-box[_ngcontent-%COMP%] {\n  background: var(--accent);\n  border-color: var(--accent);\n  color: white;\n}\n.choice-group[_ngcontent-%COMP%]   .choice-option[_ngcontent-%COMP%]:hover   span[_ngcontent-%COMP%]:last-child, \n.choice-group[_ngcontent-%COMP%]   .choice-option.selected[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:last-child {\n  color: var(--primary);\n  font-weight: 800;\n}\n.likert-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.likert-group[_ngcontent-%COMP%]   .likert-option[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  cursor: pointer;\n  padding: 10px 14px;\n  border: 2px solid var(--border);\n  border-radius: 30px;\n  min-height: 40px;\n  transition: var(--t);\n}\n.likert-group[_ngcontent-%COMP%]   .likert-option[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  display: none;\n}\n.likert-group[_ngcontent-%COMP%]   .likert-option[_ngcontent-%COMP%]   .likert-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-medium);\n  white-space: nowrap;\n}\n.likert-group[_ngcontent-%COMP%]   .likert-option[_ngcontent-%COMP%]:hover, \n.likert-group[_ngcontent-%COMP%]   .likert-option.selected[_ngcontent-%COMP%] {\n  border-color: var(--accent);\n  background: var(--accent-light);\n}\n.likert-group[_ngcontent-%COMP%]   .likert-option[_ngcontent-%COMP%]:hover   .likert-label[_ngcontent-%COMP%], \n.likert-group[_ngcontent-%COMP%]   .likert-option.selected[_ngcontent-%COMP%]   .likert-label[_ngcontent-%COMP%] {\n  color: var(--primary);\n  font-weight: 800;\n}\n.survey-textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 12px;\n  border: 2px solid var(--border);\n  border-radius: var(--r);\n  font-family: inherit;\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-dark);\n  resize: vertical;\n  transition: var(--t);\n  min-height: 80px;\n}\n.survey-textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--accent);\n  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.1);\n}\n.survey-textarea[_ngcontent-%COMP%]::placeholder {\n  color: var(--text-muted);\n}\n.modal-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  background: var(--bg);\n}\n.btn-cancel[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 11px 20px;\n  border: 1px solid var(--border);\n  background: white;\n  color: var(--text-medium);\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  min-height: 44px;\n  transition: var(--t);\n}\n.btn-cancel[_ngcontent-%COMP%]:hover {\n  border-color: var(--danger);\n  color: var(--danger);\n}\n.btn-submit[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 11px 24px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  min-height: 44px;\n  transition: var(--t);\n}\n.btn-submit[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.btn-submit[_ngcontent-%COMP%]:disabled {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n.success-overlay[_ngcontent-%COMP%] {\n  align-items: center;\n}\n.success-card[_ngcontent-%COMP%] {\n  max-width: 420px;\n  padding: 48px 32px;\n  text-align: center;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 16px;\n}\n.success-card[_ngcontent-%COMP%]   .success-icon[_ngcontent-%COMP%] {\n  width: 80px;\n  height: 80px;\n  background: #DCFCE7;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 36px;\n  color: var(--success);\n}\n.success-card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n}\n.success-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-medium);\n  line-height: 1.6;\n  margin: 0;\n}\n.toast[_ngcontent-%COMP%] {\n  position: fixed;\n  bottom: 24px;\n  right: 24px;\n  background: var(--card);\n  border-left: 4px solid var(--primary);\n  padding: 14px 20px;\n  border-radius: var(--r);\n  box-shadow: var(--shadow-lg);\n  z-index: 1200;\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text-dark);\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  animation: _ngcontent-%COMP%_slideInRight 0.3s ease;\n  max-width: 360px;\n}\n.toast[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.toast.success[_ngcontent-%COMP%] {\n  border-left-color: var(--success);\n}\n.toast.success[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.toast.error[_ngcontent-%COMP%] {\n  border-left-color: var(--danger);\n}\n.toast.error[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n@media (max-width: 640px) {\n  .survey-stats[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .tab-bar[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .tab-btn[_ngcontent-%COMP%] {\n    flex: 1;\n    justify-content: center;\n  }\n  .history-card[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n  }\n  .hist-actions[_ngcontent-%COMP%] {\n    flex-direction: row;\n    align-items: center;\n    width: 100%;\n  }\n  .rating-group[_ngcontent-%COMP%] {\n    gap: 6px;\n  }\n  .likert-group[_ngcontent-%COMP%]   .likert-option[_ngcontent-%COMP%] {\n    font-size: 11px;\n    padding: 8px 10px;\n  }\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_slideInRight {\n  from {\n    opacity: 0;\n    transform: translateX(50px);\n  }\n  to {\n    opacity: 1;\n    transform: translateX(0);\n  }\n}\n.loading-state[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  padding: 60px 24px;\n  color: var(--text-muted);\n  font-size: 0.95rem;\n  font-weight: 500;\n}\n.loading-state[_ngcontent-%COMP%]   .bi[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_spin 1s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.survey-type-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  font-size: 11px;\n  padding: 2px 8px;\n  border-radius: 10px;\n  font-weight: 800;\n}\n.survey-type-badge.cpd[_ngcontent-%COMP%] {\n  background: #DBEAFE;\n  color: #1D4ED8;\n}\n.survey-type-badge.general[_ngcontent-%COMP%] {\n  background: #D1FAE5;\n  color: #065F46;\n}\n.survey-type-badge.event[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: #92400E;\n}\n/*# sourceMappingURL=module-survey.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ModuleSurveyComponent, [{
    type: Component,
    args: [{ selector: "app-module-survey", standalone: true, imports: [CommonModule, FormsModule], template: `<div class="survey-page">

  <!-- \u2500\u2500 Page Header \u2500\u2500 -->
  <div class="page-header">
    <div class="header-left">
      <div class="page-icon-wrap"><i class="bi bi-clipboard-data-fill"></i></div>
      <div>
        <h1 class="page-title">Module Survey</h1>
        <p class="page-subtitle">Share feedback on CPD events and society activities</p>
      </div>
    </div>
  </div>

  <!-- Loading -->
  <div class="loading-state" *ngIf="isLoading">
    <i class="bi bi-arrow-repeat spin"></i> Loading surveys\u2026
  </div>

  <ng-container *ngIf="!isLoading">
    <!-- \u2500\u2500 Summary Stats Row \u2500\u2500 -->
    <div class="survey-stats">
      <div class="stat-pill">
        <div class="sp-icon blue"><i class="bi bi-list-check"></i></div>
        <div class="sp-body">
          <span class="sp-value">{{ availableSurveys.length }}</span>
          <span class="sp-label">Pending</span>
        </div>
      </div>
      <div class="stat-pill">
        <div class="sp-icon green"><i class="bi bi-check-circle-fill"></i></div>
        <div class="sp-body">
          <span class="sp-value">{{ completedSurveys.length }}</span>
          <span class="sp-label">Completed</span>
        </div>
      </div>
      <div class="stat-pill">
        <div class="sp-icon orange"><i class="bi bi-award-fill"></i></div>
        <div class="sp-body">
          <span class="sp-value">{{ completedSurveys.length }}</span>
          <span class="sp-label">CPD Certs Earned</span>
        </div>
      </div>
    </div>

    <!-- \u2500\u2500 Tab Navigation \u2500\u2500 -->
    <div class="tab-bar">
      <button class="tab-btn" [class.active]="activeTab === 'available'" (click)="activeTab = 'available'">
        <i class="bi bi-list-check"></i>
        <span>Available</span>
        <span class="tab-badge" *ngIf="availableSurveys.length">{{ availableSurveys.length }}</span>
      </button>
      <button class="tab-btn" [class.active]="activeTab === 'history'" (click)="activeTab = 'history'">
        <i class="bi bi-clock-history"></i>
        <span>Completed</span>
      </button>
    </div>

    <!-- \u2500\u2500 Available Surveys \u2500\u2500 -->
    <div *ngIf="activeTab === 'available'">
      <div class="empty-state" *ngIf="availableSurveys.length === 0">
        <div class="empty-icon"><i class="bi bi-clipboard-check"></i></div>
        <h3>All caught up!</h3>
        <p>No pending surveys at the moment. Check back after your next CPD event.</p>
      </div>

      <div class="surveys-grid" *ngIf="availableSurveys.length > 0">
        <div class="survey-card" *ngFor="let survey of availableSurveys" (click)="openSurvey(survey)">
          <div class="card-top">
            <span class="survey-type" [ngClass]="getTypeClass(survey.type)">{{ survey.type }}</span>
            <span class="survey-due" *ngIf="survey.due_date">
              <i class="bi bi-clock-fill"></i> Due {{ survey.due_date | date:'mediumDate' }}
            </span>
          </div>
          <h3 class="survey-title">{{ survey.title }}</h3>
          <p class="survey-desc">{{ survey.description }}</p>
          <div class="survey-meta">
            <span><i class="bi bi-stopwatch"></i> {{ survey.duration_minutes }} min</span>
            <span><i class="bi bi-question-circle"></i> {{ survey.questions_count }} questions</span>
          </div>
          <button class="btn-start">Start Survey <i class="bi bi-arrow-right"></i></button>
        </div>
      </div>
    </div>

    <!-- \u2500\u2500 Survey History \u2500\u2500 -->
    <div *ngIf="activeTab === 'history'">
      <div class="empty-state" *ngIf="completedSurveys.length === 0">
        <div class="empty-icon"><i class="bi bi-clock-history"></i></div>
        <h3>No history yet</h3>
        <p>Completed surveys will appear here. Take your first survey above!</p>
      </div>

      <div class="history-list" *ngIf="completedSurveys.length > 0">
        <div class="history-card" *ngFor="let survey of completedSurveys">
          <div class="history-icon-wrap"><i class="bi bi-check-circle-fill"></i></div>
          <div class="history-info">
            <h4>{{ survey.title }}</h4>
            <p class="hist-date">Completed {{ survey.submitted_at | date:'mediumDate' }}</p>
            <span class="survey-type-badge" [ngClass]="getTypeClass(survey.type)">{{ survey.type }}</span>
          </div>
          <div class="hist-actions">
            <span class="cert-badge"><i class="bi bi-award-fill"></i> Completed</span>
          </div>
        </div>
      </div>
    </div>
  </ng-container>

  <!-- \u2500\u2500 Survey Modal \u2500\u2500 -->
  <div class="modal-overlay" *ngIf="selectedSurvey" (click)="closeSurvey()">
    <div class="modal-card large" (click)="$event.stopPropagation()">

      <div class="modal-header">
        <div class="modal-title-row">
          <h2>{{ selectedSurvey.title }}</h2>
          <span class="modal-type" [ngClass]="getTypeClass(selectedSurvey.type)">{{ selectedSurvey.type }}</span>
        </div>
        <button class="close-btn" (click)="closeSurvey()" aria-label="Close"><i class="bi bi-x-lg"></i></button>
      </div>

      <!-- Progress indicator -->
      <div class="progress-track">
        <div class="progress-info">
          <span>{{ answeredCount }} of {{ selectedSurvey.questions?.length }} answered</span>
          <span>{{ surveyProgress }}%</span>
        </div>
        <div class="progress-outer">
          <div class="progress-inner" [style.width.%]="surveyProgress"></div>
        </div>
      </div>

      <div class="modal-body survey-questions">
        <p class="survey-instruction">{{ selectedSurvey.description }}</p>

        <div class="question-item" *ngFor="let q of selectedSurvey.questions; let i = index">
          <div class="question-num">Q{{ i + 1 }}</div>
          <div class="question-body">
            <div class="question-text">{{ q.question_text }}</div>

            <div class="options" [ngSwitch]="q.question_type">

              <!-- Rating 1-5 -->
              <div *ngSwitchCase="'rating'" class="rating-group">
                <label *ngFor="let r of [1,2,3,4,5]"
                       class="rating-option"
                       [class.selected]="answers[i] == r">
                  <input type="radio" [name]="'q'+i" [value]="r" [(ngModel)]="answers[i]">
                  <span class="rating-num">{{ r }}</span>
                  <span class="rating-star"><i class="bi bi-star-fill"></i></span>
                </label>
              </div>

              <!-- Multiple choice -->
              <div *ngSwitchCase="'multiple_choice'" class="choice-group">
                <label *ngFor="let opt of q.options"
                       class="choice-option"
                       [class.selected]="answers[i] === opt">
                  <input type="radio" [name]="'q'+i" [value]="opt" [(ngModel)]="answers[i]">
                  <span class="choice-box"><i class="bi bi-check2"></i></span>
                  <span>{{ opt }}</span>
                </label>
              </div>

              <!-- Yes/No -->
              <div *ngSwitchCase="'yes_no'" class="choice-group">
                <label *ngFor="let opt of ['Yes', 'No']"
                       class="choice-option"
                       [class.selected]="answers[i] === opt">
                  <input type="radio" [name]="'q'+i" [value]="opt" [(ngModel)]="answers[i]">
                  <span class="choice-box"><i class="bi bi-check2"></i></span>
                  <span>{{ opt }}</span>
                </label>
              </div>

              <!-- Text area -->
              <div *ngSwitchCase="'text'" class="text-group">
                <textarea rows="3" [(ngModel)]="answers[i]"
                          placeholder="Type your answer here..."
                          class="survey-textarea"></textarea>
              </div>

              <!-- Likert scale -->
              <div *ngSwitchCase="'likert'" class="likert-group">
                <label *ngFor="let opt of ['Strongly Disagree','Disagree','Neutral','Agree','Strongly Agree']"
                       class="likert-option"
                       [class.selected]="answers[i] === opt">
                  <input type="radio" [name]="'q'+i" [value]="opt" [(ngModel)]="answers[i]">
                  <span class="likert-label">{{ opt }}</span>
                </label>
              </div>

            </div>
          </div>
        </div>
      </div>

      <div class="modal-footer">
        <button class="btn-cancel" (click)="closeSurvey()"><i class="bi bi-x"></i> Cancel</button>
        <button class="btn-submit" (click)="submitSurvey()" [disabled]="!isSurveyComplete || isSubmitting">
          <i class="bi bi-arrow-repeat spin" *ngIf="isSubmitting"></i>
          <i class="bi bi-send-fill" *ngIf="!isSubmitting"></i>
          {{ isSubmitting ? 'Submitting\u2026' : 'Submit Feedback' }}
        </button>
      </div>
    </div>
  </div>

  <!-- \u2500\u2500 Thank You Modal \u2500\u2500 -->
  <div class="modal-overlay success-overlay" *ngIf="submitted" (click)="submitted = false">
    <div class="modal-card success-card" (click)="$event.stopPropagation()">
      <div class="success-icon"><i class="bi bi-patch-check-fill"></i></div>
      <h2>Thank You!</h2>
      <p>Your feedback has been recorded successfully.</p>
      <button class="btn-submit" (click)="submitted = false">
        <i class="bi bi-house-fill"></i> Back to Surveys
      </button>
    </div>
  </div>

</div>
`, styles: ['/* src/app/pages/module-survey/module-survey.component.scss */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.survey-page {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n}\n@media (min-width: 1600px) {\n  .survey-page {\n    padding: 32px 48px;\n  }\n}\n@media (max-width: 768px) {\n  .survey-page {\n    padding: 16px;\n  }\n}\n.page-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 24px;\n}\n.page-header .header-left {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.page-header .page-icon-wrap {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  box-shadow: var(--shadow-sm);\n}\n.page-header .page-title {\n  font-size: 24px;\n  font-weight: 800;\n  margin: 0 0 2px;\n  color: var(--text-dark);\n}\n.page-header .page-subtitle {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n}\n.survey-stats {\n  display: flex;\n  gap: 16px;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n}\n.stat-pill {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 14px 20px;\n  flex: 1;\n  min-width: 160px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.stat-pill:hover {\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n  transform: translateY(-1px);\n}\n.stat-pill .sp-icon {\n  width: 42px;\n  height: 42px;\n  border-radius: 11px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 18px;\n  flex-shrink: 0;\n}\n.stat-pill .sp-icon.blue {\n  background: #DBEAFE;\n  color: #2563EB;\n}\n.stat-pill .sp-icon.green {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.stat-pill .sp-icon.orange {\n  background: #FEF3C7;\n  color: var(--warning);\n}\n.stat-pill .sp-body {\n  display: flex;\n  flex-direction: column;\n}\n.stat-pill .sp-body .sp-value {\n  font-size: 24px;\n  font-weight: 800;\n  color: var(--text-dark);\n  line-height: 1.1;\n}\n.stat-pill .sp-body .sp-label {\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--text-medium);\n}\n.tab-bar {\n  display: flex;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 6px;\n  gap: 4px;\n  margin-bottom: 24px;\n  width: fit-content;\n  box-shadow: var(--shadow-sm);\n}\n.tab-btn {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 20px;\n  min-height: 40px;\n  border: none;\n  background: none;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-medium);\n  cursor: pointer;\n  transition: var(--t);\n}\n.tab-btn i {\n  font-size: 14px;\n}\n.tab-btn:hover {\n  background: var(--bg);\n  color: var(--text-dark);\n}\n.tab-btn.active {\n  background: var(--primary);\n  color: white;\n  font-weight: 800;\n  box-shadow: var(--shadow-sm);\n}\n.tab-btn .tab-badge {\n  background: var(--danger);\n  color: white;\n  font-size: 10px;\n  font-weight: 800;\n  padding: 1px 6px;\n  border-radius: 30px;\n  min-width: 18px;\n  text-align: center;\n}\n.tab-btn.active .tab-badge {\n  background: rgba(255, 255, 255, 0.25);\n}\n.empty-state {\n  text-align: center;\n  padding: 56px 24px;\n  background: var(--card);\n  border: 2px dashed var(--border);\n  border-radius: var(--r-xl);\n}\n.empty-state .empty-icon {\n  width: 72px;\n  height: 72px;\n  background: var(--accent-light);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 28px;\n  color: var(--accent);\n  margin: 0 auto 20px;\n}\n.empty-state h3 {\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 8px;\n}\n.empty-state p {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n}\n.surveys-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));\n  gap: 20px;\n}\n@media (max-width: 768px) {\n  .surveys-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.survey-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 22px 24px;\n  cursor: pointer;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  display: flex;\n  flex-direction: column;\n}\n.survey-card:hover {\n  transform: translateY(-3px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.survey-card .card-top {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 14px;\n}\n.survey-card .survey-type {\n  font-size: 10px;\n  font-weight: 800;\n  padding: 4px 10px;\n  border-radius: 20px;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.survey-card .survey-type.cpd {\n  background: #EDE9FE;\n  color: #5B21B6;\n}\n.survey-card .survey-type.general {\n  background: #DCFCE7;\n  color: #166534;\n}\n.survey-card .survey-type.event {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.survey-card .survey-due {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--warning);\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.survey-card .survey-title {\n  font-size: 16px;\n  font-weight: 800;\n  margin: 0 0 10px;\n  color: var(--text-dark);\n  line-height: 1.3;\n}\n.survey-card .survey-desc {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0 0 16px;\n  line-height: 1.5;\n  flex: 1;\n}\n.survey-card .survey-meta {\n  display: flex;\n  gap: 16px;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-muted);\n  margin-bottom: 18px;\n}\n.survey-card .survey-meta i {\n  margin-right: 4px;\n  color: var(--accent);\n}\n.survey-card .btn-start {\n  align-self: flex-start;\n  background: var(--primary);\n  color: white;\n  border: none;\n  padding: 10px 20px;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  transition: var(--t);\n  min-height: 40px;\n}\n.survey-card .btn-start:hover {\n  background: var(--primary-hover);\n  transform: translateX(2px);\n  box-shadow: var(--shadow-sm);\n}\n.history-list {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.history-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 18px 24px;\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.history-card:hover {\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.history-card .history-icon-wrap {\n  width: 48px;\n  height: 48px;\n  background: #DCFCE7;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: var(--success);\n  flex-shrink: 0;\n}\n.history-card .history-info {\n  flex: 1;\n}\n.history-card .history-info h4 {\n  font-size: 15px;\n  font-weight: 800;\n  margin: 0 0 4px;\n  color: var(--text-dark);\n}\n.history-card .history-info .hist-date {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-muted);\n  margin: 0 0 8px;\n}\n.history-card .history-info .rating-row {\n  display: flex;\n  align-items: center;\n  gap: 3px;\n}\n.history-card .history-info .rating-row i {\n  font-size: 13px;\n  color: #D1D5DB;\n}\n.history-card .history-info .rating-row i.filled {\n  color: var(--warning);\n}\n.history-card .history-info .rating-row .rating-val {\n  font-size: 12px;\n  color: var(--text-medium);\n  margin-left: 6px;\n}\n.history-card .hist-actions {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 10px;\n}\n.history-card .hist-actions .cert-badge {\n  font-size: 11px;\n  font-weight: 800;\n  color: #7C3AED;\n  background: #EDE9FE;\n  padding: 4px 10px;\n  border-radius: 20px;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.history-card .hist-actions .btn-cert {\n  background: white;\n  border: 1px solid var(--border);\n  color: var(--primary);\n  padding: 8px 16px;\n  border-radius: 10px;\n  font-size: 12px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  min-height: 36px;\n}\n.history-card .hist-actions .btn-cert:hover {\n  background: var(--primary);\n  color: white;\n  border-color: var(--primary);\n}\n.modal-overlay {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.6);\n  backdrop-filter: blur(4px);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 20px;\n  animation: fadeIn 200ms ease;\n}\n.modal-card {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  width: 100%;\n  max-width: 680px;\n  max-height: 88vh;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n  box-shadow: var(--shadow-lg);\n  animation: slideUp 260ms cubic-bezier(0.2, 0.9, 0.4, 1.1);\n}\n.modal-card.large {\n  max-width: 780px;\n}\n.modal-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  padding: 20px 24px 16px;\n  border-bottom: 1px solid var(--border);\n  gap: 12px;\n}\n.modal-header .modal-title-row {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.modal-header .modal-title-row h2 {\n  font-size: 19px;\n  font-weight: 800;\n  margin: 0;\n  color: var(--text-dark);\n  line-height: 1.3;\n}\n.modal-header .modal-title-row .modal-type {\n  align-self: flex-start;\n  font-size: 10px;\n  font-weight: 800;\n  padding: 3px 10px;\n  border-radius: 20px;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.modal-header .modal-title-row .modal-type.cpd {\n  background: #EDE9FE;\n  color: #5B21B6;\n}\n.modal-header .modal-title-row .modal-type.general {\n  background: #DCFCE7;\n  color: #166534;\n}\n.modal-header .modal-title-row .modal-type.event {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.modal-header .close-btn {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  width: 36px;\n  height: 36px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  font-size: 14px;\n  color: var(--text-medium);\n  transition: var(--t);\n  flex-shrink: 0;\n}\n.modal-header .close-btn:hover {\n  background: var(--border);\n  color: var(--text-dark);\n}\n.progress-track {\n  padding: 12px 24px;\n  border-bottom: 1px solid var(--border);\n  background: var(--bg);\n}\n.progress-track .progress-info {\n  display: flex;\n  justify-content: space-between;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-medium);\n  margin-bottom: 6px;\n}\n.progress-track .progress-outer {\n  background: var(--border);\n  border-radius: 30px;\n  height: 6px;\n  overflow: hidden;\n}\n.progress-track .progress-outer .progress-inner {\n  background:\n    linear-gradient(\n      90deg,\n      var(--primary),\n      var(--accent));\n  height: 100%;\n  border-radius: 30px;\n  transition: width 0.3s ease;\n}\n.modal-body {\n  padding: 24px;\n  overflow-y: auto;\n  flex: 1;\n}\n.survey-instruction {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0 0 24px;\n  padding-bottom: 16px;\n  border-bottom: 1px solid var(--border);\n  line-height: 1.5;\n}\n.question-item {\n  display: flex;\n  gap: 16px;\n  margin-bottom: 28px;\n}\n.question-item:last-child {\n  margin-bottom: 0;\n}\n.question-item .question-num {\n  width: 32px;\n  height: 32px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 12px;\n  font-weight: 800;\n  flex-shrink: 0;\n  margin-top: 1px;\n}\n.question-item .question-body {\n  flex: 1;\n}\n.question-item .question-text {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 14px;\n  line-height: 1.4;\n}\n.rating-group {\n  display: flex;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.rating-group .rating-option {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n  cursor: pointer;\n  padding: 10px 14px;\n  border: 2px solid var(--border);\n  border-radius: var(--r);\n  min-width: 52px;\n  min-height: 52px;\n  justify-content: center;\n  transition: var(--t);\n}\n.rating-group .rating-option input {\n  display: none;\n}\n.rating-group .rating-option .rating-num {\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--text-medium);\n}\n.rating-group .rating-option .rating-star {\n  font-size: 10px;\n  color: var(--border);\n}\n.rating-group .rating-option:hover,\n.rating-group .rating-option.selected {\n  border-color: var(--accent);\n  background: var(--accent-light);\n}\n.rating-group .rating-option:hover .rating-num,\n.rating-group .rating-option.selected .rating-num {\n  color: var(--primary);\n}\n.rating-group .rating-option:hover .rating-star,\n.rating-group .rating-option.selected .rating-star {\n  color: var(--warning);\n}\n.choice-group {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.choice-group .choice-option {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  cursor: pointer;\n  padding: 11px 16px;\n  border: 2px solid var(--border);\n  border-radius: var(--r);\n  min-height: 44px;\n  transition: var(--t);\n}\n.choice-group .choice-option input {\n  display: none;\n}\n.choice-group .choice-option .choice-box {\n  width: 20px;\n  height: 20px;\n  border: 2px solid var(--border);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 11px;\n  color: transparent;\n  flex-shrink: 0;\n  transition: var(--t);\n}\n.choice-group .choice-option span:last-child {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n}\n.choice-group .choice-option:hover,\n.choice-group .choice-option.selected {\n  border-color: var(--accent);\n  background: var(--accent-light);\n}\n.choice-group .choice-option:hover .choice-box,\n.choice-group .choice-option.selected .choice-box {\n  background: var(--accent);\n  border-color: var(--accent);\n  color: white;\n}\n.choice-group .choice-option:hover span:last-child,\n.choice-group .choice-option.selected span:last-child {\n  color: var(--primary);\n  font-weight: 800;\n}\n.likert-group {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.likert-group .likert-option {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  cursor: pointer;\n  padding: 10px 14px;\n  border: 2px solid var(--border);\n  border-radius: 30px;\n  min-height: 40px;\n  transition: var(--t);\n}\n.likert-group .likert-option input {\n  display: none;\n}\n.likert-group .likert-option .likert-label {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-medium);\n  white-space: nowrap;\n}\n.likert-group .likert-option:hover,\n.likert-group .likert-option.selected {\n  border-color: var(--accent);\n  background: var(--accent-light);\n}\n.likert-group .likert-option:hover .likert-label,\n.likert-group .likert-option.selected .likert-label {\n  color: var(--primary);\n  font-weight: 800;\n}\n.survey-textarea {\n  width: 100%;\n  padding: 12px;\n  border: 2px solid var(--border);\n  border-radius: var(--r);\n  font-family: inherit;\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-dark);\n  resize: vertical;\n  transition: var(--t);\n  min-height: 80px;\n}\n.survey-textarea:focus {\n  outline: none;\n  border-color: var(--accent);\n  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.1);\n}\n.survey-textarea::placeholder {\n  color: var(--text-muted);\n}\n.modal-footer {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  background: var(--bg);\n}\n.btn-cancel {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 11px 20px;\n  border: 1px solid var(--border);\n  background: white;\n  color: var(--text-medium);\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  min-height: 44px;\n  transition: var(--t);\n}\n.btn-cancel:hover {\n  border-color: var(--danger);\n  color: var(--danger);\n}\n.btn-submit {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 11px 24px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  min-height: 44px;\n  transition: var(--t);\n}\n.btn-submit:hover:not(:disabled) {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.btn-submit:disabled {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n.success-overlay {\n  align-items: center;\n}\n.success-card {\n  max-width: 420px;\n  padding: 48px 32px;\n  text-align: center;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 16px;\n}\n.success-card .success-icon {\n  width: 80px;\n  height: 80px;\n  background: #DCFCE7;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 36px;\n  color: var(--success);\n}\n.success-card h2 {\n  font-size: 24px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n}\n.success-card p {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-medium);\n  line-height: 1.6;\n  margin: 0;\n}\n.toast {\n  position: fixed;\n  bottom: 24px;\n  right: 24px;\n  background: var(--card);\n  border-left: 4px solid var(--primary);\n  padding: 14px 20px;\n  border-radius: var(--r);\n  box-shadow: var(--shadow-lg);\n  z-index: 1200;\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text-dark);\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  animation: slideInRight 0.3s ease;\n  max-width: 360px;\n}\n.toast i {\n  font-size: 18px;\n}\n.toast.success {\n  border-left-color: var(--success);\n}\n.toast.success i {\n  color: var(--success);\n}\n.toast.error {\n  border-left-color: var(--danger);\n}\n.toast.error i {\n  color: var(--danger);\n}\n@media (max-width: 640px) {\n  .survey-stats {\n    flex-direction: column;\n  }\n  .tab-bar {\n    width: 100%;\n  }\n  .tab-btn {\n    flex: 1;\n    justify-content: center;\n  }\n  .history-card {\n    flex-wrap: wrap;\n  }\n  .hist-actions {\n    flex-direction: row;\n    align-items: center;\n    width: 100%;\n  }\n  .rating-group {\n    gap: 6px;\n  }\n  .likert-group .likert-option {\n    font-size: 11px;\n    padding: 8px 10px;\n  }\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes slideInRight {\n  from {\n    opacity: 0;\n    transform: translateX(50px);\n  }\n  to {\n    opacity: 1;\n    transform: translateX(0);\n  }\n}\n.loading-state {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  padding: 60px 24px;\n  color: var(--text-muted);\n  font-size: 0.95rem;\n  font-weight: 500;\n}\n.loading-state .bi {\n  animation: spin 1s linear infinite;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.survey-type-badge {\n  display: inline-block;\n  font-size: 11px;\n  padding: 2px 8px;\n  border-radius: 10px;\n  font-weight: 800;\n}\n.survey-type-badge.cpd {\n  background: #DBEAFE;\n  color: #1D4ED8;\n}\n.survey-type-badge.general {\n  background: #D1FAE5;\n  color: #065F46;\n}\n.survey-type-badge.event {\n  background: #FEF3C7;\n  color: #92400E;\n}\n/*# sourceMappingURL=module-survey.component.css.map */\n'] }]
  }], () => [{ type: SurveyService }, { type: ToastService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ModuleSurveyComponent, { className: "ModuleSurveyComponent", filePath: "app/pages/module-survey/module-survey.component.ts", lineNumber: 14 });
})();
export {
  ModuleSurveyComponent
};
//# sourceMappingURL=chunk-MSCYPQSH.js.map
