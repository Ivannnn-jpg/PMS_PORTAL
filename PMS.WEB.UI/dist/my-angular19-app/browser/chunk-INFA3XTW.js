import {
  AnnouncementService
} from "./chunk-ALJKJEPI.js";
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
  TitleCasePipe,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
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
  ɵɵpureFunction0,
  ɵɵpureFunction4,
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
import {
  __spreadProps,
  __spreadValues
} from "./chunk-YP43Q66R.js";

// src/app/pages/admin/announcements/announcement-form/announcement-form.component.ts
var _c0 = () => ["CPD", "Events", "Dues", "Finance", "Elections", "Mission", "General", "Urgent"];
var _c1 = () => ["info", "normal", "high", "urgent"];
var _c2 = () => ({ val: "all", icon: "bi-globe2", label: "All Members", desc: "Every registered member" });
var _c3 = () => ({ val: "active", icon: "bi-person-check", label: "Active Members Only", desc: "Members with active status" });
var _c4 = () => ({ val: "new", icon: "bi-person-plus", label: "New Members", desc: "Joined within this calendar year" });
var _c5 = () => ({ val: "admin", icon: "bi-shield-lock", label: "Admins Only", desc: "Internal use, hidden from members" });
var _c6 = (a0, a1, a2, a3) => [a0, a1, a2, a3];
var _c7 = (a0, a1, a2, a3) => ({ "bi-info-circle": a0, "bi-chat-dots": a1, "bi-megaphone": a2, "bi-exclamation-triangle-fill": a3 });
function AnnouncementFormComponent_div_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275element(1, "div", 16);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Loading announcement\u2026");
    \u0275\u0275elementEnd()();
  }
}
function AnnouncementFormComponent_div_20_button_49_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 55);
    \u0275\u0275listener("click", function AnnouncementFormComponent_div_20_button_49_Template_button_click_0_listener() {
      const t_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.tagsString = ctx_r1.tagsString ? ctx_r1.tagsString + ", " + t_r4 : t_r4);
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4, " ");
  }
}
function AnnouncementFormComponent_div_20_button_70_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 56);
    \u0275\u0275listener("click", function AnnouncementFormComponent_div_20_button_70_Template_button_click_0_listener() {
      const p_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.form.priority = p_r6);
    });
    \u0275\u0275element(1, "i", 57);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "titlecase");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classMap("priority-btn prio-" + p_r6);
    \u0275\u0275classProp("active", ctx_r1.form.priority === p_r6);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction4(8, _c7, p_r6 === "info", p_r6 === "normal", p_r6 === "high", p_r6 === "urgent"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 6, p_r6), " ");
  }
}
function AnnouncementFormComponent_div_20_label_94_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 58)(1, "input", 59);
    \u0275\u0275twoWayListener("ngModelChange", function AnnouncementFormComponent_div_20_label_94_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.form.audience, $event) || (ctx_r1.form.audience = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(2, "i", 60);
    \u0275\u0275elementStart(3, "div")(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const opt_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("selected", ctx_r1.form.audience === opt_r8.val);
    \u0275\u0275advance();
    \u0275\u0275property("value", opt_r8.val);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.audience);
    \u0275\u0275advance();
    \u0275\u0275classMap(opt_r8.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(opt_r8.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(opt_r8.desc);
  }
}
function AnnouncementFormComponent_div_20_div_95_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 70);
    \u0275\u0275text(1, "\u{1F4CC} Pinned");
    \u0275\u0275elementEnd();
  }
}
function AnnouncementFormComponent_div_20_div_95_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 61)(1, "div", 20);
    \u0275\u0275element(2, "i", 62);
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "Preview");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 63)(6, "div", 64)(7, "span", 65);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, AnnouncementFormComponent_div_20_div_95_span_10_Template, 2, 0, "span", 66);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "h4", 67);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "p", 68);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 69)(16, "span");
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span");
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275classMap("prio-" + ctx_r1.form.priority);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 8, ctx_r1.form.priority), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.form.is_pinned);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.form.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.form.preview || "(preview will appear here after filling Short Preview)");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(18, 10, ctx_r1.form.date, "MMM d, y"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.form.author);
  }
}
function AnnouncementFormComponent_div_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 17)(1, "div", 18)(2, "div", 19)(3, "div", 20);
    \u0275\u0275element(4, "i", 21);
    \u0275\u0275elementStart(5, "h3");
    \u0275\u0275text(6, "Announcement Content");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 22)(8, "label", 23);
    \u0275\u0275text(9, "Title ");
    \u0275\u0275elementStart(10, "span", 24);
    \u0275\u0275text(11, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "input", 25);
    \u0275\u0275twoWayListener("ngModelChange", function AnnouncementFormComponent_div_20_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.title, $event) || (ctx_r1.form.title = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 26);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 22)(16, "label", 23);
    \u0275\u0275text(17, "Short Preview ");
    \u0275\u0275elementStart(18, "span", 24);
    \u0275\u0275text(19, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span", 27);
    \u0275\u0275text(21, "Shown in the announcement card list");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "textarea", 28);
    \u0275\u0275twoWayListener("ngModelChange", function AnnouncementFormComponent_div_20_Template_textarea_ngModelChange_22_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.preview, $event) || (ctx_r1.form.preview = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 26);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 22)(26, "label", 23);
    \u0275\u0275text(27, "Full Content ");
    \u0275\u0275elementStart(28, "span", 24);
    \u0275\u0275text(29, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "span", 27);
    \u0275\u0275text(31, "Complete announcement body seen when a member opens it");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "textarea", 29);
    \u0275\u0275twoWayListener("ngModelChange", function AnnouncementFormComponent_div_20_Template_textarea_ngModelChange_32_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.full_content, $event) || (ctx_r1.form.full_content = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("input", function AnnouncementFormComponent_div_20_Template_textarea_input_32_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onContentChange());
    })("blur", function AnnouncementFormComponent_div_20_Template_textarea_blur_32_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.autoPreview());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "span", 26);
    \u0275\u0275text(34);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(35, "div", 19)(36, "div", 20);
    \u0275\u0275element(37, "i", 30);
    \u0275\u0275elementStart(38, "h3");
    \u0275\u0275text(39, "Tags & Classification");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(40, "div", 22)(41, "label", 23);
    \u0275\u0275text(42, "Tags");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "input", 31);
    \u0275\u0275twoWayListener("ngModelChange", function AnnouncementFormComponent_div_20_Template_input_ngModelChange_43_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.tagsString, $event) || (ctx_r1.tagsString = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "p", 32);
    \u0275\u0275text(45, "Separate multiple tags with commas. These help members filter announcements.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "div", 33)(47, "span", 34);
    \u0275\u0275text(48, "Quick add:");
    \u0275\u0275elementEnd();
    \u0275\u0275template(49, AnnouncementFormComponent_div_20_button_49_Template, 2, 1, "button", 35);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(50, "div", 36)(51, "div", 19)(52, "div", 20);
    \u0275\u0275element(53, "i", 37);
    \u0275\u0275elementStart(54, "h3");
    \u0275\u0275text(55, "Publish Settings");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(56, "div", 22)(57, "label", 23);
    \u0275\u0275text(58, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "div", 38)(60, "button", 39);
    \u0275\u0275listener("click", function AnnouncementFormComponent_div_20_Template_button_click_60_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.form.status = "active");
    });
    \u0275\u0275element(61, "i", 40);
    \u0275\u0275text(62, " Published ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "button", 41);
    \u0275\u0275listener("click", function AnnouncementFormComponent_div_20_Template_button_click_63_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.form.status = "inactive");
    });
    \u0275\u0275element(64, "i", 42);
    \u0275\u0275text(65, " Draft ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(66, "div", 22)(67, "label", 23);
    \u0275\u0275text(68, "Priority");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(69, "div", 43);
    \u0275\u0275template(70, AnnouncementFormComponent_div_20_button_70_Template, 4, 13, "button", 44);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(71, "div", 22)(72, "label", 23);
    \u0275\u0275text(73, "Publish Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(74, "input", 45);
    \u0275\u0275twoWayListener("ngModelChange", function AnnouncementFormComponent_div_20_Template_input_ngModelChange_74_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.date, $event) || (ctx_r1.form.date = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(75, "div", 22)(76, "label", 23);
    \u0275\u0275text(77, "Author");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(78, "input", 46);
    \u0275\u0275twoWayListener("ngModelChange", function AnnouncementFormComponent_div_20_Template_input_ngModelChange_78_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.author, $event) || (ctx_r1.form.author = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(79, "div", 47)(80, "div")(81, "strong");
    \u0275\u0275text(82, "Pin to Top");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(83, "p");
    \u0275\u0275text(84, "Appears above all other announcements in member feed");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(85, "label", 48)(86, "input", 49);
    \u0275\u0275twoWayListener("ngModelChange", function AnnouncementFormComponent_div_20_Template_input_ngModelChange_86_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.is_pinned, $event) || (ctx_r1.form.is_pinned = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(87, "span", 50);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(88, "div", 19)(89, "div", 20);
    \u0275\u0275element(90, "i", 51);
    \u0275\u0275elementStart(91, "h3");
    \u0275\u0275text(92, "Audience");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(93, "div", 52);
    \u0275\u0275template(94, AnnouncementFormComponent_div_20_label_94_Template, 8, 8, "label", 53);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(95, AnnouncementFormComponent_div_20_div_95_Template, 21, 13, "div", 54);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", (ctx_r1.form.title || "").length, "/150");
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.preview);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", (ctx_r1.form.preview || "").length, "/200");
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.full_content);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r1.charCount, " characters");
    \u0275\u0275advance(9);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.tagsString);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngForOf", \u0275\u0275pureFunction0(18, _c0));
    \u0275\u0275advance(11);
    \u0275\u0275classProp("active", ctx_r1.form.status === "active");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("active", ctx_r1.form.status === "inactive");
    \u0275\u0275advance(7);
    \u0275\u0275property("ngForOf", \u0275\u0275pureFunction0(19, _c1));
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.date);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.author);
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.is_pinned);
    \u0275\u0275advance(8);
    \u0275\u0275property("ngForOf", \u0275\u0275pureFunction4(24, _c6, \u0275\u0275pureFunction0(20, _c2), \u0275\u0275pureFunction0(21, _c3), \u0275\u0275pureFunction0(22, _c4), \u0275\u0275pureFunction0(23, _c5)));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.form.title);
  }
}
function AnnouncementFormComponent_div_21_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 80);
    \u0275\u0275element(1, "i", 81);
    \u0275\u0275text(2, " Title, preview, and content are required to publish. ");
    \u0275\u0275elementEnd();
  }
}
function AnnouncementFormComponent_div_21_span_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 82);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.isEdit ? "Update Announcement" : ctx_r1.form.status === "inactive" ? "Save as Draft" : "Publish Announcement", " ");
  }
}
function AnnouncementFormComponent_div_21_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 83);
    \u0275\u0275element(1, "i", 84);
    \u0275\u0275text(2, " Saving\u2026 ");
    \u0275\u0275elementEnd();
  }
}
function AnnouncementFormComponent_div_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 71)(1, "div", 72);
    \u0275\u0275template(2, AnnouncementFormComponent_div_21_div_2_Template, 3, 0, "div", 73);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 74)(4, "button", 75);
    \u0275\u0275listener("click", function AnnouncementFormComponent_div_21_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancel());
    });
    \u0275\u0275element(5, "i", 76);
    \u0275\u0275text(6, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 77);
    \u0275\u0275listener("click", function AnnouncementFormComponent_div_21_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.save());
    });
    \u0275\u0275template(8, AnnouncementFormComponent_div_21_span_8_Template, 3, 1, "span", 78)(9, AnnouncementFormComponent_div_21_span_9_Template, 3, 0, "span", 79);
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
var AnnouncementFormComponent = class _AnnouncementFormComponent {
  route;
  router;
  svc;
  toast;
  isEdit = false;
  editId = null;
  isSaving = false;
  isLoading = false;
  tagsString = "";
  charCount = 0;
  form = this.blank();
  constructor(route, router, svc, toast) {
    this.route = route;
    this.router = router;
    this.svc = svc;
    this.toast = toast;
  }
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get("id");
    if (id && id !== "new") {
      this.isEdit = true;
      this.editId = +id;
      this.isLoading = true;
      this.svc.getById(this.editId).subscribe({
        next: (res) => {
          this.form = __spreadValues({}, res.data);
          this.tagsString = (res.data.tags ?? []).join(", ");
          this.charCount = (res.data.full_content ?? "").length;
          this.isLoading = false;
        },
        error: () => {
          this.toast.show("Failed to load announcement", "danger");
          this.isLoading = false;
          this.router.navigate(["/admin/announcements"]);
        }
      });
    }
  }
  blank() {
    return {
      title: "",
      preview: "",
      full_content: "",
      priority: "normal",
      date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
      author: "Admin",
      tags: [],
      is_pinned: false,
      status: "active",
      audience: "all"
    };
  }
  onContentChange() {
    this.charCount = (this.form.full_content ?? "").length;
  }
  autoPreview() {
    if (!this.form.preview && this.form.full_content) {
      this.form.preview = this.form.full_content.slice(0, 120).trim() + "\u2026";
    }
  }
  get isValid() {
    return !!(this.form.title?.trim() && this.form.preview?.trim() && this.form.full_content?.trim());
  }
  save() {
    if (!this.isValid) {
      this.toast.show("Title, preview, and content are required", "danger");
      return;
    }
    this.isSaving = true;
    const payload = __spreadProps(__spreadValues({}, this.form), {
      tags: this.tagsString.split(",").map((t) => t.trim()).filter(Boolean)
    });
    const obs$ = this.isEdit && this.editId ? this.svc.update(this.editId, payload) : this.svc.create(payload);
    obs$.subscribe({
      next: () => {
        this.toast.show(this.isEdit ? "Announcement updated" : "Announcement published", "success");
        this.router.navigate(["/admin/announcements"]);
      },
      error: () => {
        this.toast.show("Failed to save announcement", "danger");
        this.isSaving = false;
      }
    });
  }
  cancel() {
    this.router.navigate(["/admin/announcements"]);
  }
  static \u0275fac = function AnnouncementFormComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AnnouncementFormComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(AnnouncementService), \u0275\u0275directiveInject(ToastService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AnnouncementFormComponent, selectors: [["app-announcement-form"]], decls: 22, vars: 6, consts: [[1, "form-page"], [1, "page-header"], [1, "breadcrumb"], [1, "back-btn", 3, "click"], [1, "bi", "bi-arrow-left"], [1, "breadcrumb-trail"], ["routerLink", "/admin/announcements", 1, "crumb-link"], [1, "bi", "bi-chevron-right", "crumb-sep"], [1, "crumb-current"], [1, "page-title-row"], [1, "page-icon-wrap"], [1, "bi", "bi-megaphone-fill"], ["class", "loading-overlay", 4, "ngIf"], ["class", "form-layout", 4, "ngIf"], ["class", "action-bar", 4, "ngIf"], [1, "loading-overlay"], [1, "spinner-ring"], [1, "form-layout"], [1, "form-main"], [1, "form-card"], [1, "card-section-header"], [1, "bi", "bi-file-text"], [1, "form-group"], [1, "form-label"], [1, "req"], ["type", "text", "placeholder", "e.g. CPD Event: Cardiology Update 2026 \u2014 Registration Open", "maxlength", "150", 1, "form-input", 3, "ngModelChange", "ngModel"], [1, "char-hint"], [1, "label-hint"], ["rows", "2", "placeholder", "Brief one-to-two sentence summary\u2026", "maxlength", "200", 1, "form-textarea", 3, "ngModelChange", "ngModel"], ["rows", "10", "placeholder", "Write a rough draft here, then click '\u2728 Improve with AI' to polish it\u2026", 1, "form-textarea", "content-area", 3, "ngModelChange", "input", "blur", "ngModel"], [1, "bi", "bi-tags"], ["type", "text", "placeholder", "e.g. CPD, Events, Dues \u2014 comma separated", 1, "form-input", 3, "ngModelChange", "ngModel"], [1, "form-hint"], [1, "tag-presets"], [1, "preset-label"], ["class", "preset-tag", "type", "button", 3, "click", 4, "ngFor", "ngForOf"], [1, "form-sidebar"], [1, "bi", "bi-gear-fill"], [1, "status-toggle-group"], [1, "status-option", 3, "click"], [1, "bi", "bi-broadcast-pin"], [1, "status-option", "draft", 3, "click"], [1, "bi", "bi-pencil-square"], [1, "priority-grid"], ["class", "priority-btn", 3, "class", "active", "click", 4, "ngFor", "ngForOf"], ["type", "date", 1, "form-input", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "Author / Team name", 1, "form-input", 3, "ngModelChange", "ngModel"], [1, "toggle-row"], [1, "toggle-switch"], ["type", "checkbox", 3, "ngModelChange", "ngModel"], [1, "slider"], [1, "bi", "bi-people-fill"], [1, "audience-options"], ["class", "audience-card", 3, "selected", 4, "ngFor", "ngForOf"], ["class", "form-card preview-card", 4, "ngIf"], ["type", "button", 1, "preset-tag", 3, "click"], [1, "priority-btn", 3, "click"], [1, "bi", 3, "ngClass"], [1, "audience-card"], ["type", "radio", "name", "audience", 3, "ngModelChange", "value", "ngModel"], [1, "bi"], [1, "form-card", "preview-card"], [1, "bi", "bi-eye"], [1, "preview-announcement"], [1, "preview-header"], [1, "preview-priority"], ["class", "preview-pin", 4, "ngIf"], [1, "preview-title"], [1, "preview-text"], [1, "preview-meta"], [1, "preview-pin"], [1, "action-bar"], [1, "action-bar-left"], ["class", "validity-status", 4, "ngIf"], [1, "action-bar-right"], [1, "btn-cancel", 3, "click", "disabled"], [1, "bi", "bi-x"], [1, "btn-save", 3, "click", "disabled"], [4, "ngIf"], ["class", "saving-spinner", 4, "ngIf"], [1, "validity-status"], [1, "bi", "bi-info-circle"], [1, "bi", "bi-check-lg"], [1, "saving-spinner"], [1, "bi", "bi-arrow-repeat", "spin"]], template: function AnnouncementFormComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "button", 3);
      \u0275\u0275listener("click", function AnnouncementFormComponent_Template_button_click_3_listener() {
        return ctx.cancel();
      });
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "span", 5)(6, "a", 6);
      \u0275\u0275text(7, "Announcements");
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
      \u0275\u0275template(19, AnnouncementFormComponent_div_19_Template, 4, 0, "div", 12)(20, AnnouncementFormComponent_div_20_Template, 96, 29, "div", 13)(21, AnnouncementFormComponent_div_21_Template, 10, 5, "div", 14);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate(ctx.isEdit ? "Edit Announcement" : "New Announcement");
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(ctx.isEdit ? "Edit Announcement" : "Create New Announcement");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.isEdit ? "Update the announcement details below" : "Fill in the details to publish a new announcement to members");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, TitleCasePipe, DatePipe, FormsModule, DefaultValueAccessor, CheckboxControlValueAccessor, RadioControlValueAccessor, NgControlStatus, MaxLengthValidator, NgModel, RouterModule, RouterLink], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --ai-purple: #7C3AED;\n  --danger: #DC2626;\n  --warning: #D97706;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --r: 12px;\n  --r-lg: 18px;\n  --t: 200ms ease;\n}\n.form-page[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 100vh;\n  background: var(--bg);\n  padding: 28px 32px 120px;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (max-width: 768px) {\n  .form-page[_ngcontent-%COMP%] {\n    padding: 16px 16px 100px;\n  }\n}\n.page-header[_ngcontent-%COMP%] {\n  margin-bottom: 28px;\n}\n.breadcrumb[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 16px;\n}\n.back-btn[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  cursor: pointer;\n  color: var(--text-medium);\n  transition: var(--t);\n  font-size: 16px;\n}\n.back-btn[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.breadcrumb-trail[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 13px;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-link[_ngcontent-%COMP%] {\n  color: var(--accent);\n  text-decoration: none;\n  font-weight: 600;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-link[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-sep[_ngcontent-%COMP%] {\n  color: var(--text-muted);\n  font-size: 11px;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-current[_ngcontent-%COMP%] {\n  color: var(--text-medium);\n  font-weight: 700;\n}\n.page-title-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 16px;\n}\n.page-title-row[_ngcontent-%COMP%]   .page-icon-wrap[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: white;\n  flex-shrink: 0;\n  box-shadow: var(--shadow-sm);\n}\n.page-title-row[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 4px;\n}\n.page-title-row[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-medium);\n  margin: 0;\n}\n.loading-overlay[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 80px;\n  gap: 16px;\n  color: var(--text-muted);\n}\n.loading-overlay[_ngcontent-%COMP%]   .spinner-ring[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border: 3px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n.loading-overlay[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n.form-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 340px;\n  gap: 24px;\n  align-items: start;\n}\n@media (max-width: 1100px) {\n  .form-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.form-main[_ngcontent-%COMP%], \n.form-sidebar[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.form-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.form-card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.card-section-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 14px 20px;\n  border-bottom: 1px solid var(--border);\n  background:\n    linear-gradient(\n      90deg,\n      var(--bg) 0%,\n      var(--card) 100%);\n}\n.card-section-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 18px;\n}\n.card-section-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n}\n.form-group[_ngcontent-%COMP%] {\n  padding: 16px 20px 0;\n}\n.form-group[_ngcontent-%COMP%]:last-of-type {\n  padding-bottom: 20px;\n}\n.form-label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n  margin-bottom: 8px;\n}\n.form-label[_ngcontent-%COMP%]   .req[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.form-label[_ngcontent-%COMP%]   .label-hint[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 400;\n  text-transform: none;\n  letter-spacing: 0;\n  color: var(--text-muted);\n}\n.form-input[_ngcontent-%COMP%], \n.form-textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 10px 14px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  background: var(--bg);\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n  font-family: inherit;\n  transition: var(--t);\n  box-sizing: border-box;\n  resize: vertical;\n}\n.form-input[_ngcontent-%COMP%]:focus, \n.form-textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--accent);\n  background: var(--card);\n  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.1);\n}\n.form-input[_ngcontent-%COMP%]::placeholder, \n.form-textarea[_ngcontent-%COMP%]::placeholder {\n  color: var(--text-muted);\n}\n.form-textarea[_ngcontent-%COMP%] {\n  line-height: 1.6;\n}\n.content-area[_ngcontent-%COMP%] {\n  min-height: 220px;\n}\n.char-hint[_ngcontent-%COMP%] {\n  display: block;\n  text-align: right;\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-muted);\n  margin-top: 4px;\n}\n.form-hint[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-muted);\n  margin: 4px 0 0;\n}\n.tag-presets[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 20px 20px;\n}\n.tag-presets[_ngcontent-%COMP%]   .preset-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--text-medium);\n}\n.tag-presets[_ngcontent-%COMP%]   .preset-tag[_ngcontent-%COMP%] {\n  padding: 4px 12px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--text-medium);\n  cursor: pointer;\n  transition: var(--t);\n}\n.tag-presets[_ngcontent-%COMP%]   .preset-tag[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.status-toggle-group[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 8px;\n  margin-bottom: 4px;\n}\n.status-option[_ngcontent-%COMP%] {\n  padding: 10px;\n  border: 2px solid var(--border);\n  border-radius: var(--r);\n  background: var(--bg);\n  color: var(--text-medium);\n  font-size: 12px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n}\n.status-option.active[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  border-color: #16A34A;\n  color: #065F46;\n}\n.status-option.draft.active[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  border-color: #D97706;\n  color: #92400E;\n}\n.status-option[_ngcontent-%COMP%]:hover:not(.active) {\n  background: var(--accent-light);\n  border-color: var(--accent);\n}\n.priority-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 6px;\n  margin-bottom: 4px;\n}\n.priority-btn[_ngcontent-%COMP%] {\n  padding: 8px 6px;\n  border: 2px solid var(--border);\n  border-radius: var(--r);\n  background: var(--bg);\n  color: var(--text-medium);\n  font-size: 11px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n}\n.priority-btn.active[_ngcontent-%COMP%] {\n  border-width: 2px;\n}\n.priority-btn.prio-info.active[_ngcontent-%COMP%] {\n  background: #DBEAFE;\n  border-color: #3B82F6;\n  color: #1D4ED8;\n}\n.priority-btn.prio-normal.active[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  border-color: #16A34A;\n  color: #065F46;\n}\n.priority-btn.prio-high.active[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  border-color: #D97706;\n  color: #92400E;\n}\n.priority-btn.prio-urgent.active[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  border-color: #DC2626;\n  color: #991B1B;\n}\n.priority-btn[_ngcontent-%COMP%]:hover:not(.active) {\n  background: var(--accent-light);\n  border-color: var(--accent);\n}\n.toggle-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 14px 20px;\n}\n.toggle-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-dark);\n  display: block;\n  margin-bottom: 2px;\n}\n.toggle-row[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-muted);\n  margin: 0;\n}\n.toggle-switch[_ngcontent-%COMP%] {\n  position: relative;\n  width: 44px;\n  height: 24px;\n  flex-shrink: 0;\n}\n.toggle-switch[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n.toggle-switch[_ngcontent-%COMP%]   .slider[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  background: var(--border);\n  border-radius: 24px;\n  cursor: pointer;\n  transition: var(--t);\n}\n.toggle-switch[_ngcontent-%COMP%]   .slider[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  width: 18px;\n  height: 18px;\n  left: 3px;\n  top: 3px;\n  background: white;\n  border-radius: 50%;\n  transition: var(--t);\n}\n.toggle-switch[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:checked    + .slider[_ngcontent-%COMP%] {\n  background: var(--accent);\n}\n.toggle-switch[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:checked    + .slider[_ngcontent-%COMP%]::before {\n  transform: translateX(20px);\n}\n.audience-options[_ngcontent-%COMP%] {\n  padding: 12px 16px 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.audience-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  padding: 10px 12px;\n  border: 2px solid var(--border);\n  border-radius: var(--r);\n  cursor: pointer;\n  transition: var(--t);\n}\n.audience-card[_ngcontent-%COMP%]   input[type=radio][_ngcontent-%COMP%] {\n  display: none;\n}\n.audience-card[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 18px;\n  color: var(--text-medium);\n  margin-top: 2px;\n  flex-shrink: 0;\n}\n.audience-card[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-dark);\n  display: block;\n  margin-bottom: 2px;\n}\n.audience-card[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-muted);\n}\n.audience-card.selected[_ngcontent-%COMP%] {\n  border-color: var(--accent);\n  background: var(--accent-light);\n}\n.audience-card.selected[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--primary);\n}\n.audience-card.selected[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--primary);\n}\n.audience-card[_ngcontent-%COMP%]:hover:not(.selected) {\n  border-color: var(--accent);\n  background: rgba(46, 125, 107, 0.04);\n}\n.preview-card[_ngcontent-%COMP%]   .card-section-header[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #FFF8DC,\n      var(--card));\n}\n.preview-announcement[_ngcontent-%COMP%] {\n  padding: 16px 20px;\n}\n.preview-header[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  align-items: center;\n  margin-bottom: 8px;\n}\n.preview-priority[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 800;\n  text-transform: uppercase;\n  padding: 2px 8px;\n  border-radius: 20px;\n  letter-spacing: 0.4px;\n}\n.preview-priority.prio-urgent[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: #991B1B;\n}\n.preview-priority.prio-high[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.preview-priority.prio-normal[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.preview-priority.prio-info[_ngcontent-%COMP%] {\n  background: #DBEAFE;\n  color: #1D4ED8;\n}\n.preview-pin[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--text-muted);\n}\n.preview-title[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 6px;\n  line-height: 1.4;\n}\n.preview-text[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0 0 10px;\n  line-height: 1.5;\n  font-style: italic;\n}\n.preview-meta[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-muted);\n}\n.action-bar[_ngcontent-%COMP%] {\n  position: fixed;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  z-index: 100;\n  background: var(--card);\n  border-top: 1px solid var(--border);\n  padding: 16px 32px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.07);\n}\n@media (max-width: 768px) {\n  .action-bar[_ngcontent-%COMP%] {\n    flex-direction: column;\n    gap: 12px;\n    padding: 12px 16px;\n  }\n}\n.action-bar-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n.action-bar-right[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n}\n.validity-status[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-muted);\n}\n.validity-status[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--warning);\n  font-size: 14px;\n}\n.btn-cancel[_ngcontent-%COMP%], \n.btn-save[_ngcontent-%COMP%] {\n  padding: 11px 24px;\n  border-radius: 10px;\n  font-size: 14px;\n  font-weight: 800;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  transition: var(--t);\n  border: none;\n}\n.btn-cancel[_ngcontent-%COMP%]:disabled, \n.btn-save[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n  transform: none !important;\n}\n.btn-cancel[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-medium);\n}\n.btn-cancel[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: var(--danger);\n  color: var(--danger);\n  background: #FFF5F5;\n}\n.btn-save[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  box-shadow: 0 2px 8px rgba(20, 54, 45, 0.3);\n}\n.btn-save[_ngcontent-%COMP%]:hover:not(:disabled) {\n  transform: translateY(-1px);\n  box-shadow: 0 4px 16px rgba(20, 54, 45, 0.35);\n}\n.saving-spinner[_ngcontent-%COMP%]   .spin[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n  display: inline-block;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=announcement-form.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AnnouncementFormComponent, [{
    type: Component,
    args: [{ selector: "app-announcement-form", standalone: true, imports: [CommonModule, FormsModule, RouterModule], template: `<div class="form-page">

  <!-- Page Header / Breadcrumb -->
  <div class="page-header">
    <div class="breadcrumb">
      <button class="back-btn" (click)="cancel()">
        <i class="bi bi-arrow-left"></i>
      </button>
      <span class="breadcrumb-trail">
        <a routerLink="/admin/announcements" class="crumb-link">Announcements</a>
        <i class="bi bi-chevron-right crumb-sep"></i>
        <span class="crumb-current">{{ isEdit ? 'Edit Announcement' : 'New Announcement' }}</span>
      </span>
    </div>
    <div class="page-title-row">
      <div class="page-icon-wrap">
        <i class="bi bi-megaphone-fill"></i>
      </div>
      <div>
        <h1>{{ isEdit ? 'Edit Announcement' : 'Create New Announcement' }}</h1>
        <p>{{ isEdit ? 'Update the announcement details below' : 'Fill in the details to publish a new announcement to members' }}</p>
      </div>
    </div>
  </div>

  <!-- Loading state -->
  <div class="loading-overlay" *ngIf="isLoading">
    <div class="spinner-ring"></div>
    <p>Loading announcement\u2026</p>
  </div>

  <!-- Form Content -->
  <div class="form-layout" *ngIf="!isLoading">

    <!-- LEFT: Main Content -->
    <div class="form-main">

      <!-- Section: Content -->
      <div class="form-card">
        <div class="card-section-header">
          <i class="bi bi-file-text"></i>
          <h3>Announcement Content</h3>
        </div>

        <div class="form-group">
          <label class="form-label">Title <span class="req">*</span></label>
          <input type="text" class="form-input"
                 [(ngModel)]="form.title"
                 placeholder="e.g. CPD Event: Cardiology Update 2026 \u2014 Registration Open"
                 maxlength="150" />
          <span class="char-hint">{{ (form.title || '').length }}/150</span>
        </div>

        <div class="form-group">
          <label class="form-label">Short Preview <span class="req">*</span>
            <span class="label-hint">Shown in the announcement card list</span>
          </label>
          <textarea class="form-textarea" [(ngModel)]="form.preview" rows="2"
                    placeholder="Brief one-to-two sentence summary\u2026"
                    maxlength="200"></textarea>
          <span class="char-hint">{{ (form.preview || '').length }}/200</span>
        </div>

        <div class="form-group">
          <label class="form-label">Full Content <span class="req">*</span>
            <span class="label-hint">Complete announcement body seen when a member opens it</span>
          </label>
          <textarea class="form-textarea content-area" [(ngModel)]="form.full_content"
                    rows="10"
                    placeholder="Write a rough draft here, then click '\u2728 Improve with AI' to polish it\u2026"
                    (input)="onContentChange()"
                    (blur)="autoPreview()"></textarea>
          <span class="char-hint">{{ charCount }} characters</span>
        </div>
      </div>

      <!-- Section: Tags -->
      <div class="form-card">
        <div class="card-section-header">
          <i class="bi bi-tags"></i>
          <h3>Tags &amp; Classification</h3>
        </div>

        <div class="form-group">
          <label class="form-label">Tags</label>
          <input type="text" class="form-input"
                 [(ngModel)]="tagsString"
                 placeholder="e.g. CPD, Events, Dues \u2014 comma separated" />
          <p class="form-hint">Separate multiple tags with commas. These help members filter announcements.</p>
        </div>

        <!-- Tag Presets -->
        <div class="tag-presets">
          <span class="preset-label">Quick add:</span>
          <button *ngFor="let t of ['CPD','Events','Dues','Finance','Elections','Mission','General','Urgent']"
                  class="preset-tag"
                  type="button"
                  (click)="tagsString = tagsString ? tagsString + ', ' + t : t">
            {{ t }}
          </button>
        </div>
      </div>

    </div>

    <!-- RIGHT: Settings Sidebar -->
    <div class="form-sidebar">

      <!-- Publish Settings -->
      <div class="form-card">
        <div class="card-section-header">
          <i class="bi bi-gear-fill"></i>
          <h3>Publish Settings</h3>
        </div>

        <div class="form-group">
          <label class="form-label">Status</label>
          <div class="status-toggle-group">
            <button class="status-option"
                    [class.active]="form.status === 'active'"
                    (click)="form.status = 'active'">
              <i class="bi bi-broadcast-pin"></i>
              Published
            </button>
            <button class="status-option draft"
                    [class.active]="form.status === 'inactive'"
                    (click)="form.status = 'inactive'">
              <i class="bi bi-pencil-square"></i>
              Draft
            </button>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Priority</label>
          <div class="priority-grid">
            <button *ngFor="let p of ['info','normal','high','urgent']"
                    class="priority-btn"
                    [class]="'priority-btn prio-' + p"
                    [class.active]="form.priority === p"
                    (click)="form.priority = $any(p)">
              <i class="bi" [ngClass]="{
                'bi-info-circle': p === 'info',
                'bi-chat-dots': p === 'normal',
                'bi-megaphone': p === 'high',
                'bi-exclamation-triangle-fill': p === 'urgent'
              }"></i>
              {{ p | titlecase }}
            </button>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Publish Date</label>
          <input type="date" class="form-input" [(ngModel)]="form.date" />
        </div>

        <div class="form-group">
          <label class="form-label">Author</label>
          <input type="text" class="form-input" [(ngModel)]="form.author" placeholder="Author / Team name" />
        </div>

        <div class="toggle-row">
          <div>
            <strong>Pin to Top</strong>
            <p>Appears above all other announcements in member feed</p>
          </div>
          <label class="toggle-switch">
            <input type="checkbox" [(ngModel)]="form.is_pinned" />
            <span class="slider"></span>
          </label>
        </div>
      </div>

      <!-- Audience -->
      <div class="form-card">
        <div class="card-section-header">
          <i class="bi bi-people-fill"></i>
          <h3>Audience</h3>
        </div>
        <div class="audience-options">
          <label *ngFor="let opt of [
            { val: 'all',    icon: 'bi-globe2',          label: 'All Members',         desc: 'Every registered member' },
            { val: 'active', icon: 'bi-person-check',    label: 'Active Members Only', desc: 'Members with active status' },
            { val: 'new',    icon: 'bi-person-plus',     label: 'New Members',         desc: 'Joined within this calendar year' },
            { val: 'admin',  icon: 'bi-shield-lock',     label: 'Admins Only',         desc: 'Internal use, hidden from members' }
          ]" class="audience-card" [class.selected]="form.audience === opt.val">
            <input type="radio" [value]="opt.val" [(ngModel)]="form.audience" name="audience" />
            <i class="bi" [class]="opt.icon"></i>
            <div>
              <strong>{{ opt.label }}</strong>
              <span>{{ opt.desc }}</span>
            </div>
          </label>
        </div>
      </div>

      <!-- Preview Card -->
      <div class="form-card preview-card" *ngIf="form.title">
        <div class="card-section-header">
          <i class="bi bi-eye"></i>
          <h3>Preview</h3>
        </div>
        <div class="preview-announcement">
          <div class="preview-header">
            <span class="preview-priority" [class]="'prio-' + form.priority">
              {{ form.priority | titlecase }}
            </span>
            <span class="preview-pin" *ngIf="form.is_pinned">\u{1F4CC} Pinned</span>
          </div>
          <h4 class="preview-title">{{ form.title }}</h4>
          <p class="preview-text">{{ form.preview || '(preview will appear here after filling Short Preview)' }}</p>
          <div class="preview-meta">
            <span>{{ form.date | date:'MMM d, y' }}</span>
            <span>{{ form.author }}</span>
          </div>
        </div>
      </div>

    </div>
  </div>

  <!-- Bottom Action Bar -->
  <div class="action-bar" *ngIf="!isLoading">
    <div class="action-bar-left">
      <div class="validity-status" *ngIf="!isValid">
        <i class="bi bi-info-circle"></i>
        Title, preview, and content are required to publish.
      </div>
    </div>
    <div class="action-bar-right">
      <button class="btn-cancel" (click)="cancel()" [disabled]="isSaving">
        <i class="bi bi-x"></i> Cancel
      </button>
      <button class="btn-save" (click)="save()" [disabled]="!isValid || isSaving">
        <span *ngIf="!isSaving">
          <i class="bi bi-check-lg"></i>
          {{ isEdit ? 'Update Announcement' : (form.status === 'inactive' ? 'Save as Draft' : 'Publish Announcement') }}
        </span>
        <span *ngIf="isSaving" class="saving-spinner">
          <i class="bi bi-arrow-repeat spin"></i> Saving\u2026
        </span>
      </button>
    </div>
  </div>

</div>
`, styles: ['/* src/app/pages/admin/announcements/announcement-form/announcement-form.component.scss */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --ai-purple: #7C3AED;\n  --danger: #DC2626;\n  --warning: #D97706;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --r: 12px;\n  --r-lg: 18px;\n  --t: 200ms ease;\n}\n.form-page {\n  width: 100%;\n  min-height: 100vh;\n  background: var(--bg);\n  padding: 28px 32px 120px;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (max-width: 768px) {\n  .form-page {\n    padding: 16px 16px 100px;\n  }\n}\n.page-header {\n  margin-bottom: 28px;\n}\n.breadcrumb {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 16px;\n}\n.back-btn {\n  width: 36px;\n  height: 36px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  cursor: pointer;\n  color: var(--text-medium);\n  transition: var(--t);\n  font-size: 16px;\n}\n.back-btn:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.breadcrumb-trail {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 13px;\n}\n.breadcrumb-trail .crumb-link {\n  color: var(--accent);\n  text-decoration: none;\n  font-weight: 600;\n}\n.breadcrumb-trail .crumb-link:hover {\n  text-decoration: underline;\n}\n.breadcrumb-trail .crumb-sep {\n  color: var(--text-muted);\n  font-size: 11px;\n}\n.breadcrumb-trail .crumb-current {\n  color: var(--text-medium);\n  font-weight: 700;\n}\n.page-title-row {\n  display: flex;\n  align-items: flex-start;\n  gap: 16px;\n}\n.page-title-row .page-icon-wrap {\n  width: 52px;\n  height: 52px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: white;\n  flex-shrink: 0;\n  box-shadow: var(--shadow-sm);\n}\n.page-title-row h1 {\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 4px;\n}\n.page-title-row p {\n  font-size: 13px;\n  color: var(--text-medium);\n  margin: 0;\n}\n.loading-overlay {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 80px;\n  gap: 16px;\n  color: var(--text-muted);\n}\n.loading-overlay .spinner-ring {\n  width: 40px;\n  height: 40px;\n  border: 3px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n}\n.loading-overlay p {\n  font-size: 14px;\n}\n.form-layout {\n  display: grid;\n  grid-template-columns: 1fr 340px;\n  gap: 24px;\n  align-items: start;\n}\n@media (max-width: 1100px) {\n  .form-layout {\n    grid-template-columns: 1fr;\n  }\n}\n.form-main,\n.form-sidebar {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.form-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.form-card:hover {\n  box-shadow: var(--shadow-md);\n}\n.card-section-header {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 14px 20px;\n  border-bottom: 1px solid var(--border);\n  background:\n    linear-gradient(\n      90deg,\n      var(--bg) 0%,\n      var(--card) 100%);\n}\n.card-section-header i {\n  color: var(--accent);\n  font-size: 18px;\n}\n.card-section-header h3 {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n}\n.form-group {\n  padding: 16px 20px 0;\n}\n.form-group:last-of-type {\n  padding-bottom: 20px;\n}\n.form-label {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n  margin-bottom: 8px;\n}\n.form-label .req {\n  color: var(--danger);\n}\n.form-label .label-hint {\n  font-size: 11px;\n  font-weight: 400;\n  text-transform: none;\n  letter-spacing: 0;\n  color: var(--text-muted);\n}\n.form-input,\n.form-textarea {\n  width: 100%;\n  padding: 10px 14px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  background: var(--bg);\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n  font-family: inherit;\n  transition: var(--t);\n  box-sizing: border-box;\n  resize: vertical;\n}\n.form-input:focus,\n.form-textarea:focus {\n  outline: none;\n  border-color: var(--accent);\n  background: var(--card);\n  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.1);\n}\n.form-input::placeholder,\n.form-textarea::placeholder {\n  color: var(--text-muted);\n}\n.form-textarea {\n  line-height: 1.6;\n}\n.content-area {\n  min-height: 220px;\n}\n.char-hint {\n  display: block;\n  text-align: right;\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-muted);\n  margin-top: 4px;\n}\n.form-hint {\n  font-size: 11px;\n  color: var(--text-muted);\n  margin: 4px 0 0;\n}\n.tag-presets {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 20px 20px;\n}\n.tag-presets .preset-label {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--text-medium);\n}\n.tag-presets .preset-tag {\n  padding: 4px 12px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--text-medium);\n  cursor: pointer;\n  transition: var(--t);\n}\n.tag-presets .preset-tag:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.status-toggle-group {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 8px;\n  margin-bottom: 4px;\n}\n.status-option {\n  padding: 10px;\n  border: 2px solid var(--border);\n  border-radius: var(--r);\n  background: var(--bg);\n  color: var(--text-medium);\n  font-size: 12px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n}\n.status-option.active {\n  background: #DCFCE7;\n  border-color: #16A34A;\n  color: #065F46;\n}\n.status-option.draft.active {\n  background: #FEF3C7;\n  border-color: #D97706;\n  color: #92400E;\n}\n.status-option:hover:not(.active) {\n  background: var(--accent-light);\n  border-color: var(--accent);\n}\n.priority-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 6px;\n  margin-bottom: 4px;\n}\n.priority-btn {\n  padding: 8px 6px;\n  border: 2px solid var(--border);\n  border-radius: var(--r);\n  background: var(--bg);\n  color: var(--text-medium);\n  font-size: 11px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n}\n.priority-btn.active {\n  border-width: 2px;\n}\n.priority-btn.prio-info.active {\n  background: #DBEAFE;\n  border-color: #3B82F6;\n  color: #1D4ED8;\n}\n.priority-btn.prio-normal.active {\n  background: #DCFCE7;\n  border-color: #16A34A;\n  color: #065F46;\n}\n.priority-btn.prio-high.active {\n  background: #FEF3C7;\n  border-color: #D97706;\n  color: #92400E;\n}\n.priority-btn.prio-urgent.active {\n  background: #FEE2E2;\n  border-color: #DC2626;\n  color: #991B1B;\n}\n.priority-btn:hover:not(.active) {\n  background: var(--accent-light);\n  border-color: var(--accent);\n}\n.toggle-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 14px 20px;\n}\n.toggle-row strong {\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-dark);\n  display: block;\n  margin-bottom: 2px;\n}\n.toggle-row p {\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-muted);\n  margin: 0;\n}\n.toggle-switch {\n  position: relative;\n  width: 44px;\n  height: 24px;\n  flex-shrink: 0;\n}\n.toggle-switch input {\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n.toggle-switch .slider {\n  position: absolute;\n  inset: 0;\n  background: var(--border);\n  border-radius: 24px;\n  cursor: pointer;\n  transition: var(--t);\n}\n.toggle-switch .slider::before {\n  content: "";\n  position: absolute;\n  width: 18px;\n  height: 18px;\n  left: 3px;\n  top: 3px;\n  background: white;\n  border-radius: 50%;\n  transition: var(--t);\n}\n.toggle-switch input:checked + .slider {\n  background: var(--accent);\n}\n.toggle-switch input:checked + .slider::before {\n  transform: translateX(20px);\n}\n.audience-options {\n  padding: 12px 16px 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.audience-card {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  padding: 10px 12px;\n  border: 2px solid var(--border);\n  border-radius: var(--r);\n  cursor: pointer;\n  transition: var(--t);\n}\n.audience-card input[type=radio] {\n  display: none;\n}\n.audience-card i {\n  font-size: 18px;\n  color: var(--text-medium);\n  margin-top: 2px;\n  flex-shrink: 0;\n}\n.audience-card div strong {\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-dark);\n  display: block;\n  margin-bottom: 2px;\n}\n.audience-card div span {\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-muted);\n}\n.audience-card.selected {\n  border-color: var(--accent);\n  background: var(--accent-light);\n}\n.audience-card.selected i {\n  color: var(--primary);\n}\n.audience-card.selected div strong {\n  color: var(--primary);\n}\n.audience-card:hover:not(.selected) {\n  border-color: var(--accent);\n  background: rgba(46, 125, 107, 0.04);\n}\n.preview-card .card-section-header {\n  background:\n    linear-gradient(\n      90deg,\n      #FFF8DC,\n      var(--card));\n}\n.preview-announcement {\n  padding: 16px 20px;\n}\n.preview-header {\n  display: flex;\n  gap: 8px;\n  align-items: center;\n  margin-bottom: 8px;\n}\n.preview-priority {\n  font-size: 10px;\n  font-weight: 800;\n  text-transform: uppercase;\n  padding: 2px 8px;\n  border-radius: 20px;\n  letter-spacing: 0.4px;\n}\n.preview-priority.prio-urgent {\n  background: #FEE2E2;\n  color: #991B1B;\n}\n.preview-priority.prio-high {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.preview-priority.prio-normal {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.preview-priority.prio-info {\n  background: #DBEAFE;\n  color: #1D4ED8;\n}\n.preview-pin {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--text-muted);\n}\n.preview-title {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 6px;\n  line-height: 1.4;\n}\n.preview-text {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0 0 10px;\n  line-height: 1.5;\n  font-style: italic;\n}\n.preview-meta {\n  display: flex;\n  gap: 12px;\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-muted);\n}\n.action-bar {\n  position: fixed;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  z-index: 100;\n  background: var(--card);\n  border-top: 1px solid var(--border);\n  padding: 16px 32px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.07);\n}\n@media (max-width: 768px) {\n  .action-bar {\n    flex-direction: column;\n    gap: 12px;\n    padding: 12px 16px;\n  }\n}\n.action-bar-left {\n  display: flex;\n  align-items: center;\n}\n.action-bar-right {\n  display: flex;\n  gap: 12px;\n}\n.validity-status {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-muted);\n}\n.validity-status i {\n  color: var(--warning);\n  font-size: 14px;\n}\n.btn-cancel,\n.btn-save {\n  padding: 11px 24px;\n  border-radius: 10px;\n  font-size: 14px;\n  font-weight: 800;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  transition: var(--t);\n  border: none;\n}\n.btn-cancel:disabled,\n.btn-save:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n  transform: none !important;\n}\n.btn-cancel {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-medium);\n}\n.btn-cancel:hover:not(:disabled) {\n  border-color: var(--danger);\n  color: var(--danger);\n  background: #FFF5F5;\n}\n.btn-save {\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  box-shadow: 0 2px 8px rgba(20, 54, 45, 0.3);\n}\n.btn-save:hover:not(:disabled) {\n  transform: translateY(-1px);\n  box-shadow: 0 4px 16px rgba(20, 54, 45, 0.35);\n}\n.saving-spinner .spin {\n  animation: spin 0.8s linear infinite;\n  display: inline-block;\n}\n@keyframes spin {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=announcement-form.component.css.map */\n'] }]
  }], () => [{ type: ActivatedRoute }, { type: Router }, { type: AnnouncementService }, { type: ToastService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AnnouncementFormComponent, { className: "AnnouncementFormComponent", filePath: "app/pages/admin/announcements/announcement-form/announcement-form.component.ts", lineNumber: 14 });
})();
export {
  AnnouncementFormComponent
};
//# sourceMappingURL=chunk-INFA3XTW.js.map
