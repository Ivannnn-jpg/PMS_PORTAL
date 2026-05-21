import {
  CpdService
} from "./chunk-Z2OVFSE7.js";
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
  DefaultValueAccessor,
  FormsModule,
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-XKROC2Y7.js";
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
  SlicePipe,
  TitleCasePipe,
  forkJoin,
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
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction3,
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

// src/app/pages/cpd-tracking/cpd-tracking.component.ts
var _c0 = (a0, a1, a2) => ({ "bi-exclamation-circle-fill": a0, "bi-exclamation-triangle-fill": a1, "bi-fire": a2 });
var _c1 = () => ({ tab: "history" });
function CpdTrackingComponent_div_10_strong_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1, "CPD Progress Reminder");
    \u0275\u0275elementEnd();
  }
}
function CpdTrackingComponent_div_10_strong_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1, "CPD Units Running Low");
    \u0275\u0275elementEnd();
  }
}
function CpdTrackingComponent_div_10_strong_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1, "Critical: CPD Deadline Risk!");
    \u0275\u0275elementEnd();
  }
}
function CpdTrackingComponent_div_10_ng_container_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " At your current pace (");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, "), you are projected to earn ");
    \u0275\u0275elementStart(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275text(9, " of 45 units by Dec 2026. ");
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(4, 2, ctx_r1.currentMonthlyPace, "1.1-1"), " units/month");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(8, 5, ctx_r1.projectedTotal, "1.1-1"));
  }
}
function CpdTrackingComponent_div_10_ng_container_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " At your current pace, you will be short by ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " by the deadline. You need ");
    \u0275\u0275elementStart(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275text(9);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(4, 3, ctx_r1.projectedDeficiency, "1.1-1"), " units");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(8, 6, ctx_r1.requiredMonthlyPace, "1.1-1"), " units/month");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" over ", ctx_r1.monthsLeft, " months to comply. ");
  }
}
function CpdTrackingComponent_div_10_ng_container_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " \u26A0 Projected deficiency: ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275elementStart(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275text(9, " immediately or your PRC renewal is at risk! ");
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(4, 3, ctx_r1.projectedDeficiency, "1.1-1"), " units short");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" with only ", ctx_r1.alertDaysLeft, " days left. Earn ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(8, 6, ctx_r1.requiredMonthlyPace, "1.1-1"), " units/month");
  }
}
function CpdTrackingComponent_div_10_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "div", 20)(2, "span");
    \u0275\u0275text(3, "Your pace");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "Required pace");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 21);
    \u0275\u0275element(7, "div", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 23)(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "number");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275styleProp("width", ctx_r1.pacePct, "%");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(11, 4, ctx_r1.currentMonthlyPace, "1.1-1"), "/mo earned");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(14, 7, ctx_r1.requiredMonthlyPace, "1.1-1"), "/mo needed");
  }
}
function CpdTrackingComponent_div_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 11);
    \u0275\u0275element(2, "i", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 13);
    \u0275\u0275template(4, CpdTrackingComponent_div_10_strong_4_Template, 2, 0, "strong", 9)(5, CpdTrackingComponent_div_10_strong_5_Template, 2, 0, "strong", 9)(6, CpdTrackingComponent_div_10_strong_6_Template, 2, 0, "strong", 9);
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275template(8, CpdTrackingComponent_div_10_ng_container_8_Template, 10, 8, "ng-container", 9)(9, CpdTrackingComponent_div_10_ng_container_9_Template, 10, 9, "ng-container", 9)(10, CpdTrackingComponent_div_10_ng_container_10_Template, 10, 9, "ng-container", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, CpdTrackingComponent_div_10_div_11_Template, 15, 10, "div", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 15)(13, "a", 16);
    \u0275\u0275text(14, "Find Events");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "button", 17);
    \u0275\u0275listener("click", function CpdTrackingComponent_div_10_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.dismissAlert());
    });
    \u0275\u0275element(16, "i", 18);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("alert-caution", ctx_r1.alertLevel === "caution")("alert-warning", ctx_r1.alertLevel === "warning")("alert-critical", ctx_r1.alertLevel === "critical");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(14, _c0, ctx_r1.alertLevel === "caution", ctx_r1.alertLevel === "warning", ctx_r1.alertLevel === "critical"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.alertLevel === "caution");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.alertLevel === "warning");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.alertLevel === "critical");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.alertLevel === "caution");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.alertLevel === "warning");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.alertLevel === "critical");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.requiredMonthlyPace > 0);
  }
}
function CpdTrackingComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275element(1, "i", 25);
    \u0275\u0275text(2, " Loading your CPD data\u2026 ");
    \u0275\u0275elementEnd();
  }
}
function CpdTrackingComponent_ng_container_12_i_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 68);
  }
}
function CpdTrackingComponent_ng_container_12_i_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 69);
  }
}
function CpdTrackingComponent_ng_container_12_i_69_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 70);
  }
}
function CpdTrackingComponent_ng_container_12_i_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 71);
  }
}
function CpdTrackingComponent_ng_container_12_div_78_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 72);
    \u0275\u0275element(1, "i", 73);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "No CPD units recorded yet.");
    \u0275\u0275element(4, "br");
    \u0275\u0275text(5, "Start by attending PMS events or requesting credit.");
    \u0275\u0275elementEnd()();
  }
}
function CpdTrackingComponent_ng_container_12_div_79_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 76)(1, "div", 77);
    \u0275\u0275element(2, "div", 78);
    \u0275\u0275elementStart(3, "span", 79);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 80);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 81);
    \u0275\u0275element(8, "div", 82);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 83);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const cat_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("background", cat_r3.colorCode);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(cat_r3.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", cat_r3.units, " units");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", cat_r3.units / ctx_r1.totalEarned * 100, "%")("background", cat_r3.colorCode);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", (cat_r3.units / ctx_r1.totalEarned * 100).toFixed(0), "%");
  }
}
function CpdTrackingComponent_ng_container_12_div_79_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 74);
    \u0275\u0275template(1, CpdTrackingComponent_ng_container_12_div_79_div_1_Template, 11, 9, "div", 75);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.categories);
  }
}
function CpdTrackingComponent_ng_container_12_div_89_i_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 70);
  }
}
function CpdTrackingComponent_ng_container_12_div_89_i_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 95);
  }
}
function CpdTrackingComponent_ng_container_12_div_89_i_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 96);
  }
}
function CpdTrackingComponent_ng_container_12_div_89_i_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 97);
  }
}
function CpdTrackingComponent_ng_container_12_div_89_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 98);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classProp("pending", item_r4.request_status === "pending")("approved", item_r4.request_status === "approved")("rejected", item_r4.request_status === "rejected");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r4.request_status, " ");
  }
}
function CpdTrackingComponent_ng_container_12_div_89_span_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 99);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", item_r4.provider, "");
  }
}
function CpdTrackingComponent_ng_container_12_div_89_span_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 100);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", item_r4.category, "");
  }
}
function CpdTrackingComponent_ng_container_12_div_89_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 84)(1, "div", 85);
    \u0275\u0275template(2, CpdTrackingComponent_ng_container_12_div_89_i_2_Template, 1, 0, "i", 53)(3, CpdTrackingComponent_ng_container_12_div_89_i_3_Template, 1, 0, "i", 86)(4, CpdTrackingComponent_ng_container_12_div_89_i_4_Template, 1, 0, "i", 87)(5, CpdTrackingComponent_ng_container_12_div_89_i_5_Template, 1, 0, "i", 88);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 89)(7, "div", 90);
    \u0275\u0275text(8);
    \u0275\u0275template(9, CpdTrackingComponent_ng_container_12_div_89_span_9_Template, 2, 7, "span", 91);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 92);
    \u0275\u0275template(11, CpdTrackingComponent_ng_container_12_div_89_span_11_Template, 3, 1, "span", 9)(12, CpdTrackingComponent_ng_container_12_div_89_span_12_Template, 3, 1, "span", 9);
    \u0275\u0275elementStart(13, "span");
    \u0275\u0275element(14, "i", 93);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "span", 94);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", item_r4.source === "participation");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r4.source === "submission" && item_r4.request_status === "pending");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r4.source === "submission" && item_r4.request_status === "approved");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r4.source === "submission" && item_r4.request_status === "rejected");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", item_r4.title, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r4.source === "submission");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", item_r4.provider);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r4.category && item_r4.source === "submission");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(16, 10, item_r4.activity_date, "mediumDate"), "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("+", item_r4.units, "");
  }
}
function CpdTrackingComponent_ng_container_12_div_91_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 72);
    \u0275\u0275element(1, "i", 73);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "No CPD activities recorded yet. Attend an event to earn units.");
    \u0275\u0275elementEnd()();
  }
}
function CpdTrackingComponent_ng_container_12_a_92_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 101);
    \u0275\u0275element(1, "i", 102);
    \u0275\u0275text(2);
    \u0275\u0275element(3, "i", 64);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(2, _c1));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" View all ", ctx_r1.historyItems.length, " activities ");
  }
}
function CpdTrackingComponent_ng_container_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 26)(2, "div", 27)(3, "div", 28);
    \u0275\u0275element(4, "i", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 30)(6, "div", 31);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 32);
    \u0275\u0275text(9, "Units Earned");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 33);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div", 34)(13, "div", 28);
    \u0275\u0275element(14, "i", 35);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 30)(16, "div", 31);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 32);
    \u0275\u0275text(19, "Units Required");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 33);
    \u0275\u0275text(21, "3-year PRC cycle");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(22, "div", 34)(23, "div", 28);
    \u0275\u0275template(24, CpdTrackingComponent_ng_container_12_i_24_Template, 1, 0, "i", 36)(25, CpdTrackingComponent_ng_container_12_i_25_Template, 1, 0, "i", 37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 30)(27, "div", 31);
    \u0275\u0275text(28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "div", 32);
    \u0275\u0275text(30, "Units Remaining");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "div", 33);
    \u0275\u0275text(32);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(33, "div", 34)(34, "div", 28);
    \u0275\u0275element(35, "i", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "div", 30)(37, "div", 31);
    \u0275\u0275text(38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "div", 32);
    \u0275\u0275text(40, "Compliance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "div", 33);
    \u0275\u0275text(42);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(43, "div", 39)(44, "div", 40)(45, "div", 41);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(46, "svg", 42);
    \u0275\u0275element(47, "circle", 43)(48, "circle", 44);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(49, "div", 45)(50, "strong");
    \u0275\u0275text(51);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "span");
    \u0275\u0275text(53, "Complete");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(54, "div", 46)(55, "h3");
    \u0275\u0275text(56, "CPD Compliance Progress");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "p", 47);
    \u0275\u0275text(58, "PRC 3-year requirement \xB7 January 2024 \u2013 December 2026");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "div", 48)(60, "div", 49)(61, "span", 50);
    \u0275\u0275text(62);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(63, "div", 51)(64, "span");
    \u0275\u0275text(65, "0");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "span");
    \u0275\u0275text(67);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(68, "div", 52);
    \u0275\u0275template(69, CpdTrackingComponent_ng_container_12_i_69_Template, 1, 0, "i", 53)(70, CpdTrackingComponent_ng_container_12_i_70_Template, 1, 0, "i", 54);
    \u0275\u0275text(71);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(72, "div", 55)(73, "div", 56)(74, "div", 57);
    \u0275\u0275element(75, "i", 58);
    \u0275\u0275text(76, " CPD by Category");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(77, "div", 59);
    \u0275\u0275template(78, CpdTrackingComponent_ng_container_12_div_78_Template, 6, 0, "div", 60)(79, CpdTrackingComponent_ng_container_12_div_79_Template, 2, 1, "div", 61);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(80, "div", 56)(81, "div", 57)(82, "span");
    \u0275\u0275element(83, "i", 62);
    \u0275\u0275text(84, " Activity History");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(85, "a", 63);
    \u0275\u0275text(86, " View All ");
    \u0275\u0275element(87, "i", 64);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(88, "div", 65);
    \u0275\u0275template(89, CpdTrackingComponent_ng_container_12_div_89_Template, 19, 13, "div", 66);
    \u0275\u0275pipe(90, "slice");
    \u0275\u0275template(91, CpdTrackingComponent_ng_container_12_div_91_Template, 4, 0, "div", 60)(92, CpdTrackingComponent_ng_container_12_a_92_Template, 4, 3, "a", 67);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.totalEarned);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("of ", ctx_r1.required, " required");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.required);
    \u0275\u0275advance(5);
    \u0275\u0275classProp("warn", ctx_r1.remaining > 0)("success", ctx_r1.remaining === 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.remaining > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.remaining === 0);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.remaining);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.remaining > 0 ? "Still needed" : "Requirement met!");
    \u0275\u0275advance();
    \u0275\u0275classProp("success", ctx_r1.compliance >= 100)("warn", ctx_r1.compliance < 100);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", ctx_r1.compliance, "%");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", ctx_r1.historyItems.length, " total entries");
    \u0275\u0275advance(6);
    \u0275\u0275styleProp("stroke-dashoffset", 326.7 - 326.7 * ctx_r1.percentComplete / 100);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", ctx_r1.compliance, "%");
    \u0275\u0275advance(9);
    \u0275\u0275styleProp("width", ctx_r1.percentComplete, "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r1.totalEarned, " units");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.required);
    \u0275\u0275advance();
    \u0275\u0275classProp("met", ctx_r1.remaining === 0)("short", ctx_r1.remaining > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.remaining === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.remaining > 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.remaining > 0 ? ctx_r1.remaining + " more units needed for renewal" : "You meet the PRC renewal requirement!", " ");
    \u0275\u0275advance(7);
    \u0275\u0275property("ngIf", ctx_r1.totalEarned === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.totalEarned > 0);
    \u0275\u0275advance(6);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(41, _c1));
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", \u0275\u0275pipeBind3(90, 37, ctx_r1.historyItems, 0, 5));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.historyItems.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.historyItems.length > 5);
  }
}
var CpdTrackingComponent = class _CpdTrackingComponent {
  cpdService;
  api;
  isLoading = true;
  cpdRecord = null;
  historyItems = [];
  required = 45;
  get totalEarned() {
    return this.historyItems.filter((item) => item.source === "participation" || item.source === "submission" && item.request_status === "approved").reduce((sum, item) => sum + item.units, 0);
  }
  get remaining() {
    return Math.max(0, this.required - this.totalEarned);
  }
  get compliance() {
    if (this.required === 0)
      return 100;
    return Math.round(this.totalEarned / this.required * 100);
  }
  get percentComplete() {
    return Math.min(100, this.totalEarned / this.required * 100);
  }
  categories = [];
  // Innovation 4: Compliance Alert + Predictive Pace
  alertLevel = "on_track";
  alertDaysLeft = 0;
  alertDismissed = false;
  // Predictive fields
  projectedDeficiency = 0;
  projectedTotal = 0;
  currentMonthlyPace = 0;
  requiredMonthlyPace = 0;
  monthsLeft = 0;
  get pacePct() {
    if (!this.requiredMonthlyPace)
      return 0;
    return Math.min(100, this.currentMonthlyPace / this.requiredMonthlyPace * 100);
  }
  constructor(cpdService, api) {
    this.cpdService = cpdService;
    this.api = api;
  }
  ngOnInit() {
    forkJoin({
      record: this.cpdService.getMyRecord(),
      history: this.cpdService.getCpdHistory(),
      requirements: this.cpdService.getRequirements()
    }).subscribe({
      next: ({ record, history, requirements }) => {
        this.cpdRecord = record.data;
        this.historyItems = history.data;
        const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
        const req = requirements.data.find((r) => r.year === currentYear);
        if (req)
          this.required = req.required_units;
        this.buildCategories();
        this.isLoading = false;
        this.loadAlertStatus();
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
      }
    });
  }
  loadAlertStatus() {
    this.api.get("cpd/alert-status").subscribe({
      next: (res) => {
        const d = res.data;
        this.alertLevel = d.level;
        this.alertDaysLeft = d.daysLeft;
        this.projectedDeficiency = d.projectedDeficiency ?? 0;
        this.projectedTotal = d.projectedTotal ?? 0;
        this.currentMonthlyPace = d.currentMonthlyPace ?? 0;
        this.requiredMonthlyPace = d.requiredMonthlyPace ?? 0;
        this.monthsLeft = d.monthsLeft ?? 0;
      },
      error: () => {
      }
    });
  }
  dismissAlert() {
    this.alertDismissed = true;
  }
  buildCategories() {
    const colorMap = {
      "Live Activities / Seminars": "#3B82F6",
      "Conventions / Assemblies": "#F59E0B",
      "Webinars / E-Learning": "#10B981",
      "Medical Missions / Service": "#14B8A6",
      "External Credit": "#8B5CF6"
    };
    const buckets = {};
    const earnedItems = this.historyItems.filter((item) => item.source === "participation" || item.source === "submission" && item.request_status === "approved");
    for (const item of earnedItems) {
      let cat = "Live Activities / Seminars";
      if (item.source === "participation") {
        cat = item.location && item.location.includes("Webinar") ? "Webinars / E-Learning" : "Live Activities / Seminars";
      } else if (item.source === "submission") {
        cat = item.category || "External Credit";
      }
      buckets[cat] = (buckets[cat] || 0) + item.units;
    }
    this.categories = Object.entries(colorMap).filter(([name]) => buckets[name] !== void 0).map(([name, colorCode]) => ({
      name,
      units: buckets[name] || 0,
      colorCode
    }));
  }
  static \u0275fac = function CpdTrackingComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CpdTrackingComponent)(\u0275\u0275directiveInject(CpdService), \u0275\u0275directiveInject(ApiService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CpdTrackingComponent, selectors: [["app-cpd-tracking"]], decls: 13, vars: 3, consts: [[1, "cpd-container"], [1, "page-header"], [1, "header-left"], [1, "page-icon-wrap"], [1, "bi", "bi-graph-up-arrow"], [1, "page-title"], [1, "page-subtitle"], ["class", "cpd-alert-banner", 3, "alert-caution", "alert-warning", "alert-critical", 4, "ngIf"], ["class", "loading-state", 4, "ngIf"], [4, "ngIf"], [1, "cpd-alert-banner"], [1, "cab-icon"], [1, "bi", 3, "ngClass"], [1, "cab-body"], ["class", "cab-pace-bar", 4, "ngIf"], [1, "cab-actions"], ["routerLink", "/member/events", 1, "cab-btn"], ["title", "Dismiss", 1, "cab-dismiss", 3, "click"], [1, "bi", "bi-x-lg"], [1, "cab-pace-bar"], [1, "cpb-label"], [1, "cpb-track"], [1, "cpb-fill", "current"], [1, "cpb-values"], [1, "loading-state"], [1, "bi", "bi-arrow-repeat", "spin"], [1, "stats-grid"], [1, "stat-card", "accent"], [1, "sc-icon"], [1, "bi", "bi-award-fill"], [1, "sc-body"], [1, "sc-value"], [1, "sc-label"], [1, "sc-sub"], [1, "stat-card"], [1, "bi", "bi-bullseye"], ["class", "bi bi-hourglass-split", 4, "ngIf"], ["class", "bi bi-patch-check-fill", 4, "ngIf"], [1, "bi", "bi-percent"], [1, "progress-hero"], [1, "ph-ring-wrap"], [1, "ph-ring"], ["viewBox", "0 0 120 120"], ["cx", "60", "cy", "60", "r", "52", 1, "track"], ["cx", "60", "cy", "60", "r", "52", 1, "fill"], [1, "ring-inner"], [1, "ph-info"], [1, "ph-period"], [1, "ph-bar-outer"], [1, "ph-bar-inner"], [1, "ph-bar-label"], [1, "ph-bar-markers"], [1, "ph-status-chip"], ["class", "bi bi-check-circle-fill", 4, "ngIf"], ["class", "bi bi-exclamation-circle-fill", 4, "ngIf"], [1, "two-col"], [1, "panel"], [1, "panel-head"], [1, "bi", "bi-pie-chart-fill"], [1, "panel-body"], ["class", "empty-hint", 4, "ngIf"], ["class", "cat-list", 4, "ngIf"], [1, "bi", "bi-list-check"], ["routerLink", "/member/cpd", 1, "panel-view-all", 3, "queryParams"], [1, "bi", "bi-arrow-right"], [1, "activity-scroll"], ["class", "activity-item", 4, "ngFor", "ngForOf"], ["class", "view-all-link", "routerLink", "/member/cpd", 3, "queryParams", 4, "ngIf"], [1, "bi", "bi-hourglass-split"], [1, "bi", "bi-patch-check-fill"], [1, "bi", "bi-check-circle-fill"], [1, "bi", "bi-exclamation-circle-fill"], [1, "empty-hint"], [1, "bi", "bi-journal-x"], [1, "cat-list"], ["class", "cat-item", 4, "ngFor", "ngForOf"], [1, "cat-item"], [1, "cat-row"], [1, "cat-dot"], [1, "cat-name"], [1, "cat-units"], [1, "cat-bar-outer"], [1, "cat-bar-inner"], [1, "cat-pct"], [1, "activity-item"], [1, "ai-check"], ["class", "bi bi-clock-history", 4, "ngIf"], ["class", "bi bi-check-lg", 4, "ngIf"], ["class", "bi bi-x-circle", 4, "ngIf"], [1, "ai-body"], [1, "ai-title"], ["class", "status-badge", 3, "pending", "approved", "rejected", 4, "ngIf"], [1, "ai-meta"], [1, "bi", "bi-calendar3"], [1, "ai-units"], [1, "bi", "bi-clock-history"], [1, "bi", "bi-check-lg"], [1, "bi", "bi-x-circle"], [1, "status-badge"], [1, "bi", "bi-building"], [1, "bi", "bi-tag"], ["routerLink", "/member/cpd", 1, "view-all-link", 3, "queryParams"], [1, "bi", "bi-list-ul"]], template: function CpdTrackingComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div")(6, "h1", 5);
      \u0275\u0275text(7, "CPD Tracking");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p", 6);
      \u0275\u0275text(9, "PRC 3-year Continuing Professional Development \xB7 2024\u20132026");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275template(10, CpdTrackingComponent_div_10_Template, 17, 18, "div", 7)(11, CpdTrackingComponent_div_11_Template, 3, 0, "div", 8)(12, CpdTrackingComponent_ng_container_12_Template, 93, 42, "ng-container", 9);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(10);
      \u0275\u0275property("ngIf", !ctx.isLoading && !ctx.alertDismissed && ctx.alertLevel !== "on_track");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, SlicePipe, DecimalPipe, DatePipe, FormsModule, RouterModule, RouterLink], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.cpd-alert-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 14px 20px;\n  border-radius: var(--r-lg);\n  margin-bottom: 20px;\n  animation: _ngcontent-%COMP%_slideDown 0.3s ease;\n  flex-wrap: wrap;\n}\n.cpd-alert-banner.alert-caution[_ngcontent-%COMP%] {\n  background: #FFFBEB;\n  border: 1.5px solid #FDE68A;\n  color: #92400E;\n}\n.cpd-alert-banner.alert-warning[_ngcontent-%COMP%] {\n  background: #FFF7ED;\n  border: 1.5px solid #FDBA74;\n  color: #9A3412;\n}\n.cpd-alert-banner.alert-critical[_ngcontent-%COMP%] {\n  background: #FEF2F2;\n  border: 1.5px solid #FCA5A5;\n  color: #7F1D1D;\n}\n.cpd-alert-banner[_ngcontent-%COMP%]   .cab-icon[_ngcontent-%COMP%] {\n  font-size: 24px;\n  flex-shrink: 0;\n}\n.alert-caution[_ngcontent-%COMP%]   .cpd-alert-banner[_ngcontent-%COMP%]   .cab-icon[_ngcontent-%COMP%] {\n  color: var(--warning);\n}\n.alert-warning[_ngcontent-%COMP%]   .cpd-alert-banner[_ngcontent-%COMP%]   .cab-icon[_ngcontent-%COMP%] {\n  color: #EA580C;\n}\n.alert-critical[_ngcontent-%COMP%]   .cpd-alert-banner[_ngcontent-%COMP%]   .cab-icon[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.cpd-alert-banner[_ngcontent-%COMP%]   .cab-body[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.cpd-alert-banner[_ngcontent-%COMP%]   .cab-body[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.cpd-alert-banner[_ngcontent-%COMP%]   .cab-body[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  line-height: 1.4;\n  color: var(--text-medium);\n}\n.cpd-alert-banner[_ngcontent-%COMP%]   .cab-pace-bar[_ngcontent-%COMP%] {\n  margin-top: 8px;\n}\n.cpd-alert-banner[_ngcontent-%COMP%]   .cab-pace-bar[_ngcontent-%COMP%]   .cpb-label[_ngcontent-%COMP%], \n.cpd-alert-banner[_ngcontent-%COMP%]   .cab-pace-bar[_ngcontent-%COMP%]   .cpb-values[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  font-size: 11px;\n  font-weight: 700;\n  opacity: 0.8;\n  margin-bottom: 3px;\n}\n.cpd-alert-banner[_ngcontent-%COMP%]   .cab-pace-bar[_ngcontent-%COMP%]   .cpb-track[_ngcontent-%COMP%] {\n  height: 6px;\n  border-radius: 4px;\n  background: rgba(0, 0, 0, 0.15);\n  overflow: hidden;\n}\n.cpd-alert-banner[_ngcontent-%COMP%]   .cab-pace-bar[_ngcontent-%COMP%]   .cpb-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  border-radius: 4px;\n  background: rgba(255, 255, 255, 0.6);\n  transition: width 0.5s ease;\n}\n.cpd-alert-banner[_ngcontent-%COMP%]   .cab-pace-bar[_ngcontent-%COMP%]   .cpb-values[_ngcontent-%COMP%] {\n  margin-top: 3px;\n  margin-bottom: 0;\n  font-weight: 800;\n}\n.cpd-alert-banner[_ngcontent-%COMP%]   .cab-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-shrink: 0;\n}\n.cpd-alert-banner[_ngcontent-%COMP%]   .cab-btn[_ngcontent-%COMP%] {\n  padding: 7px 16px;\n  border-radius: 8px;\n  background: var(--primary);\n  color: white;\n  font-size: 13px;\n  font-weight: 800;\n  text-decoration: none;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n.cpd-alert-banner[_ngcontent-%COMP%]   .cab-btn[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n}\n.cpd-alert-banner[_ngcontent-%COMP%]   .cab-dismiss[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  cursor: pointer;\n  color: inherit;\n  opacity: 0.5;\n  font-size: 14px;\n  padding: 4px;\n  transition: var(--t);\n}\n.cpd-alert-banner[_ngcontent-%COMP%]   .cab-dismiss[_ngcontent-%COMP%]:hover {\n  opacity: 1;\n}\n@keyframes _ngcontent-%COMP%_slideDown {\n  from {\n    transform: translateY(-10px);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n.cpd-hub-nav[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 12px;\n  margin-bottom: 24px;\n}\n@media (max-width: 1024px) {\n  .cpd-hub-nav[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 640px) {\n  .cpd-hub-nav[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.hub-nav-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 16px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  text-decoration: none;\n  transition: var(--t);\n  cursor: pointer;\n  box-shadow: var(--shadow-sm);\n  position: relative;\n  overflow: hidden;\n}\n.hub-nav-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n  text-decoration: none;\n}\n.hub-nav-card.active-card[_ngcontent-%COMP%] {\n  border-color: var(--primary);\n  background: var(--accent-light);\n}\n.hub-nav-card.active-card[_ngcontent-%COMP%]   .hnc-icon[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n}\n.hub-nav-card.active-card[_ngcontent-%COMP%]   .hnc-body[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--primary);\n}\n.hub-nav-card[_ngcontent-%COMP%]   .hnc-icon[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 20px;\n  background: var(--accent-light);\n  color: var(--primary);\n  flex-shrink: 0;\n  transition: var(--t);\n}\n.hub-nav-card[_ngcontent-%COMP%]   .hnc-icon.events-icon[_ngcontent-%COMP%] {\n  background: #F0FDF4;\n  color: #15803D;\n}\n.hub-nav-card[_ngcontent-%COMP%]   .hnc-icon.certs-icon[_ngcontent-%COMP%] {\n  background: #FEF9C3;\n  color: #92400E;\n}\n.hub-nav-card[_ngcontent-%COMP%]   .hnc-icon.subs-icon[_ngcontent-%COMP%] {\n  background: #FDF4FF;\n  color: #7C3AED;\n}\n.hub-nav-card[_ngcontent-%COMP%]   .hnc-icon.guide-icon[_ngcontent-%COMP%] {\n  background: #EFF6FF;\n  color: #2563EB;\n}\n.hub-nav-card[_ngcontent-%COMP%]   .hnc-body[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.hub-nav-card[_ngcontent-%COMP%]   .hnc-body[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 2px;\n}\n.hub-nav-card[_ngcontent-%COMP%]   .hnc-body[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--text-muted);\n  display: block;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.hub-nav-card[_ngcontent-%COMP%]   .hnc-arrow[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-muted);\n  flex-shrink: 0;\n  transition: var(--t);\n}\n.hub-nav-card[_ngcontent-%COMP%]:hover   .hnc-arrow[_ngcontent-%COMP%] {\n  color: var(--accent);\n  transform: translateX(2px);\n}\n.cpd-container[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (min-width: 1600px) {\n  .cpd-container[_ngcontent-%COMP%] {\n    padding: 32px 48px;\n  }\n}\n@media (max-width: 768px) {\n  .cpd-container[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 28px;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n.page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .page-icon-wrap[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: var(--shadow-sm);\n}\n.page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .page-icon-wrap[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 24px;\n}\n.page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .page-title[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 800;\n  margin: 0 0 2px;\n  color: var(--text-dark);\n}\n.page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .page-subtitle[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n}\n.stats-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 20px;\n  margin-bottom: 28px;\n}\n@media (max-width: 1024px) {\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 640px) {\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 18px 20px;\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .sc-icon[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  flex-shrink: 0;\n  border-radius: 12px;\n  background: var(--accent-light);\n  color: var(--accent);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .sc-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 24px;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .sc-body[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .sc-body[_ngcontent-%COMP%]   .sc-value[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 800;\n  color: var(--text-dark);\n  line-height: 1.2;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .sc-body[_ngcontent-%COMP%]   .sc-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--text-medium);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  margin-top: 4px;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .sc-body[_ngcontent-%COMP%]   .sc-sub[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--text-muted);\n  margin-top: 2px;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card.success[_ngcontent-%COMP%]   .sc-icon[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card.warn[_ngcontent-%COMP%]   .sc-icon[_ngcontent-%COMP%] {\n  background: #FFFBEB;\n  color: var(--warning);\n}\n.progress-hero[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-xl);\n  padding: 24px;\n  display: flex;\n  gap: 28px;\n  margin-bottom: 28px;\n  box-shadow: var(--shadow-sm);\n  align-items: center;\n}\n@media (max-width: 640px) {\n  .progress-hero[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n}\n.progress-hero[_ngcontent-%COMP%]   .ph-ring-wrap[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n.progress-hero[_ngcontent-%COMP%]   .ph-ring-wrap[_ngcontent-%COMP%]   .ph-ring[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100px;\n  height: 100px;\n}\n.progress-hero[_ngcontent-%COMP%]   .ph-ring-wrap[_ngcontent-%COMP%]   .ph-ring[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  transform: rotate(-90deg);\n}\n.progress-hero[_ngcontent-%COMP%]   .ph-ring-wrap[_ngcontent-%COMP%]   .ph-ring[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]   .track[_ngcontent-%COMP%] {\n  fill: none;\n  stroke: var(--border);\n  stroke-width: 8;\n}\n.progress-hero[_ngcontent-%COMP%]   .ph-ring-wrap[_ngcontent-%COMP%]   .ph-ring[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]   .fill[_ngcontent-%COMP%] {\n  fill: none;\n  stroke: var(--accent);\n  stroke-width: 8;\n  stroke-linecap: round;\n  stroke-dasharray: 326.7;\n  transition: stroke-dashoffset 0.8s ease;\n}\n.progress-hero[_ngcontent-%COMP%]   .ph-ring-wrap[_ngcontent-%COMP%]   .ph-ring[_ngcontent-%COMP%]   .ring-inner[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n}\n.progress-hero[_ngcontent-%COMP%]   .ph-ring-wrap[_ngcontent-%COMP%]   .ph-ring[_ngcontent-%COMP%]   .ring-inner[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.progress-hero[_ngcontent-%COMP%]   .ph-ring-wrap[_ngcontent-%COMP%]   .ph-ring[_ngcontent-%COMP%]   .ring-inner[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  color: var(--text-muted);\n}\n.progress-hero[_ngcontent-%COMP%]   .ph-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.progress-hero[_ngcontent-%COMP%]   .ph-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 4px;\n}\n.progress-hero[_ngcontent-%COMP%]   .ph-info[_ngcontent-%COMP%]   .ph-period[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0 0 16px;\n}\n.progress-hero[_ngcontent-%COMP%]   .ph-info[_ngcontent-%COMP%]   .ph-bar-outer[_ngcontent-%COMP%] {\n  height: 8px;\n  background: var(--border);\n  border-radius: 30px;\n  overflow: hidden;\n  margin-bottom: 8px;\n}\n.progress-hero[_ngcontent-%COMP%]   .ph-info[_ngcontent-%COMP%]   .ph-bar-outer[_ngcontent-%COMP%]   .ph-bar-inner[_ngcontent-%COMP%] {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      var(--accent),\n      var(--primary));\n  border-radius: 30px;\n  transition: width 0.6s ease;\n  position: relative;\n}\n.progress-hero[_ngcontent-%COMP%]   .ph-info[_ngcontent-%COMP%]   .ph-bar-outer[_ngcontent-%COMP%]   .ph-bar-inner[_ngcontent-%COMP%]   .ph-bar-label[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 0;\n  top: -20px;\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--accent);\n  background: var(--accent-light);\n  padding: 2px 8px;\n  border-radius: 20px;\n  white-space: nowrap;\n}\n.progress-hero[_ngcontent-%COMP%]   .ph-info[_ngcontent-%COMP%]   .ph-bar-markers[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  font-size: 10px;\n  font-weight: 600;\n  color: var(--text-muted);\n  margin-bottom: 16px;\n}\n.progress-hero[_ngcontent-%COMP%]   .ph-info[_ngcontent-%COMP%]   .ph-status-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 5px 12px;\n  border-radius: 20px;\n  font-size: 13px;\n  font-weight: 800;\n}\n.progress-hero[_ngcontent-%COMP%]   .ph-info[_ngcontent-%COMP%]   .ph-status-chip[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n.progress-hero[_ngcontent-%COMP%]   .ph-info[_ngcontent-%COMP%]   .ph-status-chip.met[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #166534;\n}\n.progress-hero[_ngcontent-%COMP%]   .ph-info[_ngcontent-%COMP%]   .ph-status-chip.short[_ngcontent-%COMP%] {\n  background: #FFFBEB;\n  color: #92400E;\n}\n.two-col[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 24px;\n}\n@media (max-width: 768px) {\n  .two-col[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.panel[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.panel[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.panel[_ngcontent-%COMP%]   .panel-head[_ngcontent-%COMP%] {\n  padding: 14px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 12px;\n  font-weight: 800;\n  font-size: 14px;\n}\n.panel[_ngcontent-%COMP%]   .panel-head[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 16px;\n  margin-right: 6px;\n}\n.panel[_ngcontent-%COMP%]   .panel-head[_ngcontent-%COMP%]   .panel-view-all[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.85);\n  font-size: 12px;\n  font-weight: 700;\n  text-decoration: none;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  padding: 4px 10px;\n  border-radius: 20px;\n  background: rgba(255, 255, 255, 0.15);\n  transition: var(--t);\n}\n.panel[_ngcontent-%COMP%]   .panel-head[_ngcontent-%COMP%]   .panel-view-all[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.25);\n  color: white;\n}\n.panel[_ngcontent-%COMP%]   .panel-head[_ngcontent-%COMP%]   .filter-controls[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n}\n.panel[_ngcontent-%COMP%]   .panel-head[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  background: rgba(255, 255, 255, 0.2);\n  padding: 5px 12px;\n  border-radius: 30px;\n}\n.panel[_ngcontent-%COMP%]   .panel-head[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 12px;\n  margin: 0;\n}\n.panel[_ngcontent-%COMP%]   .panel-head[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  outline: none;\n  color: white;\n  font-size: 12px;\n  font-weight: 500;\n  width: 140px;\n}\n.panel[_ngcontent-%COMP%]   .panel-head[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  color: rgba(255, 255, 255, 0.7);\n}\n.panel[_ngcontent-%COMP%]   .panel-head[_ngcontent-%COMP%]   .status-filter[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.2);\n  border: none;\n  border-radius: 30px;\n  padding: 5px 12px;\n  color: white;\n  font-size: 12px;\n  font-weight: 700;\n  cursor: pointer;\n  outline: none;\n}\n.panel[_ngcontent-%COMP%]   .panel-head[_ngcontent-%COMP%]   .status-filter[_ngcontent-%COMP%]   option[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n}\n.panel[_ngcontent-%COMP%]   .panel-body[_ngcontent-%COMP%] {\n  padding: 20px;\n}\n.cat-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n}\n.cat-list[_ngcontent-%COMP%]   .cat-item[_ngcontent-%COMP%]   .cat-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 6px;\n  font-size: 13px;\n}\n.cat-list[_ngcontent-%COMP%]   .cat-item[_ngcontent-%COMP%]   .cat-row[_ngcontent-%COMP%]   .cat-dot[_ngcontent-%COMP%] {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  display: inline-block;\n  margin-right: 8px;\n}\n.cat-list[_ngcontent-%COMP%]   .cat-item[_ngcontent-%COMP%]   .cat-row[_ngcontent-%COMP%]   .cat-name[_ngcontent-%COMP%] {\n  flex: 1;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.cat-list[_ngcontent-%COMP%]   .cat-item[_ngcontent-%COMP%]   .cat-row[_ngcontent-%COMP%]   .cat-units[_ngcontent-%COMP%] {\n  font-weight: 800;\n  color: var(--primary);\n}\n.cat-list[_ngcontent-%COMP%]   .cat-item[_ngcontent-%COMP%]   .cat-bar-outer[_ngcontent-%COMP%] {\n  background: var(--border);\n  border-radius: 30px;\n  height: 6px;\n  overflow: hidden;\n  margin-bottom: 4px;\n}\n.cat-list[_ngcontent-%COMP%]   .cat-item[_ngcontent-%COMP%]   .cat-bar-outer[_ngcontent-%COMP%]   .cat-bar-inner[_ngcontent-%COMP%] {\n  height: 100%;\n  border-radius: 30px;\n  transition: width 0.5s ease;\n}\n.cat-list[_ngcontent-%COMP%]   .cat-item[_ngcontent-%COMP%]   .cat-pct[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 600;\n  color: var(--text-muted);\n  display: block;\n  text-align: right;\n}\n.activity-scroll[_ngcontent-%COMP%] {\n  max-height: 480px;\n  overflow-y: auto;\n}\n.activity-scroll[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 4px;\n}\n.activity-scroll[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: var(--bg);\n}\n.activity-scroll[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: var(--border);\n  border-radius: 4px;\n}\n.activity-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 14px;\n  padding: 14px 18px;\n  border-bottom: 1px solid var(--border);\n  transition: var(--t);\n}\n.activity-item[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  transform: translateX(2px);\n}\n.activity-item[_ngcontent-%COMP%]   .ai-check[_ngcontent-%COMP%] {\n  color: var(--success);\n  font-size: 16px;\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.activity-item[_ngcontent-%COMP%]   .ai-body[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.activity-item[_ngcontent-%COMP%]   .ai-body[_ngcontent-%COMP%]   .ai-title[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 4px;\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.activity-item[_ngcontent-%COMP%]   .ai-body[_ngcontent-%COMP%]   .ai-meta[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-muted);\n  margin-bottom: 6px;\n}\n.activity-item[_ngcontent-%COMP%]   .ai-body[_ngcontent-%COMP%]   .ai-meta[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 10px;\n  margin-right: 2px;\n  color: var(--accent);\n}\n.activity-item[_ngcontent-%COMP%]   .ai-body[_ngcontent-%COMP%]   .ai-badges[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.activity-item[_ngcontent-%COMP%]   .ai-body[_ngcontent-%COMP%]   .ai-badges[_ngcontent-%COMP%]   .badge-type[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 800;\n  padding: 2px 10px;\n  border-radius: 20px;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.activity-item[_ngcontent-%COMP%]   .ai-body[_ngcontent-%COMP%]   .ai-badges[_ngcontent-%COMP%]   .badge-type.live[_ngcontent-%COMP%] {\n  background: #FCE7F3;\n  color: #9D174D;\n}\n.activity-item[_ngcontent-%COMP%]   .ai-body[_ngcontent-%COMP%]   .ai-badges[_ngcontent-%COMP%]   .badge-type.webinar[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #166534;\n}\n.activity-item[_ngcontent-%COMP%]   .ai-body[_ngcontent-%COMP%]   .ai-badges[_ngcontent-%COMP%]   .badge-type.convention[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.activity-item[_ngcontent-%COMP%]   .ai-body[_ngcontent-%COMP%]   .ai-badges[_ngcontent-%COMP%]   .badge-type.seminar[_ngcontent-%COMP%] {\n  background: #EDE9FE;\n  color: #5B21B6;\n}\n.activity-item[_ngcontent-%COMP%]   .ai-body[_ngcontent-%COMP%]   .ai-badges[_ngcontent-%COMP%]   .badge-type.service[_ngcontent-%COMP%] {\n  background: #CCFBF1;\n  color: #115E59;\n}\n.activity-item[_ngcontent-%COMP%]   .ai-body[_ngcontent-%COMP%]   .ai-badges[_ngcontent-%COMP%]   .badge-cert[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-family: monospace;\n  color: var(--text-muted);\n  background: var(--bg);\n  padding: 2px 8px;\n  border-radius: 20px;\n}\n.activity-item[_ngcontent-%COMP%]   .ai-units[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--accent);\n  background: var(--accent-light);\n  padding: 4px 12px;\n  border-radius: 30px;\n  white-space: nowrap;\n  align-self: center;\n}\n.status-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  font-size: 10px;\n  font-weight: 800;\n  padding: 2px 8px;\n  border-radius: 20px;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.status-badge.pending[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: #B45309;\n}\n.status-badge.approved[_ngcontent-%COMP%] {\n  background: #D1FAE5;\n  color: #065F46;\n}\n.status-badge.rejected[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: #991B1B;\n}\n.view-all-link[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 12px;\n  color: var(--accent);\n  font-size: 13px;\n  font-weight: 800;\n  text-decoration: none;\n  border-top: 1px solid var(--border);\n  transition: var(--t);\n}\n.view-all-link[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  color: var(--primary);\n}\n.empty-hint[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 48px 20px;\n  color: var(--text-muted);\n}\n.empty-hint[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 36px;\n  margin-bottom: 12px;\n  display: block;\n  color: var(--border);\n}\n.empty-hint[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  margin: 0;\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.65);\n  backdrop-filter: blur(4px);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 20px;\n}\n.modal-sheet[_ngcontent-%COMP%], \n.wizard-sheet[_ngcontent-%COMP%] {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  max-width: 560px;\n  width: 100%;\n  max-height: 88vh;\n  overflow-y: auto;\n  box-shadow: var(--shadow-lg);\n}\n.modal-sheet[_ngcontent-%COMP%]   .ms-head[_ngcontent-%COMP%], \n.modal-sheet[_ngcontent-%COMP%]   .wizard-head[_ngcontent-%COMP%], \n.wizard-sheet[_ngcontent-%COMP%]   .ms-head[_ngcontent-%COMP%], \n.wizard-sheet[_ngcontent-%COMP%]   .wizard-head[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 20px 24px;\n  border-bottom: 1px solid var(--border);\n}\n.modal-sheet[_ngcontent-%COMP%]   .ms-head[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], \n.modal-sheet[_ngcontent-%COMP%]   .wizard-head[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], \n.wizard-sheet[_ngcontent-%COMP%]   .ms-head[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], \n.wizard-sheet[_ngcontent-%COMP%]   .wizard-head[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.modal-sheet[_ngcontent-%COMP%]   .ms-head[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], \n.modal-sheet[_ngcontent-%COMP%]   .wizard-head[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], \n.wizard-sheet[_ngcontent-%COMP%]   .ms-head[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], \n.wizard-sheet[_ngcontent-%COMP%]   .wizard-head[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  margin-right: 8px;\n}\n.modal-sheet[_ngcontent-%COMP%]   .ms-head[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%], \n.modal-sheet[_ngcontent-%COMP%]   .wizard-head[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%], \n.wizard-sheet[_ngcontent-%COMP%]   .ms-head[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%], \n.wizard-sheet[_ngcontent-%COMP%]   .wizard-head[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  cursor: pointer;\n  font-size: 18px;\n  color: var(--text-muted);\n  transition: var(--t);\n}\n.modal-sheet[_ngcontent-%COMP%]   .ms-head[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]:hover, \n.modal-sheet[_ngcontent-%COMP%]   .wizard-head[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]:hover, \n.wizard-sheet[_ngcontent-%COMP%]   .ms-head[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]:hover, \n.wizard-sheet[_ngcontent-%COMP%]   .wizard-head[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]:hover {\n  color: var(--text-dark);\n}\n.modal-sheet[_ngcontent-%COMP%]   .ms-body[_ngcontent-%COMP%], \n.modal-sheet[_ngcontent-%COMP%]   .wizard-body[_ngcontent-%COMP%], \n.wizard-sheet[_ngcontent-%COMP%]   .ms-body[_ngcontent-%COMP%], \n.wizard-sheet[_ngcontent-%COMP%]   .wizard-body[_ngcontent-%COMP%] {\n  padding: 24px;\n}\n.modal-sheet[_ngcontent-%COMP%]   .ms-foot[_ngcontent-%COMP%], \n.modal-sheet[_ngcontent-%COMP%]   .wizard-foot[_ngcontent-%COMP%], \n.wizard-sheet[_ngcontent-%COMP%]   .ms-foot[_ngcontent-%COMP%], \n.wizard-sheet[_ngcontent-%COMP%]   .wizard-foot[_ngcontent-%COMP%] {\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  background: var(--bg);\n}\n.wizard-subtitle[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-muted);\n  margin: 2px 0 0;\n}\n.wizard-progress[_ngcontent-%COMP%] {\n  padding: 16px 24px 12px;\n  border-bottom: 1px solid var(--border);\n}\n.wizard-progress[_ngcontent-%COMP%]   .wp-track[_ngcontent-%COMP%] {\n  height: 4px;\n  background: var(--border);\n  border-radius: 30px;\n  overflow: hidden;\n  margin-bottom: 16px;\n}\n.wizard-progress[_ngcontent-%COMP%]   .wp-track[_ngcontent-%COMP%]   .wp-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 30px;\n  transition: width 0.35s ease;\n}\n.wizard-progress[_ngcontent-%COMP%]   .wp-steps[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  gap: 8px;\n}\n.wizard-progress[_ngcontent-%COMP%]   .wp-step[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  flex: 1;\n}\n.wizard-progress[_ngcontent-%COMP%]   .wp-step.wp-hidden[_ngcontent-%COMP%] {\n  display: none;\n}\n.wizard-progress[_ngcontent-%COMP%]   .wp-step[_ngcontent-%COMP%]   .wp-dot[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  border: 2px solid var(--border);\n  background: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--text-muted);\n  transition: var(--t);\n}\n.wizard-progress[_ngcontent-%COMP%]   .wp-step[_ngcontent-%COMP%]   .wp-label[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  color: var(--text-muted);\n  white-space: nowrap;\n}\n.wizard-progress[_ngcontent-%COMP%]   .wp-step.wp-active[_ngcontent-%COMP%]   .wp-dot[_ngcontent-%COMP%] {\n  background: var(--primary);\n  border-color: var(--primary);\n  color: white;\n  box-shadow: 0 0 0 3px rgba(20, 54, 45, 0.15);\n}\n.wizard-progress[_ngcontent-%COMP%]   .wp-step.wp-active[_ngcontent-%COMP%]   .wp-label[_ngcontent-%COMP%] {\n  color: var(--primary);\n}\n.wizard-progress[_ngcontent-%COMP%]   .wp-step.wp-done[_ngcontent-%COMP%]   .wp-dot[_ngcontent-%COMP%] {\n  background: var(--success);\n  border-color: var(--success);\n  color: white;\n}\n.wizard-progress[_ngcontent-%COMP%]   .wp-step.wp-done[_ngcontent-%COMP%]   .wp-label[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.step-intro[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 14px;\n  margin-bottom: 20px;\n  padding: 14px;\n  background: var(--accent-light);\n  border-radius: var(--r);\n}\n.step-intro[_ngcontent-%COMP%]   .step-icon[_ngcontent-%COMP%] {\n  font-size: 24px;\n  color: var(--primary);\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.step-intro[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 4px;\n}\n.step-intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n  line-height: 1.5;\n}\n.evidence-note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  background: #FFF7ED;\n  border: 1px solid #FED7AA;\n  border-radius: var(--r);\n  padding: 12px 14px;\n  font-size: 12px;\n  font-weight: 500;\n  color: #92400E;\n  line-height: 1.5;\n  margin-top: 16px;\n}\n.evidence-note[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 14px;\n  margin-top: 1px;\n  flex-shrink: 0;\n}\n.review-card[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  overflow: hidden;\n  margin-bottom: 16px;\n}\n.review-card[_ngcontent-%COMP%]   .review-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 10px 16px;\n  border-bottom: 1px solid var(--border);\n}\n.review-card[_ngcontent-%COMP%]   .review-row[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.review-card[_ngcontent-%COMP%]   .rv-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--text-muted);\n}\n.review-card[_ngcontent-%COMP%]   .rv-value[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.review-card[_ngcontent-%COMP%]   .rv-value.rv-units[_ngcontent-%COMP%] {\n  color: var(--primary);\n  background: var(--accent-light);\n  padding: 2px 10px;\n  border-radius: 30px;\n}\n.review-card[_ngcontent-%COMP%]   .rv-value.rv-link[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.review-disclaimer[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-muted);\n  line-height: 1.6;\n  margin: 0;\n}\n.wizard-done[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 36px 24px;\n}\n.wizard-done[_ngcontent-%COMP%]   .done-icon[_ngcontent-%COMP%] {\n  font-size: 56px;\n  color: var(--success);\n  margin-bottom: 16px;\n}\n.wizard-done[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 10px;\n}\n.wizard-done[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  line-height: 1.6;\n  max-width: 380px;\n  margin: 0 auto 20px;\n}\n.wizard-done[_ngcontent-%COMP%]   .done-summary[_ngcontent-%COMP%] {\n  display: inline-flex;\n  flex-direction: column;\n  align-items: center;\n  background: var(--accent-light);\n  border: 2px solid rgba(46, 125, 107, 0.2);\n  border-radius: var(--r-lg);\n  padding: 16px 32px;\n}\n.wizard-done[_ngcontent-%COMP%]   .done-summary[_ngcontent-%COMP%]   .ds-units[_ngcontent-%COMP%] {\n  font-size: 36px;\n  font-weight: 900;\n  color: var(--primary);\n  line-height: 1;\n}\n.wizard-done[_ngcontent-%COMP%]   .done-summary[_ngcontent-%COMP%]   .ds-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--text-medium);\n  margin-top: 4px;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  border: none;\n  padding: 10px 20px;\n  border-radius: 10px;\n  font-weight: 800;\n  font-size: 13px;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.btn-primary[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.btn-primary[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}\n.btn-primary[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n  transform: none;\n}\n.btn-secondary[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  color: var(--text-medium);\n  padding: 9px 19px;\n  border-radius: 10px;\n  font-weight: 700;\n  font-size: 13px;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-secondary[_ngcontent-%COMP%]:hover {\n  background: var(--bg);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.btn-success[_ngcontent-%COMP%] {\n  background: var(--success);\n  color: white;\n  border: none;\n  padding: 9px 16px;\n  border-radius: 10px;\n  font-weight: 800;\n  font-size: 13px;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-success[_ngcontent-%COMP%]:hover {\n  background: #138c3c;\n  transform: translateY(-1px);\n}\n.btn-danger[_ngcontent-%COMP%] {\n  background: var(--danger);\n  color: white;\n  border: none;\n  padding: 9px 16px;\n  border-radius: 10px;\n  font-weight: 800;\n  font-size: 13px;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-danger[_ngcontent-%COMP%]:hover {\n  background: #b91c1c;\n  transform: translateY(-1px);\n}\n.form-group[_ngcontent-%COMP%] {\n  margin-bottom: 18px;\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 6px;\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   .req[_ngcontent-%COMP%] {\n  color: var(--danger);\n  margin-left: 2px;\n}\n.form-group[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 10px 12px;\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  font-size: 14px;\n  font-weight: 500;\n  transition: var(--t);\n  background: var(--card);\n  color: var(--text-dark);\n}\n.form-group[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--accent);\n  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.1);\n}\n.form-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n}\n.alert-error[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: #991B1B;\n  padding: 12px;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 600;\n  margin-top: 16px;\n}\n.alert-success[_ngcontent-%COMP%] {\n  background: #D1FAE5;\n  color: #065F46;\n  padding: 12px;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 600;\n  margin-top: 16px;\n}\n.loading-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 60px 20px;\n  color: var(--text-muted);\n  font-size: 14px;\n  font-weight: 500;\n}\n.loading-state[_ngcontent-%COMP%]   .spin[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_spin 1s linear infinite;\n  display: inline-block;\n  margin-right: 8px;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n.info-banner[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  padding: 12px 16px;\n  border-radius: var(--r);\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--accent);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-top: 16px;\n}\n.info-banner[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(4px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.tab-panel[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_fadeIn 0.2s ease;\n}\n@media (max-width: 768px) {\n  .cpd-container[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n  .page-header[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n  .progress-hero[_ngcontent-%COMP%]   .ph-info[_ngcontent-%COMP%]   .ph-bar-outer[_ngcontent-%COMP%]   .ph-bar-inner[_ngcontent-%COMP%]   .ph-bar-label[_ngcontent-%COMP%] {\n    position: static;\n    margin-top: 6px;\n    display: inline-block;\n  }\n  .filter-controls[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=cpd-tracking.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CpdTrackingComponent, [{
    type: Component,
    args: [{ selector: "app-cpd-tracking", standalone: true, imports: [CommonModule, FormsModule, RouterModule], template: `<div class="cpd-container">

  <!-- Header -->
  <div class="page-header">
    <div class="header-left">
      <div class="page-icon-wrap"><i class="bi bi-graph-up-arrow"></i></div>
      <div>
        <h1 class="page-title">CPD Tracking</h1>
        <p class="page-subtitle">PRC 3-year Continuing Professional Development \xB7 2024\u20132026</p>
      </div>
    </div>
    <!-- CPD credits are managed by the admin only -->
  </div>

  <!-- \u2500\u2500 Innovation 4: CPD Compliance Alert Banner (Predictive) \u2500\u2500 -->
  <div class="cpd-alert-banner"
       *ngIf="!isLoading && !alertDismissed && alertLevel !== 'on_track'"
       [class.alert-caution]="alertLevel === 'caution'"
       [class.alert-warning]="alertLevel === 'warning'"
       [class.alert-critical]="alertLevel === 'critical'">
    <div class="cab-icon">
      <i class="bi" [ngClass]="{
        'bi-exclamation-circle-fill': alertLevel === 'caution',
        'bi-exclamation-triangle-fill': alertLevel === 'warning',
        'bi-fire': alertLevel === 'critical'
      }"></i>
    </div>
    <div class="cab-body">
      <strong *ngIf="alertLevel === 'caution'">CPD Progress Reminder</strong>
      <strong *ngIf="alertLevel === 'warning'">CPD Units Running Low</strong>
      <strong *ngIf="alertLevel === 'critical'">Critical: CPD Deadline Risk!</strong>
      <span>
        <ng-container *ngIf="alertLevel === 'caution'">
          At your current pace (<strong>{{ currentMonthlyPace | number:'1.1-1' }} units/month</strong>),
          you are projected to earn <strong>{{ projectedTotal | number:'1.1-1' }}</strong> of 45 units by Dec 2026.
        </ng-container>
        <ng-container *ngIf="alertLevel === 'warning'">
          At your current pace, you will be short by <strong>{{ projectedDeficiency | number:'1.1-1' }} units</strong>
          by the deadline. You need <strong>{{ requiredMonthlyPace | number:'1.1-1' }} units/month</strong>
          over {{ monthsLeft }} months to comply.
        </ng-container>
        <ng-container *ngIf="alertLevel === 'critical'">
          \u26A0 Projected deficiency: <strong>{{ projectedDeficiency | number:'1.1-1' }} units short</strong> with
          only {{ alertDaysLeft }} days left. Earn <strong>{{ requiredMonthlyPace | number:'1.1-1' }} units/month</strong>
          immediately or your PRC renewal is at risk!
        </ng-container>
      </span>
      <!-- Pace indicator mini-bar -->
      <div class="cab-pace-bar" *ngIf="requiredMonthlyPace > 0">
        <div class="cpb-label">
          <span>Your pace</span>
          <span>Required pace</span>
        </div>
        <div class="cpb-track">
          <div class="cpb-fill current"
               [style.width.%]="pacePct"></div>
        </div>
        <div class="cpb-values">
          <span>{{ currentMonthlyPace | number:'1.1-1' }}/mo earned</span>
          <span>{{ requiredMonthlyPace | number:'1.1-1' }}/mo needed</span>
        </div>
      </div>
    </div>
    <div class="cab-actions">
      <a routerLink="/member/events" class="cab-btn">Find Events</a>
      <button class="cab-dismiss" (click)="dismissAlert()" title="Dismiss">
        <i class="bi bi-x-lg"></i>
      </button>
    </div>
  </div>

  <!-- Loading State -->
  <div *ngIf="isLoading" class="loading-state">
    <i class="bi bi-arrow-repeat spin"></i> Loading your CPD data\u2026
  </div>

  <ng-container *ngIf="!isLoading">

    <!-- Stat Cards -->
    <div class="stats-grid">
      <div class="stat-card accent">
        <div class="sc-icon"><i class="bi bi-award-fill"></i></div>
        <div class="sc-body">
          <div class="sc-value">{{ totalEarned }}</div>
          <div class="sc-label">Units Earned</div>
          <div class="sc-sub">of {{ required }} required</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="sc-icon"><i class="bi bi-bullseye"></i></div>
        <div class="sc-body">
          <div class="sc-value">{{ required }}</div>
          <div class="sc-label">Units Required</div>
          <div class="sc-sub">3-year PRC cycle</div>
        </div>
      </div>
      <div class="stat-card" [class.warn]="remaining > 0" [class.success]="remaining === 0">
        <div class="sc-icon">
          <i class="bi bi-hourglass-split" *ngIf="remaining > 0"></i>
          <i class="bi bi-patch-check-fill" *ngIf="remaining === 0"></i>
        </div>
        <div class="sc-body">
          <div class="sc-value">{{ remaining }}</div>
          <div class="sc-label">Units Remaining</div>
          <div class="sc-sub">{{ remaining > 0 ? 'Still needed' : 'Requirement met!' }}</div>
        </div>
      </div>
      <div class="stat-card" [class.success]="compliance >= 100" [class.warn]="compliance < 100">
        <div class="sc-icon"><i class="bi bi-percent"></i></div>
        <div class="sc-body">
          <div class="sc-value">{{ compliance }}%</div>
          <div class="sc-label">Compliance</div>
          <div class="sc-sub">{{ historyItems.length }} total entries</div>
        </div>
      </div>
    </div>

    <!-- Progress Hero -->
    <div class="progress-hero">
      <div class="ph-ring-wrap">
        <div class="ph-ring">
          <svg viewBox="0 0 120 120">
            <circle class="track" cx="60" cy="60" r="52"/>
            <circle class="fill" cx="60" cy="60" r="52"
                    [style.strokeDashoffset]="326.7 - (326.7 * percentComplete / 100)"/>
          </svg>
          <div class="ring-inner">
            <strong>{{ compliance }}%</strong>
            <span>Complete</span>
          </div>
        </div>
      </div>
      <div class="ph-info">
        <h3>CPD Compliance Progress</h3>
        <p class="ph-period">PRC 3-year requirement \xB7 January 2024 \u2013 December 2026</p>
        <div class="ph-bar-outer">
          <div class="ph-bar-inner" [style.width.%]="percentComplete">
            <span class="ph-bar-label">{{ totalEarned }} units</span>
          </div>
        </div>
        <div class="ph-bar-markers"><span>0</span><span>{{ required }}</span></div>
        <div class="ph-status-chip" [class.met]="remaining === 0" [class.short]="remaining > 0">
          <i class="bi bi-check-circle-fill" *ngIf="remaining === 0"></i>
          <i class="bi bi-exclamation-circle-fill" *ngIf="remaining > 0"></i>
          {{ remaining > 0 ? remaining + ' more units needed for renewal' : 'You meet the PRC renewal requirement!' }}
        </div>
      </div>
    </div>

    <!-- Two Column Layout -->
    <div class="two-col">

      <!-- Category Breakdown Panel -->
      <div class="panel">
        <div class="panel-head"><i class="bi bi-pie-chart-fill"></i> CPD by Category</div>
        <div class="panel-body">
          <div *ngIf="totalEarned === 0" class="empty-hint">
            <i class="bi bi-journal-x"></i>
            <p>No CPD units recorded yet.<br>Start by attending PMS events or requesting credit.</p>
          </div>
          <div class="cat-list" *ngIf="totalEarned > 0">
            <div class="cat-item" *ngFor="let cat of categories">
              <div class="cat-row">
                <div class="cat-dot" [style.background]="cat.colorCode"></div>
                <span class="cat-name">{{ cat.name }}</span>
                <span class="cat-units">{{ cat.units }} units</span>
              </div>
              <div class="cat-bar-outer">
                <div class="cat-bar-inner"
                     [style.width.%]="(cat.units / totalEarned) * 100"
                     [style.background]="cat.colorCode">
                </div>
              </div>
              <span class="cat-pct">{{ ((cat.units / totalEarned) * 100).toFixed(0) }}%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Activity History Panel (combined participations + submissions) -->
      <div class="panel">
        <div class="panel-head">
          <span><i class="bi bi-list-check"></i> Activity History</span>
          <a class="panel-view-all" routerLink="/member/cpd" [queryParams]="{tab:'history'}">
            View All <i class="bi bi-arrow-right"></i>
          </a>
        </div>
        <div class="activity-scroll">
          <div class="activity-item" *ngFor="let item of historyItems | slice:0:5">
            <div class="ai-check">
              <i class="bi bi-check-circle-fill" *ngIf="item.source === 'participation'"></i>
              <i class="bi bi-clock-history" *ngIf="item.source === 'submission' && item.request_status === 'pending'"></i>
              <i class="bi bi-check-lg" *ngIf="item.source === 'submission' && item.request_status === 'approved'"></i>
              <i class="bi bi-x-circle" *ngIf="item.source === 'submission' && item.request_status === 'rejected'"></i>
            </div>
            <div class="ai-body">
              <div class="ai-title">
                {{ item.title }}
                <span class="status-badge" *ngIf="item.source === 'submission'"
                      [class.pending]="item.request_status === 'pending'"
                      [class.approved]="item.request_status === 'approved'"
                      [class.rejected]="item.request_status === 'rejected'">
                  {{ item.request_status }}
                </span>
              </div>
              <div class="ai-meta">
                <span *ngIf="item.provider"><i class="bi bi-building"></i> {{ item.provider }}</span>
                <span *ngIf="item.category && item.source === 'submission'"><i class="bi bi-tag"></i> {{ item.category }}</span>
                <span><i class="bi bi-calendar3"></i> {{ item.activity_date | date:'mediumDate' }}</span>
              </div>
            </div>
            <span class="ai-units">+{{ item.units }}</span>
          </div>

          <div class="empty-hint" *ngIf="historyItems.length === 0">
            <i class="bi bi-journal-x"></i>
            <p>No CPD activities recorded yet. Attend an event to earn units.</p>
          </div>

          <!-- Show More -->
          <a *ngIf="historyItems.length > 5" class="view-all-link" routerLink="/member/cpd" [queryParams]="{tab:'history'}">
            <i class="bi bi-list-ul"></i>
            View all {{ historyItems.length }} activities
            <i class="bi bi-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>
  </ng-container>
</div>

`, styles: ['/* src/app/pages/cpd-tracking/cpd-tracking.component.scss */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.cpd-alert-banner {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 14px 20px;\n  border-radius: var(--r-lg);\n  margin-bottom: 20px;\n  animation: slideDown 0.3s ease;\n  flex-wrap: wrap;\n}\n.cpd-alert-banner.alert-caution {\n  background: #FFFBEB;\n  border: 1.5px solid #FDE68A;\n  color: #92400E;\n}\n.cpd-alert-banner.alert-warning {\n  background: #FFF7ED;\n  border: 1.5px solid #FDBA74;\n  color: #9A3412;\n}\n.cpd-alert-banner.alert-critical {\n  background: #FEF2F2;\n  border: 1.5px solid #FCA5A5;\n  color: #7F1D1D;\n}\n.cpd-alert-banner .cab-icon {\n  font-size: 24px;\n  flex-shrink: 0;\n}\n.alert-caution .cpd-alert-banner .cab-icon {\n  color: var(--warning);\n}\n.alert-warning .cpd-alert-banner .cab-icon {\n  color: #EA580C;\n}\n.alert-critical .cpd-alert-banner .cab-icon {\n  color: var(--danger);\n}\n.cpd-alert-banner .cab-body {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.cpd-alert-banner .cab-body strong {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.cpd-alert-banner .cab-body span {\n  font-size: 13px;\n  font-weight: 500;\n  line-height: 1.4;\n  color: var(--text-medium);\n}\n.cpd-alert-banner .cab-pace-bar {\n  margin-top: 8px;\n}\n.cpd-alert-banner .cab-pace-bar .cpb-label,\n.cpd-alert-banner .cab-pace-bar .cpb-values {\n  display: flex;\n  justify-content: space-between;\n  font-size: 11px;\n  font-weight: 700;\n  opacity: 0.8;\n  margin-bottom: 3px;\n}\n.cpd-alert-banner .cab-pace-bar .cpb-track {\n  height: 6px;\n  border-radius: 4px;\n  background: rgba(0, 0, 0, 0.15);\n  overflow: hidden;\n}\n.cpd-alert-banner .cab-pace-bar .cpb-fill {\n  height: 100%;\n  border-radius: 4px;\n  background: rgba(255, 255, 255, 0.6);\n  transition: width 0.5s ease;\n}\n.cpd-alert-banner .cab-pace-bar .cpb-values {\n  margin-top: 3px;\n  margin-bottom: 0;\n  font-weight: 800;\n}\n.cpd-alert-banner .cab-actions {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-shrink: 0;\n}\n.cpd-alert-banner .cab-btn {\n  padding: 7px 16px;\n  border-radius: 8px;\n  background: var(--primary);\n  color: white;\n  font-size: 13px;\n  font-weight: 800;\n  text-decoration: none;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n.cpd-alert-banner .cab-btn:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n}\n.cpd-alert-banner .cab-dismiss {\n  background: none;\n  border: none;\n  cursor: pointer;\n  color: inherit;\n  opacity: 0.5;\n  font-size: 14px;\n  padding: 4px;\n  transition: var(--t);\n}\n.cpd-alert-banner .cab-dismiss:hover {\n  opacity: 1;\n}\n@keyframes slideDown {\n  from {\n    transform: translateY(-10px);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n.cpd-hub-nav {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 12px;\n  margin-bottom: 24px;\n}\n@media (max-width: 1024px) {\n  .cpd-hub-nav {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 640px) {\n  .cpd-hub-nav {\n    grid-template-columns: 1fr;\n  }\n}\n.hub-nav-card {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 16px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  text-decoration: none;\n  transition: var(--t);\n  cursor: pointer;\n  box-shadow: var(--shadow-sm);\n  position: relative;\n  overflow: hidden;\n}\n.hub-nav-card:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n  text-decoration: none;\n}\n.hub-nav-card.active-card {\n  border-color: var(--primary);\n  background: var(--accent-light);\n}\n.hub-nav-card.active-card .hnc-icon {\n  background: var(--primary);\n  color: white;\n}\n.hub-nav-card.active-card .hnc-body strong {\n  color: var(--primary);\n}\n.hub-nav-card .hnc-icon {\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 20px;\n  background: var(--accent-light);\n  color: var(--primary);\n  flex-shrink: 0;\n  transition: var(--t);\n}\n.hub-nav-card .hnc-icon.events-icon {\n  background: #F0FDF4;\n  color: #15803D;\n}\n.hub-nav-card .hnc-icon.certs-icon {\n  background: #FEF9C3;\n  color: #92400E;\n}\n.hub-nav-card .hnc-icon.subs-icon {\n  background: #FDF4FF;\n  color: #7C3AED;\n}\n.hub-nav-card .hnc-icon.guide-icon {\n  background: #EFF6FF;\n  color: #2563EB;\n}\n.hub-nav-card .hnc-body {\n  flex: 1;\n  min-width: 0;\n}\n.hub-nav-card .hnc-body strong {\n  display: block;\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 2px;\n}\n.hub-nav-card .hnc-body span {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--text-muted);\n  display: block;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.hub-nav-card .hnc-arrow {\n  font-size: 12px;\n  color: var(--text-muted);\n  flex-shrink: 0;\n  transition: var(--t);\n}\n.hub-nav-card:hover .hnc-arrow {\n  color: var(--accent);\n  transform: translateX(2px);\n}\n.cpd-container {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (min-width: 1600px) {\n  .cpd-container {\n    padding: 32px 48px;\n  }\n}\n@media (max-width: 768px) {\n  .cpd-container {\n    padding: 16px;\n  }\n}\n.page-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 28px;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n.page-header .header-left {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.page-header .header-left .page-icon-wrap {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: var(--shadow-sm);\n}\n.page-header .header-left .page-icon-wrap i {\n  font-size: 24px;\n}\n.page-header .header-left .page-title {\n  font-size: 24px;\n  font-weight: 800;\n  margin: 0 0 2px;\n  color: var(--text-dark);\n}\n.page-header .header-left .page-subtitle {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n}\n.stats-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 20px;\n  margin-bottom: 28px;\n}\n@media (max-width: 1024px) {\n  .stats-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 640px) {\n  .stats-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.stats-grid .stat-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 18px 20px;\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.stats-grid .stat-card:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.stats-grid .stat-card .sc-icon {\n  width: 48px;\n  height: 48px;\n  flex-shrink: 0;\n  border-radius: 12px;\n  background: var(--accent-light);\n  color: var(--accent);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.stats-grid .stat-card .sc-icon i {\n  font-size: 24px;\n}\n.stats-grid .stat-card .sc-body {\n  flex: 1;\n}\n.stats-grid .stat-card .sc-body .sc-value {\n  font-size: 28px;\n  font-weight: 800;\n  color: var(--text-dark);\n  line-height: 1.2;\n}\n.stats-grid .stat-card .sc-body .sc-label {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--text-medium);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  margin-top: 4px;\n}\n.stats-grid .stat-card .sc-body .sc-sub {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--text-muted);\n  margin-top: 2px;\n}\n.stats-grid .stat-card.success .sc-icon {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.stats-grid .stat-card.warn .sc-icon {\n  background: #FFFBEB;\n  color: var(--warning);\n}\n.progress-hero {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-xl);\n  padding: 24px;\n  display: flex;\n  gap: 28px;\n  margin-bottom: 28px;\n  box-shadow: var(--shadow-sm);\n  align-items: center;\n}\n@media (max-width: 640px) {\n  .progress-hero {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n}\n.progress-hero .ph-ring-wrap {\n  flex-shrink: 0;\n}\n.progress-hero .ph-ring-wrap .ph-ring {\n  position: relative;\n  width: 100px;\n  height: 100px;\n}\n.progress-hero .ph-ring-wrap .ph-ring svg {\n  width: 100%;\n  height: 100%;\n  transform: rotate(-90deg);\n}\n.progress-hero .ph-ring-wrap .ph-ring svg .track {\n  fill: none;\n  stroke: var(--border);\n  stroke-width: 8;\n}\n.progress-hero .ph-ring-wrap .ph-ring svg .fill {\n  fill: none;\n  stroke: var(--accent);\n  stroke-width: 8;\n  stroke-linecap: round;\n  stroke-dasharray: 326.7;\n  transition: stroke-dashoffset 0.8s ease;\n}\n.progress-hero .ph-ring-wrap .ph-ring .ring-inner {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n}\n.progress-hero .ph-ring-wrap .ph-ring .ring-inner strong {\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.progress-hero .ph-ring-wrap .ph-ring .ring-inner span {\n  font-size: 10px;\n  font-weight: 700;\n  color: var(--text-muted);\n}\n.progress-hero .ph-info {\n  flex: 1;\n}\n.progress-hero .ph-info h3 {\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 4px;\n}\n.progress-hero .ph-info .ph-period {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0 0 16px;\n}\n.progress-hero .ph-info .ph-bar-outer {\n  height: 8px;\n  background: var(--border);\n  border-radius: 30px;\n  overflow: hidden;\n  margin-bottom: 8px;\n}\n.progress-hero .ph-info .ph-bar-outer .ph-bar-inner {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      var(--accent),\n      var(--primary));\n  border-radius: 30px;\n  transition: width 0.6s ease;\n  position: relative;\n}\n.progress-hero .ph-info .ph-bar-outer .ph-bar-inner .ph-bar-label {\n  position: absolute;\n  right: 0;\n  top: -20px;\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--accent);\n  background: var(--accent-light);\n  padding: 2px 8px;\n  border-radius: 20px;\n  white-space: nowrap;\n}\n.progress-hero .ph-info .ph-bar-markers {\n  display: flex;\n  justify-content: space-between;\n  font-size: 10px;\n  font-weight: 600;\n  color: var(--text-muted);\n  margin-bottom: 16px;\n}\n.progress-hero .ph-info .ph-status-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 5px 12px;\n  border-radius: 20px;\n  font-size: 13px;\n  font-weight: 800;\n}\n.progress-hero .ph-info .ph-status-chip i {\n  font-size: 14px;\n}\n.progress-hero .ph-info .ph-status-chip.met {\n  background: #DCFCE7;\n  color: #166534;\n}\n.progress-hero .ph-info .ph-status-chip.short {\n  background: #FFFBEB;\n  color: #92400E;\n}\n.two-col {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 24px;\n}\n@media (max-width: 768px) {\n  .two-col {\n    grid-template-columns: 1fr;\n  }\n}\n.panel {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.panel:hover {\n  box-shadow: var(--shadow-md);\n}\n.panel .panel-head {\n  padding: 14px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 12px;\n  font-weight: 800;\n  font-size: 14px;\n}\n.panel .panel-head i {\n  font-size: 16px;\n  margin-right: 6px;\n}\n.panel .panel-head .panel-view-all {\n  color: rgba(255, 255, 255, 0.85);\n  font-size: 12px;\n  font-weight: 700;\n  text-decoration: none;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  padding: 4px 10px;\n  border-radius: 20px;\n  background: rgba(255, 255, 255, 0.15);\n  transition: var(--t);\n}\n.panel .panel-head .panel-view-all:hover {\n  background: rgba(255, 255, 255, 0.25);\n  color: white;\n}\n.panel .panel-head .filter-controls {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n}\n.panel .panel-head .search-box {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  background: rgba(255, 255, 255, 0.2);\n  padding: 5px 12px;\n  border-radius: 30px;\n}\n.panel .panel-head .search-box i {\n  font-size: 12px;\n  margin: 0;\n}\n.panel .panel-head .search-box input {\n  background: transparent;\n  border: none;\n  outline: none;\n  color: white;\n  font-size: 12px;\n  font-weight: 500;\n  width: 140px;\n}\n.panel .panel-head .search-box input::placeholder {\n  color: rgba(255, 255, 255, 0.7);\n}\n.panel .panel-head .status-filter {\n  background: rgba(255, 255, 255, 0.2);\n  border: none;\n  border-radius: 30px;\n  padding: 5px 12px;\n  color: white;\n  font-size: 12px;\n  font-weight: 700;\n  cursor: pointer;\n  outline: none;\n}\n.panel .panel-head .status-filter option {\n  background: var(--primary);\n  color: white;\n}\n.panel .panel-body {\n  padding: 20px;\n}\n.cat-list {\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n}\n.cat-list .cat-item .cat-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 6px;\n  font-size: 13px;\n}\n.cat-list .cat-item .cat-row .cat-dot {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  display: inline-block;\n  margin-right: 8px;\n}\n.cat-list .cat-item .cat-row .cat-name {\n  flex: 1;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.cat-list .cat-item .cat-row .cat-units {\n  font-weight: 800;\n  color: var(--primary);\n}\n.cat-list .cat-item .cat-bar-outer {\n  background: var(--border);\n  border-radius: 30px;\n  height: 6px;\n  overflow: hidden;\n  margin-bottom: 4px;\n}\n.cat-list .cat-item .cat-bar-outer .cat-bar-inner {\n  height: 100%;\n  border-radius: 30px;\n  transition: width 0.5s ease;\n}\n.cat-list .cat-item .cat-pct {\n  font-size: 10px;\n  font-weight: 600;\n  color: var(--text-muted);\n  display: block;\n  text-align: right;\n}\n.activity-scroll {\n  max-height: 480px;\n  overflow-y: auto;\n}\n.activity-scroll::-webkit-scrollbar {\n  width: 4px;\n}\n.activity-scroll::-webkit-scrollbar-track {\n  background: var(--bg);\n}\n.activity-scroll::-webkit-scrollbar-thumb {\n  background: var(--border);\n  border-radius: 4px;\n}\n.activity-item {\n  display: flex;\n  align-items: flex-start;\n  gap: 14px;\n  padding: 14px 18px;\n  border-bottom: 1px solid var(--border);\n  transition: var(--t);\n}\n.activity-item:hover {\n  background: var(--accent-light);\n  transform: translateX(2px);\n}\n.activity-item .ai-check {\n  color: var(--success);\n  font-size: 16px;\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.activity-item .ai-body {\n  flex: 1;\n}\n.activity-item .ai-body .ai-title {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 4px;\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.activity-item .ai-body .ai-meta {\n  display: flex;\n  gap: 12px;\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-muted);\n  margin-bottom: 6px;\n}\n.activity-item .ai-body .ai-meta i {\n  font-size: 10px;\n  margin-right: 2px;\n  color: var(--accent);\n}\n.activity-item .ai-body .ai-badges {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.activity-item .ai-body .ai-badges .badge-type {\n  font-size: 10px;\n  font-weight: 800;\n  padding: 2px 10px;\n  border-radius: 20px;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.activity-item .ai-body .ai-badges .badge-type.live {\n  background: #FCE7F3;\n  color: #9D174D;\n}\n.activity-item .ai-body .ai-badges .badge-type.webinar {\n  background: #DCFCE7;\n  color: #166534;\n}\n.activity-item .ai-body .ai-badges .badge-type.convention {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.activity-item .ai-body .ai-badges .badge-type.seminar {\n  background: #EDE9FE;\n  color: #5B21B6;\n}\n.activity-item .ai-body .ai-badges .badge-type.service {\n  background: #CCFBF1;\n  color: #115E59;\n}\n.activity-item .ai-body .ai-badges .badge-cert {\n  font-size: 10px;\n  font-family: monospace;\n  color: var(--text-muted);\n  background: var(--bg);\n  padding: 2px 8px;\n  border-radius: 20px;\n}\n.activity-item .ai-units {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--accent);\n  background: var(--accent-light);\n  padding: 4px 12px;\n  border-radius: 30px;\n  white-space: nowrap;\n  align-self: center;\n}\n.status-badge {\n  display: inline-block;\n  font-size: 10px;\n  font-weight: 800;\n  padding: 2px 8px;\n  border-radius: 20px;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.status-badge.pending {\n  background: #FEF3C7;\n  color: #B45309;\n}\n.status-badge.approved {\n  background: #D1FAE5;\n  color: #065F46;\n}\n.status-badge.rejected {\n  background: #FEE2E2;\n  color: #991B1B;\n}\n.view-all-link {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 12px;\n  color: var(--accent);\n  font-size: 13px;\n  font-weight: 800;\n  text-decoration: none;\n  border-top: 1px solid var(--border);\n  transition: var(--t);\n}\n.view-all-link:hover {\n  background: var(--accent-light);\n  color: var(--primary);\n}\n.empty-hint {\n  text-align: center;\n  padding: 48px 20px;\n  color: var(--text-muted);\n}\n.empty-hint i {\n  font-size: 36px;\n  margin-bottom: 12px;\n  display: block;\n  color: var(--border);\n}\n.empty-hint p {\n  font-size: 14px;\n  font-weight: 500;\n  margin: 0;\n}\n.modal-overlay {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.65);\n  backdrop-filter: blur(4px);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 20px;\n}\n.modal-sheet,\n.wizard-sheet {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  max-width: 560px;\n  width: 100%;\n  max-height: 88vh;\n  overflow-y: auto;\n  box-shadow: var(--shadow-lg);\n}\n.modal-sheet .ms-head,\n.modal-sheet .wizard-head,\n.wizard-sheet .ms-head,\n.wizard-sheet .wizard-head {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 20px 24px;\n  border-bottom: 1px solid var(--border);\n}\n.modal-sheet .ms-head h3,\n.modal-sheet .wizard-head h3,\n.wizard-sheet .ms-head h3,\n.wizard-sheet .wizard-head h3 {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.modal-sheet .ms-head h3 i,\n.modal-sheet .wizard-head h3 i,\n.wizard-sheet .ms-head h3 i,\n.wizard-sheet .wizard-head h3 i {\n  color: var(--accent);\n  margin-right: 8px;\n}\n.modal-sheet .ms-head .close-btn,\n.modal-sheet .wizard-head .close-btn,\n.wizard-sheet .ms-head .close-btn,\n.wizard-sheet .wizard-head .close-btn {\n  background: none;\n  border: none;\n  cursor: pointer;\n  font-size: 18px;\n  color: var(--text-muted);\n  transition: var(--t);\n}\n.modal-sheet .ms-head .close-btn:hover,\n.modal-sheet .wizard-head .close-btn:hover,\n.wizard-sheet .ms-head .close-btn:hover,\n.wizard-sheet .wizard-head .close-btn:hover {\n  color: var(--text-dark);\n}\n.modal-sheet .ms-body,\n.modal-sheet .wizard-body,\n.wizard-sheet .ms-body,\n.wizard-sheet .wizard-body {\n  padding: 24px;\n}\n.modal-sheet .ms-foot,\n.modal-sheet .wizard-foot,\n.wizard-sheet .ms-foot,\n.wizard-sheet .wizard-foot {\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  background: var(--bg);\n}\n.wizard-subtitle {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-muted);\n  margin: 2px 0 0;\n}\n.wizard-progress {\n  padding: 16px 24px 12px;\n  border-bottom: 1px solid var(--border);\n}\n.wizard-progress .wp-track {\n  height: 4px;\n  background: var(--border);\n  border-radius: 30px;\n  overflow: hidden;\n  margin-bottom: 16px;\n}\n.wizard-progress .wp-track .wp-fill {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 30px;\n  transition: width 0.35s ease;\n}\n.wizard-progress .wp-steps {\n  display: flex;\n  justify-content: space-between;\n  gap: 8px;\n}\n.wizard-progress .wp-step {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  flex: 1;\n}\n.wizard-progress .wp-step.wp-hidden {\n  display: none;\n}\n.wizard-progress .wp-step .wp-dot {\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  border: 2px solid var(--border);\n  background: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--text-muted);\n  transition: var(--t);\n}\n.wizard-progress .wp-step .wp-label {\n  font-size: 10px;\n  font-weight: 700;\n  color: var(--text-muted);\n  white-space: nowrap;\n}\n.wizard-progress .wp-step.wp-active .wp-dot {\n  background: var(--primary);\n  border-color: var(--primary);\n  color: white;\n  box-shadow: 0 0 0 3px rgba(20, 54, 45, 0.15);\n}\n.wizard-progress .wp-step.wp-active .wp-label {\n  color: var(--primary);\n}\n.wizard-progress .wp-step.wp-done .wp-dot {\n  background: var(--success);\n  border-color: var(--success);\n  color: white;\n}\n.wizard-progress .wp-step.wp-done .wp-label {\n  color: var(--success);\n}\n.step-intro {\n  display: flex;\n  align-items: flex-start;\n  gap: 14px;\n  margin-bottom: 20px;\n  padding: 14px;\n  background: var(--accent-light);\n  border-radius: var(--r);\n}\n.step-intro .step-icon {\n  font-size: 24px;\n  color: var(--primary);\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.step-intro h4 {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 4px;\n}\n.step-intro p {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n  line-height: 1.5;\n}\n.evidence-note {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  background: #FFF7ED;\n  border: 1px solid #FED7AA;\n  border-radius: var(--r);\n  padding: 12px 14px;\n  font-size: 12px;\n  font-weight: 500;\n  color: #92400E;\n  line-height: 1.5;\n  margin-top: 16px;\n}\n.evidence-note i {\n  font-size: 14px;\n  margin-top: 1px;\n  flex-shrink: 0;\n}\n.review-card {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  overflow: hidden;\n  margin-bottom: 16px;\n}\n.review-card .review-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 10px 16px;\n  border-bottom: 1px solid var(--border);\n}\n.review-card .review-row:last-child {\n  border-bottom: none;\n}\n.review-card .rv-label {\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--text-muted);\n}\n.review-card .rv-value {\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.review-card .rv-value.rv-units {\n  color: var(--primary);\n  background: var(--accent-light);\n  padding: 2px 10px;\n  border-radius: 30px;\n}\n.review-card .rv-value.rv-link {\n  color: var(--success);\n}\n.review-disclaimer {\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-muted);\n  line-height: 1.6;\n  margin: 0;\n}\n.wizard-done {\n  text-align: center;\n  padding: 36px 24px;\n}\n.wizard-done .done-icon {\n  font-size: 56px;\n  color: var(--success);\n  margin-bottom: 16px;\n}\n.wizard-done h3 {\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 10px;\n}\n.wizard-done p {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  line-height: 1.6;\n  max-width: 380px;\n  margin: 0 auto 20px;\n}\n.wizard-done .done-summary {\n  display: inline-flex;\n  flex-direction: column;\n  align-items: center;\n  background: var(--accent-light);\n  border: 2px solid rgba(46, 125, 107, 0.2);\n  border-radius: var(--r-lg);\n  padding: 16px 32px;\n}\n.wizard-done .done-summary .ds-units {\n  font-size: 36px;\n  font-weight: 900;\n  color: var(--primary);\n  line-height: 1;\n}\n.wizard-done .done-summary .ds-label {\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--text-medium);\n  margin-top: 4px;\n}\n.btn-primary {\n  background: var(--primary);\n  color: white;\n  border: none;\n  padding: 10px 20px;\n  border-radius: 10px;\n  font-weight: 800;\n  font-size: 13px;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.btn-primary:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.btn-primary:active {\n  transform: translateY(0);\n}\n.btn-primary:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n  transform: none;\n}\n.btn-secondary {\n  background: var(--card);\n  border: 1px solid var(--border);\n  color: var(--text-medium);\n  padding: 9px 19px;\n  border-radius: 10px;\n  font-weight: 700;\n  font-size: 13px;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-secondary:hover {\n  background: var(--bg);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.btn-success {\n  background: var(--success);\n  color: white;\n  border: none;\n  padding: 9px 16px;\n  border-radius: 10px;\n  font-weight: 800;\n  font-size: 13px;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-success:hover {\n  background: #138c3c;\n  transform: translateY(-1px);\n}\n.btn-danger {\n  background: var(--danger);\n  color: white;\n  border: none;\n  padding: 9px 16px;\n  border-radius: 10px;\n  font-weight: 800;\n  font-size: 13px;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-danger:hover {\n  background: #b91c1c;\n  transform: translateY(-1px);\n}\n.form-group {\n  margin-bottom: 18px;\n}\n.form-group label {\n  display: block;\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 6px;\n}\n.form-group label .req {\n  color: var(--danger);\n  margin-left: 2px;\n}\n.form-group .form-control {\n  width: 100%;\n  padding: 10px 12px;\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  font-size: 14px;\n  font-weight: 500;\n  transition: var(--t);\n  background: var(--card);\n  color: var(--text-dark);\n}\n.form-group .form-control:focus {\n  outline: none;\n  border-color: var(--accent);\n  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.1);\n}\n.form-row {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n}\n.alert-error {\n  background: #FEE2E2;\n  color: #991B1B;\n  padding: 12px;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 600;\n  margin-top: 16px;\n}\n.alert-success {\n  background: #D1FAE5;\n  color: #065F46;\n  padding: 12px;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 600;\n  margin-top: 16px;\n}\n.loading-state {\n  text-align: center;\n  padding: 60px 20px;\n  color: var(--text-muted);\n  font-size: 14px;\n  font-weight: 500;\n}\n.loading-state .spin {\n  animation: spin 1s linear infinite;\n  display: inline-block;\n  margin-right: 8px;\n}\n@keyframes spin {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n.info-banner {\n  background: var(--accent-light);\n  padding: 12px 16px;\n  border-radius: var(--r);\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--accent);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-top: 16px;\n}\n.info-banner i {\n  font-size: 16px;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(4px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.tab-panel {\n  animation: fadeIn 0.2s ease;\n}\n@media (max-width: 768px) {\n  .cpd-container {\n    padding: 16px;\n  }\n  .page-header {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n  .progress-hero .ph-info .ph-bar-outer .ph-bar-inner .ph-bar-label {\n    position: static;\n    margin-top: 6px;\n    display: inline-block;\n  }\n  .filter-controls {\n    flex-wrap: wrap;\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=cpd-tracking.component.css.map */\n'] }]
  }], () => [{ type: CpdService }, { type: ApiService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CpdTrackingComponent, { className: "CpdTrackingComponent", filePath: "app/pages/cpd-tracking/cpd-tracking.component.ts", lineNumber: 23 });
})();

// src/app/pages/cpd-request/cpd-request.component.ts
var _c02 = () => ({ tab: "submissions" });
var _c12 = () => [1, 2];
function CpdRequestComponent_div_16_div_3_i_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 27);
  }
}
function CpdRequestComponent_div_16_div_3_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const i_r1 = \u0275\u0275nextContext().index;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(i_r1 + 1);
  }
}
function CpdRequestComponent_div_16_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23)(1, "div", 24);
    \u0275\u0275template(2, CpdRequestComponent_div_16_div_3_i_2_Template, 1, 0, "i", 25)(3, CpdRequestComponent_div_16_div_3_span_3_Template, 2, 1, "span", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 26);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r2 = ctx.$implicit;
    const i_r1 = ctx.index;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("wp-active", i_r1 === ctx_r2.wizardStep)("wp-done", i_r1 < ctx_r2.wizardStep);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", i_r1 < ctx_r2.wizardStep);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", i_r1 >= ctx_r2.wizardStep);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r2);
  }
}
function CpdRequestComponent_div_16_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 28);
  }
  if (rf & 2) {
    const s_r4 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("connector-done", ctx_r2.wizardStep > s_r4 - 1);
  }
}
function CpdRequestComponent_div_16_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275element(1, "i", 30);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.submitError, " ");
  }
}
function CpdRequestComponent_div_16_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 31)(1, "div", 32)(2, "div", 33);
    \u0275\u0275element(3, "i", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "h3");
    \u0275\u0275text(6, "Activity Details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8, "Provide information about the CPD activity you attended.");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 35)(10, "div", 36)(11, "label");
    \u0275\u0275text(12, "Activity Title ");
    \u0275\u0275elementStart(13, "span", 37);
    \u0275\u0275text(14, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "input", 38);
    \u0275\u0275twoWayListener("ngModelChange", function CpdRequestComponent_div_16_div_8_Template_input_ngModelChange_15_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.requestForm.title, $event) || (ctx_r2.requestForm.title = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 36)(17, "label");
    \u0275\u0275text(18, "Provider / Organizer");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "input", 39);
    \u0275\u0275twoWayListener("ngModelChange", function CpdRequestComponent_div_16_div_8_Template_input_ngModelChange_19_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.requestForm.provider, $event) || (ctx_r2.requestForm.provider = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 40)(21, "label");
    \u0275\u0275text(22, "CPD Category ");
    \u0275\u0275elementStart(23, "span", 37);
    \u0275\u0275text(24, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "select", 41);
    \u0275\u0275twoWayListener("ngModelChange", function CpdRequestComponent_div_16_div_8_Template_select_ngModelChange_25_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.requestForm.category, $event) || (ctx_r2.requestForm.category = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(26, "option", 42);
    \u0275\u0275text(27, "Select category");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "option", 43);
    \u0275\u0275text(29, "Live Activities / Seminars");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "option", 44);
    \u0275\u0275text(31, "Conventions / Assemblies");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "option", 45);
    \u0275\u0275text(33, "Webinars / E-Learning");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "option", 46);
    \u0275\u0275text(35, "Medical Missions / Service");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(36, "div", 40)(37, "label");
    \u0275\u0275text(38, "CPD Units ");
    \u0275\u0275elementStart(39, "span", 37);
    \u0275\u0275text(40, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "input", 47);
    \u0275\u0275twoWayListener("ngModelChange", function CpdRequestComponent_div_16_div_8_Template_input_ngModelChange_41_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.requestForm.units, $event) || (ctx_r2.requestForm.units = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "div", 36)(43, "label");
    \u0275\u0275text(44, "Activity Date ");
    \u0275\u0275elementStart(45, "span", 37);
    \u0275\u0275text(46, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(47, "input", 48);
    \u0275\u0275twoWayListener("ngModelChange", function CpdRequestComponent_div_16_div_8_Template_input_ngModelChange_47_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.requestForm.activity_date, $event) || (ctx_r2.requestForm.activity_date = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(15);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.requestForm.title);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.requestForm.provider);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.requestForm.category);
    \u0275\u0275advance(16);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.requestForm.units);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.requestForm.activity_date);
  }
}
function CpdRequestComponent_div_16_div_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 31)(1, "div", 32)(2, "div", 33);
    \u0275\u0275element(3, "i", 49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "h3");
    \u0275\u0275text(6, "Supporting Evidence");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8, "Attach a link to proof of participation (certificate, drive link, etc.).");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 50);
    \u0275\u0275element(10, "i", 51);
    \u0275\u0275text(11, " Accepted: Google Drive link, Dropbox link, or any publicly accessible document URL. This is ");
    \u0275\u0275elementStart(12, "strong");
    \u0275\u0275text(13, "optional");
    \u0275\u0275elementEnd();
    \u0275\u0275text(14, " but speeds up approval. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 52)(16, "label");
    \u0275\u0275text(17, "Document / Certificate URL");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "input", 53);
    \u0275\u0275twoWayListener("ngModelChange", function CpdRequestComponent_div_16_div_9_Template_input_ngModelChange_18_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.requestForm.supporting_doc, $event) || (ctx_r2.requestForm.supporting_doc = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 54);
    \u0275\u0275element(20, "i", 55);
    \u0275\u0275text(21, " All submissions are reviewed by the PMS CPD Committee within ");
    \u0275\u0275elementStart(22, "strong");
    \u0275\u0275text(23, "3\u20135 business days");
    \u0275\u0275elementEnd();
    \u0275\u0275text(24, ". You will be notified via email upon approval or rejection. ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(18);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.requestForm.supporting_doc);
  }
}
function CpdRequestComponent_div_16_div_10_div_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 58)(1, "span", 59);
    \u0275\u0275element(2, "i", 49);
    \u0275\u0275text(3, " Evidence");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 70);
    \u0275\u0275element(5, "i", 71);
    \u0275\u0275text(6, " Document link provided");
    \u0275\u0275elementEnd()();
  }
}
function CpdRequestComponent_div_16_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31)(1, "div", 32)(2, "div", 33);
    \u0275\u0275element(3, "i", 56);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "h3");
    \u0275\u0275text(6, "Review & Submit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8, "Verify your information before submitting to the CPD committee.");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 57)(10, "div", 58)(11, "span", 59);
    \u0275\u0275element(12, "i", 34);
    \u0275\u0275text(13, " Activity Title");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 60);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 58)(17, "span", 59);
    \u0275\u0275element(18, "i", 61);
    \u0275\u0275text(19, " Provider");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span", 60);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 58)(23, "span", 59);
    \u0275\u0275element(24, "i", 62);
    \u0275\u0275text(25, " Category");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "span", 60);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 58)(29, "span", 59);
    \u0275\u0275element(30, "i", 63);
    \u0275\u0275text(31, " Activity Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "span", 60);
    \u0275\u0275text(33);
    \u0275\u0275pipe(34, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "div", 64)(36, "span", 59);
    \u0275\u0275element(37, "i", 65);
    \u0275\u0275text(38, " Units Requested");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "span", 66);
    \u0275\u0275text(40);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(41, CpdRequestComponent_div_16_div_10_div_41_Template, 7, 0, "div", 67);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "p", 68);
    \u0275\u0275element(43, "i", 69);
    \u0275\u0275text(44, " By submitting, you confirm this CPD activity is accurate and verifiable. False submissions may result in account suspension. ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(15);
    \u0275\u0275textInterpolate(ctx_r2.requestForm.title || "\u2014");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r2.requestForm.provider || "\u2014");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r2.requestForm.category || "\u2014");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(34, 6, ctx_r2.requestForm.activity_date, "MMMM d, y"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("", ctx_r2.requestForm.units, " CPD units");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.requestForm.supporting_doc);
  }
}
function CpdRequestComponent_div_16_ng_container_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "button", 72);
    \u0275\u0275listener("click", function CpdRequestComponent_div_16_ng_container_12_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.goBack());
    });
    \u0275\u0275element(2, "i", 73);
    \u0275\u0275text(3, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 74);
    \u0275\u0275listener("click", function CpdRequestComponent_div_16_ng_container_12_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.wizardNext());
    });
    \u0275\u0275text(5, " Next ");
    \u0275\u0275element(6, "i", 75);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
}
function CpdRequestComponent_div_16_ng_container_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "button", 72);
    \u0275\u0275listener("click", function CpdRequestComponent_div_16_ng_container_13_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.wizardBack());
    });
    \u0275\u0275element(2, "i", 4);
    \u0275\u0275text(3, " Back ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 74);
    \u0275\u0275listener("click", function CpdRequestComponent_div_16_ng_container_13_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.wizardNext());
    });
    \u0275\u0275text(5, " Next ");
    \u0275\u0275element(6, "i", 75);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
}
function CpdRequestComponent_div_16_ng_container_14_i_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 80);
  }
}
function CpdRequestComponent_div_16_ng_container_14_i_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 81);
  }
}
function CpdRequestComponent_div_16_ng_container_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "button", 76);
    \u0275\u0275listener("click", function CpdRequestComponent_div_16_ng_container_14_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.wizardBack());
    });
    \u0275\u0275element(2, "i", 4);
    \u0275\u0275text(3, " Back ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 77);
    \u0275\u0275listener("click", function CpdRequestComponent_div_16_ng_container_14_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.submitRequest());
    });
    \u0275\u0275template(5, CpdRequestComponent_div_16_ng_container_14_i_5_Template, 1, 0, "i", 78)(6, CpdRequestComponent_div_16_ng_container_14_i_6_Template, 1, 0, "i", 79);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.isSubmitting);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r2.isSubmitting);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.isSubmitting);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.isSubmitting);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.isSubmitting ? "Submitting\u2026" : "Submit Request", " ");
  }
}
function CpdRequestComponent_div_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "div", 13)(2, "div", 14);
    \u0275\u0275template(3, CpdRequestComponent_div_16_div_3_Template, 6, 7, "div", 15)(4, CpdRequestComponent_div_16_div_4_Template, 1, 2, "div", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 17);
    \u0275\u0275element(6, "div", 18);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, CpdRequestComponent_div_16_div_7_Template, 3, 1, "div", 19)(8, CpdRequestComponent_div_16_div_8_Template, 48, 5, "div", 20)(9, CpdRequestComponent_div_16_div_9_Template, 25, 1, "div", 20)(10, CpdRequestComponent_div_16_div_10_Template, 45, 9, "div", 20);
    \u0275\u0275elementStart(11, "div", 21);
    \u0275\u0275template(12, CpdRequestComponent_div_16_ng_container_12_Template, 7, 0, "ng-container", 22)(13, CpdRequestComponent_div_16_ng_container_13_Template, 7, 0, "ng-container", 22)(14, CpdRequestComponent_div_16_ng_container_14_Template, 8, 5, "ng-container", 22);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r2.wizardSteps);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", \u0275\u0275pureFunction0(11, _c12));
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", (ctx_r2.wizardStep + 1) / ctx_r2.wizardSteps.length * 100, "%");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.submitError);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.wizardStep === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.wizardStep === 1);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.wizardStep === 2);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.wizardStep === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.wizardStep === 1);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.wizardStep === 2);
  }
}
function CpdRequestComponent_div_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 82)(1, "div", 83);
    \u0275\u0275element(2, "i", 71);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2");
    \u0275\u0275text(4, "Request Submitted!");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, " Your CPD credit request for ");
    \u0275\u0275elementStart(7, "strong");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275text(9, " has been submitted to the PMS committee for review. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 84)(11, "span", 85);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 86);
    \u0275\u0275text(14, "units pending approval");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "p", 87);
    \u0275\u0275element(16, "i", 88);
    \u0275\u0275text(17, " You will be notified within ");
    \u0275\u0275elementStart(18, "strong");
    \u0275\u0275text(19, "3\u20135 business days");
    \u0275\u0275elementEnd();
    \u0275\u0275text(20, " via email. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 89)(22, "button", 90);
    \u0275\u0275listener("click", function CpdRequestComponent_div_17_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.startNew());
    });
    \u0275\u0275element(23, "i", 91);
    \u0275\u0275text(24, " Submit Another ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "button", 74);
    \u0275\u0275listener("click", function CpdRequestComponent_div_17_Template_button_click_25_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.goToSubmissions());
    });
    \u0275\u0275element(26, "i", 9);
    \u0275\u0275text(27, " View My Submissions ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r2.requestForm.title);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.requestForm.units);
  }
}
var CpdRequestComponent = class _CpdRequestComponent {
  cpdService;
  router;
  // Multi-step wizard: 0=Details, 1=Evidence, 2=Review, 3=Done
  wizardStep = 0;
  wizardSteps = ["Details", "Evidence", "Review"];
  isSubmitting = false;
  submitError = "";
  requestForm = {
    title: "",
    provider: "",
    category: "",
    activity_date: "",
    units: 1,
    supporting_doc: ""
  };
  constructor(cpdService, router) {
    this.cpdService = cpdService;
    this.router = router;
  }
  wizardNext() {
    this.submitError = "";
    if (this.wizardStep === 0) {
      if (!this.requestForm.title.trim()) {
        this.submitError = "Activity title is required.";
        return;
      }
      if (!this.requestForm.category) {
        this.submitError = "Please select a CPD category.";
        return;
      }
      if (!this.requestForm.activity_date) {
        this.submitError = "Activity date is required.";
        return;
      }
      if (this.requestForm.units <= 0 || this.requestForm.units > 50) {
        this.submitError = "Units must be between 1 and 50.";
        return;
      }
    }
    this.wizardStep++;
  }
  wizardBack() {
    if (this.wizardStep > 0)
      this.wizardStep--;
    this.submitError = "";
  }
  submitRequest() {
    this.isSubmitting = true;
    this.submitError = "";
    this.cpdService.submitRequest(this.requestForm).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.wizardStep = 3;
      },
      error: (err) => {
        this.isSubmitting = false;
        this.submitError = err.error?.message || "Failed to submit request. Please try again.";
      }
    });
  }
  goBack() {
    this.router.navigate(["/member/cpd"]);
  }
  goToSubmissions() {
    this.router.navigate(["/member/cpd"], { queryParams: { tab: "submissions" } });
  }
  startNew() {
    this.wizardStep = 0;
    this.submitError = "";
    this.requestForm = {
      title: "",
      provider: "",
      category: "",
      activity_date: "",
      units: 1,
      supporting_doc: ""
    };
  }
  static \u0275fac = function CpdRequestComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CpdRequestComponent)(\u0275\u0275directiveInject(CpdService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CpdRequestComponent, selectors: [["app-cpd-request"]], decls: 18, vars: 4, consts: [[1, "cpdreq-container"], [1, "page-header"], [1, "ph-left"], [1, "btn-back", 3, "click"], [1, "bi", "bi-arrow-left"], [1, "ph-icon"], [1, "bi", "bi-plus-circle-fill"], [1, "ph-right"], ["routerLink", "/member/cpd", 1, "btn-outline", 3, "queryParams"], [1, "bi", "bi-send-check"], ["class", "wizard-card", 4, "ngIf"], ["class", "done-card", 4, "ngIf"], [1, "wizard-card"], [1, "wizard-progress"], [1, "wp-steps"], ["class", "wp-step", 3, "wp-active", "wp-done", 4, "ngFor", "ngForOf"], ["class", "wp-connector", 3, "connector-done", 4, "ngFor", "ngForOf"], [1, "wp-bar-outer"], [1, "wp-bar-fill"], ["class", "alert-error", 4, "ngIf"], ["class", "step-body", 4, "ngIf"], [1, "wizard-footer"], [4, "ngIf"], [1, "wp-step"], [1, "wp-dot"], ["class", "bi bi-check-lg", 4, "ngIf"], [1, "wp-label"], [1, "bi", "bi-check-lg"], [1, "wp-connector"], [1, "alert-error"], [1, "bi", "bi-exclamation-triangle-fill"], [1, "step-body"], [1, "step-intro"], [1, "si-icon"], [1, "bi", "bi-journal-text"], [1, "form-grid"], [1, "form-group", "full"], [1, "req"], ["type", "text", "placeholder", "e.g. Advanced Cardiac Life Support Training", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "e.g. Philippine Heart Association", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "form-group"], [1, "form-control", 3, "ngModelChange", "ngModel"], ["value", ""], ["value", "Live Activities / Seminars"], ["value", "Conventions / Assemblies"], ["value", "Webinars / E-Learning"], ["value", "Medical Missions / Service"], ["type", "number", "min", "1", "max", "50", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "date", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "bi", "bi-paperclip"], [1, "info-banner"], [1, "bi", "bi-info-circle-fill"], [1, "form-group", 2, "margin-top", "20px"], ["type", "url", "placeholder", "https://drive.google.com/\u2026", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "evidence-note"], [1, "bi", "bi-shield-check-fill"], [1, "bi", "bi-clipboard2-check"], [1, "review-card"], [1, "rv-row"], [1, "rv-label"], [1, "rv-value"], [1, "bi", "bi-building"], [1, "bi", "bi-tag"], [1, "bi", "bi-calendar3"], [1, "rv-row", "rv-highlight"], [1, "bi", "bi-mortarboard"], [1, "rv-value", "rv-units"], ["class", "rv-row", 4, "ngIf"], [1, "review-disclaimer"], [1, "bi", "bi-shield-exclamation"], [1, "rv-value", "rv-link"], [1, "bi", "bi-check-circle-fill"], [1, "btn-secondary", 3, "click"], [1, "bi", "bi-x"], [1, "btn-primary", 3, "click"], [1, "bi", "bi-arrow-right"], [1, "btn-secondary", 3, "click", "disabled"], [1, "btn-primary", "btn-submit", 3, "click", "disabled"], ["class", "bi bi-arrow-repeat spin", 4, "ngIf"], ["class", "bi bi-send-fill", 4, "ngIf"], [1, "bi", "bi-arrow-repeat", "spin"], [1, "bi", "bi-send-fill"], [1, "done-card"], [1, "done-icon"], [1, "done-units"], [1, "du-value"], [1, "du-label"], [1, "done-sub"], [1, "bi", "bi-clock"], [1, "done-actions"], [1, "btn-outline", 3, "click"], [1, "bi", "bi-plus-lg"]], template: function CpdRequestComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "button", 3);
      \u0275\u0275listener("click", function CpdRequestComponent_Template_button_click_3_listener() {
        return ctx.goBack();
      });
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div", 5);
      \u0275\u0275element(6, "i", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div")(8, "h1");
      \u0275\u0275text(9, "Request CPD Credit");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "p");
      \u0275\u0275text(11, "Submit an external CPD activity for review and approval");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(12, "div", 7)(13, "a", 8);
      \u0275\u0275element(14, "i", 9);
      \u0275\u0275text(15, " My Submissions ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(16, CpdRequestComponent_div_16_Template, 15, 12, "div", 10)(17, CpdRequestComponent_div_17_Template, 28, 2, "div", 11);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(13);
      \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(3, _c02));
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", ctx.wizardStep < 3);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.wizardStep === 3);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, DatePipe, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, NgControlStatus, MinValidator, MaxValidator, NgModel, RouterModule, RouterLink], styles: [`

[_nghost-%COMP%] {
  --primary: #14362D;
  --primary-hover: #0E2A23;
  --accent: #2E7D6B;
  --accent-light: #E8F5F0;
  --bg: #F4F7F6;
  --card: #FFFFFF;
  --border: #C9D9D3;
  --text-dark: #0A1C16;
  --text-medium: #1E3A32;
  --text-muted: #2C5F53;
  --success: #16A34A;
  --warning: #D97706;
  --danger: #DC2626;
  --info: #0EA5E9;
  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);
  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);
  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);
  --r: 12px;
  --r-lg: 18px;
  --r-xl: 24px;
  --t: 200ms ease;
}
.cpdreq-container[_ngcontent-%COMP%] {
  width: 100%;
  padding: 28px 32px;
  background: var(--bg);
  min-height: 100vh;
  font-family:
    "Inter",
    system-ui,
    sans-serif;
  color: var(--text-dark);
  box-sizing: border-box;
}
@media (min-width: 1600px) {
  .cpdreq-container[_ngcontent-%COMP%] {
    padding: 32px 48px;
  }
}
@media (max-width: 1024px) {
  .cpdreq-container[_ngcontent-%COMP%] {
    padding: 20px 24px;
  }
}
@media (max-width: 768px) {
  .cpdreq-container[_ngcontent-%COMP%] {
    padding: 16px;
  }
}
.page-header[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 28px;
  flex-wrap: wrap;
}
.page-header[_ngcontent-%COMP%]   .ph-left[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 16px;
}
.page-header[_ngcontent-%COMP%]   .btn-back[_ngcontent-%COMP%] {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: var(--accent-light);
  border: 1px solid var(--border);
  color: var(--primary);
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: var(--t);
  flex-shrink: 0;
}
.page-header[_ngcontent-%COMP%]   .btn-back[_ngcontent-%COMP%]:hover {
  background: var(--accent);
  color: white;
  border-color: var(--accent);
  transform: translateX(-2px);
}
.page-header[_ngcontent-%COMP%]   .ph-icon[_ngcontent-%COMP%] {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background:
    linear-gradient(
      135deg,
      var(--primary),
      var(--accent));
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  flex-shrink: 0;
  box-shadow: var(--shadow-sm);
}
.page-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {
  font-size: 24px;
  font-weight: 800;
  color: var(--text-dark);
  margin: 0 0 2px;
}
.page-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-medium);
  margin: 0;
}
.page-header[_ngcontent-%COMP%]   .ph-right[_ngcontent-%COMP%]   .btn-outline[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 19px;
  background: var(--card);
  border: 1px solid var(--border);
  color: var(--text-medium);
  border-radius: 10px;
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
  transition: var(--t);
  text-decoration: none;
  box-shadow: var(--shadow-sm);
}
.page-header[_ngcontent-%COMP%]   .ph-right[_ngcontent-%COMP%]   .btn-outline[_ngcontent-%COMP%]:hover {
  background: var(--bg);
  border-color: var(--accent);
  color: var(--accent);
  transform: translateY(-1px);
}
.wizard-card[_ngcontent-%COMP%] {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--r-xl);
  box-shadow: var(--shadow-md);
  overflow: hidden;
}
.wizard-progress[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      var(--primary) 0%,
      var(--accent) 100%);
  padding: 24px 32px;
}
.wp-steps[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 0;
  margin-bottom: 20px;
  position: relative;
}
.wp-step[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  flex: 1;
  position: relative;
  z-index: 1;
}
.wp-step[_ngcontent-%COMP%]   .wp-dot[_ngcontent-%COMP%] {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  color: rgba(255, 255, 255, 0.7);
  border: 2px solid rgba(255, 255, 255, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 800;
  transition: var(--t);
}
.wp-step[_ngcontent-%COMP%]   .wp-label[_ngcontent-%COMP%] {
  font-size: 12px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.7);
  white-space: nowrap;
  transition: var(--t);
}
.wp-step.wp-active[_ngcontent-%COMP%]   .wp-dot[_ngcontent-%COMP%] {
  background: white;
  color: var(--primary);
  border-color: white;
  box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.25);
}
.wp-step.wp-active[_ngcontent-%COMP%]   .wp-label[_ngcontent-%COMP%] {
  color: white;
  font-weight: 800;
}
.wp-step.wp-done[_ngcontent-%COMP%]   .wp-dot[_ngcontent-%COMP%] {
  background: var(--success);
  color: white;
  border-color: var(--success);
}
.wp-step.wp-done[_ngcontent-%COMP%]   .wp-label[_ngcontent-%COMP%] {
  color: rgba(255, 255, 255, 0.9);
}
.wp-connector[_ngcontent-%COMP%] {
  flex: 1;
  height: 2px;
  background: rgba(255, 255, 255, 0.25);
  margin-bottom: 24px;
  transition: var(--t);
}
.wp-connector.connector-done[_ngcontent-%COMP%] {
  background: var(--success);
}
.wp-bar-outer[_ngcontent-%COMP%] {
  height: 4px;
  background: rgba(255, 255, 255, 0.25);
  border-radius: 4px;
  overflow: hidden;
}
.wp-bar-fill[_ngcontent-%COMP%] {
  height: 100%;
  background: white;
  border-radius: 4px;
  transition: width 0.4s ease;
}
.alert-error[_ngcontent-%COMP%] {
  margin: 16px 32px 0;
  padding: 12px 16px;
  background: #FEF2F2;
  border-left: 4px solid var(--danger);
  border-radius: var(--r);
  color: #991B1B;
  font-size: 13px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 10px;
  box-shadow: var(--shadow-sm);
}
.alert-error[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 18px;
  color: var(--danger);
}
.step-body[_ngcontent-%COMP%] {
  padding: 32px;
}
.step-intro[_ngcontent-%COMP%] {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 28px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--border);
}
.step-intro[_ngcontent-%COMP%]   .si-icon[_ngcontent-%COMP%] {
  width: 48px;
  height: 48px;
  border-radius: var(--r);
  background: var(--accent-light);
  color: var(--accent);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  flex-shrink: 0;
}
.step-intro[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {
  font-size: 18px;
  font-weight: 800;
  color: var(--text-dark);
  margin: 0 0 4px;
}
.step-intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-medium);
  margin: 0;
}
.form-grid[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}
@media (max-width: 640px) {
  .form-grid[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
}
.form-group[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.form-group.full[_ngcontent-%COMP%] {
  grid-column: 1/-1;
}
.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {
  font-size: 13px;
  font-weight: 800;
  color: var(--text-medium);
}
.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   .req[_ngcontent-%COMP%] {
  color: var(--danger);
  margin-left: 2px;
}
.form-group[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%] {
  padding: 10px 14px;
  border: 1px solid var(--border);
  border-radius: var(--r);
  font-size: 14px;
  font-weight: 500;
  color: var(--text-dark);
  background: var(--card);
  transition: var(--t);
  outline: none;
  width: 100%;
  box-sizing: border-box;
}
.form-group[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);
}
.form-group[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]::placeholder {
  color: var(--text-muted);
  font-weight: 400;
}
.form-group[_ngcontent-%COMP%]   select.form-control[_ngcontent-%COMP%] {
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M2 4l4 4 4-4' stroke='%231E3A32' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  padding-right: 32px;
  cursor: pointer;
}
.info-banner[_ngcontent-%COMP%] {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 18px;
  background: #EFF6FF;
  border-left: 4px solid var(--info);
  border-radius: var(--r);
  color: #1D4ED8;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.5;
  margin-top: 8px;
}
.info-banner[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 18px;
  flex-shrink: 0;
  margin-top: 1px;
}
.evidence-note[_ngcontent-%COMP%] {
  margin-top: 24px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 18px;
  background: var(--accent-light);
  border-left: 4px solid var(--accent);
  border-radius: var(--r);
  color: var(--accent);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.5;
}
.evidence-note[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 18px;
  flex-shrink: 0;
  margin-top: 1px;
}
.review-card[_ngcontent-%COMP%] {
  border: 1px solid var(--border);
  border-radius: var(--r-lg);
  overflow: hidden;
  margin-bottom: 20px;
  box-shadow: var(--shadow-sm);
}
.review-card[_ngcontent-%COMP%]   .rv-row[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 20px;
  gap: 16px;
  border-bottom: 1px solid var(--border);
  background: var(--card);
}
.review-card[_ngcontent-%COMP%]   .rv-row[_ngcontent-%COMP%]:last-child {
  border-bottom: none;
}
.review-card[_ngcontent-%COMP%]   .rv-row.rv-highlight[_ngcontent-%COMP%] {
  background: var(--accent-light);
}
.review-card[_ngcontent-%COMP%]   .rv-label[_ngcontent-%COMP%] {
  font-size: 13px;
  font-weight: 700;
  color: var(--text-medium);
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}
.review-card[_ngcontent-%COMP%]   .rv-label[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 14px;
  color: var(--accent);
}
.review-card[_ngcontent-%COMP%]   .rv-value[_ngcontent-%COMP%] {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-dark);
  text-align: right;
}
.review-card[_ngcontent-%COMP%]   .rv-value.rv-units[_ngcontent-%COMP%] {
  color: var(--accent);
  font-weight: 800;
  font-size: 18px;
}
.review-card[_ngcontent-%COMP%]   .rv-value.rv-link[_ngcontent-%COMP%] {
  color: var(--success);
  display: flex;
  align-items: center;
  gap: 6px;
}
.review-disclaimer[_ngcontent-%COMP%] {
  font-size: 12px;
  font-weight: 500;
  color: var(--text-medium);
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 14px 18px;
  background: #FFFBEB;
  border-left: 4px solid var(--warning);
  border-radius: var(--r);
  line-height: 1.5;
}
.review-disclaimer[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 16px;
  color: var(--warning);
  flex-shrink: 0;
  margin-top: 1px;
}
.wizard-footer[_ngcontent-%COMP%] {
  padding: 20px 32px;
  border-top: 1px solid var(--border);
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: var(--bg);
}
.btn-primary[_ngcontent-%COMP%] {
  background: var(--primary);
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 10px;
  font-weight: 800;
  font-size: 13px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: var(--t);
  box-shadow: var(--shadow-sm);
}
.btn-primary[_ngcontent-%COMP%]:hover:not(:disabled) {
  background: var(--primary-hover);
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}
.btn-primary[_ngcontent-%COMP%]:active:not(:disabled) {
  transform: translateY(0);
}
.btn-primary[_ngcontent-%COMP%]:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.btn-secondary[_ngcontent-%COMP%] {
  background: var(--card);
  border: 1px solid var(--border);
  color: var(--text-medium);
  padding: 9px 19px;
  border-radius: 10px;
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
  transition: var(--t);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.btn-secondary[_ngcontent-%COMP%]:hover:not(:disabled) {
  background: var(--bg);
  border-color: var(--accent);
  color: var(--primary);
  transform: translateY(-1px);
}
.btn-secondary[_ngcontent-%COMP%]:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.btn-submit[_ngcontent-%COMP%] {
  min-width: 160px;
  justify-content: center;
}
.done-card[_ngcontent-%COMP%] {
  background: var(--card);
  border-radius: var(--r-xl);
  border: 1px solid var(--border);
  box-shadow: var(--shadow-md);
  padding: 56px 40px;
  text-align: center;
}
.done-card[_ngcontent-%COMP%]   .done-icon[_ngcontent-%COMP%] {
  font-size: 72px;
  color: var(--success);
  margin-bottom: 24px;
  animation: _ngcontent-%COMP%_popIn 0.4s ease;
}
.done-card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  font-size: 28px;
  font-weight: 800;
  color: var(--text-dark);
  margin: 0 0 12px;
}
.done-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-medium);
  max-width: 480px;
  margin: 0 auto 24px;
  line-height: 1.6;
}
.done-card[_ngcontent-%COMP%]   .done-units[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: baseline;
  gap: 10px;
  background: var(--accent-light);
  border: 1px solid rgba(46, 125, 107, 0.25);
  border-radius: 20px;
  padding: 12px 32px;
  margin-bottom: 20px;
}
.done-card[_ngcontent-%COMP%]   .done-units[_ngcontent-%COMP%]   .du-value[_ngcontent-%COMP%] {
  font-size: 40px;
  font-weight: 900;
  color: var(--accent);
}
.done-card[_ngcontent-%COMP%]   .done-units[_ngcontent-%COMP%]   .du-label[_ngcontent-%COMP%] {
  font-size: 14px;
  font-weight: 700;
  color: var(--text-medium);
}
.done-card[_ngcontent-%COMP%]   .done-sub[_ngcontent-%COMP%] {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-muted);
  margin-bottom: 32px;
}
.done-card[_ngcontent-%COMP%]   .done-sub[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  margin-right: 6px;
  color: var(--info);
}
.done-card[_ngcontent-%COMP%]   .done-actions[_ngcontent-%COMP%] {
  display: flex;
  justify-content: center;
  gap: 16px;
  flex-wrap: wrap;
}
.spin[_ngcontent-%COMP%] {
  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;
  display: inline-block;
}
@keyframes _ngcontent-%COMP%_spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
@keyframes _ngcontent-%COMP%_popIn {
  from {
    transform: scale(0.5);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
/*# sourceMappingURL=cpd-request.component.css.map */`] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CpdRequestComponent, [{
    type: Component,
    args: [{ selector: "app-cpd-request", standalone: true, imports: [CommonModule, FormsModule, RouterModule], template: `<div class="cpdreq-container">

  <!-- Page Header -->
  <div class="page-header">
    <div class="ph-left">
      <button class="btn-back" (click)="goBack()">
        <i class="bi bi-arrow-left"></i>
      </button>
      <div class="ph-icon"><i class="bi bi-plus-circle-fill"></i></div>
      <div>
        <h1>Request CPD Credit</h1>
        <p>Submit an external CPD activity for review and approval</p>
      </div>
    </div>
    <div class="ph-right">
      <a routerLink="/member/cpd" [queryParams]="{tab:'submissions'}" class="btn-outline">
        <i class="bi bi-send-check"></i> My Submissions
      </a>
    </div>
  </div>

  <!-- Wizard Card -->
  <div class="wizard-card" *ngIf="wizardStep < 3">

    <!-- Step Progress -->
    <div class="wizard-progress">
      <div class="wp-steps">
        <div class="wp-step" *ngFor="let s of wizardSteps; let i = index"
             [class.wp-active]="i === wizardStep"
             [class.wp-done]="i < wizardStep">
          <div class="wp-dot">
            <i class="bi bi-check-lg" *ngIf="i < wizardStep"></i>
            <span *ngIf="i >= wizardStep">{{ i + 1 }}</span>
          </div>
          <span class="wp-label">{{ s }}</span>
        </div>
        <div class="wp-connector" *ngFor="let s of [1,2]" [class.connector-done]="wizardStep > s - 1"></div>
      </div>
      <div class="wp-bar-outer">
        <div class="wp-bar-fill" [style.width.%]="((wizardStep + 1) / wizardSteps.length) * 100"></div>
      </div>
    </div>

    <!-- Error Banner -->
    <div class="alert-error" *ngIf="submitError">
      <i class="bi bi-exclamation-triangle-fill"></i> {{ submitError }}
    </div>

    <!-- \u2500\u2500 Step 0: Activity Details \u2500\u2500 -->
    <div class="step-body" *ngIf="wizardStep === 0">
      <div class="step-intro">
        <div class="si-icon"><i class="bi bi-journal-text"></i></div>
        <div>
          <h3>Activity Details</h3>
          <p>Provide information about the CPD activity you attended.</p>
        </div>
      </div>

      <div class="form-grid">
        <div class="form-group full">
          <label>Activity Title <span class="req">*</span></label>
          <input type="text" [(ngModel)]="requestForm.title"
                 placeholder="e.g. Advanced Cardiac Life Support Training"
                 class="form-control">
        </div>
        <div class="form-group full">
          <label>Provider / Organizer</label>
          <input type="text" [(ngModel)]="requestForm.provider"
                 placeholder="e.g. Philippine Heart Association"
                 class="form-control">
        </div>
        <div class="form-group">
          <label>CPD Category <span class="req">*</span></label>
          <select [(ngModel)]="requestForm.category" class="form-control">
            <option value="">Select category</option>
            <option value="Live Activities / Seminars">Live Activities / Seminars</option>
            <option value="Conventions / Assemblies">Conventions / Assemblies</option>
            <option value="Webinars / E-Learning">Webinars / E-Learning</option>
            <option value="Medical Missions / Service">Medical Missions / Service</option>
          </select>
        </div>
        <div class="form-group">
          <label>CPD Units <span class="req">*</span></label>
          <input type="number" [(ngModel)]="requestForm.units" min="1" max="50" class="form-control">
        </div>
        <div class="form-group full">
          <label>Activity Date <span class="req">*</span></label>
          <input type="date" [(ngModel)]="requestForm.activity_date" class="form-control">
        </div>
      </div>
    </div>

    <!-- \u2500\u2500 Step 1: Evidence \u2500\u2500 -->
    <div class="step-body" *ngIf="wizardStep === 1">
      <div class="step-intro">
        <div class="si-icon"><i class="bi bi-paperclip"></i></div>
        <div>
          <h3>Supporting Evidence</h3>
          <p>Attach a link to proof of participation (certificate, drive link, etc.).</p>
        </div>
      </div>

      <div class="info-banner">
        <i class="bi bi-info-circle-fill"></i>
        Accepted: Google Drive link, Dropbox link, or any publicly accessible document URL.
        This is <strong>optional</strong> but speeds up approval.
      </div>

      <div class="form-group" style="margin-top: 20px">
        <label>Document / Certificate URL</label>
        <input type="url" [(ngModel)]="requestForm.supporting_doc"
               placeholder="https://drive.google.com/\u2026"
               class="form-control">
      </div>

      <div class="evidence-note">
        <i class="bi bi-shield-check-fill"></i>
        All submissions are reviewed by the PMS CPD Committee within
        <strong>3\u20135 business days</strong>. You will be notified via email upon approval or rejection.
      </div>
    </div>

    <!-- \u2500\u2500 Step 2: Review \u2500\u2500 -->
    <div class="step-body" *ngIf="wizardStep === 2">
      <div class="step-intro">
        <div class="si-icon"><i class="bi bi-clipboard2-check"></i></div>
        <div>
          <h3>Review &amp; Submit</h3>
          <p>Verify your information before submitting to the CPD committee.</p>
        </div>
      </div>

      <div class="review-card">
        <div class="rv-row">
          <span class="rv-label"><i class="bi bi-journal-text"></i> Activity Title</span>
          <span class="rv-value">{{ requestForm.title || '\u2014' }}</span>
        </div>
        <div class="rv-row">
          <span class="rv-label"><i class="bi bi-building"></i> Provider</span>
          <span class="rv-value">{{ requestForm.provider || '\u2014' }}</span>
        </div>
        <div class="rv-row">
          <span class="rv-label"><i class="bi bi-tag"></i> Category</span>
          <span class="rv-value">{{ requestForm.category || '\u2014' }}</span>
        </div>
        <div class="rv-row">
          <span class="rv-label"><i class="bi bi-calendar3"></i> Activity Date</span>
          <span class="rv-value">{{ requestForm.activity_date | date:'MMMM d, y' }}</span>
        </div>
        <div class="rv-row rv-highlight">
          <span class="rv-label"><i class="bi bi-mortarboard"></i> Units Requested</span>
          <span class="rv-value rv-units">{{ requestForm.units }} CPD units</span>
        </div>
        <div class="rv-row" *ngIf="requestForm.supporting_doc">
          <span class="rv-label"><i class="bi bi-paperclip"></i> Evidence</span>
          <span class="rv-value rv-link"><i class="bi bi-check-circle-fill"></i> Document link provided</span>
        </div>
      </div>

      <p class="review-disclaimer">
        <i class="bi bi-shield-exclamation"></i>
        By submitting, you confirm this CPD activity is accurate and verifiable.
        False submissions may result in account suspension.
      </p>
    </div>

    <!-- Wizard Footer -->
    <div class="wizard-footer">
      <ng-container *ngIf="wizardStep === 0">
        <button class="btn-secondary" (click)="goBack()">
          <i class="bi bi-x"></i> Cancel
        </button>
        <button class="btn-primary" (click)="wizardNext()">
          Next <i class="bi bi-arrow-right"></i>
        </button>
      </ng-container>
      <ng-container *ngIf="wizardStep === 1">
        <button class="btn-secondary" (click)="wizardBack()">
          <i class="bi bi-arrow-left"></i> Back
        </button>
        <button class="btn-primary" (click)="wizardNext()">
          Next <i class="bi bi-arrow-right"></i>
        </button>
      </ng-container>
      <ng-container *ngIf="wizardStep === 2">
        <button class="btn-secondary" (click)="wizardBack()" [disabled]="isSubmitting">
          <i class="bi bi-arrow-left"></i> Back
        </button>
        <button class="btn-primary btn-submit" (click)="submitRequest()" [disabled]="isSubmitting">
          <i class="bi bi-arrow-repeat spin" *ngIf="isSubmitting"></i>
          <i class="bi bi-send-fill" *ngIf="!isSubmitting"></i>
          {{ isSubmitting ? 'Submitting\u2026' : 'Submit Request' }}
        </button>
      </ng-container>
    </div>
  </div>

  <!-- \u2500\u2500 Done State \u2500\u2500 -->
  <div class="done-card" *ngIf="wizardStep === 3">
    <div class="done-icon"><i class="bi bi-check-circle-fill"></i></div>
    <h2>Request Submitted!</h2>
    <p>
      Your CPD credit request for <strong>{{ requestForm.title }}</strong> has been submitted
      to the PMS committee for review.
    </p>
    <div class="done-units">
      <span class="du-value">{{ requestForm.units }}</span>
      <span class="du-label">units pending approval</span>
    </div>
    <p class="done-sub">
      <i class="bi bi-clock"></i>
      You will be notified within <strong>3\u20135 business days</strong> via email.
    </p>
    <div class="done-actions">
      <button class="btn-outline" (click)="startNew()">
        <i class="bi bi-plus-lg"></i> Submit Another
      </button>
      <button class="btn-primary" (click)="goToSubmissions()">
        <i class="bi bi-send-check"></i> View My Submissions
      </button>
    </div>
  </div>

</div>
`, styles: [`/* src/app/pages/cpd-request/cpd-request.component.scss */
:host {
  --primary: #14362D;
  --primary-hover: #0E2A23;
  --accent: #2E7D6B;
  --accent-light: #E8F5F0;
  --bg: #F4F7F6;
  --card: #FFFFFF;
  --border: #C9D9D3;
  --text-dark: #0A1C16;
  --text-medium: #1E3A32;
  --text-muted: #2C5F53;
  --success: #16A34A;
  --warning: #D97706;
  --danger: #DC2626;
  --info: #0EA5E9;
  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);
  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);
  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);
  --r: 12px;
  --r-lg: 18px;
  --r-xl: 24px;
  --t: 200ms ease;
}
.cpdreq-container {
  width: 100%;
  padding: 28px 32px;
  background: var(--bg);
  min-height: 100vh;
  font-family:
    "Inter",
    system-ui,
    sans-serif;
  color: var(--text-dark);
  box-sizing: border-box;
}
@media (min-width: 1600px) {
  .cpdreq-container {
    padding: 32px 48px;
  }
}
@media (max-width: 1024px) {
  .cpdreq-container {
    padding: 20px 24px;
  }
}
@media (max-width: 768px) {
  .cpdreq-container {
    padding: 16px;
  }
}
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 28px;
  flex-wrap: wrap;
}
.page-header .ph-left {
  display: flex;
  align-items: center;
  gap: 16px;
}
.page-header .btn-back {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: var(--accent-light);
  border: 1px solid var(--border);
  color: var(--primary);
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: var(--t);
  flex-shrink: 0;
}
.page-header .btn-back:hover {
  background: var(--accent);
  color: white;
  border-color: var(--accent);
  transform: translateX(-2px);
}
.page-header .ph-icon {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background:
    linear-gradient(
      135deg,
      var(--primary),
      var(--accent));
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  flex-shrink: 0;
  box-shadow: var(--shadow-sm);
}
.page-header h1 {
  font-size: 24px;
  font-weight: 800;
  color: var(--text-dark);
  margin: 0 0 2px;
}
.page-header p {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-medium);
  margin: 0;
}
.page-header .ph-right .btn-outline {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 19px;
  background: var(--card);
  border: 1px solid var(--border);
  color: var(--text-medium);
  border-radius: 10px;
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
  transition: var(--t);
  text-decoration: none;
  box-shadow: var(--shadow-sm);
}
.page-header .ph-right .btn-outline:hover {
  background: var(--bg);
  border-color: var(--accent);
  color: var(--accent);
  transform: translateY(-1px);
}
.wizard-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--r-xl);
  box-shadow: var(--shadow-md);
  overflow: hidden;
}
.wizard-progress {
  background:
    linear-gradient(
      135deg,
      var(--primary) 0%,
      var(--accent) 100%);
  padding: 24px 32px;
}
.wp-steps {
  display: flex;
  align-items: center;
  gap: 0;
  margin-bottom: 20px;
  position: relative;
}
.wp-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  flex: 1;
  position: relative;
  z-index: 1;
}
.wp-step .wp-dot {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  color: rgba(255, 255, 255, 0.7);
  border: 2px solid rgba(255, 255, 255, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 800;
  transition: var(--t);
}
.wp-step .wp-label {
  font-size: 12px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.7);
  white-space: nowrap;
  transition: var(--t);
}
.wp-step.wp-active .wp-dot {
  background: white;
  color: var(--primary);
  border-color: white;
  box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.25);
}
.wp-step.wp-active .wp-label {
  color: white;
  font-weight: 800;
}
.wp-step.wp-done .wp-dot {
  background: var(--success);
  color: white;
  border-color: var(--success);
}
.wp-step.wp-done .wp-label {
  color: rgba(255, 255, 255, 0.9);
}
.wp-connector {
  flex: 1;
  height: 2px;
  background: rgba(255, 255, 255, 0.25);
  margin-bottom: 24px;
  transition: var(--t);
}
.wp-connector.connector-done {
  background: var(--success);
}
.wp-bar-outer {
  height: 4px;
  background: rgba(255, 255, 255, 0.25);
  border-radius: 4px;
  overflow: hidden;
}
.wp-bar-fill {
  height: 100%;
  background: white;
  border-radius: 4px;
  transition: width 0.4s ease;
}
.alert-error {
  margin: 16px 32px 0;
  padding: 12px 16px;
  background: #FEF2F2;
  border-left: 4px solid var(--danger);
  border-radius: var(--r);
  color: #991B1B;
  font-size: 13px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 10px;
  box-shadow: var(--shadow-sm);
}
.alert-error i {
  font-size: 18px;
  color: var(--danger);
}
.step-body {
  padding: 32px;
}
.step-intro {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 28px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--border);
}
.step-intro .si-icon {
  width: 48px;
  height: 48px;
  border-radius: var(--r);
  background: var(--accent-light);
  color: var(--accent);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  flex-shrink: 0;
}
.step-intro h3 {
  font-size: 18px;
  font-weight: 800;
  color: var(--text-dark);
  margin: 0 0 4px;
}
.step-intro p {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-medium);
  margin: 0;
}
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}
@media (max-width: 640px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
}
.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.form-group.full {
  grid-column: 1/-1;
}
.form-group label {
  font-size: 13px;
  font-weight: 800;
  color: var(--text-medium);
}
.form-group label .req {
  color: var(--danger);
  margin-left: 2px;
}
.form-group .form-control {
  padding: 10px 14px;
  border: 1px solid var(--border);
  border-radius: var(--r);
  font-size: 14px;
  font-weight: 500;
  color: var(--text-dark);
  background: var(--card);
  transition: var(--t);
  outline: none;
  width: 100%;
  box-sizing: border-box;
}
.form-group .form-control:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);
}
.form-group .form-control::placeholder {
  color: var(--text-muted);
  font-weight: 400;
}
.form-group select.form-control {
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M2 4l4 4 4-4' stroke='%231E3A32' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  padding-right: 32px;
  cursor: pointer;
}
.info-banner {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 18px;
  background: #EFF6FF;
  border-left: 4px solid var(--info);
  border-radius: var(--r);
  color: #1D4ED8;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.5;
  margin-top: 8px;
}
.info-banner i {
  font-size: 18px;
  flex-shrink: 0;
  margin-top: 1px;
}
.evidence-note {
  margin-top: 24px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 18px;
  background: var(--accent-light);
  border-left: 4px solid var(--accent);
  border-radius: var(--r);
  color: var(--accent);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.5;
}
.evidence-note i {
  font-size: 18px;
  flex-shrink: 0;
  margin-top: 1px;
}
.review-card {
  border: 1px solid var(--border);
  border-radius: var(--r-lg);
  overflow: hidden;
  margin-bottom: 20px;
  box-shadow: var(--shadow-sm);
}
.review-card .rv-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 20px;
  gap: 16px;
  border-bottom: 1px solid var(--border);
  background: var(--card);
}
.review-card .rv-row:last-child {
  border-bottom: none;
}
.review-card .rv-row.rv-highlight {
  background: var(--accent-light);
}
.review-card .rv-label {
  font-size: 13px;
  font-weight: 700;
  color: var(--text-medium);
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}
.review-card .rv-label i {
  font-size: 14px;
  color: var(--accent);
}
.review-card .rv-value {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-dark);
  text-align: right;
}
.review-card .rv-value.rv-units {
  color: var(--accent);
  font-weight: 800;
  font-size: 18px;
}
.review-card .rv-value.rv-link {
  color: var(--success);
  display: flex;
  align-items: center;
  gap: 6px;
}
.review-disclaimer {
  font-size: 12px;
  font-weight: 500;
  color: var(--text-medium);
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 14px 18px;
  background: #FFFBEB;
  border-left: 4px solid var(--warning);
  border-radius: var(--r);
  line-height: 1.5;
}
.review-disclaimer i {
  font-size: 16px;
  color: var(--warning);
  flex-shrink: 0;
  margin-top: 1px;
}
.wizard-footer {
  padding: 20px 32px;
  border-top: 1px solid var(--border);
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: var(--bg);
}
.btn-primary {
  background: var(--primary);
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 10px;
  font-weight: 800;
  font-size: 13px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: var(--t);
  box-shadow: var(--shadow-sm);
}
.btn-primary:hover:not(:disabled) {
  background: var(--primary-hover);
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}
.btn-primary:active:not(:disabled) {
  transform: translateY(0);
}
.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.btn-secondary {
  background: var(--card);
  border: 1px solid var(--border);
  color: var(--text-medium);
  padding: 9px 19px;
  border-radius: 10px;
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
  transition: var(--t);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.btn-secondary:hover:not(:disabled) {
  background: var(--bg);
  border-color: var(--accent);
  color: var(--primary);
  transform: translateY(-1px);
}
.btn-secondary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.btn-submit {
  min-width: 160px;
  justify-content: center;
}
.done-card {
  background: var(--card);
  border-radius: var(--r-xl);
  border: 1px solid var(--border);
  box-shadow: var(--shadow-md);
  padding: 56px 40px;
  text-align: center;
}
.done-card .done-icon {
  font-size: 72px;
  color: var(--success);
  margin-bottom: 24px;
  animation: popIn 0.4s ease;
}
.done-card h2 {
  font-size: 28px;
  font-weight: 800;
  color: var(--text-dark);
  margin: 0 0 12px;
}
.done-card p {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-medium);
  max-width: 480px;
  margin: 0 auto 24px;
  line-height: 1.6;
}
.done-card .done-units {
  display: inline-flex;
  align-items: baseline;
  gap: 10px;
  background: var(--accent-light);
  border: 1px solid rgba(46, 125, 107, 0.25);
  border-radius: 20px;
  padding: 12px 32px;
  margin-bottom: 20px;
}
.done-card .done-units .du-value {
  font-size: 40px;
  font-weight: 900;
  color: var(--accent);
}
.done-card .done-units .du-label {
  font-size: 14px;
  font-weight: 700;
  color: var(--text-medium);
}
.done-card .done-sub {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-muted);
  margin-bottom: 32px;
}
.done-card .done-sub i {
  margin-right: 6px;
  color: var(--info);
}
.done-card .done-actions {
  display: flex;
  justify-content: center;
  gap: 16px;
  flex-wrap: wrap;
}
.spin {
  animation: spin 0.8s linear infinite;
  display: inline-block;
}
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
@keyframes popIn {
  from {
    transform: scale(0.5);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
/*# sourceMappingURL=cpd-request.component.css.map */
`] }]
  }], () => [{ type: CpdService }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CpdRequestComponent, { className: "CpdRequestComponent", filePath: "app/pages/cpd-request/cpd-request.component.ts", lineNumber: 15 });
})();

// src/app/pages/cpd-activity-history/cpd-activity-history.component.ts
var _c03 = () => ({ tab: "request" });
function CpdActivityHistoryComponent_div_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275element(1, "i", 13);
    \u0275\u0275text(2, " Loading activities\u2026 ");
    \u0275\u0275elementEnd();
  }
}
function CpdActivityHistoryComponent_ng_container_17_button_44_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 43);
    \u0275\u0275listener("click", function CpdActivityHistoryComponent_ng_container_17_button_44_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.searchTerm = "");
    });
    \u0275\u0275element(1, "i", 44);
    \u0275\u0275elementEnd();
  }
}
function CpdActivityHistoryComponent_ng_container_17_div_54_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 35)(1, "button", 45);
    \u0275\u0275listener("click", function CpdActivityHistoryComponent_ng_container_17_div_54_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.statusFilter = "all");
    });
    \u0275\u0275text(2, "All Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 46);
    \u0275\u0275listener("click", function CpdActivityHistoryComponent_ng_container_17_div_54_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.statusFilter = "pending");
    });
    \u0275\u0275text(4, "Pending");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 47);
    \u0275\u0275listener("click", function CpdActivityHistoryComponent_ng_container_17_div_54_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.statusFilter = "approved");
    });
    \u0275\u0275text(6, "Approved");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 48);
    \u0275\u0275listener("click", function CpdActivityHistoryComponent_ng_container_17_div_54_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.statusFilter = "rejected");
    });
    \u0275\u0275text(8, "Rejected");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r1.statusFilter === "all");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r1.statusFilter === "pending");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r1.statusFilter === "approved");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r1.statusFilter === "rejected");
  }
}
function CpdActivityHistoryComponent_ng_container_17_div_55_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 49);
    \u0275\u0275element(1, "i", 50);
    \u0275\u0275text(2);
    \u0275\u0275elementStart(3, "button", 51);
    \u0275\u0275listener("click", function CpdActivityHistoryComponent_ng_container_17_div_55_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.clearFilters());
    });
    \u0275\u0275text(4, "Clear filters");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" Showing ", ctx_r1.filteredItems.length, " of ", ctx_r1.historyItems.length, " activities ");
  }
}
function CpdActivityHistoryComponent_ng_container_17_div_56_div_1_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 67);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "titlecase");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classProp("badge-pending", item_r7.request_status === "pending")("badge-approved", item_r7.request_status === "approved")("badge-rejected", item_r7.request_status === "rejected");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 7, item_r7.request_status), " ");
  }
}
function CpdActivityHistoryComponent_ng_container_17_div_56_div_1_span_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 68);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", item_r7.provider, " ");
  }
}
function CpdActivityHistoryComponent_ng_container_17_div_56_div_1_span_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 69);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", item_r7.category, " ");
  }
}
function CpdActivityHistoryComponent_ng_container_17_div_56_div_1_ng_container_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const item_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("+", item_r7.units, "");
  }
}
function CpdActivityHistoryComponent_ng_container_17_div_56_div_1_ng_container_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const item_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r7.units);
  }
}
function CpdActivityHistoryComponent_ng_container_17_div_56_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 54);
    \u0275\u0275listener("click", function CpdActivityHistoryComponent_ng_container_17_div_56_div_1_Template_div_click_0_listener() {
      const item_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.viewDetail(item_r7));
    })("keydown.enter", function CpdActivityHistoryComponent_ng_container_17_div_56_div_1_Template_div_keydown_enter_0_listener() {
      const item_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.viewDetail(item_r7));
    });
    \u0275\u0275elementStart(1, "div", 55);
    \u0275\u0275element(2, "i", 56);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 57)(4, "div", 58)(5, "h4");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 59)(8, "span", 60);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, CpdActivityHistoryComponent_ng_container_17_div_56_div_1_span_10_Template, 3, 9, "span", 61);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 62);
    \u0275\u0275template(12, CpdActivityHistoryComponent_ng_container_17_div_56_div_1_span_12_Template, 3, 1, "span", 11)(13, CpdActivityHistoryComponent_ng_container_17_div_56_div_1_span_13_Template, 3, 1, "span", 11);
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275element(15, "i", 63);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 64)(19, "span", 65);
    \u0275\u0275template(20, CpdActivityHistoryComponent_ng_container_17_div_56_div_1_ng_container_20_Template, 2, 1, "ng-container", 11)(21, CpdActivityHistoryComponent_ng_container_17_div_56_div_1_ng_container_21_Template, 2, 1, "ng-container", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span", 66);
    \u0275\u0275text(23, "units");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const item_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.getItemIconClass(item_r7));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.getItemIcon(item_r7));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(item_r7.title);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("badge-event", item_r7.source === "participation")("badge-sub", item_r7.source === "submission");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r7.source === "participation" ? "Event" : "Submission", " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r7.source === "submission");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", item_r7.provider);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r7.category && item_r7.source === "submission");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(17, 20, item_r7.activity_date, "MMM d, y"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("units-earned", item_r7.source === "participation" || item_r7.request_status === "approved")("units-pending", item_r7.source === "submission" && item_r7.request_status === "pending")("units-rejected", item_r7.request_status === "rejected");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", item_r7.request_status !== "rejected");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r7.request_status === "rejected");
  }
}
function CpdActivityHistoryComponent_ng_container_17_div_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 52);
    \u0275\u0275template(1, CpdActivityHistoryComponent_ng_container_17_div_56_div_1_Template, 24, 23, "div", 53);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.filteredItems);
  }
}
function CpdActivityHistoryComponent_ng_container_17_div_57_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 70);
    \u0275\u0275element(1, "i", 32);
    \u0275\u0275elementStart(2, "h4");
    \u0275\u0275text(3, "No activities match your filters");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5, "Try adjusting your search or filter criteria.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 71);
    \u0275\u0275listener("click", function CpdActivityHistoryComponent_ng_container_17_div_57_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.clearFilters());
    });
    \u0275\u0275text(7, "Clear All Filters");
    \u0275\u0275elementEnd()();
  }
}
function CpdActivityHistoryComponent_ng_container_17_div_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 70);
    \u0275\u0275element(1, "i", 72);
    \u0275\u0275elementStart(2, "h4");
    \u0275\u0275text(3, "No activities yet");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5, "Attend PMS events or submit external CPD credits to see your history here.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "a", 8);
    \u0275\u0275element(7, "i", 9);
    \u0275\u0275text(8, " Request CPD Credit ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(6);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(1, _c03));
  }
}
function CpdActivityHistoryComponent_ng_container_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 14)(2, "div", 15)(3, "div", 16);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(4, "svg", 17);
    \u0275\u0275element(5, "circle", 18)(6, "circle", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(7, "div", 20)(8, "strong");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 21)(11, "h3");
    \u0275\u0275text(12, "CPD Compliance Progress");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "p");
    \u0275\u0275text(14, "PRC 3-year requirement \xB7 2024\u20132026");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 22);
    \u0275\u0275element(16, "div", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 24)(18, "span");
    \u0275\u0275text(19, "0 units");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(22, "div", 25)(23, "div", 26)(24, "span", 27);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "span", 28);
    \u0275\u0275text(27, "Earned");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(28, "div", 29);
    \u0275\u0275elementStart(29, "div", 26)(30, "span", 27);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "span", 28);
    \u0275\u0275text(33, "Required");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(34, "div", 29);
    \u0275\u0275elementStart(35, "div", 26)(36, "span", 27);
    \u0275\u0275text(37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "span", 28);
    \u0275\u0275text(39, "Remaining");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(40, "div", 30)(41, "div", 31);
    \u0275\u0275element(42, "i", 32);
    \u0275\u0275elementStart(43, "input", 33);
    \u0275\u0275twoWayListener("ngModelChange", function CpdActivityHistoryComponent_ng_container_17_Template_input_ngModelChange_43_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.searchTerm, $event) || (ctx_r1.searchTerm = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(44, CpdActivityHistoryComponent_ng_container_17_button_44_Template, 2, 0, "button", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "div", 35)(46, "button", 36);
    \u0275\u0275listener("click", function CpdActivityHistoryComponent_ng_container_17_Template_button_click_46_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.sourceFilter = "all");
    });
    \u0275\u0275text(47, "All");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "button", 36);
    \u0275\u0275listener("click", function CpdActivityHistoryComponent_ng_container_17_Template_button_click_48_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.sourceFilter = "participation");
    });
    \u0275\u0275element(49, "i", 37);
    \u0275\u0275text(50, " Events ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "button", 36);
    \u0275\u0275listener("click", function CpdActivityHistoryComponent_ng_container_17_Template_button_click_51_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.sourceFilter = "submission");
    });
    \u0275\u0275element(52, "i", 38);
    \u0275\u0275text(53, " Submissions ");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(54, CpdActivityHistoryComponent_ng_container_17_div_54_Template, 9, 8, "div", 39);
    \u0275\u0275elementEnd();
    \u0275\u0275template(55, CpdActivityHistoryComponent_ng_container_17_div_55_Template, 5, 2, "div", 40)(56, CpdActivityHistoryComponent_ng_container_17_div_56_Template, 2, 1, "div", 41)(57, CpdActivityHistoryComponent_ng_container_17_div_57_Template, 8, 0, "div", 42)(58, CpdActivityHistoryComponent_ng_container_17_div_58_Template, 9, 2, "div", 42);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("met", ctx_r1.remaining === 0)("short", ctx_r1.remaining > 0);
    \u0275\u0275advance(5);
    \u0275\u0275styleProp("stroke-dashoffset", 213.6 - 213.6 * ctx_r1.percentComplete / 100);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", ctx_r1.compliance, "%");
    \u0275\u0275advance(7);
    \u0275\u0275styleProp("width", ctx_r1.percentComplete, "%");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", ctx_r1.required, " required");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.totalEarned);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.required);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("cs-warn", ctx_r1.remaining > 0)("cs-good", ctx_r1.remaining === 0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.remaining);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.searchTerm);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.searchTerm);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r1.sourceFilter === "all");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r1.sourceFilter === "participation");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("active", ctx_r1.sourceFilter === "submission");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.sourceFilter === "submission");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.filteredItems.length !== ctx_r1.historyItems.length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.filteredItems.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.filteredItems.length === 0 && ctx_r1.historyItems.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.historyItems.length === 0);
  }
}
var CpdActivityHistoryComponent = class _CpdActivityHistoryComponent {
  cpdService;
  router;
  isLoading = true;
  historyItems = [];
  required = 45;
  searchTerm = "";
  sourceFilter = "all";
  statusFilter = "all";
  get totalEarned() {
    return this.historyItems.filter((item) => item.source === "participation" || item.source === "submission" && item.request_status === "approved").reduce((sum, item) => sum + item.units, 0);
  }
  get remaining() {
    return Math.max(0, this.required - this.totalEarned);
  }
  get compliance() {
    if (this.required === 0)
      return 100;
    return Math.round(this.totalEarned / this.required * 100);
  }
  get percentComplete() {
    return Math.min(100, this.totalEarned / this.required * 100);
  }
  get filteredItems() {
    let items = this.historyItems;
    if (this.sourceFilter !== "all") {
      items = items.filter((i) => i.source === this.sourceFilter);
    }
    if (this.statusFilter !== "all") {
      items = items.filter((i) => i.source === "submission" && i.request_status === this.statusFilter);
    }
    if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase();
      items = items.filter((i) => i.title.toLowerCase().includes(term) || i.provider && i.provider.toLowerCase().includes(term) || i.category && i.category.toLowerCase().includes(term));
    }
    return items;
  }
  constructor(cpdService, router) {
    this.cpdService = cpdService;
    this.router = router;
  }
  viewDetail(item) {
    this.router.navigate(["/member/cpd/history", item.id], { state: { item } });
  }
  ngOnInit() {
    forkJoin({
      history: this.cpdService.getCpdHistory(),
      requirements: this.cpdService.getRequirements()
    }).subscribe({
      next: ({ history, requirements }) => {
        this.historyItems = history.data;
        const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
        const req = requirements.data.find((r) => r.year === currentYear);
        if (req)
          this.required = req.required_units;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }
  clearFilters() {
    this.searchTerm = "";
    this.sourceFilter = "all";
    this.statusFilter = "all";
  }
  getItemIcon(item) {
    if (item.source === "participation")
      return "bi-patch-check-fill";
    if (item.request_status === "approved")
      return "bi-check-circle-fill";
    if (item.request_status === "rejected")
      return "bi-x-circle-fill";
    return "bi-clock-history";
  }
  getItemIconClass(item) {
    if (item.source === "participation")
      return "icon-event";
    if (item.request_status === "approved")
      return "icon-approved";
    if (item.request_status === "rejected")
      return "icon-rejected";
    return "icon-pending";
  }
  static \u0275fac = function CpdActivityHistoryComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CpdActivityHistoryComponent)(\u0275\u0275directiveInject(CpdService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CpdActivityHistoryComponent, selectors: [["app-cpd-activity-history"]], decls: 18, vars: 4, consts: [[1, "history-container"], [1, "page-header"], [1, "ph-left"], ["routerLink", "/member/cpd", 1, "btn-back"], [1, "bi", "bi-arrow-left"], [1, "ph-icon"], [1, "bi", "bi-list-check"], [1, "ph-right"], ["routerLink", "/member/cpd", 1, "btn-primary", 3, "queryParams"], [1, "bi", "bi-plus-lg"], ["class", "loading-state", 4, "ngIf"], [4, "ngIf"], [1, "loading-state"], [1, "bi", "bi-arrow-repeat", "spin"], [1, "compliance-banner"], [1, "cb-left"], [1, "cb-ring"], ["viewBox", "0 0 80 80"], ["cx", "40", "cy", "40", "r", "34", 1, "cb-track"], ["cx", "40", "cy", "40", "r", "34", 1, "cb-fill"], [1, "cb-ring-inner"], [1, "cb-info"], [1, "cb-bar-outer"], [1, "cb-bar-fill"], [1, "cb-bar-labels"], [1, "cb-stats"], [1, "cb-stat"], [1, "cs-value"], [1, "cs-label"], [1, "cb-divider"], [1, "filters-row"], [1, "search-wrap"], [1, "bi", "bi-search"], ["type", "text", "placeholder", "Search activities\u2026", 3, "ngModelChange", "ngModel"], ["class", "clear-btn", 3, "click", 4, "ngIf"], [1, "filter-chips"], [1, "fchip", 3, "click"], [1, "bi", "bi-calendar-event"], [1, "bi", "bi-send"], ["class", "filter-chips", 4, "ngIf"], ["class", "result-meta", 4, "ngIf"], ["class", "activity-list", 4, "ngIf"], ["class", "empty-state", 4, "ngIf"], [1, "clear-btn", 3, "click"], [1, "bi", "bi-x"], [1, "fchip", "fchip-sm", 3, "click"], [1, "fchip", "fchip-sm", "fchip-pending", 3, "click"], [1, "fchip", "fchip-sm", "fchip-approved", 3, "click"], [1, "fchip", "fchip-sm", "fchip-rejected", 3, "click"], [1, "result-meta"], [1, "bi", "bi-funnel-fill"], [1, "clear-all", 3, "click"], [1, "activity-list"], ["class", "activity-card", "style", "cursor:pointer;", "role", "button", "tabindex", "0", 3, "click", "keydown.enter", 4, "ngFor", "ngForOf"], ["role", "button", "tabindex", "0", 1, "activity-card", 2, "cursor", "pointer", 3, "click", "keydown.enter"], [1, "ac-icon", 3, "ngClass"], [1, "bi", 3, "ngClass"], [1, "ac-body"], [1, "ac-title-row"], [1, "ac-badges"], [1, "source-badge"], ["class", "status-badge", 3, "badge-pending", "badge-approved", "badge-rejected", 4, "ngIf"], [1, "ac-meta"], [1, "bi", "bi-calendar3"], [1, "ac-units"], [1, "units-value"], [1, "units-label"], [1, "status-badge"], [1, "bi", "bi-building"], [1, "bi", "bi-tag"], [1, "empty-state"], [1, "btn-outline", 3, "click"], [1, "bi", "bi-journal-x"]], template: function CpdActivityHistoryComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "a", 3);
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div", 5);
      \u0275\u0275element(6, "i", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div")(8, "h1");
      \u0275\u0275text(9, "Activity History");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "p");
      \u0275\u0275text(11, "All CPD activities \u2014 event participations & credit requests");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(12, "div", 7)(13, "a", 8);
      \u0275\u0275element(14, "i", 9);
      \u0275\u0275text(15, " Request Credit ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(16, CpdActivityHistoryComponent_div_16_Template, 3, 0, "div", 10)(17, CpdActivityHistoryComponent_ng_container_17_Template, 59, 30, "ng-container", 11);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(13);
      \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(3, _c03));
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, TitleCasePipe, DatePipe, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, RouterModule, RouterLink], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #E2E8E6;\n  --text: #0F2018;\n  --text-2: #4B5C55;\n  --text-3: #7B9085;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.history-container[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  box-sizing: border-box;\n}\n@media (min-width: 1600px) {\n  .history-container[_ngcontent-%COMP%] {\n    padding: 32px 48px;\n  }\n}\n@media (max-width: 1024px) {\n  .history-container[_ngcontent-%COMP%] {\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 768px) {\n  .history-container[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  margin-bottom: 28px;\n  flex-wrap: wrap;\n}\n.page-header[_ngcontent-%COMP%]   .ph-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.page-header[_ngcontent-%COMP%]   .btn-back[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  background: var(--accent-light);\n  border: 1px solid var(--border);\n  color: var(--primary);\n  font-size: 20px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: var(--t);\n  flex-shrink: 0;\n  text-decoration: none;\n}\n.page-header[_ngcontent-%COMP%]   .btn-back[_ngcontent-%COMP%]:hover {\n  background: var(--accent);\n  color: white;\n  border-color: var(--accent);\n  transform: translateX(-2px);\n}\n.page-header[_ngcontent-%COMP%]   .ph-icon[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 24px;\n  flex-shrink: 0;\n  box-shadow: 0 4px 12px rgba(20, 54, 45, 0.25);\n}\n.page-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 700;\n  color: var(--text);\n  margin: 0 0 2px;\n}\n.page-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-3);\n  margin: 0;\n}\n.page-header[_ngcontent-%COMP%]   .ph-right[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  border: none;\n  padding: 10px 20px;\n  border-radius: 10px;\n  font-weight: 600;\n  font-size: 13px;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  text-decoration: none;\n}\n.page-header[_ngcontent-%COMP%]   .ph-right[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.loading-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 80px 20px;\n  color: var(--text-3);\n  font-size: 14px;\n}\n.loading-state[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 32px;\n  margin-bottom: 12px;\n  display: inline-block;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n.compliance-banner[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-xl);\n  padding: 24px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 24px;\n  margin-bottom: 28px;\n  flex-wrap: wrap;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.compliance-banner[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.compliance-banner.met[_ngcontent-%COMP%] {\n  border-left: 4px solid var(--success);\n}\n.compliance-banner.short[_ngcontent-%COMP%] {\n  border-left: 4px solid var(--warning);\n}\n.compliance-banner[_ngcontent-%COMP%]   .cb-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 24px;\n  flex: 1;\n}\n.compliance-banner[_ngcontent-%COMP%]   .cb-ring[_ngcontent-%COMP%] {\n  position: relative;\n  width: 80px;\n  height: 80px;\n  flex-shrink: 0;\n}\n.compliance-banner[_ngcontent-%COMP%]   .cb-ring[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  transform: rotate(-90deg);\n}\n.compliance-banner[_ngcontent-%COMP%]   .cb-ring[_ngcontent-%COMP%]   .cb-track[_ngcontent-%COMP%] {\n  fill: none;\n  stroke: var(--border);\n  stroke-width: 8;\n}\n.compliance-banner[_ngcontent-%COMP%]   .cb-ring[_ngcontent-%COMP%]   .cb-fill[_ngcontent-%COMP%] {\n  fill: none;\n  stroke: var(--accent);\n  stroke-width: 8;\n  stroke-linecap: round;\n  stroke-dasharray: 213.6;\n  transition: stroke-dashoffset 0.8s ease;\n}\n.compliance-banner[_ngcontent-%COMP%]   .cb-ring[_ngcontent-%COMP%]   .cb-ring-inner[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.compliance-banner[_ngcontent-%COMP%]   .cb-ring[_ngcontent-%COMP%]   .cb-ring-inner[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text);\n}\n.compliance-banner[_ngcontent-%COMP%]   .cb-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.compliance-banner[_ngcontent-%COMP%]   .cb-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  color: var(--text);\n  margin: 0 0 4px;\n}\n.compliance-banner[_ngcontent-%COMP%]   .cb-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-3);\n  margin: 0 0 12px;\n}\n.compliance-banner[_ngcontent-%COMP%]   .cb-info[_ngcontent-%COMP%]   .cb-bar-outer[_ngcontent-%COMP%] {\n  height: 6px;\n  background: var(--border);\n  border-radius: 30px;\n  overflow: hidden;\n  margin-bottom: 6px;\n}\n.compliance-banner[_ngcontent-%COMP%]   .cb-info[_ngcontent-%COMP%]   .cb-bar-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      var(--accent),\n      var(--primary));\n  border-radius: 30px;\n  transition: width 0.6s ease;\n}\n.compliance-banner[_ngcontent-%COMP%]   .cb-info[_ngcontent-%COMP%]   .cb-bar-labels[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  font-size: 11px;\n  color: var(--text-3);\n}\n.compliance-banner[_ngcontent-%COMP%]   .cb-stats[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 24px;\n  padding-left: 16px;\n  border-left: 1px solid var(--border);\n}\n.compliance-banner[_ngcontent-%COMP%]   .cb-stat[_ngcontent-%COMP%] {\n  text-align: center;\n}\n.compliance-banner[_ngcontent-%COMP%]   .cb-stat[_ngcontent-%COMP%]   .cs-value[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 28px;\n  font-weight: 800;\n  color: var(--text);\n  line-height: 1.2;\n}\n.compliance-banner[_ngcontent-%COMP%]   .cb-stat[_ngcontent-%COMP%]   .cs-label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 11px;\n  color: var(--text-3);\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  margin-top: 4px;\n}\n.compliance-banner[_ngcontent-%COMP%]   .cb-stat.cs-warn[_ngcontent-%COMP%]   .cs-value[_ngcontent-%COMP%] {\n  color: var(--warning);\n}\n.compliance-banner[_ngcontent-%COMP%]   .cb-stat.cs-good[_ngcontent-%COMP%]   .cs-value[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.compliance-banner[_ngcontent-%COMP%]   .cb-divider[_ngcontent-%COMP%] {\n  width: 1px;\n  height: 40px;\n  background: var(--border);\n}\n.filters-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-bottom: 20px;\n  flex-wrap: wrap;\n}\n.filters-row[_ngcontent-%COMP%]   .search-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 40px;\n  padding: 6px 16px;\n  flex: 1;\n  min-width: 220px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.filters-row[_ngcontent-%COMP%]   .search-wrap[_ngcontent-%COMP%]:focus-within {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.filters-row[_ngcontent-%COMP%]   .search-wrap[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--text-3);\n  font-size: 14px;\n}\n.filters-row[_ngcontent-%COMP%]   .search-wrap[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  border: none;\n  outline: none;\n  font-size: 14px;\n  color: var(--text);\n  background: transparent;\n  flex: 1;\n}\n.filters-row[_ngcontent-%COMP%]   .search-wrap[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  color: var(--text-3);\n}\n.filters-row[_ngcontent-%COMP%]   .search-wrap[_ngcontent-%COMP%]   .clear-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: var(--text-3);\n  cursor: pointer;\n  padding: 0;\n  display: flex;\n  align-items: center;\n  transition: var(--t);\n}\n.filters-row[_ngcontent-%COMP%]   .search-wrap[_ngcontent-%COMP%]   .clear-btn[_ngcontent-%COMP%]:hover {\n  color: var(--danger);\n}\n.filters-row[_ngcontent-%COMP%]   .filter-chips[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.filters-row[_ngcontent-%COMP%]   .fchip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 7px 16px;\n  border-radius: 30px;\n  border: 1px solid var(--border);\n  background: var(--card);\n  color: var(--text-2);\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n  transition: var(--t);\n}\n.filters-row[_ngcontent-%COMP%]   .fchip[_ngcontent-%COMP%]:hover {\n  border-color: var(--accent);\n  color: var(--primary);\n  background: var(--accent-light);\n}\n.filters-row[_ngcontent-%COMP%]   .fchip.active[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  border-color: var(--primary);\n  box-shadow: 0 2px 6px rgba(20, 54, 45, 0.2);\n}\n.filters-row[_ngcontent-%COMP%]   .fchip.fchip-sm[_ngcontent-%COMP%] {\n  font-size: 12px;\n  padding: 5px 12px;\n}\n.filters-row[_ngcontent-%COMP%]   .fchip.fchip-pending.active[_ngcontent-%COMP%] {\n  background: var(--warning);\n  border-color: var(--warning);\n}\n.filters-row[_ngcontent-%COMP%]   .fchip.fchip-approved.active[_ngcontent-%COMP%] {\n  background: var(--success);\n  border-color: var(--success);\n}\n.filters-row[_ngcontent-%COMP%]   .fchip.fchip-rejected.active[_ngcontent-%COMP%] {\n  background: var(--danger);\n  border-color: var(--danger);\n}\n.result-meta[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-3);\n  margin-bottom: 16px;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-wrap: wrap;\n  padding: 8px 0;\n}\n.result-meta[_ngcontent-%COMP%]   .clear-all[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: var(--accent);\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: var(--t);\n  padding: 0;\n}\n.result-meta[_ngcontent-%COMP%]   .clear-all[_ngcontent-%COMP%]:hover {\n  color: var(--primary);\n  text-decoration: underline;\n}\n.activity-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.activity-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 18px 24px;\n  display: flex;\n  align-items: flex-start;\n  gap: 16px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  cursor: pointer;\n}\n.activity-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.activity-card[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}\n.activity-card[_ngcontent-%COMP%]   .ac-icon[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 20px;\n  flex-shrink: 0;\n}\n.activity-card[_ngcontent-%COMP%]   .ac-icon.icon-event[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  color: var(--accent);\n}\n.activity-card[_ngcontent-%COMP%]   .ac-icon.icon-approved[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.activity-card[_ngcontent-%COMP%]   .ac-icon.icon-pending[_ngcontent-%COMP%] {\n  background: #FFFBEB;\n  color: var(--warning);\n}\n.activity-card[_ngcontent-%COMP%]   .ac-icon.icon-rejected[_ngcontent-%COMP%] {\n  background: #FEF2F2;\n  color: var(--danger);\n}\n.activity-card[_ngcontent-%COMP%]   .ac-body[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.activity-card[_ngcontent-%COMP%]   .ac-title-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 8px;\n  flex-wrap: wrap;\n}\n.activity-card[_ngcontent-%COMP%]   .ac-title-row[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 700;\n  color: var(--text);\n  margin: 0;\n  flex: 1;\n}\n.activity-card[_ngcontent-%COMP%]   .ac-badges[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n  flex-shrink: 0;\n}\n.activity-card[_ngcontent-%COMP%]   .source-badge[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  padding: 3px 10px;\n  border-radius: 30px;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.activity-card[_ngcontent-%COMP%]   .source-badge.badge-event[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  color: var(--accent);\n}\n.activity-card[_ngcontent-%COMP%]   .source-badge.badge-sub[_ngcontent-%COMP%] {\n  background: #EFF6FF;\n  color: #1D4ED8;\n}\n.activity-card[_ngcontent-%COMP%]   .status-badge[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  padding: 3px 10px;\n  border-radius: 30px;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.activity-card[_ngcontent-%COMP%]   .status-badge.badge-pending[_ngcontent-%COMP%] {\n  background: #FFFBEB;\n  color: var(--warning);\n}\n.activity-card[_ngcontent-%COMP%]   .status-badge.badge-approved[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.activity-card[_ngcontent-%COMP%]   .status-badge.badge-rejected[_ngcontent-%COMP%] {\n  background: #FEF2F2;\n  color: var(--danger);\n}\n.activity-card[_ngcontent-%COMP%]   .ac-meta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  flex-wrap: wrap;\n  font-size: 12px;\n  color: var(--text-3);\n}\n.activity-card[_ngcontent-%COMP%]   .ac-meta[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.activity-card[_ngcontent-%COMP%]   .ac-meta[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--accent);\n}\n.activity-card[_ngcontent-%COMP%]   .ac-units[_ngcontent-%COMP%] {\n  text-align: right;\n  flex-shrink: 0;\n  min-width: 64px;\n}\n.activity-card[_ngcontent-%COMP%]   .ac-units[_ngcontent-%COMP%]   .units-value[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--text);\n}\n.activity-card[_ngcontent-%COMP%]   .ac-units[_ngcontent-%COMP%]   .units-label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 10px;\n  color: var(--text-3);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.activity-card[_ngcontent-%COMP%]   .ac-units.units-earned[_ngcontent-%COMP%]   .units-value[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.activity-card[_ngcontent-%COMP%]   .ac-units.units-pending[_ngcontent-%COMP%]   .units-value[_ngcontent-%COMP%] {\n  color: var(--warning);\n}\n.activity-card[_ngcontent-%COMP%]   .ac-units.units-rejected[_ngcontent-%COMP%]   .units-value[_ngcontent-%COMP%] {\n  color: var(--danger);\n  text-decoration: line-through;\n}\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 64px 24px;\n  background: var(--card);\n  border-radius: var(--r-lg);\n  border: 1px solid var(--border);\n  box-shadow: var(--shadow-sm);\n}\n.empty-state[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 56px;\n  color: var(--text-3);\n  display: block;\n  margin-bottom: 16px;\n  opacity: 0.6;\n}\n.empty-state[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 700;\n  color: var(--text);\n  margin: 0 0 8px;\n}\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--text-3);\n  margin: 0 auto 20px;\n  max-width: 360px;\n}\n.empty-state[_ngcontent-%COMP%]   .btn-outline[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 9px 18px;\n  background: transparent;\n  border: 1px solid var(--primary);\n  color: var(--primary);\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: var(--t);\n  text-decoration: none;\n}\n.empty-state[_ngcontent-%COMP%]   .btn-outline[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  transform: translateY(-1px);\n}\n.empty-state[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  border: none;\n  padding: 10px 20px;\n  border-radius: 10px;\n  font-weight: 600;\n  font-size: 13px;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  transition: var(--t);\n  text-decoration: none;\n  box-shadow: var(--shadow-sm);\n}\n.empty-state[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n@keyframes _ngcontent-%COMP%_spin {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=cpd-activity-history.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CpdActivityHistoryComponent, [{
    type: Component,
    args: [{ selector: "app-cpd-activity-history", standalone: true, imports: [CommonModule, FormsModule, RouterModule], template: `<div class="history-container">

  <!-- Page Header -->
  <div class="page-header">
    <div class="ph-left">
      <a class="btn-back" routerLink="/member/cpd">
        <i class="bi bi-arrow-left"></i>
      </a>
      <div class="ph-icon"><i class="bi bi-list-check"></i></div>
      <div>
        <h1>Activity History</h1>
        <p>All CPD activities \u2014 event participations &amp; credit requests</p>
      </div>
    </div>
    <div class="ph-right">
      <a routerLink="/member/cpd" [queryParams]="{tab:'request'}" class="btn-primary">
        <i class="bi bi-plus-lg"></i> Request Credit
      </a>
    </div>
  </div>

  <!-- Loading -->
  <div *ngIf="isLoading" class="loading-state">
    <i class="bi bi-arrow-repeat spin"></i> Loading activities\u2026
  </div>

  <ng-container *ngIf="!isLoading">

    <!-- Compliance Banner -->
    <div class="compliance-banner" [class.met]="remaining === 0" [class.short]="remaining > 0">
      <div class="cb-left">
        <div class="cb-ring">
          <svg viewBox="0 0 80 80">
            <circle class="cb-track" cx="40" cy="40" r="34"/>
            <circle class="cb-fill" cx="40" cy="40" r="34"
                    [style.strokeDashoffset]="213.6 - (213.6 * percentComplete / 100)"/>
          </svg>
          <div class="cb-ring-inner">
            <strong>{{ compliance }}%</strong>
          </div>
        </div>
        <div class="cb-info">
          <h3>CPD Compliance Progress</h3>
          <p>PRC 3-year requirement \xB7 2024\u20132026</p>
          <div class="cb-bar-outer">
            <div class="cb-bar-fill" [style.width.%]="percentComplete"></div>
          </div>
          <div class="cb-bar-labels">
            <span>0 units</span>
            <span>{{ required }} required</span>
          </div>
        </div>
      </div>
      <div class="cb-stats">
        <div class="cb-stat">
          <span class="cs-value">{{ totalEarned }}</span>
          <span class="cs-label">Earned</span>
        </div>
        <div class="cb-divider"></div>
        <div class="cb-stat">
          <span class="cs-value">{{ required }}</span>
          <span class="cs-label">Required</span>
        </div>
        <div class="cb-divider"></div>
        <div class="cb-stat" [class.cs-warn]="remaining > 0" [class.cs-good]="remaining === 0">
          <span class="cs-value">{{ remaining }}</span>
          <span class="cs-label">Remaining</span>
        </div>
      </div>
    </div>

    <!-- Filters -->
    <div class="filters-row">
      <div class="search-wrap">
        <i class="bi bi-search"></i>
        <input type="text" placeholder="Search activities\u2026" [(ngModel)]="searchTerm">
        <button class="clear-btn" *ngIf="searchTerm" (click)="searchTerm = ''">
          <i class="bi bi-x"></i>
        </button>
      </div>
      <div class="filter-chips">
        <button class="fchip" [class.active]="sourceFilter === 'all'" (click)="sourceFilter = 'all'">All</button>
        <button class="fchip" [class.active]="sourceFilter === 'participation'" (click)="sourceFilter = 'participation'">
          <i class="bi bi-calendar-event"></i> Events
        </button>
        <button class="fchip" [class.active]="sourceFilter === 'submission'" (click)="sourceFilter = 'submission'">
          <i class="bi bi-send"></i> Submissions
        </button>
      </div>
      <div class="filter-chips" *ngIf="sourceFilter === 'submission'">
        <button class="fchip fchip-sm" [class.active]="statusFilter === 'all'" (click)="statusFilter = 'all'">All Status</button>
        <button class="fchip fchip-sm fchip-pending" [class.active]="statusFilter === 'pending'" (click)="statusFilter = 'pending'">Pending</button>
        <button class="fchip fchip-sm fchip-approved" [class.active]="statusFilter === 'approved'" (click)="statusFilter = 'approved'">Approved</button>
        <button class="fchip fchip-sm fchip-rejected" [class.active]="statusFilter === 'rejected'" (click)="statusFilter = 'rejected'">Rejected</button>
      </div>
    </div>

    <!-- Results Count -->
    <div class="result-meta" *ngIf="filteredItems.length !== historyItems.length">
      <i class="bi bi-funnel-fill"></i>
      Showing {{ filteredItems.length }} of {{ historyItems.length }} activities
      <button class="clear-all" (click)="clearFilters()">Clear filters</button>
    </div>

    <!-- Activity List -->
    <div class="activity-list" *ngIf="filteredItems.length > 0">
      <div class="activity-card" *ngFor="let item of filteredItems" (click)="viewDetail(item)" style="cursor:pointer;" role="button" tabindex="0" (keydown.enter)="viewDetail(item)">
        <div class="ac-icon" [ngClass]="getItemIconClass(item)">
          <i class="bi" [ngClass]="getItemIcon(item)"></i>
        </div>
        <div class="ac-body">
          <div class="ac-title-row">
            <h4>{{ item.title }}</h4>
            <div class="ac-badges">
              <span class="source-badge" [class.badge-event]="item.source === 'participation'"
                    [class.badge-sub]="item.source === 'submission'">
                {{ item.source === 'participation' ? 'Event' : 'Submission' }}
              </span>
              <span class="status-badge"
                    *ngIf="item.source === 'submission'"
                    [class.badge-pending]="item.request_status === 'pending'"
                    [class.badge-approved]="item.request_status === 'approved'"
                    [class.badge-rejected]="item.request_status === 'rejected'">
                {{ item.request_status | titlecase }}
              </span>
            </div>
          </div>
          <div class="ac-meta">
            <span *ngIf="item.provider">
              <i class="bi bi-building"></i> {{ item.provider }}
            </span>
            <span *ngIf="item.category && item.source === 'submission'">
              <i class="bi bi-tag"></i> {{ item.category }}
            </span>
            <span>
              <i class="bi bi-calendar3"></i> {{ item.activity_date | date:'MMM d, y' }}
            </span>
          </div>
        </div>
        <div class="ac-units" [class.units-earned]="item.source === 'participation' || item.request_status === 'approved'"
                              [class.units-pending]="item.source === 'submission' && item.request_status === 'pending'"
                              [class.units-rejected]="item.request_status === 'rejected'">
          <span class="units-value">
            <ng-container *ngIf="item.request_status !== 'rejected'">+{{ item.units }}</ng-container>
            <ng-container *ngIf="item.request_status === 'rejected'">{{ item.units }}</ng-container>
          </span>
          <span class="units-label">units</span>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div class="empty-state" *ngIf="filteredItems.length === 0 && historyItems.length > 0">
      <i class="bi bi-search"></i>
      <h4>No activities match your filters</h4>
      <p>Try adjusting your search or filter criteria.</p>
      <button class="btn-outline" (click)="clearFilters()">Clear All Filters</button>
    </div>

    <div class="empty-state" *ngIf="historyItems.length === 0">
      <i class="bi bi-journal-x"></i>
      <h4>No activities yet</h4>
      <p>Attend PMS events or submit external CPD credits to see your history here.</p>
      <a routerLink="/member/cpd" [queryParams]="{tab:'request'}" class="btn-primary">
        <i class="bi bi-plus-lg"></i> Request CPD Credit
      </a>
    </div>

  </ng-container>
</div>
`, styles: ['/* src/app/pages/cpd-activity-history/cpd-activity-history.component.scss */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #E2E8E6;\n  --text: #0F2018;\n  --text-2: #4B5C55;\n  --text-3: #7B9085;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.history-container {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  box-sizing: border-box;\n}\n@media (min-width: 1600px) {\n  .history-container {\n    padding: 32px 48px;\n  }\n}\n@media (max-width: 1024px) {\n  .history-container {\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 768px) {\n  .history-container {\n    padding: 16px;\n  }\n}\n.page-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  margin-bottom: 28px;\n  flex-wrap: wrap;\n}\n.page-header .ph-left {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.page-header .btn-back {\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  background: var(--accent-light);\n  border: 1px solid var(--border);\n  color: var(--primary);\n  font-size: 20px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: var(--t);\n  flex-shrink: 0;\n  text-decoration: none;\n}\n.page-header .btn-back:hover {\n  background: var(--accent);\n  color: white;\n  border-color: var(--accent);\n  transform: translateX(-2px);\n}\n.page-header .ph-icon {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 24px;\n  flex-shrink: 0;\n  box-shadow: 0 4px 12px rgba(20, 54, 45, 0.25);\n}\n.page-header h1 {\n  font-size: 24px;\n  font-weight: 700;\n  color: var(--text);\n  margin: 0 0 2px;\n}\n.page-header p {\n  font-size: 13px;\n  color: var(--text-3);\n  margin: 0;\n}\n.page-header .ph-right .btn-primary {\n  background: var(--primary);\n  color: white;\n  border: none;\n  padding: 10px 20px;\n  border-radius: 10px;\n  font-weight: 600;\n  font-size: 13px;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  text-decoration: none;\n}\n.page-header .ph-right .btn-primary:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.loading-state {\n  text-align: center;\n  padding: 80px 20px;\n  color: var(--text-3);\n  font-size: 14px;\n}\n.loading-state i {\n  font-size: 32px;\n  margin-bottom: 12px;\n  display: inline-block;\n  animation: spin 0.8s linear infinite;\n}\n.compliance-banner {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-xl);\n  padding: 24px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 24px;\n  margin-bottom: 28px;\n  flex-wrap: wrap;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.compliance-banner:hover {\n  box-shadow: var(--shadow-md);\n}\n.compliance-banner.met {\n  border-left: 4px solid var(--success);\n}\n.compliance-banner.short {\n  border-left: 4px solid var(--warning);\n}\n.compliance-banner .cb-left {\n  display: flex;\n  align-items: center;\n  gap: 24px;\n  flex: 1;\n}\n.compliance-banner .cb-ring {\n  position: relative;\n  width: 80px;\n  height: 80px;\n  flex-shrink: 0;\n}\n.compliance-banner .cb-ring svg {\n  width: 100%;\n  height: 100%;\n  transform: rotate(-90deg);\n}\n.compliance-banner .cb-ring .cb-track {\n  fill: none;\n  stroke: var(--border);\n  stroke-width: 8;\n}\n.compliance-banner .cb-ring .cb-fill {\n  fill: none;\n  stroke: var(--accent);\n  stroke-width: 8;\n  stroke-linecap: round;\n  stroke-dasharray: 213.6;\n  transition: stroke-dashoffset 0.8s ease;\n}\n.compliance-banner .cb-ring .cb-ring-inner {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.compliance-banner .cb-ring .cb-ring-inner strong {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text);\n}\n.compliance-banner .cb-info {\n  flex: 1;\n}\n.compliance-banner .cb-info h3 {\n  font-size: 16px;\n  font-weight: 700;\n  color: var(--text);\n  margin: 0 0 4px;\n}\n.compliance-banner .cb-info p {\n  font-size: 12px;\n  color: var(--text-3);\n  margin: 0 0 12px;\n}\n.compliance-banner .cb-info .cb-bar-outer {\n  height: 6px;\n  background: var(--border);\n  border-radius: 30px;\n  overflow: hidden;\n  margin-bottom: 6px;\n}\n.compliance-banner .cb-info .cb-bar-fill {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      var(--accent),\n      var(--primary));\n  border-radius: 30px;\n  transition: width 0.6s ease;\n}\n.compliance-banner .cb-info .cb-bar-labels {\n  display: flex;\n  justify-content: space-between;\n  font-size: 11px;\n  color: var(--text-3);\n}\n.compliance-banner .cb-stats {\n  display: flex;\n  align-items: center;\n  gap: 24px;\n  padding-left: 16px;\n  border-left: 1px solid var(--border);\n}\n.compliance-banner .cb-stat {\n  text-align: center;\n}\n.compliance-banner .cb-stat .cs-value {\n  display: block;\n  font-size: 28px;\n  font-weight: 800;\n  color: var(--text);\n  line-height: 1.2;\n}\n.compliance-banner .cb-stat .cs-label {\n  display: block;\n  font-size: 11px;\n  color: var(--text-3);\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  margin-top: 4px;\n}\n.compliance-banner .cb-stat.cs-warn .cs-value {\n  color: var(--warning);\n}\n.compliance-banner .cb-stat.cs-good .cs-value {\n  color: var(--success);\n}\n.compliance-banner .cb-divider {\n  width: 1px;\n  height: 40px;\n  background: var(--border);\n}\n.filters-row {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-bottom: 20px;\n  flex-wrap: wrap;\n}\n.filters-row .search-wrap {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 40px;\n  padding: 6px 16px;\n  flex: 1;\n  min-width: 220px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.filters-row .search-wrap:focus-within {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.filters-row .search-wrap i {\n  color: var(--text-3);\n  font-size: 14px;\n}\n.filters-row .search-wrap input {\n  border: none;\n  outline: none;\n  font-size: 14px;\n  color: var(--text);\n  background: transparent;\n  flex: 1;\n}\n.filters-row .search-wrap input::placeholder {\n  color: var(--text-3);\n}\n.filters-row .search-wrap .clear-btn {\n  background: none;\n  border: none;\n  color: var(--text-3);\n  cursor: pointer;\n  padding: 0;\n  display: flex;\n  align-items: center;\n  transition: var(--t);\n}\n.filters-row .search-wrap .clear-btn:hover {\n  color: var(--danger);\n}\n.filters-row .filter-chips {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.filters-row .fchip {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 7px 16px;\n  border-radius: 30px;\n  border: 1px solid var(--border);\n  background: var(--card);\n  color: var(--text-2);\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n  transition: var(--t);\n}\n.filters-row .fchip:hover {\n  border-color: var(--accent);\n  color: var(--primary);\n  background: var(--accent-light);\n}\n.filters-row .fchip.active {\n  background: var(--primary);\n  color: white;\n  border-color: var(--primary);\n  box-shadow: 0 2px 6px rgba(20, 54, 45, 0.2);\n}\n.filters-row .fchip.fchip-sm {\n  font-size: 12px;\n  padding: 5px 12px;\n}\n.filters-row .fchip.fchip-pending.active {\n  background: var(--warning);\n  border-color: var(--warning);\n}\n.filters-row .fchip.fchip-approved.active {\n  background: var(--success);\n  border-color: var(--success);\n}\n.filters-row .fchip.fchip-rejected.active {\n  background: var(--danger);\n  border-color: var(--danger);\n}\n.result-meta {\n  font-size: 13px;\n  color: var(--text-3);\n  margin-bottom: 16px;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-wrap: wrap;\n  padding: 8px 0;\n}\n.result-meta .clear-all {\n  background: none;\n  border: none;\n  color: var(--accent);\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: var(--t);\n  padding: 0;\n}\n.result-meta .clear-all:hover {\n  color: var(--primary);\n  text-decoration: underline;\n}\n.activity-list {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.activity-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 18px 24px;\n  display: flex;\n  align-items: flex-start;\n  gap: 16px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  cursor: pointer;\n}\n.activity-card:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.activity-card:active {\n  transform: translateY(0);\n}\n.activity-card .ac-icon {\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 20px;\n  flex-shrink: 0;\n}\n.activity-card .ac-icon.icon-event {\n  background: var(--accent-light);\n  color: var(--accent);\n}\n.activity-card .ac-icon.icon-approved {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.activity-card .ac-icon.icon-pending {\n  background: #FFFBEB;\n  color: var(--warning);\n}\n.activity-card .ac-icon.icon-rejected {\n  background: #FEF2F2;\n  color: var(--danger);\n}\n.activity-card .ac-body {\n  flex: 1;\n  min-width: 0;\n}\n.activity-card .ac-title-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 8px;\n  flex-wrap: wrap;\n}\n.activity-card .ac-title-row h4 {\n  font-size: 15px;\n  font-weight: 700;\n  color: var(--text);\n  margin: 0;\n  flex: 1;\n}\n.activity-card .ac-badges {\n  display: flex;\n  gap: 6px;\n  flex-shrink: 0;\n}\n.activity-card .source-badge {\n  font-size: 10px;\n  font-weight: 700;\n  padding: 3px 10px;\n  border-radius: 30px;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.activity-card .source-badge.badge-event {\n  background: var(--accent-light);\n  color: var(--accent);\n}\n.activity-card .source-badge.badge-sub {\n  background: #EFF6FF;\n  color: #1D4ED8;\n}\n.activity-card .status-badge {\n  font-size: 10px;\n  font-weight: 700;\n  padding: 3px 10px;\n  border-radius: 30px;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.activity-card .status-badge.badge-pending {\n  background: #FFFBEB;\n  color: var(--warning);\n}\n.activity-card .status-badge.badge-approved {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.activity-card .status-badge.badge-rejected {\n  background: #FEF2F2;\n  color: var(--danger);\n}\n.activity-card .ac-meta {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  flex-wrap: wrap;\n  font-size: 12px;\n  color: var(--text-3);\n}\n.activity-card .ac-meta span {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.activity-card .ac-meta i {\n  font-size: 11px;\n  color: var(--accent);\n}\n.activity-card .ac-units {\n  text-align: right;\n  flex-shrink: 0;\n  min-width: 64px;\n}\n.activity-card .ac-units .units-value {\n  display: block;\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--text);\n}\n.activity-card .ac-units .units-label {\n  display: block;\n  font-size: 10px;\n  color: var(--text-3);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.activity-card .ac-units.units-earned .units-value {\n  color: var(--success);\n}\n.activity-card .ac-units.units-pending .units-value {\n  color: var(--warning);\n}\n.activity-card .ac-units.units-rejected .units-value {\n  color: var(--danger);\n  text-decoration: line-through;\n}\n.empty-state {\n  text-align: center;\n  padding: 64px 24px;\n  background: var(--card);\n  border-radius: var(--r-lg);\n  border: 1px solid var(--border);\n  box-shadow: var(--shadow-sm);\n}\n.empty-state i {\n  font-size: 56px;\n  color: var(--text-3);\n  display: block;\n  margin-bottom: 16px;\n  opacity: 0.6;\n}\n.empty-state h4 {\n  font-size: 18px;\n  font-weight: 700;\n  color: var(--text);\n  margin: 0 0 8px;\n}\n.empty-state p {\n  font-size: 14px;\n  color: var(--text-3);\n  margin: 0 auto 20px;\n  max-width: 360px;\n}\n.empty-state .btn-outline {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 9px 18px;\n  background: transparent;\n  border: 1px solid var(--primary);\n  color: var(--primary);\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: var(--t);\n  text-decoration: none;\n}\n.empty-state .btn-outline:hover {\n  background: var(--accent-light);\n  transform: translateY(-1px);\n}\n.empty-state .btn-primary {\n  background: var(--primary);\n  color: white;\n  border: none;\n  padding: 10px 20px;\n  border-radius: 10px;\n  font-weight: 600;\n  font-size: 13px;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  transition: var(--t);\n  text-decoration: none;\n  box-shadow: var(--shadow-sm);\n}\n.empty-state .btn-primary:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n@keyframes spin {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=cpd-activity-history.component.css.map */\n'] }]
  }], () => [{ type: CpdService }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CpdActivityHistoryComponent, { className: "CpdActivityHistoryComponent", filePath: "app/pages/cpd-activity-history/cpd-activity-history.component.ts", lineNumber: 16 });
})();

// src/app/pages/cpd-submissions/cpd-submissions.component.ts
var _c04 = (a0, a1, a2) => ({ "bi-hourglass-split": a0, "bi-patch-check-fill": a1, "bi-x-circle-fill": a2 });
function CpdSubmissionsComponent_a_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 16);
    \u0275\u0275element(1, "i", 17);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const n_r1 = ctx.$implicit;
    \u0275\u0275classProp("active", n_r1.active);
    \u0275\u0275property("routerLink", n_r1.route);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", n_r1.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(n_r1.label);
  }
}
function CpdSubmissionsComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "div", 19)(2, "div", 20);
    \u0275\u0275element(3, "i", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 22)(5, "div", 23);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 24);
    \u0275\u0275text(8, "Pending Review");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 25)(10, "div", 20);
    \u0275\u0275element(11, "i", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 22)(13, "div", 23);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 24);
    \u0275\u0275text(16, "Approved");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 27)(18, "div", 20);
    \u0275\u0275element(19, "i", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 22)(21, "div", 23);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 24);
    \u0275\u0275text(24, "Rejected");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "div", 29)(26, "div", 20);
    \u0275\u0275element(27, "i", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "div", 22)(29, "div", 23);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "div", 24);
    \u0275\u0275text(32, "Units Credited");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.pendingCount);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.approvedCount);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.rejectedCount);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.approvedUnits);
  }
}
function CpdSubmissionsComponent_div_16_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 33);
    \u0275\u0275listener("click", function CpdSubmissionsComponent_div_16_button_1_Template_button_click_0_listener() {
      const tab_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.statusFilter = tab_r4.key);
    });
    \u0275\u0275element(1, "i", 17);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tab_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", ctx_r1.statusFilter === tab_r4.key);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", tab_r4.icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", tab_r4.label, " ");
  }
}
function CpdSubmissionsComponent_div_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275template(1, CpdSubmissionsComponent_div_16_button_1_Template, 3, 4, "button", 32);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.tabs);
  }
}
function CpdSubmissionsComponent_div_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34);
    \u0275\u0275element(1, "div", 35);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Loading submissions\u2026");
    \u0275\u0275elementEnd()();
  }
}
function CpdSubmissionsComponent_div_18_div_1_span_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 56);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const sub_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", sub_r6.provider, "");
  }
}
function CpdSubmissionsComponent_div_18_div_1_span_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 57);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const sub_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", sub_r6.category, "");
  }
}
function CpdSubmissionsComponent_div_18_div_1_span_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 58);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const sub_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatDate(sub_r6.activity_date), "");
  }
}
function CpdSubmissionsComponent_div_18_div_1_div_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 59);
    \u0275\u0275element(1, "i", 60);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const sub_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(sub_r6.notes);
  }
}
function CpdSubmissionsComponent_div_18_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 39);
    \u0275\u0275listener("click", function CpdSubmissionsComponent_div_18_div_1_Template_div_click_0_listener() {
      const sub_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openDetail(sub_r6));
    });
    \u0275\u0275element(1, "div", 40);
    \u0275\u0275elementStart(2, "div", 41)(3, "div", 42)(4, "div", 43);
    \u0275\u0275element(5, "i", 17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 44)(7, "div", 45)(8, "h3", 46);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 47);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "titlecase");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 48);
    \u0275\u0275template(14, CpdSubmissionsComponent_div_18_div_1_span_14_Template, 3, 1, "span", 49)(15, CpdSubmissionsComponent_div_18_div_1_span_15_Template, 3, 1, "span", 49)(16, CpdSubmissionsComponent_div_18_div_1_span_16_Template, 3, 1, "span", 49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 50)(18, "span", 51);
    \u0275\u0275element(19, "i", 30);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span", 52);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "button", 53);
    \u0275\u0275element(24, "i", 54);
    \u0275\u0275text(25, " View");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(26, CpdSubmissionsComponent_div_18_div_1_div_26_Template, 4, 1, "div", 55);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const sub_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", "ribbon-" + sub_r6.status);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", "si-" + sub_r6.status);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(15, _c04, sub_r6.status === "pending", sub_r6.status === "approved", sub_r6.status === "rejected"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(sub_r6.title);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", "badge-" + sub_r6.status);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 13, sub_r6.status), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", sub_r6.provider);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", sub_r6.category);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", sub_r6.activity_date);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" ", sub_r6.units, " CPD Unit", sub_r6.units !== 1 ? "s" : "", "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Submitted ", ctx_r1.formatDate(sub_r6.created_at), "");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", sub_r6.status === "rejected" && sub_r6.notes);
  }
}
function CpdSubmissionsComponent_div_18_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 61);
    \u0275\u0275element(1, "i", 62);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "a", 63);
    \u0275\u0275element(5, "i", 64);
    \u0275\u0275text(6, " Submit a CPD Credit ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("No ", ctx_r1.statusFilter === "all" ? "" : ctx_r1.statusFilter + " ", "submissions found");
  }
}
function CpdSubmissionsComponent_div_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275template(1, CpdSubmissionsComponent_div_18_div_1_Template, 27, 19, "div", 37)(2, CpdSubmissionsComponent_div_18_div_2_Template, 7, 1, "div", 38);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.filtered);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.filtered.length === 0);
  }
}
function CpdSubmissionsComponent_div_19_small_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1, "\u2014 Under review by the CPD committee");
    \u0275\u0275elementEnd();
  }
}
function CpdSubmissionsComponent_div_19_small_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1, "\u2014 CPD units have been credited to your record");
    \u0275\u0275elementEnd();
  }
}
function CpdSubmissionsComponent_div_19_small_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1, "\u2014 See notes below for reason");
    \u0275\u0275elementEnd();
  }
}
function CpdSubmissionsComponent_div_19_div_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 84)(1, "h4");
    \u0275\u0275element(2, "i", 85);
    \u0275\u0275text(3, " Committee Notes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedItem.notes);
  }
}
function CpdSubmissionsComponent_div_19_div_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 86)(1, "div", 87);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 88);
    \u0275\u0275text(4, "CPD Units Credited to Your Record");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("+", ctx_r1.selectedItem.units, "");
  }
}
function CpdSubmissionsComponent_div_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 65);
    \u0275\u0275listener("click", function CpdSubmissionsComponent_div_19_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDetail());
    });
    \u0275\u0275elementStart(1, "div", 66);
    \u0275\u0275listener("click", function CpdSubmissionsComponent_div_19_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r7);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 67)(3, "h3");
    \u0275\u0275element(4, "i", 68);
    \u0275\u0275text(5, " Submission Detail");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 69);
    \u0275\u0275listener("click", function CpdSubmissionsComponent_div_19_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDetail());
    });
    \u0275\u0275element(7, "i", 70);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 71)(9, "div", 72);
    \u0275\u0275element(10, "i", 17);
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, CpdSubmissionsComponent_div_19_small_14_Template, 2, 0, "small", 49)(15, CpdSubmissionsComponent_div_19_small_15_Template, 2, 0, "small", 49)(16, CpdSubmissionsComponent_div_19_small_16_Template, 2, 0, "small", 49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "h2", 73);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 74)(20, "div", 75);
    \u0275\u0275element(21, "i", 56);
    \u0275\u0275elementStart(22, "div")(23, "label");
    \u0275\u0275text(24, "Provider");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span");
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "div", 75);
    \u0275\u0275element(28, "i", 76);
    \u0275\u0275elementStart(29, "div")(30, "label");
    \u0275\u0275text(31, "Category");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "span");
    \u0275\u0275text(33);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(34, "div", 75);
    \u0275\u0275element(35, "i", 58);
    \u0275\u0275elementStart(36, "div")(37, "label");
    \u0275\u0275text(38, "Activity Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "span");
    \u0275\u0275text(40);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(41, "div", 75);
    \u0275\u0275element(42, "i", 30);
    \u0275\u0275elementStart(43, "div")(44, "label");
    \u0275\u0275text(45, "CPD Units");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "span");
    \u0275\u0275text(47);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(48, "div", 75);
    \u0275\u0275element(49, "i", 77);
    \u0275\u0275elementStart(50, "div")(51, "label");
    \u0275\u0275text(52, "Date Submitted");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "span");
    \u0275\u0275text(54);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(55, CpdSubmissionsComponent_div_19_div_55_Template, 6, 1, "div", 78)(56, CpdSubmissionsComponent_div_19_div_56_Template, 5, 1, "div", 79);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "div", 80)(58, "button", 81);
    \u0275\u0275listener("click", function CpdSubmissionsComponent_div_19_Template_button_click_58_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDetail());
    });
    \u0275\u0275text(59, "Close");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "a", 82);
    \u0275\u0275element(61, "i", 83);
    \u0275\u0275text(62, " View CPD Progress ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275property("ngClass", "banner-" + ctx_r1.selectedItem.status);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(16, _c04, ctx_r1.selectedItem.status === "pending", ctx_r1.selectedItem.status === "approved", ctx_r1.selectedItem.status === "rejected"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 14, ctx_r1.selectedItem.status));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.selectedItem.status === "pending");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectedItem.status === "approved");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectedItem.status === "rejected");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.selectedItem.title);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.selectedItem.provider || "\u2014");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.selectedItem.category || "\u2014");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.formatDate(ctx_r1.selectedItem.activity_date));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.selectedItem.units);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.formatDate(ctx_r1.selectedItem.created_at));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectedItem.notes);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectedItem.status === "approved");
  }
}
var CpdSubmissionsComponent = class _CpdSubmissionsComponent {
  cpdService;
  isLoading = true;
  submissions = [];
  statusFilter = "all";
  selectedItem = null;
  tabs = [
    { key: "all", label: "All", icon: "bi-list-ul" },
    { key: "pending", label: "Pending", icon: "bi-hourglass-split" },
    { key: "approved", label: "Approved", icon: "bi-patch-check-fill" },
    { key: "rejected", label: "Rejected", icon: "bi-x-circle-fill" }
  ];
  navLinks = [
    { label: "CPD Progress", icon: "bi-graph-up-arrow", route: "/member/cpd" },
    { label: "My Submissions", icon: "bi-send-check-fill", route: "/member/cpd", active: true },
    { label: "Events", icon: "bi-calendar-event", route: "/member/events" },
    { label: "Certificates", icon: "bi-award-fill", route: "/member/certificates" },
    { label: "CPD Guidelines", icon: "bi-journal-bookmark", route: "/member/cpd-guidelines" }
  ];
  constructor(cpdService) {
    this.cpdService = cpdService;
  }
  ngOnInit() {
    this.cpdService.getMySubmissions().subscribe({
      next: (res) => {
        this.submissions = res.data;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }
  get filtered() {
    if (this.statusFilter === "all")
      return this.submissions;
    return this.submissions.filter((s) => s.status === this.statusFilter);
  }
  get pendingCount() {
    return this.submissions.filter((s) => s.status === "pending").length;
  }
  get approvedCount() {
    return this.submissions.filter((s) => s.status === "approved").length;
  }
  get rejectedCount() {
    return this.submissions.filter((s) => s.status === "rejected").length;
  }
  get approvedUnits() {
    return this.submissions.filter((s) => s.status === "approved").reduce((sum, s) => sum + s.units, 0);
  }
  openDetail(item) {
    this.selectedItem = item;
  }
  closeDetail() {
    this.selectedItem = null;
  }
  formatDate(dateStr) {
    if (!dateStr)
      return "\u2014";
    return new Date(dateStr).toLocaleDateString("en-PH", { year: "numeric", month: "long", day: "numeric" });
  }
  static \u0275fac = function CpdSubmissionsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CpdSubmissionsComponent)(\u0275\u0275directiveInject(CpdService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CpdSubmissionsComponent, selectors: [["app-cpd-submissions"]], decls: 20, vars: 6, consts: [[1, "subs-page"], [1, "cpd-hub-nav"], ["class", "hub-nav-card", 3, "routerLink", "active", 4, "ngFor", "ngForOf"], [1, "page-header"], [1, "ph-left"], [1, "ph-icon"], [1, "bi", "bi-send-check-fill"], [1, "ph-title"], [1, "ph-sub"], ["routerLink", "/member/cpd", 1, "btn-back"], [1, "bi", "bi-arrow-left-circle"], ["class", "summary-row", 4, "ngIf"], ["class", "tab-bar", 4, "ngIf"], ["class", "loading-state", 4, "ngIf"], ["class", "subs-list", 4, "ngIf"], ["class", "modal-backdrop", 3, "click", 4, "ngIf"], [1, "hub-nav-card", 3, "routerLink"], [1, "bi", 3, "ngClass"], [1, "summary-row"], [1, "sum-chip", "chip-pending"], [1, "sc-icon"], [1, "bi", "bi-hourglass-split"], [1, "sc-body"], [1, "sc-val"], [1, "sc-lbl"], [1, "sum-chip", "chip-approved"], [1, "bi", "bi-patch-check-fill"], [1, "sum-chip", "chip-rejected"], [1, "bi", "bi-x-circle-fill"], [1, "sum-chip", "chip-units"], [1, "bi", "bi-mortarboard-fill"], [1, "tab-bar"], ["class", "tab-btn", 3, "active", "click", 4, "ngFor", "ngForOf"], [1, "tab-btn", 3, "click"], [1, "loading-state"], [1, "spinner"], [1, "subs-list"], ["class", "sub-card", 3, "click", 4, "ngFor", "ngForOf"], ["class", "empty-state", 4, "ngIf"], [1, "sub-card", 3, "click"], [1, "status-ribbon", 3, "ngClass"], [1, "sub-card-inner"], [1, "sub-left"], [1, "status-icon-wrap", 3, "ngClass"], [1, "sub-body"], [1, "sub-top-row"], [1, "sub-title"], [1, "status-badge", 3, "ngClass"], [1, "sub-meta-row"], [4, "ngIf"], [1, "sub-footer-row"], [1, "units-badge"], [1, "sub-date"], [1, "view-btn"], [1, "bi", "bi-eye"], ["class", "rejection-note", 4, "ngIf"], [1, "bi", "bi-building"], [1, "bi", "bi-tag"], [1, "bi", "bi-calendar3"], [1, "rejection-note"], [1, "bi", "bi-info-circle-fill"], [1, "empty-state"], [1, "bi", "bi-inbox"], ["routerLink", "/member/cpd", 1, "btn-go-cpd"], [1, "bi", "bi-plus-circle"], [1, "modal-backdrop", 3, "click"], [1, "detail-modal", 3, "click"], [1, "dm-header"], [1, "bi", "bi-file-earmark-text"], [1, "close-btn", 3, "click"], [1, "bi", "bi-x-lg"], [1, "dm-body"], [1, "dm-status-banner", 3, "ngClass"], [1, "dm-title"], [1, "dm-grid"], [1, "dm-item"], [1, "bi", "bi-tag-fill"], [1, "bi", "bi-send"], ["class", "dm-notes", 4, "ngIf"], ["class", "dm-approved-box", 4, "ngIf"], [1, "dm-footer"], [1, "btn-outline", 3, "click"], ["routerLink", "/member/cpd", 1, "btn-primary"], [1, "bi", "bi-graph-up-arrow"], [1, "dm-notes"], [1, "bi", "bi-chat-left-text-fill"], [1, "dm-approved-box"], [1, "dab-val"], [1, "dab-lbl"]], template: function CpdSubmissionsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "nav", 1);
      \u0275\u0275template(2, CpdSubmissionsComponent_a_2_Template, 4, 5, "a", 2);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "div", 3)(4, "div", 4)(5, "div", 5);
      \u0275\u0275element(6, "i", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div")(8, "h1", 7);
      \u0275\u0275text(9, "CPD Submission Tracker");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "p", 8);
      \u0275\u0275text(11, "Track external CPD credit requests and their approval status");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(12, "a", 9);
      \u0275\u0275element(13, "i", 10);
      \u0275\u0275text(14, " Submit New Credit ");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(15, CpdSubmissionsComponent_div_15_Template, 33, 4, "div", 11)(16, CpdSubmissionsComponent_div_16_Template, 2, 1, "div", 12)(17, CpdSubmissionsComponent_div_17_Template, 4, 0, "div", 13)(18, CpdSubmissionsComponent_div_18_Template, 3, 2, "div", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275template(19, CpdSubmissionsComponent_div_19_Template, 63, 20, "div", 15);
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.navLinks);
      \u0275\u0275advance(13);
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.selectedItem);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, TitleCasePipe, RouterModule, RouterLink], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.10);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.14);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.subs-page[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (max-width: 768px) {\n  .subs-page[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.cpd-hub-nav[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  margin-bottom: 28px;\n  flex-wrap: wrap;\n}\n.hub-nav-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 18px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 30px;\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-medium);\n  text-decoration: none;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.hub-nav-card[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--accent);\n}\n.hub-nav-card[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n}\n.hub-nav-card.active[_ngcontent-%COMP%] {\n  background: var(--primary);\n  border-color: var(--primary);\n  color: white;\n}\n.hub-nav-card.active[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: white;\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n}\n.page-header[_ngcontent-%COMP%]   .ph-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.page-header[_ngcontent-%COMP%]   .ph-icon[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 24px;\n  color: white;\n  flex-shrink: 0;\n  box-shadow: var(--shadow-sm);\n}\n.page-header[_ngcontent-%COMP%]   .ph-title[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n}\n.page-header[_ngcontent-%COMP%]   .ph-sub[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 3px 0 0;\n}\n.btn-back[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 20px;\n  background: var(--primary);\n  color: white;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  text-decoration: none;\n  transition: var(--t);\n  white-space: nowrap;\n  box-shadow: var(--shadow-sm);\n}\n.btn-back[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.summary-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 14px;\n  margin-bottom: 24px;\n}\n@media (max-width: 900px) {\n  .summary-row[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 500px) {\n  .summary-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n.sum-chip[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 16px;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.sum-chip[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.sum-chip[_ngcontent-%COMP%]   .sc-icon[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 20px;\n  flex-shrink: 0;\n}\n.sum-chip[_ngcontent-%COMP%]   .sc-val[_ngcontent-%COMP%] {\n  font-size: 26px;\n  font-weight: 800;\n  color: var(--text-dark);\n  line-height: 1;\n}\n.sum-chip[_ngcontent-%COMP%]   .sc-lbl[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--text-medium);\n  margin-top: 2px;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.sum-chip.chip-pending[_ngcontent-%COMP%]   .sc-icon[_ngcontent-%COMP%] {\n  background: #FEF9C3;\n  color: var(--warning);\n}\n.sum-chip.chip-approved[_ngcontent-%COMP%]   .sc-icon[_ngcontent-%COMP%] {\n  background: #F0FDF4;\n  color: var(--success);\n}\n.sum-chip.chip-rejected[_ngcontent-%COMP%]   .sc-icon[_ngcontent-%COMP%] {\n  background: #FEF2F2;\n  color: var(--danger);\n}\n.sum-chip.chip-units[_ngcontent-%COMP%]   .sc-icon[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  color: var(--primary);\n}\n.tab-bar[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  margin-bottom: 20px;\n  flex-wrap: wrap;\n}\n.tab-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 18px;\n  border: 1px solid var(--border);\n  border-radius: 30px;\n  background: var(--card);\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-medium);\n  cursor: pointer;\n  transition: var(--t);\n}\n.tab-btn.active[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  border-color: var(--primary);\n  box-shadow: 0 2px 8px rgba(20, 54, 45, 0.2);\n}\n.tab-btn[_ngcontent-%COMP%]:hover:not(.active) {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.loading-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 60px 20px;\n  color: var(--text-muted);\n}\n.loading-state[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border: 3px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n  margin: 0 auto 16px;\n}\n.loading-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n}\n.subs-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.sub-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  cursor: pointer;\n  transition: var(--t);\n  position: relative;\n}\n.sub-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: rgba(46, 125, 107, 0.3);\n}\n.status-ribbon[_ngcontent-%COMP%] {\n  height: 4px;\n}\n.status-ribbon.ribbon-pending[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #F59E0B,\n      #FCD34D);\n}\n.status-ribbon.ribbon-approved[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      var(--success),\n      #4ADE80);\n}\n.status-ribbon.ribbon-rejected[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      var(--danger),\n      #F87171);\n}\n.sub-card-inner[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  padding: 16px 20px;\n  align-items: flex-start;\n}\n.sub-left[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  padding-top: 2px;\n}\n.status-icon-wrap[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 20px;\n}\n.status-icon-wrap.si-pending[_ngcontent-%COMP%] {\n  background: #FEF9C3;\n  color: var(--warning);\n}\n.status-icon-wrap.si-approved[_ngcontent-%COMP%] {\n  background: #F0FDF4;\n  color: var(--success);\n}\n.status-icon-wrap.si-rejected[_ngcontent-%COMP%] {\n  background: #FEF2F2;\n  color: var(--danger);\n}\n.sub-body[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.sub-top-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 10px;\n  margin-bottom: 8px;\n}\n.sub-title[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n  line-height: 1.3;\n}\n.status-badge[_ngcontent-%COMP%] {\n  padding: 3px 10px;\n  border-radius: 30px;\n  font-size: 10px;\n  font-weight: 800;\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.status-badge.badge-pending[_ngcontent-%COMP%] {\n  background: #FEF9C3;\n  color: #92400E;\n}\n.status-badge.badge-approved[_ngcontent-%COMP%] {\n  background: #F0FDF4;\n  color: #15803D;\n}\n.status-badge.badge-rejected[_ngcontent-%COMP%] {\n  background: #FEF2F2;\n  color: #991B1B;\n}\n.sub-meta-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  flex-wrap: wrap;\n  margin-bottom: 10px;\n}\n.sub-meta-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n}\n.sub-meta-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 12px;\n}\n.sub-footer-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.units-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  background: var(--accent-light);\n  color: var(--primary);\n  padding: 3px 10px;\n  border-radius: 30px;\n  font-size: 11px;\n  font-weight: 800;\n}\n.units-badge[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 11px;\n}\n.sub-date[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--text-muted);\n  flex: 1;\n}\n.view-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 5px 12px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--text-medium);\n  cursor: pointer;\n  transition: var(--t);\n}\n.view-btn[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.rejection-note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  margin: 0 20px 14px;\n  background: #FEF2F2;\n  border: 1px solid #FECACA;\n  border-radius: 8px;\n  padding: 10px 14px;\n  font-size: 12px;\n  font-weight: 500;\n  color: #991B1B;\n}\n.rejection-note[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--danger);\n  flex-shrink: 0;\n  margin-top: 1px;\n}\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 60px 20px;\n  color: var(--text-muted);\n}\n.empty-state[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 48px;\n  display: block;\n  margin-bottom: 12px;\n  color: var(--border);\n}\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 500;\n  margin: 0 0 16px;\n}\n.btn-go-cpd[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 22px;\n  background: var(--primary);\n  color: white;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  text-decoration: none;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.btn-go-cpd[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.modal-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.6);\n  backdrop-filter: blur(4px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1500;\n  animation: _ngcontent-%COMP%_fadeIn 0.2s ease;\n}\n.detail-modal[_ngcontent-%COMP%] {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  width: 90%;\n  max-width: 560px;\n  box-shadow: var(--shadow-lg);\n  animation: _ngcontent-%COMP%_slideUp 0.25s ease;\n  overflow: hidden;\n}\n.dm-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 20px 24px;\n  border-bottom: 1px solid var(--border);\n  background:\n    linear-gradient(\n      90deg,\n      var(--bg) 0%,\n      var(--card) 100%);\n}\n.dm-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.dm-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n}\n.close-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 18px;\n  color: var(--text-muted);\n  cursor: pointer;\n  padding: 4px 8px;\n  border-radius: 6px;\n  transition: var(--t);\n}\n.close-btn[_ngcontent-%COMP%]:hover {\n  color: var(--danger);\n  background: #FEE2E2;\n}\n.dm-body[_ngcontent-%COMP%] {\n  padding: 20px 24px;\n  max-height: 65vh;\n  overflow-y: auto;\n}\n.dm-status-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 16px;\n  border-radius: 10px;\n  font-size: 14px;\n  font-weight: 800;\n  margin-bottom: 16px;\n}\n.dm-status-banner[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 12px;\n  opacity: 0.85;\n}\n.dm-status-banner.banner-pending[_ngcontent-%COMP%] {\n  background: #FEF9C3;\n  color: #92400E;\n}\n.dm-status-banner.banner-approved[_ngcontent-%COMP%] {\n  background: #F0FDF4;\n  color: #15803D;\n}\n.dm-status-banner.banner-rejected[_ngcontent-%COMP%] {\n  background: #FEF2F2;\n  color: #991B1B;\n}\n.dm-title[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 20px;\n  line-height: 1.3;\n}\n.dm-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 14px;\n}\n@media (max-width: 500px) {\n  .dm-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.dm-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n}\n.dm-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 18px;\n  color: var(--accent);\n  margin-top: 2px;\n  flex-shrink: 0;\n}\n.dm-item[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 10px;\n  font-weight: 800;\n  color: var(--text-medium);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  margin-bottom: 3px;\n}\n.dm-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--text-dark);\n}\n.dm-notes[_ngcontent-%COMP%] {\n  margin-top: 20px;\n  background: #FEF2F2;\n  border: 1px solid #FECACA;\n  border-radius: 10px;\n  padding: 14px 16px;\n}\n.dm-notes[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 800;\n  color: #991B1B;\n  margin: 0 0 8px;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.dm-notes[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: #7F1D1D;\n  margin: 0;\n  line-height: 1.6;\n}\n.dm-approved-box[_ngcontent-%COMP%] {\n  margin-top: 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 12px;\n  padding: 20px;\n  text-align: center;\n}\n.dm-approved-box[_ngcontent-%COMP%]   .dab-val[_ngcontent-%COMP%] {\n  font-size: 40px;\n  font-weight: 900;\n  color: white;\n}\n.dm-approved-box[_ngcontent-%COMP%]   .dab-lbl[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: rgba(255, 255, 255, 0.85);\n}\n.dm-footer[_ngcontent-%COMP%] {\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  justify-content: flex-end;\n  gap: 10px;\n  background: var(--bg);\n}\n.btn-outline[_ngcontent-%COMP%] {\n  padding: 9px 18px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-medium);\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-outline[_ngcontent-%COMP%]:hover {\n  border-color: var(--accent);\n  color: var(--primary);\n  background: var(--accent-light);\n}\n.btn-primary[_ngcontent-%COMP%] {\n  padding: 9px 18px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  text-decoration: none;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.btn-primary[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(24px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=cpd-submissions.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CpdSubmissionsComponent, [{
    type: Component,
    args: [{ selector: "app-cpd-submissions", standalone: true, imports: [CommonModule, RouterModule], template: `<div class="subs-page">

  <!-- \u2500\u2500 Hub Nav \u2500\u2500 -->
  <nav class="cpd-hub-nav">
    <a *ngFor="let n of navLinks"
       [routerLink]="n.route"
       class="hub-nav-card"
       [class.active]="n.active">
      <i class="bi" [ngClass]="n.icon"></i>
      <span>{{ n.label }}</span>
    </a>
  </nav>

  <!-- \u2500\u2500 Page Header \u2500\u2500 -->
  <div class="page-header">
    <div class="ph-left">
      <div class="ph-icon"><i class="bi bi-send-check-fill"></i></div>
      <div>
        <h1 class="ph-title">CPD Submission Tracker</h1>
        <p class="ph-sub">Track external CPD credit requests and their approval status</p>
      </div>
    </div>
    <a routerLink="/member/cpd" class="btn-back">
      <i class="bi bi-arrow-left-circle"></i> Submit New Credit
    </a>
  </div>

  <!-- \u2500\u2500 Summary Chips \u2500\u2500 -->
  <div class="summary-row" *ngIf="!isLoading">
    <div class="sum-chip chip-pending">
      <div class="sc-icon"><i class="bi bi-hourglass-split"></i></div>
      <div class="sc-body">
        <div class="sc-val">{{ pendingCount }}</div>
        <div class="sc-lbl">Pending Review</div>
      </div>
    </div>
    <div class="sum-chip chip-approved">
      <div class="sc-icon"><i class="bi bi-patch-check-fill"></i></div>
      <div class="sc-body">
        <div class="sc-val">{{ approvedCount }}</div>
        <div class="sc-lbl">Approved</div>
      </div>
    </div>
    <div class="sum-chip chip-rejected">
      <div class="sc-icon"><i class="bi bi-x-circle-fill"></i></div>
      <div class="sc-body">
        <div class="sc-val">{{ rejectedCount }}</div>
        <div class="sc-lbl">Rejected</div>
      </div>
    </div>
    <div class="sum-chip chip-units">
      <div class="sc-icon"><i class="bi bi-mortarboard-fill"></i></div>
      <div class="sc-body">
        <div class="sc-val">{{ approvedUnits }}</div>
        <div class="sc-lbl">Units Credited</div>
      </div>
    </div>
  </div>

  <!-- \u2500\u2500 Filter Tabs \u2500\u2500 -->
  <div class="tab-bar" *ngIf="!isLoading">
    <button *ngFor="let tab of tabs"
            class="tab-btn"
            [class.active]="statusFilter === tab.key"
            (click)="statusFilter = tab.key">
      <i class="bi" [ngClass]="tab.icon"></i>
      {{ tab.label }}
    </button>
  </div>

  <!-- \u2500\u2500 Loading \u2500\u2500 -->
  <div class="loading-state" *ngIf="isLoading">
    <div class="spinner"></div>
    <p>Loading submissions\u2026</p>
  </div>

  <!-- \u2500\u2500 Submission List \u2500\u2500 -->
  <div class="subs-list" *ngIf="!isLoading">
    <div class="sub-card" *ngFor="let sub of filtered" (click)="openDetail(sub)">

      <!-- Status ribbon -->
      <div class="status-ribbon" [ngClass]="'ribbon-' + sub.status"></div>

      <!-- Card body -->
      <div class="sub-card-inner">
        <div class="sub-left">
          <div class="status-icon-wrap" [ngClass]="'si-' + sub.status">
            <i class="bi" [ngClass]="{
              'bi-hourglass-split':   sub.status === 'pending',
              'bi-patch-check-fill':  sub.status === 'approved',
              'bi-x-circle-fill':     sub.status === 'rejected'
            }"></i>
          </div>
        </div>

        <div class="sub-body">
          <div class="sub-top-row">
            <h3 class="sub-title">{{ sub.title }}</h3>
            <span class="status-badge" [ngClass]="'badge-' + sub.status">
              {{ sub.status | titlecase }}
            </span>
          </div>

          <div class="sub-meta-row">
            <span *ngIf="sub.provider"><i class="bi bi-building"></i> {{ sub.provider }}</span>
            <span *ngIf="sub.category"><i class="bi bi-tag"></i> {{ sub.category }}</span>
            <span *ngIf="sub.activity_date"><i class="bi bi-calendar3"></i> {{ formatDate(sub.activity_date) }}</span>
          </div>

          <div class="sub-footer-row">
            <span class="units-badge"><i class="bi bi-mortarboard-fill"></i> {{ sub.units }} CPD Unit{{ sub.units !== 1 ? 's' : '' }}</span>
            <span class="sub-date">Submitted {{ formatDate(sub.created_at) }}</span>
            <button class="view-btn"><i class="bi bi-eye"></i> View</button>
          </div>
        </div>
      </div>

      <!-- Rejected notes inline -->
      <div class="rejection-note" *ngIf="sub.status === 'rejected' && sub.notes">
        <i class="bi bi-info-circle-fill"></i>
        <span>{{ sub.notes }}</span>
      </div>
    </div>

    <!-- Empty state -->
    <div class="empty-state" *ngIf="filtered.length === 0">
      <i class="bi bi-inbox"></i>
      <p>No {{ statusFilter === 'all' ? '' : statusFilter + ' ' }}submissions found</p>
      <a routerLink="/member/cpd" class="btn-go-cpd">
        <i class="bi bi-plus-circle"></i> Submit a CPD Credit
      </a>
    </div>
  </div>
</div>

<!-- \u2500\u2500 Detail Modal \u2500\u2500 -->
<div class="modal-backdrop" *ngIf="selectedItem" (click)="closeDetail()">
  <div class="detail-modal" (click)="$event.stopPropagation()">
    <div class="dm-header">
      <h3><i class="bi bi-file-earmark-text"></i> Submission Detail</h3>
      <button class="close-btn" (click)="closeDetail()"><i class="bi bi-x-lg"></i></button>
    </div>

    <div class="dm-body">
      <!-- Status banner -->
      <div class="dm-status-banner" [ngClass]="'banner-' + selectedItem.status">
        <i class="bi" [ngClass]="{
          'bi-hourglass-split':   selectedItem.status === 'pending',
          'bi-patch-check-fill':  selectedItem.status === 'approved',
          'bi-x-circle-fill':     selectedItem.status === 'rejected'
        }"></i>
        <span>{{ selectedItem.status | titlecase }}</span>
        <small *ngIf="selectedItem.status === 'pending'">\u2014 Under review by the CPD committee</small>
        <small *ngIf="selectedItem.status === 'approved'">\u2014 CPD units have been credited to your record</small>
        <small *ngIf="selectedItem.status === 'rejected'">\u2014 See notes below for reason</small>
      </div>

      <h2 class="dm-title">{{ selectedItem.title }}</h2>

      <div class="dm-grid">
        <div class="dm-item">
          <i class="bi bi-building"></i>
          <div><label>Provider</label><span>{{ selectedItem.provider || '\u2014' }}</span></div>
        </div>
        <div class="dm-item">
          <i class="bi bi-tag-fill"></i>
          <div><label>Category</label><span>{{ selectedItem.category || '\u2014' }}</span></div>
        </div>
        <div class="dm-item">
          <i class="bi bi-calendar3"></i>
          <div><label>Activity Date</label><span>{{ formatDate(selectedItem.activity_date) }}</span></div>
        </div>
        <div class="dm-item">
          <i class="bi bi-mortarboard-fill"></i>
          <div><label>CPD Units</label><span>{{ selectedItem.units }}</span></div>
        </div>
        <div class="dm-item">
          <i class="bi bi-send"></i>
          <div><label>Date Submitted</label><span>{{ formatDate(selectedItem.created_at) }}</span></div>
        </div>
      </div>

      <!-- Rejection notes -->
      <div class="dm-notes" *ngIf="selectedItem.notes">
        <h4><i class="bi bi-chat-left-text-fill"></i> Committee Notes</h4>
        <p>{{ selectedItem.notes }}</p>
      </div>

      <!-- Approved unit credit -->
      <div class="dm-approved-box" *ngIf="selectedItem.status === 'approved'">
        <div class="dab-val">+{{ selectedItem.units }}</div>
        <div class="dab-lbl">CPD Units Credited to Your Record</div>
      </div>
    </div>

    <div class="dm-footer">
      <button class="btn-outline" (click)="closeDetail()">Close</button>
      <a routerLink="/member/cpd" class="btn-primary">
        <i class="bi bi-graph-up-arrow"></i> View CPD Progress
      </a>
    </div>
  </div>
</div>
`, styles: ['/* src/app/pages/cpd-submissions/cpd-submissions.component.scss */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.10);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.14);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.subs-page {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (max-width: 768px) {\n  .subs-page {\n    padding: 16px;\n  }\n}\n.cpd-hub-nav {\n  display: flex;\n  gap: 10px;\n  margin-bottom: 28px;\n  flex-wrap: wrap;\n}\n.hub-nav-card {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 18px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 30px;\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-medium);\n  text-decoration: none;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.hub-nav-card i {\n  font-size: 14px;\n  color: var(--accent);\n}\n.hub-nav-card:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n}\n.hub-nav-card.active {\n  background: var(--primary);\n  border-color: var(--primary);\n  color: white;\n}\n.hub-nav-card.active i {\n  color: white;\n}\n.page-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n}\n.page-header .ph-left {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.page-header .ph-icon {\n  width: 52px;\n  height: 52px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 24px;\n  color: white;\n  flex-shrink: 0;\n  box-shadow: var(--shadow-sm);\n}\n.page-header .ph-title {\n  font-size: 24px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n}\n.page-header .ph-sub {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 3px 0 0;\n}\n.btn-back {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 20px;\n  background: var(--primary);\n  color: white;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  text-decoration: none;\n  transition: var(--t);\n  white-space: nowrap;\n  box-shadow: var(--shadow-sm);\n}\n.btn-back:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.summary-row {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 14px;\n  margin-bottom: 24px;\n}\n@media (max-width: 900px) {\n  .summary-row {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 500px) {\n  .summary-row {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n.sum-chip {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 16px;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.sum-chip:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.sum-chip .sc-icon {\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 20px;\n  flex-shrink: 0;\n}\n.sum-chip .sc-val {\n  font-size: 26px;\n  font-weight: 800;\n  color: var(--text-dark);\n  line-height: 1;\n}\n.sum-chip .sc-lbl {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--text-medium);\n  margin-top: 2px;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.sum-chip.chip-pending .sc-icon {\n  background: #FEF9C3;\n  color: var(--warning);\n}\n.sum-chip.chip-approved .sc-icon {\n  background: #F0FDF4;\n  color: var(--success);\n}\n.sum-chip.chip-rejected .sc-icon {\n  background: #FEF2F2;\n  color: var(--danger);\n}\n.sum-chip.chip-units .sc-icon {\n  background: var(--accent-light);\n  color: var(--primary);\n}\n.tab-bar {\n  display: flex;\n  gap: 8px;\n  margin-bottom: 20px;\n  flex-wrap: wrap;\n}\n.tab-btn {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 18px;\n  border: 1px solid var(--border);\n  border-radius: 30px;\n  background: var(--card);\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-medium);\n  cursor: pointer;\n  transition: var(--t);\n}\n.tab-btn.active {\n  background: var(--primary);\n  color: white;\n  border-color: var(--primary);\n  box-shadow: 0 2px 8px rgba(20, 54, 45, 0.2);\n}\n.tab-btn:hover:not(.active) {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.loading-state {\n  text-align: center;\n  padding: 60px 20px;\n  color: var(--text-muted);\n}\n.loading-state .spinner {\n  width: 40px;\n  height: 40px;\n  border: 3px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n  margin: 0 auto 16px;\n}\n.loading-state p {\n  font-size: 14px;\n  font-weight: 500;\n}\n.subs-list {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.sub-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  cursor: pointer;\n  transition: var(--t);\n  position: relative;\n}\n.sub-card:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: rgba(46, 125, 107, 0.3);\n}\n.status-ribbon {\n  height: 4px;\n}\n.status-ribbon.ribbon-pending {\n  background:\n    linear-gradient(\n      90deg,\n      #F59E0B,\n      #FCD34D);\n}\n.status-ribbon.ribbon-approved {\n  background:\n    linear-gradient(\n      90deg,\n      var(--success),\n      #4ADE80);\n}\n.status-ribbon.ribbon-rejected {\n  background:\n    linear-gradient(\n      90deg,\n      var(--danger),\n      #F87171);\n}\n.sub-card-inner {\n  display: flex;\n  gap: 16px;\n  padding: 16px 20px;\n  align-items: flex-start;\n}\n.sub-left {\n  flex-shrink: 0;\n  padding-top: 2px;\n}\n.status-icon-wrap {\n  width: 42px;\n  height: 42px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 20px;\n}\n.status-icon-wrap.si-pending {\n  background: #FEF9C3;\n  color: var(--warning);\n}\n.status-icon-wrap.si-approved {\n  background: #F0FDF4;\n  color: var(--success);\n}\n.status-icon-wrap.si-rejected {\n  background: #FEF2F2;\n  color: var(--danger);\n}\n.sub-body {\n  flex: 1;\n  min-width: 0;\n}\n.sub-top-row {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 10px;\n  margin-bottom: 8px;\n}\n.sub-title {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n  line-height: 1.3;\n}\n.status-badge {\n  padding: 3px 10px;\n  border-radius: 30px;\n  font-size: 10px;\n  font-weight: 800;\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.status-badge.badge-pending {\n  background: #FEF9C3;\n  color: #92400E;\n}\n.status-badge.badge-approved {\n  background: #F0FDF4;\n  color: #15803D;\n}\n.status-badge.badge-rejected {\n  background: #FEF2F2;\n  color: #991B1B;\n}\n.sub-meta-row {\n  display: flex;\n  gap: 16px;\n  flex-wrap: wrap;\n  margin-bottom: 10px;\n}\n.sub-meta-row span {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n}\n.sub-meta-row span i {\n  color: var(--accent);\n  font-size: 12px;\n}\n.sub-footer-row {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.units-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  background: var(--accent-light);\n  color: var(--primary);\n  padding: 3px 10px;\n  border-radius: 30px;\n  font-size: 11px;\n  font-weight: 800;\n}\n.units-badge i {\n  font-size: 11px;\n}\n.sub-date {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--text-muted);\n  flex: 1;\n}\n.view-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 5px 12px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--text-medium);\n  cursor: pointer;\n  transition: var(--t);\n}\n.view-btn:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.rejection-note {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  margin: 0 20px 14px;\n  background: #FEF2F2;\n  border: 1px solid #FECACA;\n  border-radius: 8px;\n  padding: 10px 14px;\n  font-size: 12px;\n  font-weight: 500;\n  color: #991B1B;\n}\n.rejection-note i {\n  color: var(--danger);\n  flex-shrink: 0;\n  margin-top: 1px;\n}\n.empty-state {\n  text-align: center;\n  padding: 60px 20px;\n  color: var(--text-muted);\n}\n.empty-state i {\n  font-size: 48px;\n  display: block;\n  margin-bottom: 12px;\n  color: var(--border);\n}\n.empty-state p {\n  font-size: 15px;\n  font-weight: 500;\n  margin: 0 0 16px;\n}\n.btn-go-cpd {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 22px;\n  background: var(--primary);\n  color: white;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  text-decoration: none;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.btn-go-cpd:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.modal-backdrop {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.6);\n  backdrop-filter: blur(4px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1500;\n  animation: fadeIn 0.2s ease;\n}\n.detail-modal {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  width: 90%;\n  max-width: 560px;\n  box-shadow: var(--shadow-lg);\n  animation: slideUp 0.25s ease;\n  overflow: hidden;\n}\n.dm-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 20px 24px;\n  border-bottom: 1px solid var(--border);\n  background:\n    linear-gradient(\n      90deg,\n      var(--bg) 0%,\n      var(--card) 100%);\n}\n.dm-header h3 {\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.dm-header h3 i {\n  color: var(--accent);\n}\n.close-btn {\n  background: none;\n  border: none;\n  font-size: 18px;\n  color: var(--text-muted);\n  cursor: pointer;\n  padding: 4px 8px;\n  border-radius: 6px;\n  transition: var(--t);\n}\n.close-btn:hover {\n  color: var(--danger);\n  background: #FEE2E2;\n}\n.dm-body {\n  padding: 20px 24px;\n  max-height: 65vh;\n  overflow-y: auto;\n}\n.dm-status-banner {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 16px;\n  border-radius: 10px;\n  font-size: 14px;\n  font-weight: 800;\n  margin-bottom: 16px;\n}\n.dm-status-banner small {\n  font-weight: 600;\n  font-size: 12px;\n  opacity: 0.85;\n}\n.dm-status-banner.banner-pending {\n  background: #FEF9C3;\n  color: #92400E;\n}\n.dm-status-banner.banner-approved {\n  background: #F0FDF4;\n  color: #15803D;\n}\n.dm-status-banner.banner-rejected {\n  background: #FEF2F2;\n  color: #991B1B;\n}\n.dm-title {\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 20px;\n  line-height: 1.3;\n}\n.dm-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 14px;\n}\n@media (max-width: 500px) {\n  .dm-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.dm-item {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n}\n.dm-item i {\n  font-size: 18px;\n  color: var(--accent);\n  margin-top: 2px;\n  flex-shrink: 0;\n}\n.dm-item label {\n  display: block;\n  font-size: 10px;\n  font-weight: 800;\n  color: var(--text-medium);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  margin-bottom: 3px;\n}\n.dm-item span {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--text-dark);\n}\n.dm-notes {\n  margin-top: 20px;\n  background: #FEF2F2;\n  border: 1px solid #FECACA;\n  border-radius: 10px;\n  padding: 14px 16px;\n}\n.dm-notes h4 {\n  font-size: 12px;\n  font-weight: 800;\n  color: #991B1B;\n  margin: 0 0 8px;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.dm-notes p {\n  font-size: 13px;\n  font-weight: 500;\n  color: #7F1D1D;\n  margin: 0;\n  line-height: 1.6;\n}\n.dm-approved-box {\n  margin-top: 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 12px;\n  padding: 20px;\n  text-align: center;\n}\n.dm-approved-box .dab-val {\n  font-size: 40px;\n  font-weight: 900;\n  color: white;\n}\n.dm-approved-box .dab-lbl {\n  font-size: 13px;\n  font-weight: 600;\n  color: rgba(255, 255, 255, 0.85);\n}\n.dm-footer {\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  justify-content: flex-end;\n  gap: 10px;\n  background: var(--bg);\n}\n.btn-outline {\n  padding: 9px 18px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-medium);\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-outline:hover {\n  border-color: var(--accent);\n  color: var(--primary);\n  background: var(--accent-light);\n}\n.btn-primary {\n  padding: 9px 18px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  text-decoration: none;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.btn-primary:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(24px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=cpd-submissions.component.css.map */\n'] }]
  }], () => [{ type: CpdService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CpdSubmissionsComponent, { className: "CpdSubmissionsComponent", filePath: "app/pages/cpd-submissions/cpd-submissions.component.ts", lineNumber: 15 });
})();

// src/app/pages/cpd-hub/cpd-hub.component.ts
function CpdHubComponent_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 5);
    \u0275\u0275listener("click", function CpdHubComponent_button_2_Template_button_click_0_listener() {
      const tab_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setTab(tab_r2.key));
    });
    \u0275\u0275element(1, "i", 6);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const tab_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r2.activeTab === tab_r2.key);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", tab_r2.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(tab_r2.label);
  }
}
function CpdHubComponent_app_cpd_tracking_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-cpd-tracking");
  }
}
function CpdHubComponent_app_cpd_request_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-cpd-request");
  }
}
function CpdHubComponent_app_cpd_activity_history_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-cpd-activity-history");
  }
}
function CpdHubComponent_app_cpd_submissions_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-cpd-submissions");
  }
}
var CpdHubComponent = class _CpdHubComponent {
  route;
  router;
  activeTab = "overview";
  tabs = [
    { key: "overview", label: "Overview", icon: "bi-graph-up-arrow" },
    { key: "request", label: "Submit CPD", icon: "bi-plus-circle-fill" },
    { key: "history", label: "Activity History", icon: "bi-clock-history" },
    { key: "submissions", label: "My Submissions", icon: "bi-send-check-fill" }
  ];
  constructor(route, router) {
    this.route = route;
    this.router = router;
  }
  ngOnInit() {
    this.route.queryParamMap.subscribe((params) => {
      const tab = params.get("tab");
      if (tab && this.tabs.some((t) => t.key === tab)) {
        this.activeTab = tab;
      }
    });
  }
  setTab(tab) {
    this.activeTab = tab;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab },
      replaceUrl: true
    });
  }
  static \u0275fac = function CpdHubComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CpdHubComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CpdHubComponent, selectors: [["app-cpd-hub"]], decls: 8, vars: 5, consts: [[1, "cpd-hub-page"], [1, "cpd-hub-tabs"], ["class", "cpd-tab-btn", 3, "active", "click", 4, "ngFor", "ngForOf"], [1, "cpd-hub-content"], [4, "ngIf"], [1, "cpd-tab-btn", 3, "click"], [1, "bi", 3, "ngClass"]], template: function CpdHubComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
      \u0275\u0275template(2, CpdHubComponent_button_2_Template, 4, 4, "button", 2);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "div", 3);
      \u0275\u0275template(4, CpdHubComponent_app_cpd_tracking_4_Template, 1, 0, "app-cpd-tracking", 4)(5, CpdHubComponent_app_cpd_request_5_Template, 1, 0, "app-cpd-request", 4)(6, CpdHubComponent_app_cpd_activity_history_6_Template, 1, 0, "app-cpd-activity-history", 4)(7, CpdHubComponent_app_cpd_submissions_7_Template, 1, 0, "app-cpd-submissions", 4);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.tabs);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.activeTab === "overview");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.activeTab === "request");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.activeTab === "history");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.activeTab === "submissions");
    }
  }, dependencies: [
    CommonModule,
    NgClass,
    NgForOf,
    NgIf,
    RouterModule,
    CpdTrackingComponent,
    CpdRequestComponent,
    CpdActivityHistoryComponent,
    CpdSubmissionsComponent
  ], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.cpd-hub-page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-height: 100%;\n}\n.cpd-hub-tabs[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.25rem;\n  background: #fff;\n  border-radius: 12px 12px 0 0;\n  padding: 0.5rem 1rem 0;\n  border-bottom: 2px solid #e8f0ed;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);\n  flex-wrap: wrap;\n}\n.cpd-tab-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.45rem;\n  padding: 0.6rem 1.2rem;\n  border: none;\n  background: transparent;\n  border-radius: 8px 8px 0 0;\n  font-size: 0.875rem;\n  font-weight: 500;\n  color: #6b7280;\n  cursor: pointer;\n  transition: color 0.2s, background 0.2s;\n  position: relative;\n  white-space: nowrap;\n}\n.cpd-tab-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 0.95rem;\n}\n.cpd-tab-btn[_ngcontent-%COMP%]:hover {\n  color: #14362d;\n  background: #f0f7f4;\n}\n.cpd-tab-btn.active[_ngcontent-%COMP%] {\n  color: #14362d;\n  font-weight: 600;\n}\n.cpd-tab-btn.active[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  bottom: -2px;\n  left: 0;\n  right: 0;\n  height: 2px;\n  background: #14362d;\n  border-radius: 2px 2px 0 0;\n}\n.cpd-hub-content[_ngcontent-%COMP%] {\n  flex: 1;\n  background: #f4f7f6;\n}\n/*# sourceMappingURL=cpd-hub.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CpdHubComponent, [{
    type: Component,
    args: [{ selector: "app-cpd-hub", standalone: true, imports: [
      CommonModule,
      RouterModule,
      CpdTrackingComponent,
      CpdRequestComponent,
      CpdActivityHistoryComponent,
      CpdSubmissionsComponent
    ], template: `<div class="cpd-hub-page">

  <!-- Tab Strip -->
  <div class="cpd-hub-tabs">
    <button
      *ngFor="let tab of tabs"
      class="cpd-tab-btn"
      [class.active]="activeTab === tab.key"
      (click)="setTab(tab.key)">
      <i class="bi" [ngClass]="tab.icon"></i>
      <span>{{ tab.label }}</span>
    </button>
  </div>

  <!-- Tab Panels (only active panel mounts) -->
  <div class="cpd-hub-content">
    <app-cpd-tracking          *ngIf="activeTab === 'overview'"></app-cpd-tracking>
    <app-cpd-request           *ngIf="activeTab === 'request'"></app-cpd-request>
    <app-cpd-activity-history  *ngIf="activeTab === 'history'"></app-cpd-activity-history>
    <app-cpd-submissions       *ngIf="activeTab === 'submissions'"></app-cpd-submissions>
  </div>

</div>
`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/cpd-hub/cpd-hub.component.scss */\n:host {\n  display: block;\n}\n.cpd-hub-page {\n  display: flex;\n  flex-direction: column;\n  min-height: 100%;\n}\n.cpd-hub-tabs {\n  display: flex;\n  gap: 0.25rem;\n  background: #fff;\n  border-radius: 12px 12px 0 0;\n  padding: 0.5rem 1rem 0;\n  border-bottom: 2px solid #e8f0ed;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);\n  flex-wrap: wrap;\n}\n.cpd-tab-btn {\n  display: flex;\n  align-items: center;\n  gap: 0.45rem;\n  padding: 0.6rem 1.2rem;\n  border: none;\n  background: transparent;\n  border-radius: 8px 8px 0 0;\n  font-size: 0.875rem;\n  font-weight: 500;\n  color: #6b7280;\n  cursor: pointer;\n  transition: color 0.2s, background 0.2s;\n  position: relative;\n  white-space: nowrap;\n}\n.cpd-tab-btn i {\n  font-size: 0.95rem;\n}\n.cpd-tab-btn:hover {\n  color: #14362d;\n  background: #f0f7f4;\n}\n.cpd-tab-btn.active {\n  color: #14362d;\n  font-weight: 600;\n}\n.cpd-tab-btn.active::after {\n  content: "";\n  position: absolute;\n  bottom: -2px;\n  left: 0;\n  right: 0;\n  height: 2px;\n  background: #14362d;\n  border-radius: 2px 2px 0 0;\n}\n.cpd-hub-content {\n  flex: 1;\n  background: #f4f7f6;\n}\n/*# sourceMappingURL=cpd-hub.component.css.map */\n'] }]
  }], () => [{ type: ActivatedRoute }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CpdHubComponent, { className: "CpdHubComponent", filePath: "app/pages/cpd-hub/cpd-hub.component.ts", lineNumber: 25 });
})();
export {
  CpdHubComponent
};
//# sourceMappingURL=chunk-JW5IKMCJ.js.map
