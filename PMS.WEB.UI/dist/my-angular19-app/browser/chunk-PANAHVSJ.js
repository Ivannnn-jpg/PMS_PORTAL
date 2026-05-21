import {
  AnnouncementService
} from "./chunk-ALJKJEPI.js";
import {
  Router,
  RouterModule
} from "./chunk-P42OOR57.js";
import {
  CheckboxControlValueAccessor,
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
  UpperCasePipe,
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
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-NHDL425O.js";
import "./chunk-YP43Q66R.js";

// src/app/pages/admin/announcements/announcements.ts
function AnnouncementsComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25)(1, "div", 26);
    \u0275\u0275element(2, "i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 27)(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "h2");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const stat_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", stat_r2.bgColor);
    \u0275\u0275advance();
    \u0275\u0275classMap(stat_r2.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(stat_r2.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(stat_r2.value);
  }
}
function AnnouncementsComponent_div_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28);
    \u0275\u0275element(1, "div", 29);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Loading announcements...");
    \u0275\u0275elementEnd()();
  }
}
function AnnouncementsComponent_div_33_div_1_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53);
    \u0275\u0275element(1, "i", 54);
    \u0275\u0275text(2, " Pinned");
    \u0275\u0275elementEnd();
  }
}
function AnnouncementsComponent_div_33_div_1_div_23_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 57);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tag_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("#", tag_r4, "");
  }
}
function AnnouncementsComponent_div_33_div_1_div_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 55);
    \u0275\u0275template(1, AnnouncementsComponent_div_33_div_1_div_23_span_1_Template, 2, 1, "span", 56);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ann_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ann_r5.tags);
  }
}
function AnnouncementsComponent_div_33_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 32);
    \u0275\u0275template(1, AnnouncementsComponent_div_33_div_1_div_1_Template, 3, 0, "div", 33);
    \u0275\u0275elementStart(2, "div", 34)(3, "h3", 35);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 36);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "uppercase");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 37)(9, "span");
    \u0275\u0275element(10, "i", 38);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span");
    \u0275\u0275element(14, "i", 39);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 40);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 41);
    \u0275\u0275element(19, "i", 42);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "p", 43);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275template(23, AnnouncementsComponent_div_33_div_1_div_23_Template, 2, 1, "div", 44);
    \u0275\u0275elementStart(24, "div", 45)(25, "button", 46);
    \u0275\u0275listener("click", function AnnouncementsComponent_div_33_div_1_Template_button_click_25_listener() {
      const ann_r5 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r5 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r5.openDetailsModal(ann_r5));
    });
    \u0275\u0275element(26, "i", 47);
    \u0275\u0275text(27, " View");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "button", 46);
    \u0275\u0275listener("click", function AnnouncementsComponent_div_33_div_1_Template_button_click_28_listener() {
      const ann_r5 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r5 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r5.openEditModal(ann_r5));
    });
    \u0275\u0275element(29, "i", 48);
    \u0275\u0275text(30, " Edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "button", 46);
    \u0275\u0275listener("click", function AnnouncementsComponent_div_33_div_1_Template_button_click_31_listener() {
      const ann_r5 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r5 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r5.togglePin(ann_r5));
    });
    \u0275\u0275element(32, "i", 49);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "button", 46);
    \u0275\u0275listener("click", function AnnouncementsComponent_div_33_div_1_Template_button_click_34_listener() {
      const ann_r5 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r5 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r5.toggleStatus(ann_r5));
    });
    \u0275\u0275element(35, "i", 50);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "button", 51);
    \u0275\u0275listener("click", function AnnouncementsComponent_div_33_div_1_Template_button_click_37_listener() {
      const ann_r5 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r5 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r5.deleteAnnouncement(ann_r5.id));
    });
    \u0275\u0275element(38, "i", 52);
    \u0275\u0275text(39, " Delete");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ann_r5 = ctx.$implicit;
    \u0275\u0275classProp("pinned", ann_r5.is_pinned)("inactive", ann_r5.status !== "active");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ann_r5.is_pinned);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ann_r5.title);
    \u0275\u0275advance();
    \u0275\u0275classMap(ann_r5.priority);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 23, ann_r5.priority));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(12, 25, ann_r5.date, "MMM d, y"), "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ann_r5.author, "");
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ann_r5.status === "active");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ann_r5.status === "active" ? "Published" : "Draft", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ann_r5.audience === "active" ? "Active Only" : ann_r5.audience === "new" ? "New Members" : ann_r5.audience === "admin" ? "Admins" : "All Members", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ann_r5.preview);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ann_r5.tags.length);
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate1(" ", ann_r5.is_pinned ? "Unpin" : "Pin", " ");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("bi-lock", ann_r5.status === "active")("bi-unlock", ann_r5.status !== "active");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ann_r5.status === "active" ? "Deactivate" : "Activate", " ");
  }
}
function AnnouncementsComponent_div_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30);
    \u0275\u0275template(1, AnnouncementsComponent_div_33_div_1_Template, 40, 28, "div", 31);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r5.paginatedAnnouncements);
  }
}
function AnnouncementsComponent_div_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 58)(1, "button", 59);
    \u0275\u0275listener("click", function AnnouncementsComponent_div_34_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.changePage(ctx_r5.currentPage - 1));
    });
    \u0275\u0275text(2, "\u2190 Previous");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 59);
    \u0275\u0275listener("click", function AnnouncementsComponent_div_34_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.changePage(ctx_r5.currentPage + 1));
    });
    \u0275\u0275text(6, "Next \u2192");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r5.currentPage === 1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("Page ", ctx_r5.currentPage, " of ", ctx_r5.totalPages, "");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r5.currentPage === ctx_r5.totalPages);
  }
}
function AnnouncementsComponent_ng_template_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 60);
    \u0275\u0275element(1, "i", 61);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "No announcements match your filters.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 62);
    \u0275\u0275listener("click", function AnnouncementsComponent_ng_template_35_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.resetFilters());
    });
    \u0275\u0275text(5, "Reset Filters");
    \u0275\u0275elementEnd()();
  }
}
function AnnouncementsComponent_div_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 63);
    \u0275\u0275listener("click", function AnnouncementsComponent_div_37_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.closeModalOnBackdrop($event));
    });
    \u0275\u0275elementStart(1, "div", 64)(2, "div", 65)(3, "div", 66)(4, "h3");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 67);
    \u0275\u0275listener("click", function AnnouncementsComponent_div_37_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.closeModal());
    });
    \u0275\u0275text(7, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 68)(9, "div", 69)(10, "label");
    \u0275\u0275text(11, "Title *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "input", 70);
    \u0275\u0275twoWayListener("ngModelChange", function AnnouncementsComponent_div_37_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r5 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r5.form.title, $event) || (ctx_r5.form.title = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 69)(14, "label");
    \u0275\u0275text(15, "Short Preview *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "textarea", 71);
    \u0275\u0275twoWayListener("ngModelChange", function AnnouncementsComponent_div_37_Template_textarea_ngModelChange_16_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r5 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r5.form.preview, $event) || (ctx_r5.form.preview = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 69)(18, "label");
    \u0275\u0275text(19, "Full Content *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "textarea", 72);
    \u0275\u0275twoWayListener("ngModelChange", function AnnouncementsComponent_div_37_Template_textarea_ngModelChange_20_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r5 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r5.form.full_content, $event) || (ctx_r5.form.full_content = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 73)(22, "div", 69)(23, "label");
    \u0275\u0275text(24, "Priority");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "select", 74);
    \u0275\u0275twoWayListener("ngModelChange", function AnnouncementsComponent_div_37_Template_select_ngModelChange_25_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r5 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r5.form.priority, $event) || (ctx_r5.form.priority = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(26, "option", 11);
    \u0275\u0275text(27, "Urgent");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "option", 12);
    \u0275\u0275text(29, "High");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "option", 13);
    \u0275\u0275text(31, "Normal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "option", 14);
    \u0275\u0275text(33, "Info");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(34, "div", 69)(35, "label");
    \u0275\u0275text(36, "Publish Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "input", 75);
    \u0275\u0275twoWayListener("ngModelChange", function AnnouncementsComponent_div_37_Template_input_ngModelChange_37_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r5 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r5.form.date, $event) || (ctx_r5.form.date = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "div", 69)(39, "label");
    \u0275\u0275text(40, "Author");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "input", 76);
    \u0275\u0275twoWayListener("ngModelChange", function AnnouncementsComponent_div_37_Template_input_ngModelChange_41_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r5 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r5.form.author, $event) || (ctx_r5.form.author = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(42, "div", 73)(43, "div", 69)(44, "label");
    \u0275\u0275text(45, "Audience");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "select", 74);
    \u0275\u0275twoWayListener("ngModelChange", function AnnouncementsComponent_div_37_Template_select_ngModelChange_46_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r5 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r5.form.audience, $event) || (ctx_r5.form.audience = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(47, "option", 10);
    \u0275\u0275text(48, "All Members");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "option", 15);
    \u0275\u0275text(50, "Active Members Only");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "option", 77);
    \u0275\u0275text(52, "New Members (joined this year)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "option", 78);
    \u0275\u0275text(54, "Admins Only");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(55, "div", 69)(56, "label");
    \u0275\u0275text(57, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "select", 74);
    \u0275\u0275twoWayListener("ngModelChange", function AnnouncementsComponent_div_37_Template_select_ngModelChange_58_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r5 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r5.form.status, $event) || (ctx_r5.form.status = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(59, "option", 15);
    \u0275\u0275text(60, "Published");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "option", 16);
    \u0275\u0275text(62, "Draft (hidden from members)");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(63, "div", 69)(64, "label");
    \u0275\u0275text(65, "Tags (comma separated)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "input", 79);
    \u0275\u0275twoWayListener("ngModelChange", function AnnouncementsComponent_div_37_Template_input_ngModelChange_66_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r5 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r5.tagsString, $event) || (ctx_r5.tagsString = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(67, "div", 80)(68, "label")(69, "input", 81);
    \u0275\u0275twoWayListener("ngModelChange", function AnnouncementsComponent_div_37_Template_input_ngModelChange_69_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r5 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r5.form.is_pinned, $event) || (ctx_r5.form.is_pinned = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(70, " Pin this announcement (shows at top of member feed) ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(71, "div", 82)(72, "button", 62);
    \u0275\u0275listener("click", function AnnouncementsComponent_div_37_Template_button_click_72_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.closeModal());
    });
    \u0275\u0275text(73, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(74, "button", 19);
    \u0275\u0275listener("click", function AnnouncementsComponent_div_37_Template_button_click_74_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.saveAnnouncement());
    });
    \u0275\u0275text(75, "Save");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r5.isEditMode ? "Edit Announcement" : "New Announcement");
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r5.form.title);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r5.form.preview);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r5.form.full_content);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r5.form.priority);
    \u0275\u0275advance(12);
    \u0275\u0275twoWayProperty("ngModel", ctx_r5.form.date);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r5.form.author);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r5.form.audience);
    \u0275\u0275advance(12);
    \u0275\u0275twoWayProperty("ngModel", ctx_r5.form.status);
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r5.tagsString);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r5.form.is_pinned);
  }
}
function AnnouncementsComponent_div_38_div_8_span_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 54);
    \u0275\u0275text(2, " Pinned");
    \u0275\u0275elementEnd();
  }
}
function AnnouncementsComponent_div_38_div_8_div_24_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 57);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tag_r11 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("#", tag_r11, "");
  }
}
function AnnouncementsComponent_div_38_div_8_div_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 91)(1, "strong");
    \u0275\u0275text(2, "Tags:");
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, AnnouncementsComponent_div_38_div_8_div_24_span_3_Template, 2, 1, "span", 56);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r5 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r5.selectedAnnouncement.tags);
  }
}
function AnnouncementsComponent_div_38_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 85)(1, "div", 86)(2, "span", 36);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "uppercase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275element(6, "i", 38);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275element(10, "i", 39);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 40);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, AnnouncementsComponent_div_38_div_8_span_14_Template, 3, 0, "span", 87);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 88)(16, "h4");
    \u0275\u0275text(17, "Preview");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "p");
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "h4");
    \u0275\u0275text(21, "Full Announcement");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 89);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275template(24, AnnouncementsComponent_div_38_div_8_div_24_Template, 4, 1, "div", 90);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r5 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275classMap(ctx_r5.selectedAnnouncement.priority);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 12, ctx_r5.selectedAnnouncement.priority));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 14, ctx_r5.selectedAnnouncement.date), "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r5.selectedAnnouncement.author, "");
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r5.selectedAnnouncement.status === "active");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r5.selectedAnnouncement.status === "active" ? "Active" : "Inactive", " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r5.selectedAnnouncement.is_pinned);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r5.selectedAnnouncement.preview);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r5.selectedAnnouncement.full_content);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r5.selectedAnnouncement.tags.length);
  }
}
function AnnouncementsComponent_div_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 63);
    \u0275\u0275listener("click", function AnnouncementsComponent_div_38_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.closeDetailsModalOnBackdrop($event));
    });
    \u0275\u0275elementStart(1, "div", 83)(2, "div", 65)(3, "div", 66)(4, "h3");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 67);
    \u0275\u0275listener("click", function AnnouncementsComponent_div_38_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.closeDetailsModal());
    });
    \u0275\u0275text(7, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, AnnouncementsComponent_div_38_div_8_Template, 25, 16, "div", 84);
    \u0275\u0275elementStart(9, "div", 82)(10, "button", 62);
    \u0275\u0275listener("click", function AnnouncementsComponent_div_38_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.closeDetailsModal());
    });
    \u0275\u0275text(11, "Close");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 19);
    \u0275\u0275listener("click", function AnnouncementsComponent_div_38_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r5 = \u0275\u0275nextContext();
      ctx_r5.openEditModal(ctx_r5.selectedAnnouncement);
      return \u0275\u0275resetView(ctx_r5.closeDetailsModal());
    });
    \u0275\u0275text(13, "Edit");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r5.selectedAnnouncement == null ? null : ctx_r5.selectedAnnouncement.title);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r5.selectedAnnouncement);
  }
}
function AnnouncementsComponent_div_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 63);
    \u0275\u0275listener("click", function AnnouncementsComponent_div_39_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.cancelDeleteOnBackdrop($event));
    });
    \u0275\u0275elementStart(1, "div", 92)(2, "div", 65)(3, "div", 66)(4, "h3");
    \u0275\u0275text(5, "Confirm Delete");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 67);
    \u0275\u0275listener("click", function AnnouncementsComponent_div_39_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.cancelDelete());
    });
    \u0275\u0275text(7, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 68)(9, "p");
    \u0275\u0275text(10, "Are you sure you want to permanently delete this announcement?");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 82)(12, "button", 62);
    \u0275\u0275listener("click", function AnnouncementsComponent_div_39_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.cancelDelete());
    });
    \u0275\u0275text(13, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 93);
    \u0275\u0275listener("click", function AnnouncementsComponent_div_39_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.confirmDelete());
    });
    \u0275\u0275text(15, "Delete");
    \u0275\u0275elementEnd()()()()();
  }
}
var AnnouncementsComponent = class _AnnouncementsComponent {
  toast;
  announcementService;
  router;
  announcements = [];
  filteredAnnouncements = [];
  isLoading = false;
  showConfirm = false;
  pendingDeleteId = null;
  filters = {
    search: "",
    priority: "all",
    status: "all",
    pinnedOnly: false
  };
  currentPage = 1;
  pageSize = 6;
  totalPages = 1;
  showModal = false;
  showDetailsModal = false;
  isEditMode = false;
  form = this.getEmptyForm();
  tagsString = "";
  selectedAnnouncement = null;
  statsCards = [
    { label: "Total", value: 0, icon: "bi bi-megaphone", bgColor: "#14362D" },
    { label: "Pinned", value: 0, icon: "bi bi-pin-fill", bgColor: "#2C5F53" },
    { label: "Urgent", value: 0, icon: "bi bi-exclamation-triangle-fill", bgColor: "#E8A735" },
    { label: "Active", value: 0, icon: "bi bi-check-circle-fill", bgColor: "#1B7C5E" }
  ];
  constructor(toast, announcementService, router) {
    this.toast = toast;
    this.announcementService = announcementService;
    this.router = router;
  }
  ngOnInit() {
    this.load();
  }
  load() {
    this.isLoading = true;
    this.announcementService.getAll({ limit: 200 }).subscribe({
      next: (res) => {
        this.announcements = res.data;
        this.applyFilters();
        this.updateStats();
        this.isLoading = false;
      },
      error: () => {
        this.toast.show("Failed to load announcements", "danger");
        this.isLoading = false;
      }
    });
  }
  updateStats() {
    this.statsCards[0].value = this.announcements.length;
    this.statsCards[1].value = this.announcements.filter((a) => a.is_pinned).length;
    this.statsCards[2].value = this.announcements.filter((a) => a.priority === "urgent").length;
    this.statsCards[3].value = this.announcements.filter((a) => a.status === "active").length;
  }
  applyFilters() {
    let filtered = [...this.announcements];
    if (this.filters.search.trim()) {
      const term = this.filters.search.toLowerCase();
      filtered = filtered.filter((a) => a.title.toLowerCase().includes(term) || a.preview.toLowerCase().includes(term) || a.full_content.toLowerCase().includes(term));
    }
    if (this.filters.priority !== "all") {
      filtered = filtered.filter((a) => a.priority === this.filters.priority);
    }
    if (this.filters.status !== "all") {
      filtered = filtered.filter((a) => a.status === this.filters.status);
    }
    if (this.filters.pinnedOnly) {
      filtered = filtered.filter((a) => a.is_pinned);
    }
    filtered.sort((a, b) => {
      if (a.is_pinned !== b.is_pinned)
        return a.is_pinned ? -1 : 1;
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
    this.filteredAnnouncements = filtered;
    this.totalPages = Math.ceil(filtered.length / this.pageSize);
    this.currentPage = 1;
  }
  get paginatedAnnouncements() {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredAnnouncements.slice(start, start + this.pageSize);
  }
  changePage(page) {
    this.currentPage = page;
  }
  resetFilters() {
    this.filters = { search: "", priority: "all", status: "all", pinnedOnly: false };
    this.applyFilters();
  }
  getEmptyForm() {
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
  openCreateModal() {
    this.router.navigate(["/admin/announcements/new"]);
  }
  openEditModal(ann) {
    this.router.navigate(["/admin/announcements", ann.id, "edit"]);
  }
  closeModal() {
    this.showModal = false;
  }
  closeModalOnBackdrop(event) {
    if (event.target.classList.contains("modal"))
      this.closeModal();
  }
  saveAnnouncement() {
  }
  togglePin(ann) {
    this.announcementService.togglePin(ann.id).subscribe({
      next: (res) => {
        const idx = this.announcements.findIndex((a) => a.id === ann.id);
        if (idx !== -1)
          this.announcements[idx] = res.data;
        this.updateStats();
        this.applyFilters();
      },
      error: () => this.toast.show("Failed to update pin", "danger")
    });
  }
  toggleStatus(ann) {
    this.announcementService.toggleStatus(ann.id).subscribe({
      next: (res) => {
        const idx = this.announcements.findIndex((a) => a.id === ann.id);
        if (idx !== -1)
          this.announcements[idx] = res.data;
        this.updateStats();
        this.applyFilters();
      },
      error: () => this.toast.show("Failed to update status", "danger")
    });
  }
  deleteAnnouncement(id) {
    this.pendingDeleteId = id;
    this.showConfirm = true;
  }
  confirmDelete() {
    if (!this.pendingDeleteId)
      return;
    this.announcementService.delete(this.pendingDeleteId).subscribe({
      next: () => {
        this.toast.show("Announcement deleted", "danger");
        this.pendingDeleteId = null;
        this.showConfirm = false;
        this.load();
      },
      error: () => this.toast.show("Failed to delete announcement", "danger")
    });
  }
  cancelDelete() {
    this.pendingDeleteId = null;
    this.showConfirm = false;
  }
  cancelDeleteOnBackdrop(event) {
    if (event.target.classList.contains("modal"))
      this.cancelDelete();
  }
  openDetailsModal(ann) {
    this.selectedAnnouncement = ann;
    this.showDetailsModal = true;
  }
  closeDetailsModal() {
    this.showDetailsModal = false;
    this.selectedAnnouncement = null;
  }
  closeDetailsModalOnBackdrop(event) {
    if (event.target.classList.contains("modal"))
      this.closeDetailsModal();
  }
  static \u0275fac = function AnnouncementsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AnnouncementsComponent)(\u0275\u0275directiveInject(ToastService), \u0275\u0275directiveInject(AnnouncementService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AnnouncementsComponent, selectors: [["app-announcements"]], decls: 40, vars: 12, consts: [["emptyState", ""], [1, "announcements-dashboard"], [1, "stats-grid"], ["class", "stat-card", 4, "ngFor", "ngForOf"], [1, "action-bar"], [1, "filters-group"], [1, "search-wrapper"], [1, "bi", "bi-search"], ["type", "text", "placeholder", "Search announcements...", 3, "ngModelChange", "input", "ngModel"], [1, "filter-select", 3, "ngModelChange", "change", "ngModel"], ["value", "all"], ["value", "urgent"], ["value", "high"], ["value", "normal"], ["value", "info"], ["value", "active"], ["value", "inactive"], [1, "checkbox-label"], ["type", "checkbox", 3, "ngModelChange", "change", "ngModel"], [1, "btn-primary", 3, "click"], [1, "bi", "bi-plus-lg"], ["class", "loading-state", 4, "ngIf"], ["class", "announcements-grid", 4, "ngIf", "ngIfElse"], ["class", "pagination", 4, "ngIf"], ["class", "modal", 3, "click", 4, "ngIf"], [1, "stat-card"], [1, "stat-icon"], [1, "stat-info"], [1, "loading-state"], [1, "spinner"], [1, "announcements-grid"], ["class", "announcement-card", 3, "pinned", "inactive", 4, "ngFor", "ngForOf"], [1, "announcement-card"], ["class", "card-badge", 4, "ngIf"], [1, "card-header"], [1, "title"], [1, "priority-tag"], [1, "card-meta"], [1, "bi", "bi-calendar3"], [1, "bi", "bi-person"], [1, "status-badge"], [1, "audience-badge"], [1, "bi", "bi-people"], [1, "preview"], ["class", "tags", 4, "ngIf"], [1, "card-actions"], [1, "action-btn", 3, "click"], [1, "bi", "bi-eye"], [1, "bi", "bi-pencil"], [1, "bi", "bi-pin"], [1, "bi"], [1, "action-btn", "danger", 3, "click"], [1, "bi", "bi-trash"], [1, "card-badge"], [1, "bi", "bi-pin-fill"], [1, "tags"], ["class", "tag", 4, "ngFor", "ngForOf"], [1, "tag"], [1, "pagination"], [3, "click", "disabled"], [1, "empty-state"], [1, "bi", "bi-inbox"], [1, "btn-secondary", 3, "click"], [1, "modal", 3, "click"], [1, "modal-dialog"], [1, "modal-content"], [1, "modal-header"], [1, "close-btn", 3, "click"], [1, "modal-body"], [1, "form-group"], ["type", "text", "placeholder", "Enter title", 1, "form-control", 3, "ngModelChange", "ngModel"], ["rows", "2", "placeholder", "Brief summary...", 1, "form-control", 3, "ngModelChange", "ngModel"], ["rows", "5", "placeholder", "Complete announcement text...", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "form-row"], [1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "date", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "Author name", 1, "form-control", 3, "ngModelChange", "ngModel"], ["value", "new"], ["value", "admin"], ["type", "text", "placeholder", "e.g., news, event, update", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "form-group", "checkbox"], ["type", "checkbox", 3, "ngModelChange", "ngModel"], [1, "modal-footer"], [1, "modal-dialog", "modal-lg"], ["class", "modal-body details-body", 4, "ngIf"], [1, "modal-body", "details-body"], [1, "details-meta"], [4, "ngIf"], [1, "details-content"], [1, "full-text"], ["class", "tags-section", 4, "ngIf"], [1, "tags-section"], [1, "modal-dialog", "modal-sm"], [1, "btn-danger", 3, "click"]], template: function AnnouncementsComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 1)(1, "div", 2);
      \u0275\u0275template(2, AnnouncementsComponent_div_2_Template, 8, 6, "div", 3);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "div", 4)(4, "div", 5)(5, "div", 6);
      \u0275\u0275element(6, "i", 7);
      \u0275\u0275elementStart(7, "input", 8);
      \u0275\u0275twoWayListener("ngModelChange", function AnnouncementsComponent_Template_input_ngModelChange_7_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.filters.search, $event) || (ctx.filters.search = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("input", function AnnouncementsComponent_Template_input_input_7_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.applyFilters());
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "select", 9);
      \u0275\u0275twoWayListener("ngModelChange", function AnnouncementsComponent_Template_select_ngModelChange_8_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.filters.priority, $event) || (ctx.filters.priority = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("change", function AnnouncementsComponent_Template_select_change_8_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.applyFilters());
      });
      \u0275\u0275elementStart(9, "option", 10);
      \u0275\u0275text(10, "All Priorities");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "option", 11);
      \u0275\u0275text(12, "Urgent");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "option", 12);
      \u0275\u0275text(14, "High");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "option", 13);
      \u0275\u0275text(16, "Normal");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "option", 14);
      \u0275\u0275text(18, "Info");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(19, "select", 9);
      \u0275\u0275twoWayListener("ngModelChange", function AnnouncementsComponent_Template_select_ngModelChange_19_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.filters.status, $event) || (ctx.filters.status = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("change", function AnnouncementsComponent_Template_select_change_19_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.applyFilters());
      });
      \u0275\u0275elementStart(20, "option", 10);
      \u0275\u0275text(21, "All Status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "option", 15);
      \u0275\u0275text(23, "Active");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "option", 16);
      \u0275\u0275text(25, "Inactive");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(26, "label", 17)(27, "input", 18);
      \u0275\u0275twoWayListener("ngModelChange", function AnnouncementsComponent_Template_input_ngModelChange_27_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.filters.pinnedOnly, $event) || (ctx.filters.pinnedOnly = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("change", function AnnouncementsComponent_Template_input_change_27_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.applyFilters());
      });
      \u0275\u0275elementEnd();
      \u0275\u0275text(28, " Only pinned ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(29, "button", 19);
      \u0275\u0275listener("click", function AnnouncementsComponent_Template_button_click_29_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.openCreateModal());
      });
      \u0275\u0275element(30, "i", 20);
      \u0275\u0275text(31, " Create Announcement ");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(32, AnnouncementsComponent_div_32_Template, 4, 0, "div", 21)(33, AnnouncementsComponent_div_33_Template, 2, 1, "div", 22)(34, AnnouncementsComponent_div_34_Template, 7, 4, "div", 23)(35, AnnouncementsComponent_ng_template_35_Template, 6, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd();
      \u0275\u0275template(37, AnnouncementsComponent_div_37_Template, 76, 11, "div", 24)(38, AnnouncementsComponent_div_38_Template, 14, 2, "div", 24)(39, AnnouncementsComponent_div_39_Template, 16, 0, "div", 24);
    }
    if (rf & 2) {
      const emptyState_r13 = \u0275\u0275reference(36);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.statsCards);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.filters.search);
      \u0275\u0275advance();
      \u0275\u0275twoWayProperty("ngModel", ctx.filters.priority);
      \u0275\u0275advance(11);
      \u0275\u0275twoWayProperty("ngModel", ctx.filters.status);
      \u0275\u0275advance(8);
      \u0275\u0275twoWayProperty("ngModel", ctx.filters.pinnedOnly);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading && ctx.filteredAnnouncements.length)("ngIfElse", emptyState_r13);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.totalPages > 1);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", ctx.showModal);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showDetailsModal);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showConfirm);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, UpperCasePipe, DatePipe, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel, RouterModule], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.announcements-dashboard[_ngcontent-%COMP%] {\n  background: var(--bg);\n  padding: 28px 32px;\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n}\n@media (max-width: 768px) {\n  .announcements-dashboard[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.hero-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 32px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: var(--r-xl);\n  padding: 24px 32px;\n  color: white;\n}\n.hero-header[_ngcontent-%COMP%]   .hero-text[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 800;\n  margin: 0 0 8px;\n  letter-spacing: -0.3px;\n}\n.hero-header[_ngcontent-%COMP%]   .hero-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  margin: 0;\n  opacity: 0.9;\n}\n.hero-header[_ngcontent-%COMP%]   .hero-icon[_ngcontent-%COMP%] {\n  font-size: 48px;\n  background: rgba(255, 255, 255, 0.15);\n  width: 72px;\n  height: 72px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 60px;\n  backdrop-filter: blur(4px);\n}\n@media (max-width: 768px) {\n  .hero-header[_ngcontent-%COMP%] {\n    flex-direction: column;\n    text-align: center;\n    gap: 16px;\n    padding: 20px 24px;\n  }\n  .hero-header[_ngcontent-%COMP%]   .hero-text[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: 24px;\n  }\n  .hero-header[_ngcontent-%COMP%]   .hero-icon[_ngcontent-%COMP%] {\n    width: 56px;\n    height: 56px;\n    font-size: 32px;\n  }\n}\n.stats-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 20px;\n  margin-bottom: 28px;\n}\n@media (max-width: 1024px) {\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 560px) {\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.stat-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 16px 20px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  cursor: pointer;\n}\n.stat-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   .stat-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  color: var(--text-medium);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 800;\n  margin: 4px 0 0;\n  color: var(--text-dark);\n  line-height: 1.2;\n  letter-spacing: -0.3px;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: white;\n  flex-shrink: 0;\n}\n.action-bar[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 16px 20px;\n  margin-bottom: 24px;\n  display: flex;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 16px;\n  align-items: center;\n  box-shadow: var(--shadow-sm);\n}\n@media (max-width: 768px) {\n  .action-bar[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n}\n.filters-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n  align-items: center;\n}\n.search-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 40px;\n  padding: 0 14px;\n  gap: 8px;\n  height: 44px;\n  transition: var(--t);\n}\n.search-wrapper[_ngcontent-%COMP%]:focus-within {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.search-wrapper[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--text-muted);\n  font-size: 14px;\n}\n.search-wrapper[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  border: none;\n  background: transparent;\n  padding: 0;\n  width: 200px;\n  outline: none;\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n}\n.search-wrapper[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  color: var(--text-muted);\n}\n.filter-select[_ngcontent-%COMP%] {\n  height: 44px;\n  padding: 0 12px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  background: var(--bg);\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n  outline: none;\n  cursor: pointer;\n  transition: var(--t);\n}\n.filter-select[_ngcontent-%COMP%]:focus {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.checkbox-label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-medium);\n  cursor: pointer;\n  min-height: 44px;\n}\n.checkbox-label[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  accent-color: var(--accent);\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  border: none;\n  height: 44px;\n  padding: 0 20px;\n  border-radius: var(--r);\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.btn-primary[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.announcements-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));\n  gap: 20px;\n  margin-top: 8px;\n}\n@media (max-width: 640px) {\n  .announcements-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.announcement-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  box-shadow: var(--shadow-sm);\n  padding: 20px;\n  transition: var(--t);\n  position: relative;\n}\n.announcement-card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.announcement-card.pinned[_ngcontent-%COMP%] {\n  border-left: 4px solid var(--primary);\n}\n.announcement-card.inactive[_ngcontent-%COMP%] {\n  opacity: 0.75;\n  background: #F9FAFB;\n}\n.card-badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 14px;\n  right: 14px;\n  background: var(--primary);\n  color: white;\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 10px;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  z-index: 1;\n}\n.card-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  margin-bottom: 10px;\n  padding-right: 80px;\n}\n.card-header[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 800;\n  margin: 0;\n  color: var(--text-dark);\n}\n.priority-tag[_ngcontent-%COMP%] {\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 10px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.priority-tag.urgent[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: #991B1B;\n}\n.priority-tag.high[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.priority-tag.normal[_ngcontent-%COMP%] {\n  background: #E0E7FF;\n  color: #3730A3;\n}\n.priority-tag.info[_ngcontent-%COMP%] {\n  background: #E0F2FE;\n  color: #075985;\n}\n.card-meta[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 14px;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin-bottom: 10px;\n  flex-wrap: wrap;\n  align-items: center;\n}\n.preview[_ngcontent-%COMP%] {\n  color: var(--text-medium);\n  font-size: 13px;\n  line-height: 1.55;\n  margin-bottom: 10px;\n}\n.tags[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-bottom: 14px;\n}\n.tag[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  color: var(--accent);\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 700;\n}\n.card-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px;\n  border-top: 1px solid var(--border);\n  padding-top: 12px;\n}\n.action-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  height: 44px;\n  padding: 0 12px;\n  border-radius: var(--r);\n  font-size: 12.5px;\n  font-weight: 700;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  color: var(--text-medium);\n  transition: var(--t);\n}\n.action-btn[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  color: var(--primary);\n}\n.action-btn.danger[_ngcontent-%COMP%]:hover {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.status-badge[_ngcontent-%COMP%] {\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 800;\n}\n.status-badge.active[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.status-badge[_ngcontent-%COMP%]:not(.active) {\n  background: var(--bg);\n  color: var(--text-medium);\n}\n.audience-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 800;\n  background: #EDE9FE;\n  color: #5B21B6;\n}\n.pagination[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 16px;\n  margin-top: 28px;\n}\n.pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  height: 44px;\n  padding: 0 16px;\n  border-radius: var(--r);\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n  color: var(--text-dark);\n}\n.pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.pagination[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 48px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  color: var(--text-muted);\n}\n.empty-state[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 40px;\n  margin-bottom: 14px;\n  display: block;\n  opacity: 0.6;\n}\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n}\n.loading-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 48px;\n  color: var(--text-muted);\n}\n.loading-state[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border: 3px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n  margin: 0 auto 14px;\n}\n.loading-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.modal[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.55);\n  backdrop-filter: blur(4px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n  padding: 20px;\n  animation: _ngcontent-%COMP%_fadeIn 200ms ease;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n.modal-dialog[_ngcontent-%COMP%] {\n  width: 90%;\n  max-width: 650px;\n  max-height: 90vh;\n  overflow-y: auto;\n  border-radius: var(--r-xl);\n  animation: _ngcontent-%COMP%_slideUp 250ms cubic-bezier(0.2, 0.9, 0.4, 1.1);\n}\n.modal-dialog.modal-lg[_ngcontent-%COMP%] {\n  max-width: 800px;\n}\n.modal-dialog.modal-sm[_ngcontent-%COMP%] {\n  max-width: 400px;\n}\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.modal-content[_ngcontent-%COMP%] {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  box-shadow: var(--shadow-lg);\n  overflow: hidden;\n}\n.modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 18px 24px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n}\n.modal-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 17px;\n  font-weight: 800;\n  margin: 0;\n}\n.modal-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.15);\n  border: none;\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  font-size: 20px;\n  cursor: pointer;\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n}\n.modal-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]:hover {\n  background: var(--danger);\n  transform: rotate(90deg);\n}\n.modal-body[_ngcontent-%COMP%] {\n  padding: 20px 24px;\n  color: var(--text-dark);\n}\n.modal-footer[_ngcontent-%COMP%] {\n  padding: 14px 24px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  background: var(--bg);\n}\n.form-group[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n  margin-bottom: 6px;\n}\n.form-control[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 44px;\n  padding: 10px 14px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n  background: var(--bg);\n  box-sizing: border-box;\n  transition: var(--t);\n}\n.form-control[_ngcontent-%COMP%]:focus {\n  border-color: var(--accent);\n  outline: none;\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n  background: var(--card);\n}\ntextarea.form-control[_ngcontent-%COMP%] {\n  min-height: 100px;\n  resize: vertical;\n}\n.form-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 14px;\n  flex-wrap: wrap;\n}\n.form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 140px;\n}\n.checkbox[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n.checkbox[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n  min-height: 44px;\n  cursor: pointer;\n  color: var(--text-dark);\n}\n.checkbox[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  accent-color: var(--accent);\n}\n.btn-secondary[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  height: 44px;\n  padding: 0 16px;\n  border-radius: var(--r);\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n  color: var(--text-dark);\n}\n.btn-secondary[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.btn-danger[_ngcontent-%COMP%] {\n  background: var(--danger);\n  color: white;\n  border: none;\n  height: 44px;\n  padding: 0 16px;\n  border-radius: var(--r);\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-danger[_ngcontent-%COMP%]:hover {\n  background: #B91C1C;\n  transform: translateY(-1px);\n}\n.details-body[_ngcontent-%COMP%]   .details-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 14px;\n  margin-bottom: 20px;\n  padding-bottom: 14px;\n  border-bottom: 1px solid var(--border);\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  align-items: center;\n}\n.details-body[_ngcontent-%COMP%]   .details-content[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 16px 0 8px;\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.details-body[_ngcontent-%COMP%]   .full-text[_ngcontent-%COMP%] {\n  background: var(--bg);\n  padding: 14px 16px;\n  border-radius: var(--r);\n  font-size: 14px;\n  line-height: 1.65;\n  white-space: pre-wrap;\n  color: var(--text-dark);\n}\n.details-body[_ngcontent-%COMP%]   .tags-section[_ngcontent-%COMP%] {\n  margin-top: 14px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.details-body[_ngcontent-%COMP%]   .tags-section[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--text-medium);\n}\n.details-body[_ngcontent-%COMP%]   .tags-section[_ngcontent-%COMP%]   .tag[_ngcontent-%COMP%] {\n  display: inline-block;\n  margin: 0;\n}\n@media (max-width: 768px) {\n  .action-bar[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .filters-group[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n  }\n  .search-wrapper[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n    width: auto;\n  }\n  .modal-header[_ngcontent-%COMP%] {\n    padding: 14px 20px;\n  }\n  .modal-body[_ngcontent-%COMP%] {\n    padding: 16px 20px;\n  }\n}\n/*# sourceMappingURL=announcements.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AnnouncementsComponent, [{
    type: Component,
    args: [{ selector: "app-announcements", standalone: true, imports: [CommonModule, FormsModule, RouterModule], template: `<div class="announcements-dashboard">

  <!-- STATS CARDS -->
  <div class="stats-grid">
    <div class="stat-card" *ngFor="let stat of statsCards">
      <div class="stat-icon" [style.backgroundColor]="stat.bgColor">
        <i [class]="stat.icon"></i>
      </div>
      <div class="stat-info">
        <span>{{ stat.label }}</span>
        <h2>{{ stat.value }}</h2>
      </div>
    </div>
  </div>

  <!-- ACTION BAR (filters + create button) \u2013 consistent with election component -->
  <div class="action-bar">
    <div class="filters-group">
      <div class="search-wrapper">
        <i class="bi bi-search"></i>
        <input type="text" [(ngModel)]="filters.search" placeholder="Search announcements..." (input)="applyFilters()">
      </div>
      <select [(ngModel)]="filters.priority" (change)="applyFilters()" class="filter-select">
        <option value="all">All Priorities</option>
        <option value="urgent">Urgent</option>
        <option value="high">High</option>
        <option value="normal">Normal</option>
        <option value="info">Info</option>
      </select>
      <select [(ngModel)]="filters.status" (change)="applyFilters()" class="filter-select">
        <option value="all">All Status</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>
      <label class="checkbox-label">
        <input type="checkbox" [(ngModel)]="filters.pinnedOnly" (change)="applyFilters()"> Only pinned
      </label>
    </div>
    <button class="btn-primary" (click)="openCreateModal()">
      <i class="bi bi-plus-lg"></i> Create Announcement
    </button>
  </div>

  <!-- LOADING -->
  <div *ngIf="isLoading" class="loading-state">
    <div class="spinner"></div>
    <p>Loading announcements...</p>
  </div>

  <!-- ANNOUNCEMENTS GRID -->
  <div *ngIf="!isLoading && filteredAnnouncements.length; else emptyState" class="announcements-grid">
    <div class="announcement-card" *ngFor="let ann of paginatedAnnouncements" 
         [class.pinned]="ann.is_pinned" [class.inactive]="ann.status !== 'active'">
      <div class="card-badge" *ngIf="ann.is_pinned"><i class="bi bi-pin-fill"></i> Pinned</div>
      <div class="card-header">
        <h3 class="title">{{ ann.title }}</h3>
        <span class="priority-tag" [class]="ann.priority">{{ ann.priority | uppercase }}</span>
      </div>
      <div class="card-meta">
        <span><i class="bi bi-calendar3"></i> {{ ann.date | date:'MMM d, y' }}</span>
        <span><i class="bi bi-person"></i> {{ ann.author }}</span>
        <span class="status-badge" [class.active]="ann.status === 'active'">
          {{ ann.status === 'active' ? 'Published' : 'Draft' }}
        </span>
        <span class="audience-badge">
          <i class="bi bi-people"></i>
          {{ ann.audience === 'active' ? 'Active Only' : ann.audience === 'new' ? 'New Members' : ann.audience === 'admin' ? 'Admins' : 'All Members' }}
        </span>
      </div>
      <p class="preview">{{ ann.preview }}</p>
      <div class="tags" *ngIf="ann.tags.length">
        <span class="tag" *ngFor="let tag of ann.tags">#{{ tag }}</span>
      </div>
      <div class="card-actions">
        <button class="action-btn" (click)="openDetailsModal(ann)"><i class="bi bi-eye"></i> View</button>
        <button class="action-btn" (click)="openEditModal(ann)"><i class="bi bi-pencil"></i> Edit</button>
        <button class="action-btn" (click)="togglePin(ann)">
          <i class="bi bi-pin"></i> {{ ann.is_pinned ? 'Unpin' : 'Pin' }}
        </button>
        <button class="action-btn" (click)="toggleStatus(ann)">
          <i class="bi" [class.bi-lock]="ann.status === 'active'" [class.bi-unlock]="ann.status !== 'active'"></i>
          {{ ann.status === 'active' ? 'Deactivate' : 'Activate' }}
        </button>
        <button class="action-btn danger" (click)="deleteAnnouncement(ann.id!)"><i class="bi bi-trash"></i> Delete</button>
      </div>
    </div>
  </div>

  <!-- PAGINATION -->
  <div class="pagination" *ngIf="totalPages > 1">
    <button [disabled]="currentPage === 1" (click)="changePage(currentPage-1)">\u2190 Previous</button>
    <span>Page {{ currentPage }} of {{ totalPages }}</span>
    <button [disabled]="currentPage === totalPages" (click)="changePage(currentPage+1)">Next \u2192</button>
  </div>

  <ng-template #emptyState>
    <div class="empty-state">
      <i class="bi bi-inbox"></i>
      <p>No announcements match your filters.</p>
      <button class="btn-secondary" (click)="resetFilters()">Reset Filters</button>
    </div>
  </ng-template>
</div>

<!-- CREATE / EDIT MODAL -->
<div class="modal" *ngIf="showModal" (click)="closeModalOnBackdrop($event)">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h3>{{ isEditMode ? 'Edit Announcement' : 'New Announcement' }}</h3>
        <button class="close-btn" (click)="closeModal()">&times;</button>
      </div>
      <div class="modal-body">
        <div class="form-group">
          <label>Title *</label>
          <input type="text" [(ngModel)]="form.title" class="form-control" placeholder="Enter title">
        </div>
        <div class="form-group">
          <label>Short Preview *</label>
          <textarea [(ngModel)]="form.preview" rows="2" class="form-control" placeholder="Brief summary..."></textarea>
        </div>
        <div class="form-group">
          <label>Full Content *</label>
          <textarea [(ngModel)]="form.full_content" rows="5" class="form-control" placeholder="Complete announcement text..."></textarea>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Priority</label>
            <select [(ngModel)]="form.priority" class="form-control">
              <option value="urgent">Urgent</option>
              <option value="high">High</option>
              <option value="normal">Normal</option>
              <option value="info">Info</option>
            </select>
          </div>
          <div class="form-group">
            <label>Publish Date</label>
            <input type="date" [(ngModel)]="form.date" class="form-control">
          </div>
          <div class="form-group">
            <label>Author</label>
            <input type="text" [(ngModel)]="form.author" class="form-control" placeholder="Author name">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Audience</label>
            <select [(ngModel)]="form.audience" class="form-control">
              <option value="all">All Members</option>
              <option value="active">Active Members Only</option>
              <option value="new">New Members (joined this year)</option>
              <option value="admin">Admins Only</option>
            </select>
          </div>
          <div class="form-group">
            <label>Status</label>
            <select [(ngModel)]="form.status" class="form-control">
              <option value="active">Published</option>
              <option value="inactive">Draft (hidden from members)</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label>Tags (comma separated)</label>
          <input type="text" [(ngModel)]="tagsString" class="form-control" placeholder="e.g., news, event, update">
        </div>
        <div class="form-group checkbox">
          <label>
            <input type="checkbox" [(ngModel)]="form.is_pinned"> Pin this announcement (shows at top of member feed)
          </label>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn-secondary" (click)="closeModal()">Cancel</button>
        <button class="btn-primary" (click)="saveAnnouncement()">Save</button>
      </div>
    </div>
  </div>
</div>

<!-- DETAILS MODAL -->
<div class="modal" *ngIf="showDetailsModal" (click)="closeDetailsModalOnBackdrop($event)">
  <div class="modal-dialog modal-lg">
    <div class="modal-content">
      <div class="modal-header">
        <h3>{{ selectedAnnouncement?.title }}</h3>
        <button class="close-btn" (click)="closeDetailsModal()">&times;</button>
      </div>
      <div class="modal-body details-body" *ngIf="selectedAnnouncement">
        <div class="details-meta">
          <span class="priority-tag" [class]="selectedAnnouncement.priority">{{ selectedAnnouncement.priority | uppercase }}</span>
          <span><i class="bi bi-calendar3"></i> {{ selectedAnnouncement.date | date }}</span>
          <span><i class="bi bi-person"></i> {{ selectedAnnouncement.author }}</span>
          <span class="status-badge" [class.active]="selectedAnnouncement.status === 'active'">
            {{ selectedAnnouncement.status === 'active' ? 'Active' : 'Inactive' }}
          </span>
          <span *ngIf="selectedAnnouncement.is_pinned"><i class="bi bi-pin-fill"></i> Pinned</span>
        </div>
        <div class="details-content">
          <h4>Preview</h4>
          <p>{{ selectedAnnouncement.preview }}</p>
          <h4>Full Announcement</h4>
          <div class="full-text">{{ selectedAnnouncement.full_content }}</div>
          <div class="tags-section" *ngIf="selectedAnnouncement.tags.length">
            <strong>Tags:</strong>
            <span class="tag" *ngFor="let tag of selectedAnnouncement.tags">#{{ tag }}</span>
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn-secondary" (click)="closeDetailsModal()">Close</button>
        <button class="btn-primary" (click)="openEditModal(selectedAnnouncement!); closeDetailsModal()">Edit</button>
      </div>
    </div>
  </div>
</div>

<!-- DELETE CONFIRMATION MODAL -->
<div class="modal" *ngIf="showConfirm" (click)="cancelDeleteOnBackdrop($event)">
  <div class="modal-dialog modal-sm">
    <div class="modal-content">
      <div class="modal-header">
        <h3>Confirm Delete</h3>
        <button class="close-btn" (click)="cancelDelete()">&times;</button>
      </div>
      <div class="modal-body">
        <p>Are you sure you want to permanently delete this announcement?</p>
      </div>
      <div class="modal-footer">
        <button class="btn-secondary" (click)="cancelDelete()">Cancel</button>
        <button class="btn-danger" (click)="confirmDelete()">Delete</button>
      </div>
    </div>
  </div>
</div>`, styles: ['/* src/app/pages/admin/announcements/announcements.css */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.announcements-dashboard {\n  background: var(--bg);\n  padding: 28px 32px;\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n}\n@media (max-width: 768px) {\n  .announcements-dashboard {\n    padding: 16px;\n  }\n}\n.hero-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 32px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: var(--r-xl);\n  padding: 24px 32px;\n  color: white;\n}\n.hero-header .hero-text h1 {\n  font-size: 28px;\n  font-weight: 800;\n  margin: 0 0 8px;\n  letter-spacing: -0.3px;\n}\n.hero-header .hero-text p {\n  font-size: 14px;\n  font-weight: 500;\n  margin: 0;\n  opacity: 0.9;\n}\n.hero-header .hero-icon {\n  font-size: 48px;\n  background: rgba(255, 255, 255, 0.15);\n  width: 72px;\n  height: 72px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 60px;\n  backdrop-filter: blur(4px);\n}\n@media (max-width: 768px) {\n  .hero-header {\n    flex-direction: column;\n    text-align: center;\n    gap: 16px;\n    padding: 20px 24px;\n  }\n  .hero-header .hero-text h1 {\n    font-size: 24px;\n  }\n  .hero-header .hero-icon {\n    width: 56px;\n    height: 56px;\n    font-size: 32px;\n  }\n}\n.stats-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 20px;\n  margin-bottom: 28px;\n}\n@media (max-width: 1024px) {\n  .stats-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 560px) {\n  .stats-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.stat-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 16px 20px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  cursor: pointer;\n}\n.stat-card:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.stat-card .stat-info .stat-label {\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  color: var(--text-medium);\n}\n.stat-card .stat-info h2 {\n  font-size: 28px;\n  font-weight: 800;\n  margin: 4px 0 0;\n  color: var(--text-dark);\n  line-height: 1.2;\n  letter-spacing: -0.3px;\n}\n.stat-card .stat-icon {\n  width: 48px;\n  height: 48px;\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: white;\n  flex-shrink: 0;\n}\n.action-bar {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 16px 20px;\n  margin-bottom: 24px;\n  display: flex;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 16px;\n  align-items: center;\n  box-shadow: var(--shadow-sm);\n}\n@media (max-width: 768px) {\n  .action-bar {\n    flex-direction: column;\n    align-items: stretch;\n  }\n}\n.filters-group {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n  align-items: center;\n}\n.search-wrapper {\n  display: flex;\n  align-items: center;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 40px;\n  padding: 0 14px;\n  gap: 8px;\n  height: 44px;\n  transition: var(--t);\n}\n.search-wrapper:focus-within {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.search-wrapper i {\n  color: var(--text-muted);\n  font-size: 14px;\n}\n.search-wrapper input {\n  border: none;\n  background: transparent;\n  padding: 0;\n  width: 200px;\n  outline: none;\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n}\n.search-wrapper input::placeholder {\n  color: var(--text-muted);\n}\n.filter-select {\n  height: 44px;\n  padding: 0 12px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  background: var(--bg);\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n  outline: none;\n  cursor: pointer;\n  transition: var(--t);\n}\n.filter-select:focus {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.checkbox-label {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-medium);\n  cursor: pointer;\n  min-height: 44px;\n}\n.checkbox-label input {\n  accent-color: var(--accent);\n}\n.btn-primary {\n  background: var(--primary);\n  color: white;\n  border: none;\n  height: 44px;\n  padding: 0 20px;\n  border-radius: var(--r);\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.btn-primary:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.announcements-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));\n  gap: 20px;\n  margin-top: 8px;\n}\n@media (max-width: 640px) {\n  .announcements-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.announcement-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  box-shadow: var(--shadow-sm);\n  padding: 20px;\n  transition: var(--t);\n  position: relative;\n}\n.announcement-card:hover {\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.announcement-card.pinned {\n  border-left: 4px solid var(--primary);\n}\n.announcement-card.inactive {\n  opacity: 0.75;\n  background: #F9FAFB;\n}\n.card-badge {\n  position: absolute;\n  top: 14px;\n  right: 14px;\n  background: var(--primary);\n  color: white;\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 10px;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  z-index: 1;\n}\n.card-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  margin-bottom: 10px;\n  padding-right: 80px;\n}\n.card-header .title {\n  font-size: 15px;\n  font-weight: 800;\n  margin: 0;\n  color: var(--text-dark);\n}\n.priority-tag {\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 10px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.priority-tag.urgent {\n  background: #FEE2E2;\n  color: #991B1B;\n}\n.priority-tag.high {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.priority-tag.normal {\n  background: #E0E7FF;\n  color: #3730A3;\n}\n.priority-tag.info {\n  background: #E0F2FE;\n  color: #075985;\n}\n.card-meta {\n  display: flex;\n  gap: 14px;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin-bottom: 10px;\n  flex-wrap: wrap;\n  align-items: center;\n}\n.preview {\n  color: var(--text-medium);\n  font-size: 13px;\n  line-height: 1.55;\n  margin-bottom: 10px;\n}\n.tags {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-bottom: 14px;\n}\n.tag {\n  background: var(--accent-light);\n  color: var(--accent);\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 700;\n}\n.card-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px;\n  border-top: 1px solid var(--border);\n  padding-top: 12px;\n}\n.action-btn {\n  background: none;\n  border: none;\n  height: 44px;\n  padding: 0 12px;\n  border-radius: var(--r);\n  font-size: 12.5px;\n  font-weight: 700;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  color: var(--text-medium);\n  transition: var(--t);\n}\n.action-btn:hover {\n  background: var(--accent-light);\n  color: var(--primary);\n}\n.action-btn.danger:hover {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.status-badge {\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 800;\n}\n.status-badge.active {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.status-badge:not(.active) {\n  background: var(--bg);\n  color: var(--text-medium);\n}\n.audience-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 800;\n  background: #EDE9FE;\n  color: #5B21B6;\n}\n.pagination {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 16px;\n  margin-top: 28px;\n}\n.pagination button {\n  background: var(--card);\n  border: 1px solid var(--border);\n  height: 44px;\n  padding: 0 16px;\n  border-radius: var(--r);\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n  color: var(--text-dark);\n}\n.pagination button:hover:not(:disabled) {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.pagination button:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.pagination span {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.empty-state {\n  text-align: center;\n  padding: 48px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  color: var(--text-muted);\n}\n.empty-state i {\n  font-size: 40px;\n  margin-bottom: 14px;\n  display: block;\n  opacity: 0.6;\n}\n.empty-state p {\n  font-size: 14px;\n  font-weight: 500;\n}\n.loading-state {\n  text-align: center;\n  padding: 48px;\n  color: var(--text-muted);\n}\n.loading-state .spinner {\n  width: 40px;\n  height: 40px;\n  border: 3px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n  margin: 0 auto 14px;\n}\n.loading-state p {\n  font-size: 14px;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.modal {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.55);\n  backdrop-filter: blur(4px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n  padding: 20px;\n  animation: fadeIn 200ms ease;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n.modal-dialog {\n  width: 90%;\n  max-width: 650px;\n  max-height: 90vh;\n  overflow-y: auto;\n  border-radius: var(--r-xl);\n  animation: slideUp 250ms cubic-bezier(0.2, 0.9, 0.4, 1.1);\n}\n.modal-dialog.modal-lg {\n  max-width: 800px;\n}\n.modal-dialog.modal-sm {\n  max-width: 400px;\n}\n@keyframes slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.modal-content {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  box-shadow: var(--shadow-lg);\n  overflow: hidden;\n}\n.modal-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 18px 24px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n}\n.modal-header h3 {\n  font-size: 17px;\n  font-weight: 800;\n  margin: 0;\n}\n.modal-header .close-btn {\n  background: rgba(255, 255, 255, 0.15);\n  border: none;\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  font-size: 20px;\n  cursor: pointer;\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n}\n.modal-header .close-btn:hover {\n  background: var(--danger);\n  transform: rotate(90deg);\n}\n.modal-body {\n  padding: 20px 24px;\n  color: var(--text-dark);\n}\n.modal-footer {\n  padding: 14px 24px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  background: var(--bg);\n}\n.form-group {\n  margin-bottom: 16px;\n}\n.form-group label {\n  display: block;\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n  margin-bottom: 6px;\n}\n.form-control {\n  width: 100%;\n  min-height: 44px;\n  padding: 10px 14px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n  background: var(--bg);\n  box-sizing: border-box;\n  transition: var(--t);\n}\n.form-control:focus {\n  border-color: var(--accent);\n  outline: none;\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n  background: var(--card);\n}\ntextarea.form-control {\n  min-height: 100px;\n  resize: vertical;\n}\n.form-row {\n  display: flex;\n  gap: 14px;\n  flex-wrap: wrap;\n}\n.form-row .form-group {\n  flex: 1;\n  min-width: 140px;\n}\n.checkbox {\n  display: flex;\n  align-items: center;\n}\n.checkbox label {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n  min-height: 44px;\n  cursor: pointer;\n  color: var(--text-dark);\n}\n.checkbox input {\n  accent-color: var(--accent);\n}\n.btn-secondary {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  height: 44px;\n  padding: 0 16px;\n  border-radius: var(--r);\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n  color: var(--text-dark);\n}\n.btn-secondary:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.btn-danger {\n  background: var(--danger);\n  color: white;\n  border: none;\n  height: 44px;\n  padding: 0 16px;\n  border-radius: var(--r);\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-danger:hover {\n  background: #B91C1C;\n  transform: translateY(-1px);\n}\n.details-body .details-meta {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 14px;\n  margin-bottom: 20px;\n  padding-bottom: 14px;\n  border-bottom: 1px solid var(--border);\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  align-items: center;\n}\n.details-body .details-content h4 {\n  margin: 16px 0 8px;\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.details-body .full-text {\n  background: var(--bg);\n  padding: 14px 16px;\n  border-radius: var(--r);\n  font-size: 14px;\n  line-height: 1.65;\n  white-space: pre-wrap;\n  color: var(--text-dark);\n}\n.details-body .tags-section {\n  margin-top: 14px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.details-body .tags-section strong {\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--text-medium);\n}\n.details-body .tags-section .tag {\n  display: inline-block;\n  margin: 0;\n}\n@media (max-width: 768px) {\n  .action-bar {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .filters-group {\n    flex-wrap: wrap;\n  }\n  .search-wrapper input {\n    width: auto;\n  }\n  .modal-header {\n    padding: 14px 20px;\n  }\n  .modal-body {\n    padding: 16px 20px;\n  }\n}\n/*# sourceMappingURL=announcements.css.map */\n'] }]
  }], () => [{ type: ToastService }, { type: AnnouncementService }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AnnouncementsComponent, { className: "AnnouncementsComponent", filePath: "app/pages/admin/announcements/announcements.ts", lineNumber: 15 });
})();
export {
  AnnouncementsComponent
};
//# sourceMappingURL=chunk-PANAHVSJ.js.map
