import {
  SurveyService
} from "./chunk-EWMUBQ3V.js";
import {
  Router,
  RouterLink,
  RouterModule
} from "./chunk-P42OOR57.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormsModule,
  MaxLengthValidator,
  MaxValidator,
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

// src/app/pages/admin/survey/survey-form/survey-form.component.ts
var _c0 = () => ["A", "B", "C", "D", "E", "F"];
var _c1 = () => [];
function SurveyFormComponent_button_68_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 62);
    \u0275\u0275listener("click", function SurveyFormComponent_button_68_Template_button_click_0_listener() {
      const qt_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.addQuestion(qt_r2.value));
    });
    \u0275\u0275element(1, "i", 63);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const qt_r2 = ctx.$implicit;
    \u0275\u0275styleProp("--qcolor", qt_r2.color);
    \u0275\u0275advance();
    \u0275\u0275classMap(qt_r2.icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", qt_r2.label, " ");
  }
}
function SurveyFormComponent_div_69_div_1_div_20_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 89)(1, "span", 90);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 91);
    \u0275\u0275twoWayListener("ngModelChange", function SurveyFormComponent_div_69_div_1_div_20_div_1_Template_input_ngModelChange_3_listener($event) {
      const oi_r9 = \u0275\u0275restoreView(_r8).index;
      const q_r6 = \u0275\u0275nextContext(2).$implicit;
      \u0275\u0275twoWayBindingSet(q_r6.options[oi_r9], $event) || (q_r6.options[oi_r9] = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 92);
    \u0275\u0275listener("click", function SurveyFormComponent_div_69_div_1_div_20_div_1_Template_button_click_4_listener() {
      const oi_r9 = \u0275\u0275restoreView(_r8).index;
      const q_r6 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.removeOption(q_r6, oi_r9));
    });
    \u0275\u0275element(5, "i", 58);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_10_0;
    const oi_r9 = ctx.index;
    const q_r6 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pureFunction0(3, _c0)[oi_r9] || oi_r9 + 1);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", q_r6.options[oi_r9]);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ((tmp_10_0 = q_r6.options == null ? null : q_r6.options.length) !== null && tmp_10_0 !== void 0 ? tmp_10_0 : 0) <= 2);
  }
}
function SurveyFormComponent_div_69_div_1_div_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 85);
    \u0275\u0275template(1, SurveyFormComponent_div_69_div_1_div_20_div_1_Template, 6, 4, "div", 86);
    \u0275\u0275elementStart(2, "button", 87);
    \u0275\u0275listener("click", function SurveyFormComponent_div_69_div_1_div_20_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r7);
      const q_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.addOption(q_r6));
    });
    \u0275\u0275element(3, "i", 88);
    \u0275\u0275text(4, " Add Option ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const q_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", q_r6.options);
  }
}
function SurveyFormComponent_div_69_div_1_div_21_i_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 100);
  }
}
function SurveyFormComponent_div_69_div_1_div_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 93)(1, "div", 94)(2, "span", 95);
    \u0275\u0275text(3, "Max Stars:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "select", 96);
    \u0275\u0275twoWayListener("ngModelChange", function SurveyFormComponent_div_69_div_1_div_21_Template_select_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r10);
      const q_r6 = \u0275\u0275nextContext().$implicit;
      \u0275\u0275twoWayBindingSet(q_r6.ratingMax, $event) || (q_r6.ratingMax = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(5, "option", 97);
    \u0275\u0275text(6, "3 Stars");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "option", 97);
    \u0275\u0275text(8, "5 Stars");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "option", 97);
    \u0275\u0275text(10, "10 Stars");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 98);
    \u0275\u0275template(12, SurveyFormComponent_div_69_div_1_div_21_i_12_Template, 1, 0, "i", 99);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_9_0;
    const q_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", q_r6.ratingMax);
    \u0275\u0275advance();
    \u0275\u0275property("value", 3);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", 5);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", 10);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", \u0275\u0275pureFunction0(5, _c1).constructor((tmp_9_0 = q_r6.ratingMax) !== null && tmp_9_0 !== void 0 ? tmp_9_0 : 5));
  }
}
function SurveyFormComponent_div_69_div_1_div_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 101)(1, "span", 102);
    \u0275\u0275text(2, "Yes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 103);
    \u0275\u0275text(4, "No");
    \u0275\u0275elementEnd()();
  }
}
function SurveyFormComponent_div_69_div_1_div_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 104);
    \u0275\u0275element(1, "i", 105);
    \u0275\u0275text(2, " Members type their answer in an open text field. ");
    \u0275\u0275elementEnd();
  }
}
function SurveyFormComponent_div_69_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 66)(1, "div", 67)(2, "div", 68)(3, "span", 69);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 70);
    \u0275\u0275element(6, "i", 63);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 71)(9, "button", 72);
    \u0275\u0275listener("click", function SurveyFormComponent_div_69_div_1_Template_button_click_9_listener() {
      const qi_r5 = \u0275\u0275restoreView(_r4).index;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.moveQuestion(qi_r5, -1));
    });
    \u0275\u0275element(10, "i", 73);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "button", 72);
    \u0275\u0275listener("click", function SurveyFormComponent_div_69_div_1_Template_button_click_11_listener() {
      const qi_r5 = \u0275\u0275restoreView(_r4).index;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.moveQuestion(qi_r5, 1));
    });
    \u0275\u0275element(12, "i", 74);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "label", 75)(14, "input", 76);
    \u0275\u0275twoWayListener("ngModelChange", function SurveyFormComponent_div_69_div_1_Template_input_ngModelChange_14_listener($event) {
      const q_r6 = \u0275\u0275restoreView(_r4).$implicit;
      \u0275\u0275twoWayBindingSet(q_r6.required, $event) || (q_r6.required = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(15, " Required ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "button", 77);
    \u0275\u0275listener("click", function SurveyFormComponent_div_69_div_1_Template_button_click_16_listener() {
      const qi_r5 = \u0275\u0275restoreView(_r4).index;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.removeQuestion(qi_r5));
    });
    \u0275\u0275element(17, "i", 78);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 79)(19, "input", 80);
    \u0275\u0275twoWayListener("ngModelChange", function SurveyFormComponent_div_69_div_1_Template_input_ngModelChange_19_listener($event) {
      const q_r6 = \u0275\u0275restoreView(_r4).$implicit;
      \u0275\u0275twoWayBindingSet(q_r6.text, $event) || (q_r6.text = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(20, SurveyFormComponent_div_69_div_1_div_20_Template, 5, 1, "div", 81)(21, SurveyFormComponent_div_69_div_1_div_21_Template, 13, 6, "div", 82)(22, SurveyFormComponent_div_69_div_1_div_22_Template, 5, 0, "div", 83)(23, SurveyFormComponent_div_69_div_1_div_23_Template, 3, 0, "div", 84);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const q_r6 = ctx.$implicit;
    const qi_r5 = ctx.index;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("--qc", ctx_r2.getQColor(q_r6.type));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Q", qi_r5 + 1, "");
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", ctx_r2.getQColor(q_r6.type) + "20")("color", ctx_r2.getQColor(q_r6.type));
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r2.getQIcon(q_r6.type));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.getQLabel(q_r6.type), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", qi_r5 === 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", qi_r5 === ctx_r2.form.questions.length - 1);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", q_r6.required);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", q_r6.text);
    \u0275\u0275property("placeholder", "Type your question here\u2026 (" + ctx_r2.getQLabel(q_r6.type) + ")");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", q_r6.type === "multiple_choice");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", q_r6.type === "rating");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", q_r6.type === "yes_no");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", q_r6.type === "text");
  }
}
function SurveyFormComponent_div_69_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 64);
    \u0275\u0275template(1, SurveyFormComponent_div_69_div_1_Template, 24, 19, "div", 65);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.form.questions);
  }
}
function SurveyFormComponent_div_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 106);
    \u0275\u0275element(1, "i", 107);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "No questions yet. Use the buttons above to add your first question.");
    \u0275\u0275elementEnd()();
  }
}
function SurveyFormComponent_p_82_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 108);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.form.description);
  }
}
function SurveyFormComponent_div_97_div_1_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "span", 112);
    \u0275\u0275text(2);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const qt_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", qt_r11.color);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ctx_r2.countByType(qt_r11.value), " \xD7 ", qt_r11.label, " ");
  }
}
function SurveyFormComponent_div_97_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 111);
    \u0275\u0275template(1, SurveyFormComponent_div_97_div_1_ng_container_1_Template, 3, 4, "ng-container", 60);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const qt_r11 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.countByType(qt_r11.value) > 0);
  }
}
function SurveyFormComponent_div_97_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 109);
    \u0275\u0275template(1, SurveyFormComponent_div_97_div_1_Template, 2, 1, "div", 110);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.questionTypes);
  }
}
function SurveyFormComponent_div_130_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 113);
    \u0275\u0275element(1, "i", 16);
    \u0275\u0275text(2, " Title and due date are required. ");
    \u0275\u0275elementEnd();
  }
}
function SurveyFormComponent_span_136_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 114);
    \u0275\u0275text(2, " Create Survey");
    \u0275\u0275elementEnd();
  }
}
function SurveyFormComponent_span_137_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 115);
    \u0275\u0275element(1, "i", 116);
    \u0275\u0275text(2, " Saving\u2026");
    \u0275\u0275elementEnd();
  }
}
var SurveyFormComponent = class _SurveyFormComponent {
  router;
  toast;
  surveySvc;
  isSaving = false;
  form = {
    title: "",
    description: "",
    type: "CPD Feedback",
    dueDate: new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10),
    duration: 5,
    questions: []
  };
  questionTypes = [
    { value: "multiple_choice", label: "Multiple Choice", icon: "bi-list-check", color: "#3B82F6" },
    { value: "rating", label: "Rating Scale", icon: "bi-star-fill", color: "#F59E0B" },
    { value: "text", label: "Open Text", icon: "bi-textarea-t", color: "#10B981" },
    { value: "yes_no", label: "Yes / No", icon: "bi-toggle-on", color: "#8B5CF6" },
    { value: "likert", label: "Likert Scale", icon: "bi-sliders", color: "#EC4899" }
  ];
  typeOptions = ["CPD Feedback", "General Survey", "Event Feedback"];
  typeClassMap = {
    "CPD Feedback": "cpd",
    "General Survey": "general",
    "Event Feedback": "event"
  };
  constructor(router, toast, surveySvc) {
    this.router = router;
    this.toast = toast;
    this.surveySvc = surveySvc;
  }
  get isValid() {
    return !!(this.form.title.trim() && this.form.dueDate);
  }
  addQuestion(type) {
    const q = {
      id: Date.now() + Math.random(),
      type,
      text: "",
      required: true,
      options: type === "multiple_choice" ? ["Option A", "Option B"] : void 0,
      ratingMax: type === "rating" ? 5 : void 0
    };
    this.form.questions.push(q);
  }
  removeQuestion(idx) {
    this.form.questions.splice(idx, 1);
  }
  moveQuestion(idx, dir) {
    const t = idx + dir;
    if (t < 0 || t >= this.form.questions.length)
      return;
    [this.form.questions[idx], this.form.questions[t]] = [this.form.questions[t], this.form.questions[idx]];
  }
  addOption(q) {
    q.options = [...q.options ?? [], "New Option"];
  }
  removeOption(q, oi) {
    q.options?.splice(oi, 1);
  }
  getQIcon(type) {
    return this.questionTypes.find((t) => t.value === type)?.icon ?? "bi-question";
  }
  getQLabel(type) {
    return this.questionTypes.find((t) => t.value === type)?.label ?? type;
  }
  getQColor(type) {
    return this.questionTypes.find((t) => t.value === type)?.color ?? "#6B7280";
  }
  countByType(type) {
    return this.form.questions.filter((q) => q.type === type).length;
  }
  save() {
    if (!this.isValid) {
      this.toast.show("Title and due date are required", "danger");
      return;
    }
    this.isSaving = true;
    const payload = {
      title: this.form.title.trim(),
      description: this.form.description.trim(),
      type: this.form.type,
      due_date: this.form.dueDate,
      duration_minutes: this.form.duration,
      questions: this.form.questions.map((q) => ({
        text: q.text,
        type: q.type,
        options: q.options ?? null,
        ratingMax: q.ratingMax ?? 5,
        required: q.required
      }))
    };
    this.surveySvc.create(payload).subscribe({
      next: () => {
        this.isSaving = false;
        this.toast.show(`Survey "${payload.title}" created`, "success");
        this.router.navigate(["/admin/surveys"]);
      },
      error: (err) => {
        this.isSaving = false;
        this.toast.show(err.error?.message || "Failed to create survey", "danger");
      }
    });
  }
  cancel() {
    this.router.navigate(["/admin/surveys"]);
  }
  static \u0275fac = function SurveyFormComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SurveyFormComponent)(\u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ToastService), \u0275\u0275directiveInject(SurveyService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SurveyFormComponent, selectors: [["app-survey-form"]], decls: 138, vars: 30, consts: [[1, "form-page"], [1, "page-header"], [1, "breadcrumb"], [1, "back-btn", 3, "click"], [1, "bi", "bi-arrow-left"], [1, "breadcrumb-trail"], ["routerLink", "/admin/surveys", 1, "crumb-link"], [1, "bi", "bi-chevron-right", "crumb-sep"], [1, "crumb-current"], [1, "page-title-row"], [1, "page-icon-wrap"], [1, "bi", "bi-card-checklist"], [1, "form-layout"], [1, "form-main"], [1, "form-card"], [1, "card-section-header"], [1, "bi", "bi-info-circle"], [1, "form-group"], [1, "form-label"], [1, "req"], ["type", "text", "placeholder", "e.g. CPD Event Feedback: Cardiology Update 2026", "maxlength", "200", 1, "form-input", 3, "ngModelChange", "ngModel"], ["rows", "2", "placeholder", "Brief description shown to members before they start the survey\u2026", "maxlength", "300", 1, "form-textarea", 3, "ngModelChange", "ngModel"], [1, "form-row-3"], [1, "form-input", 3, "ngModelChange", "ngModel"], ["value", "CPD Feedback"], ["value", "General Survey"], ["value", "Event Feedback"], ["type", "date", 1, "form-input", 3, "ngModelChange", "ngModel"], [1, "form-group", 2, "padding-bottom", "20px"], ["type", "number", "min", "1", "max", "60", "placeholder", "5", 1, "form-input", 3, "ngModelChange", "ngModel"], [1, "bi", "bi-list-check"], [1, "q-count-chip"], [1, "add-question-bar"], [1, "aqb-label"], [1, "aqb-types"], ["type", "button", "class", "aqb-btn", 3, "--qcolor", "click", 4, "ngFor", "ngForOf"], ["class", "questions-list", 4, "ngIf"], ["class", "questions-empty", 4, "ngIf"], [1, "form-sidebar"], [1, "bi", "bi-eye"], [1, "summary-body"], [1, "sum-type-badge"], [1, "sum-title"], ["class", "sum-desc", 4, "ngIf"], [1, "sum-stats"], [1, "sum-stat"], [1, "bi", "bi-calendar3"], [1, "bi", "bi-clock"], ["class", "sum-breakdown", 4, "ngIf"], [1, "bi", "bi-lightbulb"], [1, "tips-body"], [1, "tip-item"], [1, "bi", "bi-check-circle-fill"], [1, "action-bar"], [1, "action-bar-left"], ["class", "validity-status", 4, "ngIf"], [1, "action-bar-right"], [1, "btn-cancel", 3, "click", "disabled"], [1, "bi", "bi-x"], [1, "btn-save", 3, "click", "disabled"], [4, "ngIf"], ["class", "saving-spinner", 4, "ngIf"], ["type", "button", 1, "aqb-btn", 3, "click"], [1, "bi"], [1, "questions-list"], ["class", "question-item", 3, "--qc", 4, "ngFor", "ngForOf"], [1, "question-item"], [1, "qi-header"], [1, "qi-num-type"], [1, "qi-num"], [1, "qi-type-badge"], [1, "qi-controls"], ["type", "button", 1, "qc-btn", 3, "click", "disabled"], [1, "bi", "bi-chevron-up"], [1, "bi", "bi-chevron-down"], [1, "req-toggle"], ["type", "checkbox", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "qc-btn", "danger", 3, "click"], [1, "bi", "bi-trash"], [1, "qi-body"], ["type", "text", 1, "form-input", "qi-text", 3, "ngModelChange", "ngModel", "placeholder"], ["class", "qi-options", 4, "ngIf"], ["class", "qi-rating", 4, "ngIf"], ["class", "qi-yesno", 4, "ngIf"], ["class", "qi-text-hint", 4, "ngIf"], [1, "qi-options"], ["class", "option-row", 4, "ngFor", "ngForOf"], ["type", "button", 1, "btn-add-option", 3, "click"], [1, "bi", "bi-plus-circle"], [1, "option-row"], [1, "opt-bullet"], ["type", "text", "placeholder", "Option text", 1, "form-input", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "qc-btn", "danger", "sm", 3, "click", "disabled"], [1, "qi-rating"], [1, "rating-scale-row"], [1, "rating-label"], [1, "form-input", "rating-select", 3, "ngModelChange", "ngModel"], [3, "value"], [1, "star-preview"], ["class", "bi bi-star-fill", 4, "ngFor", "ngForOf"], [1, "bi", "bi-star-fill"], [1, "qi-yesno"], [1, "yn-pill", "yes"], [1, "yn-pill", "no"], [1, "qi-text-hint"], [1, "bi", "bi-chat-square-text"], [1, "questions-empty"], [1, "bi", "bi-plus-square"], [1, "sum-desc"], [1, "sum-breakdown"], ["class", "sb-item", 4, "ngFor", "ngForOf"], [1, "sb-item"], [1, "sb-dot"], [1, "validity-status"], [1, "bi", "bi-check-lg"], [1, "saving-spinner"], [1, "bi", "bi-arrow-repeat", "spin"]], template: function SurveyFormComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "button", 3);
      \u0275\u0275listener("click", function SurveyFormComponent_Template_button_click_3_listener() {
        return ctx.cancel();
      });
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "span", 5)(6, "a", 6);
      \u0275\u0275text(7, "Surveys");
      \u0275\u0275elementEnd();
      \u0275\u0275element(8, "i", 7);
      \u0275\u0275elementStart(9, "span", 8);
      \u0275\u0275text(10, "New Survey");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(11, "div", 9)(12, "div", 10);
      \u0275\u0275element(13, "i", 11);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "div")(15, "h1");
      \u0275\u0275text(16, "Create New Survey");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "p");
      \u0275\u0275text(18, "Build a survey with custom questions to collect member feedback");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(19, "div", 12)(20, "div", 13)(21, "div", 14)(22, "div", 15);
      \u0275\u0275element(23, "i", 16);
      \u0275\u0275elementStart(24, "h3");
      \u0275\u0275text(25, "Survey Details");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(26, "div", 17)(27, "label", 18);
      \u0275\u0275text(28, "Title ");
      \u0275\u0275elementStart(29, "span", 19);
      \u0275\u0275text(30, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(31, "input", 20);
      \u0275\u0275twoWayListener("ngModelChange", function SurveyFormComponent_Template_input_ngModelChange_31_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.title, $event) || (ctx.form.title = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(32, "div", 17)(33, "label", 18);
      \u0275\u0275text(34, "Description");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "textarea", 21);
      \u0275\u0275twoWayListener("ngModelChange", function SurveyFormComponent_Template_textarea_ngModelChange_35_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.description, $event) || (ctx.form.description = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(36, "div", 22)(37, "div", 17)(38, "label", 18);
      \u0275\u0275text(39, "Type");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(40, "select", 23);
      \u0275\u0275twoWayListener("ngModelChange", function SurveyFormComponent_Template_select_ngModelChange_40_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.type, $event) || (ctx.form.type = $event);
        return $event;
      });
      \u0275\u0275elementStart(41, "option", 24);
      \u0275\u0275text(42, "CPD Feedback");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "option", 25);
      \u0275\u0275text(44, "General Survey");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(45, "option", 26);
      \u0275\u0275text(46, "Event Feedback");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(47, "div", 17)(48, "label", 18);
      \u0275\u0275text(49, "Due Date ");
      \u0275\u0275elementStart(50, "span", 19);
      \u0275\u0275text(51, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(52, "input", 27);
      \u0275\u0275twoWayListener("ngModelChange", function SurveyFormComponent_Template_input_ngModelChange_52_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.dueDate, $event) || (ctx.form.dueDate = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(53, "div", 28)(54, "label", 18);
      \u0275\u0275text(55, "Est. Duration (min)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(56, "input", 29);
      \u0275\u0275twoWayListener("ngModelChange", function SurveyFormComponent_Template_input_ngModelChange_56_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.duration, $event) || (ctx.form.duration = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(57, "div", 14)(58, "div", 15);
      \u0275\u0275element(59, "i", 30);
      \u0275\u0275elementStart(60, "h3");
      \u0275\u0275text(61, "Question Builder");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(62, "span", 31);
      \u0275\u0275text(63);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(64, "div", 32)(65, "span", 33);
      \u0275\u0275text(66, "Add question:");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(67, "div", 34);
      \u0275\u0275template(68, SurveyFormComponent_button_68_Template, 3, 5, "button", 35);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(69, SurveyFormComponent_div_69_Template, 2, 1, "div", 36)(70, SurveyFormComponent_div_70_Template, 4, 0, "div", 37);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(71, "div", 38)(72, "div", 14)(73, "div", 15);
      \u0275\u0275element(74, "i", 39);
      \u0275\u0275elementStart(75, "h3");
      \u0275\u0275text(76, "Summary");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(77, "div", 40)(78, "div", 41);
      \u0275\u0275text(79);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(80, "h4", 42);
      \u0275\u0275text(81);
      \u0275\u0275elementEnd();
      \u0275\u0275template(82, SurveyFormComponent_p_82_Template, 2, 1, "p", 43);
      \u0275\u0275elementStart(83, "div", 44)(84, "div", 45);
      \u0275\u0275element(85, "i", 46);
      \u0275\u0275elementStart(86, "span");
      \u0275\u0275text(87);
      \u0275\u0275pipe(88, "date");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(89, "div", 45);
      \u0275\u0275element(90, "i", 47);
      \u0275\u0275elementStart(91, "span");
      \u0275\u0275text(92);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(93, "div", 45);
      \u0275\u0275element(94, "i", 30);
      \u0275\u0275elementStart(95, "span");
      \u0275\u0275text(96);
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(97, SurveyFormComponent_div_97_Template, 2, 1, "div", 48);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(98, "div", 14)(99, "div", 15);
      \u0275\u0275element(100, "i", 49);
      \u0275\u0275elementStart(101, "h3");
      \u0275\u0275text(102, "Tips");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(103, "div", 50)(104, "div", 51);
      \u0275\u0275element(105, "i", 52);
      \u0275\u0275elementStart(106, "p");
      \u0275\u0275text(107, "Keep surveys ");
      \u0275\u0275elementStart(108, "strong");
      \u0275\u0275text(109, "under 10 questions");
      \u0275\u0275elementEnd();
      \u0275\u0275text(110, " for better response rates.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(111, "div", 51);
      \u0275\u0275element(112, "i", 52);
      \u0275\u0275elementStart(113, "p");
      \u0275\u0275text(114, "Mix ");
      \u0275\u0275elementStart(115, "strong");
      \u0275\u0275text(116, "rating");
      \u0275\u0275elementEnd();
      \u0275\u0275text(117, " and ");
      \u0275\u0275elementStart(118, "strong");
      \u0275\u0275text(119, "multiple choice");
      \u0275\u0275elementEnd();
      \u0275\u0275text(120, " for quick, easy responses.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(121, "div", 51);
      \u0275\u0275element(122, "i", 52);
      \u0275\u0275elementStart(123, "p");
      \u0275\u0275text(124, "Surveys are saved as ");
      \u0275\u0275elementStart(125, "strong");
      \u0275\u0275text(126, "Draft");
      \u0275\u0275elementEnd();
      \u0275\u0275text(127, " \u2014 activate them later from the surveys list.");
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275elementStart(128, "div", 53)(129, "div", 54);
      \u0275\u0275template(130, SurveyFormComponent_div_130_Template, 3, 0, "div", 55);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(131, "div", 56)(132, "button", 57);
      \u0275\u0275listener("click", function SurveyFormComponent_Template_button_click_132_listener() {
        return ctx.cancel();
      });
      \u0275\u0275element(133, "i", 58);
      \u0275\u0275text(134, " Cancel ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(135, "button", 59);
      \u0275\u0275listener("click", function SurveyFormComponent_Template_button_click_135_listener() {
        return ctx.save();
      });
      \u0275\u0275template(136, SurveyFormComponent_span_136_Template, 3, 0, "span", 60)(137, SurveyFormComponent_span_137_Template, 3, 0, "span", 61);
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(31);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.title);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.description);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.type);
      \u0275\u0275advance(12);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.dueDate);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.duration);
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate2("", ctx.form.questions.length, " question", ctx.form.questions.length !== 1 ? "s" : "", "");
      \u0275\u0275advance(5);
      \u0275\u0275property("ngForOf", ctx.questionTypes);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.form.questions.length > 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.form.questions.length === 0);
      \u0275\u0275advance(8);
      \u0275\u0275classMap(ctx.typeClassMap[ctx.form.type]);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.form.type, " ");
      \u0275\u0275advance();
      \u0275\u0275classProp("empty", !ctx.form.title);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.form.title || "No title yet", " ");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.form.description);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1("Due ", \u0275\u0275pipeBind2(88, 27, ctx.form.dueDate, "MMM d, y"), "");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1("~", ctx.form.duration, " min");
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate2("", ctx.form.questions.length, " question", ctx.form.questions.length !== 1 ? "s" : "", "");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.form.questions.length > 0);
      \u0275\u0275advance(33);
      \u0275\u0275property("ngIf", !ctx.isValid);
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.isSaving);
      \u0275\u0275advance(3);
      \u0275\u0275property("disabled", !ctx.isValid || ctx.isSaving);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isSaving);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isSaving);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, DatePipe, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, MaxLengthValidator, MinValidator, MaxValidator, NgModel, RouterModule, RouterLink], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --danger: #DC2626;\n  --warning: #D97706;\n  --success: #16A34A;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --r: 12px;\n  --r-lg: 18px;\n  --t: 200ms ease;\n}\n.form-page[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 100vh;\n  background: var(--bg);\n  padding: 28px 32px 120px;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (max-width: 768px) {\n  .form-page[_ngcontent-%COMP%] {\n    padding: 16px 16px 100px;\n  }\n}\n.page-header[_ngcontent-%COMP%] {\n  margin-bottom: 28px;\n}\n.breadcrumb[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 16px;\n}\n.back-btn[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  cursor: pointer;\n  color: var(--text-medium);\n  transition: var(--t);\n  font-size: 16px;\n}\n.back-btn[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.breadcrumb-trail[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 13px;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-link[_ngcontent-%COMP%] {\n  color: var(--accent);\n  text-decoration: none;\n  font-weight: 600;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-link[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-sep[_ngcontent-%COMP%] {\n  color: var(--text-muted);\n  font-size: 11px;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-current[_ngcontent-%COMP%] {\n  color: var(--text-medium);\n  font-weight: 700;\n}\n.page-title-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 16px;\n}\n.page-title-row[_ngcontent-%COMP%]   .page-icon-wrap[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: white;\n  flex-shrink: 0;\n  box-shadow: var(--shadow-sm);\n}\n.page-title-row[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 4px;\n}\n.page-title-row[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-medium);\n  margin: 0;\n}\n.form-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 300px;\n  gap: 24px;\n  align-items: start;\n}\n@media (max-width: 1100px) {\n  .form-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.form-main[_ngcontent-%COMP%], \n.form-sidebar[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.form-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.form-card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.card-section-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 14px 20px;\n  border-bottom: 1px solid var(--border);\n  background:\n    linear-gradient(\n      90deg,\n      var(--bg) 0%,\n      var(--card) 100%);\n}\n.card-section-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 18px;\n}\n.card-section-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n  flex: 1;\n}\n.q-count-chip[_ngcontent-%COMP%] {\n  background: var(--accent);\n  color: white;\n  font-size: 10px;\n  font-weight: 800;\n  padding: 2px 8px;\n  border-radius: 20px;\n}\n.form-group[_ngcontent-%COMP%] {\n  padding: 16px 20px 0;\n}\n.form-group[_ngcontent-%COMP%]:last-of-type {\n  padding-bottom: 20px;\n}\n.form-row-3[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 0 20px;\n}\n.form-row-3[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  padding-top: 16px;\n}\n.form-label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n  margin-bottom: 8px;\n}\n.form-label[_ngcontent-%COMP%]   .req[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.form-input[_ngcontent-%COMP%], \n.form-textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 10px 14px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  background: var(--bg);\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n  font-family: inherit;\n  transition: var(--t);\n  box-sizing: border-box;\n  resize: vertical;\n}\n.form-input[_ngcontent-%COMP%]:focus, \n.form-textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--accent);\n  background: var(--card);\n  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.1);\n}\n.form-input[_ngcontent-%COMP%]::placeholder, \n.form-textarea[_ngcontent-%COMP%]::placeholder {\n  color: var(--text-muted);\n  font-weight: 400;\n}\n.add-question-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 12px;\n  padding: 14px 20px;\n  border-bottom: 1px solid var(--border);\n  background: var(--bg);\n}\n.add-question-bar[_ngcontent-%COMP%]   .aqb-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--text-medium);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.add-question-bar[_ngcontent-%COMP%]   .aqb-types[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.aqb-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 6px 14px;\n  border: 1.5px solid color-mix(in srgb, var(--qcolor) 40%, transparent);\n  border-radius: 20px;\n  background: color-mix(in srgb, var(--qcolor) 10%, white);\n  color: var(--qcolor);\n  font-size: 12px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n}\n.aqb-btn[_ngcontent-%COMP%]:hover {\n  background: var(--qcolor);\n  color: white;\n}\n.questions-list[_ngcontent-%COMP%] {\n  padding: 16px 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.question-item[_ngcontent-%COMP%] {\n  border: 2px solid var(--border);\n  border-left: 4px solid var(--qc);\n  border-radius: var(--r);\n  overflow: hidden;\n  transition: border-color var(--t);\n}\n.question-item[_ngcontent-%COMP%]:hover {\n  border-color: var(--qc);\n}\n.qi-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 10px 14px;\n  background: color-mix(in srgb, var(--qc) 6%, white);\n  border-bottom: 1px solid var(--border);\n}\n.qi-num-type[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.qi-num[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--qc);\n  background: color-mix(in srgb, var(--qc) 12%, white);\n  border-radius: 6px;\n  padding: 2px 8px;\n}\n.qi-type-badge[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 11px;\n  font-weight: 800;\n  padding: 3px 10px;\n  border-radius: 20px;\n}\n.qi-type-badge[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 11px;\n}\n.qi-controls[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.qi-controls[_ngcontent-%COMP%]   .req-toggle[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--text-medium);\n  cursor: pointer;\n}\n.qi-controls[_ngcontent-%COMP%]   .req-toggle[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  accent-color: var(--accent);\n}\n.qc-btn[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: none;\n  border: 1px solid var(--border);\n  border-radius: 6px;\n  color: var(--text-medium);\n  cursor: pointer;\n  transition: var(--t);\n  font-size: 12px;\n}\n.qc-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: var(--accent);\n  color: var(--accent);\n  background: var(--accent-light);\n}\n.qc-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n.qc-btn.danger[_ngcontent-%COMP%]:hover {\n  border-color: var(--danger);\n  color: var(--danger);\n  background: #FFF5F5;\n}\n.qc-btn.sm[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  font-size: 10px;\n}\n.qi-body[_ngcontent-%COMP%] {\n  padding: 14px;\n}\n.qi-text[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n  font-size: 14px;\n  font-weight: 600;\n}\n.qi-options[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.option-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.option-row[_ngcontent-%COMP%]   .opt-bullet[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  flex-shrink: 0;\n  background: var(--border);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 10px;\n  font-weight: 800;\n  color: var(--text-medium);\n}\n.btn-add-option[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin-top: 4px;\n  background: none;\n  border: 1px dashed var(--border);\n  border-radius: 8px;\n  padding: 7px 14px;\n  color: var(--text-muted);\n  font-size: 12px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n  width: 100%;\n  justify-content: center;\n}\n.btn-add-option[_ngcontent-%COMP%]:hover {\n  border-color: var(--accent);\n  color: var(--accent);\n  background: var(--accent-light);\n}\n.qi-rating[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.rating-scale-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.rating-scale-row[_ngcontent-%COMP%]   .rating-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--text-medium);\n}\n.rating-scale-row[_ngcontent-%COMP%]   .rating-select[_ngcontent-%COMP%] {\n  width: 120px;\n}\n.star-preview[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4px;\n}\n.star-preview[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #F59E0B;\n  font-size: 20px;\n}\n.qi-yesno[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n}\n.yn-pill[_ngcontent-%COMP%] {\n  padding: 8px 24px;\n  border-radius: 20px;\n  font-size: 13px;\n  font-weight: 800;\n}\n.yn-pill.yes[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.yn-pill.no[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: #991B1B;\n}\n.qi-text-hint[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n  font-style: italic;\n  padding: 8px;\n  background: var(--bg);\n  border-radius: var(--r);\n}\n.qi-text-hint[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--accent);\n}\n.questions-empty[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 48px 20px;\n  color: var(--text-muted);\n}\n.questions-empty[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 48px;\n  opacity: 0.3;\n  margin-bottom: 12px;\n}\n.questions-empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  margin: 0;\n}\n.summary-body[_ngcontent-%COMP%] {\n  padding: 16px 20px;\n}\n.sum-type-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  font-size: 10px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  margin-bottom: 10px;\n}\n.sum-type-badge.cpd[_ngcontent-%COMP%] {\n  background: #DBEAFE;\n  color: #1D4ED8;\n}\n.sum-type-badge.general[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.sum-type-badge.event[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.sum-title[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 6px;\n  line-height: 1.4;\n}\n.sum-title.empty[_ngcontent-%COMP%] {\n  color: var(--text-muted);\n  font-style: italic;\n}\n.sum-desc[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n  font-style: italic;\n  margin: 0 0 12px;\n  line-height: 1.4;\n}\n.sum-stats[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  margin-bottom: 12px;\n}\n.sum-stat[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n}\n.sum-stat[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n}\n.sum-breakdown[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--border);\n  padding-top: 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.sb-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.sb-item[_ngcontent-%COMP%]   .sb-dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  flex-shrink: 0;\n}\n.tips-body[_ngcontent-%COMP%] {\n  padding: 16px 20px 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.tip-item[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n}\n.tip-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 14px;\n  flex-shrink: 0;\n  margin-top: 1px;\n}\n.tip-item[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n  line-height: 1.5;\n}\n.action-bar[_ngcontent-%COMP%] {\n  position: fixed;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  z-index: 100;\n  background: var(--card);\n  border-top: 1px solid var(--border);\n  padding: 16px 32px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.07);\n}\n@media (max-width: 768px) {\n  .action-bar[_ngcontent-%COMP%] {\n    flex-direction: column;\n    gap: 12px;\n    padding: 12px 16px;\n  }\n}\n.action-bar-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n.action-bar-right[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n}\n.validity-status[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-muted);\n}\n.validity-status[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--warning);\n}\n.btn-cancel[_ngcontent-%COMP%], \n.btn-save[_ngcontent-%COMP%] {\n  padding: 11px 24px;\n  border-radius: 10px;\n  font-size: 14px;\n  font-weight: 800;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  transition: var(--t);\n  border: none;\n}\n.btn-cancel[_ngcontent-%COMP%]:disabled, \n.btn-save[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n  transform: none !important;\n}\n.btn-cancel[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-medium);\n}\n.btn-cancel[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: var(--danger);\n  color: var(--danger);\n  background: #FFF5F5;\n}\n.btn-save[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  box-shadow: 0 2px 8px rgba(20, 54, 45, 0.3);\n}\n.btn-save[_ngcontent-%COMP%]:hover:not(:disabled) {\n  transform: translateY(-1px);\n  box-shadow: 0 4px 16px rgba(20, 54, 45, 0.35);\n}\n.saving-spinner[_ngcontent-%COMP%]   .spin[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n  display: inline-block;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=survey-form.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SurveyFormComponent, [{
    type: Component,
    args: [{ selector: "app-survey-form", standalone: true, imports: [CommonModule, FormsModule, RouterModule], template: `<div class="form-page">

  <!-- Header -->
  <div class="page-header">
    <div class="breadcrumb">
      <button class="back-btn" (click)="cancel()">
        <i class="bi bi-arrow-left"></i>
      </button>
      <span class="breadcrumb-trail">
        <a routerLink="/admin/surveys" class="crumb-link">Surveys</a>
        <i class="bi bi-chevron-right crumb-sep"></i>
        <span class="crumb-current">New Survey</span>
      </span>
    </div>
    <div class="page-title-row">
      <div class="page-icon-wrap">
        <i class="bi bi-card-checklist"></i>
      </div>
      <div>
        <h1>Create New Survey</h1>
        <p>Build a survey with custom questions to collect member feedback</p>
      </div>
    </div>
  </div>

  <!-- Form Layout -->
  <div class="form-layout">

    <!-- LEFT: Main -->
    <div class="form-main">

      <!-- Survey Details -->
      <div class="form-card">
        <div class="card-section-header">
          <i class="bi bi-info-circle"></i>
          <h3>Survey Details</h3>
        </div>

        <div class="form-group">
          <label class="form-label">Title <span class="req">*</span></label>
          <input type="text" class="form-input" [(ngModel)]="form.title"
                 placeholder="e.g. CPD Event Feedback: Cardiology Update 2026"
                 maxlength="200" />
        </div>

        <div class="form-group">
          <label class="form-label">Description</label>
          <textarea class="form-textarea" [(ngModel)]="form.description" rows="2"
                    placeholder="Brief description shown to members before they start the survey\u2026"
                    maxlength="300"></textarea>
        </div>

        <div class="form-row-3">
          <div class="form-group">
            <label class="form-label">Type</label>
            <select class="form-input" [(ngModel)]="form.type">
              <option value="CPD Feedback">CPD Feedback</option>
              <option value="General Survey">General Survey</option>
              <option value="Event Feedback">Event Feedback</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Due Date <span class="req">*</span></label>
            <input type="date" class="form-input" [(ngModel)]="form.dueDate" />
          </div>
          <div class="form-group" style="padding-bottom:20px;">
            <label class="form-label">Est. Duration (min)</label>
            <input type="number" class="form-input" [(ngModel)]="form.duration"
                   min="1" max="60" placeholder="5" />
          </div>
        </div>
      </div>

      <!-- Question Builder -->
      <div class="form-card">
        <div class="card-section-header">
          <i class="bi bi-list-check"></i>
          <h3>Question Builder</h3>
          <span class="q-count-chip">{{ form.questions.length }} question{{ form.questions.length !== 1 ? 's' : '' }}</span>
        </div>

        <!-- Add question type buttons -->
        <div class="add-question-bar">
          <span class="aqb-label">Add question:</span>
          <div class="aqb-types">
            <button *ngFor="let qt of questionTypes" type="button"
                    class="aqb-btn" [style.--qcolor]="qt.color"
                    (click)="addQuestion(qt.value)">
              <i class="bi" [class]="qt.icon"></i>
              {{ qt.label }}
            </button>
          </div>
        </div>

        <!-- Question list -->
        <div class="questions-list" *ngIf="form.questions.length > 0">
          <div *ngFor="let q of form.questions; let qi = index" class="question-item"
               [style.--qc]="getQColor(q.type)">

            <div class="qi-header">
              <div class="qi-num-type">
                <span class="qi-num">Q{{ qi + 1 }}</span>
                <span class="qi-type-badge" [style.background]="getQColor(q.type) + '20'" [style.color]="getQColor(q.type)">
                  <i class="bi" [class]="getQIcon(q.type)"></i>
                  {{ getQLabel(q.type) }}
                </span>
              </div>
              <div class="qi-controls">
                <button type="button" class="qc-btn" (click)="moveQuestion(qi, -1)" [disabled]="qi === 0">
                  <i class="bi bi-chevron-up"></i>
                </button>
                <button type="button" class="qc-btn" (click)="moveQuestion(qi, 1)" [disabled]="qi === form.questions.length - 1">
                  <i class="bi bi-chevron-down"></i>
                </button>
                <label class="req-toggle">
                  <input type="checkbox" [(ngModel)]="q.required" />
                  Required
                </label>
                <button type="button" class="qc-btn danger" (click)="removeQuestion(qi)">
                  <i class="bi bi-trash"></i>
                </button>
              </div>
            </div>

            <div class="qi-body">
              <input type="text" class="form-input qi-text"
                     [(ngModel)]="q.text"
                     [placeholder]="'Type your question here\u2026 (' + getQLabel(q.type) + ')'" />

              <!-- Multiple choice options -->
              <div class="qi-options" *ngIf="q.type === 'multiple_choice'">
                <div *ngFor="let opt of q.options; let oi = index" class="option-row">
                  <span class="opt-bullet">{{ ['A','B','C','D','E','F'][oi] || oi+1 }}</span>
                  <input type="text" class="form-input" [(ngModel)]="q.options![oi]"
                         placeholder="Option text" />
                  <button type="button" class="qc-btn danger sm" (click)="removeOption(q, oi)"
                          [disabled]="(q.options?.length ?? 0) <= 2">
                    <i class="bi bi-x"></i>
                  </button>
                </div>
                <button type="button" class="btn-add-option" (click)="addOption(q)">
                  <i class="bi bi-plus-circle"></i> Add Option
                </button>
              </div>

              <!-- Rating scale preview -->
              <div class="qi-rating" *ngIf="q.type === 'rating'">
                <div class="rating-scale-row">
                  <span class="rating-label">Max Stars:</span>
                  <select class="form-input rating-select" [(ngModel)]="q.ratingMax">
                    <option [value]="3">3 Stars</option>
                    <option [value]="5">5 Stars</option>
                    <option [value]="10">10 Stars</option>
                  </select>
                </div>
                <div class="star-preview">
                  <i *ngFor="let s of [].constructor(q.ratingMax ?? 5)" class="bi bi-star-fill"></i>
                </div>
              </div>

              <!-- Yes / No preview -->
              <div class="qi-yesno" *ngIf="q.type === 'yes_no'">
                <span class="yn-pill yes">Yes</span>
                <span class="yn-pill no">No</span>
              </div>

              <!-- Open text preview -->
              <div class="qi-text-hint" *ngIf="q.type === 'text'">
                <i class="bi bi-chat-square-text"></i>
                Members type their answer in an open text field.
              </div>
            </div>
          </div>
        </div>

        <!-- Empty state -->
        <div class="questions-empty" *ngIf="form.questions.length === 0">
          <i class="bi bi-plus-square"></i>
          <p>No questions yet. Use the buttons above to add your first question.</p>
        </div>

      </div>
    </div>

    <!-- RIGHT: Sidebar -->
    <div class="form-sidebar">

      <!-- Live Summary -->
      <div class="form-card">
        <div class="card-section-header">
          <i class="bi bi-eye"></i>
          <h3>Summary</h3>
        </div>
        <div class="summary-body">
          <div class="sum-type-badge" [class]="typeClassMap[form.type]">
            {{ form.type }}
          </div>
          <h4 class="sum-title" [class.empty]="!form.title">
            {{ form.title || 'No title yet' }}
          </h4>
          <p class="sum-desc" *ngIf="form.description">{{ form.description }}</p>

          <div class="sum-stats">
            <div class="sum-stat">
              <i class="bi bi-calendar3"></i>
              <span>Due {{ form.dueDate | date:'MMM d, y' }}</span>
            </div>
            <div class="sum-stat">
              <i class="bi bi-clock"></i>
              <span>~{{ form.duration }} min</span>
            </div>
            <div class="sum-stat">
              <i class="bi bi-list-check"></i>
              <span>{{ form.questions.length }} question{{ form.questions.length !== 1 ? 's' : '' }}</span>
            </div>
          </div>

          <!-- Question type breakdown -->
          <div class="sum-breakdown" *ngIf="form.questions.length > 0">
            <div class="sb-item" *ngFor="let qt of questionTypes">
              <ng-container *ngIf="countByType(qt.value) > 0">
                <span class="sb-dot" [style.background]="qt.color"></span>
                {{ countByType(qt.value) }} \xD7 {{ qt.label }}
              </ng-container>
            </div>
          </div>
        </div>
      </div>

      <!-- Tips -->
      <div class="form-card">
        <div class="card-section-header">
          <i class="bi bi-lightbulb"></i>
          <h3>Tips</h3>
        </div>
        <div class="tips-body">
          <div class="tip-item"><i class="bi bi-check-circle-fill"></i><p>Keep surveys <strong>under 10 questions</strong> for better response rates.</p></div>
          <div class="tip-item"><i class="bi bi-check-circle-fill"></i><p>Mix <strong>rating</strong> and <strong>multiple choice</strong> for quick, easy responses.</p></div>
          <div class="tip-item"><i class="bi bi-check-circle-fill"></i><p>Surveys are saved as <strong>Draft</strong> \u2014 activate them later from the surveys list.</p></div>
        </div>
      </div>

    </div>
  </div>

  <!-- Action Bar -->
  <div class="action-bar">
    <div class="action-bar-left">
      <div class="validity-status" *ngIf="!isValid">
        <i class="bi bi-info-circle"></i> Title and due date are required.
      </div>
    </div>
    <div class="action-bar-right">
      <button class="btn-cancel" (click)="cancel()" [disabled]="isSaving">
        <i class="bi bi-x"></i> Cancel
      </button>
      <button class="btn-save" (click)="save()" [disabled]="!isValid || isSaving">
        <span *ngIf="!isSaving"><i class="bi bi-check-lg"></i> Create Survey</span>
        <span *ngIf="isSaving" class="saving-spinner"><i class="bi bi-arrow-repeat spin"></i> Saving\u2026</span>
      </button>
    </div>
  </div>

</div>
`, styles: ['/* src/app/pages/admin/survey/survey-form/survey-form.component.scss */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --danger: #DC2626;\n  --warning: #D97706;\n  --success: #16A34A;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --r: 12px;\n  --r-lg: 18px;\n  --t: 200ms ease;\n}\n.form-page {\n  width: 100%;\n  min-height: 100vh;\n  background: var(--bg);\n  padding: 28px 32px 120px;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (max-width: 768px) {\n  .form-page {\n    padding: 16px 16px 100px;\n  }\n}\n.page-header {\n  margin-bottom: 28px;\n}\n.breadcrumb {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 16px;\n}\n.back-btn {\n  width: 36px;\n  height: 36px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  cursor: pointer;\n  color: var(--text-medium);\n  transition: var(--t);\n  font-size: 16px;\n}\n.back-btn:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.breadcrumb-trail {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 13px;\n}\n.breadcrumb-trail .crumb-link {\n  color: var(--accent);\n  text-decoration: none;\n  font-weight: 600;\n}\n.breadcrumb-trail .crumb-link:hover {\n  text-decoration: underline;\n}\n.breadcrumb-trail .crumb-sep {\n  color: var(--text-muted);\n  font-size: 11px;\n}\n.breadcrumb-trail .crumb-current {\n  color: var(--text-medium);\n  font-weight: 700;\n}\n.page-title-row {\n  display: flex;\n  align-items: flex-start;\n  gap: 16px;\n}\n.page-title-row .page-icon-wrap {\n  width: 52px;\n  height: 52px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: white;\n  flex-shrink: 0;\n  box-shadow: var(--shadow-sm);\n}\n.page-title-row h1 {\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 4px;\n}\n.page-title-row p {\n  font-size: 13px;\n  color: var(--text-medium);\n  margin: 0;\n}\n.form-layout {\n  display: grid;\n  grid-template-columns: 1fr 300px;\n  gap: 24px;\n  align-items: start;\n}\n@media (max-width: 1100px) {\n  .form-layout {\n    grid-template-columns: 1fr;\n  }\n}\n.form-main,\n.form-sidebar {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.form-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.form-card:hover {\n  box-shadow: var(--shadow-md);\n}\n.card-section-header {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 14px 20px;\n  border-bottom: 1px solid var(--border);\n  background:\n    linear-gradient(\n      90deg,\n      var(--bg) 0%,\n      var(--card) 100%);\n}\n.card-section-header i {\n  color: var(--accent);\n  font-size: 18px;\n}\n.card-section-header h3 {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n  flex: 1;\n}\n.q-count-chip {\n  background: var(--accent);\n  color: white;\n  font-size: 10px;\n  font-weight: 800;\n  padding: 2px 8px;\n  border-radius: 20px;\n}\n.form-group {\n  padding: 16px 20px 0;\n}\n.form-group:last-of-type {\n  padding-bottom: 20px;\n}\n.form-row-3 {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 0 20px;\n}\n.form-row-3 .form-group {\n  padding-top: 16px;\n}\n.form-label {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n  margin-bottom: 8px;\n}\n.form-label .req {\n  color: var(--danger);\n}\n.form-input,\n.form-textarea {\n  width: 100%;\n  padding: 10px 14px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  background: var(--bg);\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n  font-family: inherit;\n  transition: var(--t);\n  box-sizing: border-box;\n  resize: vertical;\n}\n.form-input:focus,\n.form-textarea:focus {\n  outline: none;\n  border-color: var(--accent);\n  background: var(--card);\n  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.1);\n}\n.form-input::placeholder,\n.form-textarea::placeholder {\n  color: var(--text-muted);\n  font-weight: 400;\n}\n.add-question-bar {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 12px;\n  padding: 14px 20px;\n  border-bottom: 1px solid var(--border);\n  background: var(--bg);\n}\n.add-question-bar .aqb-label {\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--text-medium);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.add-question-bar .aqb-types {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.aqb-btn {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 6px 14px;\n  border: 1.5px solid color-mix(in srgb, var(--qcolor) 40%, transparent);\n  border-radius: 20px;\n  background: color-mix(in srgb, var(--qcolor) 10%, white);\n  color: var(--qcolor);\n  font-size: 12px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n}\n.aqb-btn:hover {\n  background: var(--qcolor);\n  color: white;\n}\n.questions-list {\n  padding: 16px 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.question-item {\n  border: 2px solid var(--border);\n  border-left: 4px solid var(--qc);\n  border-radius: var(--r);\n  overflow: hidden;\n  transition: border-color var(--t);\n}\n.question-item:hover {\n  border-color: var(--qc);\n}\n.qi-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 10px 14px;\n  background: color-mix(in srgb, var(--qc) 6%, white);\n  border-bottom: 1px solid var(--border);\n}\n.qi-num-type {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.qi-num {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--qc);\n  background: color-mix(in srgb, var(--qc) 12%, white);\n  border-radius: 6px;\n  padding: 2px 8px;\n}\n.qi-type-badge {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 11px;\n  font-weight: 800;\n  padding: 3px 10px;\n  border-radius: 20px;\n}\n.qi-type-badge i {\n  font-size: 11px;\n}\n.qi-controls {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.qi-controls .req-toggle {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--text-medium);\n  cursor: pointer;\n}\n.qi-controls .req-toggle input {\n  accent-color: var(--accent);\n}\n.qc-btn {\n  width: 28px;\n  height: 28px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: none;\n  border: 1px solid var(--border);\n  border-radius: 6px;\n  color: var(--text-medium);\n  cursor: pointer;\n  transition: var(--t);\n  font-size: 12px;\n}\n.qc-btn:hover:not(:disabled) {\n  border-color: var(--accent);\n  color: var(--accent);\n  background: var(--accent-light);\n}\n.qc-btn:disabled {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n.qc-btn.danger:hover {\n  border-color: var(--danger);\n  color: var(--danger);\n  background: #FFF5F5;\n}\n.qc-btn.sm {\n  width: 24px;\n  height: 24px;\n  font-size: 10px;\n}\n.qi-body {\n  padding: 14px;\n}\n.qi-text {\n  margin-bottom: 12px;\n  font-size: 14px;\n  font-weight: 600;\n}\n.qi-options {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.option-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.option-row .opt-bullet {\n  width: 24px;\n  height: 24px;\n  flex-shrink: 0;\n  background: var(--border);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 10px;\n  font-weight: 800;\n  color: var(--text-medium);\n}\n.btn-add-option {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin-top: 4px;\n  background: none;\n  border: 1px dashed var(--border);\n  border-radius: 8px;\n  padding: 7px 14px;\n  color: var(--text-muted);\n  font-size: 12px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n  width: 100%;\n  justify-content: center;\n}\n.btn-add-option:hover {\n  border-color: var(--accent);\n  color: var(--accent);\n  background: var(--accent-light);\n}\n.qi-rating {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.rating-scale-row {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.rating-scale-row .rating-label {\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--text-medium);\n}\n.rating-scale-row .rating-select {\n  width: 120px;\n}\n.star-preview {\n  display: flex;\n  gap: 4px;\n}\n.star-preview i {\n  color: #F59E0B;\n  font-size: 20px;\n}\n.qi-yesno {\n  display: flex;\n  gap: 12px;\n}\n.yn-pill {\n  padding: 8px 24px;\n  border-radius: 20px;\n  font-size: 13px;\n  font-weight: 800;\n}\n.yn-pill.yes {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.yn-pill.no {\n  background: #FEE2E2;\n  color: #991B1B;\n}\n.qi-text-hint {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n  font-style: italic;\n  padding: 8px;\n  background: var(--bg);\n  border-radius: var(--r);\n}\n.qi-text-hint i {\n  font-size: 14px;\n  color: var(--accent);\n}\n.questions-empty {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 48px 20px;\n  color: var(--text-muted);\n}\n.questions-empty i {\n  font-size: 48px;\n  opacity: 0.3;\n  margin-bottom: 12px;\n}\n.questions-empty p {\n  font-size: 14px;\n  margin: 0;\n}\n.summary-body {\n  padding: 16px 20px;\n}\n.sum-type-badge {\n  display: inline-block;\n  font-size: 10px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  margin-bottom: 10px;\n}\n.sum-type-badge.cpd {\n  background: #DBEAFE;\n  color: #1D4ED8;\n}\n.sum-type-badge.general {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.sum-type-badge.event {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.sum-title {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 6px;\n  line-height: 1.4;\n}\n.sum-title.empty {\n  color: var(--text-muted);\n  font-style: italic;\n}\n.sum-desc {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n  font-style: italic;\n  margin: 0 0 12px;\n  line-height: 1.4;\n}\n.sum-stats {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  margin-bottom: 12px;\n}\n.sum-stat {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n}\n.sum-stat i {\n  color: var(--accent);\n}\n.sum-breakdown {\n  border-top: 1px solid var(--border);\n  padding-top: 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.sb-item {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.sb-item .sb-dot {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  flex-shrink: 0;\n}\n.tips-body {\n  padding: 16px 20px 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.tip-item {\n  display: flex;\n  gap: 10px;\n}\n.tip-item i {\n  color: var(--accent);\n  font-size: 14px;\n  flex-shrink: 0;\n  margin-top: 1px;\n}\n.tip-item p {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n  line-height: 1.5;\n}\n.action-bar {\n  position: fixed;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  z-index: 100;\n  background: var(--card);\n  border-top: 1px solid var(--border);\n  padding: 16px 32px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.07);\n}\n@media (max-width: 768px) {\n  .action-bar {\n    flex-direction: column;\n    gap: 12px;\n    padding: 12px 16px;\n  }\n}\n.action-bar-left {\n  display: flex;\n  align-items: center;\n}\n.action-bar-right {\n  display: flex;\n  gap: 12px;\n}\n.validity-status {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-muted);\n}\n.validity-status i {\n  color: var(--warning);\n}\n.btn-cancel,\n.btn-save {\n  padding: 11px 24px;\n  border-radius: 10px;\n  font-size: 14px;\n  font-weight: 800;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  transition: var(--t);\n  border: none;\n}\n.btn-cancel:disabled,\n.btn-save:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n  transform: none !important;\n}\n.btn-cancel {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-medium);\n}\n.btn-cancel:hover:not(:disabled) {\n  border-color: var(--danger);\n  color: var(--danger);\n  background: #FFF5F5;\n}\n.btn-save {\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  box-shadow: 0 2px 8px rgba(20, 54, 45, 0.3);\n}\n.btn-save:hover:not(:disabled) {\n  transform: translateY(-1px);\n  box-shadow: 0 4px 16px rgba(20, 54, 45, 0.35);\n}\n.saving-spinner .spin {\n  animation: spin 0.8s linear infinite;\n  display: inline-block;\n}\n@keyframes spin {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=survey-form.component.css.map */\n'] }]
  }], () => [{ type: Router }, { type: ToastService }, { type: SurveyService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SurveyFormComponent, { className: "SurveyFormComponent", filePath: "app/pages/admin/survey/survey-form/survey-form.component.ts", lineNumber: 25 });
})();
export {
  SurveyFormComponent
};
//# sourceMappingURL=chunk-BT52UGRL.js.map
