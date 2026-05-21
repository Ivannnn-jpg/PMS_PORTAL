import {
  CpdRequestsService
} from "./chunk-I77XIY3S.js";
import {
  ActivatedRoute,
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
  NgIf,
  TitleCasePipe,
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
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction3,
  ɵɵresetView,
  ɵɵrestoreView,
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

// src/app/pages/admin/cpd-requests/cpd-request-detail/cpd-request-detail.component.ts
var _c0 = (a0, a1, a2) => ({ "bi-hourglass-split": a0, "bi-check-circle-fill": a1, "bi-x-circle-fill": a2 });
function CpdRequestDetailComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "div", 13);
    \u0275\u0275element(2, "i", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div")(4, "h1");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 15)(10, "span", 16);
    \u0275\u0275element(11, "i", 17);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "titlecase");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.request.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("Submitted by ", ctx_r0.request.full_name, " \u2022 ", \u0275\u0275pipeBind2(8, 6, ctx_r0.request.created_at, "mediumDate"), "");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", "status-" + ctx_r0.request.status);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(11, _c0, ctx_r0.request.status === "pending", ctx_r0.request.status === "approved", ctx_r0.request.status === "rejected"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 9, ctx_r0.request.status), " ");
  }
}
function CpdRequestDetailComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275element(1, "div", 19);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Loading CPD request\u2026");
    \u0275\u0275elementEnd()();
  }
}
function CpdRequestDetailComponent_div_13_div_68_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 23);
    \u0275\u0275element(2, "i", 53);
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "Supporting Document");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 25)(6, "div", 54)(7, "div", 55);
    \u0275\u0275element(8, "i", 56);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 57)(10, "p", 58);
    \u0275\u0275text(11, "Supporting Document");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 59);
    \u0275\u0275text(13, "Click to open in a new tab");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "button", 60);
    \u0275\u0275listener("click", function CpdRequestDetailComponent_div_13_div_68_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openDoc());
    });
    \u0275\u0275element(15, "i", 61);
    \u0275\u0275text(16, " View Document ");
    \u0275\u0275elementEnd()()()();
  }
}
function CpdRequestDetailComponent_div_13_div_69_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 62)(1, "div", 25)(2, "div", 63);
    \u0275\u0275element(3, "i", 64);
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5, "No supporting document uploaded.");
    \u0275\u0275elementEnd()()()();
  }
}
function CpdRequestDetailComponent_div_13_div_70_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 69);
    \u0275\u0275element(1, "i", 70);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" Reviewed on ", \u0275\u0275pipeBind2(3, 1, ctx_r0.request.reviewed_at, "medium"), " ");
  }
}
function CpdRequestDetailComponent_div_13_div_70_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 71);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.request.notes, " ");
  }
}
function CpdRequestDetailComponent_div_13_div_70_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 72);
    \u0275\u0275text(1, " No notes provided. ");
    \u0275\u0275elementEnd();
  }
}
function CpdRequestDetailComponent_div_13_div_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 23);
    \u0275\u0275element(2, "i", 65);
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "Review Notes");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 25);
    \u0275\u0275template(6, CpdRequestDetailComponent_div_13_div_70_div_6_Template, 4, 4, "div", 66)(7, CpdRequestDetailComponent_div_13_div_70_div_7_Template, 2, 1, "div", 67)(8, CpdRequestDetailComponent_div_13_div_70_div_8_Template, 2, 0, "div", 68);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", ctx_r0.request.reviewed_at);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.request.notes);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.request.notes);
  }
}
function CpdRequestDetailComponent_div_13_div_85_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 73)(1, "button", 74);
    \u0275\u0275listener("click", function CpdRequestDetailComponent_div_13_div_85_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.approve());
    });
    \u0275\u0275element(2, "i", 75);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 76);
    \u0275\u0275listener("click", function CpdRequestDetailComponent_div_13_div_85_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openRejectForm());
    });
    \u0275\u0275element(5, "i", 77);
    \u0275\u0275text(6, " Reject Request ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.isProcessing);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.isProcessing ? "Processing\u2026" : "Approve Request", " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.isProcessing);
  }
}
function CpdRequestDetailComponent_div_13_div_86_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 78)(1, "label", 79);
    \u0275\u0275text(2, "Rejection Reason ");
    \u0275\u0275elementStart(3, "span", 80);
    \u0275\u0275text(4, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "textarea", 81);
    \u0275\u0275twoWayListener("ngModelChange", function CpdRequestDetailComponent_div_13_div_86_Template_textarea_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.rejectNotes, $event) || (ctx_r0.rejectNotes = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275text(6, "            ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 82)(8, "button", 83);
    \u0275\u0275listener("click", function CpdRequestDetailComponent_div_13_div_86_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.cancelReject());
    });
    \u0275\u0275text(9, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 84);
    \u0275\u0275listener("click", function CpdRequestDetailComponent_div_13_div_86_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.confirmReject());
    });
    \u0275\u0275element(11, "i", 85);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.rejectNotes);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r0.isProcessing || !ctx_r0.rejectNotes.trim());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.isProcessing ? "Rejecting\u2026" : "Confirm Reject", " ");
  }
}
function CpdRequestDetailComponent_div_13_div_87_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 86);
    \u0275\u0275element(1, "i", 87);
    \u0275\u0275text(2, " This request has already been reviewed. ");
    \u0275\u0275elementEnd();
  }
}
function CpdRequestDetailComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "div", 21)(2, "div", 22)(3, "div", 23);
    \u0275\u0275element(4, "i", 24);
    \u0275\u0275elementStart(5, "h3");
    \u0275\u0275text(6, "Activity Information");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 25)(8, "div", 26)(9, "div", 27)(10, "span", 28);
    \u0275\u0275text(11, "Activity Title");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 29);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 27)(15, "span", 28);
    \u0275\u0275text(16, "Category");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span", 29);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 27)(20, "span", 28);
    \u0275\u0275text(21, "Provider / Organizer");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span", 29);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 27)(25, "span", 28);
    \u0275\u0275text(26, "Activity Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "span", 29);
    \u0275\u0275text(28);
    \u0275\u0275pipe(29, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 27)(31, "span", 28);
    \u0275\u0275text(32, "CPD Units Claimed");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "span", 30);
    \u0275\u0275text(34);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "div", 27)(36, "span", 28);
    \u0275\u0275text(37, "Submitted On");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "span", 29);
    \u0275\u0275text(39);
    \u0275\u0275pipe(40, "date");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(41, "div", 22)(42, "div", 23);
    \u0275\u0275element(43, "i", 31);
    \u0275\u0275elementStart(44, "h3");
    \u0275\u0275text(45, "Member Information");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "div", 25)(47, "div", 26)(48, "div", 27)(49, "span", 28);
    \u0275\u0275text(50, "Full Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "span", 29);
    \u0275\u0275text(52);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(53, "div", 27)(54, "span", 28);
    \u0275\u0275text(55, "Membership ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "span", 32);
    \u0275\u0275text(57);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(58, "div", 27)(59, "span", 28);
    \u0275\u0275text(60, "Specialty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "span", 29);
    \u0275\u0275text(62);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(63, "div", 27)(64, "span", 28);
    \u0275\u0275text(65, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "span", 29);
    \u0275\u0275text(67);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275template(68, CpdRequestDetailComponent_div_13_div_68_Template, 17, 0, "div", 33)(69, CpdRequestDetailComponent_div_13_div_69_Template, 6, 0, "div", 34)(70, CpdRequestDetailComponent_div_13_div_70_Template, 9, 3, "div", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(71, "div", 35)(72, "div", 36)(73, "div", 23);
    \u0275\u0275element(74, "i", 37);
    \u0275\u0275elementStart(75, "h3");
    \u0275\u0275text(76, "Review Decision");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(77, "div", 25)(78, "div", 38)(79, "span", 39);
    \u0275\u0275text(80, "Current Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(81, "span", 40);
    \u0275\u0275element(82, "i", 17);
    \u0275\u0275text(83);
    \u0275\u0275pipe(84, "titlecase");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(85, CpdRequestDetailComponent_div_13_div_85_Template, 7, 3, "div", 41)(86, CpdRequestDetailComponent_div_13_div_86_Template, 13, 3, "div", 42)(87, CpdRequestDetailComponent_div_13_div_87_Template, 3, 0, "div", 43);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(88, "div", 36)(89, "div", 23);
    \u0275\u0275element(90, "i", 44);
    \u0275\u0275elementStart(91, "h3");
    \u0275\u0275text(92, "Summary");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(93, "div", 25)(94, "div", 45)(95, "div", 46);
    \u0275\u0275element(96, "i", 47);
    \u0275\u0275elementStart(97, "div")(98, "span", 48);
    \u0275\u0275text(99, "CPD Units");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(100, "span", 49);
    \u0275\u0275text(101);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(102, "div", 46);
    \u0275\u0275element(103, "i", 50);
    \u0275\u0275elementStart(104, "div")(105, "span", 48);
    \u0275\u0275text(106, "Activity Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(107, "span", 49);
    \u0275\u0275text(108);
    \u0275\u0275pipe(109, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(110, "div", 46);
    \u0275\u0275element(111, "i", 51);
    \u0275\u0275elementStart(112, "div")(113, "span", 48);
    \u0275\u0275text(114, "Category");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(115, "span", 49);
    \u0275\u0275text(116);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(117, "div", 46);
    \u0275\u0275element(118, "i", 52);
    \u0275\u0275elementStart(119, "div")(120, "span", 48);
    \u0275\u0275text(121, "Provider");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(122, "span", 49);
    \u0275\u0275text(123);
    \u0275\u0275elementEnd()()()()()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(13);
    \u0275\u0275textInterpolate(ctx_r0.request.title);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.request.category || "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.request.provider || "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.request.activity_date ? \u0275\u0275pipeBind2(29, 24, ctx_r0.request.activity_date, "longDate") : "\u2014");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2("", ctx_r0.request.units, " unit", ctx_r0.request.units !== 1 ? "s" : "", "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(40, 27, ctx_r0.request.created_at, "medium"));
    \u0275\u0275advance(13);
    \u0275\u0275textInterpolate(ctx_r0.request.full_name);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.request.membership_id);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.request.specialty || "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.request.email);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.request.supporting_doc);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.request.supporting_doc);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.request.notes || ctx_r0.request.reviewed_at);
    \u0275\u0275advance(11);
    \u0275\u0275property("ngClass", "status-" + ctx_r0.request.status);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(35, _c0, ctx_r0.request.status === "pending", ctx_r0.request.status === "approved", ctx_r0.request.status === "rejected"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(84, 30, ctx_r0.request.status), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r0.request.status === "pending" && !ctx_r0.showRejectForm);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.showRejectForm);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.request.status !== "pending");
    \u0275\u0275advance(14);
    \u0275\u0275textInterpolate(ctx_r0.request.units);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r0.request.activity_date ? \u0275\u0275pipeBind2(109, 32, ctx_r0.request.activity_date, "MMM d, y") : "\u2014");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r0.request.category || "\u2014");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r0.request.provider || "\u2014");
  }
}
var CpdRequestDetailComponent = class _CpdRequestDetailComponent {
  route;
  router;
  svc;
  toast;
  request = null;
  isLoading = true;
  isProcessing = false;
  showRejectForm = false;
  rejectNotes = "";
  constructor(route, router, svc, toast) {
    this.route = route;
    this.router = router;
    this.svc = svc;
    this.toast = toast;
  }
  ngOnInit() {
    const state = history.state;
    if (state?.request) {
      this.request = state.request;
      this.isLoading = false;
    } else {
      const id = this.route.snapshot.paramMap.get("id");
      if (!id) {
        this.router.navigate(["/admin/cpd-requests"]);
        return;
      }
      this.svc.getById(+id).subscribe({
        next: (res) => {
          this.request = res.data ?? res;
          this.isLoading = false;
        },
        error: () => {
          this.toast.show("Failed to load CPD request", "danger");
          this.router.navigate(["/admin/cpd-requests"]);
        }
      });
    }
  }
  approve() {
    if (!this.request)
      return;
    this.isProcessing = true;
    this.svc.approve(this.request.id).subscribe({
      next: () => {
        this.toast.show("CPD request approved", "success");
        this.router.navigate(["/admin/cpd-requests"]);
      },
      error: (err) => {
        this.toast.show(err.error?.message || "Failed to approve", "danger");
        this.isProcessing = false;
      }
    });
  }
  openRejectForm() {
    this.showRejectForm = true;
    this.rejectNotes = "";
  }
  cancelReject() {
    this.showRejectForm = false;
  }
  confirmReject() {
    if (!this.request || !this.rejectNotes.trim()) {
      this.toast.show("Please provide rejection notes", "warning");
      return;
    }
    this.isProcessing = true;
    this.svc.reject(this.request.id, this.rejectNotes.trim()).subscribe({
      next: () => {
        this.toast.show("CPD request rejected", "info");
        this.router.navigate(["/admin/cpd-requests"]);
      },
      error: (err) => {
        this.toast.show(err.error?.message || "Failed to reject", "danger");
        this.isProcessing = false;
      }
    });
  }
  goBack() {
    this.router.navigate(["/admin/cpd-requests"]);
  }
  openDoc() {
    if (this.request?.supporting_doc) {
      window.open(this.request.supporting_doc, "_blank");
    }
  }
  static \u0275fac = function CpdRequestDetailComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CpdRequestDetailComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(CpdRequestsService), \u0275\u0275directiveInject(ToastService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CpdRequestDetailComponent, selectors: [["app-cpd-request-detail"]], decls: 14, vars: 4, consts: [[1, "detail-page"], [1, "page-header"], [1, "breadcrumb"], [1, "back-btn", 3, "click"], [1, "bi", "bi-arrow-left"], [1, "breadcrumb-trail"], ["routerLink", "/admin/cpd-requests", 1, "crumb-link"], [1, "bi", "bi-chevron-right", "crumb-sep"], [1, "crumb-current"], ["class", "page-title-row", 4, "ngIf"], ["class", "loading-state", 4, "ngIf"], ["class", "detail-layout", 4, "ngIf"], [1, "page-title-row"], [1, "page-icon-wrap"], [1, "bi", "bi-journal-medical"], [1, "ms-auto"], [1, "status-badge", 3, "ngClass"], [1, "bi", 3, "ngClass"], [1, "loading-state"], [1, "spinner"], [1, "detail-layout"], [1, "detail-main"], [1, "detail-card"], [1, "card-header"], [1, "bi", "bi-clipboard-data"], [1, "card-body"], [1, "info-grid"], [1, "info-item"], [1, "info-label"], [1, "info-value"], [1, "info-value", "units-badge"], [1, "bi", "bi-person-badge"], [1, "info-value", "mono"], ["class", "detail-card", 4, "ngIf"], ["class", "detail-card no-doc-card", 4, "ngIf"], [1, "detail-sidebar"], [1, "detail-card", "sidebar-card"], [1, "bi", "bi-shield-check"], [1, "current-status"], [1, "status-label"], [1, "status-badge", "lg", 3, "ngClass"], ["class", "action-btns", 4, "ngIf"], ["class", "reject-form", 4, "ngIf"], ["class", "already-reviewed", 4, "ngIf"], [1, "bi", "bi-bar-chart-line"], [1, "summary-items"], [1, "sum-item"], [1, "bi", "bi-award"], [1, "sum-label"], [1, "sum-val"], [1, "bi", "bi-calendar-event"], [1, "bi", "bi-tag"], [1, "bi", "bi-building"], [1, "bi", "bi-file-earmark-text"], [1, "doc-preview"], [1, "doc-icon"], [1, "bi", "bi-file-earmark-pdf-fill"], [1, "doc-info"], [1, "doc-name"], [1, "doc-note"], [1, "btn-view-doc", 3, "click"], [1, "bi", "bi-box-arrow-up-right"], [1, "detail-card", "no-doc-card"], [1, "no-doc"], [1, "bi", "bi-file-earmark-x"], [1, "bi", "bi-chat-left-text"], ["class", "review-meta", 4, "ngIf"], ["class", "review-notes", 4, "ngIf"], ["class", "review-notes empty", 4, "ngIf"], [1, "review-meta"], [1, "bi", "bi-clock-history"], [1, "review-notes"], [1, "review-notes", "empty"], [1, "action-btns"], [1, "btn-approve", 3, "click", "disabled"], [1, "bi", "bi-check-lg"], [1, "btn-reject", 3, "click", "disabled"], [1, "bi", "bi-x-lg"], [1, "reject-form"], [1, "rej-label"], [1, "req"], ["placeholder", "Please provide a clear reason for rejection\u2026", "rows", "4", 1, "rej-textarea", 3, "ngModelChange", "ngModel"], [1, "rej-actions"], [1, "btn-cancel-rej", 3, "click"], [1, "btn-confirm-rej", 3, "click", "disabled"], [1, "bi", "bi-x-circle"], [1, "already-reviewed"], [1, "bi", "bi-info-circle"]], template: function CpdRequestDetailComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "button", 3);
      \u0275\u0275listener("click", function CpdRequestDetailComponent_Template_button_click_3_listener() {
        return ctx.goBack();
      });
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div", 5)(6, "a", 6);
      \u0275\u0275text(7, "CPD Requests");
      \u0275\u0275elementEnd();
      \u0275\u0275element(8, "i", 7);
      \u0275\u0275elementStart(9, "span", 8);
      \u0275\u0275text(10);
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(11, CpdRequestDetailComponent_div_11_Template, 14, 15, "div", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275template(12, CpdRequestDetailComponent_div_12_Template, 4, 0, "div", 10)(13, CpdRequestDetailComponent_div_13_Template, 124, 39, "div", 11);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate(ctx.isLoading ? "Loading\u2026" : (ctx.request == null ? null : ctx.request.title) || "Request Detail");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading && ctx.request);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading && ctx.request);
    }
  }, dependencies: [CommonModule, NgClass, NgIf, TitleCasePipe, DatePipe, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, RouterModule, RouterLink], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --danger: #DC2626;\n  --warning: #D97706;\n  --pending: #D97706;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --r: 12px;\n  --r-lg: 18px;\n  --t: 200ms ease;\n}\n.detail-page[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 100vh;\n  background: var(--bg);\n  padding: 28px 32px 60px;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (max-width: 768px) {\n  .detail-page[_ngcontent-%COMP%] {\n    padding: 16px 16px 40px;\n  }\n}\n.page-header[_ngcontent-%COMP%] {\n  margin-bottom: 28px;\n}\n.breadcrumb[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 16px;\n}\n.back-btn[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  cursor: pointer;\n  color: var(--text-medium);\n  transition: var(--t);\n  font-size: 16px;\n}\n.back-btn[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.breadcrumb-trail[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 13px;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-link[_ngcontent-%COMP%] {\n  color: var(--accent);\n  text-decoration: none;\n  font-weight: 600;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-link[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-sep[_ngcontent-%COMP%] {\n  color: var(--text-muted);\n  font-size: 11px;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-current[_ngcontent-%COMP%] {\n  color: var(--text-medium);\n  font-weight: 700;\n}\n.page-title-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 16px;\n}\n.page-title-row[_ngcontent-%COMP%]   .page-icon-wrap[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  flex-shrink: 0;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: white;\n  box-shadow: var(--shadow-sm);\n}\n.page-title-row[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 4px;\n}\n.page-title-row[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-medium);\n  margin: 0;\n}\n.page-title-row[_ngcontent-%COMP%]   .ms-auto[_ngcontent-%COMP%] {\n  margin-left: auto;\n  padding-top: 4px;\n}\n.status-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 800;\n  padding: 5px 12px;\n  border-radius: 20px;\n  text-transform: capitalize;\n}\n.status-badge.status-pending[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.status-badge.status-approved[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.status-badge.status-rejected[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: #991B1B;\n}\n.status-badge.lg[_ngcontent-%COMP%] {\n  font-size: 14px;\n  padding: 7px 16px;\n}\n.loading-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 80px 20px;\n  color: var(--text-muted);\n}\n.loading-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  margin-top: 12px;\n}\n.spinner[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border: 3px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.7s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.detail-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 320px;\n  gap: 24px;\n  align-items: start;\n}\n@media (max-width: 1024px) {\n  .detail-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.detail-main[_ngcontent-%COMP%], \n.detail-sidebar[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.detail-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.detail-card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.card-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 14px 20px;\n  border-bottom: 1px solid var(--border);\n  background:\n    linear-gradient(\n      90deg,\n      var(--bg) 0%,\n      var(--card) 100%);\n}\n.card-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 18px;\n}\n.card-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n}\n.card-body[_ngcontent-%COMP%] {\n  padding: 20px;\n}\n.info-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 16px 24px;\n}\n@media (max-width: 600px) {\n  .info-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.info-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.info-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n}\n.info-value[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n}\n.info-value.mono[_ngcontent-%COMP%] {\n  font-family: "Courier New", monospace;\n  font-size: 13px;\n}\n.units-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  background: var(--accent-light);\n  color: var(--primary);\n  font-weight: 800;\n  font-size: 14px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  width: fit-content;\n}\n.doc-preview[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 8px;\n  background: var(--bg);\n  border-radius: var(--r);\n  border: 1px dashed var(--border);\n}\n.doc-icon[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  flex-shrink: 0;\n  background: #FEE2E2;\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: #DC2626;\n}\n.doc-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.doc-info[_ngcontent-%COMP%]   .doc-name[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin: 0 0 2px;\n}\n.doc-info[_ngcontent-%COMP%]   .doc-note[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-muted);\n  margin: 0;\n}\n.btn-view-doc[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 16px;\n  border-radius: 8px;\n  background: var(--primary);\n  color: white;\n  font-size: 12px;\n  font-weight: 700;\n  border: none;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-view-doc[_ngcontent-%COMP%]:hover {\n  background: var(--accent);\n  transform: translateY(-1px);\n}\n.no-doc-card[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%] {\n  padding: 12px 20px;\n}\n.no-doc[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  color: var(--text-muted);\n  font-size: 13px;\n  font-style: italic;\n}\n.no-doc[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 20px;\n}\n.review-meta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  color: var(--text-muted);\n  margin-bottom: 10px;\n}\n.review-meta[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 13px;\n}\n.review-notes[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--text-dark);\n  line-height: 1.6;\n  background: var(--bg);\n  padding: 12px 14px;\n  border-radius: var(--r);\n  border-left: 3px solid var(--accent);\n}\n.review-notes.empty[_ngcontent-%COMP%] {\n  color: var(--text-muted);\n  font-style: italic;\n  border-left-color: var(--border);\n}\n.current-status[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  margin-bottom: 16px;\n}\n.current-status[_ngcontent-%COMP%]   .status-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n}\n.action-btns[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.btn-approve[_ngcontent-%COMP%], \n.btn-reject[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 11px 20px;\n  border-radius: 10px;\n  border: none;\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  transition: var(--t);\n}\n.btn-approve[_ngcontent-%COMP%]:disabled, \n.btn-reject[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.btn-approve[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  box-shadow: var(--shadow-sm);\n}\n.btn-approve[_ngcontent-%COMP%]:hover:not(:disabled) {\n  box-shadow: 0 4px 14px rgba(20, 54, 45, 0.3);\n  transform: translateY(-1px);\n}\n.btn-reject[_ngcontent-%COMP%] {\n  background: #FEF2F2;\n  color: var(--danger);\n  border: 1.5px solid #FECACA;\n}\n.btn-reject[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #FEE2E2;\n  border-color: var(--danger);\n}\n.reject-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.rej-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n}\n.rej-label[_ngcontent-%COMP%]   .req[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.rej-textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 10px 12px;\n  border: 1.5px solid var(--border);\n  border-radius: var(--r);\n  background: var(--bg);\n  font-size: 14px;\n  color: var(--text-dark);\n  font-family: inherit;\n  resize: vertical;\n  box-sizing: border-box;\n  transition: var(--t);\n}\n.rej-textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--danger);\n  box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);\n}\n.rej-textarea[_ngcontent-%COMP%]::placeholder {\n  color: var(--text-muted);\n}\n.rej-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\n.btn-cancel-rej[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 9px;\n  border-radius: 8px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-medium);\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-cancel-rej[_ngcontent-%COMP%]:hover {\n  border-color: var(--text-muted);\n  background: var(--card);\n}\n.btn-confirm-rej[_ngcontent-%COMP%] {\n  flex: 2;\n  padding: 9px;\n  border-radius: 8px;\n  background: var(--danger);\n  color: white;\n  border: none;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  transition: var(--t);\n}\n.btn-confirm-rej[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #B91C1C;\n}\n.btn-confirm-rej[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.already-reviewed[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  color: var(--text-muted);\n  font-style: italic;\n  background: var(--bg);\n  padding: 10px 12px;\n  border-radius: var(--r);\n}\n.already-reviewed[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n.summary-items[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.sum-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.sum-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 18px;\n  color: var(--accent);\n  width: 22px;\n  text-align: center;\n  flex-shrink: 0;\n}\n.sum-item[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.sum-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  color: var(--text-medium);\n}\n.sum-val[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-dark);\n}\n/*# sourceMappingURL=cpd-request-detail.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CpdRequestDetailComponent, [{
    type: Component,
    args: [{ selector: "app-cpd-request-detail", standalone: true, imports: [CommonModule, FormsModule, RouterModule], template: `<div class="detail-page">

  <!-- \u2500\u2500 Header \u2500\u2500 -->
  <div class="page-header">
    <div class="breadcrumb">
      <button class="back-btn" (click)="goBack()">
        <i class="bi bi-arrow-left"></i>
      </button>
      <div class="breadcrumb-trail">
        <a routerLink="/admin/cpd-requests" class="crumb-link">CPD Requests</a>
        <i class="bi bi-chevron-right crumb-sep"></i>
        <span class="crumb-current">{{ isLoading ? 'Loading\u2026' : (request?.title || 'Request Detail') }}</span>
      </div>
    </div>

    <div class="page-title-row" *ngIf="!isLoading && request">
      <div class="page-icon-wrap">
        <i class="bi bi-journal-medical"></i>
      </div>
      <div>
        <h1>{{ request.title }}</h1>
        <p>Submitted by {{ request.full_name }} &bull; {{ request.created_at | date:'mediumDate' }}</p>
      </div>
      <div class="ms-auto">
        <span class="status-badge" [ngClass]="'status-' + request.status">
          <i class="bi" [ngClass]="{
            'bi-hourglass-split': request.status === 'pending',
            'bi-check-circle-fill': request.status === 'approved',
            'bi-x-circle-fill': request.status === 'rejected'
          }"></i>
          {{ request.status | titlecase }}
        </span>
      </div>
    </div>
  </div>

  <!-- \u2500\u2500 Loading \u2500\u2500 -->
  <div class="loading-state" *ngIf="isLoading">
    <div class="spinner"></div>
    <p>Loading CPD request\u2026</p>
  </div>

  <!-- \u2500\u2500 Content \u2500\u2500 -->
  <div class="detail-layout" *ngIf="!isLoading && request">

    <!-- Left: Main Details -->
    <div class="detail-main">

      <!-- Activity Info Card -->
      <div class="detail-card">
        <div class="card-header">
          <i class="bi bi-clipboard-data"></i>
          <h3>Activity Information</h3>
        </div>
        <div class="card-body">
          <div class="info-grid">
            <div class="info-item">
              <span class="info-label">Activity Title</span>
              <span class="info-value">{{ request.title }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">Category</span>
              <span class="info-value">{{ request.category || '\u2014' }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">Provider / Organizer</span>
              <span class="info-value">{{ request.provider || '\u2014' }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">Activity Date</span>
              <span class="info-value">{{ request.activity_date ? (request.activity_date | date:'longDate') : '\u2014' }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">CPD Units Claimed</span>
              <span class="info-value units-badge">{{ request.units }} unit{{ request.units !== 1 ? 's' : '' }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">Submitted On</span>
              <span class="info-value">{{ request.created_at | date:'medium' }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Member Info Card -->
      <div class="detail-card">
        <div class="card-header">
          <i class="bi bi-person-badge"></i>
          <h3>Member Information</h3>
        </div>
        <div class="card-body">
          <div class="info-grid">
            <div class="info-item">
              <span class="info-label">Full Name</span>
              <span class="info-value">{{ request.full_name }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">Membership ID</span>
              <span class="info-value mono">{{ request.membership_id }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">Specialty</span>
              <span class="info-value">{{ request.specialty || '\u2014' }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">Email</span>
              <span class="info-value">{{ request.email }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Supporting Document -->
      <div class="detail-card" *ngIf="request.supporting_doc">
        <div class="card-header">
          <i class="bi bi-file-earmark-text"></i>
          <h3>Supporting Document</h3>
        </div>
        <div class="card-body">
          <div class="doc-preview">
            <div class="doc-icon">
              <i class="bi bi-file-earmark-pdf-fill"></i>
            </div>
            <div class="doc-info">
              <p class="doc-name">Supporting Document</p>
              <p class="doc-note">Click to open in a new tab</p>
            </div>
            <button class="btn-view-doc" (click)="openDoc()">
              <i class="bi bi-box-arrow-up-right"></i>
              View Document
            </button>
          </div>
        </div>
      </div>
      <div class="detail-card no-doc-card" *ngIf="!request.supporting_doc">
        <div class="card-body">
          <div class="no-doc">
            <i class="bi bi-file-earmark-x"></i>
            <p>No supporting document uploaded.</p>
          </div>
        </div>
      </div>

      <!-- Admin Notes (if reviewed) -->
      <div class="detail-card" *ngIf="request.notes || request.reviewed_at">
        <div class="card-header">
          <i class="bi bi-chat-left-text"></i>
          <h3>Review Notes</h3>
        </div>
        <div class="card-body">
          <div class="review-meta" *ngIf="request.reviewed_at">
            <i class="bi bi-clock-history"></i>
            Reviewed on {{ request.reviewed_at | date:'medium' }}
          </div>
          <div class="review-notes" *ngIf="request.notes">
            {{ request.notes }}
          </div>
          <div class="review-notes empty" *ngIf="!request.notes">
            No notes provided.
          </div>
        </div>
      </div>

    </div>

    <!-- Right: Action Sidebar -->
    <div class="detail-sidebar">

      <!-- Status Card -->
      <div class="detail-card sidebar-card">
        <div class="card-header">
          <i class="bi bi-shield-check"></i>
          <h3>Review Decision</h3>
        </div>
        <div class="card-body">
          <div class="current-status">
            <span class="status-label">Current Status</span>
            <span class="status-badge lg" [ngClass]="'status-' + request.status">
              <i class="bi" [ngClass]="{
                'bi-hourglass-split': request.status === 'pending',
                'bi-check-circle-fill': request.status === 'approved',
                'bi-x-circle-fill': request.status === 'rejected'
              }"></i>
              {{ request.status | titlecase }}
            </span>
          </div>

          <div class="action-btns" *ngIf="request.status === 'pending' && !showRejectForm">
            <button class="btn-approve" [disabled]="isProcessing" (click)="approve()">
              <i class="bi bi-check-lg"></i>
              {{ isProcessing ? 'Processing\u2026' : 'Approve Request' }}
            </button>
            <button class="btn-reject" [disabled]="isProcessing" (click)="openRejectForm()">
              <i class="bi bi-x-lg"></i>
              Reject Request
            </button>
          </div>

          <!-- Reject Form inline -->
          <div class="reject-form" *ngIf="showRejectForm">
            <label class="rej-label">Rejection Reason <span class="req">*</span></label>
            <textarea
              class="rej-textarea"
              [(ngModel)]="rejectNotes"
              placeholder="Please provide a clear reason for rejection\u2026"
              rows="4">
            </textarea>
            <div class="rej-actions">
              <button class="btn-cancel-rej" (click)="cancelReject()">Cancel</button>
              <button class="btn-confirm-rej" [disabled]="isProcessing || !rejectNotes.trim()" (click)="confirmReject()">
                <i class="bi bi-x-circle"></i>
                {{ isProcessing ? 'Rejecting\u2026' : 'Confirm Reject' }}
              </button>
            </div>
          </div>

          <div class="already-reviewed" *ngIf="request.status !== 'pending'">
            <i class="bi bi-info-circle"></i>
            This request has already been reviewed.
          </div>
        </div>
      </div>

      <!-- Quick Summary Card -->
      <div class="detail-card sidebar-card">
        <div class="card-header">
          <i class="bi bi-bar-chart-line"></i>
          <h3>Summary</h3>
        </div>
        <div class="card-body">
          <div class="summary-items">
            <div class="sum-item">
              <i class="bi bi-award"></i>
              <div>
                <span class="sum-label">CPD Units</span>
                <span class="sum-val">{{ request.units }}</span>
              </div>
            </div>
            <div class="sum-item">
              <i class="bi bi-calendar-event"></i>
              <div>
                <span class="sum-label">Activity Date</span>
                <span class="sum-val">{{ request.activity_date ? (request.activity_date | date:'MMM d, y') : '\u2014' }}</span>
              </div>
            </div>
            <div class="sum-item">
              <i class="bi bi-tag"></i>
              <div>
                <span class="sum-label">Category</span>
                <span class="sum-val">{{ request.category || '\u2014' }}</span>
              </div>
            </div>
            <div class="sum-item">
              <i class="bi bi-building"></i>
              <div>
                <span class="sum-label">Provider</span>
                <span class="sum-val">{{ request.provider || '\u2014' }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>

</div>
`, styles: ['/* src/app/pages/admin/cpd-requests/cpd-request-detail/cpd-request-detail.component.scss */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --danger: #DC2626;\n  --warning: #D97706;\n  --pending: #D97706;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --r: 12px;\n  --r-lg: 18px;\n  --t: 200ms ease;\n}\n.detail-page {\n  width: 100%;\n  min-height: 100vh;\n  background: var(--bg);\n  padding: 28px 32px 60px;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (max-width: 768px) {\n  .detail-page {\n    padding: 16px 16px 40px;\n  }\n}\n.page-header {\n  margin-bottom: 28px;\n}\n.breadcrumb {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 16px;\n}\n.back-btn {\n  width: 36px;\n  height: 36px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  cursor: pointer;\n  color: var(--text-medium);\n  transition: var(--t);\n  font-size: 16px;\n}\n.back-btn:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.breadcrumb-trail {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 13px;\n}\n.breadcrumb-trail .crumb-link {\n  color: var(--accent);\n  text-decoration: none;\n  font-weight: 600;\n}\n.breadcrumb-trail .crumb-link:hover {\n  text-decoration: underline;\n}\n.breadcrumb-trail .crumb-sep {\n  color: var(--text-muted);\n  font-size: 11px;\n}\n.breadcrumb-trail .crumb-current {\n  color: var(--text-medium);\n  font-weight: 700;\n}\n.page-title-row {\n  display: flex;\n  align-items: flex-start;\n  gap: 16px;\n}\n.page-title-row .page-icon-wrap {\n  width: 52px;\n  height: 52px;\n  flex-shrink: 0;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: white;\n  box-shadow: var(--shadow-sm);\n}\n.page-title-row h1 {\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 4px;\n}\n.page-title-row p {\n  font-size: 13px;\n  color: var(--text-medium);\n  margin: 0;\n}\n.page-title-row .ms-auto {\n  margin-left: auto;\n  padding-top: 4px;\n}\n.status-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 800;\n  padding: 5px 12px;\n  border-radius: 20px;\n  text-transform: capitalize;\n}\n.status-badge.status-pending {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.status-badge.status-approved {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.status-badge.status-rejected {\n  background: #FEE2E2;\n  color: #991B1B;\n}\n.status-badge.lg {\n  font-size: 14px;\n  padding: 7px 16px;\n}\n.loading-state {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 80px 20px;\n  color: var(--text-muted);\n}\n.loading-state p {\n  font-size: 14px;\n  margin-top: 12px;\n}\n.spinner {\n  width: 36px;\n  height: 36px;\n  border: 3px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: spin 0.7s linear infinite;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.detail-layout {\n  display: grid;\n  grid-template-columns: 1fr 320px;\n  gap: 24px;\n  align-items: start;\n}\n@media (max-width: 1024px) {\n  .detail-layout {\n    grid-template-columns: 1fr;\n  }\n}\n.detail-main,\n.detail-sidebar {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.detail-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.detail-card:hover {\n  box-shadow: var(--shadow-md);\n}\n.card-header {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 14px 20px;\n  border-bottom: 1px solid var(--border);\n  background:\n    linear-gradient(\n      90deg,\n      var(--bg) 0%,\n      var(--card) 100%);\n}\n.card-header i {\n  color: var(--accent);\n  font-size: 18px;\n}\n.card-header h3 {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n}\n.card-body {\n  padding: 20px;\n}\n.info-grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 16px 24px;\n}\n@media (max-width: 600px) {\n  .info-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.info-item {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.info-label {\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n}\n.info-value {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n}\n.info-value.mono {\n  font-family: "Courier New", monospace;\n  font-size: 13px;\n}\n.units-badge {\n  display: inline-flex;\n  align-items: center;\n  background: var(--accent-light);\n  color: var(--primary);\n  font-weight: 800;\n  font-size: 14px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  width: fit-content;\n}\n.doc-preview {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 8px;\n  background: var(--bg);\n  border-radius: var(--r);\n  border: 1px dashed var(--border);\n}\n.doc-icon {\n  width: 44px;\n  height: 44px;\n  flex-shrink: 0;\n  background: #FEE2E2;\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: #DC2626;\n}\n.doc-info {\n  flex: 1;\n}\n.doc-info .doc-name {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-dark);\n  margin: 0 0 2px;\n}\n.doc-info .doc-note {\n  font-size: 11px;\n  color: var(--text-muted);\n  margin: 0;\n}\n.btn-view-doc {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 16px;\n  border-radius: 8px;\n  background: var(--primary);\n  color: white;\n  font-size: 12px;\n  font-weight: 700;\n  border: none;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-view-doc:hover {\n  background: var(--accent);\n  transform: translateY(-1px);\n}\n.no-doc-card .card-body {\n  padding: 12px 20px;\n}\n.no-doc {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  color: var(--text-muted);\n  font-size: 13px;\n  font-style: italic;\n}\n.no-doc i {\n  font-size: 20px;\n}\n.review-meta {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  color: var(--text-muted);\n  margin-bottom: 10px;\n}\n.review-meta i {\n  font-size: 13px;\n}\n.review-notes {\n  font-size: 14px;\n  color: var(--text-dark);\n  line-height: 1.6;\n  background: var(--bg);\n  padding: 12px 14px;\n  border-radius: var(--r);\n  border-left: 3px solid var(--accent);\n}\n.review-notes.empty {\n  color: var(--text-muted);\n  font-style: italic;\n  border-left-color: var(--border);\n}\n.current-status {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  margin-bottom: 16px;\n}\n.current-status .status-label {\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n}\n.action-btns {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.btn-approve,\n.btn-reject {\n  width: 100%;\n  padding: 11px 20px;\n  border-radius: 10px;\n  border: none;\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  transition: var(--t);\n}\n.btn-approve:disabled,\n.btn-reject:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.btn-approve {\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  box-shadow: var(--shadow-sm);\n}\n.btn-approve:hover:not(:disabled) {\n  box-shadow: 0 4px 14px rgba(20, 54, 45, 0.3);\n  transform: translateY(-1px);\n}\n.btn-reject {\n  background: #FEF2F2;\n  color: var(--danger);\n  border: 1.5px solid #FECACA;\n}\n.btn-reject:hover:not(:disabled) {\n  background: #FEE2E2;\n  border-color: var(--danger);\n}\n.reject-form {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.rej-label {\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n}\n.rej-label .req {\n  color: var(--danger);\n}\n.rej-textarea {\n  width: 100%;\n  padding: 10px 12px;\n  border: 1.5px solid var(--border);\n  border-radius: var(--r);\n  background: var(--bg);\n  font-size: 14px;\n  color: var(--text-dark);\n  font-family: inherit;\n  resize: vertical;\n  box-sizing: border-box;\n  transition: var(--t);\n}\n.rej-textarea:focus {\n  outline: none;\n  border-color: var(--danger);\n  box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);\n}\n.rej-textarea::placeholder {\n  color: var(--text-muted);\n}\n.rej-actions {\n  display: flex;\n  gap: 8px;\n}\n.btn-cancel-rej {\n  flex: 1;\n  padding: 9px;\n  border-radius: 8px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-medium);\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-cancel-rej:hover {\n  border-color: var(--text-muted);\n  background: var(--card);\n}\n.btn-confirm-rej {\n  flex: 2;\n  padding: 9px;\n  border-radius: 8px;\n  background: var(--danger);\n  color: white;\n  border: none;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  transition: var(--t);\n}\n.btn-confirm-rej:hover:not(:disabled) {\n  background: #B91C1C;\n}\n.btn-confirm-rej:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.already-reviewed {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  color: var(--text-muted);\n  font-style: italic;\n  background: var(--bg);\n  padding: 10px 12px;\n  border-radius: var(--r);\n}\n.already-reviewed i {\n  font-size: 14px;\n}\n.summary-items {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.sum-item {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.sum-item i {\n  font-size: 18px;\n  color: var(--accent);\n  width: 22px;\n  text-align: center;\n  flex-shrink: 0;\n}\n.sum-item div {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.sum-label {\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  color: var(--text-medium);\n}\n.sum-val {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-dark);\n}\n/*# sourceMappingURL=cpd-request-detail.component.css.map */\n'] }]
  }], () => [{ type: ActivatedRoute }, { type: Router }, { type: CpdRequestsService }, { type: ToastService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CpdRequestDetailComponent, { className: "CpdRequestDetailComponent", filePath: "app/pages/admin/cpd-requests/cpd-request-detail/cpd-request-detail.component.ts", lineNumber: 15 });
})();
export {
  CpdRequestDetailComponent
};
//# sourceMappingURL=chunk-GYRHHKHJ.js.map
