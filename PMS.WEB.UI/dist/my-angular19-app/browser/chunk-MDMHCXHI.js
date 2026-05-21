import {
  SurveyService
} from "./chunk-EWMUBQ3V.js";
import {
  ActivatedRoute,
  Router,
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
  DecimalPipe,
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
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-NHDL425O.js";
import "./chunk-YP43Q66R.js";

// src/app/pages/admin/survey/survey-results/survey-results.component.ts
function SurveyResultsComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275element(1, "div", 7);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Loading results\u2026");
    \u0275\u0275elementEnd()();
  }
}
function SurveyResultsComponent_ng_container_6_p_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 42);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.survey.description);
  }
}
function SurveyResultsComponent_ng_container_6_button_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 43);
    \u0275\u0275listener("click", function SurveyResultsComponent_ng_container_6_button_31_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setStatus("active"));
    });
    \u0275\u0275element(1, "i", 44);
    \u0275\u0275text(2, " Activate ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.isUpdating);
  }
}
function SurveyResultsComponent_ng_container_6_button_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 45);
    \u0275\u0275listener("click", function SurveyResultsComponent_ng_container_6_button_32_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setStatus("closed"));
    });
    \u0275\u0275element(1, "i", 46);
    \u0275\u0275text(2, " Close Survey ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.isUpdating);
  }
}
function SurveyResultsComponent_ng_container_6_div_67_p_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "This survey is still a draft. Activate it so members can respond.");
    \u0275\u0275elementEnd();
  }
}
function SurveyResultsComponent_ng_container_6_div_67_p_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "Waiting for members to submit their responses.");
    \u0275\u0275elementEnd();
  }
}
function SurveyResultsComponent_ng_container_6_div_67_p_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "This survey was closed with no responses recorded.");
    \u0275\u0275elementEnd();
  }
}
function SurveyResultsComponent_ng_container_6_div_67_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 47);
    \u0275\u0275element(1, "i", 48);
    \u0275\u0275elementStart(2, "h3");
    \u0275\u0275text(3, "No responses yet");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, SurveyResultsComponent_ng_container_6_div_67_p_4_Template, 2, 0, "p", 5)(5, SurveyResultsComponent_ng_container_6_div_67_p_5_Template, 2, 0, "p", 5)(6, SurveyResultsComponent_ng_container_6_div_67_p_6_Template, 2, 0, "p", 5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r1.survey.status === "draft");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.survey.status === "active");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.survey.status === "closed");
  }
}
function SurveyResultsComponent_ng_container_6_div_68_div_4_div_13_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 64)(1, "div", 65);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 66);
    \u0275\u0275element(4, "div", 67);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 68)(6, "span", 69);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 70);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const opt_r5 = ctx.$implicit;
    const oi_r6 = ctx.index;
    const q_r7 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(opt_r5.label);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", opt_r5.pct, "%")("background", q_r7.question_type === "likert" ? ctx_r1.likertColor(oi_r6, ctx_r1.getOptions(q_r7).length) : null);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(8, 7, opt_r5.pct, "1.1-1"), "%");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(opt_r5.count);
  }
}
function SurveyResultsComponent_ng_container_6_div_68_div_4_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 62);
    \u0275\u0275template(1, SurveyResultsComponent_ng_container_6_div_68_div_4_div_13_div_1_Template, 11, 10, "div", 63);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const q_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.getOptions(q_r7));
  }
}
function SurveyResultsComponent_ng_container_6_div_68_div_4_div_14_i_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 79);
  }
  if (rf & 2) {
    const s_r8 = ctx.$implicit;
    const q_r7 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("bi-star-fill", s_r8 <= ctx_r1.getRating(q_r7).average)("bi-star-half", s_r8 > ctx_r1.getRating(q_r7).average && s_r8 - 0.5 <= ctx_r1.getRating(q_r7).average)("bi-star", s_r8 - 0.5 > ctx_r1.getRating(q_r7).average);
  }
}
function SurveyResultsComponent_ng_container_6_div_68_div_4_div_14_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 80)(1, "span", 81);
    \u0275\u0275text(2);
    \u0275\u0275element(3, "i", 82);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 83);
    \u0275\u0275element(5, "div", 84);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 85);
    \u0275\u0275text(7);
    \u0275\u0275elementStart(8, "span", 86);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "number");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const d_r9 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r9.value);
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("width", d_r9.pct, "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", d_r9.count, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", \u0275\u0275pipeBind2(10, 5, d_r9.pct, "1.0-0"), "%)");
  }
}
function SurveyResultsComponent_ng_container_6_div_68_div_4_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 62)(1, "div", 71)(2, "div", 72)(3, "span", 73);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 74);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 75);
    \u0275\u0275template(9, SurveyResultsComponent_ng_container_6_div_68_div_4_div_14_i_9_Template, 1, 6, "i", 76);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 77);
    \u0275\u0275template(11, SurveyResultsComponent_ng_container_6_div_68_div_4_div_14_div_11_Template, 11, 8, "div", 78);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const q_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 4, ctx_r1.getRating(q_r7).average, "1.1-1"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("/ ", ctx_r1.getRating(q_r7).distribution.length, "");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.starArray(ctx_r1.getRating(q_r7).distribution.length));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.getRating(q_r7).distribution);
  }
}
function SurveyResultsComponent_ng_container_6_div_68_div_4_div_15_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 92)(1, "span", 93);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 94);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ans_r10 = ctx.$implicit;
    const ti_r11 = ctx.index;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ti_r11 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ans_r10);
  }
}
function SurveyResultsComponent_ng_container_6_div_68_div_4_div_15_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 95);
    \u0275\u0275element(1, "i", 96);
    \u0275\u0275text(2, " No text responses yet ");
    \u0275\u0275elementEnd();
  }
}
function SurveyResultsComponent_ng_container_6_div_68_div_4_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 62)(1, "div", 87);
    \u0275\u0275element(2, "i", 88);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 89);
    \u0275\u0275template(5, SurveyResultsComponent_ng_container_6_div_68_div_4_div_15_div_5_Template, 5, 2, "div", 90)(6, SurveyResultsComponent_ng_container_6_div_68_div_4_div_15_div_6_Template, 3, 0, "div", 91);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const q_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", ctx_r1.getTextAnswers(q_r7).length, " written response", ctx_r1.getTextAnswers(q_r7).length !== 1 ? "s" : "", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.getTextAnswers(q_r7));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.getTextAnswers(q_r7).length === 0);
  }
}
function SurveyResultsComponent_ng_container_6_div_68_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53)(1, "div", 54)(2, "div", 55);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 56)(5, "span", 57);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 58)(8, "span", 59);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 60);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(13, SurveyResultsComponent_ng_container_6_div_68_div_4_div_13_Template, 2, 1, "div", 61)(14, SurveyResultsComponent_ng_container_6_div_68_div_4_div_14_Template, 12, 7, "div", 61)(15, SurveyResultsComponent_ng_container_6_div_68_div_4_div_15_Template, 7, 4, "div", 61);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const q_r7 = ctx.$implicit;
    const qi_r12 = ctx.index;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Q", qi_r12 + 1, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(q_r7.question_text);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 8, q_r7.question_type));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", q_r7.responses_count, " response", q_r7.responses_count !== 1 ? "s" : "", "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isOptionList(q_r7));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", q_r7.question_type === "rating");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", q_r7.question_type === "text");
  }
}
function SurveyResultsComponent_ng_container_6_div_68_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49)(1, "h2", 50);
    \u0275\u0275element(2, "i", 51);
    \u0275\u0275text(3, " Question Results ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, SurveyResultsComponent_ng_container_6_div_68_div_4_Template, 16, 10, "div", 52);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", ctx_r1.questions);
  }
}
function SurveyResultsComponent_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 8)(2, "div", 9)(3, "div", 10);
    \u0275\u0275element(4, "i", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 12)(6, "div", 13)(7, "span", 14);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 15);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "titlecase");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "h1", 16);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, SurveyResultsComponent_ng_container_6_p_14_Template, 2, 1, "p", 17);
    \u0275\u0275elementStart(15, "div", 18)(16, "span");
    \u0275\u0275element(17, "i", 19);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span");
    \u0275\u0275element(21, "i", 20);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span");
    \u0275\u0275element(24, "i", 21);
    \u0275\u0275text(25);
    \u0275\u0275pipe(26, "date");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(27, "div", 22)(28, "button", 23);
    \u0275\u0275listener("click", function SurveyResultsComponent_ng_container_6_Template_button_click_28_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.exportCsv());
    });
    \u0275\u0275element(29, "i", 24);
    \u0275\u0275text(30, " Export CSV ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(31, SurveyResultsComponent_ng_container_6_button_31_Template, 3, 1, "button", 25)(32, SurveyResultsComponent_ng_container_6_button_32_Template, 3, 1, "button", 26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 27)(34, "div", 28)(35, "div", 29);
    \u0275\u0275element(36, "i", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "div", 31)(38, "span", 32);
    \u0275\u0275text(39);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "span", 33);
    \u0275\u0275text(41, "Total Responses");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(42, "div", 28)(43, "div", 34);
    \u0275\u0275element(44, "i", 35);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "div", 31)(46, "span", 32);
    \u0275\u0275text(47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "span", 33);
    \u0275\u0275text(49, "Questions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(50, "div", 28)(51, "div", 36);
    \u0275\u0275element(52, "i", 37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "div", 31)(54, "span", 32);
    \u0275\u0275text(55);
    \u0275\u0275pipe(56, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "span", 33);
    \u0275\u0275text(58, "Avg Completion");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(59, "div", 28)(60, "div", 38);
    \u0275\u0275element(61, "i", 39);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(62, "div", 31)(63, "span", 32);
    \u0275\u0275text(64);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(65, "span", 33);
    \u0275\u0275text(66, "Est. Duration");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(67, SurveyResultsComponent_ng_container_6_div_67_Template, 7, 3, "div", 40)(68, SurveyResultsComponent_ng_container_6_div_68_Template, 5, 1, "div", 41);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275property("ngClass", ctx_r1.getTypeClass(ctx_r1.survey.type));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.survey.type);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.survey.status);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 18, ctx_r1.survey.status));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.survey.title);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.survey.description);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" Due ", ctx_r1.survey.due_date ? \u0275\u0275pipeBind2(19, 20, ctx_r1.survey.due_date, "mediumDate") : "No deadline", "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.survey.duration_minutes, " min");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" Created ", \u0275\u0275pipeBind2(26, 23, ctx_r1.survey.created_at, "mediumDate"), "");
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r1.totalResponses === 0);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.survey.status !== "active");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.survey.status === "active");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.totalResponses);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.questions.length);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", ctx_r1.questions.length > 0 ? \u0275\u0275pipeBind2(56, 26, ctx_r1.questions[0].responses_count / (ctx_r1.totalResponses || 1) * 100, "1.0-0") : 0, "% ");
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1("", ctx_r1.survey.duration_minutes, "m");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.totalResponses === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.totalResponses > 0);
  }
}
var SurveyResultsComponent = class _SurveyResultsComponent {
  route;
  router;
  surveySvc;
  toast;
  survey = null;
  questions = [];
  totalResponses = 0;
  isLoading = true;
  isUpdating = false;
  constructor(route, router, surveySvc, toast) {
    this.route = route;
    this.router = router;
    this.surveySvc = surveySvc;
    this.toast = toast;
  }
  ngOnInit() {
    const id = +this.route.snapshot.paramMap.get("id");
    if (!id) {
      this.router.navigate(["/admin/surveys"]);
      return;
    }
    this.load(id);
  }
  load(id) {
    this.isLoading = true;
    this.surveySvc.getResults(id).subscribe({
      next: (res) => {
        this.survey = res.data.survey;
        this.questions = res.data.questions;
        this.totalResponses = res.data.total_responses;
        this.isLoading = false;
      },
      error: () => {
        this.toast.show("Failed to load survey results", "danger");
        this.isLoading = false;
      }
    });
  }
  setStatus(status) {
    if (!this.survey || this.isUpdating)
      return;
    this.isUpdating = true;
    this.surveySvc.setStatus(this.survey.id, status).subscribe({
      next: () => {
        this.survey.status = status;
        this.toast.show(`Survey marked as "${status}"`, "success");
        this.isUpdating = false;
      },
      error: (err) => {
        this.toast.show(err.error?.message || "Failed to update status", "danger");
        this.isUpdating = false;
      }
    });
  }
  // ── Type helpers ─────────────────────────────────────────────────
  getTypeClass(type) {
    const map = {
      "CPD Feedback": "cpd",
      "General Survey": "general",
      "Event Feedback": "event"
    };
    return map[type] ?? "general";
  }
  isOptionList(q) {
    return ["multiple_choice", "yes_no", "likert"].includes(q.question_type);
  }
  getOptions(q) {
    return Array.isArray(q.answers) && typeof q.answers[0] === "object" ? q.answers : [];
  }
  getRating(q) {
    const a = q.answers;
    return a?.distribution ? a : { average: 0, distribution: [] };
  }
  getTextAnswers(q) {
    return Array.isArray(q.answers) && typeof q.answers[0] === "string" ? q.answers : [];
  }
  starArray(max) {
    return Array.from({ length: max }, (_, i) => i + 1);
  }
  /** Likert colour ramp */
  likertColor(idx, total) {
    const colors = ["#EF4444", "#F97316", "#EAB308", "#22C55E", "#16A34A"];
    const step = Math.floor(idx / Math.max(total - 1, 1) * (colors.length - 1));
    return colors[step];
  }
  // ── CSV export ────────────────────────────────────────────────────
  exportCsv() {
    if (!this.survey)
      return;
    const escape = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = ["Question,Type,Responses,Results"];
    this.questions.forEach((q) => {
      let result = "";
      if (q.question_type === "text") {
        result = this.getTextAnswers(q).join(" | ");
      } else if (q.question_type === "rating") {
        const r = this.getRating(q);
        result = `Average: ${r.average} | ` + r.distribution.map((d) => `${d.value}\u2605: ${d.count} (${d.pct}%)`).join(" | ");
      } else {
        result = this.getOptions(q).map((o) => `${o.label}: ${o.count} (${o.pct}%)`).join(" | ");
      }
      rows.push([q.question_text, q.question_type, String(q.responses_count), result].map(escape).join(","));
    });
    const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `survey-${this.survey.id}-results.csv`;
    a.click();
    URL.revokeObjectURL(url);
    this.toast.show("Results exported to CSV", "success");
  }
  goBack() {
    this.router.navigate(["/admin/surveys"]);
  }
  static \u0275fac = function SurveyResultsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SurveyResultsComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(SurveyService), \u0275\u0275directiveInject(ToastService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SurveyResultsComponent, selectors: [["app-survey-results"]], decls: 7, vars: 2, consts: [[1, "sr-page"], [1, "sr-breadcrumb"], [1, "sr-back-btn", 3, "click"], [1, "bi", "bi-arrow-left"], ["class", "sr-loading", 4, "ngIf"], [4, "ngIf"], [1, "sr-loading"], ["role", "status", 1, "spinner-border", "text-primary"], [1, "sr-header-card"], [1, "sr-header-left"], [1, "sr-header-icon"], [1, "bi", "bi-clipboard-data-fill"], [1, "sr-header-info"], [1, "sr-header-badges"], [1, "type-badge", 3, "ngClass"], [1, "status-badge", 3, "ngClass"], [1, "sr-title"], ["class", "sr-desc", 4, "ngIf"], [1, "sr-meta-row"], [1, "bi", "bi-calendar3"], [1, "bi", "bi-stopwatch"], [1, "bi", "bi-calendar-plus"], [1, "sr-header-actions"], [1, "sr-btn-csv", 3, "click", "disabled"], [1, "bi", "bi-download"], ["class", "sr-btn-activate", 3, "disabled", "click", 4, "ngIf"], ["class", "sr-btn-close", 3, "disabled", "click", 4, "ngIf"], [1, "sr-stats-row"], [1, "sr-stat"], [1, "sr-stat-icon", "teal"], [1, "bi", "bi-people-fill"], [1, "sr-stat-body"], [1, "sr-stat-val"], [1, "sr-stat-lbl"], [1, "sr-stat-icon", "blue"], [1, "bi", "bi-question-circle-fill"], [1, "sr-stat-icon", "green"], [1, "bi", "bi-bar-chart-fill"], [1, "sr-stat-icon", "orange"], [1, "bi", "bi-stopwatch-fill"], ["class", "sr-no-responses", 4, "ngIf"], ["class", "sr-questions", 4, "ngIf"], [1, "sr-desc"], [1, "sr-btn-activate", 3, "click", "disabled"], [1, "bi", "bi-broadcast-pin"], [1, "sr-btn-close", 3, "click", "disabled"], [1, "bi", "bi-lock"], [1, "sr-no-responses"], [1, "bi", "bi-inbox"], [1, "sr-questions"], [1, "sr-section-title"], [1, "bi", "bi-bar-chart-line-fill"], ["class", "sr-q-card", 4, "ngFor", "ngForOf"], [1, "sr-q-card"], [1, "sr-q-header"], [1, "sr-q-num"], [1, "sr-q-meta"], [1, "sr-q-text"], [1, "sr-q-tags"], [1, "sr-q-type-tag"], [1, "sr-q-resp-tag"], ["class", "sr-q-body", 4, "ngIf"], [1, "sr-q-body"], ["class", "sr-option-row", 4, "ngFor", "ngForOf"], [1, "sr-option-row"], [1, "sr-opt-label"], [1, "sr-opt-bar-wrap"], [1, "sr-opt-bar"], [1, "sr-opt-stats"], [1, "sr-opt-pct"], [1, "sr-opt-count"], [1, "sr-rating-summary"], [1, "sr-rating-avg"], [1, "sr-avg-num"], [1, "sr-avg-max"], [1, "sr-rating-stars"], ["class", "bi", 3, "bi-star-fill", "bi-star-half", "bi-star", 4, "ngFor", "ngForOf"], [1, "sr-rating-dist"], ["class", "sr-dist-row", 4, "ngFor", "ngForOf"], [1, "bi"], [1, "sr-dist-row"], [1, "sr-dist-label"], [1, "bi", "bi-star-fill"], [1, "sr-dist-bar-wrap"], [1, "sr-dist-bar"], [1, "sr-dist-count"], [1, "sr-dist-pct"], [1, "sr-text-count"], [1, "bi", "bi-chat-left-text-fill"], [1, "sr-text-list"], ["class", "sr-text-item", 4, "ngFor", "ngForOf"], ["class", "sr-text-empty", 4, "ngIf"], [1, "sr-text-item"], [1, "sr-text-num"], [1, "sr-text-content"], [1, "sr-text-empty"], [1, "bi", "bi-chat-left"]], template: function SurveyResultsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "button", 2);
      \u0275\u0275listener("click", function SurveyResultsComponent_Template_button_click_2_listener() {
        return ctx.goBack();
      });
      \u0275\u0275element(3, "i", 3);
      \u0275\u0275text(4, " Back to Surveys ");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(5, SurveyResultsComponent_div_5_Template, 4, 0, "div", 4)(6, SurveyResultsComponent_ng_container_6_Template, 69, 29, "ng-container", 5);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading && ctx.survey);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DecimalPipe, TitleCasePipe, DatePipe, RouterModule], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --r: 12px;\n  --r-lg: 18px;\n  --t: 200ms ease;\n}\n.sr-page[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n}\n@media (max-width: 768px) {\n  .sr-page[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.sr-breadcrumb[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n.sr-back-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 8px 16px;\n  border-radius: var(--r);\n  border: 1px solid var(--border);\n  background: var(--card);\n  color: var(--text-medium);\n  font-size: 0.875rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: var(--t);\n}\n.sr-back-btn[_ngcontent-%COMP%]:hover {\n  border-color: var(--accent);\n  color: var(--primary);\n  background: var(--accent-light);\n}\n.sr-loading[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 60px 20px;\n  justify-content: center;\n  color: var(--text-muted);\n  font-size: 0.9rem;\n}\n.sr-header-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: var(--r-lg);\n  padding: 24px 28px;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n  box-shadow: var(--shadow-md);\n}\n.sr-header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 18px;\n  flex: 1;\n}\n.sr-header-icon[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n  background: rgba(255, 255, 255, 0.15);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: white;\n  flex-shrink: 0;\n}\n.sr-header-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.sr-header-badges[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  margin-bottom: 10px;\n  flex-wrap: wrap;\n}\n.sr-title[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 800;\n  color: white;\n  margin: 0 0 6px;\n  letter-spacing: -0.2px;\n}\n.sr-desc[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: rgba(255, 255, 255, 0.75);\n  margin: 0 0 10px;\n}\n.sr-meta-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 18px;\n  flex-wrap: wrap;\n  font-size: 0.78rem;\n  font-weight: 500;\n  color: rgba(255, 255, 255, 0.7);\n}\n.sr-meta-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.sr-header-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  flex-wrap: wrap;\n  align-items: flex-start;\n}\n.sr-btn-csv[_ngcontent-%COMP%], \n.sr-btn-activate[_ngcontent-%COMP%], \n.sr-btn-close[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  padding: 10px 18px;\n  border-radius: var(--r);\n  font-size: 0.85rem;\n  font-weight: 700;\n  cursor: pointer;\n  border: none;\n  transition: var(--t);\n  white-space: nowrap;\n}\n.sr-btn-csv[_ngcontent-%COMP%]:disabled, \n.sr-btn-activate[_ngcontent-%COMP%]:disabled, \n.sr-btn-close[_ngcontent-%COMP%]:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n.sr-btn-csv[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.15);\n  color: white;\n  border: 1px solid rgba(255, 255, 255, 0.3);\n}\n.sr-btn-csv[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: rgba(255, 255, 255, 0.25);\n}\n.sr-btn-activate[_ngcontent-%COMP%] {\n  background: #22C55E;\n  color: white;\n}\n.sr-btn-activate[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #16A34A;\n  transform: translateY(-1px);\n}\n.sr-btn-close[_ngcontent-%COMP%] {\n  background: rgba(220, 38, 38, 0.85);\n  color: white;\n}\n.sr-btn-close[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #DC2626;\n  transform: translateY(-1px);\n}\n.sr-stats-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 16px;\n  margin-bottom: 28px;\n}\n@media (max-width: 900px) {\n  .sr-stats-row[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 480px) {\n  .sr-stats-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.sr-stat[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  padding: 16px 20px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.sr-stat[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n  transform: translateY(-1px);\n}\n.sr-stat-icon[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 18px;\n  flex-shrink: 0;\n}\n.sr-stat-icon.teal[_ngcontent-%COMP%] {\n  background: rgba(46, 125, 107, 0.12);\n  color: var(--accent);\n}\n.sr-stat-icon.blue[_ngcontent-%COMP%] {\n  background: rgba(59, 130, 246, 0.12);\n  color: #3B82F6;\n}\n.sr-stat-icon.green[_ngcontent-%COMP%] {\n  background: rgba(22, 163, 74, 0.12);\n  color: var(--success);\n}\n.sr-stat-icon.orange[_ngcontent-%COMP%] {\n  background: rgba(217, 119, 6, 0.12);\n  color: var(--warning);\n}\n.sr-stat-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.sr-stat-val[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  font-weight: 800;\n  color: var(--text-dark);\n  line-height: 1;\n}\n.sr-stat-lbl[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  font-weight: 600;\n  color: var(--text-muted);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.sr-no-responses[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 60px 20px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  color: var(--text-muted);\n}\n.sr-no-responses[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 3rem;\n  opacity: 0.4;\n  display: block;\n  margin-bottom: 16px;\n}\n.sr-no-responses[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin: 0 0 8px;\n}\n.sr-no-responses[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n  margin: 0;\n}\n.sr-section-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 1.1rem;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 20px;\n}\n.sr-section-title[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n}\n.sr-questions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.sr-q-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.sr-q-card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.sr-q-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 16px;\n  padding: 18px 22px;\n  border-bottom: 1px solid var(--border);\n  background: var(--bg);\n}\n.sr-q-num[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border-radius: 8px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  font-size: 0.8rem;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.sr-q-meta[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.sr-q-text[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.95rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 8px;\n  line-height: 1.4;\n}\n.sr-q-tags[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.sr-q-type-tag[_ngcontent-%COMP%] {\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: capitalize;\n  background: var(--accent-light);\n  color: var(--accent);\n  border: 1px solid rgba(46, 125, 107, 0.2);\n}\n.sr-q-resp-tag[_ngcontent-%COMP%] {\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 0.7rem;\n  font-weight: 600;\n  background: rgba(59, 130, 246, 0.08);\n  color: #1D4ED8;\n  border: 1px solid rgba(59, 130, 246, 0.15);\n}\n.sr-q-body[_ngcontent-%COMP%] {\n  padding: 22px;\n}\n.sr-option-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 180px 1fr 100px;\n  align-items: center;\n  gap: 14px;\n  margin-bottom: 12px;\n}\n.sr-option-row[_ngcontent-%COMP%]:last-child {\n  margin-bottom: 0;\n}\n@media (max-width: 600px) {\n  .sr-option-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 6px;\n  }\n}\n.sr-opt-label[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  font-weight: 600;\n  color: var(--text-medium);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.sr-opt-bar-wrap[_ngcontent-%COMP%] {\n  height: 10px;\n  background: var(--accent-light);\n  border-radius: 100px;\n  overflow: hidden;\n}\n.sr-opt-bar[_ngcontent-%COMP%] {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 100px;\n  transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1);\n  min-width: 4px;\n}\n.sr-opt-stats[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  justify-content: flex-end;\n}\n.sr-opt-pct[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  font-weight: 800;\n  color: var(--text-dark);\n  min-width: 48px;\n  text-align: right;\n}\n.sr-opt-count[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: var(--text-muted);\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 6px;\n  padding: 2px 8px;\n}\n.sr-rating-summary[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-bottom: 20px;\n  padding: 16px 20px;\n  background: var(--bg);\n  border-radius: var(--r);\n  border: 1px solid var(--border);\n}\n.sr-rating-avg[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  gap: 4px;\n}\n.sr-avg-num[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  font-weight: 900;\n  color: var(--primary);\n  line-height: 1;\n}\n.sr-avg-max[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 600;\n  color: var(--text-muted);\n}\n.sr-rating-stars[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4px;\n  font-size: 1.3rem;\n  color: #F59E0B;\n}\n.sr-rating-dist[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.sr-dist-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 56px 1fr 80px;\n  align-items: center;\n  gap: 12px;\n}\n.sr-dist-label[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  font-weight: 700;\n  color: var(--text-medium);\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.sr-dist-label[_ngcontent-%COMP%]   .bi-star-fill[_ngcontent-%COMP%] {\n  color: #F59E0B;\n  font-size: 0.75rem;\n}\n.sr-dist-bar-wrap[_ngcontent-%COMP%] {\n  height: 8px;\n  background: var(--accent-light);\n  border-radius: 100px;\n  overflow: hidden;\n}\n.sr-dist-bar[_ngcontent-%COMP%] {\n  height: 100%;\n  background: #F59E0B;\n  border-radius: 100px;\n  transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1);\n  min-width: 4px;\n}\n.sr-dist-count[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  font-weight: 700;\n  color: var(--text-dark);\n}\n.sr-dist-pct[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: var(--text-muted);\n}\n.sr-text-count[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 0.82rem;\n  font-weight: 700;\n  color: var(--text-muted);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  margin-bottom: 14px;\n}\n.sr-text-count[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n}\n.sr-text-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.sr-text-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  padding: 12px 16px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  border-left: 3px solid var(--accent);\n  transition: var(--t);\n}\n.sr-text-item[_ngcontent-%COMP%]:hover {\n  border-left-color: var(--primary);\n  background: var(--accent-light);\n}\n.sr-text-num[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  border-radius: 6px;\n  background: var(--accent-light);\n  color: var(--accent);\n  font-size: 0.72rem;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.sr-text-content[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n  line-height: 1.5;\n}\n.sr-text-empty[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--text-muted);\n  font-size: 0.875rem;\n  padding: 16px 0;\n}\n.type-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  padding: 4px 12px;\n  border-radius: 20px;\n  font-size: 0.72rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.type-badge.cpd[_ngcontent-%COMP%] {\n  background: rgba(59, 130, 246, 0.15);\n  color: #1D4ED8;\n}\n.type-badge.general[_ngcontent-%COMP%] {\n  background: rgba(46, 125, 107, 0.15);\n  color: var(--accent);\n}\n.type-badge.event[_ngcontent-%COMP%] {\n  background: rgba(168, 85, 247, 0.15);\n  color: #7C3AED;\n}\n.status-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  padding: 4px 12px;\n  border-radius: 20px;\n  font-size: 0.72rem;\n  font-weight: 800;\n  text-transform: uppercase;\n}\n.status-badge.draft[_ngcontent-%COMP%] {\n  background: rgba(107, 114, 128, 0.15);\n  color: #374151;\n}\n.status-badge.active[_ngcontent-%COMP%] {\n  background: rgba(22, 163, 74, 0.15);\n  color: #065F46;\n}\n.status-badge.closed[_ngcontent-%COMP%] {\n  background: rgba(220, 38, 38, 0.12);\n  color: #991B1B;\n}\n/*# sourceMappingURL=survey-results.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SurveyResultsComponent, [{
    type: Component,
    args: [{ selector: "app-survey-results", standalone: true, imports: [CommonModule, RouterModule], template: `<div class="sr-page">

  <!-- \u2500\u2500 Back nav \u2500\u2500 -->
  <div class="sr-breadcrumb">
    <button class="sr-back-btn" (click)="goBack()">
      <i class="bi bi-arrow-left"></i> Back to Surveys
    </button>
  </div>

  <!-- \u2500\u2500 Loading \u2500\u2500 -->
  <div class="sr-loading" *ngIf="isLoading">
    <div class="spinner-border text-primary" role="status"></div>
    <span>Loading results\u2026</span>
  </div>

  <ng-container *ngIf="!isLoading && survey">

    <!-- \u2500\u2500 Survey Header Card \u2500\u2500 -->
    <div class="sr-header-card">
      <div class="sr-header-left">
        <div class="sr-header-icon"><i class="bi bi-clipboard-data-fill"></i></div>
        <div class="sr-header-info">
          <div class="sr-header-badges">
            <span class="type-badge" [ngClass]="getTypeClass(survey.type)">{{ survey.type }}</span>
            <span class="status-badge" [ngClass]="survey.status">{{ survey.status | titlecase }}</span>
          </div>
          <h1 class="sr-title">{{ survey.title }}</h1>
          <p class="sr-desc" *ngIf="survey.description">{{ survey.description }}</p>
          <div class="sr-meta-row">
            <span><i class="bi bi-calendar3"></i> Due {{ survey.due_date ? (survey.due_date | date:'mediumDate') : 'No deadline' }}</span>
            <span><i class="bi bi-stopwatch"></i> {{ survey.duration_minutes }} min</span>
            <span><i class="bi bi-calendar-plus"></i> Created {{ survey.created_at | date:'mediumDate' }}</span>
          </div>
        </div>
      </div>
      <div class="sr-header-actions">
        <button class="sr-btn-csv" (click)="exportCsv()" [disabled]="totalResponses === 0">
          <i class="bi bi-download"></i> Export CSV
        </button>
        <button class="sr-btn-activate" *ngIf="survey.status !== 'active'"
                (click)="setStatus('active')" [disabled]="isUpdating">
          <i class="bi bi-broadcast-pin"></i> Activate
        </button>
        <button class="sr-btn-close" *ngIf="survey.status === 'active'"
                (click)="setStatus('closed')" [disabled]="isUpdating">
          <i class="bi bi-lock"></i> Close Survey
        </button>
      </div>
    </div>

    <!-- \u2500\u2500 Summary Stats \u2500\u2500 -->
    <div class="sr-stats-row">
      <div class="sr-stat">
        <div class="sr-stat-icon teal"><i class="bi bi-people-fill"></i></div>
        <div class="sr-stat-body">
          <span class="sr-stat-val">{{ totalResponses }}</span>
          <span class="sr-stat-lbl">Total Responses</span>
        </div>
      </div>
      <div class="sr-stat">
        <div class="sr-stat-icon blue"><i class="bi bi-question-circle-fill"></i></div>
        <div class="sr-stat-body">
          <span class="sr-stat-val">{{ questions.length }}</span>
          <span class="sr-stat-lbl">Questions</span>
        </div>
      </div>
      <div class="sr-stat">
        <div class="sr-stat-icon green"><i class="bi bi-bar-chart-fill"></i></div>
        <div class="sr-stat-body">
          <span class="sr-stat-val">
            {{ questions.length > 0 ? (questions[0].responses_count / (totalResponses || 1) * 100 | number:'1.0-0') : 0 }}%
          </span>
          <span class="sr-stat-lbl">Avg Completion</span>
        </div>
      </div>
      <div class="sr-stat">
        <div class="sr-stat-icon orange"><i class="bi bi-stopwatch-fill"></i></div>
        <div class="sr-stat-body">
          <span class="sr-stat-val">{{ survey.duration_minutes }}m</span>
          <span class="sr-stat-lbl">Est. Duration</span>
        </div>
      </div>
    </div>

    <!-- \u2500\u2500 No Responses Yet \u2500\u2500 -->
    <div class="sr-no-responses" *ngIf="totalResponses === 0">
      <i class="bi bi-inbox"></i>
      <h3>No responses yet</h3>
      <p *ngIf="survey.status === 'draft'">This survey is still a draft. Activate it so members can respond.</p>
      <p *ngIf="survey.status === 'active'">Waiting for members to submit their responses.</p>
      <p *ngIf="survey.status === 'closed'">This survey was closed with no responses recorded.</p>
    </div>

    <!-- \u2500\u2500 Question Results \u2500\u2500 -->
    <div class="sr-questions" *ngIf="totalResponses > 0">
      <h2 class="sr-section-title">
        <i class="bi bi-bar-chart-line-fill"></i> Question Results
      </h2>

      <div class="sr-q-card" *ngFor="let q of questions; let qi = index">
        <!-- Question header -->
        <div class="sr-q-header">
          <div class="sr-q-num">Q{{ qi + 1 }}</div>
          <div class="sr-q-meta">
            <span class="sr-q-text">{{ q.question_text }}</span>
            <div class="sr-q-tags">
              <span class="sr-q-type-tag">{{ q.question_type | titlecase }}</span>
              <span class="sr-q-resp-tag">{{ q.responses_count }} response{{ q.responses_count !== 1 ? 's' : '' }}</span>
            </div>
          </div>
        </div>

        <!-- \u2500\u2500 Multiple Choice / Yes-No / Likert \u2500\u2500 -->
        <div class="sr-q-body" *ngIf="isOptionList(q)">
          <div class="sr-option-row" *ngFor="let opt of getOptions(q); let oi = index">
            <div class="sr-opt-label">{{ opt.label }}</div>
            <div class="sr-opt-bar-wrap">
              <div class="sr-opt-bar"
                   [style.width.%]="opt.pct"
                   [style.background]="q.question_type === 'likert' ? likertColor(oi, getOptions(q).length) : null">
              </div>
            </div>
            <div class="sr-opt-stats">
              <span class="sr-opt-pct">{{ opt.pct | number:'1.1-1' }}%</span>
              <span class="sr-opt-count">{{ opt.count }}</span>
            </div>
          </div>
        </div>

        <!-- \u2500\u2500 Rating \u2500\u2500 -->
        <div class="sr-q-body" *ngIf="q.question_type === 'rating'">
          <div class="sr-rating-summary">
            <div class="sr-rating-avg">
              <span class="sr-avg-num">{{ getRating(q).average | number:'1.1-1' }}</span>
              <span class="sr-avg-max">/ {{ getRating(q).distribution.length }}</span>
            </div>
            <div class="sr-rating-stars">
              <i class="bi"
                 *ngFor="let s of starArray(getRating(q).distribution.length)"
                 [class.bi-star-fill]="s <= getRating(q).average"
                 [class.bi-star-half]="s > getRating(q).average && s - 0.5 <= getRating(q).average"
                 [class.bi-star]="s - 0.5 > getRating(q).average"></i>
            </div>
          </div>
          <div class="sr-rating-dist">
            <div class="sr-dist-row" *ngFor="let d of getRating(q).distribution">
              <span class="sr-dist-label">{{ d.value }}<i class="bi bi-star-fill"></i></span>
              <div class="sr-dist-bar-wrap">
                <div class="sr-dist-bar" [style.width.%]="d.pct"></div>
              </div>
              <span class="sr-dist-count">{{ d.count }} <span class="sr-dist-pct">({{ d.pct | number:'1.0-0' }}%)</span></span>
            </div>
          </div>
        </div>

        <!-- \u2500\u2500 Text \u2500\u2500 -->
        <div class="sr-q-body" *ngIf="q.question_type === 'text'">
          <div class="sr-text-count">
            <i class="bi bi-chat-left-text-fill"></i> {{ getTextAnswers(q).length }} written response{{ getTextAnswers(q).length !== 1 ? 's' : '' }}
          </div>
          <div class="sr-text-list">
            <div class="sr-text-item" *ngFor="let ans of getTextAnswers(q); let ti = index">
              <span class="sr-text-num">{{ ti + 1 }}</span>
              <p class="sr-text-content">{{ ans }}</p>
            </div>
            <div class="sr-text-empty" *ngIf="getTextAnswers(q).length === 0">
              <i class="bi bi-chat-left"></i> No text responses yet
            </div>
          </div>
        </div>
      </div>
    </div>

  </ng-container>

</div>
`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/admin/survey/survey-results/survey-results.component.scss */\n:host {\n  --primary: #14362D;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --r: 12px;\n  --r-lg: 18px;\n  --t: 200ms ease;\n}\n.sr-page {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n}\n@media (max-width: 768px) {\n  .sr-page {\n    padding: 16px;\n  }\n}\n.sr-breadcrumb {\n  margin-bottom: 20px;\n}\n.sr-back-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 8px 16px;\n  border-radius: var(--r);\n  border: 1px solid var(--border);\n  background: var(--card);\n  color: var(--text-medium);\n  font-size: 0.875rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: var(--t);\n}\n.sr-back-btn:hover {\n  border-color: var(--accent);\n  color: var(--primary);\n  background: var(--accent-light);\n}\n.sr-loading {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 60px 20px;\n  justify-content: center;\n  color: var(--text-muted);\n  font-size: 0.9rem;\n}\n.sr-header-card {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: var(--r-lg);\n  padding: 24px 28px;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n  box-shadow: var(--shadow-md);\n}\n.sr-header-left {\n  display: flex;\n  align-items: flex-start;\n  gap: 18px;\n  flex: 1;\n}\n.sr-header-icon {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n  background: rgba(255, 255, 255, 0.15);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: white;\n  flex-shrink: 0;\n}\n.sr-header-info {\n  flex: 1;\n}\n.sr-header-badges {\n  display: flex;\n  gap: 8px;\n  margin-bottom: 10px;\n  flex-wrap: wrap;\n}\n.sr-title {\n  font-size: 1.4rem;\n  font-weight: 800;\n  color: white;\n  margin: 0 0 6px;\n  letter-spacing: -0.2px;\n}\n.sr-desc {\n  font-size: 0.85rem;\n  color: rgba(255, 255, 255, 0.75);\n  margin: 0 0 10px;\n}\n.sr-meta-row {\n  display: flex;\n  gap: 18px;\n  flex-wrap: wrap;\n  font-size: 0.78rem;\n  font-weight: 500;\n  color: rgba(255, 255, 255, 0.7);\n}\n.sr-meta-row span {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.sr-header-actions {\n  display: flex;\n  gap: 10px;\n  flex-wrap: wrap;\n  align-items: flex-start;\n}\n.sr-btn-csv,\n.sr-btn-activate,\n.sr-btn-close {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  padding: 10px 18px;\n  border-radius: var(--r);\n  font-size: 0.85rem;\n  font-weight: 700;\n  cursor: pointer;\n  border: none;\n  transition: var(--t);\n  white-space: nowrap;\n}\n.sr-btn-csv:disabled,\n.sr-btn-activate:disabled,\n.sr-btn-close:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n.sr-btn-csv {\n  background: rgba(255, 255, 255, 0.15);\n  color: white;\n  border: 1px solid rgba(255, 255, 255, 0.3);\n}\n.sr-btn-csv:hover:not(:disabled) {\n  background: rgba(255, 255, 255, 0.25);\n}\n.sr-btn-activate {\n  background: #22C55E;\n  color: white;\n}\n.sr-btn-activate:hover:not(:disabled) {\n  background: #16A34A;\n  transform: translateY(-1px);\n}\n.sr-btn-close {\n  background: rgba(220, 38, 38, 0.85);\n  color: white;\n}\n.sr-btn-close:hover:not(:disabled) {\n  background: #DC2626;\n  transform: translateY(-1px);\n}\n.sr-stats-row {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 16px;\n  margin-bottom: 28px;\n}\n@media (max-width: 900px) {\n  .sr-stats-row {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 480px) {\n  .sr-stats-row {\n    grid-template-columns: 1fr;\n  }\n}\n.sr-stat {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  padding: 16px 20px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.sr-stat:hover {\n  box-shadow: var(--shadow-md);\n  transform: translateY(-1px);\n}\n.sr-stat-icon {\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 18px;\n  flex-shrink: 0;\n}\n.sr-stat-icon.teal {\n  background: rgba(46, 125, 107, 0.12);\n  color: var(--accent);\n}\n.sr-stat-icon.blue {\n  background: rgba(59, 130, 246, 0.12);\n  color: #3B82F6;\n}\n.sr-stat-icon.green {\n  background: rgba(22, 163, 74, 0.12);\n  color: var(--success);\n}\n.sr-stat-icon.orange {\n  background: rgba(217, 119, 6, 0.12);\n  color: var(--warning);\n}\n.sr-stat-body {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.sr-stat-val {\n  font-size: 1.5rem;\n  font-weight: 800;\n  color: var(--text-dark);\n  line-height: 1;\n}\n.sr-stat-lbl {\n  font-size: 0.75rem;\n  font-weight: 600;\n  color: var(--text-muted);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.sr-no-responses {\n  text-align: center;\n  padding: 60px 20px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  color: var(--text-muted);\n}\n.sr-no-responses i {\n  font-size: 3rem;\n  opacity: 0.4;\n  display: block;\n  margin-bottom: 16px;\n}\n.sr-no-responses h3 {\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin: 0 0 8px;\n}\n.sr-no-responses p {\n  font-size: 0.875rem;\n  margin: 0;\n}\n.sr-section-title {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 1.1rem;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 20px;\n}\n.sr-section-title i {\n  color: var(--accent);\n}\n.sr-questions {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.sr-q-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.sr-q-card:hover {\n  box-shadow: var(--shadow-md);\n}\n.sr-q-header {\n  display: flex;\n  align-items: flex-start;\n  gap: 16px;\n  padding: 18px 22px;\n  border-bottom: 1px solid var(--border);\n  background: var(--bg);\n}\n.sr-q-num {\n  width: 32px;\n  height: 32px;\n  border-radius: 8px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  font-size: 0.8rem;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.sr-q-meta {\n  flex: 1;\n}\n.sr-q-text {\n  display: block;\n  font-size: 0.95rem;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin-bottom: 8px;\n  line-height: 1.4;\n}\n.sr-q-tags {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.sr-q-type-tag {\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: capitalize;\n  background: var(--accent-light);\n  color: var(--accent);\n  border: 1px solid rgba(46, 125, 107, 0.2);\n}\n.sr-q-resp-tag {\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 0.7rem;\n  font-weight: 600;\n  background: rgba(59, 130, 246, 0.08);\n  color: #1D4ED8;\n  border: 1px solid rgba(59, 130, 246, 0.15);\n}\n.sr-q-body {\n  padding: 22px;\n}\n.sr-option-row {\n  display: grid;\n  grid-template-columns: 180px 1fr 100px;\n  align-items: center;\n  gap: 14px;\n  margin-bottom: 12px;\n}\n.sr-option-row:last-child {\n  margin-bottom: 0;\n}\n@media (max-width: 600px) {\n  .sr-option-row {\n    grid-template-columns: 1fr;\n    gap: 6px;\n  }\n}\n.sr-opt-label {\n  font-size: 0.85rem;\n  font-weight: 600;\n  color: var(--text-medium);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.sr-opt-bar-wrap {\n  height: 10px;\n  background: var(--accent-light);\n  border-radius: 100px;\n  overflow: hidden;\n}\n.sr-opt-bar {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 100px;\n  transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1);\n  min-width: 4px;\n}\n.sr-opt-stats {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  justify-content: flex-end;\n}\n.sr-opt-pct {\n  font-size: 0.85rem;\n  font-weight: 800;\n  color: var(--text-dark);\n  min-width: 48px;\n  text-align: right;\n}\n.sr-opt-count {\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: var(--text-muted);\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 6px;\n  padding: 2px 8px;\n}\n.sr-rating-summary {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-bottom: 20px;\n  padding: 16px 20px;\n  background: var(--bg);\n  border-radius: var(--r);\n  border: 1px solid var(--border);\n}\n.sr-rating-avg {\n  display: flex;\n  align-items: baseline;\n  gap: 4px;\n}\n.sr-avg-num {\n  font-size: 2.5rem;\n  font-weight: 900;\n  color: var(--primary);\n  line-height: 1;\n}\n.sr-avg-max {\n  font-size: 1rem;\n  font-weight: 600;\n  color: var(--text-muted);\n}\n.sr-rating-stars {\n  display: flex;\n  gap: 4px;\n  font-size: 1.3rem;\n  color: #F59E0B;\n}\n.sr-rating-dist {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.sr-dist-row {\n  display: grid;\n  grid-template-columns: 56px 1fr 80px;\n  align-items: center;\n  gap: 12px;\n}\n.sr-dist-label {\n  font-size: 0.82rem;\n  font-weight: 700;\n  color: var(--text-medium);\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.sr-dist-label .bi-star-fill {\n  color: #F59E0B;\n  font-size: 0.75rem;\n}\n.sr-dist-bar-wrap {\n  height: 8px;\n  background: var(--accent-light);\n  border-radius: 100px;\n  overflow: hidden;\n}\n.sr-dist-bar {\n  height: 100%;\n  background: #F59E0B;\n  border-radius: 100px;\n  transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1);\n  min-width: 4px;\n}\n.sr-dist-count {\n  font-size: 0.82rem;\n  font-weight: 700;\n  color: var(--text-dark);\n}\n.sr-dist-pct {\n  font-weight: 500;\n  color: var(--text-muted);\n}\n.sr-text-count {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 0.82rem;\n  font-weight: 700;\n  color: var(--text-muted);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  margin-bottom: 14px;\n}\n.sr-text-count i {\n  color: var(--accent);\n}\n.sr-text-list {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.sr-text-item {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  padding: 12px 16px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  border-left: 3px solid var(--accent);\n  transition: var(--t);\n}\n.sr-text-item:hover {\n  border-left-color: var(--primary);\n  background: var(--accent-light);\n}\n.sr-text-num {\n  width: 24px;\n  height: 24px;\n  border-radius: 6px;\n  background: var(--accent-light);\n  color: var(--accent);\n  font-size: 0.72rem;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.sr-text-content {\n  font-size: 0.875rem;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n  line-height: 1.5;\n}\n.sr-text-empty {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--text-muted);\n  font-size: 0.875rem;\n  padding: 16px 0;\n}\n.type-badge {\n  display: inline-flex;\n  align-items: center;\n  padding: 4px 12px;\n  border-radius: 20px;\n  font-size: 0.72rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.type-badge.cpd {\n  background: rgba(59, 130, 246, 0.15);\n  color: #1D4ED8;\n}\n.type-badge.general {\n  background: rgba(46, 125, 107, 0.15);\n  color: var(--accent);\n}\n.type-badge.event {\n  background: rgba(168, 85, 247, 0.15);\n  color: #7C3AED;\n}\n.status-badge {\n  display: inline-flex;\n  align-items: center;\n  padding: 4px 12px;\n  border-radius: 20px;\n  font-size: 0.72rem;\n  font-weight: 800;\n  text-transform: uppercase;\n}\n.status-badge.draft {\n  background: rgba(107, 114, 128, 0.15);\n  color: #374151;\n}\n.status-badge.active {\n  background: rgba(22, 163, 74, 0.15);\n  color: #065F46;\n}\n.status-badge.closed {\n  background: rgba(220, 38, 38, 0.12);\n  color: #991B1B;\n}\n/*# sourceMappingURL=survey-results.component.css.map */\n'] }]
  }], () => [{ type: ActivatedRoute }, { type: Router }, { type: SurveyService }, { type: ToastService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SurveyResultsComponent, { className: "SurveyResultsComponent", filePath: "app/pages/admin/survey/survey-results/survey-results.component.ts", lineNumber: 20 });
})();
export {
  SurveyResultsComponent
};
//# sourceMappingURL=chunk-MDMHCXHI.js.map
