import {
  ElectionService
} from "./chunk-BPOXTTNP.js";
import {
  Router,
  RouterModule
} from "./chunk-P42OOR57.js";
import {
  CheckboxControlValueAccessor,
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
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-YP43Q66R.js";

// src/app/pages/admin/elections/elections.ts
function ElectionsComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "div", 18)(2, "span", 19);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h2");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 20);
    \u0275\u0275element(7, "i");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const stat_r1 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(stat_r1.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(stat_r1.value);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", stat_r1.color);
    \u0275\u0275advance();
    \u0275\u0275classMap(stat_r1.icon);
  }
}
function ElectionsComponent_tr_35_button_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 33);
    \u0275\u0275listener("click", function ElectionsComponent_tr_35_button_28_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const election_r3 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.toggleStatus(election_r3));
    });
    \u0275\u0275element(1, "i", 34);
    \u0275\u0275elementEnd();
  }
}
function ElectionsComponent_tr_35_button_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 35);
    \u0275\u0275listener("click", function ElectionsComponent_tr_35_button_29_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const election_r3 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.toggleStatus(election_r3));
    });
    \u0275\u0275element(1, "i", 36);
    \u0275\u0275elementEnd();
  }
}
function ElectionsComponent_tr_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "td");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td");
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "td")(15, "div", 21);
    \u0275\u0275element(16, "div", 22);
    \u0275\u0275elementStart(17, "span");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(19, "td")(20, "span", 23);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "titlecase");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "td", 24)(24, "button", 25);
    \u0275\u0275listener("click", function ElectionsComponent_tr_35_Template_button_click_24_listener() {
      const election_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.viewResults(election_r3));
    });
    \u0275\u0275element(25, "i", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "button", 27);
    \u0275\u0275listener("click", function ElectionsComponent_tr_35_Template_button_click_26_listener() {
      const election_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.openModal(election_r3));
    });
    \u0275\u0275element(27, "i", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275template(28, ElectionsComponent_tr_35_button_28_Template, 2, 0, "button", 29)(29, ElectionsComponent_tr_35_button_29_Template, 2, 0, "button", 30);
    \u0275\u0275elementStart(30, "button", 31);
    \u0275\u0275listener("click", function ElectionsComponent_tr_35_Template_button_click_30_listener() {
      const election_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.confirmDelete(election_r3.id));
    });
    \u0275\u0275element(31, "i", 32);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_3_0;
    let tmp_6_0;
    const election_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(election_r3.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_3_0 = election_r3.ballot == null ? null : election_r3.ballot.length) !== null && tmp_3_0 !== void 0 ? tmp_3_0 : 0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(8, 13, election_r3.start_date, "MMM d, y"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(11, 16, election_r3.end_date, "MMM d, y"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((tmp_6_0 = election_r3.total_voters) !== null && tmp_6_0 !== void 0 ? tmp_6_0 : 0);
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("width", ctx_r3.getTurnout(election_r3), "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r3.getTurnout(election_r3), "%");
    \u0275\u0275advance(2);
    \u0275\u0275classMap(ctx_r3.getStatusClass(election_r3.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(22, 19, election_r3.status), " ");
    \u0275\u0275advance(7);
    \u0275\u0275property("ngIf", election_r3.status !== "active");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", election_r3.status === "active");
  }
}
function ElectionsComponent_tr_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 37);
    \u0275\u0275text(2, "No elections found");
    \u0275\u0275elementEnd()();
  }
}
function ElectionsComponent_div_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 38)(1, "button", 39);
    \u0275\u0275listener("click", function ElectionsComponent_div_37_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.changePage(ctx_r3.currentPage - 1));
    });
    \u0275\u0275text(2, "\u2190 Prev");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 39);
    \u0275\u0275listener("click", function ElectionsComponent_div_37_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.changePage(ctx_r3.currentPage + 1));
    });
    \u0275\u0275text(6, "Next \u2192");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.currentPage === 1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("Page ", ctx_r3.currentPage, " of ", ctx_r3.totalPages, "");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.currentPage === ctx_r3.totalPages);
  }
}
function ElectionsComponent_div_38_div_29_div_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 68)(1, "input", 69);
    \u0275\u0275twoWayListener("ngModelChange", function ElectionsComponent_div_38_div_29_div_11_Template_input_ngModelChange_1_listener($event) {
      const cand_r13 = \u0275\u0275restoreView(_r12).$implicit;
      \u0275\u0275twoWayBindingSet(cand_r13.name, $event) || (cand_r13.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "input", 70);
    \u0275\u0275twoWayListener("ngModelChange", function ElectionsComponent_div_38_div_29_div_11_Template_input_ngModelChange_2_listener($event) {
      const cand_r13 = \u0275\u0275restoreView(_r12).$implicit;
      \u0275\u0275twoWayBindingSet(cand_r13.specialty, $event) || (cand_r13.specialty = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 71);
    \u0275\u0275twoWayListener("ngModelChange", function ElectionsComponent_div_38_div_29_div_11_Template_input_ngModelChange_3_listener($event) {
      const cand_r13 = \u0275\u0275restoreView(_r12).$implicit;
      \u0275\u0275twoWayBindingSet(cand_r13.track, $event) || (cand_r13.track = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 72);
    \u0275\u0275listener("click", function ElectionsComponent_div_38_div_29_div_11_Template_button_click_4_listener() {
      const candIdx_r14 = \u0275\u0275restoreView(_r12).index;
      const posIdx_r11 = \u0275\u0275nextContext().index;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.removeCandidate(posIdx_r11, candIdx_r14));
    });
    \u0275\u0275element(5, "i", 73);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const cand_r13 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", cand_r13.name);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", cand_r13.specialty);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", cand_r13.track);
  }
}
function ElectionsComponent_div_38_div_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 61)(1, "div", 62)(2, "input", 63);
    \u0275\u0275twoWayListener("ngModelChange", function ElectionsComponent_div_38_div_29_Template_input_ngModelChange_2_listener($event) {
      const pos_r10 = \u0275\u0275restoreView(_r9).$implicit;
      \u0275\u0275twoWayBindingSet(pos_r10.name, $event) || (pos_r10.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 64);
    \u0275\u0275listener("click", function ElectionsComponent_div_38_div_29_Template_button_click_3_listener() {
      const posIdx_r11 = \u0275\u0275restoreView(_r9).index;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.removePosition(posIdx_r11));
    });
    \u0275\u0275element(4, "i", 32);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 65)(6, "div", 66)(7, "span");
    \u0275\u0275text(8, "Candidates");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 52);
    \u0275\u0275listener("click", function ElectionsComponent_div_38_div_29_Template_button_click_9_listener() {
      const posIdx_r11 = \u0275\u0275restoreView(_r9).index;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.addCandidate(posIdx_r11));
    });
    \u0275\u0275text(10, "+ Add Candidate");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(11, ElectionsComponent_div_38_div_29_div_11_Template, 6, 3, "div", 67);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const pos_r10 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", pos_r10.name);
    \u0275\u0275advance(9);
    \u0275\u0275property("ngForOf", pos_r10.candidates);
  }
}
function ElectionsComponent_div_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 40)(1, "div", 41)(2, "div", 42)(3, "div", 43)(4, "h3");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 44);
    \u0275\u0275listener("click", function ElectionsComponent_div_38_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeModal());
    });
    \u0275\u0275text(7, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 45)(9, "div", 46)(10, "div", 47)(11, "label");
    \u0275\u0275text(12, "Election Title");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "input", 48);
    \u0275\u0275twoWayListener("ngModelChange", function ElectionsComponent_div_38_Template_input_ngModelChange_13_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.form.title, $event) || (ctx_r3.form.title = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 46)(15, "div", 49)(16, "label");
    \u0275\u0275text(17, "Start Date & Time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "input", 50);
    \u0275\u0275twoWayListener("ngModelChange", function ElectionsComponent_div_38_Template_input_ngModelChange_18_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.form.start_date, $event) || (ctx_r3.form.start_date = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 49)(20, "label");
    \u0275\u0275text(21, "End Date & Time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "input", 50);
    \u0275\u0275twoWayListener("ngModelChange", function ElectionsComponent_div_38_Template_input_ngModelChange_22_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.form.end_date, $event) || (ctx_r3.form.end_date = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "div", 51)(24, "span");
    \u0275\u0275text(25, "Positions & Candidates");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "button", 52);
    \u0275\u0275listener("click", function ElectionsComponent_div_38_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.addPosition());
    });
    \u0275\u0275element(27, "i", 53);
    \u0275\u0275text(28, " Add Position");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(29, ElectionsComponent_div_38_div_29_Template, 12, 2, "div", 54);
    \u0275\u0275elementStart(30, "div", 55)(31, "input", 56);
    \u0275\u0275twoWayListener("ngModelChange", function ElectionsComponent_div_38_Template_input_ngModelChange_31_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.form.is_active, $event) || (ctx_r3.form.is_active = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "label", 57);
    \u0275\u0275text(33, "Activate immediately after saving");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(34, "div", 58)(35, "button", 59);
    \u0275\u0275listener("click", function ElectionsComponent_div_38_Template_button_click_35_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeModal());
    });
    \u0275\u0275text(36, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "button", 9);
    \u0275\u0275listener("click", function ElectionsComponent_div_38_Template_button_click_37_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.saveElection());
    });
    \u0275\u0275text(38, "Save Election");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(39, "div", 60);
    \u0275\u0275listener("click", function ElectionsComponent_div_38_Template_div_click_39_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeModal());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275classProp("show", ctx_r3.showModal);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r3.isEdit ? "Edit Election" : "Create Election");
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.form.title);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.form.start_date);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.form.end_date);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngForOf", ctx_r3.form.positions);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.form.is_active);
  }
}
function ElectionsComponent_div_39_span_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 80);
    \u0275\u0275element(1, "i", 81);
    \u0275\u0275text(2, " LIVE \u2014 refreshes every 15s ");
    \u0275\u0275elementEnd();
  }
}
function ElectionsComponent_div_39_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 82);
    \u0275\u0275element(1, "i", 83);
    \u0275\u0275text(2, " Updating\u2026 ");
    \u0275\u0275elementEnd();
  }
}
function ElectionsComponent_div_39_div_13_div_4_span_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 93);
    \u0275\u0275text(1, "\u{1F451}");
    \u0275\u0275elementEnd();
  }
}
function ElectionsComponent_div_39_div_13_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 87)(1, "div", 88)(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 89);
    \u0275\u0275element(7, "div", 90);
    \u0275\u0275elementStart(8, "span", 91);
    \u0275\u0275text(9);
    \u0275\u0275elementStart(10, "strong");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, ElectionsComponent_div_39_div_13_div_4_span_12_Template, 2, 0, "span", 92);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const candidate_r16 = ctx.$implicit;
    \u0275\u0275classProp("winner", candidate_r16.isWinner);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(candidate_r16.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", candidate_r16.specialty, " \u2022 ", candidate_r16.track, "");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", candidate_r16.percentage, "%");
    \u0275\u0275classProp("winner-bar", candidate_r16.isWinner);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", candidate_r16.votes, " votes ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", candidate_r16.percentage, "%)");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", candidate_r16.isWinner);
  }
}
function ElectionsComponent_div_39_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 84)(1, "h4");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 85);
    \u0275\u0275template(4, ElectionsComponent_div_39_div_13_div_4_Template, 13, 12, "div", 86);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const position_r17 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(position_r17.name);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", position_r17.candidates);
  }
}
function ElectionsComponent_div_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 40)(1, "div", 41)(2, "div", 42)(3, "div", 43)(4, "div", 74)(5, "h3");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 75);
    \u0275\u0275template(8, ElectionsComponent_div_39_span_8_Template, 3, 0, "span", 76)(9, ElectionsComponent_div_39_span_9_Template, 3, 0, "span", 77);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "button", 44);
    \u0275\u0275listener("click", function ElectionsComponent_div_39_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeResultsModal());
    });
    \u0275\u0275text(11, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 78);
    \u0275\u0275template(13, ElectionsComponent_div_39_div_13_Template, 5, 2, "div", 79);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 58)(15, "button", 59);
    \u0275\u0275listener("click", function ElectionsComponent_div_39_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeResultsModal());
    });
    \u0275\u0275text(16, "Close");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(17, "div", 60);
    \u0275\u0275listener("click", function ElectionsComponent_div_39_Template_div_click_17_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeResultsModal());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275classProp("show", ctx_r3.showResultsModal);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("Results: ", ctx_r3.selectedElection == null ? null : ctx_r3.selectedElection.title, "");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", (ctx_r3.selectedElection == null ? null : ctx_r3.selectedElection.status) === "active");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.isRefreshingResults);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", ctx_r3.results);
  }
}
var ElectionsComponent = class _ElectionsComponent {
  electionService;
  toast;
  router;
  isLoading = true;
  isSaving = false;
  elections = [];
  searchTerm = "";
  currentPage = 1;
  pageSize = 5;
  summaryStats = [
    { label: "Active Elections", value: 0, icon: "bi bi-calendar-check", color: "#14362D" },
    { label: "Total Voters", value: 0, icon: "bi bi-people", color: "#2C5F53" },
    { label: "Avg. Turnout", value: "0%", icon: "bi bi-graph-up", color: "#E8A735" },
    { label: "Total Candidates", value: 0, icon: "bi bi-person-badge", color: "#1B7C5E" }
  ];
  showModal = false;
  isEdit = false;
  editId = null;
  form = { title: "", start_date: "", end_date: "", positions: [] };
  showResultsModal = false;
  results = [];
  selectedElection = null;
  isRefreshingResults = false;
  resultsPollTimer = null;
  showConfirm = false;
  pendingStatusChange = null;
  constructor(electionService, toast, router) {
    this.electionService = electionService;
    this.toast = toast;
    this.router = router;
  }
  ngOnInit() {
    this.loadElections();
  }
  ngOnDestroy() {
    this.stopResultsPoll();
  }
  loadElections() {
    this.isLoading = true;
    this.electionService.getAll().subscribe({
      next: (res) => {
        this.elections = res.data;
        this.isLoading = false;
        this.updateStats();
      },
      error: () => {
        this.toast.show("Failed to load elections", "danger");
        this.isLoading = false;
      }
    });
  }
  updateStats() {
    const active = this.elections.filter((e) => e.status === "active").length;
    const totalVoters = this.elections.reduce((s, e) => s + (e.total_voters ?? 0), 0);
    const avgTurnout = this.elections.length ? Math.round(this.elections.reduce((s, e) => {
      const pct = e.total_voters ? (e.votes_cast ?? 0) / e.total_voters * 100 : 0;
      return s + pct;
    }, 0) / this.elections.length) : 0;
    this.summaryStats[0].value = active;
    this.summaryStats[1].value = totalVoters;
    this.summaryStats[2].value = avgTurnout + "%";
    this.summaryStats[3].value = 0;
  }
  get filteredElections() {
    const q = this.searchTerm.toLowerCase();
    return this.elections.filter((e) => e.title.toLowerCase().includes(q));
  }
  get paginatedElections() {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredElections.slice(start, start + this.pageSize);
  }
  get totalPages() {
    return Math.max(1, Math.ceil(this.filteredElections.length / this.pageSize));
  }
  changePage(p) {
    this.currentPage = p;
  }
  getTurnout(e) {
    if (!e.total_voters)
      return 0;
    return Math.round((e.votes_cast ?? 0) / e.total_voters * 100);
  }
  openModal(election) {
    if (election) {
      this.router.navigate(["/admin/elections", election.id, "edit"], { state: { election } });
    } else {
      this.router.navigate(["/admin/elections/new"]);
    }
  }
  closeModal() {
    this.showModal = false;
  }
  addPosition() {
    this.form.positions.push({ name: "", candidates: [{ name: "", specialty: "" }] });
  }
  removePosition(i) {
    this.form.positions.splice(i, 1);
  }
  addCandidate(pi) {
    this.form.positions[pi].candidates.push({ name: "", specialty: "" });
  }
  removeCandidate(pi, ci) {
    this.form.positions[pi].candidates.splice(ci, 1);
  }
  saveElection() {
    if (!this.form.title || !this.form.start_date || !this.form.end_date) {
      this.toast.show("Title, start date and end date are required", "danger");
      return;
    }
    this.isSaving = true;
    if (this.isEdit && this.editId) {
      this.electionService.setStatus(this.editId, "draft").subscribe({
        next: () => {
          this.isSaving = false;
          this.closeModal();
          this.loadElections();
          this.toast.show("Election updated", "success");
        },
        error: (err) => {
          this.isSaving = false;
          this.toast.show(err.error?.message || "Failed", "danger");
        }
      });
      return;
    }
    this.electionService.create(this.form).subscribe({
      next: (res) => __async(this, null, function* () {
        const electionId = res.id;
        for (const pos of this.form.positions) {
          if (!pos.name)
            continue;
          const posRes = yield this.electionService.addPosition(electionId, { name: pos.name, max_votes: 1, sort_order: 0 }).toPromise();
          const posId = posRes.id;
          for (const cand of pos.candidates) {
            if (!cand.name)
              continue;
            yield this.electionService.addCandidate(posId, cand).toPromise();
          }
        }
        this.isSaving = false;
        this.closeModal();
        this.loadElections();
        this.toast.show("Election created", "success");
      }),
      error: (err) => {
        this.isSaving = false;
        this.toast.show(err.error?.message || "Failed to create", "danger");
      }
    });
  }
  toggleStatus(election) {
    const newStatus = election.status === "active" ? "closed" : "active";
    this.pendingStatusChange = { id: election.id, status: newStatus };
    this.showConfirm = true;
  }
  confirmStatusChange() {
    if (!this.pendingStatusChange)
      return;
    const { id, status } = this.pendingStatusChange;
    this.electionService.setStatus(id, status).subscribe({
      next: () => {
        this.loadElections();
        this.toast.show(`Election ${status}`, status === "active" ? "success" : "info");
        this.showConfirm = false;
        this.pendingStatusChange = null;
      },
      error: (err) => {
        this.toast.show(err.error?.message || "Failed", "danger");
        this.showConfirm = false;
      }
    });
  }
  cancelConfirm() {
    this.showConfirm = false;
    this.pendingStatusChange = null;
  }
  viewResults(election) {
    this.selectedElection = election;
    this.fetchResults(election.id);
    this.showResultsModal = true;
    if (election.status === "active") {
      this.startResultsPoll(election.id);
    }
  }
  fetchResults(electionId) {
    this.isRefreshingResults = true;
    this.electionService.getResults(electionId).subscribe({
      next: (res) => {
        const positions = res.data?.ballot ?? [];
        this.results = positions.map((pos) => {
          const total = pos.candidates?.reduce((s, c) => s + (c.votes ?? 0), 0) ?? 0;
          return __spreadProps(__spreadValues({}, pos), {
            candidates: (pos.candidates ?? []).map((c) => __spreadProps(__spreadValues({}, c), {
              percentage: total ? +((c.votes ?? 0) / total * 100).toFixed(1) : 0,
              isWinner: total > 0 && (c.votes ?? 0) === Math.max(...pos.candidates.map((x) => x.votes ?? 0))
            })),
            totalVotes: total
          });
        });
        this.isRefreshingResults = false;
      },
      error: () => {
        this.toast.show("Failed to load results", "danger");
        this.isRefreshingResults = false;
      }
    });
  }
  startResultsPoll(electionId) {
    this.stopResultsPoll();
    this.resultsPollTimer = setInterval(() => {
      if (this.showResultsModal) {
        this.fetchResults(electionId);
      }
    }, 15e3);
  }
  stopResultsPoll() {
    if (this.resultsPollTimer) {
      clearInterval(this.resultsPollTimer);
      this.resultsPollTimer = null;
    }
  }
  closeResultsModal() {
    this.stopResultsPoll();
    this.showResultsModal = false;
    this.results = [];
  }
  confirmDelete(id) {
    if (!confirm("Delete this election permanently?"))
      return;
    this.electionService.delete(id).subscribe({
      next: () => {
        this.loadElections();
        this.toast.show("Election deleted", "success");
      },
      error: () => this.toast.show("Failed to delete election", "danger")
    });
  }
  getStatusClass(status) {
    return { active: "badge-active", closed: "badge-closed", draft: "badge-draft" }[status] ?? "badge-draft";
  }
  static \u0275fac = function ElectionsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ElectionsComponent)(\u0275\u0275directiveInject(ElectionService), \u0275\u0275directiveInject(ToastService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ElectionsComponent, selectors: [["app-elections"]], decls: 40, vars: 7, consts: [[1, "elections-container"], [1, "stats-grid"], ["class", "stat-card", 4, "ngFor", "ngForOf"], [1, "card"], [1, "card-header"], [1, "header-left"], [1, "search-box"], [1, "bi", "bi-search"], ["type", "text", "placeholder", "Search elections...", 3, "ngModelChange", "ngModel"], [1, "btn-primary", 3, "click"], [1, "bi", "bi-plus-lg"], [1, "table-responsive"], [1, "elections-table"], [4, "ngFor", "ngForOf"], [4, "ngIf"], ["class", "pagination", 4, "ngIf"], ["class", "modal", 3, "show", 4, "ngIf"], [1, "stat-card"], [1, "stat-info"], [1, "stat-label"], [1, "stat-icon"], [1, "turnout-bar"], [1, "turnout-fill"], [1, "status-badge"], [1, "actions"], ["title", "Results", 1, "icon-btn", 3, "click"], [1, "bi", "bi-bar-chart"], ["title", "Edit", 1, "icon-btn", 3, "click"], [1, "bi", "bi-pencil"], ["class", "icon-btn", "title", "Activate", 3, "click", 4, "ngIf"], ["class", "icon-btn", "title", "Close", 3, "click", 4, "ngIf"], ["title", "Delete", 1, "icon-btn", "danger", 3, "click"], [1, "bi", "bi-trash"], ["title", "Activate", 1, "icon-btn", 3, "click"], [1, "bi", "bi-play-circle"], ["title", "Close", 1, "icon-btn", 3, "click"], [1, "bi", "bi-lock"], ["colspan", "8", 1, "empty-state"], [1, "pagination"], [3, "click", "disabled"], [1, "modal"], [1, "modal-dialog", "modal-lg"], [1, "modal-content"], [1, "modal-header"], [1, "close-btn", 3, "click"], [1, "modal-body"], [1, "form-row"], [1, "form-group", "full-width"], ["placeholder", "e.g., Annual Board Election 2025", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "form-group"], ["type", "datetime-local", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "section-title"], ["type", "button", 1, "btn-sm", 3, "click"], [1, "bi", "bi-plus"], ["class", "position-card", 4, "ngFor", "ngForOf"], [1, "form-check"], ["type", "checkbox", "id", "activeElection", 3, "ngModelChange", "ngModel"], ["for", "activeElection"], [1, "modal-footer"], [1, "btn-secondary", 3, "click"], [1, "modal-backdrop", 3, "click"], [1, "position-card"], [1, "position-header"], ["placeholder", "Position name (e.g., President)", 1, "position-name", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "icon-btn-sm", 3, "click"], [1, "candidates-section"], [1, "candidates-header"], ["class", "candidate-row", 4, "ngFor", "ngForOf"], [1, "candidate-row"], ["placeholder", "Full name", 1, "cand-name", 3, "ngModelChange", "ngModel"], ["placeholder", "Specialty (e.g., Cardiology)", 1, "cand-specialty", 3, "ngModelChange", "ngModel"], ["placeholder", "Track (e.g., Fellow, Consultant)", 1, "cand-track", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "icon-btn-sm", "danger", 3, "click"], [1, "bi", "bi-x"], [2, "display", "flex", "flex-direction", "column", "gap", "4px"], [2, "display", "flex", "align-items", "center", "gap", "8px", "font-size", "12px", "color", "#7B9085"], ["class", "live-badge-results", 4, "ngIf"], ["style", "color:#2E7D6B;", 4, "ngIf"], [1, "modal-body", "results-body"], ["class", "position-result", 4, "ngFor", "ngForOf"], [1, "live-badge-results"], [1, "bi", "bi-circle-fill", 2, "font-size", "8px", "animation", "pulse 1s infinite"], [2, "color", "#2E7D6B"], [1, "bi", "bi-arrow-repeat", "spin"], [1, "position-result"], [1, "candidate-results"], ["class", "candidate-result-item", 3, "winner", 4, "ngFor", "ngForOf"], [1, "candidate-result-item"], [1, "cand-info"], [1, "vote-bar-container"], [1, "vote-bar", 2, "transition", "width .5s ease"], [1, "vote-stats"], ["class", "winner-crown", 4, "ngIf"], [1, "winner-crown"]], template: function ElectionsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
      \u0275\u0275template(2, ElectionsComponent_div_2_Template, 8, 6, "div", 2);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "h3");
      \u0275\u0275text(7, "Elections");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "div", 6);
      \u0275\u0275element(9, "i", 7);
      \u0275\u0275elementStart(10, "input", 8);
      \u0275\u0275twoWayListener("ngModelChange", function ElectionsComponent_Template_input_ngModelChange_10_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.searchTerm, $event) || (ctx.searchTerm = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(11, "button", 9);
      \u0275\u0275listener("click", function ElectionsComponent_Template_button_click_11_listener() {
        return ctx.openModal();
      });
      \u0275\u0275element(12, "i", 10);
      \u0275\u0275text(13, " Create Election ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(14, "div", 11)(15, "table", 12)(16, "thead")(17, "tr")(18, "th");
      \u0275\u0275text(19, "Title");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "th");
      \u0275\u0275text(21, "Positions");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "th");
      \u0275\u0275text(23, "Start Date");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "th");
      \u0275\u0275text(25, "End Date");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "th");
      \u0275\u0275text(27, "Voters");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "th");
      \u0275\u0275text(29, "Turnout");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "th");
      \u0275\u0275text(31, "Status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "th");
      \u0275\u0275text(33, "Actions");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(34, "tbody");
      \u0275\u0275template(35, ElectionsComponent_tr_35_Template, 32, 21, "tr", 13)(36, ElectionsComponent_tr_36_Template, 3, 0, "tr", 14);
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(37, ElectionsComponent_div_37_Template, 7, 4, "div", 15);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(38, ElectionsComponent_div_38_Template, 40, 8, "div", 16)(39, ElectionsComponent_div_39_Template, 18, 6, "div", 16);
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.summaryStats);
      \u0275\u0275advance(8);
      \u0275\u0275twoWayProperty("ngModel", ctx.searchTerm);
      \u0275\u0275advance(25);
      \u0275\u0275property("ngForOf", ctx.filteredElections);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.filteredElections.length === 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.totalPages > 1);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showModal);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showResultsModal);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, TitleCasePipe, DatePipe, FormsModule, DefaultValueAccessor, CheckboxControlValueAccessor, NgControlStatus, NgModel, RouterModule], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.elections-container[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n}\n@media (max-width: 1024px) {\n  .elections-container[_ngcontent-%COMP%] {\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 768px) {\n  .elections-container[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.hero-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 32px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: var(--r-xl);\n  padding: 24px 32px;\n  color: white;\n}\n.hero-header[_ngcontent-%COMP%]   .hero-text[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 800;\n  margin: 0 0 8px;\n}\n.hero-header[_ngcontent-%COMP%]   .hero-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  opacity: 0.9;\n}\n.hero-header[_ngcontent-%COMP%]   .hero-icon[_ngcontent-%COMP%] {\n  font-size: 48px;\n  background: rgba(255, 255, 255, 0.15);\n  width: 72px;\n  height: 72px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 60px;\n}\n@media (max-width: 768px) {\n  .hero-header[_ngcontent-%COMP%] {\n    flex-direction: column;\n    text-align: center;\n    gap: 16px;\n    padding: 20px 24px;\n  }\n  .hero-header[_ngcontent-%COMP%]   .hero-icon[_ngcontent-%COMP%] {\n    width: 56px;\n    height: 56px;\n    font-size: 32px;\n  }\n}\n.stats-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 20px;\n  margin-bottom: 28px;\n}\n@media (max-width: 1024px) {\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 640px) {\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.stat-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 16px 20px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  cursor: pointer;\n}\n.stat-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   .stat-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  color: var(--text-medium);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 800;\n  margin: 4px 0 0;\n  color: var(--text-dark);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: white;\n  flex-shrink: 0;\n}\n.card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 14px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 800;\n  color: white;\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  background: rgba(255, 255, 255, 0.15);\n  border-radius: 40px;\n  padding: 6px 14px;\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.7);\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: white;\n  font-size: 14px;\n  font-weight: 500;\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  color: rgba(255, 255, 255, 0.5);\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  outline: none;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background: white;\n  color: var(--primary);\n  border: none;\n  padding: 8px 18px;\n  border-radius: var(--r);\n  font-weight: 800;\n  font-size: 14px;\n  cursor: pointer;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.btn-primary[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  transform: translateY(-1px);\n}\n.table-responsive[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.elections-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n.elections-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.elections-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 14px 18px;\n  text-align: left;\n  border-bottom: 1px solid var(--border);\n  font-size: 14px;\n}\n.elections-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: #F0F4F2;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  color: var(--text-medium);\n  font-size: 12px;\n}\n.elections-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  color: var(--text-dark);\n}\n.elections-table[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--accent) !important;\n  font-weight: 800;\n  font-size: 15px;\n}\n.elections-table[_ngcontent-%COMP%]   .turnout-bar[_ngcontent-%COMP%] {\n  width: 110px;\n  background: var(--border);\n  border-radius: 20px;\n  height: 26px;\n  position: relative;\n  overflow: hidden;\n}\n.elections-table[_ngcontent-%COMP%]   .turnout-bar[_ngcontent-%COMP%]   .turnout-fill[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      var(--primary),\n      var(--accent));\n  height: 100%;\n  border-radius: 20px;\n  transition: width 0.3s;\n}\n.elections-table[_ngcontent-%COMP%]   .turnout-bar[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 8px;\n  top: 4px;\n  font-size: 12px;\n  font-weight: 800;\n  color: white;\n  text-shadow: 0 0 1px rgba(0, 0, 0, 0.3);\n}\n.elections-table[_ngcontent-%COMP%]   .status-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 5px 12px;\n  border-radius: 30px;\n  font-size: 12px;\n  font-weight: 800;\n}\n.elections-table[_ngcontent-%COMP%]   .status-badge.status-active[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.elections-table[_ngcontent-%COMP%]   .status-badge.status-closed[_ngcontent-%COMP%] {\n  background: #E5E7EB;\n  color: #1F2937;\n}\n.elections-table[_ngcontent-%COMP%]   .status-badge.status-draft[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.elections-table[_ngcontent-%COMP%]   .icon-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  width: 34px;\n  height: 34px;\n  border-radius: 8px;\n  font-size: 18px;\n  cursor: pointer;\n  color: var(--text-medium);\n  transition: var(--t);\n}\n.elections-table[_ngcontent-%COMP%]   .icon-btn[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  color: var(--accent);\n}\n.elections-table[_ngcontent-%COMP%]   .icon-btn.danger[_ngcontent-%COMP%]:hover {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.elections-table[_ngcontent-%COMP%]   .empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 56px;\n  color: var(--text-muted);\n  font-size: 15px;\n}\n.pagination[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  gap: 12px;\n  padding: 16px 20px;\n  border-top: 1px solid var(--border);\n}\n.pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  padding: 6px 14px;\n  border-radius: var(--r);\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  color: var(--text-dark);\n  transition: var(--t);\n}\n.pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--accent-light);\n  border-color: var(--accent);\n}\n.pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.pagination[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-medium);\n}\n.modal[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.65);\n  backdrop-filter: blur(4px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1050;\n}\n.modal.show[_ngcontent-%COMP%] {\n  display: flex;\n}\n.modal[_ngcontent-%COMP%]   .modal-dialog[_ngcontent-%COMP%] {\n  width: 90%;\n  max-width: 900px;\n  max-height: 90vh;\n  background: var(--card);\n  border-radius: var(--r-xl);\n  overflow-y: auto;\n}\n.modal[_ngcontent-%COMP%]   .modal-dialog.modal-lg[_ngcontent-%COMP%] {\n  max-width: 900px;\n}\n.modal[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%] {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  overflow: hidden;\n}\n.modal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 16px 24px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n}\n.modal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 800;\n}\n.modal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 28px;\n  cursor: pointer;\n  color: white;\n  opacity: 0.8;\n}\n.modal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]:hover {\n  opacity: 1;\n  transform: scale(1.1);\n}\n.modal[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%] {\n  padding: 24px;\n  max-height: 60vh;\n  overflow-y: auto;\n  color: var(--text-dark);\n}\n.modal[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%] {\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  background: var(--card);\n}\n.modal[_ngcontent-%COMP%]   .modal-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.5);\n  backdrop-filter: blur(2px);\n  z-index: -1;\n}\n.form-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  margin-bottom: 20px;\n  flex-wrap: wrap;\n}\n.form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 140px;\n}\n.form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 6px;\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n}\n.form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 10px 12px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n}\n.form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--accent);\n  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.1);\n}\n.section-title[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin: 24px 0 16px;\n  padding-bottom: 8px;\n  border-bottom: 1px solid var(--border);\n}\n.section-title[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-weight: 800;\n  color: var(--text-dark);\n  font-size: 15px;\n}\n.section-title[_ngcontent-%COMP%]   .btn-sm[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  color: var(--accent);\n  border: none;\n  padding: 4px 12px;\n  border-radius: 20px;\n  font-weight: 800;\n  font-size: 12px;\n  cursor: pointer;\n}\n.section-title[_ngcontent-%COMP%]   .btn-sm[_ngcontent-%COMP%]:hover {\n  background: var(--accent);\n  color: white;\n}\n.position-card[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 16px;\n  margin-bottom: 16px;\n}\n.position-card[_ngcontent-%COMP%]   .position-header[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  margin-bottom: 16px;\n}\n.position-card[_ngcontent-%COMP%]   .position-header[_ngcontent-%COMP%]   .position-name[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 8px 12px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  font-size: 14px;\n  color: var(--text-dark);\n}\n.position-card[_ngcontent-%COMP%]   .position-header[_ngcontent-%COMP%]   .position-name[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--accent);\n}\n.position-card[_ngcontent-%COMP%]   .position-header[_ngcontent-%COMP%]   .icon-btn-sm[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  cursor: pointer;\n  color: var(--text-medium);\n  font-size: 16px;\n}\n.position-card[_ngcontent-%COMP%]   .position-header[_ngcontent-%COMP%]   .icon-btn-sm[_ngcontent-%COMP%]:hover {\n  color: var(--danger);\n}\n.position-card[_ngcontent-%COMP%]   .candidates-section[_ngcontent-%COMP%]   .candidate-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  margin-bottom: 10px;\n  flex-wrap: wrap;\n}\n.position-card[_ngcontent-%COMP%]   .candidates-section[_ngcontent-%COMP%]   .candidate-row[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 8px 10px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  font-size: 13px;\n  color: var(--text-dark);\n}\n.position-card[_ngcontent-%COMP%]   .candidates-section[_ngcontent-%COMP%]   .candidate-row[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--accent);\n}\n.position-card[_ngcontent-%COMP%]   .candidates-section[_ngcontent-%COMP%]   .candidate-row[_ngcontent-%COMP%]   .icon-btn-sm[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  cursor: pointer;\n  color: var(--text-medium);\n  font-size: 18px;\n}\n.position-card[_ngcontent-%COMP%]   .candidates-section[_ngcontent-%COMP%]   .candidate-row[_ngcontent-%COMP%]   .icon-btn-sm[_ngcontent-%COMP%]:hover {\n  color: var(--danger);\n}\n.form-check[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin: 20px 0 10px;\n}\n.form-check[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  accent-color: var(--accent);\n}\n.form-check[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--text-dark);\n}\n.btn-secondary[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-dark);\n  padding: 10px 20px;\n  border-radius: var(--r);\n  font-weight: 700;\n  font-size: 13px;\n  cursor: pointer;\n}\n.btn-secondary[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.results-body[_ngcontent-%COMP%]   .position-result[_ngcontent-%COMP%] {\n  margin-bottom: 28px;\n}\n.results-body[_ngcontent-%COMP%]   .position-result[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--primary);\n  margin: 0 0 16px;\n  padding-bottom: 8px;\n  border-bottom: 2px solid var(--accent-light);\n}\n.results-body[_ngcontent-%COMP%]   .position-result[_ngcontent-%COMP%]   .candidate-result-item[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n  padding: 12px;\n  border-radius: var(--r-lg);\n  background: var(--bg);\n}\n.results-body[_ngcontent-%COMP%]   .position-result[_ngcontent-%COMP%]   .candidate-result-item.winner[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  border-left: 4px solid var(--accent);\n}\n.results-body[_ngcontent-%COMP%]   .position-result[_ngcontent-%COMP%]   .candidate-result-item[_ngcontent-%COMP%]   .cand-info[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: baseline;\n  flex-wrap: wrap;\n  margin-bottom: 10px;\n}\n.results-body[_ngcontent-%COMP%]   .position-result[_ngcontent-%COMP%]   .candidate-result-item[_ngcontent-%COMP%]   .cand-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.results-body[_ngcontent-%COMP%]   .position-result[_ngcontent-%COMP%]   .candidate-result-item[_ngcontent-%COMP%]   .cand-info[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-medium);\n}\n.results-body[_ngcontent-%COMP%]   .position-result[_ngcontent-%COMP%]   .candidate-result-item[_ngcontent-%COMP%]   .vote-bar-container[_ngcontent-%COMP%] {\n  background: var(--border);\n  border-radius: 20px;\n  height: 28px;\n  position: relative;\n  overflow: hidden;\n}\n.results-body[_ngcontent-%COMP%]   .position-result[_ngcontent-%COMP%]   .candidate-result-item[_ngcontent-%COMP%]   .vote-bar-container[_ngcontent-%COMP%]   .vote-bar[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      var(--primary),\n      var(--accent));\n  height: 100%;\n  transition: width 0.5s ease;\n}\n.results-body[_ngcontent-%COMP%]   .position-result[_ngcontent-%COMP%]   .candidate-result-item[_ngcontent-%COMP%]   .vote-bar-container[_ngcontent-%COMP%]   .vote-stats[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 12px;\n  top: 4px;\n  font-size: 12px;\n  font-weight: 800;\n  color: white;\n}\n.live-badge-results[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: #991B1B;\n  padding: 2px 8px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 800;\n}\n.spin[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_spin 1s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=elections.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ElectionsComponent, [{
    type: Component,
    args: [{ selector: "app-elections", standalone: true, imports: [CommonModule, FormsModule, RouterModule], template: `<div class="elections-container">
  <!-- Summary Stats Cards (Gestalt: proximity grouping) -->
  <div class="stats-grid">
    <div class="stat-card" *ngFor="let stat of summaryStats">
      <div class="stat-info">
        <span class="stat-label">{{ stat.label }}</span>
        <h2>{{ stat.value }}</h2>
      </div>
      <div class="stat-icon" [style.backgroundColor]="stat.color">
        <i [class]="stat.icon"></i>
      </div>
    </div>
  </div>

  <!-- Elections Table Card -->
  <div class="card">
    <div class="card-header">
      <div class="header-left">
        <h3>Elections</h3>
        <div class="search-box">
          <i class="bi bi-search"></i>
          <input type="text" placeholder="Search elections..." [(ngModel)]="searchTerm">
        </div>
      </div>
      <button class="btn-primary" (click)="openModal()">
        <i class="bi bi-plus-lg"></i> Create Election
      </button>
    </div>

    <div class="table-responsive">
      <table class="elections-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Positions</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Voters</th>
            <th>Turnout</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let election of filteredElections">
            <td><strong>{{ election.title }}</strong></td>
            <td>{{ election.ballot?.length ?? 0 }}</td>
            <td>{{ election.start_date | date:'MMM d, y' }}</td>
            <td>{{ election.end_date | date:'MMM d, y' }}</td>
            <td>{{ election.total_voters ?? 0 }}</td>
            <td>
              <div class="turnout-bar">
                <div class="turnout-fill" [style.width.%]="getTurnout(election)"></div>
                <span>{{ getTurnout(election) }}%</span>
              </div>
            </td>
            <td>
              <span class="status-badge" [class]="getStatusClass(election.status)">
                {{ election.status | titlecase }}
              </span>
            </td>
            <td class="actions">
              <button class="icon-btn" title="Results" (click)="viewResults(election)"><i class="bi bi-bar-chart"></i></button>
              <button class="icon-btn" title="Edit" (click)="openModal(election)"><i class="bi bi-pencil"></i></button>
              <button class="icon-btn" *ngIf="election.status !== 'active'" title="Activate" (click)="toggleStatus(election)"><i class="bi bi-play-circle"></i></button>
              <button class="icon-btn" *ngIf="election.status === 'active'" title="Close" (click)="toggleStatus(election)"><i class="bi bi-lock"></i></button>
              <button class="icon-btn danger" title="Delete" (click)="confirmDelete(election.id)"><i class="bi bi-trash"></i></button>
            </td>
          </tr>
          <tr *ngIf="filteredElections.length === 0">
            <td colspan="8" class="empty-state">No elections found</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Simple Pagination (Miller's Law \u2013 chunking) -->
    <div class="pagination" *ngIf="totalPages > 1">
      <button [disabled]="currentPage === 1" (click)="changePage(currentPage-1)">\u2190 Prev</button>
      <span>Page {{ currentPage }} of {{ totalPages }}</span>
      <button [disabled]="currentPage === totalPages" (click)="changePage(currentPage+1)">Next \u2192</button>
    </div>
  </div>
</div>

<!-- Election Modal (Dynamic Position/Candidate Management) -->
<div class="modal" [class.show]="showModal" *ngIf="showModal">
  <div class="modal-dialog modal-lg">
    <div class="modal-content">
      <div class="modal-header">
        <h3>{{ isEdit ? 'Edit Election' : 'Create Election' }}</h3>
        <button class="close-btn" (click)="closeModal()">\xD7</button>
      </div>
      <div class="modal-body">
        <!-- Basic Info -->
        <div class="form-row">
          <div class="form-group full-width">
            <label>Election Title</label>
            <input [(ngModel)]="form.title" class="form-control" placeholder="e.g., Annual Board Election 2025">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Start Date & Time</label>
            <input type="datetime-local" [(ngModel)]="form.start_date" class="form-control">
          </div>
          <div class="form-group">
            <label>End Date & Time</label>
            <input type="datetime-local" [(ngModel)]="form.end_date" class="form-control">
          </div>
        </div>

        <!-- Positions & Candidates (Dynamic) -->
        <div class="section-title">
          <span>Positions & Candidates</span>
          <button type="button" class="btn-sm" (click)="addPosition()"><i class="bi bi-plus"></i> Add Position</button>
        </div>

        <div *ngFor="let pos of form.positions; let posIdx = index" class="position-card">
          <div class="position-header">
            <input [(ngModel)]="pos.name" placeholder="Position name (e.g., President)" class="position-name">
            <button type="button" class="icon-btn-sm" (click)="removePosition(posIdx)"><i class="bi bi-trash"></i></button>
          </div>
          <div class="candidates-section">
            <div class="candidates-header">
              <span>Candidates</span>
              <button type="button" class="btn-sm" (click)="addCandidate(posIdx)">+ Add Candidate</button>
            </div>
            <div *ngFor="let cand of pos.candidates; let candIdx = index" class="candidate-row">
              <input [(ngModel)]="cand.name" placeholder="Full name" class="cand-name">
              <input [(ngModel)]="cand.specialty" placeholder="Specialty (e.g., Cardiology)" class="cand-specialty">
              <input [(ngModel)]="cand.track" placeholder="Track (e.g., Fellow, Consultant)" class="cand-track">
              <button type="button" class="icon-btn-sm danger" (click)="removeCandidate(posIdx, candIdx)"><i class="bi bi-x"></i></button>
            </div>
          </div>
        </div>

        <div class="form-check">
          <input type="checkbox" [(ngModel)]="form.is_active" id="activeElection">
          <label for="activeElection">Activate immediately after saving</label>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn-secondary" (click)="closeModal()">Cancel</button>
        <button class="btn-primary" (click)="saveElection()">Save Election</button>
      </div>
    </div>
  </div>
  <div class="modal-backdrop" (click)="closeModal()"></div>
</div>

<!-- Results Modal with Live Auto-Refresh -->
<div class="modal" [class.show]="showResultsModal" *ngIf="showResultsModal">
  <div class="modal-dialog modal-lg">
    <div class="modal-content">
      <div class="modal-header">
        <div style="display:flex; flex-direction:column; gap:4px;">
          <h3>Results: {{ selectedElection?.title }}</h3>
          <div style="display:flex; align-items:center; gap:8px; font-size:12px; color:#7B9085;">
            <span *ngIf="selectedElection?.status === 'active'" class="live-badge-results">
              <i class="bi bi-circle-fill" style="font-size:8px; animation: pulse 1s infinite;"></i> LIVE \u2014 refreshes every 15s
            </span>
            <span *ngIf="isRefreshingResults" style="color:#2E7D6B;">
              <i class="bi bi-arrow-repeat spin"></i> Updating\u2026
            </span>
          </div>
        </div>
        <button class="close-btn" (click)="closeResultsModal()">\xD7</button>
      </div>
      <div class="modal-body results-body">
        <div *ngFor="let position of results" class="position-result">
          <h4>{{ position.name }}</h4>
          <div class="candidate-results">
            <div *ngFor="let candidate of position.candidates" class="candidate-result-item" [class.winner]="candidate.isWinner">
              <div class="cand-info">
                <strong>{{ candidate.name }}</strong>
                <span>{{ candidate.specialty }} \u2022 {{ candidate.track }}</span>
              </div>
              <div class="vote-bar-container">
                <div class="vote-bar"
                     [style.width.%]="candidate.percentage"
                     [class.winner-bar]="candidate.isWinner"
                     style="transition: width .5s ease;">
                </div>
                <span class="vote-stats">
                  {{ candidate.votes }} votes
                  <strong>({{ candidate.percentage }}%)</strong>
                  <span class="winner-crown" *ngIf="candidate.isWinner">\u{1F451}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn-secondary" (click)="closeResultsModal()">Close</button>
      </div>
    </div>
  </div>
  <div class="modal-backdrop" (click)="closeResultsModal()"></div>
</div>`, styles: ['/* src/app/pages/admin/elections/elections.css */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.elections-container {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n}\n@media (max-width: 1024px) {\n  .elections-container {\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 768px) {\n  .elections-container {\n    padding: 16px;\n  }\n}\n.hero-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 32px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: var(--r-xl);\n  padding: 24px 32px;\n  color: white;\n}\n.hero-header .hero-text h1 {\n  font-size: 28px;\n  font-weight: 800;\n  margin: 0 0 8px;\n}\n.hero-header .hero-text p {\n  font-size: 14px;\n  opacity: 0.9;\n}\n.hero-header .hero-icon {\n  font-size: 48px;\n  background: rgba(255, 255, 255, 0.15);\n  width: 72px;\n  height: 72px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 60px;\n}\n@media (max-width: 768px) {\n  .hero-header {\n    flex-direction: column;\n    text-align: center;\n    gap: 16px;\n    padding: 20px 24px;\n  }\n  .hero-header .hero-icon {\n    width: 56px;\n    height: 56px;\n    font-size: 32px;\n  }\n}\n.stats-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 20px;\n  margin-bottom: 28px;\n}\n@media (max-width: 1024px) {\n  .stats-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 640px) {\n  .stats-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.stat-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 16px 20px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  cursor: pointer;\n}\n.stat-card:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.stat-card .stat-info .stat-label {\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  color: var(--text-medium);\n}\n.stat-card .stat-info h2 {\n  font-size: 28px;\n  font-weight: 800;\n  margin: 4px 0 0;\n  color: var(--text-dark);\n}\n.stat-card .stat-icon {\n  width: 48px;\n  height: 48px;\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: white;\n  flex-shrink: 0;\n}\n.card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.card:hover {\n  box-shadow: var(--shadow-md);\n}\n.card .card-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 14px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.card .card-header .header-left {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n}\n.card .card-header .header-left h3 {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 800;\n  color: white;\n}\n.card .card-header .search-box {\n  display: flex;\n  align-items: center;\n  background: rgba(255, 255, 255, 0.15);\n  border-radius: 40px;\n  padding: 6px 14px;\n}\n.card .card-header .search-box i {\n  color: rgba(255, 255, 255, 0.7);\n}\n.card .card-header .search-box input {\n  background: none;\n  border: none;\n  color: white;\n  font-size: 14px;\n  font-weight: 500;\n}\n.card .card-header .search-box input::placeholder {\n  color: rgba(255, 255, 255, 0.5);\n}\n.card .card-header .search-box input:focus {\n  outline: none;\n}\n.btn-primary {\n  background: white;\n  color: var(--primary);\n  border: none;\n  padding: 8px 18px;\n  border-radius: var(--r);\n  font-weight: 800;\n  font-size: 14px;\n  cursor: pointer;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.btn-primary:hover {\n  background: var(--accent-light);\n  transform: translateY(-1px);\n}\n.table-responsive {\n  overflow-x: auto;\n}\n.elections-table {\n  width: 100%;\n  border-collapse: collapse;\n}\n.elections-table th,\n.elections-table td {\n  padding: 14px 18px;\n  text-align: left;\n  border-bottom: 1px solid var(--border);\n  font-size: 14px;\n}\n.elections-table th {\n  background: #F0F4F2;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  color: var(--text-medium);\n  font-size: 12px;\n}\n.elections-table td {\n  color: var(--text-dark);\n}\n.elections-table strong {\n  color: var(--accent) !important;\n  font-weight: 800;\n  font-size: 15px;\n}\n.elections-table .turnout-bar {\n  width: 110px;\n  background: var(--border);\n  border-radius: 20px;\n  height: 26px;\n  position: relative;\n  overflow: hidden;\n}\n.elections-table .turnout-bar .turnout-fill {\n  background:\n    linear-gradient(\n      90deg,\n      var(--primary),\n      var(--accent));\n  height: 100%;\n  border-radius: 20px;\n  transition: width 0.3s;\n}\n.elections-table .turnout-bar span {\n  position: absolute;\n  left: 8px;\n  top: 4px;\n  font-size: 12px;\n  font-weight: 800;\n  color: white;\n  text-shadow: 0 0 1px rgba(0, 0, 0, 0.3);\n}\n.elections-table .status-badge {\n  display: inline-block;\n  padding: 5px 12px;\n  border-radius: 30px;\n  font-size: 12px;\n  font-weight: 800;\n}\n.elections-table .status-badge.status-active {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.elections-table .status-badge.status-closed {\n  background: #E5E7EB;\n  color: #1F2937;\n}\n.elections-table .status-badge.status-draft {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.elections-table .icon-btn {\n  background: none;\n  border: none;\n  width: 34px;\n  height: 34px;\n  border-radius: 8px;\n  font-size: 18px;\n  cursor: pointer;\n  color: var(--text-medium);\n  transition: var(--t);\n}\n.elections-table .icon-btn:hover {\n  background: var(--accent-light);\n  color: var(--accent);\n}\n.elections-table .icon-btn.danger:hover {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.elections-table .empty-state {\n  text-align: center;\n  padding: 56px;\n  color: var(--text-muted);\n  font-size: 15px;\n}\n.pagination {\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  gap: 12px;\n  padding: 16px 20px;\n  border-top: 1px solid var(--border);\n}\n.pagination button {\n  background: var(--card);\n  border: 1px solid var(--border);\n  padding: 6px 14px;\n  border-radius: var(--r);\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  color: var(--text-dark);\n  transition: var(--t);\n}\n.pagination button:hover:not(:disabled) {\n  background: var(--accent-light);\n  border-color: var(--accent);\n}\n.pagination button:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.pagination span {\n  font-size: 13px;\n  color: var(--text-medium);\n}\n.modal {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.65);\n  backdrop-filter: blur(4px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1050;\n}\n.modal.show {\n  display: flex;\n}\n.modal .modal-dialog {\n  width: 90%;\n  max-width: 900px;\n  max-height: 90vh;\n  background: var(--card);\n  border-radius: var(--r-xl);\n  overflow-y: auto;\n}\n.modal .modal-dialog.modal-lg {\n  max-width: 900px;\n}\n.modal .modal-content {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  overflow: hidden;\n}\n.modal .modal-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 16px 24px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n}\n.modal .modal-header h3 {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 800;\n}\n.modal .modal-header .close-btn {\n  background: none;\n  border: none;\n  font-size: 28px;\n  cursor: pointer;\n  color: white;\n  opacity: 0.8;\n}\n.modal .modal-header .close-btn:hover {\n  opacity: 1;\n  transform: scale(1.1);\n}\n.modal .modal-body {\n  padding: 24px;\n  max-height: 60vh;\n  overflow-y: auto;\n  color: var(--text-dark);\n}\n.modal .modal-footer {\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  background: var(--card);\n}\n.modal .modal-backdrop {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.5);\n  backdrop-filter: blur(2px);\n  z-index: -1;\n}\n.form-row {\n  display: flex;\n  gap: 16px;\n  margin-bottom: 20px;\n  flex-wrap: wrap;\n}\n.form-row .form-group {\n  flex: 1;\n  min-width: 140px;\n}\n.form-row .form-group label {\n  display: block;\n  margin-bottom: 6px;\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n}\n.form-row .form-group .form-control {\n  width: 100%;\n  padding: 10px 12px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n}\n.form-row .form-group .form-control:focus {\n  outline: none;\n  border-color: var(--accent);\n  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.1);\n}\n.section-title {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin: 24px 0 16px;\n  padding-bottom: 8px;\n  border-bottom: 1px solid var(--border);\n}\n.section-title span {\n  font-weight: 800;\n  color: var(--text-dark);\n  font-size: 15px;\n}\n.section-title .btn-sm {\n  background: var(--accent-light);\n  color: var(--accent);\n  border: none;\n  padding: 4px 12px;\n  border-radius: 20px;\n  font-weight: 800;\n  font-size: 12px;\n  cursor: pointer;\n}\n.section-title .btn-sm:hover {\n  background: var(--accent);\n  color: white;\n}\n.position-card {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 16px;\n  margin-bottom: 16px;\n}\n.position-card .position-header {\n  display: flex;\n  gap: 12px;\n  margin-bottom: 16px;\n}\n.position-card .position-header .position-name {\n  flex: 1;\n  padding: 8px 12px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  font-size: 14px;\n  color: var(--text-dark);\n}\n.position-card .position-header .position-name:focus {\n  outline: none;\n  border-color: var(--accent);\n}\n.position-card .position-header .icon-btn-sm {\n  background: none;\n  border: none;\n  cursor: pointer;\n  color: var(--text-medium);\n  font-size: 16px;\n}\n.position-card .position-header .icon-btn-sm:hover {\n  color: var(--danger);\n}\n.position-card .candidates-section .candidate-row {\n  display: flex;\n  gap: 10px;\n  margin-bottom: 10px;\n  flex-wrap: wrap;\n}\n.position-card .candidates-section .candidate-row input {\n  flex: 1;\n  padding: 8px 10px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  font-size: 13px;\n  color: var(--text-dark);\n}\n.position-card .candidates-section .candidate-row input:focus {\n  outline: none;\n  border-color: var(--accent);\n}\n.position-card .candidates-section .candidate-row .icon-btn-sm {\n  background: none;\n  border: none;\n  cursor: pointer;\n  color: var(--text-medium);\n  font-size: 18px;\n}\n.position-card .candidates-section .candidate-row .icon-btn-sm:hover {\n  color: var(--danger);\n}\n.form-check {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin: 20px 0 10px;\n}\n.form-check input {\n  accent-color: var(--accent);\n}\n.form-check label {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--text-dark);\n}\n.btn-secondary {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-dark);\n  padding: 10px 20px;\n  border-radius: var(--r);\n  font-weight: 700;\n  font-size: 13px;\n  cursor: pointer;\n}\n.btn-secondary:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.results-body .position-result {\n  margin-bottom: 28px;\n}\n.results-body .position-result h4 {\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--primary);\n  margin: 0 0 16px;\n  padding-bottom: 8px;\n  border-bottom: 2px solid var(--accent-light);\n}\n.results-body .position-result .candidate-result-item {\n  margin-bottom: 16px;\n  padding: 12px;\n  border-radius: var(--r-lg);\n  background: var(--bg);\n}\n.results-body .position-result .candidate-result-item.winner {\n  background: var(--accent-light);\n  border-left: 4px solid var(--accent);\n}\n.results-body .position-result .candidate-result-item .cand-info {\n  display: flex;\n  justify-content: space-between;\n  align-items: baseline;\n  flex-wrap: wrap;\n  margin-bottom: 10px;\n}\n.results-body .position-result .candidate-result-item .cand-info strong {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.results-body .position-result .candidate-result-item .cand-info span {\n  font-size: 12px;\n  color: var(--text-medium);\n}\n.results-body .position-result .candidate-result-item .vote-bar-container {\n  background: var(--border);\n  border-radius: 20px;\n  height: 28px;\n  position: relative;\n  overflow: hidden;\n}\n.results-body .position-result .candidate-result-item .vote-bar-container .vote-bar {\n  background:\n    linear-gradient(\n      90deg,\n      var(--primary),\n      var(--accent));\n  height: 100%;\n  transition: width 0.5s ease;\n}\n.results-body .position-result .candidate-result-item .vote-bar-container .vote-stats {\n  position: absolute;\n  left: 12px;\n  top: 4px;\n  font-size: 12px;\n  font-weight: 800;\n  color: white;\n}\n.live-badge-results {\n  background: #FEE2E2;\n  color: #991B1B;\n  padding: 2px 8px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 800;\n}\n.spin {\n  animation: spin 1s linear infinite;\n}\n@keyframes spin {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=elections.css.map */\n'] }]
  }], () => [{ type: ElectionService }, { type: ToastService }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ElectionsComponent, { className: "ElectionsComponent", filePath: "app/pages/admin/elections/elections.ts", lineNumber: 15 });
})();
export {
  ElectionsComponent
};
//# sourceMappingURL=chunk-3M2GIUM6.js.map
