import {
  SurveyService
} from "./chunk-EWMUBQ3V.js";
import {
  Router,
  RouterLink,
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
  NgClass,
  NgForOf,
  NgIf,
  TitleCasePipe,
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
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-NHDL425O.js";
import "./chunk-YP43Q66R.js";

// src/app/pages/admin/survey/survey.ts
var _c0 = (a0) => ["/admin/surveys", a0];
function AdminSurveyComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275element(1, "i", 13);
    \u0275\u0275text(2, " Loading surveys\u2026 ");
    \u0275\u0275elementEnd();
  }
}
function AdminSurveyComponent_ng_container_14_div_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36)(1, "div", 37);
    \u0275\u0275element(2, "i", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "No surveys found");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Try adjusting your filters or create a new survey.");
    \u0275\u0275elementEnd()();
  }
}
function AdminSurveyComponent_ng_container_14_table_49_tr_18_button_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 58);
    \u0275\u0275listener("click", function AdminSurveyComponent_ng_container_14_table_49_tr_18_button_26_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const survey_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.setStatus(survey_r5, "active"));
    });
    \u0275\u0275element(1, "i", 22);
    \u0275\u0275elementEnd();
  }
}
function AdminSurveyComponent_ng_container_14_table_49_tr_18_button_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 59);
    \u0275\u0275listener("click", function AdminSurveyComponent_ng_container_14_table_49_tr_18_button_27_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const survey_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.setStatus(survey_r5, "closed"));
    });
    \u0275\u0275element(1, "i", 60);
    \u0275\u0275elementEnd();
  }
}
function AdminSurveyComponent_ng_container_14_table_49_tr_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 42)(2, "div", 43);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 44);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "td")(8, "span", 45);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "td", 46);
    \u0275\u0275element(11, "i", 47);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "td", 48);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "td", 48)(17, "span", 49);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "td")(20, "span", 50);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "titlecase");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "td", 51)(24, "button", 52);
    \u0275\u0275element(25, "i", 53);
    \u0275\u0275elementEnd();
    \u0275\u0275template(26, AdminSurveyComponent_ng_container_14_table_49_tr_18_button_26_Template, 2, 0, "button", 54)(27, AdminSurveyComponent_ng_container_14_table_49_tr_18_button_27_Template, 2, 0, "button", 55);
    \u0275\u0275elementStart(28, "button", 56);
    \u0275\u0275listener("click", function AdminSurveyComponent_ng_container_14_table_49_tr_18_Template_button_click_28_listener() {
      const survey_r5 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.deleteSurvey(survey_r5));
    });
    \u0275\u0275element(29, "i", 57);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_9_0;
    let tmp_10_0;
    let tmp_11_0;
    const survey_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(survey_r5.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Created ", \u0275\u0275pipeBind2(6, 14, survey_r5.created_at, "mediumDate"), "");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r1.getTypeClass(survey_r5.type));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(survey_r5.type);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", survey_r5.due_date ? \u0275\u0275pipeBind2(13, 17, survey_r5.due_date, "mediumDate") : "\u2014", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((tmp_9_0 = survey_r5.questions_count) !== null && tmp_9_0 !== void 0 ? tmp_9_0 : 0);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("has-resp", ((tmp_10_0 = survey_r5.responses) !== null && tmp_10_0 !== void 0 ? tmp_10_0 : 0) > 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate((tmp_11_0 = survey_r5.responses) !== null && tmp_11_0 !== void 0 ? tmp_11_0 : 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", survey_r5.status);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(22, 20, survey_r5.status));
    \u0275\u0275advance(3);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(22, _c0, survey_r5.id));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", survey_r5.status !== "active");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", survey_r5.status === "active");
  }
}
function AdminSurveyComponent_ng_container_14_table_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 39)(1, "thead")(2, "tr")(3, "th");
    \u0275\u0275text(4, "Survey");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "th");
    \u0275\u0275text(6, "Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "Due Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Questions");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th");
    \u0275\u0275text(12, "Responses");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th", 40);
    \u0275\u0275text(16, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "tbody");
    \u0275\u0275template(18, AdminSurveyComponent_ng_container_14_table_49_tr_18_Template, 30, 24, "tr", 41);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(18);
    \u0275\u0275property("ngForOf", ctx_r1.filtered);
  }
}
function AdminSurveyComponent_ng_container_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 14)(2, "div", 15)(3, "div", 16);
    \u0275\u0275element(4, "i", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 18)(6, "span", 19);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 20);
    \u0275\u0275text(9, "Total Surveys");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 15)(11, "div", 21);
    \u0275\u0275element(12, "i", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 18)(14, "span", 19);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 20);
    \u0275\u0275text(17, "Active");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 15)(19, "div", 23);
    \u0275\u0275element(20, "i", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 18)(22, "span", 19);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "span", 20);
    \u0275\u0275text(25, "Total Responses");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(26, "div", 15)(27, "div", 25);
    \u0275\u0275element(28, "i", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "div", 18)(30, "span", 19);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "span", 20);
    \u0275\u0275text(33, "Closed");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(34, "div", 27)(35, "div", 28)(36, "button", 29);
    \u0275\u0275listener("click", function AdminSurveyComponent_ng_container_14_Template_button_click_36_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.activeTab = "all");
    });
    \u0275\u0275text(37, "All");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "button", 29);
    \u0275\u0275listener("click", function AdminSurveyComponent_ng_container_14_Template_button_click_38_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.activeTab = "active");
    });
    \u0275\u0275text(39, "Active");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "button", 29);
    \u0275\u0275listener("click", function AdminSurveyComponent_ng_container_14_Template_button_click_40_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.activeTab = "draft");
    });
    \u0275\u0275text(41, "Draft");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "button", 29);
    \u0275\u0275listener("click", function AdminSurveyComponent_ng_container_14_Template_button_click_42_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.activeTab = "closed");
    });
    \u0275\u0275text(43, "Closed");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "div", 30);
    \u0275\u0275element(45, "i", 31);
    \u0275\u0275elementStart(46, "input", 32);
    \u0275\u0275twoWayListener("ngModelChange", function AdminSurveyComponent_ng_container_14_Template_input_ngModelChange_46_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.searchQuery, $event) || (ctx_r1.searchQuery = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(47, "div", 33);
    \u0275\u0275template(48, AdminSurveyComponent_ng_container_14_div_48_Template, 7, 0, "div", 34)(49, AdminSurveyComponent_ng_container_14_table_49_Template, 19, 1, "table", 35);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.surveys.length);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.activeCount);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.totalResponses);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.closedCount);
    \u0275\u0275advance(5);
    \u0275\u0275classProp("active", ctx_r1.activeTab === "all");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r1.activeTab === "active");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r1.activeTab === "draft");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r1.activeTab === "closed");
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.searchQuery);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.filtered.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.filtered.length > 0);
  }
}
function AdminSurveyComponent_div_15_div_52_div_4_div_8_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 99);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opt_r8 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(opt_r8);
  }
}
function AdminSurveyComponent_div_15_div_52_div_4_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 97);
    \u0275\u0275template(1, AdminSurveyComponent_div_15_div_52_div_4_div_8_span_1_Template, 2, 1, "span", 98);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const q_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", q_r9.options);
  }
}
function AdminSurveyComponent_div_15_div_52_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 91)(1, "div", 92)(2, "span", 93);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 94);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 95);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, AdminSurveyComponent_div_15_div_52_div_4_div_8_Template, 2, 1, "div", 96);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const q_r9 = ctx.$implicit;
    const qi_r10 = ctx.index;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Q", qi_r10 + 1, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(q_r9.question_text || "(No question text)");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(q_r9.question_type);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", q_r9.options && q_r9.options.length);
  }
}
function AdminSurveyComponent_div_15_div_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 87)(1, "h4", 88);
    \u0275\u0275element(2, "i", 89);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, AdminSurveyComponent_div_15_div_52_div_4_Template, 9, 4, "div", 90);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" Questions (", ctx_r1.selectedSurvey.questions.length, ")");
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.selectedSurvey.questions);
  }
}
function AdminSurveyComponent_div_15_div_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 100);
    \u0275\u0275element(1, "i", 101);
    \u0275\u0275text(2, " No questions defined for this survey. ");
    \u0275\u0275elementEnd();
  }
}
function AdminSurveyComponent_div_15_button_63_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 102);
    \u0275\u0275listener("click", function AdminSurveyComponent_div_15_button_63_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setStatus(ctx_r1.selectedSurvey, "active"));
    });
    \u0275\u0275element(1, "i", 22);
    \u0275\u0275text(2, " Activate ");
    \u0275\u0275elementEnd();
  }
}
function AdminSurveyComponent_div_15_button_64_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 103);
    \u0275\u0275listener("click", function AdminSurveyComponent_div_15_button_64_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setStatus(ctx_r1.selectedSurvey, "closed"));
    });
    \u0275\u0275element(1, "i", 60);
    \u0275\u0275text(2, " Close Survey ");
    \u0275\u0275elementEnd();
  }
}
function AdminSurveyComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 61);
    \u0275\u0275listener("click", function AdminSurveyComponent_div_15_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeViewModal());
    });
    \u0275\u0275elementStart(1, "div", 62);
    \u0275\u0275listener("click", function AdminSurveyComponent_div_15_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r7);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 63)(3, "h2");
    \u0275\u0275element(4, "i", 64);
    \u0275\u0275text(5, " Survey Details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 65);
    \u0275\u0275listener("click", function AdminSurveyComponent_div_15_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeViewModal());
    });
    \u0275\u0275element(7, "i", 66);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 67)(9, "div", 68)(10, "span", 45);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 50);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "titlecase");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "h3", 69);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "p", 70);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 71)(20, "div", 72)(21, "span", 73);
    \u0275\u0275text(22, "Due Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 74);
    \u0275\u0275element(24, "i", 47);
    \u0275\u0275text(25);
    \u0275\u0275pipe(26, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 72)(28, "span", 73);
    \u0275\u0275text(29, "Duration");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "span", 74);
    \u0275\u0275element(31, "i", 75);
    \u0275\u0275text(32);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 72)(34, "span", 73);
    \u0275\u0275text(35, "Questions");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "span", 74);
    \u0275\u0275element(37, "i", 76);
    \u0275\u0275text(38);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "div", 72)(40, "span", 73);
    \u0275\u0275text(41, "Responses");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "span", 74);
    \u0275\u0275element(43, "i", 77);
    \u0275\u0275text(44);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "div", 72)(46, "span", 73);
    \u0275\u0275text(47, "Created");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "span", 74);
    \u0275\u0275element(49, "i", 78);
    \u0275\u0275text(50);
    \u0275\u0275pipe(51, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(52, AdminSurveyComponent_div_15_div_52_Template, 5, 2, "div", 79)(53, AdminSurveyComponent_div_15_div_53_Template, 3, 0, "div", 80);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "div", 81)(55, "button", 82);
    \u0275\u0275listener("click", function AdminSurveyComponent_div_15_Template_button_click_55_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeViewModal());
    });
    \u0275\u0275text(56, "Close");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "button", 83);
    \u0275\u0275listener("click", function AdminSurveyComponent_div_15_Template_button_click_57_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeViewModal());
    });
    \u0275\u0275element(58, "i", 53);
    \u0275\u0275text(59, " View Results ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "button", 84);
    \u0275\u0275listener("click", function AdminSurveyComponent_div_15_Template_button_click_60_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.deleteSurvey(ctx_r1.selectedSurvey));
    });
    \u0275\u0275element(61, "i", 57);
    \u0275\u0275text(62, " Delete ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(63, AdminSurveyComponent_div_15_button_63_Template, 3, 0, "button", 85)(64, AdminSurveyComponent_div_15_button_64_Template, 3, 0, "button", 86);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_9_0;
    let tmp_10_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275property("ngClass", ctx_r1.getTypeClass(ctx_r1.selectedSurvey.type));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.selectedSurvey.type);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.selectedSurvey.status);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 16, ctx_r1.selectedSurvey.status));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.selectedSurvey.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.selectedSurvey.description);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", ctx_r1.selectedSurvey.due_date ? \u0275\u0275pipeBind2(26, 18, ctx_r1.selectedSurvey.due_date, "mediumDate") : "\u2014", " ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", ctx_r1.selectedSurvey.duration_minutes, " min");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", (tmp_9_0 = (tmp_9_0 = ctx_r1.selectedSurvey.questions_count) !== null && tmp_9_0 !== void 0 ? tmp_9_0 : ctx_r1.selectedSurvey.questions == null ? null : ctx_r1.selectedSurvey.questions.length) !== null && tmp_9_0 !== void 0 ? tmp_9_0 : 0, "");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", (tmp_10_0 = ctx_r1.selectedSurvey.responses) !== null && tmp_10_0 !== void 0 ? tmp_10_0 : 0, "");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(51, 21, ctx_r1.selectedSurvey.created_at, "mediumDate"), "");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.selectedSurvey.questions && ctx_r1.selectedSurvey.questions.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.selectedSurvey.questions || ctx_r1.selectedSurvey.questions.length === 0);
    \u0275\u0275advance(4);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(24, _c0, ctx_r1.selectedSurvey.id));
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", ctx_r1.selectedSurvey.status !== "active");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectedSurvey.status === "active");
  }
}
var AdminSurveyComponent = class _AdminSurveyComponent {
  surveySvc;
  toast;
  router;
  activeTab = "all";
  isLoading = true;
  surveys = [];
  searchQuery = "";
  showViewModal = false;
  selectedSurvey = null;
  constructor(surveySvc, toast, router) {
    this.surveySvc = surveySvc;
    this.toast = toast;
    this.router = router;
  }
  ngOnInit() {
    this.loadSurveys();
  }
  loadSurveys() {
    this.isLoading = true;
    this.surveySvc.getAll().subscribe({
      next: (res) => {
        this.surveys = res.data;
        this.isLoading = false;
      },
      error: () => {
        this.toast.show("Failed to load surveys", "danger");
        this.isLoading = false;
      }
    });
  }
  get typeOptions() {
    return ["CPD Feedback", "General Survey", "Event Feedback"];
  }
  getTypeClass(type) {
    const map = {
      "CPD Feedback": "cpd",
      "General Survey": "general",
      "Event Feedback": "event"
    };
    return map[type] ?? "general";
  }
  get filtered() {
    let list = this.surveys;
    if (this.activeTab !== "all")
      list = list.filter((s) => s.status === this.activeTab);
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      list = list.filter((s) => s.title.toLowerCase().includes(q) || (s.description || "").toLowerCase().includes(q));
    }
    return list;
  }
  get totalResponses() {
    return this.surveys.reduce((a, s) => a + (s.responses ?? 0), 0);
  }
  get activeCount() {
    return this.surveys.filter((s) => s.status === "active").length;
  }
  get closedCount() {
    return this.surveys.filter((s) => s.status === "closed").length;
  }
  openCreate() {
    this.router.navigate(["/admin/surveys/new"]);
  }
  viewSurvey(survey) {
    this.surveySvc.getById(survey.id).subscribe({
      next: (res) => {
        this.selectedSurvey = res.data;
        this.showViewModal = true;
      },
      error: () => this.toast.show("Failed to load survey", "danger")
    });
  }
  closeViewModal() {
    this.showViewModal = false;
    this.selectedSurvey = null;
  }
  setStatus(survey, status) {
    this.surveySvc.setStatus(survey.id, status).subscribe({
      next: () => {
        survey.status = status;
        this.toast.show(`Survey marked as "${status}"`, "success");
        this.closeViewModal();
      },
      error: (err) => this.toast.show(err.error?.message || "Failed to update status", "danger")
    });
  }
  deleteSurvey(survey) {
    if (!confirm(`Delete "${survey.title}"? This cannot be undone.`))
      return;
    this.surveySvc.delete(survey.id).subscribe({
      next: () => {
        this.surveys = this.surveys.filter((s) => s.id !== survey.id);
        this.toast.show("Survey deleted", "success");
        this.closeViewModal();
      },
      error: (err) => this.toast.show(err.error?.message || "Failed to delete", "danger")
    });
  }
  static \u0275fac = function AdminSurveyComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminSurveyComponent)(\u0275\u0275directiveInject(SurveyService), \u0275\u0275directiveInject(ToastService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminSurveyComponent, selectors: [["app-admin-survey"]], decls: 16, vars: 3, consts: [[1, "survey-admin-page"], [1, "page-header"], [1, "header-left"], [1, "page-icon-wrap"], [1, "bi", "bi-clipboard-data-fill"], [1, "page-title"], [1, "page-subtitle"], [1, "btn-primary", 3, "click"], [1, "bi", "bi-plus-lg"], ["class", "loading-row", 4, "ngIf"], [4, "ngIf"], ["class", "modal-overlay", 3, "click", 4, "ngIf"], [1, "loading-row"], [1, "bi", "bi-arrow-repeat", "spin"], [1, "stats-row"], [1, "stat-pill"], [1, "sp-icon", "blue"], [1, "bi", "bi-clipboard-data"], [1, "sp-body"], [1, "sp-val"], [1, "sp-lbl"], [1, "sp-icon", "green"], [1, "bi", "bi-broadcast-pin"], [1, "sp-icon", "orange"], [1, "bi", "bi-person-fill-check"], [1, "sp-icon", "purple"], [1, "bi", "bi-lock-fill"], [1, "filter-bar"], [1, "tab-group"], [1, "tab-btn", 3, "click"], [1, "search-box"], [1, "bi", "bi-search"], ["type", "text", "placeholder", "Search surveys\u2026", 3, "ngModelChange", "ngModel"], [1, "table-card"], ["class", "empty-state", 4, "ngIf"], ["class", "data-table", 4, "ngIf"], [1, "empty-state"], [1, "empty-icon"], [1, "bi", "bi-clipboard-x"], [1, "data-table"], [1, "text-right"], [4, "ngFor", "ngForOf"], [1, "td-title"], [1, "title-main"], [1, "title-sub"], [1, "type-badge", 3, "ngClass"], [1, "td-date"], [1, "bi", "bi-calendar3"], [1, "text-center"], [1, "resp-count"], [1, "status-badge", 3, "ngClass"], [1, "td-actions"], ["title", "View Results", 1, "action-btn", "view", 3, "routerLink"], [1, "bi", "bi-bar-chart-fill"], ["class", "action-btn activate", "title", "Set Active", 3, "click", 4, "ngIf"], ["class", "action-btn close-s", "title", "Close Survey", 3, "click", 4, "ngIf"], ["title", "Delete", 1, "action-btn", "delete", 3, "click"], [1, "bi", "bi-trash3"], ["title", "Set Active", 1, "action-btn", "activate", 3, "click"], ["title", "Close Survey", 1, "action-btn", "close-s", 3, "click"], [1, "bi", "bi-lock"], [1, "modal-overlay", 3, "click"], [1, "modal-card", 3, "click"], [1, "modal-header"], [1, "bi", "bi-eye"], [1, "close-btn", 3, "click"], [1, "bi", "bi-x-lg"], [1, "modal-body"], [1, "detail-header"], [1, "detail-title"], [1, "detail-desc"], [1, "detail-grid"], [1, "detail-item"], [1, "di-label"], [1, "di-value"], [1, "bi", "bi-stopwatch"], [1, "bi", "bi-question-circle"], [1, "bi", "bi-people-fill"], [1, "bi", "bi-calendar-plus"], ["class", "analytics-section", 4, "ngIf"], ["class", "no-questions-note", 4, "ngIf"], [1, "modal-footer"], [1, "btn-cancel", 3, "click"], [1, "btn-results", 3, "click", "routerLink"], [1, "btn-danger", 3, "click"], ["class", "btn-activate", 3, "click", 4, "ngIf"], ["class", "btn-close-s", 3, "click", 4, "ngIf"], [1, "analytics-section"], [1, "analytics-title"], [1, "bi", "bi-list-task"], ["class", "analytics-question", 4, "ngFor", "ngForOf"], [1, "analytics-question"], [1, "aq-header"], [1, "aq-num"], [1, "aq-text"], [1, "aq-type-tag"], ["class", "aq-options-preview", 4, "ngIf"], [1, "aq-options-preview"], ["class", "aq-opt-chip", 4, "ngFor", "ngForOf"], [1, "aq-opt-chip"], [1, "no-questions-note"], [1, "bi", "bi-info-circle"], [1, "btn-activate", 3, "click"], [1, "btn-close-s", 3, "click"]], template: function AdminSurveyComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div")(6, "h1", 5);
      \u0275\u0275text(7, "Survey Management");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p", 6);
      \u0275\u0275text(9, "Create, monitor, and manage member surveys");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(10, "button", 7);
      \u0275\u0275listener("click", function AdminSurveyComponent_Template_button_click_10_listener() {
        return ctx.openCreate();
      });
      \u0275\u0275element(11, "i", 8);
      \u0275\u0275text(12, " New Survey ");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(13, AdminSurveyComponent_div_13_Template, 3, 0, "div", 9)(14, AdminSurveyComponent_ng_container_14_Template, 50, 15, "ng-container", 10)(15, AdminSurveyComponent_div_15_Template, 65, 26, "div", 11);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(13);
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showViewModal && ctx.selectedSurvey);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, TitleCasePipe, DatePipe, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, RouterModule, RouterLink], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.survey-admin-page[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n}\n@media (min-width: 1600px) {\n  .survey-admin-page[_ngcontent-%COMP%] {\n    padding: 32px 48px;\n  }\n}\n@media (max-width: 768px) {\n  .survey-admin-page[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 28px;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n.page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.page-header[_ngcontent-%COMP%]   .page-icon-wrap[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  box-shadow: var(--shadow-sm);\n}\n.page-header[_ngcontent-%COMP%]   .page-title[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 800;\n  margin: 0 0 4px;\n  color: var(--text-dark);\n}\n.page-header[_ngcontent-%COMP%]   .page-subtitle[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-medium);\n  margin: 0;\n}\n.stats-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 20px;\n  margin-bottom: 28px;\n}\n@media (max-width: 900px) {\n  .stats-row[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 540px) {\n  .stats-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.stat-pill[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 16px 20px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n  cursor: pointer;\n}\n.stat-pill[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n  transform: translateY(-2px);\n  border-color: var(--accent);\n}\n.stat-pill[_ngcontent-%COMP%]   .sp-icon[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border-radius: 11px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 18px;\n  flex-shrink: 0;\n}\n.stat-pill[_ngcontent-%COMP%]   .sp-icon.blue[_ngcontent-%COMP%] {\n  background: #DBEAFE;\n  color: #2563EB;\n}\n.stat-pill[_ngcontent-%COMP%]   .sp-icon.green[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #16A34A;\n}\n.stat-pill[_ngcontent-%COMP%]   .sp-icon.orange[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: #D97706;\n}\n.stat-pill[_ngcontent-%COMP%]   .sp-icon.purple[_ngcontent-%COMP%] {\n  background: #EDE9FE;\n  color: #7C3AED;\n}\n.stat-pill[_ngcontent-%COMP%]   .sp-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.stat-pill[_ngcontent-%COMP%]   .sp-body[_ngcontent-%COMP%]   .sp-val[_ngcontent-%COMP%] {\n  font-size: 26px;\n  font-weight: 800;\n  color: var(--text-dark);\n  line-height: 1.1;\n}\n.stat-pill[_ngcontent-%COMP%]   .sp-body[_ngcontent-%COMP%]   .sp-lbl[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--text-medium);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.filter-bar[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n}\n.tab-group[_ngcontent-%COMP%] {\n  display: flex;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 5px;\n  gap: 4px;\n  box-shadow: var(--shadow-sm);\n}\n.tab-btn[_ngcontent-%COMP%] {\n  padding: 9px 18px;\n  min-height: 38px;\n  border: none;\n  background: none;\n  border-radius: 9px;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-medium);\n  cursor: pointer;\n  transition: var(--t);\n}\n.tab-btn[_ngcontent-%COMP%]:hover {\n  background: var(--bg);\n  color: var(--text-dark);\n}\n.tab-btn.active[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  font-weight: 800;\n  box-shadow: var(--shadow-sm);\n}\n.search-box[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 40px;\n  padding: 9px 16px;\n  width: 280px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.search-box[_ngcontent-%COMP%]:focus-within {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.1);\n}\n.search-box[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--text-muted);\n  font-size: 13px;\n}\n.search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  border: none;\n  background: none;\n  outline: none;\n  width: 100%;\n  font-size: 14px;\n  color: var(--text-dark);\n  font-weight: 500;\n}\n.search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  color: var(--text-muted);\n  font-weight: 400;\n}\n.table-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-xl);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.table-card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.data-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 14px;\n}\n.data-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border-bottom: 2px solid var(--border);\n}\n.data-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  padding: 13px 16px;\n  text-align: left;\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  color: var(--text-medium);\n}\n.data-table[_ngcontent-%COMP%]   th.text-right[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.data-table[_ngcontent-%COMP%]   th.text-center[_ngcontent-%COMP%] {\n  text-align: center;\n}\n.data-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  border-bottom: 1px solid var(--border);\n  transition: var(--t);\n}\n.data-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.data-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n}\n.data-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 14px 16px;\n  vertical-align: middle;\n  color: var(--text-dark);\n}\n.data-table[_ngcontent-%COMP%]   td.text-center[_ngcontent-%COMP%] {\n  text-align: center;\n}\n.data-table[_ngcontent-%COMP%]   td.text-right[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.data-table[_ngcontent-%COMP%]   .td-title[_ngcontent-%COMP%]   .title-main[_ngcontent-%COMP%] {\n  font-weight: 800;\n  color: var(--primary);\n  font-size: 14px;\n  margin-bottom: 2px;\n}\n.data-table[_ngcontent-%COMP%]   .td-title[_ngcontent-%COMP%]   .title-sub[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-medium);\n}\n.data-table[_ngcontent-%COMP%]   .td-date[_ngcontent-%COMP%] {\n  white-space: nowrap;\n}\n.data-table[_ngcontent-%COMP%]   .td-date[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 5px;\n  color: var(--text-muted);\n}\n.data-table[_ngcontent-%COMP%]   .resp-count[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: var(--text-muted);\n}\n.data-table[_ngcontent-%COMP%]   .resp-count.has-resp[_ngcontent-%COMP%] {\n  color: var(--accent);\n}\n.type-badge[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  padding: 4px 12px;\n  border-radius: 20px;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  white-space: nowrap;\n}\n.type-badge.cpd[_ngcontent-%COMP%] {\n  background: #EDE9FE;\n  color: #5B21B6;\n}\n.type-badge.general[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #166534;\n}\n.type-badge.event[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.status-badge[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 800;\n  padding: 5px 12px;\n  border-radius: 20px;\n  white-space: nowrap;\n}\n.status-badge.active[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.status-badge.closed[_ngcontent-%COMP%] {\n  background: #E5E7EB;\n  color: #1F2937;\n}\n.status-badge.draft[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.td-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 6px;\n}\n.action-btn[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border: 1px solid var(--border);\n  background: var(--card);\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 14px;\n  cursor: pointer;\n  transition: var(--t);\n  color: var(--text-medium);\n}\n.action-btn[_ngcontent-%COMP%]:hover {\n  transform: translateY(-1px);\n}\n.action-btn.view[_ngcontent-%COMP%] {\n  color: var(--accent);\n}\n.action-btn.view[_ngcontent-%COMP%]:hover {\n  background: var(--accent);\n  border-color: var(--accent);\n  color: white;\n}\n.action-btn.activate[_ngcontent-%COMP%] {\n  color: #2563EB;\n}\n.action-btn.activate[_ngcontent-%COMP%]:hover {\n  background: #2563EB;\n  border-color: #2563EB;\n  color: white;\n}\n.action-btn.close-s[_ngcontent-%COMP%] {\n  color: var(--warning);\n}\n.action-btn.close-s[_ngcontent-%COMP%]:hover {\n  background: var(--warning);\n  border-color: var(--warning);\n  color: white;\n}\n.action-btn.delete[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.action-btn.delete[_ngcontent-%COMP%]:hover {\n  background: var(--danger);\n  border-color: var(--danger);\n  color: white;\n}\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 56px 24px;\n}\n.empty-state[_ngcontent-%COMP%]   .empty-icon[_ngcontent-%COMP%] {\n  width: 72px;\n  height: 72px;\n  background: var(--accent-light);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 28px;\n  color: var(--accent);\n  margin: 0 auto 20px;\n}\n.empty-state[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 8px;\n}\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--text-medium);\n  margin: 0;\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.55);\n  backdrop-filter: blur(4px);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 20px;\n  animation: _ngcontent-%COMP%_fadeIn 200ms ease;\n}\n.modal-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  width: 100%;\n  max-width: 620px;\n  max-height: 90vh;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  box-shadow: var(--shadow-lg);\n  animation: _ngcontent-%COMP%_slideUp 250ms cubic-bezier(0.2, 0.9, 0.4, 1.1);\n}\n.modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 20px 24px;\n  border-bottom: 1px solid var(--border);\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n}\n.modal-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 800;\n  margin: 0;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  color: white;\n}\n.modal-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: white;\n}\n.modal-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.15);\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  border-radius: 8px;\n  width: 36px;\n  height: 36px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  font-size: 14px;\n  color: white;\n  transition: var(--t);\n}\n.modal-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]:hover {\n  background: var(--danger);\n  border-color: var(--danger);\n  transform: rotate(90deg);\n}\n.modal-body[_ngcontent-%COMP%] {\n  padding: 24px;\n  overflow-y: auto;\n  flex: 1;\n  color: var(--text-dark);\n}\n.modal-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  background: var(--bg);\n}\n.detail-header[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  margin-bottom: 16px;\n  flex-wrap: wrap;\n}\n.detail-title[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 10px;\n  line-height: 1.3;\n}\n.detail-desc[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--text-medium);\n  line-height: 1.5;\n  margin: 0 0 24px;\n}\n.detail-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 12px;\n  margin-bottom: 24px;\n}\n@media (max-width: 480px) {\n  .detail-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.detail-item[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  padding: 12px 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.detail-item[_ngcontent-%COMP%]   .di-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n}\n.detail-item[_ngcontent-%COMP%]   .di-value[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text-dark);\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.detail-item[_ngcontent-%COMP%]   .di-value[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n}\n.analytics-section[_ngcontent-%COMP%] {\n  margin-top: 20px;\n  border-top: 1px solid var(--border);\n  padding-top: 16px;\n}\n.analytics-title[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--primary);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0 0 16px;\n}\n.analytics-question[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  padding: 14px;\n  margin-bottom: 12px;\n}\n.analytics-question[_ngcontent-%COMP%]   .aq-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  margin-bottom: 12px;\n  flex-wrap: wrap;\n}\n.analytics-question[_ngcontent-%COMP%]   .aq-header[_ngcontent-%COMP%]   .aq-num[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  border-radius: 50%;\n  width: 24px;\n  height: 24px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 11px;\n  font-weight: 800;\n  flex-shrink: 0;\n}\n.analytics-question[_ngcontent-%COMP%]   .aq-header[_ngcontent-%COMP%]   .aq-text[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text-dark);\n  flex: 1;\n}\n.analytics-question[_ngcontent-%COMP%]   .aq-header[_ngcontent-%COMP%]   .aq-type-tag[_ngcontent-%COMP%] {\n  font-size: 10px;\n  background: var(--accent-light);\n  border: 1px solid var(--border);\n  border-radius: 4px;\n  padding: 2px 8px;\n  color: var(--accent);\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n  font-weight: 800;\n}\n.aq-options-preview[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-top: 8px;\n}\n.aq-opt-chip[_ngcontent-%COMP%] {\n  font-size: 11px;\n  background: var(--accent-light);\n  color: var(--accent);\n  border-radius: 12px;\n  padding: 3px 12px;\n  font-weight: 600;\n}\n.no-questions-note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px;\n  background: var(--bg);\n  border-radius: var(--r);\n  font-size: 12px;\n  color: var(--text-muted);\n  margin-top: 12px;\n}\n.no-questions-note[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--info);\n  font-size: 16px;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 11px 22px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: 10px;\n  font-size: 14px;\n  font-weight: 800;\n  cursor: pointer;\n  min-height: 44px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.btn-primary[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.btn-primary[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}\n.btn-cancel[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 10px 20px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  color: var(--text-medium);\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  min-height: 44px;\n  transition: var(--t);\n}\n.btn-cancel[_ngcontent-%COMP%]:hover {\n  border-color: var(--danger);\n  color: var(--danger);\n  background: #FFF5F5;\n}\n.btn-results[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 20px;\n  background: var(--accent);\n  color: white;\n  border: none;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  min-height: 44px;\n  transition: var(--t);\n  text-decoration: none;\n}\n.btn-results[_ngcontent-%COMP%]:hover {\n  background: var(--primary);\n  transform: translateY(-1px);\n}\n.btn-activate[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 20px;\n  background: #2563EB;\n  color: white;\n  border: none;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  min-height: 44px;\n  transition: var(--t);\n}\n.btn-activate[_ngcontent-%COMP%]:hover {\n  background: #1D4ED8;\n  transform: translateY(-1px);\n}\n.btn-close-s[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 20px;\n  background: var(--warning);\n  color: white;\n  border: none;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  min-height: 44px;\n  transition: var(--t);\n}\n.btn-close-s[_ngcontent-%COMP%]:hover {\n  background: #B45309;\n  transform: translateY(-1px);\n}\n.btn-danger[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 20px;\n  background: var(--danger);\n  color: white;\n  border: none;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  min-height: 44px;\n  transition: var(--t);\n}\n.btn-danger[_ngcontent-%COMP%]:hover {\n  background: #b91c1c;\n  transform: translateY(-1px);\n}\n.loading-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 40px;\n  justify-content: center;\n  color: var(--text-muted);\n  font-size: 14px;\n  font-weight: 500;\n}\n.spin[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_spin 1s linear infinite;\n  display: inline-block;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_spin {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=survey.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminSurveyComponent, [{
    type: Component,
    args: [{ selector: "app-admin-survey", standalone: true, imports: [CommonModule, FormsModule, RouterModule], template: `<div class="survey-admin-page">

  <!-- \u2500\u2500 Page Header \u2500\u2500 -->
  <div class="page-header">
    <div class="header-left">
      <div class="page-icon-wrap"><i class="bi bi-clipboard-data-fill"></i></div>
      <div>
        <h1 class="page-title">Survey Management</h1>
        <p class="page-subtitle">Create, monitor, and manage member surveys</p>
      </div>
    </div>
    <button class="btn-primary" (click)="openCreate()">
      <i class="bi bi-plus-lg"></i> New Survey
    </button>
  </div>

  <!-- Loading -->
  <div class="loading-row" *ngIf="isLoading">
    <i class="bi bi-arrow-repeat spin"></i> Loading surveys\u2026
  </div>

  <ng-container *ngIf="!isLoading">
    <!-- \u2500\u2500 Stats Row \u2500\u2500 -->
    <div class="stats-row">
      <div class="stat-pill">
        <div class="sp-icon blue"><i class="bi bi-clipboard-data"></i></div>
        <div class="sp-body">
          <span class="sp-val">{{ surveys.length }}</span>
          <span class="sp-lbl">Total Surveys</span>
        </div>
      </div>
      <div class="stat-pill">
        <div class="sp-icon green"><i class="bi bi-broadcast-pin"></i></div>
        <div class="sp-body">
          <span class="sp-val">{{ activeCount }}</span>
          <span class="sp-lbl">Active</span>
        </div>
      </div>
      <div class="stat-pill">
        <div class="sp-icon orange"><i class="bi bi-person-fill-check"></i></div>
        <div class="sp-body">
          <span class="sp-val">{{ totalResponses }}</span>
          <span class="sp-lbl">Total Responses</span>
        </div>
      </div>
      <div class="stat-pill">
        <div class="sp-icon purple"><i class="bi bi-lock-fill"></i></div>
        <div class="sp-body">
          <span class="sp-val">{{ closedCount }}</span>
          <span class="sp-lbl">Closed</span>
        </div>
      </div>
    </div>

    <!-- \u2500\u2500 Filter + Search Bar \u2500\u2500 -->
    <div class="filter-bar">
      <div class="tab-group">
        <button class="tab-btn" [class.active]="activeTab === 'all'"    (click)="activeTab = 'all'">All</button>
        <button class="tab-btn" [class.active]="activeTab === 'active'" (click)="activeTab = 'active'">Active</button>
        <button class="tab-btn" [class.active]="activeTab === 'draft'"  (click)="activeTab = 'draft'">Draft</button>
        <button class="tab-btn" [class.active]="activeTab === 'closed'" (click)="activeTab = 'closed'">Closed</button>
      </div>
      <div class="search-box">
        <i class="bi bi-search"></i>
        <input type="text" placeholder="Search surveys\u2026" [(ngModel)]="searchQuery">
      </div>
    </div>

    <!-- \u2500\u2500 Survey Table \u2500\u2500 -->
    <div class="table-card">
      <div class="empty-state" *ngIf="filtered.length === 0">
        <div class="empty-icon"><i class="bi bi-clipboard-x"></i></div>
        <h3>No surveys found</h3>
        <p>Try adjusting your filters or create a new survey.</p>
      </div>

      <table class="data-table" *ngIf="filtered.length > 0">
        <thead>
          <tr>
            <th>Survey</th>
            <th>Type</th>
            <th>Due Date</th>
            <th>Questions</th>
            <th>Responses</th>
            <th>Status</th>
            <th class="text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let survey of filtered">
            <td class="td-title">
              <div class="title-main">{{ survey.title }}</div>
              <div class="title-sub">Created {{ survey.created_at | date:'mediumDate' }}</div>
            </td>
            <td>
              <span class="type-badge" [ngClass]="getTypeClass(survey.type)">{{ survey.type }}</span>
            </td>
            <td class="td-date">
              <i class="bi bi-calendar3"></i>
              {{ survey.due_date ? (survey.due_date | date:'mediumDate') : '\u2014' }}
            </td>
            <td class="text-center">{{ survey.questions_count ?? 0 }}</td>
            <td class="text-center">
              <span class="resp-count" [class.has-resp]="(survey.responses ?? 0) > 0">{{ survey.responses ?? 0 }}</span>
            </td>
            <td>
              <span class="status-badge" [ngClass]="survey.status">{{ survey.status | titlecase }}</span>
            </td>
            <td class="td-actions">
              <button class="action-btn view" title="View Results"
                      [routerLink]="['/admin/surveys', survey.id]">
                <i class="bi bi-bar-chart-fill"></i>
              </button>
              <button class="action-btn activate" title="Set Active"
                      *ngIf="survey.status !== 'active'"
                      (click)="setStatus(survey, 'active')">
                <i class="bi bi-broadcast-pin"></i>
              </button>
              <button class="action-btn close-s" title="Close Survey"
                      *ngIf="survey.status === 'active'"
                      (click)="setStatus(survey, 'closed')">
                <i class="bi bi-lock"></i>
              </button>
              <button class="action-btn delete" title="Delete" (click)="deleteSurvey(survey)">
                <i class="bi bi-trash3"></i>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </ng-container>

  <!-- \u2500\u2500 View/Details Modal \u2500\u2500 -->
  <div class="modal-overlay" *ngIf="showViewModal && selectedSurvey" (click)="closeViewModal()">
    <div class="modal-card" (click)="$event.stopPropagation()">

      <div class="modal-header">
        <h2><i class="bi bi-eye"></i> Survey Details</h2>
        <button class="close-btn" (click)="closeViewModal()"><i class="bi bi-x-lg"></i></button>
      </div>

      <div class="modal-body">
        <div class="detail-header">
          <span class="type-badge" [ngClass]="getTypeClass(selectedSurvey.type)">{{ selectedSurvey.type }}</span>
          <span class="status-badge" [ngClass]="selectedSurvey.status">{{ selectedSurvey.status | titlecase }}</span>
        </div>

        <h3 class="detail-title">{{ selectedSurvey.title }}</h3>
        <p class="detail-desc">{{ selectedSurvey.description }}</p>

        <div class="detail-grid">
          <div class="detail-item">
            <span class="di-label">Due Date</span>
            <span class="di-value">
              <i class="bi bi-calendar3"></i>
              {{ selectedSurvey.due_date ? (selectedSurvey.due_date | date:'mediumDate') : '\u2014' }}
            </span>
          </div>
          <div class="detail-item">
            <span class="di-label">Duration</span>
            <span class="di-value"><i class="bi bi-stopwatch"></i> {{ selectedSurvey.duration_minutes }} min</span>
          </div>
          <div class="detail-item">
            <span class="di-label">Questions</span>
            <span class="di-value"><i class="bi bi-question-circle"></i> {{ selectedSurvey.questions_count ?? selectedSurvey.questions?.length ?? 0 }}</span>
          </div>
          <div class="detail-item">
            <span class="di-label">Responses</span>
            <span class="di-value"><i class="bi bi-people-fill"></i> {{ selectedSurvey.responses ?? 0 }}</span>
          </div>
          <div class="detail-item">
            <span class="di-label">Created</span>
            <span class="di-value"><i class="bi bi-calendar-plus"></i> {{ selectedSurvey.created_at | date:'mediumDate' }}</span>
          </div>
        </div>

        <!-- Questions list -->
        <div class="analytics-section" *ngIf="selectedSurvey.questions && selectedSurvey.questions.length > 0">
          <h4 class="analytics-title"><i class="bi bi-list-task"></i> Questions ({{ selectedSurvey.questions.length }})</h4>
          <div class="analytics-question" *ngFor="let q of selectedSurvey.questions; let qi = index">
            <div class="aq-header">
              <span class="aq-num">Q{{ qi + 1 }}</span>
              <span class="aq-text">{{ q.question_text || '(No question text)' }}</span>
              <span class="aq-type-tag">{{ q.question_type }}</span>
            </div>
            <div *ngIf="q.options && q.options.length" class="aq-options-preview">
              <span *ngFor="let opt of q.options" class="aq-opt-chip">{{ opt }}</span>
            </div>
          </div>
        </div>

        <div *ngIf="!selectedSurvey.questions || selectedSurvey.questions.length === 0" class="no-questions-note">
          <i class="bi bi-info-circle"></i> No questions defined for this survey.
        </div>
      </div>

      <div class="modal-footer">
        <button class="btn-cancel" (click)="closeViewModal()">Close</button>
        <button class="btn-results" [routerLink]="['/admin/surveys', selectedSurvey.id]"
                (click)="closeViewModal()">
          <i class="bi bi-bar-chart-fill"></i> View Results
        </button>
        <button class="btn-danger" (click)="deleteSurvey(selectedSurvey)">
          <i class="bi bi-trash3"></i> Delete
        </button>
        <button class="btn-activate" *ngIf="selectedSurvey.status !== 'active'"
                (click)="setStatus(selectedSurvey, 'active')">
          <i class="bi bi-broadcast-pin"></i> Activate
        </button>
        <button class="btn-close-s" *ngIf="selectedSurvey.status === 'active'"
                (click)="setStatus(selectedSurvey, 'closed')">
          <i class="bi bi-lock"></i> Close Survey
        </button>
      </div>
    </div>
  </div>

</div>
`, styles: ['/* src/app/pages/admin/survey/survey.scss */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.survey-admin-page {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n}\n@media (min-width: 1600px) {\n  .survey-admin-page {\n    padding: 32px 48px;\n  }\n}\n@media (max-width: 768px) {\n  .survey-admin-page {\n    padding: 16px;\n  }\n}\n.page-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 28px;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n.page-header .header-left {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.page-header .page-icon-wrap {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  box-shadow: var(--shadow-sm);\n}\n.page-header .page-title {\n  font-size: 24px;\n  font-weight: 800;\n  margin: 0 0 4px;\n  color: var(--text-dark);\n}\n.page-header .page-subtitle {\n  font-size: 13px;\n  color: var(--text-medium);\n  margin: 0;\n}\n.stats-row {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 20px;\n  margin-bottom: 28px;\n}\n@media (max-width: 900px) {\n  .stats-row {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 540px) {\n  .stats-row {\n    grid-template-columns: 1fr;\n  }\n}\n.stat-pill {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 16px 20px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n  cursor: pointer;\n}\n.stat-pill:hover {\n  box-shadow: var(--shadow-md);\n  transform: translateY(-2px);\n  border-color: var(--accent);\n}\n.stat-pill .sp-icon {\n  width: 44px;\n  height: 44px;\n  border-radius: 11px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 18px;\n  flex-shrink: 0;\n}\n.stat-pill .sp-icon.blue {\n  background: #DBEAFE;\n  color: #2563EB;\n}\n.stat-pill .sp-icon.green {\n  background: #DCFCE7;\n  color: #16A34A;\n}\n.stat-pill .sp-icon.orange {\n  background: #FEF3C7;\n  color: #D97706;\n}\n.stat-pill .sp-icon.purple {\n  background: #EDE9FE;\n  color: #7C3AED;\n}\n.stat-pill .sp-body {\n  display: flex;\n  flex-direction: column;\n}\n.stat-pill .sp-body .sp-val {\n  font-size: 26px;\n  font-weight: 800;\n  color: var(--text-dark);\n  line-height: 1.1;\n}\n.stat-pill .sp-body .sp-lbl {\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--text-medium);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.filter-bar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n}\n.tab-group {\n  display: flex;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 5px;\n  gap: 4px;\n  box-shadow: var(--shadow-sm);\n}\n.tab-btn {\n  padding: 9px 18px;\n  min-height: 38px;\n  border: none;\n  background: none;\n  border-radius: 9px;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-medium);\n  cursor: pointer;\n  transition: var(--t);\n}\n.tab-btn:hover {\n  background: var(--bg);\n  color: var(--text-dark);\n}\n.tab-btn.active {\n  background: var(--primary);\n  color: white;\n  font-weight: 800;\n  box-shadow: var(--shadow-sm);\n}\n.search-box {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 40px;\n  padding: 9px 16px;\n  width: 280px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.search-box:focus-within {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.1);\n}\n.search-box i {\n  color: var(--text-muted);\n  font-size: 13px;\n}\n.search-box input {\n  border: none;\n  background: none;\n  outline: none;\n  width: 100%;\n  font-size: 14px;\n  color: var(--text-dark);\n  font-weight: 500;\n}\n.search-box input::placeholder {\n  color: var(--text-muted);\n  font-weight: 400;\n}\n.table-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-xl);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.table-card:hover {\n  box-shadow: var(--shadow-md);\n}\n.data-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 14px;\n}\n.data-table thead tr {\n  background: var(--bg);\n  border-bottom: 2px solid var(--border);\n}\n.data-table th {\n  padding: 13px 16px;\n  text-align: left;\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  color: var(--text-medium);\n}\n.data-table th.text-right {\n  text-align: right;\n}\n.data-table th.text-center {\n  text-align: center;\n}\n.data-table tbody tr {\n  border-bottom: 1px solid var(--border);\n  transition: var(--t);\n}\n.data-table tbody tr:last-child {\n  border-bottom: none;\n}\n.data-table tbody tr:hover {\n  background: var(--accent-light);\n}\n.data-table td {\n  padding: 14px 16px;\n  vertical-align: middle;\n  color: var(--text-dark);\n}\n.data-table td.text-center {\n  text-align: center;\n}\n.data-table td.text-right {\n  text-align: right;\n}\n.data-table .td-title .title-main {\n  font-weight: 800;\n  color: var(--primary);\n  font-size: 14px;\n  margin-bottom: 2px;\n}\n.data-table .td-title .title-sub {\n  font-size: 12px;\n  color: var(--text-medium);\n}\n.data-table .td-date {\n  white-space: nowrap;\n}\n.data-table .td-date i {\n  margin-right: 5px;\n  color: var(--text-muted);\n}\n.data-table .resp-count {\n  font-weight: 700;\n  color: var(--text-muted);\n}\n.data-table .resp-count.has-resp {\n  color: var(--accent);\n}\n.type-badge {\n  font-size: 11px;\n  font-weight: 800;\n  padding: 4px 12px;\n  border-radius: 20px;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  white-space: nowrap;\n}\n.type-badge.cpd {\n  background: #EDE9FE;\n  color: #5B21B6;\n}\n.type-badge.general {\n  background: #DCFCE7;\n  color: #166534;\n}\n.type-badge.event {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.status-badge {\n  font-size: 12px;\n  font-weight: 800;\n  padding: 5px 12px;\n  border-radius: 20px;\n  white-space: nowrap;\n}\n.status-badge.active {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.status-badge.closed {\n  background: #E5E7EB;\n  color: #1F2937;\n}\n.status-badge.draft {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.td-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 6px;\n}\n.action-btn {\n  width: 34px;\n  height: 34px;\n  border: 1px solid var(--border);\n  background: var(--card);\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 14px;\n  cursor: pointer;\n  transition: var(--t);\n  color: var(--text-medium);\n}\n.action-btn:hover {\n  transform: translateY(-1px);\n}\n.action-btn.view {\n  color: var(--accent);\n}\n.action-btn.view:hover {\n  background: var(--accent);\n  border-color: var(--accent);\n  color: white;\n}\n.action-btn.activate {\n  color: #2563EB;\n}\n.action-btn.activate:hover {\n  background: #2563EB;\n  border-color: #2563EB;\n  color: white;\n}\n.action-btn.close-s {\n  color: var(--warning);\n}\n.action-btn.close-s:hover {\n  background: var(--warning);\n  border-color: var(--warning);\n  color: white;\n}\n.action-btn.delete {\n  color: var(--danger);\n}\n.action-btn.delete:hover {\n  background: var(--danger);\n  border-color: var(--danger);\n  color: white;\n}\n.empty-state {\n  text-align: center;\n  padding: 56px 24px;\n}\n.empty-state .empty-icon {\n  width: 72px;\n  height: 72px;\n  background: var(--accent-light);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 28px;\n  color: var(--accent);\n  margin: 0 auto 20px;\n}\n.empty-state h3 {\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 8px;\n}\n.empty-state p {\n  font-size: 14px;\n  color: var(--text-medium);\n  margin: 0;\n}\n.modal-overlay {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.55);\n  backdrop-filter: blur(4px);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 20px;\n  animation: fadeIn 200ms ease;\n}\n.modal-card {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  width: 100%;\n  max-width: 620px;\n  max-height: 90vh;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  box-shadow: var(--shadow-lg);\n  animation: slideUp 250ms cubic-bezier(0.2, 0.9, 0.4, 1.1);\n}\n.modal-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 20px 24px;\n  border-bottom: 1px solid var(--border);\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n}\n.modal-header h2 {\n  font-size: 18px;\n  font-weight: 800;\n  margin: 0;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  color: white;\n}\n.modal-header h2 i {\n  color: white;\n}\n.modal-header .close-btn {\n  background: rgba(255, 255, 255, 0.15);\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  border-radius: 8px;\n  width: 36px;\n  height: 36px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  font-size: 14px;\n  color: white;\n  transition: var(--t);\n}\n.modal-header .close-btn:hover {\n  background: var(--danger);\n  border-color: var(--danger);\n  transform: rotate(90deg);\n}\n.modal-body {\n  padding: 24px;\n  overflow-y: auto;\n  flex: 1;\n  color: var(--text-dark);\n}\n.modal-footer {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  background: var(--bg);\n}\n.detail-header {\n  display: flex;\n  gap: 10px;\n  margin-bottom: 16px;\n  flex-wrap: wrap;\n}\n.detail-title {\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 10px;\n  line-height: 1.3;\n}\n.detail-desc {\n  font-size: 14px;\n  color: var(--text-medium);\n  line-height: 1.5;\n  margin: 0 0 24px;\n}\n.detail-grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 12px;\n  margin-bottom: 24px;\n}\n@media (max-width: 480px) {\n  .detail-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.detail-item {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  padding: 12px 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.detail-item .di-label {\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n}\n.detail-item .di-value {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text-dark);\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.detail-item .di-value i {\n  color: var(--accent);\n}\n.analytics-section {\n  margin-top: 20px;\n  border-top: 1px solid var(--border);\n  padding-top: 16px;\n}\n.analytics-title {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--primary);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0 0 16px;\n}\n.analytics-question {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  padding: 14px;\n  margin-bottom: 12px;\n}\n.analytics-question .aq-header {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  margin-bottom: 12px;\n  flex-wrap: wrap;\n}\n.analytics-question .aq-header .aq-num {\n  background: var(--primary);\n  color: white;\n  border-radius: 50%;\n  width: 24px;\n  height: 24px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 11px;\n  font-weight: 800;\n  flex-shrink: 0;\n}\n.analytics-question .aq-header .aq-text {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text-dark);\n  flex: 1;\n}\n.analytics-question .aq-header .aq-type-tag {\n  font-size: 10px;\n  background: var(--accent-light);\n  border: 1px solid var(--border);\n  border-radius: 4px;\n  padding: 2px 8px;\n  color: var(--accent);\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n  font-weight: 800;\n}\n.aq-options-preview {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-top: 8px;\n}\n.aq-opt-chip {\n  font-size: 11px;\n  background: var(--accent-light);\n  color: var(--accent);\n  border-radius: 12px;\n  padding: 3px 12px;\n  font-weight: 600;\n}\n.no-questions-note {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px;\n  background: var(--bg);\n  border-radius: var(--r);\n  font-size: 12px;\n  color: var(--text-muted);\n  margin-top: 12px;\n}\n.no-questions-note i {\n  color: var(--info);\n  font-size: 16px;\n}\n.btn-primary {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 11px 22px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: 10px;\n  font-size: 14px;\n  font-weight: 800;\n  cursor: pointer;\n  min-height: 44px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.btn-primary:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.btn-primary:active {\n  transform: translateY(0);\n}\n.btn-cancel {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 10px 20px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  color: var(--text-medium);\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  min-height: 44px;\n  transition: var(--t);\n}\n.btn-cancel:hover {\n  border-color: var(--danger);\n  color: var(--danger);\n  background: #FFF5F5;\n}\n.btn-results {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 20px;\n  background: var(--accent);\n  color: white;\n  border: none;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  min-height: 44px;\n  transition: var(--t);\n  text-decoration: none;\n}\n.btn-results:hover {\n  background: var(--primary);\n  transform: translateY(-1px);\n}\n.btn-activate {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 20px;\n  background: #2563EB;\n  color: white;\n  border: none;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  min-height: 44px;\n  transition: var(--t);\n}\n.btn-activate:hover {\n  background: #1D4ED8;\n  transform: translateY(-1px);\n}\n.btn-close-s {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 20px;\n  background: var(--warning);\n  color: white;\n  border: none;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  min-height: 44px;\n  transition: var(--t);\n}\n.btn-close-s:hover {\n  background: #B45309;\n  transform: translateY(-1px);\n}\n.btn-danger {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 20px;\n  background: var(--danger);\n  color: white;\n  border: none;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  min-height: 44px;\n  transition: var(--t);\n}\n.btn-danger:hover {\n  background: #b91c1c;\n  transform: translateY(-1px);\n}\n.loading-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 40px;\n  justify-content: center;\n  color: var(--text-muted);\n  font-size: 14px;\n  font-weight: 500;\n}\n.spin {\n  animation: spin 1s linear infinite;\n  display: inline-block;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes spin {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=survey.css.map */\n'] }]
  }], () => [{ type: SurveyService }, { type: ToastService }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminSurveyComponent, { className: "AdminSurveyComponent", filePath: "app/pages/admin/survey/survey.ts", lineNumber: 31 });
})();
export {
  AdminSurveyComponent
};
//# sourceMappingURL=chunk-TFILFKOS.js.map
