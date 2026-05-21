import {
  CpdRequestsService
} from "./chunk-I77XIY3S.js";
import {
  Router,
  RouterModule
} from "./chunk-P42OOR57.js";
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
  DecimalPipe,
  NgForOf,
  NgIf,
  Subject,
  debounceTime,
  forkJoin,
  setClassMetadata,
  takeUntil,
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
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-NHDL425O.js";
import "./chunk-YP43Q66R.js";

// src/app/pages/admin/cpd-requests/cpd-requests.ts
function CpdRequestsComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27)(1, "div", 28);
    \u0275\u0275element(2, "i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 29)(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "h2");
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "number");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const stat_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", stat_r1.color);
    \u0275\u0275advance();
    \u0275\u0275classMap("bi " + stat_r1.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(stat_r1.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 6, stat_r1.value));
  }
}
function CpdRequestsComponent_tr_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 30);
    \u0275\u0275element(2, "i", 31);
    \u0275\u0275text(3, " Loading... ");
    \u0275\u0275elementEnd()();
  }
}
function CpdRequestsComponent_tr_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 32);
    \u0275\u0275element(2, "i", 33);
    \u0275\u0275text(3, " No CPD requests found ");
    \u0275\u0275elementEnd()();
  }
}
function CpdRequestsComponent_tr_50_ng_container_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "button", 41);
    \u0275\u0275listener("click", function CpdRequestsComponent_tr_50_ng_container_27_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const req_r3 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.approve(req_r3.id));
    });
    \u0275\u0275element(2, "i", 42);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 43);
    \u0275\u0275listener("click", function CpdRequestsComponent_tr_50_ng_container_27_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r5);
      const req_r3 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.openRejectModal(req_r3.id));
    });
    \u0275\u0275element(4, "i", 44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const req_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.processingId === req_r3.id);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r3.processingId === req_r3.id);
  }
}
function CpdRequestsComponent_tr_50_span_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 45);
    \u0275\u0275element(1, "i", 46);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const req_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", req_r3.status === "approved" ? "#10b981" : "#ef4444");
  }
}
function CpdRequestsComponent_tr_50_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 21)(2, "input", 22);
    \u0275\u0275listener("change", function CpdRequestsComponent_tr_50_Template_input_change_2_listener() {
      const req_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.toggleSelect(req_r3.id));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "td")(4, "div", 34)(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "small");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "td");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td");
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "td", 35);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "td")(19, "span", 36);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "td");
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "td", 37)(25, "button", 38);
    \u0275\u0275listener("click", function CpdRequestsComponent_tr_50_Template_button_click_25_listener() {
      const req_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.openDetailsModal(req_r3));
    });
    \u0275\u0275element(26, "i", 39);
    \u0275\u0275elementEnd();
    \u0275\u0275template(27, CpdRequestsComponent_tr_50_ng_container_27_Template, 5, 2, "ng-container", 23)(28, CpdRequestsComponent_tr_50_span_28_Template, 2, 2, "span", 40);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const req_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275classProp("selected", ctx_r3.selectedIds.has(req_r3.id));
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", ctx_r3.selectedIds.has(req_r3.id));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(req_r3.full_name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(req_r3.membership_id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(req_r3.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(req_r3.provider || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(15, 15, req_r3.activity_date, "MMM d, y"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(req_r3.units);
    \u0275\u0275advance(2);
    \u0275\u0275classMap(req_r3.status);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(req_r3.status);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(23, 18, req_r3.created_at, "MMM d, y"));
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", req_r3.status === "pending");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", req_r3.status !== "pending");
  }
}
function CpdRequestsComponent_div_51_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 47)(1, "button", 48);
    \u0275\u0275listener("click", function CpdRequestsComponent_div_51_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.changePage(ctx_r3.filters.page - 1));
    });
    \u0275\u0275text(2, "\u2190 Previous");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 48);
    \u0275\u0275listener("click", function CpdRequestsComponent_div_51_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.changePage(ctx_r3.filters.page + 1));
    });
    \u0275\u0275text(7, "Next \u2192");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.filters.page === 1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate3("Page ", ctx_r3.filters.page, " of ", ctx_r3.totalPages, " \xB7 ", \u0275\u0275pipeBind1(5, 5, ctx_r3.totalCount), " total");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r3.filters.page === ctx_r3.totalPages);
  }
}
function CpdRequestsComponent_div_52_div_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 55)(1, "h4");
    \u0275\u0275text(2, "Supporting Document");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "a", 59);
    \u0275\u0275element(4, "i", 60);
    \u0275\u0275text(5, " View Certificate ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("href", ctx_r3.selectedRequest.supporting_doc, \u0275\u0275sanitizeUrl);
  }
}
function CpdRequestsComponent_div_52_div_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 55)(1, "h4");
    \u0275\u0275text(2, "Admin Notes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 61);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r3.selectedRequest.notes);
  }
}
function CpdRequestsComponent_div_52_ng_container_62_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "button", 62);
    \u0275\u0275listener("click", function CpdRequestsComponent_div_52_ng_container_62_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.approve(ctx_r3.selectedRequest.id));
    });
    \u0275\u0275element(2, "i", 42);
    \u0275\u0275text(3, " Approve ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 63);
    \u0275\u0275listener("click", function CpdRequestsComponent_div_52_ng_container_62_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.openRejectModal(ctx_r3.selectedRequest.id));
    });
    \u0275\u0275element(5, "i", 44);
    \u0275\u0275text(6, " Reject ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.processingId === ctx_r3.selectedRequest.id);
  }
}
function CpdRequestsComponent_div_52_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 49);
    \u0275\u0275listener("click", function CpdRequestsComponent_div_52_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeDetailsModalOnBackdrop($event));
    });
    \u0275\u0275elementStart(1, "div", 50)(2, "div", 51)(3, "div", 52)(4, "h3");
    \u0275\u0275text(5, "CPD Request Details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 53);
    \u0275\u0275listener("click", function CpdRequestsComponent_div_52_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeDetailsModal());
    });
    \u0275\u0275text(7, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 54)(9, "div", 55)(10, "h4");
    \u0275\u0275text(11, "Member");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 56)(13, "div")(14, "strong");
    \u0275\u0275text(15, "Name:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div")(18, "strong");
    \u0275\u0275text(19, "ID:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div")(22, "strong");
    \u0275\u0275text(23, "Specialty:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div")(26, "strong");
    \u0275\u0275text(27, "Email:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(29, "div", 55)(30, "h4");
    \u0275\u0275text(31, "Activity");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "div", 56)(33, "div")(34, "strong");
    \u0275\u0275text(35, "Title:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "div")(38, "strong");
    \u0275\u0275text(39, "Provider:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(40);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "div")(42, "strong");
    \u0275\u0275text(43, "Category:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "div")(46, "strong");
    \u0275\u0275text(47, "Date:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(48);
    \u0275\u0275pipe(49, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "div")(51, "strong");
    \u0275\u0275text(52, "Units:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(53);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "div")(55, "strong");
    \u0275\u0275text(56, "Status:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "span", 36);
    \u0275\u0275text(58);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(59, CpdRequestsComponent_div_52_div_59_Template, 6, 1, "div", 57)(60, CpdRequestsComponent_div_52_div_60_Template, 5, 1, "div", 57);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "div", 58);
    \u0275\u0275template(62, CpdRequestsComponent_div_52_ng_container_62_Template, 7, 1, "ng-container", 23);
    \u0275\u0275elementStart(63, "button", 13);
    \u0275\u0275listener("click", function CpdRequestsComponent_div_52_Template_button_click_63_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeDetailsModal());
    });
    \u0275\u0275text(64, "Close");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(16);
    \u0275\u0275textInterpolate1(" ", ctx_r3.selectedRequest.full_name, "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r3.selectedRequest.membership_id, "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r3.selectedRequest.specialty || "\u2014", "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r3.selectedRequest.email, "");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", ctx_r3.selectedRequest.title, "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r3.selectedRequest.provider || "\u2014", "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r3.selectedRequest.category || "\u2014", "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(49, 15, ctx_r3.selectedRequest.activity_date, "mediumDate"), "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r3.selectedRequest.units, "");
    \u0275\u0275advance(4);
    \u0275\u0275classMap(ctx_r3.selectedRequest.status);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.selectedRequest.status);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.selectedRequest.supporting_doc);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.selectedRequest.notes);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r3.selectedRequest.status === "pending");
  }
}
function CpdRequestsComponent_div_53_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 49);
    \u0275\u0275listener("click", function CpdRequestsComponent_div_53_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.cancelReject());
    });
    \u0275\u0275elementStart(1, "div", 64);
    \u0275\u0275listener("click", function CpdRequestsComponent_div_53_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r9);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 51)(3, "div", 52)(4, "h3");
    \u0275\u0275element(5, "i", 65);
    \u0275\u0275text(6, " Reject CPD Request");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 53);
    \u0275\u0275listener("click", function CpdRequestsComponent_div_53_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.cancelReject());
    });
    \u0275\u0275text(8, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 66)(10, "label");
    \u0275\u0275text(11, "Reason for rejection ");
    \u0275\u0275elementStart(12, "span", 67);
    \u0275\u0275text(13, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "textarea", 68);
    \u0275\u0275twoWayListener("ngModelChange", function CpdRequestsComponent_div_53_Template_textarea_ngModelChange_14_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.rejectNotes, $event) || (ctx_r3.rejectNotes = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "small", 69);
    \u0275\u0275text(16, "This note will be visible to the member.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 58)(18, "button", 13);
    \u0275\u0275listener("click", function CpdRequestsComponent_div_53_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.cancelReject());
    });
    \u0275\u0275text(19, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "button", 70);
    \u0275\u0275listener("click", function CpdRequestsComponent_div_53_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.confirmReject());
    });
    \u0275\u0275element(21, "i", 44);
    \u0275\u0275text(22, " Confirm Rejection ");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(14);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.rejectNotes);
    \u0275\u0275advance(6);
    \u0275\u0275property("disabled", !ctx_r3.rejectNotes.trim() || ctx_r3.processingId !== null);
  }
}
var CpdRequestsComponent = class _CpdRequestsComponent {
  cpdSvc;
  toast;
  router;
  requests = [];
  isLoading = false;
  processingId = null;
  filters = {
    status: "all",
    search: "",
    page: 1,
    limit: 10
  };
  totalCount = 0;
  totalPages = 1;
  searchSubject = new Subject();
  destroy$ = new Subject();
  statsCards = [
    { label: "Total", value: 0, icon: "bi-files", color: "#14362D" },
    { label: "Pending", value: 0, icon: "bi-hourglass-split", color: "#F59E0B" },
    { label: "Approved", value: 0, icon: "bi-check-circle", color: "#10B981" },
    { label: "Rejected", value: 0, icon: "bi-x-circle", color: "#DC2626" }
  ];
  selectedIds = /* @__PURE__ */ new Set();
  showDetailsModal = false;
  selectedRequest = null;
  showRejectModal = false;
  rejectNotes = "";
  pendingRejectId = null;
  constructor(cpdSvc, toast, router) {
    this.cpdSvc = cpdSvc;
    this.toast = toast;
    this.router = router;
  }
  ngOnInit() {
    this.loadRequests();
    this.setupSearchDebounce();
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  setupSearchDebounce() {
    this.searchSubject.pipe(debounceTime(400), takeUntil(this.destroy$)).subscribe(() => {
      this.filters.page = 1;
      this.loadRequests();
    });
  }
  onSearchChange() {
    this.searchSubject.next(this.filters.search);
  }
  onFilterChange() {
    this.filters.page = 1;
    this.loadRequests();
  }
  resetFilters() {
    this.filters = { status: "all", search: "", page: 1, limit: 10 };
    this.loadRequests();
  }
  changePage(page) {
    if (page < 1 || page > this.totalPages)
      return;
    this.filters.page = page;
    this.loadRequests();
  }
  loadRequests() {
    this.isLoading = true;
    this.cpdSvc.getAll(this.filters).subscribe({
      next: (res) => {
        this.requests = res.data || [];
        this.totalCount = res.total || 0;
        this.totalPages = Math.ceil(this.totalCount / this.filters.limit);
        this.updateStats(res);
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Failed to load CPD requests:", err);
        this.toast.show("Failed to load CPD requests", "danger");
        this.isLoading = false;
      }
    });
  }
  updateStats(res) {
    this.statsCards[0].value = res.total || this.totalCount;
    this.statsCards[1].value = res.pendingCount ?? this.requests.filter((r) => r.status === "pending").length;
    this.statsCards[2].value = res.approvedCount ?? this.requests.filter((r) => r.status === "approved").length;
    this.statsCards[3].value = res.rejectedCount ?? this.requests.filter((r) => r.status === "rejected").length;
  }
  approve(id) {
    this.processingId = id;
    this.cpdSvc.approve(id).subscribe({
      next: () => {
        this.toast.show("CPD request approved", "success");
        this.processingId = null;
        this.loadRequests();
        if (this.selectedRequest?.id === id)
          this.closeDetailsModal();
      },
      error: (err) => {
        console.error("Approve error:", err);
        this.toast.show(err.error?.message || "Failed to approve", "danger");
        this.processingId = null;
      }
    });
  }
  openRejectModal(id) {
    this.pendingRejectId = id;
    this.rejectNotes = "";
    this.showRejectModal = true;
  }
  confirmReject() {
    if (!this.pendingRejectId || !this.rejectNotes.trim()) {
      this.toast.show("Please provide rejection notes", "warning");
      return;
    }
    this.processingId = this.pendingRejectId;
    this.cpdSvc.reject(this.pendingRejectId, this.rejectNotes.trim()).subscribe({
      next: () => {
        this.toast.show("CPD request rejected", "info");
        this.processingId = null;
        this.showRejectModal = false;
        this.pendingRejectId = null;
        this.loadRequests();
        if (this.selectedRequest?.id === this.pendingRejectId)
          this.closeDetailsModal();
      },
      error: (err) => {
        console.error("Reject error:", err);
        this.toast.show(err.error?.message || "Failed to reject", "danger");
        this.processingId = null;
      }
    });
  }
  cancelReject() {
    this.showRejectModal = false;
    this.pendingRejectId = null;
  }
  bulkApprove() {
    const ids = Array.from(this.selectedIds);
    if (ids.length === 0)
      return;
    this.isLoading = true;
    const approvals = ids.map((id) => this.cpdSvc.approve(id));
    forkJoin(approvals).subscribe({
      next: () => {
        this.toast.show(`Successfully approved ${ids.length} request(s)`, "success");
        this.selectedIds.clear();
        this.loadRequests();
      },
      error: (err) => {
        console.error("Bulk approve error:", err);
        this.toast.show("Some requests failed to approve", "warning");
        this.loadRequests();
      }
    });
  }
  toggleSelectAll() {
    const allIds = this.requests.map((r) => r.id);
    if (this.selectedIds.size === this.requests.length) {
      this.selectedIds.clear();
    } else {
      allIds.forEach((id) => this.selectedIds.add(id));
    }
  }
  toggleSelect(id) {
    if (this.selectedIds.has(id)) {
      this.selectedIds.delete(id);
    } else {
      this.selectedIds.add(id);
    }
  }
  isAllSelected() {
    return this.requests.length > 0 && this.selectedIds.size === this.requests.length;
  }
  openDetailsModal(req) {
    this.router.navigate(["/admin/cpd-requests", req.id], { state: { request: req } });
  }
  closeDetailsModal() {
    this.showDetailsModal = false;
    this.selectedRequest = null;
  }
  closeDetailsModalOnBackdrop(event) {
    if (event.target === event.currentTarget)
      this.closeDetailsModal();
  }
  static \u0275fac = function CpdRequestsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CpdRequestsComponent)(\u0275\u0275directiveInject(CpdRequestsService), \u0275\u0275directiveInject(ToastService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CpdRequestsComponent, selectors: [["app-cpd-requests"]], decls: 54, vars: 12, consts: [[1, "cpd-requests-dashboard"], [1, "stats-grid"], ["class", "stat-card", 4, "ngFor", "ngForOf"], [1, "action-bar"], [1, "filters-group"], [1, "search-wrapper"], [1, "bi", "bi-search"], ["type", "text", "placeholder", "Search member or activity\u2026", 3, "ngModelChange", "input", "ngModel"], [1, "filter-select", 3, "ngModelChange", "change", "ngModel"], ["value", "all"], ["value", "pending"], ["value", "approved"], ["value", "rejected"], [1, "btn-secondary", 3, "click"], [1, "bi", "bi-arrow-counterclockwise"], [1, "bulk-actions"], [1, "btn-primary", 3, "click", "disabled"], [1, "bi", "bi-check-all"], [1, "card"], [1, "table-responsive"], [1, "requests-table"], [1, "checkbox-col"], ["type", "checkbox", 3, "change", "checked"], [4, "ngIf"], [3, "selected", 4, "ngFor", "ngForOf"], ["class", "pagination", 4, "ngIf"], ["class", "modal", 3, "click", 4, "ngIf"], [1, "stat-card"], [1, "stat-icon"], [1, "stat-info"], ["colspan", "9", 1, "text-center", "py-5"], [1, "bi", "bi-arrow-repeat", "spin"], ["colspan", "9", 1, "empty-row"], [1, "bi", "bi-inbox"], [1, "member-info"], [1, "units"], [1, "status-badge"], [1, "actions"], ["title", "View Details", 1, "icon-btn", 3, "click"], [1, "bi", "bi-eye"], ["class", "reviewed-label", 4, "ngIf"], ["title", "Approve", 1, "icon-btn", "success", 3, "click", "disabled"], [1, "bi", "bi-check-lg"], ["title", "Reject", 1, "icon-btn", "danger", 3, "click", "disabled"], [1, "bi", "bi-x-lg"], [1, "reviewed-label"], [1, "bi", "bi-check-circle-fill"], [1, "pagination"], [3, "click", "disabled"], [1, "modal", 3, "click"], [1, "modal-dialog", "modal-lg"], [1, "modal-content"], [1, "modal-header"], [1, "close-btn", 3, "click"], [1, "modal-body", "details-body"], [1, "detail-section"], [1, "detail-grid"], ["class", "detail-section", 4, "ngIf"], [1, "modal-footer"], ["target", "_blank", 1, "btn-secondary", 3, "href"], [1, "bi", "bi-file-earmark-pdf"], [1, "notes-text"], [1, "btn-success", 3, "click", "disabled"], [1, "btn-danger", 3, "click"], [1, "modal-dialog", 2, "max-width", "480px", 3, "click"], [1, "bi", "bi-x-circle", "text-danger", "me-2"], [1, "modal-body"], [1, "text-danger"], ["rows", "4", "placeholder", "e.g. Insufficient documentation. Please resubmit with a valid certificate.", 3, "ngModelChange", "ngModel"], [1, "text-muted"], [1, "btn-danger", 3, "click", "disabled"]], template: function CpdRequestsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
      \u0275\u0275template(2, CpdRequestsComponent_div_2_Template, 9, 8, "div", 2);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "div", 3)(4, "div", 4)(5, "div", 5);
      \u0275\u0275element(6, "i", 6);
      \u0275\u0275elementStart(7, "input", 7);
      \u0275\u0275twoWayListener("ngModelChange", function CpdRequestsComponent_Template_input_ngModelChange_7_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.filters.search, $event) || (ctx.filters.search = $event);
        return $event;
      });
      \u0275\u0275listener("input", function CpdRequestsComponent_Template_input_input_7_listener() {
        return ctx.onSearchChange();
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "select", 8);
      \u0275\u0275twoWayListener("ngModelChange", function CpdRequestsComponent_Template_select_ngModelChange_8_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.filters.status, $event) || (ctx.filters.status = $event);
        return $event;
      });
      \u0275\u0275listener("change", function CpdRequestsComponent_Template_select_change_8_listener() {
        return ctx.onFilterChange();
      });
      \u0275\u0275elementStart(9, "option", 9);
      \u0275\u0275text(10, "All Status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "option", 10);
      \u0275\u0275text(12, "Pending");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "option", 11);
      \u0275\u0275text(14, "Approved");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "option", 12);
      \u0275\u0275text(16, "Rejected");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(17, "button", 13);
      \u0275\u0275listener("click", function CpdRequestsComponent_Template_button_click_17_listener() {
        return ctx.resetFilters();
      });
      \u0275\u0275element(18, "i", 14);
      \u0275\u0275text(19, " Reset ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(20, "div", 15)(21, "button", 16);
      \u0275\u0275listener("click", function CpdRequestsComponent_Template_button_click_21_listener() {
        return ctx.bulkApprove();
      });
      \u0275\u0275element(22, "i", 17);
      \u0275\u0275text(23);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(24, "div", 18)(25, "div", 19)(26, "table", 20)(27, "thead")(28, "tr")(29, "th", 21)(30, "input", 22);
      \u0275\u0275listener("change", function CpdRequestsComponent_Template_input_change_30_listener() {
        return ctx.toggleSelectAll();
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(31, "th");
      \u0275\u0275text(32, "Member");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "th");
      \u0275\u0275text(34, "Activity Title");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "th");
      \u0275\u0275text(36, "Provider");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "th");
      \u0275\u0275text(38, "Date");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "th");
      \u0275\u0275text(40, "Units");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "th");
      \u0275\u0275text(42, "Status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "th");
      \u0275\u0275text(44, "Submitted");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(45, "th");
      \u0275\u0275text(46, "Actions");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(47, "tbody");
      \u0275\u0275template(48, CpdRequestsComponent_tr_48_Template, 4, 0, "tr", 23)(49, CpdRequestsComponent_tr_49_Template, 4, 0, "tr", 23)(50, CpdRequestsComponent_tr_50_Template, 29, 21, "tr", 24);
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(51, CpdRequestsComponent_div_51_Template, 8, 7, "div", 25);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(52, CpdRequestsComponent_div_52_Template, 65, 18, "div", 26)(53, CpdRequestsComponent_div_53_Template, 23, 2, "div", 26);
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.statsCards);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.filters.search);
      \u0275\u0275advance();
      \u0275\u0275twoWayProperty("ngModel", ctx.filters.status);
      \u0275\u0275advance(13);
      \u0275\u0275property("disabled", ctx.selectedIds.size === 0);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" Bulk Approve (", ctx.selectedIds.size, ") ");
      \u0275\u0275advance(7);
      \u0275\u0275property("checked", ctx.isAllSelected());
      \u0275\u0275advance(18);
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading && ctx.requests.length === 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngForOf", ctx.requests);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.totalPages > 1);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showDetailsModal && ctx.selectedRequest);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showRejectModal);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, DecimalPipe, DatePipe, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel, RouterModule], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.cpd-requests-dashboard[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n}\n@media (max-width: 1024px) {\n  .cpd-requests-dashboard[_ngcontent-%COMP%] {\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 768px) {\n  .cpd-requests-dashboard[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.hero-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 32px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: var(--r-xl);\n  padding: 24px 32px;\n  color: white;\n}\n.hero-header[_ngcontent-%COMP%]   .hero-text[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 800;\n  margin: 0 0 8px;\n}\n.hero-header[_ngcontent-%COMP%]   .hero-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  opacity: 0.9;\n}\n.hero-header[_ngcontent-%COMP%]   .hero-icon[_ngcontent-%COMP%] {\n  font-size: 48px;\n  background: rgba(255, 255, 255, 0.15);\n  width: 72px;\n  height: 72px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 60px;\n}\n@media (max-width: 768px) {\n  .hero-header[_ngcontent-%COMP%] {\n    flex-direction: column;\n    text-align: center;\n    gap: 16px;\n    padding: 20px 24px;\n  }\n  .hero-header[_ngcontent-%COMP%]   .hero-icon[_ngcontent-%COMP%] {\n    width: 56px;\n    height: 56px;\n    font-size: 32px;\n  }\n}\n.stats-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 20px;\n  margin-bottom: 28px;\n}\n.stat-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 18px 20px;\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  cursor: pointer;\n}\n.stat-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  width: 54px;\n  height: 54px;\n  border-radius: var(--r);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 28px;\n  color: white;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  color: var(--text-medium);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 32px;\n  font-weight: 800;\n  margin: 4px 0 0;\n  color: var(--text-dark);\n}\n.action-bar[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 16px 20px;\n  margin-bottom: 24px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 16px;\n  box-shadow: var(--shadow-sm);\n}\n@media (max-width: 768px) {\n  .action-bar[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n}\n.action-bar[_ngcontent-%COMP%]   .filters-group[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n  align-items: center;\n}\n.action-bar[_ngcontent-%COMP%]   .filters-group[_ngcontent-%COMP%]   .search-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n  flex: 1;\n  min-width: 200px;\n}\n.action-bar[_ngcontent-%COMP%]   .filters-group[_ngcontent-%COMP%]   .search-wrapper[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 12px;\n  top: 50%;\n  transform: translateY(-50%);\n  color: var(--text-muted);\n}\n.action-bar[_ngcontent-%COMP%]   .filters-group[_ngcontent-%COMP%]   .search-wrapper[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 10px 14px 10px 38px;\n  border: 1px solid var(--border);\n  border-radius: 40px;\n  font-size: 14px;\n  color: var(--text-dark);\n  background: var(--card);\n}\n.action-bar[_ngcontent-%COMP%]   .filters-group[_ngcontent-%COMP%]   .search-wrapper[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.action-bar[_ngcontent-%COMP%]   .filters-group[_ngcontent-%COMP%]   .filter-select[_ngcontent-%COMP%] {\n  padding: 9px 16px;\n  border: 1px solid var(--border);\n  border-radius: 40px;\n  background: var(--card);\n  font-size: 14px;\n  color: var(--text-dark);\n  cursor: pointer;\n}\n.action-bar[_ngcontent-%COMP%]   .filters-group[_ngcontent-%COMP%]   .filter-select[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--accent);\n}\n.action-bar[_ngcontent-%COMP%]   .filters-group[_ngcontent-%COMP%]   .btn-secondary[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  padding: 8px 18px;\n  border-radius: 40px;\n  font-weight: 700;\n  font-size: 13px;\n  color: var(--text-dark);\n  cursor: pointer;\n  transition: var(--t);\n}\n.action-bar[_ngcontent-%COMP%]   .filters-group[_ngcontent-%COMP%]   .btn-secondary[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.action-bar[_ngcontent-%COMP%]   .bulk-actions[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  border: none;\n  padding: 9px 20px;\n  border-radius: 40px;\n  font-weight: 700;\n  font-size: 14px;\n  cursor: pointer;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.action-bar[_ngcontent-%COMP%]   .bulk-actions[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n}\n.action-bar[_ngcontent-%COMP%]   .bulk-actions[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-xl);\n  box-shadow: var(--shadow-md);\n  overflow: hidden;\n}\n.table-responsive[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.requests-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n.requests-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.requests-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 14px 16px;\n  text-align: left;\n  border-bottom: 1px solid var(--border);\n  font-size: 14px;\n}\n.requests-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: var(--bg);\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  color: var(--text-medium);\n  font-size: 12px;\n}\n.requests-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  color: var(--text-dark);\n}\n.requests-table[_ngcontent-%COMP%]   .member-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-weight: 800;\n  color: var(--primary);\n}\n.requests-table[_ngcontent-%COMP%]   .member-info[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-medium);\n}\n.requests-table[_ngcontent-%COMP%]   .units[_ngcontent-%COMP%] {\n  font-weight: 800;\n  color: var(--accent);\n}\n.requests-table[_ngcontent-%COMP%]   .status-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 5px 12px;\n  border-radius: 30px;\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: capitalize;\n}\n.requests-table[_ngcontent-%COMP%]   .status-badge.pending[_ngcontent-%COMP%] {\n  background: #FFFBEB;\n  color: var(--warning);\n}\n.requests-table[_ngcontent-%COMP%]   .status-badge.approved[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.requests-table[_ngcontent-%COMP%]   .status-badge.rejected[_ngcontent-%COMP%] {\n  background: #FEF2F2;\n  color: var(--danger);\n}\n.requests-table[_ngcontent-%COMP%]   .icon-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 18px;\n  cursor: pointer;\n  padding: 6px;\n  margin: 0 2px;\n  border-radius: 30px;\n  transition: var(--t);\n  color: var(--text-medium);\n}\n.requests-table[_ngcontent-%COMP%]   .icon-btn[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  color: var(--accent);\n}\n.requests-table[_ngcontent-%COMP%]   .icon-btn.success[_ngcontent-%COMP%]:hover {\n  color: var(--success);\n  background: #DCFCE7;\n}\n.requests-table[_ngcontent-%COMP%]   .icon-btn.danger[_ngcontent-%COMP%]:hover {\n  color: var(--danger);\n  background: #FEF2F2;\n}\n.requests-table[_ngcontent-%COMP%]   .reviewed-label[_ngcontent-%COMP%] {\n  font-size: 20px;\n  display: inline-flex;\n  align-items: center;\n}\n.requests-table[_ngcontent-%COMP%]   .empty-row[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 48px;\n  color: var(--text-muted);\n}\n.requests-table[_ngcontent-%COMP%]   .empty-row[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 48px;\n  display: block;\n  margin-bottom: 12px;\n}\n.pagination[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  background: var(--card);\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  padding: 7px 16px;\n  border-radius: 30px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  color: var(--text-dark);\n  transition: var(--t);\n}\n.pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n.pagination[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-medium);\n}\n.modal[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.65);\n  backdrop-filter: blur(4px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n  padding: 20px;\n}\n.modal[_ngcontent-%COMP%]   .modal-dialog[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 800px;\n  max-height: 88vh;\n  background: var(--card);\n  border-radius: var(--r-xl);\n  overflow-y: auto;\n}\n.modal[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%] {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  overflow: hidden;\n}\n.modal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 18px 24px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n}\n.modal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 800;\n}\n.modal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 28px;\n  cursor: pointer;\n  color: white;\n  opacity: 0.8;\n}\n.modal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]:hover {\n  opacity: 1;\n  transform: scale(1.1);\n}\n.modal[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%] {\n  padding: 24px;\n  max-height: 60vh;\n  overflow-y: auto;\n  color: var(--text-dark);\n}\n.modal[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%] {\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n}\n.modal[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  padding: 8px 18px;\n  border-radius: var(--r);\n  font-weight: 700;\n  font-size: 13px;\n  cursor: pointer;\n  transition: var(--t);\n  border: none;\n}\n.modal[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-success[_ngcontent-%COMP%] {\n  background: var(--success);\n  color: white;\n}\n.modal[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-success[_ngcontent-%COMP%]:hover {\n  background: #0d8a56;\n}\n.modal[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-danger[_ngcontent-%COMP%] {\n  background: var(--danger);\n  color: white;\n}\n.modal[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-danger[_ngcontent-%COMP%]:hover {\n  background: #b91c1c;\n}\n.modal[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-secondary[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-dark);\n}\n.modal[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-secondary[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.detail-section[_ngcontent-%COMP%] {\n  margin-bottom: 24px;\n}\n.detail-section[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 800;\n  margin: 0 0 12px;\n  color: var(--primary);\n  border-left: 3px solid var(--accent);\n  padding-left: 12px;\n}\n.detail-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));\n  gap: 12px;\n}\n.detail-grid[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n.detail-grid[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-weight: 800;\n  color: var(--text-medium);\n  margin-right: 6px;\n}\n.notes-text[_ngcontent-%COMP%] {\n  background: var(--bg);\n  padding: 12px 16px;\n  border-radius: var(--r);\n  color: var(--text-dark);\n  line-height: 1.5;\n}\n.modal-dialog[style*="max-width:480px"][_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-medium);\n  display: block;\n  margin-bottom: 8px;\n}\n.modal-dialog[style*="max-width:480px"][_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  padding: 10px 12px;\n  font-size: 14px;\n  color: var(--text-dark);\n  resize: vertical;\n}\n.modal-dialog[style*="max-width:480px"][_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.modal-dialog[style*="max-width:480px"][_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .text-muted[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-muted);\n  margin-top: 6px;\n  display: block;\n}\n/*# sourceMappingURL=cpd-requests.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CpdRequestsComponent, [{
    type: Component,
    args: [{ selector: "app-cpd-requests", standalone: true, imports: [CommonModule, FormsModule, RouterModule], template: `<div class="cpd-requests-dashboard">

  <!-- Stats Cards -->
  <div class="stats-grid">
    <div class="stat-card" *ngFor="let stat of statsCards">
      <div class="stat-icon" [style.backgroundColor]="stat.color">
        <i [class]="'bi ' + stat.icon"></i>
      </div>
      <div class="stat-info">
        <span>{{ stat.label }}</span>
        <h2>{{ stat.value | number }}</h2>
      </div>
    </div>
  </div>

  <!-- Filters & Actions -->
  <div class="action-bar">
    <div class="filters-group">
      <div class="search-wrapper">
        <i class="bi bi-search"></i>
        <input type="text" [(ngModel)]="filters.search" (input)="onSearchChange()"
               placeholder="Search member or activity\u2026">
      </div>
      <select [(ngModel)]="filters.status" (change)="onFilterChange()" class="filter-select">
        <option value="all">All Status</option>
        <option value="pending">Pending</option>
        <option value="approved">Approved</option>
        <option value="rejected">Rejected</option>
      </select>
      <button class="btn-secondary" (click)="resetFilters()">
        <i class="bi bi-arrow-counterclockwise"></i> Reset
      </button>
    </div>
    <div class="bulk-actions">
      <button class="btn-primary" (click)="bulkApprove()" [disabled]="selectedIds.size === 0">
        <i class="bi bi-check-all"></i> Bulk Approve ({{ selectedIds.size }})
      </button>
    </div>
  </div>

  <!-- Requests Table -->
  <div class="card">
    <div class="table-responsive">
      <table class="requests-table">
        <thead>
          <tr>
            <th class="checkbox-col">
              <input type="checkbox" [checked]="isAllSelected()" (change)="toggleSelectAll()">
            </th>
            <th>Member</th>
            <th>Activity Title</th>
            <th>Provider</th>
            <th>Date</th>
            <th>Units</th>
            <th>Status</th>
            <th>Submitted</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngIf="isLoading">
            <td colspan="9" class="text-center py-5">
              <i class="bi bi-arrow-repeat spin"></i> Loading...
            </td>
          </tr>
          <tr *ngIf="!isLoading && requests.length === 0">
            <td colspan="9" class="empty-row">
              <i class="bi bi-inbox"></i> No CPD requests found
            </td>
          </tr>
          <tr *ngFor="let req of requests" [class.selected]="selectedIds.has(req.id)">
            <td class="checkbox-col">
              <input type="checkbox" [checked]="selectedIds.has(req.id)" (change)="toggleSelect(req.id)">
            </td>
            <td>
              <div class="member-info">
                <strong>{{ req.full_name }}</strong>
                <small>{{ req.membership_id }}</small>
              </div>
            </td>
            <td>{{ req.title }}</td>
            <td>{{ req.provider || '\u2014' }}</td>
            <td>{{ req.activity_date | date:'MMM d, y' }}</td>
            <td class="units">{{ req.units }}</td>
            <td><span class="status-badge" [class]="req.status">{{ req.status }}</span></td>
            <td>{{ req.created_at | date:'MMM d, y' }}</td>
            <td class="actions">
              <button class="icon-btn" title="View Details" (click)="openDetailsModal(req)">
                <i class="bi bi-eye"></i>
              </button>
              <ng-container *ngIf="req.status === 'pending'">
                <button class="icon-btn success" title="Approve" [disabled]="processingId === req.id"
                        (click)="approve(req.id)">
                  <i class="bi bi-check-lg"></i>
                </button>
                <button class="icon-btn danger" title="Reject" [disabled]="processingId === req.id"
                        (click)="openRejectModal(req.id)">
                  <i class="bi bi-x-lg"></i>
                </button>
              </ng-container>
              <span *ngIf="req.status !== 'pending'" class="reviewed-label">
                <i class="bi bi-check-circle-fill" [style.color]="req.status === 'approved' ? '#10b981' : '#ef4444'"></i>
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <div class="pagination" *ngIf="totalPages > 1">
      <button [disabled]="filters.page === 1" (click)="changePage(filters.page - 1)">\u2190 Previous</button>
      <span>Page {{ filters.page }} of {{ totalPages }} \xB7 {{ totalCount | number }} total</span>
      <button [disabled]="filters.page === totalPages" (click)="changePage(filters.page + 1)">Next \u2192</button>
    </div>
  </div>
</div>

<!-- Details Modal -->
<div class="modal" *ngIf="showDetailsModal && selectedRequest" (click)="closeDetailsModalOnBackdrop($event)">
  <div class="modal-dialog modal-lg">
    <div class="modal-content">
      <div class="modal-header">
        <h3>CPD Request Details</h3>
        <button class="close-btn" (click)="closeDetailsModal()">&times;</button>
      </div>
      <div class="modal-body details-body">
        <div class="detail-section">
          <h4>Member</h4>
          <div class="detail-grid">
            <div><strong>Name:</strong> {{ selectedRequest.full_name }}</div>
            <div><strong>ID:</strong> {{ selectedRequest.membership_id }}</div>
            <div><strong>Specialty:</strong> {{ selectedRequest.specialty || '\u2014' }}</div>
            <div><strong>Email:</strong> {{ selectedRequest.email }}</div>
          </div>
        </div>
        <div class="detail-section">
          <h4>Activity</h4>
          <div class="detail-grid">
            <div><strong>Title:</strong> {{ selectedRequest.title }}</div>
            <div><strong>Provider:</strong> {{ selectedRequest.provider || '\u2014' }}</div>
            <div><strong>Category:</strong> {{ selectedRequest.category || '\u2014' }}</div>
            <div><strong>Date:</strong> {{ selectedRequest.activity_date | date:'mediumDate' }}</div>
            <div><strong>Units:</strong> {{ selectedRequest.units }}</div>
            <div><strong>Status:</strong> <span class="status-badge" [class]="selectedRequest.status">{{ selectedRequest.status }}</span></div>
          </div>
        </div>
        <div class="detail-section" *ngIf="selectedRequest.supporting_doc">
          <h4>Supporting Document</h4>
          <a [href]="selectedRequest.supporting_doc" target="_blank" class="btn-secondary">
            <i class="bi bi-file-earmark-pdf"></i> View Certificate
          </a>
        </div>
        <div class="detail-section" *ngIf="selectedRequest.notes">
          <h4>Admin Notes</h4>
          <p class="notes-text">{{ selectedRequest.notes }}</p>
        </div>
      </div>
      <div class="modal-footer">
        <ng-container *ngIf="selectedRequest.status === 'pending'">
          <button class="btn-success" (click)="approve(selectedRequest.id)" [disabled]="processingId === selectedRequest.id">
            <i class="bi bi-check-lg"></i> Approve
          </button>
          <button class="btn-danger" (click)="openRejectModal(selectedRequest.id)">
            <i class="bi bi-x-lg"></i> Reject
          </button>
        </ng-container>
        <button class="btn-secondary" (click)="closeDetailsModal()">Close</button>
      </div>
    </div>
  </div>
</div>

<!-- Reject Modal -->
<div class="modal" *ngIf="showRejectModal" (click)="cancelReject()">
  <div class="modal-dialog" style="max-width:480px;" (click)="$event.stopPropagation()">
    <div class="modal-content">
      <div class="modal-header">
        <h3><i class="bi bi-x-circle text-danger me-2"></i> Reject CPD Request</h3>
        <button class="close-btn" (click)="cancelReject()">&times;</button>
      </div>
      <div class="modal-body">
        <label>Reason for rejection <span class="text-danger">*</span></label>
        <textarea [(ngModel)]="rejectNotes" rows="4" placeholder="e.g. Insufficient documentation. Please resubmit with a valid certificate."></textarea>
        <small class="text-muted">This note will be visible to the member.</small>
      </div>
      <div class="modal-footer">
        <button class="btn-secondary" (click)="cancelReject()">Cancel</button>
        <button class="btn-danger" (click)="confirmReject()" [disabled]="!rejectNotes.trim() || processingId !== null">
          <i class="bi bi-x-lg"></i> Confirm Rejection
        </button>
      </div>
    </div>
  </div>
</div>`, styles: ['/* src/app/pages/admin/cpd-requests/cpd-requests.css */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.cpd-requests-dashboard {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n}\n@media (max-width: 1024px) {\n  .cpd-requests-dashboard {\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 768px) {\n  .cpd-requests-dashboard {\n    padding: 16px;\n  }\n}\n.hero-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 32px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: var(--r-xl);\n  padding: 24px 32px;\n  color: white;\n}\n.hero-header .hero-text h1 {\n  font-size: 28px;\n  font-weight: 800;\n  margin: 0 0 8px;\n}\n.hero-header .hero-text p {\n  font-size: 14px;\n  opacity: 0.9;\n}\n.hero-header .hero-icon {\n  font-size: 48px;\n  background: rgba(255, 255, 255, 0.15);\n  width: 72px;\n  height: 72px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 60px;\n}\n@media (max-width: 768px) {\n  .hero-header {\n    flex-direction: column;\n    text-align: center;\n    gap: 16px;\n    padding: 20px 24px;\n  }\n  .hero-header .hero-icon {\n    width: 56px;\n    height: 56px;\n    font-size: 32px;\n  }\n}\n.stats-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 20px;\n  margin-bottom: 28px;\n}\n.stat-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 18px 20px;\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  cursor: pointer;\n}\n.stat-card:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.stat-card .stat-icon {\n  width: 54px;\n  height: 54px;\n  border-radius: var(--r);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.stat-card .stat-icon i {\n  font-size: 28px;\n  color: white;\n}\n.stat-card .stat-info span {\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  color: var(--text-medium);\n}\n.stat-card .stat-info h2 {\n  font-size: 32px;\n  font-weight: 800;\n  margin: 4px 0 0;\n  color: var(--text-dark);\n}\n.action-bar {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 16px 20px;\n  margin-bottom: 24px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 16px;\n  box-shadow: var(--shadow-sm);\n}\n@media (max-width: 768px) {\n  .action-bar {\n    flex-direction: column;\n    align-items: stretch;\n  }\n}\n.action-bar .filters-group {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n  align-items: center;\n}\n.action-bar .filters-group .search-wrapper {\n  position: relative;\n  flex: 1;\n  min-width: 200px;\n}\n.action-bar .filters-group .search-wrapper i {\n  position: absolute;\n  left: 12px;\n  top: 50%;\n  transform: translateY(-50%);\n  color: var(--text-muted);\n}\n.action-bar .filters-group .search-wrapper input {\n  width: 100%;\n  padding: 10px 14px 10px 38px;\n  border: 1px solid var(--border);\n  border-radius: 40px;\n  font-size: 14px;\n  color: var(--text-dark);\n  background: var(--card);\n}\n.action-bar .filters-group .search-wrapper input:focus {\n  outline: none;\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.action-bar .filters-group .filter-select {\n  padding: 9px 16px;\n  border: 1px solid var(--border);\n  border-radius: 40px;\n  background: var(--card);\n  font-size: 14px;\n  color: var(--text-dark);\n  cursor: pointer;\n}\n.action-bar .filters-group .filter-select:focus {\n  outline: none;\n  border-color: var(--accent);\n}\n.action-bar .filters-group .btn-secondary {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  padding: 8px 18px;\n  border-radius: 40px;\n  font-weight: 700;\n  font-size: 13px;\n  color: var(--text-dark);\n  cursor: pointer;\n  transition: var(--t);\n}\n.action-bar .filters-group .btn-secondary:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.action-bar .bulk-actions .btn-primary {\n  background: var(--primary);\n  color: white;\n  border: none;\n  padding: 9px 20px;\n  border-radius: 40px;\n  font-weight: 700;\n  font-size: 14px;\n  cursor: pointer;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.action-bar .bulk-actions .btn-primary:hover:not(:disabled) {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n}\n.action-bar .bulk-actions .btn-primary:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-xl);\n  box-shadow: var(--shadow-md);\n  overflow: hidden;\n}\n.table-responsive {\n  overflow-x: auto;\n}\n.requests-table {\n  width: 100%;\n  border-collapse: collapse;\n}\n.requests-table th,\n.requests-table td {\n  padding: 14px 16px;\n  text-align: left;\n  border-bottom: 1px solid var(--border);\n  font-size: 14px;\n}\n.requests-table th {\n  background: var(--bg);\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  color: var(--text-medium);\n  font-size: 12px;\n}\n.requests-table td {\n  color: var(--text-dark);\n}\n.requests-table .member-info strong {\n  font-weight: 800;\n  color: var(--primary);\n}\n.requests-table .member-info small {\n  font-size: 12px;\n  color: var(--text-medium);\n}\n.requests-table .units {\n  font-weight: 800;\n  color: var(--accent);\n}\n.requests-table .status-badge {\n  display: inline-block;\n  padding: 5px 12px;\n  border-radius: 30px;\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: capitalize;\n}\n.requests-table .status-badge.pending {\n  background: #FFFBEB;\n  color: var(--warning);\n}\n.requests-table .status-badge.approved {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.requests-table .status-badge.rejected {\n  background: #FEF2F2;\n  color: var(--danger);\n}\n.requests-table .icon-btn {\n  background: none;\n  border: none;\n  font-size: 18px;\n  cursor: pointer;\n  padding: 6px;\n  margin: 0 2px;\n  border-radius: 30px;\n  transition: var(--t);\n  color: var(--text-medium);\n}\n.requests-table .icon-btn:hover {\n  background: var(--accent-light);\n  color: var(--accent);\n}\n.requests-table .icon-btn.success:hover {\n  color: var(--success);\n  background: #DCFCE7;\n}\n.requests-table .icon-btn.danger:hover {\n  color: var(--danger);\n  background: #FEF2F2;\n}\n.requests-table .reviewed-label {\n  font-size: 20px;\n  display: inline-flex;\n  align-items: center;\n}\n.requests-table .empty-row {\n  text-align: center;\n  padding: 48px;\n  color: var(--text-muted);\n}\n.requests-table .empty-row i {\n  font-size: 48px;\n  display: block;\n  margin-bottom: 12px;\n}\n.pagination {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  background: var(--card);\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.pagination button {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  padding: 7px 16px;\n  border-radius: 30px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  color: var(--text-dark);\n  transition: var(--t);\n}\n.pagination button:hover:not(:disabled) {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.pagination button:disabled {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n.pagination span {\n  font-size: 13px;\n  color: var(--text-medium);\n}\n.modal {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.65);\n  backdrop-filter: blur(4px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n  padding: 20px;\n}\n.modal .modal-dialog {\n  width: 100%;\n  max-width: 800px;\n  max-height: 88vh;\n  background: var(--card);\n  border-radius: var(--r-xl);\n  overflow-y: auto;\n}\n.modal .modal-content {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  overflow: hidden;\n}\n.modal .modal-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 18px 24px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n}\n.modal .modal-header h3 {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 800;\n}\n.modal .modal-header .close-btn {\n  background: none;\n  border: none;\n  font-size: 28px;\n  cursor: pointer;\n  color: white;\n  opacity: 0.8;\n}\n.modal .modal-header .close-btn:hover {\n  opacity: 1;\n  transform: scale(1.1);\n}\n.modal .modal-body {\n  padding: 24px;\n  max-height: 60vh;\n  overflow-y: auto;\n  color: var(--text-dark);\n}\n.modal .modal-footer {\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n}\n.modal .modal-footer button {\n  padding: 8px 18px;\n  border-radius: var(--r);\n  font-weight: 700;\n  font-size: 13px;\n  cursor: pointer;\n  transition: var(--t);\n  border: none;\n}\n.modal .modal-footer .btn-success {\n  background: var(--success);\n  color: white;\n}\n.modal .modal-footer .btn-success:hover {\n  background: #0d8a56;\n}\n.modal .modal-footer .btn-danger {\n  background: var(--danger);\n  color: white;\n}\n.modal .modal-footer .btn-danger:hover {\n  background: #b91c1c;\n}\n.modal .modal-footer .btn-secondary {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-dark);\n}\n.modal .modal-footer .btn-secondary:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.detail-section {\n  margin-bottom: 24px;\n}\n.detail-section h4 {\n  font-size: 14px;\n  font-weight: 800;\n  margin: 0 0 12px;\n  color: var(--primary);\n  border-left: 3px solid var(--accent);\n  padding-left: 12px;\n}\n.detail-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));\n  gap: 12px;\n}\n.detail-grid div {\n  font-size: 14px;\n}\n.detail-grid div strong {\n  font-weight: 800;\n  color: var(--text-medium);\n  margin-right: 6px;\n}\n.notes-text {\n  background: var(--bg);\n  padding: 12px 16px;\n  border-radius: var(--r);\n  color: var(--text-dark);\n  line-height: 1.5;\n}\n.modal-dialog[style*="max-width:480px"] .modal-body label {\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-medium);\n  display: block;\n  margin-bottom: 8px;\n}\n.modal-dialog[style*="max-width:480px"] .modal-body textarea {\n  width: 100%;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  padding: 10px 12px;\n  font-size: 14px;\n  color: var(--text-dark);\n  resize: vertical;\n}\n.modal-dialog[style*="max-width:480px"] .modal-body textarea:focus {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.modal-dialog[style*="max-width:480px"] .modal-body .text-muted {\n  font-size: 12px;\n  color: var(--text-muted);\n  margin-top: 6px;\n  display: block;\n}\n/*# sourceMappingURL=cpd-requests.css.map */\n'] }]
  }], () => [{ type: CpdRequestsService }, { type: ToastService }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CpdRequestsComponent, { className: "CpdRequestsComponent", filePath: "app/pages/admin/cpd-requests/cpd-requests.ts", lineNumber: 23 });
})();
export {
  CpdRequestsComponent
};
//# sourceMappingURL=chunk-ZVPQWITV.js.map
