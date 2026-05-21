import {
  ApiService
} from "./chunk-OZO52FZW.js";
import {
  ActivatedRoute,
  Router,
  RouterLink,
  RouterModule
} from "./chunk-P42OOR57.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormsModule,
  MaxLengthValidator,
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
import {
  environment
} from "./chunk-ISJUEPJY.js";
import {
  HttpClient
} from "./chunk-OZNHZY64.js";
import {
  CommonModule,
  Component,
  DatePipe,
  NgForOf,
  NgIf,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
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
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-NHDL425O.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-YP43Q66R.js";

// src/app/pages/admin/events/event-form/event-form.component.ts
function EventFormComponent_div_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275element(1, "div", 16);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Loading event\u2026");
    \u0275\u0275elementEnd()();
  }
}
function EventFormComponent_div_20_div_61_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 82);
    \u0275\u0275element(1, "i", 83);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 84);
    \u0275\u0275text(6, "Selected from calendar");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(4, 1, ctx_r1.form.event_date, "EEEE, MMMM d, y"));
  }
}
function EventFormComponent_div_20_input_62_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 85);
    \u0275\u0275twoWayListener("ngModelChange", function EventFormComponent_div_20_input_62_Template_input_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.form.event_date, $event) || (ctx_r1.form.event_date = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.event_date);
  }
}
function EventFormComponent_div_20_div_126_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 88)(1, "select", 89);
    \u0275\u0275twoWayListener("ngModelChange", function EventFormComponent_div_20_div_126_div_1_Template_select_ngModelChange_1_listener($event) {
      const item_r5 = \u0275\u0275restoreView(_r4).$implicit;
      \u0275\u0275twoWayBindingSet(item_r5.category, $event) || (item_r5.category = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(2, "option", 90);
    \u0275\u0275text(3, " Live Activities / Seminars ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "option", 91);
    \u0275\u0275text(5, "Webinars / E-Learning");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "option", 92);
    \u0275\u0275text(7, "Conventions / Assemblies");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "option", 93);
    \u0275\u0275text(9, " Medical Missions / Service ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "option", 32);
    \u0275\u0275text(11, "Ethics");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "option", 34);
    \u0275\u0275text(13, "Research / Publication");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "input", 94);
    \u0275\u0275twoWayListener("ngModelChange", function EventFormComponent_div_20_div_126_div_1_Template_input_ngModelChange_14_listener($event) {
      const item_r5 = \u0275\u0275restoreView(_r4).$implicit;
      \u0275\u0275twoWayBindingSet(item_r5.units, $event) || (item_r5.units = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "button", 95);
    \u0275\u0275listener("click", function EventFormComponent_div_20_div_126_div_1_Template_button_click_15_listener() {
      const i_r6 = \u0275\u0275restoreView(_r4).index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.removeCpdBreakdown(i_r6));
    });
    \u0275\u0275element(16, "i", 96);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", item_r5.category);
    \u0275\u0275advance(13);
    \u0275\u0275twoWayProperty("ngModel", item_r5.units);
  }
}
function EventFormComponent_div_20_div_126_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 86);
    \u0275\u0275template(1, EventFormComponent_div_20_div_126_div_1_Template, 17, 2, "div", 87);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.cpdBreakdown);
  }
}
function EventFormComponent_div_20_div_127_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 97);
    \u0275\u0275text(1, " No breakdown added \u2014 event will use total CPD units only ");
    \u0275\u0275elementEnd();
  }
}
function EventFormComponent_div_20_div_142_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 100)(1, "input", 101);
    \u0275\u0275twoWayListener("ngModelChange", function EventFormComponent_div_20_div_142_div_1_Template_input_ngModelChange_1_listener($event) {
      const item_r8 = \u0275\u0275restoreView(_r7).$implicit;
      \u0275\u0275twoWayBindingSet(item_r8.time, $event) || (item_r8.time = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "input", 102);
    \u0275\u0275twoWayListener("ngModelChange", function EventFormComponent_div_20_div_142_div_1_Template_input_ngModelChange_2_listener($event) {
      const item_r8 = \u0275\u0275restoreView(_r7).$implicit;
      \u0275\u0275twoWayBindingSet(item_r8.activity, $event) || (item_r8.activity = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 95);
    \u0275\u0275listener("click", function EventFormComponent_div_20_div_142_div_1_Template_button_click_3_listener() {
      const i_r9 = \u0275\u0275restoreView(_r7).index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.removeAgendaItem(i_r9));
    });
    \u0275\u0275element(4, "i", 96);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r8 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", item_r8.time);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", item_r8.activity);
  }
}
function EventFormComponent_div_20_div_142_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 98);
    \u0275\u0275template(1, EventFormComponent_div_20_div_142_div_1_Template, 5, 2, "div", 99);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.agendaItems);
  }
}
function EventFormComponent_div_20_div_143_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 97);
    \u0275\u0275text(1, " No agenda items yet \u2014 members will see the event description ");
    \u0275\u0275elementEnd();
  }
}
function EventFormComponent_div_20_div_152_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 103);
    \u0275\u0275element(1, "img", 104);
    \u0275\u0275elementStart(2, "button", 105);
    \u0275\u0275listener("click", function EventFormComponent_div_20_div_152_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.clearImage());
    });
    \u0275\u0275element(3, "i", 106);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r1.imagePreview, \u0275\u0275sanitizeUrl);
  }
}
function EventFormComponent_div_20_label_153_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "label", 107);
    \u0275\u0275element(1, "i", 108);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Click to upload or drag & drop");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "small");
    \u0275\u0275text(5, "PNG, JPG, WEBP \u2014 max 2 MB");
    \u0275\u0275elementEnd()();
  }
}
function EventFormComponent_div_20_div_156_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 124);
    \u0275\u0275element(1, "img", 125);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r1.imagePreview, \u0275\u0275sanitizeUrl);
  }
}
function EventFormComponent_div_20_div_156_p_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 126);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.form.description, " ");
  }
}
function EventFormComponent_div_20_div_156_div_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 127);
    \u0275\u0275element(1, "i", 128);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.form.speaker, " ");
  }
}
function EventFormComponent_div_20_div_156_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 109)(1, "div", 20);
    \u0275\u0275element(2, "i", 110);
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "Quick Preview");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 111);
    \u0275\u0275template(6, EventFormComponent_div_20_div_156_div_6_Template, 2, 1, "div", 112);
    \u0275\u0275elementStart(7, "div", 113);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "h4", 114);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 115)(12, "span");
    \u0275\u0275element(13, "i", 41);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span");
    \u0275\u0275element(17, "i", 116);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span");
    \u0275\u0275element(20, "i", 117);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 118)(23, "div", 119)(24, "span", 120);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "span", 121);
    \u0275\u0275text(27, "CPD Units");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 119)(29, "span", 120);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "span", 121);
    \u0275\u0275text(32, "Fee");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 119)(34, "span", 120);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "span", 121);
    \u0275\u0275text(37, "Max Slots");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(38, EventFormComponent_div_20_div_156_p_38_Template, 2, 1, "p", 122)(39, EventFormComponent_div_20_div_156_div_39_Template, 3, 1, "div", 123);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", ctx_r1.imagePreview);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.form.type || "Event");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.form.title);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(15, 11, ctx_r1.form.event_date, "MMM d, y"), "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.form.event_time || "TBD", "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.form.location || "TBD", "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.form.cpd_units || 0);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.form.fee > 0 ? "\u20B1" + ctx_r1.form.fee : "Free");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.form.max_slots || 0);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.form.description);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.form.speaker);
  }
}
function EventFormComponent_div_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 17)(1, "div", 18)(2, "div", 19)(3, "div", 20);
    \u0275\u0275element(4, "i", 21);
    \u0275\u0275elementStart(5, "h3");
    \u0275\u0275text(6, "Basic Information");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 22)(8, "label", 23);
    \u0275\u0275text(9, "Event Title ");
    \u0275\u0275elementStart(10, "span", 24);
    \u0275\u0275text(11, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "input", 25);
    \u0275\u0275twoWayListener("ngModelChange", function EventFormComponent_div_20_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.title, $event) || (ctx_r1.form.title = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 26)(14, "div", 22)(15, "label", 23);
    \u0275\u0275text(16, "Category / Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "select", 27);
    \u0275\u0275twoWayListener("ngModelChange", function EventFormComponent_div_20_Template_select_ngModelChange_17_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.type, $event) || (ctx_r1.form.type = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(18, "option", 28);
    \u0275\u0275text(19, "Seminar / Live Activity");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "option", 29);
    \u0275\u0275text(21, "Webinar / E-Learning");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "option", 30);
    \u0275\u0275text(23, "Workshop");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "option", 31);
    \u0275\u0275text(25, "Convention / Assembly");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "option", 32);
    \u0275\u0275text(27, "Ethics Seminar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "option", 33);
    \u0275\u0275text(29, "Medical Mission / Service");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "option", 34);
    \u0275\u0275text(31, "Research / Publication");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "option", 35);
    \u0275\u0275text(33, "Training Course");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(34, "div", 22)(35, "label", 23);
    \u0275\u0275text(36, "Speaker / Resource Person");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "input", 36);
    \u0275\u0275twoWayListener("ngModelChange", function EventFormComponent_div_20_Template_input_ngModelChange_37_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.speaker, $event) || (ctx_r1.form.speaker = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(38, "div", 22)(39, "label", 23);
    \u0275\u0275text(40, "Description ");
    \u0275\u0275elementStart(41, "span", 24);
    \u0275\u0275text(42, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "textarea", 37);
    \u0275\u0275twoWayListener("ngModelChange", function EventFormComponent_div_20_Template_textarea_ngModelChange_43_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.description, $event) || (ctx_r1.form.description = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "div", 38)(45, "label", 23);
    \u0275\u0275text(46, "Full Description / Details ");
    \u0275\u0275elementStart(47, "span", 39);
    \u0275\u0275text(48, "Shown in event detail view");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(49, "textarea", 40);
    \u0275\u0275twoWayListener("ngModelChange", function EventFormComponent_div_20_Template_textarea_ngModelChange_49_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.full_description, $event) || (ctx_r1.form.full_description = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(50, "div", 19)(51, "div", 20);
    \u0275\u0275element(52, "i", 41);
    \u0275\u0275elementStart(53, "h3");
    \u0275\u0275text(54, "Schedule & Location");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(55, "div", 42)(56, "div", 22)(57, "label", 23);
    \u0275\u0275text(58, "Date ");
    \u0275\u0275elementStart(59, "span", 24);
    \u0275\u0275text(60, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(61, EventFormComponent_div_20_div_61_Template, 7, 4, "div", 43)(62, EventFormComponent_div_20_input_62_Template, 1, 1, "input", 44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "div", 22)(64, "label", 23);
    \u0275\u0275text(65, "Time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "input", 45);
    \u0275\u0275twoWayListener("ngModelChange", function EventFormComponent_div_20_Template_input_ngModelChange_66_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.event_time, $event) || (ctx_r1.form.event_time = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(67, "div", 22)(68, "label", 23);
    \u0275\u0275text(69, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(70, "select", 27);
    \u0275\u0275twoWayListener("ngModelChange", function EventFormComponent_div_20_Template_select_ngModelChange_70_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.status, $event) || (ctx_r1.form.status = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(71, "option", 46);
    \u0275\u0275text(72, "Upcoming");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(73, "option", 47);
    \u0275\u0275text(74, "Ongoing");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(75, "option", 48);
    \u0275\u0275text(76, "Completed");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(77, "div", 26)(78, "div", 22)(79, "label", 23);
    \u0275\u0275text(80, "Venue / Location");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(81, "input", 49);
    \u0275\u0275twoWayListener("ngModelChange", function EventFormComponent_div_20_Template_input_ngModelChange_81_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.location, $event) || (ctx_r1.form.location = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(82, "div", 38)(83, "label", 23);
    \u0275\u0275text(84, "Organizer");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(85, "input", 50);
    \u0275\u0275twoWayListener("ngModelChange", function EventFormComponent_div_20_Template_input_ngModelChange_85_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.organizer, $event) || (ctx_r1.form.organizer = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(86, "div", 19)(87, "div", 20);
    \u0275\u0275element(88, "i", 51);
    \u0275\u0275elementStart(89, "h3");
    \u0275\u0275text(90, "CPD & Registration");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(91, "div", 52)(92, "div", 22)(93, "label", 23);
    \u0275\u0275text(94, "CPD Units ");
    \u0275\u0275elementStart(95, "span", 24);
    \u0275\u0275text(96, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(97, "input", 53);
    \u0275\u0275twoWayListener("ngModelChange", function EventFormComponent_div_20_Template_input_ngModelChange_97_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.cpd_units, $event) || (ctx_r1.form.cpd_units = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(98, "div", 22)(99, "label", 23);
    \u0275\u0275text(100, "Fee (\u20B1)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(101, "input", 54);
    \u0275\u0275twoWayListener("ngModelChange", function EventFormComponent_div_20_Template_input_ngModelChange_101_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.fee, $event) || (ctx_r1.form.fee = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(102, "div", 22)(103, "label", 23);
    \u0275\u0275text(104, "Max Slots ");
    \u0275\u0275elementStart(105, "span", 24);
    \u0275\u0275text(106, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(107, "input", 55);
    \u0275\u0275twoWayListener("ngModelChange", function EventFormComponent_div_20_Template_input_ngModelChange_107_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.max_slots, $event) || (ctx_r1.form.max_slots = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(108, "div", 56)(109, "label", 23);
    \u0275\u0275text(110, "Waitlist");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(111, "label", 57)(112, "input", 58);
    \u0275\u0275twoWayListener("ngModelChange", function EventFormComponent_div_20_Template_input_ngModelChange_112_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.waitlist_enabled, $event) || (ctx_r1.form.waitlist_enabled = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(113, "span", 59);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(114, "p", 60);
    \u0275\u0275text(115, "Auto-promote when slot opens");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(116, "div", 61)(117, "div", 62)(118, "span");
    \u0275\u0275element(119, "i", 63);
    \u0275\u0275text(120, " CPD Category Breakdown ");
    \u0275\u0275elementStart(121, "span", 64);
    \u0275\u0275text(122, "(optional)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(123, "button", 65);
    \u0275\u0275listener("click", function EventFormComponent_div_20_Template_button_click_123_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.addCpdBreakdown());
    });
    \u0275\u0275element(124, "i", 66);
    \u0275\u0275text(125, " Add Category ");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(126, EventFormComponent_div_20_div_126_Template, 2, 1, "div", 67)(127, EventFormComponent_div_20_div_127_Template, 2, 0, "div", 68);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(128, "div", 19)(129, "div", 20);
    \u0275\u0275element(130, "i", 69);
    \u0275\u0275elementStart(131, "h3");
    \u0275\u0275text(132, "Agenda / Schedule ");
    \u0275\u0275elementStart(133, "span", 64);
    \u0275\u0275text(134, "(optional)");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(135, "div", 61)(136, "div", 62)(137, "span");
    \u0275\u0275text(138, "Add time slots and activities");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(139, "button", 65);
    \u0275\u0275listener("click", function EventFormComponent_div_20_Template_button_click_139_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.addAgendaItem());
    });
    \u0275\u0275element(140, "i", 66);
    \u0275\u0275text(141, " Add Item ");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(142, EventFormComponent_div_20_div_142_Template, 2, 1, "div", 70)(143, EventFormComponent_div_20_div_143_Template, 2, 0, "div", 68);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(144, "div", 19)(145, "div", 20);
    \u0275\u0275element(146, "i", 71);
    \u0275\u0275elementStart(147, "h3");
    \u0275\u0275text(148, "Event Image ");
    \u0275\u0275elementStart(149, "span", 64);
    \u0275\u0275text(150, "(optional)");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(151, "div", 72);
    \u0275\u0275template(152, EventFormComponent_div_20_div_152_Template, 4, 1, "div", 73)(153, EventFormComponent_div_20_label_153_Template, 6, 0, "label", 74);
    \u0275\u0275elementStart(154, "input", 75);
    \u0275\u0275listener("change", function EventFormComponent_div_20_Template_input_change_154_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onImageSelect($event));
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(155, "div", 76);
    \u0275\u0275template(156, EventFormComponent_div_20_div_156_Template, 40, 14, "div", 77);
    \u0275\u0275elementStart(157, "div", 19)(158, "div", 20);
    \u0275\u0275element(159, "i", 78);
    \u0275\u0275elementStart(160, "h3");
    \u0275\u0275text(161, "Tips");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(162, "div", 79)(163, "div", 80);
    \u0275\u0275element(164, "i", 81);
    \u0275\u0275elementStart(165, "p");
    \u0275\u0275text(166, " Set ");
    \u0275\u0275elementStart(167, "strong");
    \u0275\u0275text(168, "Upcoming");
    \u0275\u0275elementEnd();
    \u0275\u0275text(169, " for future events so members can register early. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(170, "div", 80);
    \u0275\u0275element(171, "i", 81);
    \u0275\u0275elementStart(172, "p");
    \u0275\u0275text(173, " Enable ");
    \u0275\u0275elementStart(174, "strong");
    \u0275\u0275text(175, "Waitlist");
    \u0275\u0275elementEnd();
    \u0275\u0275text(176, " for popular events to auto-promote registered members. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(177, "div", 80);
    \u0275\u0275element(178, "i", 81);
    \u0275\u0275elementStart(179, "p");
    \u0275\u0275text(180, " Add a ");
    \u0275\u0275elementStart(181, "strong");
    \u0275\u0275text(182, "CPD breakdown");
    \u0275\u0275elementEnd();
    \u0275\u0275text(183, " for accurate category reporting to PRC. ");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.title);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.type);
    \u0275\u0275advance(20);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.speaker);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.description);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.full_description);
    \u0275\u0275advance(12);
    \u0275\u0275property("ngIf", ctx_r1.dateFromCalendar && ctx_r1.form.event_date);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.dateFromCalendar);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.event_time);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.status);
    \u0275\u0275advance(11);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.location);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.organizer);
    \u0275\u0275advance(12);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.cpd_units);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.fee);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.max_slots);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.waitlist_enabled);
    \u0275\u0275advance(14);
    \u0275\u0275property("ngIf", ctx_r1.cpdBreakdown.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.cpdBreakdown.length === 0);
    \u0275\u0275advance(15);
    \u0275\u0275property("ngIf", ctx_r1.agendaItems.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.agendaItems.length === 0);
    \u0275\u0275advance(9);
    \u0275\u0275property("ngIf", ctx_r1.imagePreview);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.imagePreview);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.form.title);
  }
}
function EventFormComponent_div_21_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 138);
    \u0275\u0275element(1, "i", 21);
    \u0275\u0275text(2, " Title, date and max slots are required. ");
    \u0275\u0275elementEnd();
  }
}
function EventFormComponent_div_21_span_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 139);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.isEdit ? "Save Changes" : "Publish Event", " ");
  }
}
function EventFormComponent_div_21_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 140);
    \u0275\u0275element(1, "i", 141);
    \u0275\u0275text(2, " Saving\u2026 ");
    \u0275\u0275elementEnd();
  }
}
function EventFormComponent_div_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 129)(1, "div", 130);
    \u0275\u0275template(2, EventFormComponent_div_21_div_2_Template, 3, 0, "div", 131);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 132)(4, "button", 133);
    \u0275\u0275listener("click", function EventFormComponent_div_21_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancel());
    });
    \u0275\u0275element(5, "i", 134);
    \u0275\u0275text(6, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 135);
    \u0275\u0275listener("click", function EventFormComponent_div_21_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.save());
    });
    \u0275\u0275template(8, EventFormComponent_div_21_span_8_Template, 3, 1, "span", 136)(9, EventFormComponent_div_21_span_9_Template, 3, 0, "span", 137);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", !ctx_r1.isValid);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.isSaving);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", !ctx_r1.isValid || ctx_r1.isSaving);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isSaving);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isSaving);
  }
}
var EventFormComponent = class _EventFormComponent {
  route;
  router;
  api;
  toast;
  http;
  isEdit = false;
  editId = null;
  isSaving = false;
  isLoading = false;
  showPreview = false;
  dateFromCalendar = false;
  form = this.blank();
  agendaItems = [];
  cpdBreakdown = [];
  imagePreview = null;
  imageFile = null;
  eventTypes = [
    "Seminar",
    "Webinar",
    "Workshop",
    "Convention",
    "Ethics",
    "Mission",
    "Research",
    "Training"
  ];
  constructor(route, router, api, toast, http) {
    this.route = route;
    this.router = router;
    this.api = api;
    this.toast = toast;
    this.http = http;
  }
  ngOnInit() {
    const dateParam = this.route.snapshot.queryParamMap.get("date");
    if (dateParam) {
      this.form.event_date = dateParam;
      this.dateFromCalendar = true;
    }
    const id = this.route.snapshot.paramMap.get("id");
    if (id && id !== "new") {
      this.isEdit = true;
      this.editId = +id;
      this.isLoading = true;
      this.api.get(`events/${this.editId}`).subscribe({
        next: (res) => {
          const evt = res.data ?? res;
          this.form = __spreadProps(__spreadValues({}, evt), {
            event_date: evt.event_date ? evt.event_date.slice(0, 10) : ""
          });
          this.agendaItems = evt.agenda_json ? JSON.parse(evt.agenda_json) : [];
          this.cpdBreakdown = evt.breakdown_json ? JSON.parse(evt.breakdown_json) : [];
          this.imagePreview = evt.image_url || null;
          this.isLoading = false;
        },
        error: () => {
          this.toast.show("Failed to load event", "danger");
          this.isLoading = false;
          this.router.navigate(["/admin/events"]);
        }
      });
    }
  }
  blank() {
    return {
      title: "",
      event_date: "",
      event_time: "",
      location: "",
      organizer: "Pampanga Medical Society",
      description: "",
      full_description: "",
      type: "Seminar",
      speaker: "",
      status: "upcoming",
      cpd_units: 1,
      fee: 0,
      max_slots: 50,
      waitlist_enabled: false
    };
  }
  get isValid() {
    return !!(this.form.title?.trim() && this.form.event_date && this.form.max_slots);
  }
  // ── Agenda ──
  addAgendaItem() {
    this.agendaItems.push({ time: "", activity: "" });
  }
  removeAgendaItem(i) {
    this.agendaItems.splice(i, 1);
  }
  // ── CPD Breakdown ──
  addCpdBreakdown() {
    this.cpdBreakdown.push({ category: "Live Activities", units: 0 });
  }
  removeCpdBreakdown(i) {
    this.cpdBreakdown.splice(i, 1);
  }
  // ── Image ──
  onImageSelect(event) {
    const file = event.target.files?.[0];
    if (!file)
      return;
    if (file.size > 4 * 1024 * 1024) {
      this.toast.show("Image must be under 4 MB", "warning");
      return;
    }
    this.imageFile = file;
    const reader = new FileReader();
    reader.onload = (e) => {
      this.imagePreview = e.target.result;
    };
    reader.readAsDataURL(file);
  }
  clearImage() {
    this.imagePreview = null;
    this.imageFile = null;
    this.form.image_url = "";
  }
  /** Upload the selected image file and return a Promise<url|null> */
  uploadImage() {
    if (!this.imageFile)
      return Promise.resolve(this.form.image_url || null);
    return new Promise((resolve, reject) => {
      const fd = new FormData();
      fd.append("image", this.imageFile);
      this.http.post(`${environment.apiUrl}/upload/event-image`, fd).subscribe({
        next: (res) => resolve(`${environment.apiBase}${res.url}`),
        error: (err) => reject(err)
      });
    });
  }
  save() {
    if (!this.isValid) {
      this.toast.show("Title, date and max slots are required", "danger");
      return;
    }
    this.isSaving = true;
    this.uploadImage().then((imageUrl) => {
      const payload = __spreadProps(__spreadValues({}, this.form), {
        agenda_json: this.agendaItems.length ? JSON.stringify(this.agendaItems) : null,
        breakdown_json: this.cpdBreakdown.length ? JSON.stringify(this.cpdBreakdown) : null,
        image_url: imageUrl
      });
      delete payload.id;
      delete payload.enrolled;
      delete payload.created_by;
      const obs = this.isEdit ? this.api.put(`events/${this.editId}`, payload) : this.api.post("events", payload);
      obs.subscribe({
        next: () => {
          this.toast.show(this.isEdit ? "Event updated" : "Event created", "success");
          this.router.navigate(["/admin/events"]);
        },
        error: (err) => {
          this.toast.show(err.error?.message || "Save failed", "danger");
          this.isSaving = false;
        }
      });
    }).catch((err) => {
      this.toast.show("Image upload failed \u2014 " + (err.error?.message || "try again"), "danger");
      this.isSaving = false;
    });
  }
  cancel() {
    this.router.navigate(["/admin/events"]);
  }
  static \u0275fac = function EventFormComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EventFormComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ApiService), \u0275\u0275directiveInject(ToastService), \u0275\u0275directiveInject(HttpClient));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EventFormComponent, selectors: [["app-event-form"]], decls: 22, vars: 6, consts: [[1, "form-page"], [1, "page-header"], [1, "breadcrumb"], [1, "back-btn", 3, "click"], [1, "bi", "bi-arrow-left"], [1, "breadcrumb-trail"], ["routerLink", "/admin/events", 1, "crumb-link"], [1, "bi", "bi-chevron-right", "crumb-sep"], [1, "crumb-current"], [1, "page-title-row"], [1, "page-icon-wrap"], [1, "bi", "bi-calendar-event-fill"], ["class", "loading-overlay", 4, "ngIf"], ["class", "form-layout", 4, "ngIf"], ["class", "action-bar", 4, "ngIf"], [1, "loading-overlay"], [1, "spinner-ring"], [1, "form-layout"], [1, "form-main"], [1, "form-card"], [1, "card-section-header"], [1, "bi", "bi-info-circle"], [1, "form-group"], [1, "form-label"], [1, "req"], ["type", "text", "placeholder", "e.g. Annual Medical Convention 2026", "maxlength", "200", 1, "form-input", 3, "ngModelChange", "ngModel"], [1, "form-row-2"], [1, "form-input", 3, "ngModelChange", "ngModel"], ["value", "Seminar"], ["value", "Webinar"], ["value", "Workshop"], ["value", "Convention"], ["value", "Ethics"], ["value", "Mission"], ["value", "Research"], ["value", "Training"], ["type", "text", "placeholder", "e.g. Dr. Juan dela Cruz, MD", 1, "form-input", 3, "ngModelChange", "ngModel"], ["rows", "3", "placeholder", "Brief overview of the event\u2026", 1, "form-textarea", 3, "ngModelChange", "ngModel"], [1, "form-group", 2, "padding-bottom", "20px"], [1, "label-hint"], ["rows", "5", "placeholder", "Detailed information, objectives, learning outcomes\u2026", 1, "form-textarea", "content-area", 3, "ngModelChange", "ngModel"], [1, "bi", "bi-calendar3"], [1, "form-row-3"], ["class", "cal-date-pill", 4, "ngIf"], ["type", "date", "class", "form-input", 3, "ngModel", "ngModelChange", 4, "ngIf"], ["type", "text", "placeholder", "e.g. 8:00 AM \u2013 5:00 PM", 1, "form-input", 3, "ngModelChange", "ngModel"], ["value", "upcoming"], ["value", "ongoing"], ["value", "completed"], ["type", "text", "placeholder", "e.g. SMX Convention Center or Online (Zoom)", 1, "form-input", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "e.g. Pampanga Medical Society", 1, "form-input", 3, "ngModelChange", "ngModel"], [1, "bi", "bi-mortarboard-fill"], [1, "form-row-4"], ["type", "number", "min", "0.5", "step", "0.5", 1, "form-input", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "0", "step", "0.01", "placeholder", "0 = Free", 1, "form-input", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "1", "placeholder", "e.g. 100", 1, "form-input", 3, "ngModelChange", "ngModel"], [1, "form-group", "toggle-group", 2, "padding-bottom", "20px"], [1, "toggle-switch"], ["type", "checkbox", 3, "ngModelChange", "ngModel"], [1, "slider"], [1, "form-hint"], [1, "sub-section"], [1, "sub-section-header"], [1, "bi", "bi-pie-chart-fill"], [1, "hint-text"], ["type", "button", 1, "btn-add-item", 3, "click"], [1, "bi", "bi-plus-circle"], ["class", "breakdown-list", 4, "ngIf"], ["class", "sub-empty", 4, "ngIf"], [1, "bi", "bi-list-check"], ["class", "agenda-list", 4, "ngIf"], [1, "bi", "bi-image-fill"], [1, "image-section"], ["class", "image-preview-box", 4, "ngIf"], ["class", "image-drop-zone", "for", "event-img-input", 4, "ngIf"], ["id", "event-img-input", "type", "file", "accept", "image/*", 2, "display", "none", 3, "change"], [1, "form-sidebar"], ["class", "form-card preview-card", 4, "ngIf"], [1, "bi", "bi-lightbulb"], [1, "tips-body"], [1, "tip-item"], [1, "bi", "bi-check-circle-fill"], [1, "cal-date-pill"], [1, "bi", "bi-calendar-check-fill"], [1, "cal-date-src"], ["type", "date", 1, "form-input", 3, "ngModelChange", "ngModel"], [1, "breakdown-list"], ["class", "breakdown-row", 4, "ngFor", "ngForOf"], [1, "breakdown-row"], [1, "form-input", "breakdown-cat", 3, "ngModelChange", "ngModel"], ["value", "Live Activities"], ["value", "E-Learning"], ["value", "Conventions"], ["value", "Medical Missions"], ["type", "number", "min", "0.5", "step", "0.5", "placeholder", "Units", 1, "form-input", "breakdown-units", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "btn-remove-item", 3, "click"], [1, "bi", "bi-x-lg"], [1, "sub-empty"], [1, "agenda-list"], ["class", "agenda-row", 4, "ngFor", "ngForOf"], [1, "agenda-row"], ["type", "text", "placeholder", "e.g. 8:00 AM", 1, "form-input", "agenda-time", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "e.g. Registration & Welcome Remarks", 1, "form-input", "agenda-act", 3, "ngModelChange", "ngModel"], [1, "image-preview-box"], ["alt", "Event image preview", 1, "img-preview", 3, "src"], ["type", "button", 1, "btn-clear-img", 3, "click"], [1, "bi", "bi-x-circle-fill"], ["for", "event-img-input", 1, "image-drop-zone"], [1, "bi", "bi-cloud-arrow-up-fill"], [1, "form-card", "preview-card"], [1, "bi", "bi-eye"], [1, "preview-event"], ["class", "preview-img-wrap", 4, "ngIf"], [1, "preview-type-badge"], [1, "preview-title"], [1, "preview-meta"], [1, "bi", "bi-clock"], [1, "bi", "bi-geo-alt"], [1, "preview-stats"], [1, "pstat"], [1, "pstat-val"], [1, "pstat-lbl"], ["class", "preview-desc", 4, "ngIf"], ["class", "preview-speaker", 4, "ngIf"], [1, "preview-img-wrap"], ["alt", "preview", 3, "src"], [1, "preview-desc"], [1, "preview-speaker"], [1, "bi", "bi-person-badge-fill"], [1, "action-bar"], [1, "action-bar-left"], ["class", "validity-status", 4, "ngIf"], [1, "action-bar-right"], [1, "btn-cancel", 3, "click", "disabled"], [1, "bi", "bi-x"], [1, "btn-save", 3, "click", "disabled"], [4, "ngIf"], ["class", "saving-spinner", 4, "ngIf"], [1, "validity-status"], [1, "bi", "bi-send-fill"], [1, "saving-spinner"], [1, "bi", "bi-arrow-repeat", "spin"]], template: function EventFormComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "button", 3);
      \u0275\u0275listener("click", function EventFormComponent_Template_button_click_3_listener() {
        return ctx.cancel();
      });
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "span", 5)(6, "a", 6);
      \u0275\u0275text(7, "Events");
      \u0275\u0275elementEnd();
      \u0275\u0275element(8, "i", 7);
      \u0275\u0275elementStart(9, "span", 8);
      \u0275\u0275text(10);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(11, "div", 9)(12, "div", 10);
      \u0275\u0275element(13, "i", 11);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "div")(15, "h1");
      \u0275\u0275text(16);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "p");
      \u0275\u0275text(18);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275template(19, EventFormComponent_div_19_Template, 4, 0, "div", 12)(20, EventFormComponent_div_20_Template, 184, 22, "div", 13)(21, EventFormComponent_div_21_Template, 10, 5, "div", 14);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate(ctx.isEdit ? "Edit Event" : "New Event");
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(ctx.isEdit ? "Edit Event" : "Create New Event");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", ctx.isEdit ? "Update event details and settings" : "Fill in the details to publish a new PMS event", " ");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, DatePipe, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, MaxLengthValidator, MinValidator, NgModel, RouterModule, RouterLink], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --danger: #DC2626;\n  --warning: #D97706;\n  --success: #16A34A;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --r: 12px;\n  --r-lg: 18px;\n  --t: 200ms ease;\n}\n.form-page[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 100vh;\n  background: var(--bg);\n  padding: 28px 32px 120px;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  box-sizing: border-box;\n  color: var(--text-dark);\n}\n@media (max-width: 768px) {\n  .form-page[_ngcontent-%COMP%] {\n    padding: 16px 16px 100px;\n  }\n}\n.page-header[_ngcontent-%COMP%] {\n  margin-bottom: 28px;\n}\n.breadcrumb[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 16px;\n}\n.back-btn[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  cursor: pointer;\n  color: var(--text-medium);\n  transition: var(--t);\n  font-size: 16px;\n}\n.back-btn[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.breadcrumb-trail[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 13px;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-link[_ngcontent-%COMP%] {\n  color: var(--accent);\n  text-decoration: none;\n  font-weight: 600;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-link[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-sep[_ngcontent-%COMP%] {\n  color: var(--text-muted);\n  font-size: 11px;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-current[_ngcontent-%COMP%] {\n  color: var(--text-medium);\n  font-weight: 700;\n}\n.page-title-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 16px;\n}\n.page-icon-wrap[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: white;\n  flex-shrink: 0;\n  box-shadow: var(--shadow-sm);\n}\n.page-title-row[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 4px;\n}\n.page-title-row[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-medium);\n  margin: 0;\n}\n.loading-overlay[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 80px;\n  gap: 16px;\n  color: var(--text-muted);\n}\n.spinner-ring[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border: 3px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n.loading-overlay[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n.form-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 320px;\n  gap: 24px;\n  align-items: start;\n}\n@media (max-width: 1100px) {\n  .form-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.form-main[_ngcontent-%COMP%], \n.form-sidebar[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.form-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.form-card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.card-section-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 14px 20px;\n  border-bottom: 1px solid var(--border);\n  background:\n    linear-gradient(\n      90deg,\n      var(--bg) 0%,\n      var(--card) 100%);\n}\n.card-section-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 18px;\n}\n.card-section-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n  flex: 1;\n}\n.form-group[_ngcontent-%COMP%] {\n  padding: 16px 20px 0;\n}\n.form-group[_ngcontent-%COMP%]:last-of-type {\n  padding-bottom: 20px;\n}\n.form-row-2[_ngcontent-%COMP%], \n.form-row-3[_ngcontent-%COMP%], \n.form-row-4[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 0 20px;\n  padding: 0;\n}\n.form-row-2[_ngcontent-%COMP%] {\n  grid-template-columns: 1fr 1fr;\n}\n.form-row-3[_ngcontent-%COMP%] {\n  grid-template-columns: 1fr 1fr 1fr;\n}\n.form-row-4[_ngcontent-%COMP%] {\n  grid-template-columns: 1fr 1fr 1fr 1fr;\n}\n@media (max-width: 800px) {\n  .form-row-2[_ngcontent-%COMP%], \n   .form-row-3[_ngcontent-%COMP%], \n   .form-row-4[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 0;\n  }\n}\n.form-row-2[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%], \n.form-row-3[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%], \n.form-row-4[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  padding-top: 16px;\n}\n.form-label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n  margin-bottom: 8px;\n}\n.form-label[_ngcontent-%COMP%]   .req[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.form-label[_ngcontent-%COMP%]   .label-hint[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 400;\n  text-transform: none;\n  letter-spacing: 0;\n  color: var(--text-muted);\n}\n.form-input[_ngcontent-%COMP%], \n.form-textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 10px 14px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  background: var(--bg);\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n  font-family: inherit;\n  transition: var(--t);\n  box-sizing: border-box;\n  resize: vertical;\n}\n.form-input[_ngcontent-%COMP%]:focus, \n.form-textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--accent);\n  background: var(--card);\n  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.1);\n}\n.form-input[_ngcontent-%COMP%]::placeholder, \n.form-textarea[_ngcontent-%COMP%]::placeholder {\n  color: var(--text-muted);\n  font-weight: 400;\n}\n.form-textarea[_ngcontent-%COMP%] {\n  line-height: 1.6;\n}\n.content-area[_ngcontent-%COMP%] {\n  min-height: 120px;\n}\n.form-hint[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-muted);\n  margin: 4px 0 0;\n}\n.hint-text[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 400;\n  color: var(--text-muted);\n}\n.toggle-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.toggle-switch[_ngcontent-%COMP%] {\n  position: relative;\n  width: 44px;\n  height: 24px;\n  flex-shrink: 0;\n}\n.toggle-switch[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n.toggle-switch[_ngcontent-%COMP%]   .slider[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  background: var(--border);\n  border-radius: 24px;\n  cursor: pointer;\n  transition: var(--t);\n}\n.toggle-switch[_ngcontent-%COMP%]   .slider[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  width: 18px;\n  height: 18px;\n  left: 3px;\n  top: 3px;\n  background: white;\n  border-radius: 50%;\n  transition: var(--t);\n}\n.toggle-switch[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:checked    + .slider[_ngcontent-%COMP%] {\n  background: var(--accent);\n}\n.toggle-switch[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:checked    + .slider[_ngcontent-%COMP%]::before {\n  transform: translateX(20px);\n}\n.sub-section[_ngcontent-%COMP%] {\n  padding: 12px 20px 20px;\n}\n.sub-section-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 12px;\n  font-size: 13px;\n  color: var(--text-medium);\n  flex-wrap: wrap;\n  gap: 10px;\n}\n.sub-section-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  margin-right: 6px;\n}\n.btn-add-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 6px 12px;\n  background: var(--accent-light);\n  border: 1px solid var(--accent);\n  border-radius: var(--r);\n  color: var(--primary);\n  font-size: 12px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-add-item[_ngcontent-%COMP%]:hover {\n  background: var(--accent);\n  color: white;\n  border-color: var(--accent);\n}\n.breakdown-list[_ngcontent-%COMP%], \n.agenda-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.breakdown-row[_ngcontent-%COMP%], \n.agenda-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  align-items: center;\n  flex-wrap: wrap;\n}\n.breakdown-row[_ngcontent-%COMP%]   .breakdown-cat[_ngcontent-%COMP%] {\n  flex: 2;\n  min-width: 140px;\n}\n.breakdown-row[_ngcontent-%COMP%]   .breakdown-units[_ngcontent-%COMP%] {\n  flex: 0 0 80px;\n}\n.agenda-row[_ngcontent-%COMP%]   .agenda-time[_ngcontent-%COMP%] {\n  flex: 0 0 110px;\n}\n.agenda-row[_ngcontent-%COMP%]   .agenda-act[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 120px;\n}\n.btn-remove-item[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: none;\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  color: var(--text-muted);\n  cursor: pointer;\n  transition: var(--t);\n  font-size: 12px;\n}\n.btn-remove-item[_ngcontent-%COMP%]:hover {\n  border-color: var(--danger);\n  color: var(--danger);\n  background: #FFF5F5;\n}\n.sub-empty[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-muted);\n  font-style: italic;\n  padding: 8px 0;\n  text-align: center;\n}\n.image-section[_ngcontent-%COMP%] {\n  padding: 16px 20px 20px;\n}\n.image-preview-box[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-block;\n}\n.image-preview-box[_ngcontent-%COMP%]   .img-preview[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 400px;\n  border-radius: var(--r);\n  border: 2px solid var(--border);\n  display: block;\n}\n.image-preview-box[_ngcontent-%COMP%]   .btn-clear-img[_ngcontent-%COMP%] {\n  position: absolute;\n  top: -10px;\n  right: -10px;\n  width: 28px;\n  height: 28px;\n  background: white;\n  border: 1px solid var(--border);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  color: var(--danger);\n  font-size: 16px;\n  transition: var(--t);\n}\n.image-preview-box[_ngcontent-%COMP%]   .btn-clear-img[_ngcontent-%COMP%]:hover {\n  background: var(--danger);\n  color: white;\n}\n.image-drop-zone[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 40px 20px;\n  border: 2px dashed var(--border);\n  border-radius: var(--r);\n  cursor: pointer;\n  transition: var(--t);\n  text-align: center;\n}\n.image-drop-zone[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 32px;\n  color: var(--text-muted);\n}\n.image-drop-zone[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--text-medium);\n  font-weight: 600;\n}\n.image-drop-zone[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-muted);\n}\n.image-drop-zone[_ngcontent-%COMP%]:hover {\n  border-color: var(--accent);\n  background: var(--accent-light);\n}\n.image-drop-zone[_ngcontent-%COMP%]:hover   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n}\n.preview-card[_ngcontent-%COMP%]   .card-section-header[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #FFFBEB,\n      var(--card));\n}\n.preview-event[_ngcontent-%COMP%] {\n  padding: 16px 20px;\n}\n.preview-img-wrap[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n}\n.preview-img-wrap[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  border-radius: var(--r);\n  object-fit: cover;\n  max-height: 120px;\n}\n.preview-type-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  font-size: 10px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  background: #DBEAFE;\n  color: #1D4ED8;\n  margin-bottom: 8px;\n}\n.preview-title[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 8px;\n  line-height: 1.4;\n}\n.preview-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  font-size: 11px;\n  color: var(--text-medium);\n  margin-bottom: 10px;\n}\n.preview-meta[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 4px;\n  color: var(--accent);\n}\n.preview-stats[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  margin-bottom: 10px;\n  flex-wrap: wrap;\n}\n.preview-stats[_ngcontent-%COMP%]   .pstat[_ngcontent-%COMP%] {\n  flex: 1;\n  text-align: center;\n  background: var(--bg);\n  border-radius: var(--r);\n  padding: 8px 4px;\n}\n.preview-stats[_ngcontent-%COMP%]   .pstat[_ngcontent-%COMP%]   .pstat-val[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--primary);\n}\n.preview-stats[_ngcontent-%COMP%]   .pstat[_ngcontent-%COMP%]   .pstat-lbl[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: var(--text-medium);\n}\n.preview-desc[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-medium);\n  font-style: italic;\n  line-height: 1.5;\n  margin: 8px 0 0;\n}\n.preview-speaker[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-medium);\n  margin-top: 8px;\n}\n.preview-speaker[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 4px;\n  color: var(--accent);\n}\n.tips-body[_ngcontent-%COMP%] {\n  padding: 16px 20px 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.tip-item[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n}\n.tip-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 14px;\n  flex-shrink: 0;\n  margin-top: 1px;\n}\n.tip-item[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-medium);\n  margin: 0;\n  line-height: 1.5;\n}\n.cal-date-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 16px;\n  background: var(--accent-light);\n  border: 1px solid rgba(46, 125, 107, 0.25);\n  border-radius: 10px;\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--primary);\n}\n.cal-date-pill[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n.cal-date-pill[_ngcontent-%COMP%]   .cal-date-src[_ngcontent-%COMP%] {\n  margin-left: 6px;\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-muted);\n  padding: 2px 8px;\n  background: rgba(46, 125, 107, 0.1);\n  border-radius: 20px;\n}\n.action-bar[_ngcontent-%COMP%] {\n  position: fixed;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  z-index: 100;\n  background: var(--card);\n  border-top: 1px solid var(--border);\n  padding: 16px 32px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.07);\n}\n@media (max-width: 768px) {\n  .action-bar[_ngcontent-%COMP%] {\n    flex-direction: column;\n    gap: 12px;\n    padding: 12px 16px;\n  }\n}\n.action-bar-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n.action-bar-right[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n}\n.validity-status[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  color: var(--text-muted);\n}\n.validity-status[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--warning);\n  font-size: 14px;\n}\n.btn-cancel[_ngcontent-%COMP%], \n.btn-save[_ngcontent-%COMP%] {\n  padding: 11px 24px;\n  border-radius: 10px;\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  transition: var(--t);\n  border: none;\n}\n.btn-cancel[_ngcontent-%COMP%]:disabled, \n.btn-save[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n  transform: none !important;\n}\n.btn-cancel[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-medium);\n}\n.btn-cancel[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: var(--danger);\n  color: var(--danger);\n  background: #FFF5F5;\n}\n.btn-save[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  box-shadow: 0 2px 8px rgba(20, 54, 45, 0.3);\n}\n.btn-save[_ngcontent-%COMP%]:hover:not(:disabled) {\n  transform: translateY(-1px);\n  box-shadow: 0 4px 16px rgba(20, 54, 45, 0.35);\n}\n.saving-spinner[_ngcontent-%COMP%]   .spin[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n  display: inline-block;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=event-form.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EventFormComponent, [{
    type: Component,
    args: [{ selector: "app-event-form", standalone: true, imports: [CommonModule, FormsModule, RouterModule], template: '<div class="form-page">\n  <!-- Page Header -->\n  <div class="page-header">\n    <div class="breadcrumb">\n      <button class="back-btn" (click)="cancel()">\n        <i class="bi bi-arrow-left"></i>\n      </button>\n      <span class="breadcrumb-trail">\n        <a routerLink="/admin/events" class="crumb-link">Events</a>\n        <i class="bi bi-chevron-right crumb-sep"></i>\n        <span class="crumb-current">{{\n          isEdit ? "Edit Event" : "New Event"\n        }}</span>\n      </span>\n    </div>\n    <div class="page-title-row">\n      <div class="page-icon-wrap">\n        <i class="bi bi-calendar-event-fill"></i>\n      </div>\n      <div>\n        <h1>{{ isEdit ? "Edit Event" : "Create New Event" }}</h1>\n        <p>\n          {{\n            isEdit\n              ? "Update event details and settings"\n              : "Fill in the details to publish a new PMS event"\n          }}\n        </p>\n      </div>\n    </div>\n  </div>\n\n  <!-- Loading -->\n  <div class="loading-overlay" *ngIf="isLoading">\n    <div class="spinner-ring"></div>\n    <p>Loading event\u2026</p>\n  </div>\n\n  <!-- Form Layout -->\n  <div class="form-layout" *ngIf="!isLoading">\n    <!-- MAIN COLUMN -->\n    <div class="form-main">\n      <!-- Basic Info -->\n      <div class="form-card">\n        <div class="card-section-header">\n          <i class="bi bi-info-circle"></i>\n          <h3>Basic Information</h3>\n        </div>\n\n        <div class="form-group">\n          <label class="form-label"\n            >Event Title <span class="req">*</span></label\n          >\n          <input\n            type="text"\n            class="form-input"\n            [(ngModel)]="form.title"\n            placeholder="e.g. Annual Medical Convention 2026"\n            maxlength="200"\n          />\n        </div>\n\n        <div class="form-row-2">\n          <div class="form-group">\n            <label class="form-label">Category / Type</label>\n            <select class="form-input" [(ngModel)]="form.type">\n              <option value="Seminar">Seminar / Live Activity</option>\n              <option value="Webinar">Webinar / E-Learning</option>\n              <option value="Workshop">Workshop</option>\n              <option value="Convention">Convention / Assembly</option>\n              <option value="Ethics">Ethics Seminar</option>\n              <option value="Mission">Medical Mission / Service</option>\n              <option value="Research">Research / Publication</option>\n              <option value="Training">Training Course</option>\n            </select>\n          </div>\n          <div class="form-group">\n            <label class="form-label">Speaker / Resource Person</label>\n            <input\n              type="text"\n              class="form-input"\n              [(ngModel)]="form.speaker"\n              placeholder="e.g. Dr. Juan dela Cruz, MD"\n            />\n          </div>\n        </div>\n\n        <div class="form-group">\n          <label class="form-label"\n            >Description <span class="req">*</span></label\n          >\n          <textarea\n            class="form-textarea"\n            [(ngModel)]="form.description"\n            rows="3"\n            placeholder="Brief overview of the event\u2026"\n          ></textarea>\n        </div>\n\n        <div class="form-group" style="padding-bottom: 20px">\n          <label class="form-label"\n            >Full Description / Details\n            <span class="label-hint">Shown in event detail view</span>\n          </label>\n          <textarea\n            class="form-textarea content-area"\n            [(ngModel)]="form.full_description"\n            rows="5"\n            placeholder="Detailed information, objectives, learning outcomes\u2026"\n          ></textarea>\n        </div>\n      </div>\n\n      <!-- Schedule & Location -->\n      <div class="form-card">\n        <div class="card-section-header">\n          <i class="bi bi-calendar3"></i>\n          <h3>Schedule &amp; Location</h3>\n        </div>\n\n        <div class="form-row-3">\n          <div class="form-group">\n            <label class="form-label">Date <span class="req">*</span></label>\n\n            <!-- From calendar click \u2192 read-only pill -->\n            <div\n              class="cal-date-pill"\n              *ngIf="dateFromCalendar && form.event_date"\n            >\n              <i class="bi bi-calendar-check-fill"></i>\n              <span>{{ form.event_date | date: "EEEE, MMMM d, y" }}</span>\n              <span class="cal-date-src">Selected from calendar</span>\n            </div>\n\n            <!-- Edit mode or navigated directly \u2192 keep the picker -->\n            <input\n              *ngIf="!dateFromCalendar"\n              type="date"\n              class="form-input"\n              [(ngModel)]="form.event_date"\n            />\n          </div>\n          <div class="form-group">\n            <label class="form-label">Time</label>\n            <input\n              type="text"\n              class="form-input"\n              [(ngModel)]="form.event_time"\n              placeholder="e.g. 8:00 AM \u2013 5:00 PM"\n            />\n          </div>\n          <div class="form-group">\n            <label class="form-label">Status</label>\n            <select class="form-input" [(ngModel)]="form.status">\n              <option value="upcoming">Upcoming</option>\n              <option value="ongoing">Ongoing</option>\n              <option value="completed">Completed</option>\n            </select>\n          </div>\n        </div>\n\n        <div class="form-row-2">\n          <div class="form-group">\n            <label class="form-label">Venue / Location</label>\n            <input\n              type="text"\n              class="form-input"\n              [(ngModel)]="form.location"\n              placeholder="e.g. SMX Convention Center or Online (Zoom)"\n            />\n          </div>\n          <div class="form-group" style="padding-bottom: 20px">\n            <label class="form-label">Organizer</label>\n            <input\n              type="text"\n              class="form-input"\n              [(ngModel)]="form.organizer"\n              placeholder="e.g. Pampanga Medical Society"\n            />\n          </div>\n        </div>\n      </div>\n\n      <!-- CPD & Registration -->\n      <div class="form-card">\n        <div class="card-section-header">\n          <i class="bi bi-mortarboard-fill"></i>\n          <h3>CPD &amp; Registration</h3>\n        </div>\n\n        <div class="form-row-4">\n          <div class="form-group">\n            <label class="form-label"\n              >CPD Units <span class="req">*</span></label\n            >\n            <input\n              type="number"\n              class="form-input"\n              [(ngModel)]="form.cpd_units"\n              min="0.5"\n              step="0.5"\n            />\n          </div>\n          <div class="form-group">\n            <label class="form-label">Fee (\u20B1)</label>\n            <input\n              type="number"\n              class="form-input"\n              [(ngModel)]="form.fee"\n              min="0"\n              step="0.01"\n              placeholder="0 = Free"\n            />\n          </div>\n          <div class="form-group">\n            <label class="form-label"\n              >Max Slots <span class="req">*</span></label\n            >\n            <input\n              type="number"\n              class="form-input"\n              [(ngModel)]="form.max_slots"\n              min="1"\n              placeholder="e.g. 100"\n            />\n          </div>\n          <div class="form-group toggle-group" style="padding-bottom: 20px">\n            <label class="form-label">Waitlist</label>\n            <label class="toggle-switch">\n              <input type="checkbox" [(ngModel)]="form.waitlist_enabled" />\n              <span class="slider"></span>\n            </label>\n            <p class="form-hint">Auto-promote when slot opens</p>\n          </div>\n        </div>\n\n        <!-- CPD Breakdown -->\n        <div class="sub-section">\n          <div class="sub-section-header">\n            <span\n              ><i class="bi bi-pie-chart-fill"></i> CPD Category Breakdown\n              <span class="hint-text">(optional)</span></span\n            >\n            <button\n              type="button"\n              class="btn-add-item"\n              (click)="addCpdBreakdown()"\n            >\n              <i class="bi bi-plus-circle"></i> Add Category\n            </button>\n          </div>\n          <div class="breakdown-list" *ngIf="cpdBreakdown.length > 0">\n            <div\n              class="breakdown-row"\n              *ngFor="let item of cpdBreakdown; let i = index"\n            >\n              <select\n                class="form-input breakdown-cat"\n                [(ngModel)]="item.category"\n              >\n                <option value="Live Activities">\n                  Live Activities / Seminars\n                </option>\n                <option value="E-Learning">Webinars / E-Learning</option>\n                <option value="Conventions">Conventions / Assemblies</option>\n                <option value="Medical Missions">\n                  Medical Missions / Service\n                </option>\n                <option value="Ethics">Ethics</option>\n                <option value="Research">Research / Publication</option>\n              </select>\n              <input\n                type="number"\n                class="form-input breakdown-units"\n                [(ngModel)]="item.units"\n                min="0.5"\n                step="0.5"\n                placeholder="Units"\n              />\n              <button\n                type="button"\n                class="btn-remove-item"\n                (click)="removeCpdBreakdown(i)"\n              >\n                <i class="bi bi-x-lg"></i>\n              </button>\n            </div>\n          </div>\n          <div class="sub-empty" *ngIf="cpdBreakdown.length === 0">\n            No breakdown added \u2014 event will use total CPD units only\n          </div>\n        </div>\n      </div>\n\n      <!-- Agenda -->\n      <div class="form-card">\n        <div class="card-section-header">\n          <i class="bi bi-list-check"></i>\n          <h3>Agenda / Schedule <span class="hint-text">(optional)</span></h3>\n        </div>\n\n        <div class="sub-section">\n          <div class="sub-section-header">\n            <span>Add time slots and activities</span>\n            <button\n              type="button"\n              class="btn-add-item"\n              (click)="addAgendaItem()"\n            >\n              <i class="bi bi-plus-circle"></i> Add Item\n            </button>\n          </div>\n          <div class="agenda-list" *ngIf="agendaItems.length > 0">\n            <div\n              class="agenda-row"\n              *ngFor="let item of agendaItems; let i = index"\n            >\n              <input\n                type="text"\n                class="form-input agenda-time"\n                [(ngModel)]="item.time"\n                placeholder="e.g. 8:00 AM"\n              />\n              <input\n                type="text"\n                class="form-input agenda-act"\n                [(ngModel)]="item.activity"\n                placeholder="e.g. Registration & Welcome Remarks"\n              />\n              <button\n                type="button"\n                class="btn-remove-item"\n                (click)="removeAgendaItem(i)"\n              >\n                <i class="bi bi-x-lg"></i>\n              </button>\n            </div>\n          </div>\n          <div class="sub-empty" *ngIf="agendaItems.length === 0">\n            No agenda items yet \u2014 members will see the event description\n          </div>\n        </div>\n      </div>\n\n      <!-- Event Image -->\n      <div class="form-card">\n        <div class="card-section-header">\n          <i class="bi bi-image-fill"></i>\n          <h3>Event Image <span class="hint-text">(optional)</span></h3>\n        </div>\n\n        <div class="image-section">\n          <div class="image-preview-box" *ngIf="imagePreview">\n            <img\n              [src]="imagePreview"\n              alt="Event image preview"\n              class="img-preview"\n            />\n            <button type="button" class="btn-clear-img" (click)="clearImage()">\n              <i class="bi bi-x-circle-fill"></i>\n            </button>\n          </div>\n          <label\n            class="image-drop-zone"\n            *ngIf="!imagePreview"\n            for="event-img-input"\n          >\n            <i class="bi bi-cloud-arrow-up-fill"></i>\n            <span>Click to upload or drag &amp; drop</span>\n            <small>PNG, JPG, WEBP \u2014 max 2 MB</small>\n          </label>\n          <input\n            id="event-img-input"\n            type="file"\n            accept="image/*"\n            style="display: none"\n            (change)="onImageSelect($event)"\n          />\n        </div>\n      </div>\n    </div>\n\n    <!-- SIDEBAR -->\n    <div class="form-sidebar">\n      <!-- Quick Preview Card -->\n      <div class="form-card preview-card" *ngIf="form.title">\n        <div class="card-section-header">\n          <i class="bi bi-eye"></i>\n          <h3>Quick Preview</h3>\n        </div>\n        <div class="preview-event">\n          <div *ngIf="imagePreview" class="preview-img-wrap">\n            <img [src]="imagePreview" alt="preview" />\n          </div>\n          <div class="preview-type-badge">{{ form.type || "Event" }}</div>\n          <h4 class="preview-title">{{ form.title }}</h4>\n          <div class="preview-meta">\n            <span\n              ><i class="bi bi-calendar3"></i>\n              {{ form.event_date | date: "MMM d, y" }}</span\n            >\n            <span\n              ><i class="bi bi-clock"></i> {{ form.event_time || "TBD" }}</span\n            >\n            <span\n              ><i class="bi bi-geo-alt"></i> {{ form.location || "TBD" }}</span\n            >\n          </div>\n          <div class="preview-stats">\n            <div class="pstat">\n              <span class="pstat-val">{{ form.cpd_units || 0 }}</span>\n              <span class="pstat-lbl">CPD Units</span>\n            </div>\n            <div class="pstat">\n              <span class="pstat-val">{{\n                form.fee > 0 ? "\u20B1" + form.fee : "Free"\n              }}</span>\n              <span class="pstat-lbl">Fee</span>\n            </div>\n            <div class="pstat">\n              <span class="pstat-val">{{ form.max_slots || 0 }}</span>\n              <span class="pstat-lbl">Max Slots</span>\n            </div>\n          </div>\n          <p class="preview-desc" *ngIf="form.description">\n            {{ form.description }}\n          </p>\n          <div class="preview-speaker" *ngIf="form.speaker">\n            <i class="bi bi-person-badge-fill"></i> {{ form.speaker }}\n          </div>\n        </div>\n      </div>\n\n      <!-- Status helper card -->\n      <div class="form-card">\n        <div class="card-section-header">\n          <i class="bi bi-lightbulb"></i>\n          <h3>Tips</h3>\n        </div>\n        <div class="tips-body">\n          <div class="tip-item">\n            <i class="bi bi-check-circle-fill"></i>\n            <p>\n              Set <strong>Upcoming</strong> for future events so members can\n              register early.\n            </p>\n          </div>\n          <div class="tip-item">\n            <i class="bi bi-check-circle-fill"></i>\n            <p>\n              Enable <strong>Waitlist</strong> for popular events to\n              auto-promote registered members.\n            </p>\n          </div>\n          <div class="tip-item">\n            <i class="bi bi-check-circle-fill"></i>\n            <p>\n              Add a <strong>CPD breakdown</strong> for accurate category\n              reporting to PRC.\n            </p>\n          </div>\n        </div>\n      </div>\n    </div>\n  </div>\n\n  <!-- Bottom Action Bar -->\n  <div class="action-bar" *ngIf="!isLoading">\n    <div class="action-bar-left">\n      <div class="validity-status" *ngIf="!isValid">\n        <i class="bi bi-info-circle"></i>\n        Title, date and max slots are required.\n      </div>\n    </div>\n    <div class="action-bar-right">\n      <button class="btn-cancel" (click)="cancel()" [disabled]="isSaving">\n        <i class="bi bi-x"></i> Cancel\n      </button>\n      <button\n        class="btn-save"\n        (click)="save()"\n        [disabled]="!isValid || isSaving"\n      >\n        <span *ngIf="!isSaving">\n          <i class="bi bi-send-fill"></i>\n          {{ isEdit ? "Save Changes" : "Publish Event" }}\n        </span>\n        <span *ngIf="isSaving" class="saving-spinner">\n          <i class="bi bi-arrow-repeat spin"></i> Saving\u2026\n        </span>\n      </button>\n    </div>\n  </div>\n</div>\n', styles: ['/* src/app/pages/admin/events/event-form/event-form.component.scss */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --danger: #DC2626;\n  --warning: #D97706;\n  --success: #16A34A;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --r: 12px;\n  --r-lg: 18px;\n  --t: 200ms ease;\n}\n.form-page {\n  width: 100%;\n  min-height: 100vh;\n  background: var(--bg);\n  padding: 28px 32px 120px;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  box-sizing: border-box;\n  color: var(--text-dark);\n}\n@media (max-width: 768px) {\n  .form-page {\n    padding: 16px 16px 100px;\n  }\n}\n.page-header {\n  margin-bottom: 28px;\n}\n.breadcrumb {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 16px;\n}\n.back-btn {\n  width: 36px;\n  height: 36px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  cursor: pointer;\n  color: var(--text-medium);\n  transition: var(--t);\n  font-size: 16px;\n}\n.back-btn:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.breadcrumb-trail {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 13px;\n}\n.breadcrumb-trail .crumb-link {\n  color: var(--accent);\n  text-decoration: none;\n  font-weight: 600;\n}\n.breadcrumb-trail .crumb-link:hover {\n  text-decoration: underline;\n}\n.breadcrumb-trail .crumb-sep {\n  color: var(--text-muted);\n  font-size: 11px;\n}\n.breadcrumb-trail .crumb-current {\n  color: var(--text-medium);\n  font-weight: 700;\n}\n.page-title-row {\n  display: flex;\n  align-items: flex-start;\n  gap: 16px;\n}\n.page-icon-wrap {\n  width: 52px;\n  height: 52px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: white;\n  flex-shrink: 0;\n  box-shadow: var(--shadow-sm);\n}\n.page-title-row h1 {\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 4px;\n}\n.page-title-row p {\n  font-size: 13px;\n  color: var(--text-medium);\n  margin: 0;\n}\n.loading-overlay {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 80px;\n  gap: 16px;\n  color: var(--text-muted);\n}\n.spinner-ring {\n  width: 40px;\n  height: 40px;\n  border: 3px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n}\n.loading-overlay p {\n  font-size: 14px;\n}\n.form-layout {\n  display: grid;\n  grid-template-columns: 1fr 320px;\n  gap: 24px;\n  align-items: start;\n}\n@media (max-width: 1100px) {\n  .form-layout {\n    grid-template-columns: 1fr;\n  }\n}\n.form-main,\n.form-sidebar {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.form-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.form-card:hover {\n  box-shadow: var(--shadow-md);\n}\n.card-section-header {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 14px 20px;\n  border-bottom: 1px solid var(--border);\n  background:\n    linear-gradient(\n      90deg,\n      var(--bg) 0%,\n      var(--card) 100%);\n}\n.card-section-header i {\n  color: var(--accent);\n  font-size: 18px;\n}\n.card-section-header h3 {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n  flex: 1;\n}\n.form-group {\n  padding: 16px 20px 0;\n}\n.form-group:last-of-type {\n  padding-bottom: 20px;\n}\n.form-row-2,\n.form-row-3,\n.form-row-4 {\n  display: grid;\n  gap: 0 20px;\n  padding: 0;\n}\n.form-row-2 {\n  grid-template-columns: 1fr 1fr;\n}\n.form-row-3 {\n  grid-template-columns: 1fr 1fr 1fr;\n}\n.form-row-4 {\n  grid-template-columns: 1fr 1fr 1fr 1fr;\n}\n@media (max-width: 800px) {\n  .form-row-2,\n  .form-row-3,\n  .form-row-4 {\n    grid-template-columns: 1fr;\n    gap: 0;\n  }\n}\n.form-row-2 .form-group,\n.form-row-3 .form-group,\n.form-row-4 .form-group {\n  padding-top: 16px;\n}\n.form-label {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n  margin-bottom: 8px;\n}\n.form-label .req {\n  color: var(--danger);\n}\n.form-label .label-hint {\n  font-size: 11px;\n  font-weight: 400;\n  text-transform: none;\n  letter-spacing: 0;\n  color: var(--text-muted);\n}\n.form-input,\n.form-textarea {\n  width: 100%;\n  padding: 10px 14px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  background: var(--bg);\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n  font-family: inherit;\n  transition: var(--t);\n  box-sizing: border-box;\n  resize: vertical;\n}\n.form-input:focus,\n.form-textarea:focus {\n  outline: none;\n  border-color: var(--accent);\n  background: var(--card);\n  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.1);\n}\n.form-input::placeholder,\n.form-textarea::placeholder {\n  color: var(--text-muted);\n  font-weight: 400;\n}\n.form-textarea {\n  line-height: 1.6;\n}\n.content-area {\n  min-height: 120px;\n}\n.form-hint {\n  font-size: 11px;\n  color: var(--text-muted);\n  margin: 4px 0 0;\n}\n.hint-text {\n  font-size: 11px;\n  font-weight: 400;\n  color: var(--text-muted);\n}\n.toggle-group {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.toggle-switch {\n  position: relative;\n  width: 44px;\n  height: 24px;\n  flex-shrink: 0;\n}\n.toggle-switch input {\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n.toggle-switch .slider {\n  position: absolute;\n  inset: 0;\n  background: var(--border);\n  border-radius: 24px;\n  cursor: pointer;\n  transition: var(--t);\n}\n.toggle-switch .slider::before {\n  content: "";\n  position: absolute;\n  width: 18px;\n  height: 18px;\n  left: 3px;\n  top: 3px;\n  background: white;\n  border-radius: 50%;\n  transition: var(--t);\n}\n.toggle-switch input:checked + .slider {\n  background: var(--accent);\n}\n.toggle-switch input:checked + .slider::before {\n  transform: translateX(20px);\n}\n.sub-section {\n  padding: 12px 20px 20px;\n}\n.sub-section-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 12px;\n  font-size: 13px;\n  color: var(--text-medium);\n  flex-wrap: wrap;\n  gap: 10px;\n}\n.sub-section-header i {\n  color: var(--accent);\n  margin-right: 6px;\n}\n.btn-add-item {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 6px 12px;\n  background: var(--accent-light);\n  border: 1px solid var(--accent);\n  border-radius: var(--r);\n  color: var(--primary);\n  font-size: 12px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-add-item:hover {\n  background: var(--accent);\n  color: white;\n  border-color: var(--accent);\n}\n.breakdown-list,\n.agenda-list {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.breakdown-row,\n.agenda-row {\n  display: flex;\n  gap: 8px;\n  align-items: center;\n  flex-wrap: wrap;\n}\n.breakdown-row .breakdown-cat {\n  flex: 2;\n  min-width: 140px;\n}\n.breakdown-row .breakdown-units {\n  flex: 0 0 80px;\n}\n.agenda-row .agenda-time {\n  flex: 0 0 110px;\n}\n.agenda-row .agenda-act {\n  flex: 1;\n  min-width: 120px;\n}\n.btn-remove-item {\n  width: 28px;\n  height: 28px;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: none;\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  color: var(--text-muted);\n  cursor: pointer;\n  transition: var(--t);\n  font-size: 12px;\n}\n.btn-remove-item:hover {\n  border-color: var(--danger);\n  color: var(--danger);\n  background: #FFF5F5;\n}\n.sub-empty {\n  font-size: 12px;\n  color: var(--text-muted);\n  font-style: italic;\n  padding: 8px 0;\n  text-align: center;\n}\n.image-section {\n  padding: 16px 20px 20px;\n}\n.image-preview-box {\n  position: relative;\n  display: inline-block;\n}\n.image-preview-box .img-preview {\n  width: 100%;\n  max-width: 400px;\n  border-radius: var(--r);\n  border: 2px solid var(--border);\n  display: block;\n}\n.image-preview-box .btn-clear-img {\n  position: absolute;\n  top: -10px;\n  right: -10px;\n  width: 28px;\n  height: 28px;\n  background: white;\n  border: 1px solid var(--border);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  color: var(--danger);\n  font-size: 16px;\n  transition: var(--t);\n}\n.image-preview-box .btn-clear-img:hover {\n  background: var(--danger);\n  color: white;\n}\n.image-drop-zone {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 40px 20px;\n  border: 2px dashed var(--border);\n  border-radius: var(--r);\n  cursor: pointer;\n  transition: var(--t);\n  text-align: center;\n}\n.image-drop-zone i {\n  font-size: 32px;\n  color: var(--text-muted);\n}\n.image-drop-zone span {\n  font-size: 14px;\n  color: var(--text-medium);\n  font-weight: 600;\n}\n.image-drop-zone small {\n  font-size: 11px;\n  color: var(--text-muted);\n}\n.image-drop-zone:hover {\n  border-color: var(--accent);\n  background: var(--accent-light);\n}\n.image-drop-zone:hover i {\n  color: var(--accent);\n}\n.preview-card .card-section-header {\n  background:\n    linear-gradient(\n      90deg,\n      #FFFBEB,\n      var(--card));\n}\n.preview-event {\n  padding: 16px 20px;\n}\n.preview-img-wrap {\n  margin-bottom: 12px;\n}\n.preview-img-wrap img {\n  width: 100%;\n  border-radius: var(--r);\n  object-fit: cover;\n  max-height: 120px;\n}\n.preview-type-badge {\n  display: inline-block;\n  font-size: 10px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  background: #DBEAFE;\n  color: #1D4ED8;\n  margin-bottom: 8px;\n}\n.preview-title {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 8px;\n  line-height: 1.4;\n}\n.preview-meta {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  font-size: 11px;\n  color: var(--text-medium);\n  margin-bottom: 10px;\n}\n.preview-meta i {\n  margin-right: 4px;\n  color: var(--accent);\n}\n.preview-stats {\n  display: flex;\n  gap: 12px;\n  margin-bottom: 10px;\n  flex-wrap: wrap;\n}\n.preview-stats .pstat {\n  flex: 1;\n  text-align: center;\n  background: var(--bg);\n  border-radius: var(--r);\n  padding: 8px 4px;\n}\n.preview-stats .pstat .pstat-val {\n  display: block;\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--primary);\n}\n.preview-stats .pstat .pstat-lbl {\n  font-size: 10px;\n  color: var(--text-medium);\n}\n.preview-desc {\n  font-size: 12px;\n  color: var(--text-medium);\n  font-style: italic;\n  line-height: 1.5;\n  margin: 8px 0 0;\n}\n.preview-speaker {\n  font-size: 11px;\n  color: var(--text-medium);\n  margin-top: 8px;\n}\n.preview-speaker i {\n  margin-right: 4px;\n  color: var(--accent);\n}\n.tips-body {\n  padding: 16px 20px 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.tip-item {\n  display: flex;\n  gap: 10px;\n}\n.tip-item i {\n  color: var(--accent);\n  font-size: 14px;\n  flex-shrink: 0;\n  margin-top: 1px;\n}\n.tip-item p {\n  font-size: 12px;\n  color: var(--text-medium);\n  margin: 0;\n  line-height: 1.5;\n}\n.cal-date-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 16px;\n  background: var(--accent-light);\n  border: 1px solid rgba(46, 125, 107, 0.25);\n  border-radius: 10px;\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--primary);\n}\n.cal-date-pill i {\n  font-size: 16px;\n}\n.cal-date-pill .cal-date-src {\n  margin-left: 6px;\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-muted);\n  padding: 2px 8px;\n  background: rgba(46, 125, 107, 0.1);\n  border-radius: 20px;\n}\n.action-bar {\n  position: fixed;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  z-index: 100;\n  background: var(--card);\n  border-top: 1px solid var(--border);\n  padding: 16px 32px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.07);\n}\n@media (max-width: 768px) {\n  .action-bar {\n    flex-direction: column;\n    gap: 12px;\n    padding: 12px 16px;\n  }\n}\n.action-bar-left {\n  display: flex;\n  align-items: center;\n}\n.action-bar-right {\n  display: flex;\n  gap: 12px;\n}\n.validity-status {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  color: var(--text-muted);\n}\n.validity-status i {\n  color: var(--warning);\n  font-size: 14px;\n}\n.btn-cancel,\n.btn-save {\n  padding: 11px 24px;\n  border-radius: 10px;\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  transition: var(--t);\n  border: none;\n}\n.btn-cancel:disabled,\n.btn-save:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n  transform: none !important;\n}\n.btn-cancel {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-medium);\n}\n.btn-cancel:hover:not(:disabled) {\n  border-color: var(--danger);\n  color: var(--danger);\n  background: #FFF5F5;\n}\n.btn-save {\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  box-shadow: 0 2px 8px rgba(20, 54, 45, 0.3);\n}\n.btn-save:hover:not(:disabled) {\n  transform: translateY(-1px);\n  box-shadow: 0 4px 16px rgba(20, 54, 45, 0.35);\n}\n.saving-spinner .spin {\n  animation: spin 0.8s linear infinite;\n  display: inline-block;\n}\n@keyframes spin {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=event-form.component.css.map */\n'] }]
  }], () => [{ type: ActivatedRoute }, { type: Router }, { type: ApiService }, { type: ToastService }, { type: HttpClient }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EventFormComponent, { className: "EventFormComponent", filePath: "app/pages/admin/events/event-form/event-form.component.ts", lineNumber: 17 });
})();
export {
  EventFormComponent
};
//# sourceMappingURL=chunk-K4EO2MW6.js.map
