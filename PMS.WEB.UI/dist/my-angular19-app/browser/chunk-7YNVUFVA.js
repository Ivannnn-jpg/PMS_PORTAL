import {
  Html5Qrcode
} from "./chunk-BNSU32OK.js";
import {
  ApiService
} from "./chunk-OZO52FZW.js";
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
import {
  HttpClient
} from "./chunk-OZNHZY64.js";
import {
  CommonModule,
  Component,
  DatePipe,
  NgClass,
  NgForOf,
  NgIf,
  NgZone,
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
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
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
import {
  __async
} from "./chunk-YP43Q66R.js";

// src/app/pages/admin/events/events.ts
var _c0 = () => [];
function EventsComponent_div_24_div_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r3);
  }
}
function EventsComponent_div_24_div_60_div_3_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 60);
  }
  if (rf & 2) {
    const ev_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngClass", ctx_r1.getEventDotClass(ev_r6.status))("title", ev_r6.title);
  }
}
function EventsComponent_div_24_div_60_div_3_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 61);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const day_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("+", day_r5.events.length - 4, "");
  }
}
function EventsComponent_div_24_div_60_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 57);
    \u0275\u0275template(1, EventsComponent_div_24_div_60_div_3_span_1_Template, 1, 2, "span", 58)(2, EventsComponent_div_24_div_60_div_3_span_2_Template, 2, 1, "span", 59);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const day_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", day_r5.events.slice(0, 4));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", day_r5.events.length > 4);
  }
}
function EventsComponent_div_24_div_60_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 54);
    \u0275\u0275listener("click", function EventsComponent_div_24_div_60_Template_div_click_0_listener() {
      const day_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectDate(day_r5.dateStr));
    });
    \u0275\u0275elementStart(1, "div", 55);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, EventsComponent_div_24_div_60_div_3_Template, 3, 2, "div", 56);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const day_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("cal-cell--other", !day_r5.isCurrentMonth)("cal-cell--today", day_r5.isToday)("cal-cell--weekend", day_r5.isWeekend && day_r5.isCurrentMonth)("cal-cell--selected", ctx_r1.selectedDate === day_r5.dateStr);
    \u0275\u0275advance();
    \u0275\u0275classProp("today-badge", day_r5.isToday);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(day_r5.day);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", day_r5.events.length > 0);
  }
}
function EventsComponent_div_24_ng_container_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 62);
    \u0275\u0275element(2, "i", 63);
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Select a date to view or create events");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
}
function EventsComponent_div_24_ng_container_63_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "No events scheduled");
    \u0275\u0275elementEnd();
  }
}
function EventsComponent_div_24_ng_container_63_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "1 event");
    \u0275\u0275elementEnd();
  }
}
function EventsComponent_div_24_ng_container_63_span_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx_r1.selectedDateEvents.length, " events");
  }
}
function EventsComponent_div_24_ng_container_63_div_12_div_1_span_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 90);
    \u0275\u0275element(1, "i", 91);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ev_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", ev_r9.enrolled || 0, "/", ev_r9.max_slots, " ");
  }
}
function EventsComponent_div_24_ng_container_63_div_12_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 72);
    \u0275\u0275element(1, "div", 73);
    \u0275\u0275elementStart(2, "div", 74)(3, "div", 75);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 76)(6, "span");
    \u0275\u0275element(7, "i", 77);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275element(10, "i", 78);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 79)(13, "span", 80);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 81);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275template(17, EventsComponent_div_24_ng_container_63_div_12_div_1_span_17_Template, 3, 2, "span", 82);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 83)(19, "button", 84);
    \u0275\u0275listener("click", function EventsComponent_div_24_ng_container_63_div_12_div_1_Template_button_click_19_listener() {
      const ev_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.openAttendanceModal(ev_r9));
    });
    \u0275\u0275element(20, "i", 85);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "button", 86);
    \u0275\u0275listener("click", function EventsComponent_div_24_ng_container_63_div_12_div_1_Template_button_click_21_listener() {
      const ev_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.goToEdit(ev_r9));
    });
    \u0275\u0275element(22, "i", 87);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "button", 88);
    \u0275\u0275listener("click", function EventsComponent_div_24_ng_container_63_div_12_div_1_Template_button_click_23_listener() {
      const ev_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.deleteEvent(ev_r9.id));
    });
    \u0275\u0275element(24, "i", 89);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ev_r9 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275classProp("dot-upcoming", ev_r9.status === "upcoming")("dot-ongoing", ev_r9.status === "ongoing")("dot-completed", ev_r9.status === "completed");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ev_r9.title);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ev_r9.location || "\u2014", "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ev_r9.type, "");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.getStatusBadgeClass(ev_r9.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ev_r9.status);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ev_r9.cpd_units, " CPD");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ev_r9.max_slots);
  }
}
function EventsComponent_div_24_ng_container_63_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 70);
    \u0275\u0275template(1, EventsComponent_div_24_ng_container_63_div_12_div_1_Template, 25, 13, "div", 71);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.selectedDateEvents);
  }
}
function EventsComponent_div_24_ng_container_63_div_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 92);
    \u0275\u0275element(1, "i", 93);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Nothing scheduled on this day.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 94);
    \u0275\u0275listener("click", function EventsComponent_div_24_ng_container_63_div_13_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.createOnDate(ctx_r1.selectedDate));
    });
    \u0275\u0275element(5, "i", 15);
    \u0275\u0275text(6, " Create event on this date ");
    \u0275\u0275elementEnd()();
  }
}
function EventsComponent_div_24_ng_container_63_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 64)(2, "div")(3, "div", 65);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 66);
    \u0275\u0275template(6, EventsComponent_div_24_ng_container_63_span_6_Template, 2, 0, "span", 17)(7, EventsComponent_div_24_ng_container_63_span_7_Template, 2, 0, "span", 17)(8, EventsComponent_div_24_ng_container_63_span_8_Template, 2, 1, "span", 17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 67);
    \u0275\u0275listener("click", function EventsComponent_div_24_ng_container_63_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.createOnDate(ctx_r1.selectedDate));
    });
    \u0275\u0275element(10, "i", 15);
    \u0275\u0275text(11, " Add event ");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(12, EventsComponent_div_24_ng_container_63_div_12_Template, 2, 1, "div", 68)(13, EventsComponent_div_24_ng_container_63_div_13_Template, 7, 0, "div", 69);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.getSelectedDateLabel());
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.selectedDateEvents.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectedDateEvents.length === 1);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectedDateEvents.length > 1);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r1.selectedDateEvents.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectedDateEvents.length === 0);
  }
}
function EventsComponent_div_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "div", 22)(2, "div", 23)(3, "div", 24);
    \u0275\u0275element(4, "i", 6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div")(6, "div", 25);
    \u0275\u0275text(7, "This month");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 26);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 23)(11, "div", 27);
    \u0275\u0275element(12, "i", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div")(14, "div", 25);
    \u0275\u0275text(15, "Upcoming");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 26);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 23)(19, "div", 29);
    \u0275\u0275element(20, "i", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div")(22, "div", 25);
    \u0275\u0275text(23, "Ongoing");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 26);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(26, "div", 23)(27, "div", 31);
    \u0275\u0275element(28, "i", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "div")(30, "div", 25);
    \u0275\u0275text(31, "CPD units");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "div", 26);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(34, "div", 33)(35, "div", 34)(36, "div", 35)(37, "div", 36)(38, "button", 37);
    \u0275\u0275listener("click", function EventsComponent_div_24_Template_button_click_38_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.prevMonth());
    });
    \u0275\u0275element(39, "i", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "span", 39);
    \u0275\u0275text(41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "button", 37);
    \u0275\u0275listener("click", function EventsComponent_div_24_Template_button_click_42_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.nextMonth());
    });
    \u0275\u0275element(43, "i", 40);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "div", 41)(45, "div", 42)(46, "span", 43);
    \u0275\u0275element(47, "span", 44);
    \u0275\u0275text(48, "Upcoming");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "span", 43);
    \u0275\u0275element(50, "span", 45);
    \u0275\u0275text(51, "Ongoing");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "span", 43);
    \u0275\u0275element(53, "span", 46);
    \u0275\u0275text(54, "Completed");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(55, "button", 47);
    \u0275\u0275listener("click", function EventsComponent_div_24_Template_button_click_55_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goToday());
    });
    \u0275\u0275text(56, "Today");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(57, "div", 48);
    \u0275\u0275template(58, EventsComponent_div_24_div_58_Template, 2, 1, "div", 49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "div", 50);
    \u0275\u0275template(60, EventsComponent_div_24_div_60_Template, 4, 12, "div", 51);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(61, "div", 52);
    \u0275\u0275template(62, EventsComponent_div_24_ng_container_62_Template, 5, 0, "ng-container", 17)(63, EventsComponent_div_24_ng_container_63_Template, 14, 6, "ng-container", 17);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r1.calendarStats.total);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.calendarStats.upcoming);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.calendarStats.ongoing);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.calendarStats.cpd);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.currentMonthLabel);
    \u0275\u0275advance(17);
    \u0275\u0275property("ngForOf", ctx_r1.weekDays);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.calendarDays);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", !ctx_r1.selectedDate);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectedDate);
  }
}
function EventsComponent_div_25_option_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 115);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r12 = ctx.$implicit;
    \u0275\u0275property("value", t_r12);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r12);
  }
}
function EventsComponent_div_25_option_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 115);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r13 = ctx.$implicit;
    \u0275\u0275property("value", m_r13);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r13);
  }
}
function EventsComponent_div_25_tr_44_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 135);
    \u0275\u0275element(1, "i", 77);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ev_r15 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ev_r15.location, " ");
  }
}
function EventsComponent_div_25_tr_44_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 136);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ev_r15 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ev_r15.event_time);
  }
}
function EventsComponent_div_25_tr_44_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 116)(1, "td", 117)(2, "div", 118);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, EventsComponent_div_25_tr_44_div_4_Template, 3, 1, "div", 119);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 120)(6, "div", 121);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, EventsComponent_div_25_tr_44_div_9_Template, 2, 1, "div", 122);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td")(11, "span", 123);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "td")(14, "span", 124);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "titlecase");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "td", 125)(18, "div", 126)(19, "div", 127);
    \u0275\u0275element(20, "div", 128);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span", 129);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "td", 130)(24, "strong");
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "td", 131)(27, "button", 132);
    \u0275\u0275listener("click", function EventsComponent_div_25_tr_44_Template_button_click_27_listener() {
      const ev_r15 = \u0275\u0275restoreView(_r14).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openAttendanceModal(ev_r15));
    });
    \u0275\u0275element(28, "i", 85);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "button", 133);
    \u0275\u0275listener("click", function EventsComponent_div_25_tr_44_Template_button_click_29_listener() {
      const ev_r15 = \u0275\u0275restoreView(_r14).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.goToEdit(ev_r15));
    });
    \u0275\u0275element(30, "i", 87);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "button", 134);
    \u0275\u0275listener("click", function EventsComponent_div_25_tr_44_Template_button_click_31_listener() {
      const ev_r15 = \u0275\u0275restoreView(_r14).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.deleteEvent(ev_r15.id));
    });
    \u0275\u0275element(32, "i", 89);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ev_r15 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", "lv-row-" + ev_r15.status);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ev_r15.title);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ev_r15.location);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(8, 13, ev_r15.event_date, "MMM d, y"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ev_r15.event_time);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ev_r15.type);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.getStatusBadgeClass(ev_r15.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 16, ev_r15.status), " ");
    \u0275\u0275advance(5);
    \u0275\u0275styleProp("width", ctx_r1.getEnrollmentPct(ev_r15), "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ev_r15.enrolled || 0, "/", ev_r15.max_slots, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ev_r15.cpd_units);
  }
}
function EventsComponent_div_25_tr_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 137);
    \u0275\u0275element(2, "i", 93);
    \u0275\u0275text(3, " No events match your filters ");
    \u0275\u0275elementEnd()();
  }
}
function EventsComponent_div_25_div_47_span_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 77);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ev_r17 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ev_r17.location, "");
  }
}
function EventsComponent_div_25_div_47_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 138)(1, "div", 139)(2, "span", 124);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 123);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 140);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 141)(10, "span");
    \u0275\u0275element(11, "i", 11);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, EventsComponent_div_25_div_47_span_14_Template, 3, 1, "span", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 142)(16, "span");
    \u0275\u0275element(17, "i", 91);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span");
    \u0275\u0275element(20, "i", 32);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 143)(23, "button", 144);
    \u0275\u0275listener("click", function EventsComponent_div_25_div_47_Template_button_click_23_listener() {
      const ev_r17 = \u0275\u0275restoreView(_r16).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openAttendanceModal(ev_r17));
    });
    \u0275\u0275element(24, "i", 85);
    \u0275\u0275text(25, " Attendance ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "button", 145);
    \u0275\u0275listener("click", function EventsComponent_div_25_div_47_Template_button_click_26_listener() {
      const ev_r17 = \u0275\u0275restoreView(_r16).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.goToEdit(ev_r17));
    });
    \u0275\u0275element(27, "i", 87);
    \u0275\u0275text(28, " Edit ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "button", 146);
    \u0275\u0275listener("click", function EventsComponent_div_25_div_47_Template_button_click_29_listener() {
      const ev_r17 = \u0275\u0275restoreView(_r16).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.deleteEvent(ev_r17.id));
    });
    \u0275\u0275element(30, "i", 89);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ev_r17 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.getStatusBadgeClass(ev_r17.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 9, ev_r17.status));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ev_r17.type);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ev_r17.title);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(13, 11, ev_r17.event_date, "MMM d, y"), "");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ev_r17.location);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" ", ev_r17.enrolled || 0, "/", ev_r17.max_slots, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ev_r17.cpd_units, " CPD");
  }
}
function EventsComponent_div_25_div_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 147);
    \u0275\u0275element(1, "i", 93);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "No events match your filters");
    \u0275\u0275elementEnd()();
  }
}
function EventsComponent_div_25_div_49_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "button", 151);
    \u0275\u0275listener("click", function EventsComponent_div_25_div_49_ng_container_3_Template_button_click_1_listener() {
      const i_r20 = \u0275\u0275restoreView(_r19).index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.changePage(i_r20 + 1));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const i_r20 = ctx.index;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275classProp("lv-pg-active", ctx_r1.currentPage === i_r20 + 1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", i_r20 + 1, " ");
  }
}
function EventsComponent_div_25_div_49_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 148)(1, "button", 149);
    \u0275\u0275listener("click", function EventsComponent_div_25_div_49_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.changePage(ctx_r1.currentPage - 1));
    });
    \u0275\u0275element(2, "i", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, EventsComponent_div_25_div_49_ng_container_3_Template, 3, 3, "ng-container", 150);
    \u0275\u0275elementStart(4, "button", 149);
    \u0275\u0275listener("click", function EventsComponent_div_25_div_49_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.changePage(ctx_r1.currentPage + 1));
    });
    \u0275\u0275element(5, "i", 40);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.currentPage === 1);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", \u0275\u0275pureFunction0(3, _c0).constructor(ctx_r1.totalPages));
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.currentPage === ctx_r1.totalPages);
  }
}
function EventsComponent_div_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 95)(1, "div", 96)(2, "div", 97);
    \u0275\u0275element(3, "i", 98);
    \u0275\u0275elementStart(4, "input", 99);
    \u0275\u0275twoWayListener("ngModelChange", function EventsComponent_div_25_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.searchTerm, $event) || (ctx_r1.searchTerm = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function EventsComponent_div_25_Template_input_ngModelChange_4_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.applyFilters());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 100)(6, "select", 101);
    \u0275\u0275twoWayListener("ngModelChange", function EventsComponent_div_25_Template_select_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.statusFilter, $event) || (ctx_r1.statusFilter = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function EventsComponent_div_25_Template_select_ngModelChange_6_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.applyFilters());
    });
    \u0275\u0275elementStart(7, "option", 102);
    \u0275\u0275text(8, "All Statuses");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "option", 103);
    \u0275\u0275text(10, "Upcoming");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "option", 104);
    \u0275\u0275text(12, "Ongoing");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "option", 105);
    \u0275\u0275text(14, "Completed");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "select", 101);
    \u0275\u0275twoWayListener("ngModelChange", function EventsComponent_div_25_Template_select_ngModelChange_15_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.typeFilter, $event) || (ctx_r1.typeFilter = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function EventsComponent_div_25_Template_select_ngModelChange_15_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.applyFilters());
    });
    \u0275\u0275elementStart(16, "option", 102);
    \u0275\u0275text(17, "All Types");
    \u0275\u0275elementEnd();
    \u0275\u0275template(18, EventsComponent_div_25_option_18_Template, 2, 2, "option", 106);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "select", 101);
    \u0275\u0275twoWayListener("ngModelChange", function EventsComponent_div_25_Template_select_ngModelChange_19_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.monthFilter, $event) || (ctx_r1.monthFilter = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function EventsComponent_div_25_Template_select_ngModelChange_19_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.applyFilters());
    });
    \u0275\u0275elementStart(20, "option", 102);
    \u0275\u0275text(21, "All Months");
    \u0275\u0275elementEnd();
    \u0275\u0275template(22, EventsComponent_div_25_option_22_Template, 2, 2, "option", 106);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "span", 107);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 108)(26, "table", 109)(27, "thead")(28, "tr")(29, "th");
    \u0275\u0275text(30, "Event");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "th");
    \u0275\u0275text(32, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "th");
    \u0275\u0275text(34, "Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "th");
    \u0275\u0275text(36, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "th");
    \u0275\u0275text(38, "Enrolled");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "th");
    \u0275\u0275text(40, "CPD");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "th");
    \u0275\u0275text(42, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(43, "tbody");
    \u0275\u0275template(44, EventsComponent_div_25_tr_44_Template, 33, 18, "tr", 110)(45, EventsComponent_div_25_tr_45_Template, 4, 0, "tr", 17);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(46, "div", 111);
    \u0275\u0275template(47, EventsComponent_div_25_div_47_Template, 31, 14, "div", 112)(48, EventsComponent_div_25_div_48_Template, 4, 0, "div", 113);
    \u0275\u0275elementEnd();
    \u0275\u0275template(49, EventsComponent_div_25_div_49_Template, 6, 4, "div", 114);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.searchTerm);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.statusFilter);
    \u0275\u0275advance(9);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.typeFilter);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.distinctTypes);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.monthFilter);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.monthNames);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r1.filteredEvents.length, " event", ctx_r1.filteredEvents.length !== 1 ? "s" : "", "");
    \u0275\u0275advance(20);
    \u0275\u0275property("ngForOf", ctx_r1.paginatedEvents);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.paginatedEvents.length === 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.paginatedEvents);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.paginatedEvents.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.totalPages > 1);
  }
}
function EventsComponent_div_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 152);
    \u0275\u0275listener("click", function EventsComponent_div_26_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeExpandQr());
    });
    \u0275\u0275elementStart(1, "div", 153);
    \u0275\u0275listener("click", function EventsComponent_div_26_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r21);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 154)(3, "h4");
    \u0275\u0275element(4, "i", 155);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 156);
    \u0275\u0275listener("click", function EventsComponent_div_26_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeExpandQr());
    });
    \u0275\u0275element(7, "i", 157);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 158);
    \u0275\u0275element(9, "img", 159);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 160)(11, "small", 161);
    \u0275\u0275element(12, "i", 162);
    \u0275\u0275text(13, " Format: registrationId:userId:eventId");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "a", 163);
    \u0275\u0275element(15, "i", 164);
    \u0275\u0275text(16, " Download ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r1.expandedQrName, "'s QR Badge");
    \u0275\u0275advance(4);
    \u0275\u0275property("src", ctx_r1.expandedQrUrl, \u0275\u0275sanitizeUrl)("alt", ctx_r1.expandedQrName);
    \u0275\u0275advance(5);
    \u0275\u0275property("href", ctx_r1.expandedQrUrl, \u0275\u0275sanitizeUrl)("download", "QR-" + ctx_r1.expandedQrName + ".png");
  }
}
function EventsComponent_div_27_div_43_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 207)(1, "div", 208);
    \u0275\u0275element(2, "i", 85);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Event Check-In QR");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 209);
    \u0275\u0275text(6, "Display at Venue");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 210);
    \u0275\u0275element(8, "img", 211);
    \u0275\u0275elementStart(9, "div", 212)(10, "p");
    \u0275\u0275element(11, "i", 213);
    \u0275\u0275text(12, " Members scan this QR with their phone to ");
    \u0275\u0275elementStart(13, "strong");
    \u0275\u0275text(14, "register, check in, and check out");
    \u0275\u0275elementEnd();
    \u0275\u0275text(15, " \u2014 no admin action needed. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "a", 214);
    \u0275\u0275element(17, "i", 164);
    \u0275\u0275text(18, " Download QR ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "button", 215);
    \u0275\u0275listener("click", function EventsComponent_div_27_div_43_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r23);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.regenerateEventQR());
    });
    \u0275\u0275element(20, "i", 185);
    \u0275\u0275text(21, " Regenerate ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(8);
    \u0275\u0275property("src", ctx_r1.selectedEvent.event_qr_code, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(8);
    \u0275\u0275property("href", ctx_r1.selectedEvent.event_qr_code, \u0275\u0275sanitizeUrl)("download", "EventQR-" + ctx_r1.selectedEvent.title + ".png");
  }
}
function EventsComponent_div_27_div_44_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 216)(1, "p");
    \u0275\u0275element(2, "i", 155);
    \u0275\u0275text(3, " Event QR not generated yet.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 217);
    \u0275\u0275listener("click", function EventsComponent_div_27_div_44_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r24);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.regenerateEventQR());
    });
    \u0275\u0275element(5, "i", 218);
    \u0275\u0275text(6, " Generate Event QR ");
    \u0275\u0275elementEnd()();
  }
}
function EventsComponent_div_27_div_57_span_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Code valid \u2014 ", ctx_r1.timedQrCountdown, "s remaining");
  }
}
function EventsComponent_div_27_div_57_span_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Refreshing soon\u2026");
    \u0275\u0275elementEnd();
  }
}
function EventsComponent_div_27_div_57_span_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 234);
  }
}
function EventsComponent_div_27_div_57_i_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 185);
  }
}
function EventsComponent_div_27_div_57_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 219)(1, "div", 220);
    \u0275\u0275element(2, "img", 221);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(3, "svg", 222);
    \u0275\u0275element(4, "circle", 223)(5, "circle", 224);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(6, "div", 225);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 226)(9, "div", 227);
    \u0275\u0275element(10, "i", 228);
    \u0275\u0275template(11, EventsComponent_div_27_div_57_span_11_Template, 2, 1, "span", 17)(12, EventsComponent_div_27_div_57_span_12_Template, 2, 0, "span", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "p", 229);
    \u0275\u0275element(14, "i", 230);
    \u0275\u0275text(15, " Members open the PMS app, tap ");
    \u0275\u0275elementStart(16, "strong");
    \u0275\u0275text(17, "Scan QR");
    \u0275\u0275elementEnd();
    \u0275\u0275text(18, ", and point their camera at this screen. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "button", 231);
    \u0275\u0275listener("click", function EventsComponent_div_27_div_57_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r25);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.fetchTimedQR());
    });
    \u0275\u0275template(20, EventsComponent_div_27_div_57_span_20_Template, 1, 0, "span", 232)(21, EventsComponent_div_27_div_57_i_21_Template, 1, 0, "i", 233);
    \u0275\u0275text(22, " Refresh Now ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", ctx_r1.timedQrCode, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("stroke-dashoffset", ctx_r1.timedQrDashOffset);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r1.timedQrCountdown, "s");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("tqr-expiring", ctx_r1.timedQrCountdown <= 8);
    \u0275\u0275advance();
    \u0275\u0275classProp("bi-shield-check", ctx_r1.timedQrCountdown > 8)("bi-exclamation-triangle-fill", ctx_r1.timedQrCountdown <= 8);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.timedQrCountdown > 8);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.timedQrCountdown <= 8);
    \u0275\u0275advance(7);
    \u0275\u0275property("disabled", ctx_r1.timedQrLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.timedQrLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.timedQrLoading);
  }
}
function EventsComponent_div_27_ng_template_58_span_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 234);
  }
}
function EventsComponent_div_27_ng_template_58_i_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 30);
  }
}
function EventsComponent_div_27_ng_template_58_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 235);
    \u0275\u0275element(1, "i", 236);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Generate a live timed code for members to scan at the venue.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 237);
    \u0275\u0275listener("click", function EventsComponent_div_27_ng_template_58_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r26);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.startTimedQR());
    });
    \u0275\u0275template(5, EventsComponent_div_27_ng_template_58_span_5_Template, 1, 0, "span", 232)(6, EventsComponent_div_27_ng_template_58_i_6_Template, 1, 0, "i", 238);
    \u0275\u0275text(7, " Start Live QR ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r1.timedQrLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.timedQrLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.timedQrLoading);
  }
}
function EventsComponent_div_27_div_68_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 253);
    \u0275\u0275element(1, "i", 180);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const reg_r28 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(3, 1, reg_r28.check_in_time, "h:mm a"), " ");
  }
}
function EventsComponent_div_27_div_68_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 254);
    \u0275\u0275element(1, "i", 255);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const reg_r28 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(3, 1, reg_r28.check_out_time, "h:mm a"), " ");
  }
}
function EventsComponent_div_27_div_68_div_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 256);
    \u0275\u0275element(1, "img", 257);
    \u0275\u0275elementStart(2, "div", 258)(3, "button", 259);
    \u0275\u0275listener("click", function EventsComponent_div_27_div_68_div_14_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r29);
      const reg_r28 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.expandQr(reg_r28));
    });
    \u0275\u0275element(4, "i", 260);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 261);
    \u0275\u0275listener("click", function EventsComponent_div_27_div_68_div_14_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r29);
      const reg_r28 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.downloadQr(reg_r28));
    });
    \u0275\u0275element(6, "i", 164);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const reg_r28 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("src", reg_r28.qr_code, \u0275\u0275sanitizeUrl)("alt", reg_r28.user_name);
  }
}
function EventsComponent_div_27_div_68_ng_template_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 262)(1, "button", 263);
    \u0275\u0275listener("click", function EventsComponent_div_27_div_68_ng_template_15_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r30);
      const reg_r28 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.generateMissingQr(reg_r28));
    });
    \u0275\u0275element(2, "i", 264);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const reg_r28 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.isGeneratingQr[reg_r28.id]);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.isGeneratingQr[reg_r28.id] ? "bi-arrow-repeat spin" : "bi-qr-code");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.isGeneratingQr[reg_r28.id] ? "Gen\u2026" : "Gen QR");
  }
}
function EventsComponent_div_27_div_68_button_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r31 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 265);
    \u0275\u0275listener("click", function EventsComponent_div_27_div_68_button_18_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r31);
      const reg_r28 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.downloadReceipt(reg_r28));
    });
    \u0275\u0275element(1, "i", 266);
    \u0275\u0275elementEnd();
  }
}
function EventsComponent_div_27_div_68_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 239)(1, "div", 240);
    \u0275\u0275element(2, "i", 241);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 242)(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "small");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 243);
    \u0275\u0275template(9, EventsComponent_div_27_div_68_div_9_Template, 4, 4, "div", 244)(10, EventsComponent_div_27_div_68_div_10_Template, 4, 4, "div", 245);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 246)(12, "span", 247);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(14, EventsComponent_div_27_div_68_div_14_Template, 7, 2, "div", 248)(15, EventsComponent_div_27_div_68_ng_template_15_Template, 5, 3, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementStart(17, "div", 249);
    \u0275\u0275template(18, EventsComponent_div_27_div_68_button_18_Template, 2, 0, "button", 250);
    \u0275\u0275elementStart(19, "button", 251);
    \u0275\u0275listener("click", function EventsComponent_div_27_div_68_Template_button_click_19_listener($event) {
      const reg_r28 = \u0275\u0275restoreView(_r27).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.openMemberPreview(reg_r28);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275element(20, "i", 252);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const reg_r28 = ctx.$implicit;
    const noQr_r32 = \u0275\u0275reference(16);
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("row-completed", reg_r28.check_out_time)("row-checkin", reg_r28.check_in_time && !reg_r28.check_out_time);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(reg_r28.user_name || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(reg_r28.email);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", reg_r28.check_in_time);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", reg_r28.check_out_time);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.getStatusClass(reg_r28));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getAttendanceStatus(reg_r28));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", reg_r28.qr_code)("ngIfElse", noQr_r32);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", reg_r28.check_out_time);
  }
}
function EventsComponent_div_27_div_69_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 267);
    \u0275\u0275element(1, "i", 91);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "No registrations yet");
    \u0275\u0275elementEnd()();
  }
}
function EventsComponent_div_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 165);
    \u0275\u0275listener("click", function EventsComponent_div_27_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeAttendanceModal());
    });
    \u0275\u0275elementStart(1, "div", 166);
    \u0275\u0275listener("click", function EventsComponent_div_27_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r22);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 167)(3, "div", 168)(4, "div", 169);
    \u0275\u0275element(5, "i", 85);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div")(7, "h3");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p");
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div", 170)(13, "div", 171);
    \u0275\u0275element(14, "div", 172);
    \u0275\u0275text(15, " LIVE ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "button", 173);
    \u0275\u0275listener("click", function EventsComponent_div_27_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeAttendanceModal());
    });
    \u0275\u0275element(17, "i", 157);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 174)(19, "div", 175)(20, "div", 176)(21, "div", 177);
    \u0275\u0275element(22, "i", 178);
    \u0275\u0275elementStart(23, "span");
    \u0275\u0275text(24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "label");
    \u0275\u0275text(26, "Pending");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 179);
    \u0275\u0275element(28, "i", 180);
    \u0275\u0275elementStart(29, "span");
    \u0275\u0275text(30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "label");
    \u0275\u0275text(32, "Checked In");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 181);
    \u0275\u0275element(34, "i", 182);
    \u0275\u0275elementStart(35, "span");
    \u0275\u0275text(36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "label");
    \u0275\u0275text(38, "Completed");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(39, "div", 183)(40, "small", 184);
    \u0275\u0275element(41, "i", 185);
    \u0275\u0275text(42, " Counts refresh every 30 seconds ");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(43, EventsComponent_div_27_div_43_Template, 22, 3, "div", 186)(44, EventsComponent_div_27_div_44_Template, 7, 0, "div", 187);
    \u0275\u0275elementStart(45, "div", 188)(46, "div", 189);
    \u0275\u0275element(47, "i", 190);
    \u0275\u0275elementStart(48, "span");
    \u0275\u0275text(49, "Secure Timed QR");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "span", 191);
    \u0275\u0275text(51, "Anti-Proxy");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(52, "p", 192);
    \u0275\u0275text(53, " This QR code expires every ");
    \u0275\u0275elementStart(54, "strong");
    \u0275\u0275text(55, "30 seconds");
    \u0275\u0275elementEnd();
    \u0275\u0275text(56, " and is cryptographically signed. Screenshots or forwarded codes are automatically rejected \u2014 only the live code on screen is valid. ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(57, EventsComponent_div_27_div_57_Template, 23, 15, "div", 193)(58, EventsComponent_div_27_ng_template_58_Template, 8, 3, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(60, "div", 194)(61, "div", 195)(62, "h4");
    \u0275\u0275element(63, "i", 196);
    \u0275\u0275text(64, " Registered Members");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(65, "span", 197);
    \u0275\u0275text(66);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(67, "div", 198);
    \u0275\u0275template(68, EventsComponent_div_27_div_68_Template, 21, 13, "div", 199)(69, EventsComponent_div_27_div_69_Template, 4, 0, "div", 200);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(70, "div", 201)(71, "div", 202)(72, "span", 203);
    \u0275\u0275element(73, "i", 182);
    \u0275\u0275text(74);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(75, "span", 204);
    \u0275\u0275element(76, "i", 180);
    \u0275\u0275text(77);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(78, "span", 205);
    \u0275\u0275element(79, "i", 178);
    \u0275\u0275text(80);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(81, "button", 206);
    \u0275\u0275listener("click", function EventsComponent_div_27_Template_button_click_81_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeAttendanceModal());
    });
    \u0275\u0275text(82, " Close ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const tqrIdle_r33 = \u0275\u0275reference(59);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.selectedEvent == null ? null : ctx_r1.selectedEvent.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(11, 16, ctx_r1.selectedEvent == null ? null : ctx_r1.selectedEvent.event_date, "MMMM d, y"), " \xA0\xB7\xA0 ", ctx_r1.selectedEvent == null ? null : ctx_r1.selectedEvent.location, " ");
    \u0275\u0275advance(14);
    \u0275\u0275textInterpolate(ctx_r1.pendingCount);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.checkedInCount);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.checkedOutCount);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngIf", ctx_r1.selectedEvent == null ? null : ctx_r1.selectedEvent.event_qr_code);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !(ctx_r1.selectedEvent == null ? null : ctx_r1.selectedEvent.event_qr_code));
    \u0275\u0275advance(13);
    \u0275\u0275property("ngIf", ctx_r1.timedQrCode)("ngIfElse", tqrIdle_r33);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1("", ctx_r1.registrations.length, " registered");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.registrations);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.registrations.length === 0);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r1.checkedOutCount, " completed");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.checkedInCount, " checked in");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.pendingCount, " pending");
  }
}
function EventsComponent_div_28_img_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 290);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx_r1.previewReg.photo_url, \u0275\u0275sanitizeUrl)("alt", ctx_r1.previewReg.user_name);
  }
}
function EventsComponent_div_28_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 291);
    \u0275\u0275element(1, "i", 241);
    \u0275\u0275elementEnd();
  }
}
function EventsComponent_div_28_span_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, ", M.D.");
    \u0275\u0275elementEnd();
  }
}
function EventsComponent_div_28_strong_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 1, ctx_r1.previewReg.check_in_time, "h:mm a, MMM d"));
  }
}
function EventsComponent_div_28_strong_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong", 292);
    \u0275\u0275text(1, "Not yet");
    \u0275\u0275elementEnd();
  }
}
function EventsComponent_div_28_strong_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 1, ctx_r1.previewReg.check_out_time, "h:mm a, MMM d"));
  }
}
function EventsComponent_div_28_strong_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong", 292);
    \u0275\u0275text(1, "Not yet");
    \u0275\u0275elementEnd();
  }
}
function EventsComponent_div_28_div_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 284)(1, "span");
    \u0275\u0275text(2, "CPD Units");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", ctx_r1.previewReg.cpd_units, " units");
  }
}
function EventsComponent_div_28_div_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r35 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 281)(1, "div", 282);
    \u0275\u0275element(2, "i", 85);
    \u0275\u0275text(3, " Event QR Code ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 293);
    \u0275\u0275element(5, "img", 294);
    \u0275\u0275elementStart(6, "button", 295);
    \u0275\u0275listener("click", function EventsComponent_div_28_div_37_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r35);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.downloadQr(ctx_r1.previewReg));
    });
    \u0275\u0275element(7, "i", 164);
    \u0275\u0275text(8, " Download QR ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275property("src", ctx_r1.previewReg.qr_code, \u0275\u0275sanitizeUrl)("alt", ctx_r1.previewReg.user_name);
  }
}
function EventsComponent_div_28_div_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r36 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 281)(1, "div", 282);
    \u0275\u0275element(2, "i", 155);
    \u0275\u0275text(3, " Event QR Code ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 296);
    \u0275\u0275element(5, "i", 155);
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7, "QR not yet generated");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 297);
    \u0275\u0275listener("click", function EventsComponent_div_28_div_38_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r36);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.generateMissingQr(ctx_r1.previewReg));
    });
    \u0275\u0275element(9, "i", 264);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(8);
    \u0275\u0275property("disabled", ctx_r1.isGeneratingQr[ctx_r1.previewReg.id]);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.isGeneratingQr[ctx_r1.previewReg.id] ? "bi-arrow-repeat spin" : "bi-qr-code-scan");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.isGeneratingQr[ctx_r1.previewReg.id] ? "Generating\u2026" : "Generate QR", " ");
  }
}
function EventsComponent_div_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r34 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 268);
    \u0275\u0275listener("click", function EventsComponent_div_28_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r34);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeMemberPreview());
    });
    \u0275\u0275elementStart(1, "div", 269);
    \u0275\u0275listener("click", function EventsComponent_div_28_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r34);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 270)(3, "div", 271);
    \u0275\u0275element(4, "i", 272);
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6, "Member Preview");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 273);
    \u0275\u0275listener("click", function EventsComponent_div_28_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r34);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeMemberPreview());
    });
    \u0275\u0275element(8, "i", 157);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 274)(10, "div", 275);
    \u0275\u0275template(11, EventsComponent_div_28_img_11_Template, 1, 2, "img", 276)(12, EventsComponent_div_28_div_12_Template, 2, 0, "div", 277);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 278)(14, "h3");
    \u0275\u0275text(15);
    \u0275\u0275template(16, EventsComponent_div_28_span_16_Template, 2, 0, "span", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "p");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span", 279);
    \u0275\u0275element(20, "i", 280);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(22, "div", 281)(23, "div", 282);
    \u0275\u0275element(24, "i", 283);
    \u0275\u0275text(25, " Attendance ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 284)(27, "span");
    \u0275\u0275text(28, "Check-In");
    \u0275\u0275elementEnd();
    \u0275\u0275template(29, EventsComponent_div_28_strong_29_Template, 3, 4, "strong", 17)(30, EventsComponent_div_28_strong_30_Template, 2, 0, "strong", 285);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "div", 284)(32, "span");
    \u0275\u0275text(33, "Check-Out");
    \u0275\u0275elementEnd();
    \u0275\u0275template(34, EventsComponent_div_28_strong_34_Template, 3, 4, "strong", 17)(35, EventsComponent_div_28_strong_35_Template, 2, 0, "strong", 285);
    \u0275\u0275elementEnd();
    \u0275\u0275template(36, EventsComponent_div_28_div_36_Template, 5, 1, "div", 286);
    \u0275\u0275elementEnd();
    \u0275\u0275template(37, EventsComponent_div_28_div_37_Template, 9, 2, "div", 287)(38, EventsComponent_div_28_div_38_Template, 11, 3, "div", 287);
    \u0275\u0275elementStart(39, "div", 288)(40, "button", 289);
    \u0275\u0275listener("click", function EventsComponent_div_28_Template_button_click_40_listener() {
      \u0275\u0275restoreView(_r34);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeMemberPreview());
    });
    \u0275\u0275text(41, " Close ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(11);
    \u0275\u0275property("ngIf", ctx_r1.previewReg.photo_url);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.previewReg.photo_url);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.previewReg.user_name || "\u2014", "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.previewReg.user_name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.previewReg.email);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.getStatusClass(ctx_r1.previewReg));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.getAttendanceStatus(ctx_r1.previewReg), " ");
    \u0275\u0275advance(8);
    \u0275\u0275property("ngIf", ctx_r1.previewReg.check_in_time);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.previewReg.check_in_time);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r1.previewReg.check_out_time);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.previewReg.check_out_time);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.previewReg.cpd_units);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.previewReg.qr_code);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.previewReg.qr_code);
  }
}
var EventsComponent = class _EventsComponent {
  api;
  toast;
  http;
  zone;
  router;
  // ── View ──
  currentView = "calendar";
  // ── Calendar State ──
  calendarYear = (/* @__PURE__ */ new Date()).getFullYear();
  calendarMonth = (/* @__PURE__ */ new Date()).getMonth();
  calendarDays = [];
  selectedDate = null;
  selectedDateEvents = [];
  weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ];
  get currentMonthLabel() {
    return `${this.months[this.calendarMonth]} ${this.calendarYear}`;
  }
  get calendarStats() {
    const evs = this.eventsInCurrentMonth();
    return {
      total: evs.length,
      upcoming: evs.filter((e) => e.status === "upcoming").length,
      ongoing: evs.filter((e) => e.status === "ongoing").length,
      cpd: evs.reduce((s, e) => s + (e.cpd_units || 0), 0)
    };
  }
  // ── Events List ──
  events = [];
  filteredEvents = [];
  paginatedEvents = [];
  searchTerm = "";
  statusFilter = "all";
  typeFilter = "all";
  monthFilter = "all";
  currentPage = 1;
  pageSize = 10;
  totalPages = 1;
  distinctTypes = [];
  monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ];
  // ── Attendance Modal ──
  showAttendanceModal = false;
  selectedEvent = null;
  registrations = [];
  scannerActive = false;
  isGeneratingQr = {};
  // ── Scan Banner ──
  scanBanner = null;
  scannerStatus = "Starting camera\u2026";
  bannerTimer = null;
  attendancePollTimer = null;
  // ── QR Expand ──
  expandedQrUrl = null;
  expandedQrName = "";
  // ── Member Preview ──
  previewReg = null;
  // ── Scanner ──
  liveScanner = null;
  fileScanner = null;
  lastScanned = "";
  lastScannedTime = 0;
  scanCooldown = 3e3;
  // ── Innovation 2: Timed QR ──
  timedQrCode = null;
  // base64 data URL
  timedQrCountdown = 30;
  // seconds remaining
  timedQrDashOffset = 0;
  // SVG stroke-dashoffset for ring
  timedQrLoading = false;
  timedQrExpiresAt = 0;
  // Unix ms when current code expires
  timedQrWindowSec = 30;
  timedQrTickTimer = null;
  // setInterval for countdown tick
  timedQrRefreshTimer = null;
  // setTimeout for auto-refresh
  TQR_CIRCUMFERENCE = 2 * Math.PI * 46;
  // r=46 in SVG
  constructor(api, toast, http, zone, router) {
    this.api = api;
    this.toast = toast;
    this.http = http;
    this.zone = zone;
    this.router = router;
  }
  ngOnInit() {
    this.loadEvents();
  }
  ngOnDestroy() {
    this.destroyScanner();
    this.stopTimedQR();
    if (this.attendancePollTimer)
      clearInterval(this.attendancePollTimer);
  }
  // ── Calendar ──────────────────────────────────────────────────────
  buildCalendar() {
    const today = /* @__PURE__ */ new Date();
    const todayStr = this.toDateStr(today);
    const firstDay = new Date(this.calendarYear, this.calendarMonth, 1);
    const lastDay = new Date(this.calendarYear, this.calendarMonth + 1, 0);
    const startPad = firstDay.getDay();
    const days = [];
    for (let i = startPad - 1; i >= 0; i--) {
      const d = new Date(this.calendarYear, this.calendarMonth, -i);
      const ds = this.toDateStr(d);
      days.push({
        date: d,
        dateStr: ds,
        day: d.getDate(),
        isCurrentMonth: false,
        isToday: ds === todayStr,
        isWeekend: [0, 6].includes(d.getDay()),
        events: this.eventsOnDate(ds)
      });
    }
    for (let d = 1; d <= lastDay.getDate(); d++) {
      const date = new Date(this.calendarYear, this.calendarMonth, d);
      const ds = this.toDateStr(date);
      days.push({
        date,
        dateStr: ds,
        day: d,
        isCurrentMonth: true,
        isToday: ds === todayStr,
        isWeekend: [0, 6].includes(date.getDay()),
        events: this.eventsOnDate(ds)
      });
    }
    let next = 1;
    while (days.length % 7 !== 0) {
      const date = new Date(this.calendarYear, this.calendarMonth + 1, next++);
      const ds = this.toDateStr(date);
      days.push({
        date,
        dateStr: ds,
        day: date.getDate(),
        isCurrentMonth: false,
        isToday: ds === todayStr,
        isWeekend: [0, 6].includes(date.getDay()),
        events: this.eventsOnDate(ds)
      });
    }
    this.calendarDays = days;
  }
  toDateStr(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  eventsOnDate(ds) {
    return this.events.filter((e) => {
      if (!e.event_date)
        return false;
      return e.event_date.slice(0, 10) === ds;
    });
  }
  eventsInCurrentMonth() {
    const prefix = `${this.calendarYear}-${String(this.calendarMonth + 1).padStart(2, "0")}`;
    return this.events.filter((e) => e.event_date?.startsWith(prefix));
  }
  prevMonth() {
    if (this.calendarMonth === 0) {
      this.calendarMonth = 11;
      this.calendarYear--;
    } else
      this.calendarMonth--;
    this.selectedDate = null;
    this.selectedDateEvents = [];
    this.buildCalendar();
  }
  nextMonth() {
    if (this.calendarMonth === 11) {
      this.calendarMonth = 0;
      this.calendarYear++;
    } else
      this.calendarMonth++;
    this.selectedDate = null;
    this.selectedDateEvents = [];
    this.buildCalendar();
  }
  goToday() {
    this.calendarYear = (/* @__PURE__ */ new Date()).getFullYear();
    this.calendarMonth = (/* @__PURE__ */ new Date()).getMonth();
    this.selectDate(this.toDateStr(/* @__PURE__ */ new Date()));
    this.buildCalendar();
  }
  selectDate(ds) {
    this.selectedDate = ds;
    this.selectedDateEvents = this.eventsOnDate(ds);
    this.buildCalendar();
  }
  createOnDate(ds) {
    this.router.navigate(["/admin/events/new"], { queryParams: { date: ds } });
  }
  getEventPillClass(status) {
    if (status === "upcoming")
      return "pill-upcoming";
    if (status === "ongoing")
      return "pill-ongoing";
    return "pill-completed";
  }
  getStatusBadgeClass(status) {
    if (status === "upcoming")
      return "badge-upcoming";
    if (status === "ongoing")
      return "badge-ongoing";
    return "badge-completed";
  }
  getStatusDotClass(status) {
    return `dot-${status}`;
  }
  getSelectedDateLabel() {
    if (!this.selectedDate)
      return "";
    const d = /* @__PURE__ */ new Date(this.selectedDate + "T12:00:00");
    return d.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric"
    });
  }
  // ── Navigation ──
  setView(v) {
    this.currentView = v;
  }
  goToCreate() {
    this.router.navigate(["/admin/events/new"]);
  }
  goToEdit(event) {
    this.router.navigate(["/admin/events", event.id, "edit"]);
  }
  goToList() {
    this.router.navigate(["/admin/events"]);
  }
  getEventDotClass(status) {
    if (status === "upcoming")
      return "dot-upcoming";
    if (status === "ongoing")
      return "dot-ongoing";
    return "dot-completed";
  }
  // ── Events ──
  loadEvents() {
    this.api.get("events").subscribe({
      next: (res) => {
        this.events = res.data;
        this.applyFilters();
        this.buildCalendar();
        this.distinctTypes = [
          ...new Set(this.events.map((e) => e.type).filter(Boolean))
        ].sort();
      },
      error: () => this.toast.show("Failed to load events", "danger")
    });
  }
  applyFilters() {
    let f = [...this.events];
    if (this.searchTerm) {
      const t = this.searchTerm.toLowerCase();
      f = f.filter((e) => e.title?.toLowerCase().includes(t) || e.location?.toLowerCase().includes(t));
    }
    if (this.statusFilter !== "all")
      f = f.filter((e) => e.status === this.statusFilter);
    if (this.typeFilter !== "all")
      f = f.filter((e) => e.type === this.typeFilter);
    if (this.monthFilter !== "all") {
      f = f.filter((e) => new Date(e.event_date).toLocaleString("en-US", { month: "short" }) === this.monthFilter);
    }
    this.filteredEvents = f;
    this.totalPages = Math.ceil(f.length / this.pageSize) || 1;
    this.currentPage = 1;
    this.updatePaginated();
  }
  updatePaginated() {
    const start = (this.currentPage - 1) * this.pageSize;
    this.paginatedEvents = this.filteredEvents.slice(start, start + this.pageSize);
  }
  changePage(page) {
    this.currentPage = page;
    this.updatePaginated();
  }
  getEnrollmentPct(event) {
    return event.max_slots ? Math.min(event.enrolled / event.max_slots * 100, 100) : 0;
  }
  deleteEvent(id) {
    if (!confirm("Delete this event permanently?"))
      return;
    this.api.delete(`events/${id}`).subscribe({
      next: () => {
        this.loadEvents();
        this.toast.show("Event deleted", "danger");
      },
      error: () => this.toast.show("Delete failed", "danger")
    });
  }
  // ── Attendance Modal ──
  openAttendanceModal(event) {
    this.selectedEvent = event;
    this.showAttendanceModal = true;
    this.registrations = [];
    this.lastScanned = "";
    this.lastScannedTime = 0;
    this.scanBanner = null;
    this.scannerStatus = "Starting camera\u2026";
    this.expandedQrUrl = null;
    this.isGeneratingQr = {};
    this.loadRegistrations(event.id);
    setTimeout(() => this.startLiveScanner(), 800);
    this.attendancePollTimer = setInterval(() => {
      if (this.selectedEvent)
        this.loadRegistrations(this.selectedEvent.id);
    }, 3e4);
  }
  closeAttendanceModal() {
    this.destroyScanner();
    this.stopTimedQR();
    this.scanBanner = null;
    this.expandedQrUrl = null;
    this.showAttendanceModal = false;
    this.selectedEvent = null;
    this.registrations = [];
    if (this.bannerTimer)
      clearTimeout(this.bannerTimer);
    if (this.attendancePollTimer)
      clearInterval(this.attendancePollTimer);
    this.attendancePollTimer = null;
  }
  loadRegistrations(eventId) {
    this.api.get(`events/${eventId}/attendance`).subscribe({
      next: (res) => this.registrations = res.data,
      error: () => this.toast.show("Failed to load attendees", "danger")
    });
  }
  startLiveScanner() {
    return __async(this, null, function* () {
      try {
        if (this.liveScanner)
          yield this.stopLiveScanner();
        const element = document.getElementById("qr-live-reader");
        if (!element)
          return;
        element.innerHTML = "";
        this.scannerStatus = "Opening camera...";
        this.liveScanner = new Html5Qrcode("qr-live-reader");
        const devices = yield Html5Qrcode.getCameras();
        if (!devices || devices.length === 0) {
          this.scannerStatus = "No camera found";
          return;
        }
        let cameraId = devices[0].id;
        const backCam = devices.find((d) => d.label.toLowerCase().includes("back") || d.label.toLowerCase().includes("rear") || d.label.toLowerCase().includes("environment"));
        if (backCam)
          cameraId = backCam.id;
        const config = {
          fps: 15,
          qrbox: (w, h) => {
            const s = Math.floor(Math.min(w, h) * 0.75);
            return { width: s, height: s };
          },
          aspectRatio: 1,
          disableFlip: false,
          rememberLastUsedCamera: true
        };
        yield this.liveScanner.start(cameraId, config, (text) => {
          this.zone.run(() => this.onScanSuccess(text));
        }, () => {
        });
        this.zone.run(() => {
          this.scannerActive = true;
          this.scannerStatus = "Camera live \u2014 scan QR";
        });
        setTimeout(() => {
          const video = document.querySelector("#qr-live-reader video");
          if (video) {
            video.setAttribute("playsinline", "true");
            video.setAttribute("muted", "true");
            video.autoplay = true;
            video.muted = true;
            video.style.width = "100%";
            video.style.height = "100%";
            video.style.objectFit = "cover";
          }
        }, 500);
      } catch (err) {
        this.zone.run(() => {
          this.scannerActive = false;
          if (err?.name === "NotAllowedError" || err?.message?.includes("Permission"))
            this.scannerStatus = "Camera permission denied";
          else if (err?.message?.includes("Requested device not found"))
            this.scannerStatus = "No usable camera found";
          else
            this.scannerStatus = "Unable to start camera";
        });
      }
    });
  }
  stopLiveScanner() {
    return __async(this, null, function* () {
      try {
        if (this.liveScanner) {
          yield this.liveScanner.stop();
          yield this.liveScanner.clear();
        }
      } catch (e) {
      }
      this.liveScanner = null;
      this.scannerActive = false;
    });
  }
  destroyScanner() {
    if (this.liveScanner) {
      this.liveScanner.stop().catch(() => {
      });
      this.liveScanner = null;
    }
    if (this.fileScanner) {
      try {
        this.fileScanner.clear();
      } catch (_) {
      }
      this.fileScanner = null;
    }
    this.scannerActive = false;
  }
  onScanSuccess(decodedText) {
    const now = Date.now();
    if (decodedText === this.lastScanned && now - this.lastScannedTime < this.scanCooldown)
      return;
    this.lastScanned = decodedText;
    this.lastScannedTime = now;
    this.scannerStatus = "Processing QR\u2026";
    this.api.post(`events/${this.selectedEvent.id}/attendance/scan`, {
      qrData: decodedText
    }).subscribe({
      next: (res) => {
        this.scannerStatus = "Camera live \u2014 scan QR";
        const member = res.member || {};
        let actionLabel = "", bannerTitle = "";
        switch (res.action) {
          case "CHECK_IN":
            bannerTitle = "Checked In \u2713";
            actionLabel = `Checked in at ${(/* @__PURE__ */ new Date()).toLocaleTimeString()}`;
            break;
          case "CHECK_OUT":
            bannerTitle = "Checked Out \u2713";
            actionLabel = `Checked out \u2014 ${member.cpd_units ?? this.selectedEvent?.cpd_units ?? 0} CPD unit(s) awarded`;
            break;
          case "COMPLETED":
            bannerTitle = "Already Completed";
            actionLabel = "Attendance already fully recorded";
            break;
          default:
            bannerTitle = "Scan Processed \u2713";
            actionLabel = "";
        }
        this.showScanBanner({
          type: "success",
          title: bannerTitle,
          name: member.user_name || "Member",
          email: member.email || "",
          attendanceNote: actionLabel
        });
        this.loadRegistrations(this.selectedEvent.id);
      },
      error: (err) => {
        this.scannerStatus = "Camera live \u2014 scan QR";
        let msg = err.error?.message || "Invalid or unrecognized QR";
        if (msg === "Route not found" || msg === "Not Found" || err.status === 0)
          msg = "Server unreachable \u2014 check backend";
        this.showScanBanner({
          type: "error",
          title: "Scan Failed \u2717",
          name: msg,
          email: ""
        });
      }
    });
  }
  showScanBanner(banner) {
    if (this.bannerTimer)
      clearTimeout(this.bannerTimer);
    this.scanBanner = banner;
    this.bannerTimer = setTimeout(() => {
      this.scanBanner = null;
    }, 4500);
  }
  onQrFileUpload(event) {
    const file = event.target.files?.[0];
    if (!file)
      return;
    this.scannerStatus = "Reading QR from image\u2026";
    if (!this.fileScanner) {
      const div = document.getElementById("qr-file-reader");
      if (div)
        this.fileScanner = new Html5Qrcode("qr-file-reader");
    }
    this.fileScanner?.scanFile(file, true).then((text) => {
      this.onScanSuccess(text);
      event.target.value = "";
      this.scannerStatus = "Camera live \u2014 scan QR";
    }).catch(() => {
      this.scannerStatus = "Camera live \u2014 scan QR";
      this.toast.show("Could not read QR. Try a clearer image.", "danger");
      event.target.value = "";
    });
  }
  generateMissingQr(reg) {
    this.isGeneratingQr[reg.id] = true;
    this.api.post(`events/${this.selectedEvent.id}/attendance/${reg.id}/generate-qr`, {}).subscribe({
      next: (res) => {
        reg.qr_code = res.qrCode;
        reg.qr_data = res.qrData;
        delete this.isGeneratingQr[reg.id];
        this.toast.show("QR generated successfully", "success");
      },
      error: (err) => {
        delete this.isGeneratingQr[reg.id];
        this.toast.show(err.error?.message || "QR generation failed", "danger");
      }
    });
  }
  expandQr(reg) {
    this.expandedQrUrl = reg.qr_code || null;
    this.expandedQrName = reg.user_name || "Member";
  }
  closeExpandQr() {
    this.expandedQrUrl = null;
  }
  openMemberPreview(reg) {
    this.previewReg = reg;
  }
  closeMemberPreview() {
    this.previewReg = null;
  }
  /** Generate / regenerate the event-level QR for the currently open event */
  regenerateEventQR() {
    if (!this.selectedEvent)
      return;
    this.api.post(`events/${this.selectedEvent.id}/generate-event-qr`, {}).subscribe({
      next: (res) => {
        if (this.selectedEvent) {
          this.selectedEvent.event_qr_code = res.qrCode;
          this.selectedEvent.event_qr_data = res.qrData;
        }
        this.toast.show("Event QR generated successfully", "success");
      },
      error: (err) => this.toast.show(err.error?.message || "Failed to generate event QR", "danger")
    });
  }
  downloadQr(reg) {
    if (!reg.qr_code) {
      this.toast.show("No QR available for this member", "warning");
      return;
    }
    const link = document.createElement("a");
    link.href = reg.qr_code;
    link.download = `QR-${(reg.user_name || "member").replace(/\s+/g, "_")}-event${this.selectedEvent?.id || ""}.png`;
    link.click();
  }
  get checkedOutCount() {
    return this.registrations.filter((r) => r.check_out_time).length;
  }
  get checkedInCount() {
    return this.registrations.filter((r) => r.check_in_time && !r.check_out_time).length;
  }
  get pendingCount() {
    return this.registrations.filter((r) => !r.check_in_time).length;
  }
  getAttendanceStatus(reg) {
    if (reg.check_out_time)
      return "Completed";
    if (reg.check_in_time)
      return "Checked In";
    return "Pending";
  }
  getStatusClass(reg) {
    if (reg.check_out_time)
      return "badge-done";
    if (reg.check_in_time)
      return "badge-in";
    return "badge-pending";
  }
  downloadReceipt(reg) {
    this.api.post(`events/${this.selectedEvent.id}/attendance/receipt`, {
      registrationId: reg.id
    }).subscribe({
      next: (res) => this.openReceiptWindow(res.data),
      error: (err) => this.toast.show(err.error?.message || "Failed to generate receipt", "danger")
    });
  }
  openReceiptWindow(r) {
    const win = window.open("", "_blank", "width=700,height=800");
    if (!win)
      return;
    const checkIn = r.checkInTime ? new Date(r.checkInTime).toLocaleString() : "\u2014";
    const checkOut = r.checkOutTime ? new Date(r.checkOutTime).toLocaleString() : "\u2014";
    const evDate = r.eventDate ? new Date(r.eventDate).toLocaleDateString("en-PH", {
      year: "numeric",
      month: "long",
      day: "numeric"
    }) : "\u2014";
    win.document.write(`<!DOCTYPE html><html><head>
      <title>CPD Attendance Receipt \u2013 ${r.receiptNumber}</title>
      <style>body{font-family:'Segoe UI',sans-serif;max-width:640px;margin:40px auto;color:#222;}.header{text-align:center;border-bottom:2px solid #14362D;padding-bottom:16px;margin-bottom:24px;}.header h1{color:#14362D;font-size:1.4rem;margin:0;}.header p{margin:4px 0;color:#555;}.badge{display:inline-block;background:#14362D;color:#fff;padding:4px 12px;border-radius:20px;font-size:.8rem;margin-top:8px;}table{width:100%;border-collapse:collapse;margin:20px 0;}td{padding:10px 12px;border-bottom:1px solid #eee;}td:first-child{color:#666;width:45%;}td:last-child{font-weight:600;}.cpd-box{background:#f0faf5;border:2px solid #14362D;border-radius:8px;text-align:center;padding:16px;margin:20px 0;}.cpd-box .units{font-size:2.5rem;font-weight:800;color:#14362D;}.footer{text-align:center;font-size:.8rem;color:#999;margin-top:32px;border-top:1px solid #eee;padding-top:16px;}.print-btn{display:block;margin:24px auto;padding:10px 28px;background:#14362D;color:#fff;border:none;border-radius:6px;cursor:pointer;}@media print{.print-btn{display:none;}}</style>
      </head><body>
      <div class="header"><h1>Pampanga Medical Society</h1><p>CPD Attendance Receipt</p><span class="badge">${r.receiptNumber}</span></div>
      <table><tr><td>Member Name</td><td>${r.memberName}</td></tr><tr><td>Email</td><td>${r.email}</td></tr><tr><td>Event</td><td>${r.eventTitle}</td></tr><tr><td>Date</td><td>${evDate}</td></tr><tr><td>Venue</td><td>${r.venue || "\u2014"}</td></tr><tr><td>Check-In</td><td>${checkIn}</td></tr><tr><td>Check-Out</td><td>${checkOut}</td></tr></table>
      <div class="cpd-box"><div class="units">${r.cpdUnits}</div><small>CPD Units Earned</small></div>
      <div class="footer"><p>Official receipt issued by Pampanga Medical Society.</p><p>Receipt No: ${r.receiptNumber} | Generated: ${(/* @__PURE__ */ new Date()).toLocaleString()}</p></div>
      <button class="print-btn" onclick="window.print()">Print / Save as PDF</button>
    </body></html>`);
    win.document.close();
  }
  // ────────────────────────────────────────────────────────────────────────────
  // Innovation 2 — Timed / HMAC-signed QR helpers
  // ────────────────────────────────────────────────────────────────────────────
  /** Fetch a fresh timed QR from the backend and start the countdown ticker. */
  fetchTimedQR() {
    if (!this.selectedEvent)
      return;
    this.timedQrLoading = true;
    this.api.get(`events/${this.selectedEvent.id}/timed-qr`).subscribe({
      next: (res) => {
        this.timedQrCode = res.qrCode;
        this.timedQrExpiresAt = res.expiresAt;
        this.timedQrWindowSec = res.windowSeconds ?? 30;
        this.timedQrLoading = false;
        this._startCountdown();
      },
      error: (err) => {
        this.timedQrLoading = false;
        this.toast.show(err.error?.message || "Failed to fetch timed QR", "danger");
      }
    });
  }
  /** Called when admin clicks "Start Live QR". */
  startTimedQR() {
    this.fetchTimedQR();
  }
  /** Stop all timed-QR timers and reset state. */
  stopTimedQR() {
    if (this.timedQrTickTimer)
      clearInterval(this.timedQrTickTimer);
    if (this.timedQrRefreshTimer)
      clearTimeout(this.timedQrRefreshTimer);
    this.timedQrTickTimer = null;
    this.timedQrRefreshTimer = null;
    this.timedQrCode = null;
    this.timedQrCountdown = 30;
    this.timedQrDashOffset = 0;
  }
  _startCountdown() {
    if (this.timedQrTickTimer)
      clearInterval(this.timedQrTickTimer);
    if (this.timedQrRefreshTimer)
      clearTimeout(this.timedQrRefreshTimer);
    const window2 = this.timedQrWindowSec;
    const circumference = this.TQR_CIRCUMFERENCE;
    this.timedQrTickTimer = setInterval(() => {
      const remaining = Math.max(0, this.timedQrExpiresAt - Date.now());
      this.timedQrCountdown = Math.ceil(remaining / 1e3);
      const fraction = remaining / (window2 * 1e3);
      this.timedQrDashOffset = circumference * (1 - Math.min(1, fraction));
    }, 100);
    const msUntilRefresh = Math.max(0, this.timedQrExpiresAt - Date.now() - 1e3);
    this.timedQrRefreshTimer = setTimeout(() => {
      clearInterval(this.timedQrTickTimer);
      this.fetchTimedQR();
    }, msUntilRefresh);
  }
  static \u0275fac = function EventsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EventsComponent)(\u0275\u0275directiveInject(ApiService), \u0275\u0275directiveInject(ToastService), \u0275\u0275directiveInject(HttpClient), \u0275\u0275directiveInject(NgZone), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EventsComponent, selectors: [["app-admin-events"]], decls: 29, vars: 9, consts: [["tqrIdle", ""], ["noQr", ""], [1, "events-container"], [1, "page-nav"], [1, "pn-left"], [1, "pn-icon"], [1, "bi", "bi-calendar-event-fill"], [1, "pn-text"], [1, "pn-actions"], [1, "view-toggle"], [1, "vt-btn", 3, "click"], [1, "bi", "bi-calendar3"], [1, "vt-label"], [1, "bi", "bi-list-ul"], [1, "btn-create", 3, "click"], [1, "bi", "bi-plus-lg"], [1, "btn-create-label"], [4, "ngIf"], ["class", "list-view", 4, "ngIf"], ["class", "qr-expand-overlay", 3, "click", 4, "ngIf"], ["class", "att-overlay", 3, "click", 4, "ngIf"], ["class", "mp-overlay", 3, "click", 4, "ngIf"], [1, "cal-stats-grid"], [1, "cal-stat"], [1, "cstat-icon", "cstat-total"], [1, "cstat-label"], [1, "cstat-val"], [1, "cstat-icon", "cstat-upcoming"], [1, "bi", "bi-clock-fill"], [1, "cstat-icon", "cstat-ongoing"], [1, "bi", "bi-play-circle-fill"], [1, "cstat-icon", "cstat-cpd"], [1, "bi", "bi-mortarboard-fill"], [1, "cal-layout"], [1, "cal-card"], [1, "cal-header"], [1, "cal-month-nav"], [1, "cal-nav-btn", 3, "click"], [1, "bi", "bi-chevron-left"], [1, "cal-month-title"], [1, "bi", "bi-chevron-right"], [1, "cal-header-right"], [1, "cal-legend"], [1, "leg-item"], [1, "leg-dot", "leg-upcoming"], [1, "leg-dot", "leg-ongoing"], [1, "leg-dot", "leg-completed"], [1, "btn-today", 3, "click"], [1, "cal-dow-row"], ["class", "cal-dow", 4, "ngFor", "ngForOf"], [1, "cal-grid"], ["class", "cal-cell", 3, "cal-cell--other", "cal-cell--today", "cal-cell--weekend", "cal-cell--selected", "click", 4, "ngFor", "ngForOf"], [1, "cal-panel"], [1, "cal-dow"], [1, "cal-cell", 3, "click"], [1, "cal-day-num"], ["class", "cal-dot-row", 4, "ngIf"], [1, "cal-dot-row"], ["class", "cal-ev-dot", 3, "ngClass", "title", 4, "ngFor", "ngForOf"], ["class", "cal-dot-overflow", 4, "ngIf"], [1, "cal-ev-dot", 3, "ngClass", "title"], [1, "cal-dot-overflow"], [1, "cal-panel-empty"], [1, "bi", "bi-hand-index-thumb"], [1, "cal-panel-header"], [1, "cal-panel-date"], [1, "cal-panel-count"], [1, "btn-create-sm", 3, "click"], ["class", "cal-panel-events", 4, "ngIf"], ["class", "cal-panel-no-events", 4, "ngIf"], [1, "cal-panel-events"], ["class", "cal-panel-item", 4, "ngFor", "ngForOf"], [1, "cal-panel-item"], [1, "cpi-dot"], [1, "cpi-body"], [1, "cpi-title"], [1, "cpi-meta"], [1, "bi", "bi-geo-alt"], [1, "bi", "bi-tag"], [1, "cpi-badges"], [1, "cpi-status", 3, "ngClass"], [1, "cpi-cpd"], ["class", "cpi-slots", 4, "ngIf"], [1, "cpi-actions"], ["title", "Attendance", 1, "cpi-btn", "cpi-btn-scan", 3, "click"], [1, "bi", "bi-qr-code-scan"], ["title", "Edit", 1, "cpi-btn", "cpi-btn-edit", 3, "click"], [1, "bi", "bi-pencil-fill"], ["title", "Delete", 1, "cpi-btn", "cpi-btn-del", 3, "click"], [1, "bi", "bi-trash-fill"], [1, "cpi-slots"], [1, "bi", "bi-people"], [1, "cal-panel-no-events"], [1, "bi", "bi-calendar-x"], [1, "btn-create-date", 3, "click"], [1, "list-view"], [1, "lv-toolbar"], [1, "lv-search"], [1, "bi", "bi-search"], ["type", "text", "placeholder", "Search events or venue\u2026", 3, "ngModelChange", "ngModel"], [1, "lv-filters"], [3, "ngModelChange", "ngModel"], ["value", "all"], ["value", "upcoming"], ["value", "ongoing"], ["value", "completed"], [3, "value", 4, "ngFor", "ngForOf"], [1, "lv-result-count"], [1, "lv-table-wrap"], [1, "lv-table"], [3, "ngClass", 4, "ngFor", "ngForOf"], [1, "lv-cards"], ["class", "lv-card", 4, "ngFor", "ngForOf"], ["class", "lv-cards-empty", 4, "ngIf"], ["class", "lv-pagination", 4, "ngIf"], [3, "value"], [3, "ngClass"], [1, "td-title"], [1, "lv-ev-title"], ["class", "lv-ev-loc", 4, "ngIf"], [1, "td-date"], [1, "lv-date-main"], ["class", "lv-time", 4, "ngIf"], [1, "lv-type-pill"], [1, "lv-status-badge", 3, "ngClass"], [1, "td-enroll"], [1, "lv-enroll-wrap"], [1, "lv-enroll-bar"], [1, "lv-enroll-fill"], [1, "lv-enroll-num"], [1, "td-cpd"], [1, "td-actions"], ["title", "Attendance", 1, "lv-act-btn", "lv-act-scan", 3, "click"], ["title", "Edit", 1, "lv-act-btn", "lv-act-edit", 3, "click"], ["title", "Delete", 1, "lv-act-btn", "lv-act-del", 3, "click"], [1, "lv-ev-loc"], [1, "lv-time"], ["colspan", "7", 1, "lv-empty-row"], [1, "lv-card"], [1, "lvc-top"], [1, "lvc-title"], [1, "lvc-meta"], [1, "lvc-stats"], [1, "lvc-actions"], [1, "lv-act-btn", "lv-act-scan", 3, "click"], [1, "lv-act-btn", "lv-act-edit", 3, "click"], [1, "lv-act-btn", "lv-act-del", 3, "click"], [1, "lv-cards-empty"], [1, "lv-pagination"], [1, "lv-pg-btn", 3, "click", "disabled"], [4, "ngFor", "ngForOf"], [1, "lv-pg-btn", 3, "click"], [1, "qr-expand-overlay", 3, "click"], [1, "qr-expand-card", 3, "click"], [1, "qr-expand-header"], [1, "bi", "bi-qr-code"], [3, "click"], [1, "bi", "bi-x-lg"], [1, "qr-expand-body"], [1, "qr-expand-img", 3, "src", "alt"], [1, "qr-expand-footer"], [1, "qr-expand-hint"], [1, "bi", "bi-info-circle"], [1, "qr-expand-dl", 3, "href", "download"], [1, "bi", "bi-download"], [1, "att-overlay", 3, "click"], [1, "att-modal", 3, "click"], [1, "att-header"], [1, "att-header-left"], [1, "att-event-badge"], [2, "display", "flex", "align-items", "center", "gap", "10px"], [1, "att-live-badge"], [1, "live-dot"], [1, "att-close-btn", 3, "click"], [1, "att-body"], [1, "scanner-col"], [1, "att-summary"], [1, "as-chip", "chip-pending"], [1, "bi", "bi-hourglass-split"], [1, "as-chip", "chip-in"], [1, "bi", "bi-box-arrow-in-right"], [1, "as-chip", "chip-done"], [1, "bi", "bi-patch-check-fill"], [2, "text-align", "center", "margin-top", "6px"], [2, "font-size", "11px", "color", "#7b9085", "display", "flex", "align-items", "center", "justify-content", "center", "gap", "5px"], [1, "bi", "bi-arrow-repeat"], ["class", "event-qr-card", 4, "ngIf"], ["class", "event-qr-card eqr-missing", 4, "ngIf"], [1, "tqr-card"], [1, "tqr-header"], [1, "bi", "bi-shield-lock-fill"], [1, "tqr-badge"], [1, "tqr-desc"], ["class", "tqr-body", 4, "ngIf", "ngIfElse"], [1, "attendee-col"], [1, "attendee-list-header"], [1, "bi", "bi-people-fill"], [1, "reg-count"], [1, "attendee-list"], ["class", "attendee-row", 3, "row-completed", "row-checkin", 4, "ngFor", "ngForOf"], ["class", "attendee-empty", 4, "ngIf"], [1, "att-footer"], [1, "att-footer-stats"], [1, "fs-item", "fs-done"], [1, "fs-item", "fs-in"], [1, "fs-item", "fs-pending"], [1, "btn-close-modal", 3, "click"], [1, "event-qr-card"], [1, "eqr-title"], [1, "eqr-badge"], [1, "eqr-body"], ["alt", "Event QR", 1, "eqr-img", 3, "src"], [1, "eqr-info"], [1, "bi", "bi-info-circle-fill"], [1, "eqr-dl-btn", 3, "href", "download"], ["title", "Regenerate event QR", 1, "eqr-regen-btn", 3, "click"], [1, "event-qr-card", "eqr-missing"], [1, "eqr-regen-btn", 3, "click"], [1, "bi", "bi-plus-circle"], [1, "tqr-body"], [1, "tqr-img-wrap"], ["alt", "Timed QR", 1, "tqr-img", 3, "src"], ["viewBox", "0 0 100 100", 1, "tqr-ring"], ["cx", "50", "cy", "50", "r", "46", 1, "tqr-ring-bg"], ["cx", "50", "cy", "50", "r", "46", 1, "tqr-ring-fill"], [1, "tqr-countdown"], [1, "tqr-info"], [1, "tqr-status"], [1, "bi"], [1, "tqr-hint"], [1, "bi", "bi-phone"], [1, "tqr-refresh-btn", 3, "click", "disabled"], ["class", "spin-sm", 4, "ngIf"], ["class", "bi bi-arrow-repeat", 4, "ngIf"], [1, "spin-sm"], [1, "tqr-idle"], [1, "bi", "bi-qr-code", "tqr-idle-icon"], [1, "tqr-start-btn", 3, "click", "disabled"], ["class", "bi bi-play-circle-fill", 4, "ngIf"], [1, "attendee-row"], [1, "ar-avatar"], [1, "bi", "bi-person-fill"], [1, "ar-info"], [1, "ar-times"], ["class", "ar-time", 4, "ngIf"], ["class", "ar-time checkout", 4, "ngIf"], [1, "ar-status"], [1, "att-badge", 3, "ngClass"], ["class", "ar-qr-mini", 4, "ngIf", "ngIfElse"], [1, "ar-action"], ["class", "receipt-btn", "title", "Download Receipt", 3, "click", 4, "ngIf"], ["title", "Preview Member", 1, "preview-btn", 3, "click"], [1, "bi", "bi-person-lines-fill"], [1, "ar-time"], [1, "ar-time", "checkout"], [1, "bi", "bi-box-arrow-right"], [1, "ar-qr-mini"], [1, "ar-qr-img", 3, "src", "alt"], [1, "ar-qr-btns"], ["title", "View QR", 1, "qr-mini-btn", 3, "click"], [1, "bi", "bi-zoom-in"], ["title", "Download QR", 1, "qr-mini-btn", 3, "click"], [1, "ar-qr-mini", "ar-qr-missing"], ["title", "Generate QR", 1, "btn-gen-qr", 3, "click", "disabled"], [1, "bi", 3, "ngClass"], ["title", "Download Receipt", 1, "receipt-btn", 3, "click"], [1, "bi", "bi-file-earmark-check-fill"], [1, "attendee-empty"], [1, "mp-overlay", 3, "click"], [1, "mp-panel", 3, "click"], [1, "mp-panel-header"], [1, "mp-panel-title"], [1, "bi", "bi-person-badge-fill"], [1, "mp-close-btn", 3, "click"], [1, "mp-identity"], [1, "mp-avatar"], [3, "src", "alt", 4, "ngIf"], ["class", "mp-avatar-fallback", 4, "ngIf"], [1, "mp-name-block"], [1, "mp-att-badge", 3, "ngClass"], [1, "bi", "bi-circle-fill"], [1, "mp-section"], [1, "mp-section-title"], [1, "bi", "bi-clock-history"], [1, "mp-info-row"], ["class", "mp-none", 4, "ngIf"], ["class", "mp-info-row", 4, "ngIf"], ["class", "mp-section", 4, "ngIf"], [1, "mp-panel-footer"], [1, "mp-footer-close", 3, "click"], [3, "src", "alt"], [1, "mp-avatar-fallback"], [1, "mp-none"], [1, "mp-qr-wrap"], [1, "mp-qr-img", 3, "src", "alt"], [1, "mp-qr-dl", 3, "click"], [1, "mp-no-qr"], [1, "mp-gen-qr", 3, "click", "disabled"]], template: function EventsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 2)(1, "div", 3)(2, "div", 4)(3, "div", 5);
      \u0275\u0275element(4, "i", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div", 7)(6, "h1");
      \u0275\u0275text(7, "Events Management");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p");
      \u0275\u0275text(9, "Create, manage and track PMS events & attendance");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(10, "div", 8)(11, "div", 9)(12, "button", 10);
      \u0275\u0275listener("click", function EventsComponent_Template_button_click_12_listener() {
        return ctx.setView("calendar");
      });
      \u0275\u0275element(13, "i", 11);
      \u0275\u0275elementStart(14, "span", 12);
      \u0275\u0275text(15, "Calendar");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(16, "button", 10);
      \u0275\u0275listener("click", function EventsComponent_Template_button_click_16_listener() {
        return ctx.setView("list");
      });
      \u0275\u0275element(17, "i", 13);
      \u0275\u0275elementStart(18, "span", 12);
      \u0275\u0275text(19, "All Events");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(20, "button", 14);
      \u0275\u0275listener("click", function EventsComponent_Template_button_click_20_listener() {
        return ctx.goToCreate();
      });
      \u0275\u0275element(21, "i", 15);
      \u0275\u0275elementStart(22, "span", 16);
      \u0275\u0275text(23, "New Event");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275template(24, EventsComponent_div_24_Template, 64, 9, "div", 17)(25, EventsComponent_div_25_Template, 50, 13, "div", 18)(26, EventsComponent_div_26_Template, 17, 5, "div", 19)(27, EventsComponent_div_27_Template, 83, 19, "div", 20)(28, EventsComponent_div_28_Template, 42, 14, "div", 21);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(12);
      \u0275\u0275classProp("active", ctx.currentView === "calendar");
      \u0275\u0275advance(4);
      \u0275\u0275classProp("active", ctx.currentView === "list");
      \u0275\u0275advance(8);
      \u0275\u0275property("ngIf", ctx.currentView === "calendar");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.currentView === "list");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.expandedQrUrl);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showAttendanceModal);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.previewReg);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, TitleCasePipe, DatePipe, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel, RouterModule], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362d;\n  --primary-h: #0e2a23;\n  --accent: #2e7d6b;\n  --accent-light: #e8f5f0;\n  --bg: #f4f7f6;\n  --card: #ffffff;\n  --border: #e2e8e6;\n  --text: #0f2018;\n  --text-2: #4b5c55;\n  --text-3: #7b9085;\n  --success: #16a34a;\n  --warning: #d97706;\n  --danger: #dc2626;\n  --info: #0ea5e9;\n  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04);\n  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.08);\n  --shadow-lg: 0 12px 32px rgba(0, 0, 0, 0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.events-container[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    -apple-system,\n    sans-serif;\n  box-sizing: border-box;\n}\n@media (max-width: 1024px) {\n  .events-container[_ngcontent-%COMP%] {\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 768px) {\n  .events-container[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.page-nav[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 20px;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n}\n.pn-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.pn-icon[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 24px;\n  color: white;\n  flex-shrink: 0;\n  box-shadow: 0 6px 14px rgba(20, 54, 45, 0.28);\n}\n.pn-text[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--text);\n  margin: 0;\n  line-height: 1.2;\n}\n.pn-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-2);\n  margin: 2px 0 0;\n}\n.pn-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.view-toggle[_ngcontent-%COMP%] {\n  display: flex;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  overflow: hidden;\n  background: var(--card);\n  box-shadow: var(--shadow-sm);\n}\n.vt-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 16px;\n  border: none;\n  background: transparent;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-3);\n  cursor: pointer;\n  transition: var(--t);\n}\n.vt-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n.vt-btn[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  color: var(--primary);\n}\n.vt-btn.active[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n}\n.btn-create[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 9px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  border: none;\n  border-radius: var(--r);\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n  box-shadow: 0 2px 8px rgba(20, 54, 45, 0.2);\n}\n.btn-create[_ngcontent-%COMP%]:hover {\n  opacity: 0.9;\n  transform: translateY(-1px);\n}\n.cal-stats-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 14px;\n  margin-bottom: 20px;\n}\n@media (max-width: 900px) {\n  .cal-stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 500px) {\n  .cal-stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n.cal-stat[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 16px 18px;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.cal-stat[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n}\n.cstat-icon[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 18px;\n  flex-shrink: 0;\n}\n.cstat-total[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  color: var(--primary);\n}\n.cstat-upcoming[_ngcontent-%COMP%] {\n  background: #eff6ff;\n  color: #2563eb;\n}\n.cstat-ongoing[_ngcontent-%COMP%] {\n  background: #f0fdf4;\n  color: #16a34a;\n}\n.cstat-cpd[_ngcontent-%COMP%] {\n  background: #fef9c3;\n  color: #d97706;\n}\n.cstat-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-3);\n  font-weight: 500;\n}\n.cstat-val[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 800;\n  color: var(--text);\n  line-height: 1;\n  margin-top: 2px;\n}\n.cal-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 340px;\n  gap: 20px;\n  align-items: start;\n}\n@media (max-width: 1100px) {\n  .cal-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 300px;\n  }\n}\n@media (max-width: 900px) {\n  .cal-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.cal-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-xl);\n  box-shadow: var(--shadow-md);\n  overflow: hidden;\n}\n.cal-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 16px 20px;\n  border-bottom: 1px solid var(--border);\n  flex-wrap: wrap;\n  gap: 10px;\n}\n.cal-month-nav[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.cal-month-title[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--text);\n  min-width: 160px;\n  text-align: center;\n}\n.cal-nav-btn[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  background: transparent;\n  color: var(--text-2);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 13px;\n  transition: var(--t);\n}\n.cal-nav-btn[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.cal-header-right[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.cal-legend[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n}\n.leg-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 11px;\n  color: var(--text-3);\n}\n.leg-dot[_ngcontent-%COMP%] {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  flex-shrink: 0;\n}\n.leg-upcoming[_ngcontent-%COMP%] {\n  background: #1d9e75;\n}\n.leg-ongoing[_ngcontent-%COMP%] {\n  background: #378add;\n}\n.leg-completed[_ngcontent-%COMP%] {\n  background: #888780;\n}\n.btn-today[_ngcontent-%COMP%] {\n  padding: 6px 14px;\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  background: transparent;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-2);\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-today[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.cal-dow-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(7, 1fr);\n  background: var(--bg);\n  border-bottom: 1px solid var(--border);\n}\n.cal-dow[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 10px 4px;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--text-2);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.cal-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(7, 1fr);\n}\n.cal-cell[_ngcontent-%COMP%] {\n  min-height: 100px;\n  padding: 6px 6px 4px;\n  border-right: 1px solid var(--border);\n  border-bottom: 1px solid var(--border);\n  cursor: pointer;\n  transition: background var(--t);\n  position: relative;\n}\n.cal-cell[_ngcontent-%COMP%]:nth-child(7n) {\n  border-right: none;\n}\n.cal-cell[_ngcontent-%COMP%]:hover {\n  background: rgba(46, 125, 107, 0.06);\n}\n.cal-cell--other[_ngcontent-%COMP%] {\n  background: var(--bg);\n}\n.cal-cell--other[_ngcontent-%COMP%]   .cal-day-num[_ngcontent-%COMP%] {\n  color: var(--text-3);\n}\n.cal-cell--weekend[_ngcontent-%COMP%] {\n  background: rgba(244, 247, 246, 0.6);\n}\n.cal-cell--selected[_ngcontent-%COMP%] {\n  background: rgba(232, 245, 240, 0.5);\n  box-shadow: inset 0 0 0 2px var(--accent);\n}\n.cal-day-num[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--text-2);\n  width: 28px;\n  height: 28px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-bottom: 6px;\n  border-radius: 50%;\n}\n.today-badge[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white !important;\n  box-shadow: 0 2px 6px rgba(20, 54, 45, 0.3);\n}\n.cal-dot-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 4px;\n  margin-top: 2px;\n  margin-bottom: 4px;\n  justify-content: center;\n}\n.cal-ev-dot[_ngcontent-%COMP%] {\n  width: 12px;\n  height: 12px;\n  border-radius: 50%;\n  display: inline-block;\n  flex-shrink: 0;\n  transition: transform 0.1s ease;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);\n}\n.cal-ev-dot[_ngcontent-%COMP%]:hover {\n  transform: scale(1.2);\n}\n.dot-upcoming[_ngcontent-%COMP%] {\n  background: #1d9e75;\n  border: 1px solid rgba(255, 255, 255, 0.3);\n}\n.dot-ongoing[_ngcontent-%COMP%] {\n  background: #378add;\n  border: 1px solid rgba(255, 255, 255, 0.3);\n}\n.dot-completed[_ngcontent-%COMP%] {\n  background: #888780;\n  border: 1px solid rgba(255, 255, 255, 0.3);\n}\n.cal-dot-overflow[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  color: var(--text-3);\n  background: var(--bg);\n  border-radius: 12px;\n  padding: 0 5px;\n  line-height: 16px;\n  margin-left: 2px;\n}\n.cal-ev-label[_ngcontent-%COMP%] {\n  font-size: 9px;\n  line-height: 1.3;\n  color: var(--text-2);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  text-align: center;\n  background: rgba(0, 0, 0, 0.04);\n  border-radius: 12px;\n  padding: 2px 4px;\n  margin-top: 2px;\n}\n.cal-ev-label--multi[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  color: var(--primary);\n  font-weight: 600;\n}\n.cal-more[_ngcontent-%COMP%] {\n  font-size: 9px;\n  color: var(--text-3);\n  margin-top: 2px;\n  text-align: center;\n  font-weight: 500;\n}\n.cal-panel[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-xl);\n  box-shadow: var(--shadow-md);\n  overflow: hidden;\n  min-height: 400px;\n  display: flex;\n  flex-direction: column;\n}\n.cal-panel-empty[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 48px 20px;\n  color: var(--text-3);\n  text-align: center;\n}\n.cal-panel-empty[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 42px;\n  margin-bottom: 12px;\n  display: block;\n}\n.cal-panel-empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  margin: 0;\n}\n.cal-panel-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  padding: 16px 18px;\n  border-bottom: 1px solid var(--border);\n  gap: 10px;\n}\n.cal-panel-date[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text);\n  margin-bottom: 2px;\n}\n.cal-panel-count[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-3);\n}\n.btn-create-sm[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 6px 14px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  white-space: nowrap;\n  flex-shrink: 0;\n  transition: var(--t);\n}\n.btn-create-sm[_ngcontent-%COMP%]:hover {\n  opacity: 0.88;\n}\n.cal-panel-events[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow-y: auto;\n  padding: 8px 0;\n}\n.cal-panel-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  padding: 12px 16px;\n  border-bottom: 1px solid rgba(226, 232, 230, 0.5);\n  transition: background var(--t);\n}\n.cal-panel-item[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.cal-panel-item[_ngcontent-%COMP%]:hover {\n  background: rgba(232, 245, 240, 0.3);\n}\n.cpi-dot[_ngcontent-%COMP%] {\n  width: 12px;\n  height: 12px;\n  border-radius: 50%;\n  flex-shrink: 0;\n  margin-top: 4px;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);\n}\n.cpi-body[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.cpi-title[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text);\n  margin-bottom: 4px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.cpi-meta[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n  margin-bottom: 6px;\n}\n.cpi-meta[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-3);\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.cpi-meta[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 10px;\n}\n.cpi-badges[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.cpi-status[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  padding: 2px 8px;\n  border-radius: 20px;\n  white-space: nowrap;\n}\n.badge-upcoming[_ngcontent-%COMP%] {\n  background: #e1f5ee;\n  color: #085041;\n}\n.badge-ongoing[_ngcontent-%COMP%] {\n  background: #e6f1fb;\n  color: #0c447c;\n}\n.badge-completed[_ngcontent-%COMP%] {\n  background: #f1efe8;\n  color: #444441;\n}\n.cpi-cpd[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  padding: 2px 8px;\n  border-radius: 20px;\n  background: #fef9c3;\n  color: #92400e;\n  white-space: nowrap;\n}\n.cpi-slots[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: var(--text-3);\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.cpi-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  flex-shrink: 0;\n}\n.cpi-btn[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  border: none;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 13px;\n  cursor: pointer;\n  transition: var(--t);\n}\n.cpi-btn-scan[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  color: var(--primary);\n}\n.cpi-btn-scan[_ngcontent-%COMP%]:hover {\n  background: #c7e9df;\n}\n.cpi-btn-edit[_ngcontent-%COMP%] {\n  background: #eff6ff;\n  color: #2563eb;\n}\n.cpi-btn-edit[_ngcontent-%COMP%]:hover {\n  background: #bfdbfe;\n}\n.cpi-btn-del[_ngcontent-%COMP%] {\n  background: #fef2f2;\n  color: #dc2626;\n}\n.cpi-btn-del[_ngcontent-%COMP%]:hover {\n  background: #fecaca;\n}\n.cal-panel-no-events[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 40px 20px;\n  color: var(--text-3);\n  text-align: center;\n}\n.cal-panel-no-events[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 42px;\n  margin-bottom: 12px;\n}\n.cal-panel-no-events[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  margin: 0 0 16px;\n}\n.btn-create-date[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 9px 18px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  border: none;\n  border-radius: var(--r);\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-create-date[_ngcontent-%COMP%]:hover {\n  opacity: 0.9;\n}\n.filters-bar[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 14px 20px;\n  margin-bottom: 24px;\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  flex-wrap: wrap;\n  box-shadow: var(--shadow-sm);\n}\n@media (max-width: 768px) {\n  .filters-bar[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n}\n.search-wrap[_ngcontent-%COMP%] {\n  flex: 1;\n  position: relative;\n}\n.search-wrap[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 12px;\n  top: 50%;\n  transform: translateY(-50%);\n  color: var(--text-3);\n  font-size: 14px;\n  pointer-events: none;\n}\n.search-wrap[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 10px 14px 10px 36px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  font-size: 13px;\n  color: var(--text);\n  background: var(--bg);\n  outline: none;\n  transition: var(--t);\n}\n.search-wrap[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.filter-selects[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.filter-group[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 30px;\n  padding: 7px 14px;\n}\n.filter-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-3);\n  white-space: nowrap;\n}\n.filter-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  border: none;\n  background: transparent;\n  font-size: 13px;\n  color: var(--text);\n  outline: none;\n  cursor: pointer;\n}\n.table-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-xl);\n  box-shadow: var(--shadow-md);\n  overflow: hidden;\n}\n.table-card-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 18px 24px;\n  border-bottom: 1px solid var(--border);\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.tch-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.tch-left[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--text);\n  margin: 0;\n}\n.result-count[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  color: var(--primary);\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 600;\n}\n.table-responsive[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.events-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n.events-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  background: var(--bg);\n}\n.events-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  padding: 12px 16px;\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--text-2);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  text-align: left;\n  border-bottom: 1px solid var(--border);\n}\n.events-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 14px 16px;\n  font-size: 13px;\n  color: var(--text-2);\n  border-bottom: 1px solid rgba(226, 232, 230, 0.6);\n  vertical-align: middle;\n}\n.event-row[_ngcontent-%COMP%] {\n  transition: var(--t);\n}\n.event-row[_ngcontent-%COMP%]:hover {\n  background: rgba(46, 125, 107, 0.04);\n}\n.event-row[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\n  border-bottom: none;\n}\n.event-title-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n}\n.event-title-wrap[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text);\n  margin-bottom: 2px;\n}\n.event-title-wrap[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--text-3);\n  font-size: 11px;\n}\n.event-type-dot[_ngcontent-%COMP%] {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  flex-shrink: 0;\n  margin-top: 4px;\n}\n.dot-seminar[_ngcontent-%COMP%] {\n  background: #3b82f6;\n}\n.dot-convention[_ngcontent-%COMP%] {\n  background: #f59e0b;\n}\n.dot-webinar[_ngcontent-%COMP%] {\n  background: #10b981;\n}\n.dot-mission[_ngcontent-%COMP%] {\n  background: #8b5cf6;\n}\n.dot-workshop[_ngcontent-%COMP%] {\n  background: #ef4444;\n}\n.date-cell[_ngcontent-%COMP%]   .date-main[_ngcontent-%COMP%] {\n  display: block;\n  font-weight: 600;\n  color: var(--text);\n}\n.date-cell[_ngcontent-%COMP%]   .date-time[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-3);\n}\n.type-chip[_ngcontent-%COMP%] {\n  padding: 3px 10px;\n  background: var(--accent-light);\n  color: var(--primary);\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 600;\n  display: inline-block;\n}\n.cpd-badge[_ngcontent-%COMP%] {\n  padding: 3px 10px;\n  background: #fef9c3;\n  color: #92400e;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 700;\n  display: inline-block;\n}\n.enrollment-cell[_ngcontent-%COMP%] {\n  min-width: 120px;\n}\n.enroll-track[_ngcontent-%COMP%] {\n  height: 5px;\n  background: var(--border);\n  border-radius: 10px;\n  overflow: hidden;\n  margin-bottom: 4px;\n}\n.enroll-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 10px;\n}\n.enroll-text[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-3);\n}\n.status-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 4px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 700;\n}\n.status-badge.badge-upcoming[_ngcontent-%COMP%] {\n  background: #eff6ff;\n  color: #2563eb;\n}\n.status-badge.badge-ongoing[_ngcontent-%COMP%] {\n  background: #f0fdf4;\n  color: #16a34a;\n}\n.status-badge.badge-completed[_ngcontent-%COMP%] {\n  background: #f1f5f9;\n  color: #64748b;\n}\n.btn-attendance[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 6px 14px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: var(--t);\n  white-space: nowrap;\n}\n.btn-attendance[_ngcontent-%COMP%]:hover {\n  background: var(--primary-h);\n}\n.actions-cell[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  align-items: center;\n}\n.action-btn[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border: none;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 14px;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-edit[_ngcontent-%COMP%] {\n  background: #eff6ff;\n  color: #2563eb;\n}\n.btn-edit[_ngcontent-%COMP%]:hover {\n  background: #bfdbfe;\n}\n.btn-delete[_ngcontent-%COMP%] {\n  background: #fef2f2;\n  color: #dc2626;\n}\n.btn-delete[_ngcontent-%COMP%]:hover {\n  background: #fecaca;\n}\n.empty-row[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 52px 20px !important;\n  color: var(--text-3);\n}\n.empty-row[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 42px;\n  display: block;\n  margin-bottom: 10px;\n}\n.empty-row[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  margin: 0;\n}\n.pagination[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  flex-wrap: wrap;\n}\n.pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  padding: 7px 14px;\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  background: var(--card);\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-2);\n  cursor: pointer;\n  transition: var(--t);\n}\n.pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n.page-numbers[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4px;\n}\n.page-numbers[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  padding: 0;\n  justify-content: center;\n  font-size: 13px;\n}\n.page-numbers[_ngcontent-%COMP%]   button.current[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  border-color: var(--primary);\n}\n.att-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.65);\n  backdrop-filter: blur(6px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 2000;\n  padding: 16px;\n  animation: _ngcontent-%COMP%_fadeIn 0.2s ease;\n}\n.att-modal[_ngcontent-%COMP%] {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  width: 100%;\n  max-width: 1100px;\n  max-height: 92vh;\n  display: flex;\n  flex-direction: column;\n  box-shadow: var(--shadow-lg);\n  animation: _ngcontent-%COMP%_slideUp 0.22s ease;\n  overflow: hidden;\n}\n.att-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 20px 24px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      #1d5244);\n  color: white;\n  flex-shrink: 0;\n  flex-wrap: wrap;\n  gap: 10px;\n}\n.att-header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.att-header-left[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 17px;\n  font-weight: 800;\n  margin: 0;\n}\n.att-header-left[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 12px;\n  opacity: 0.75;\n  margin: 3px 0 0;\n}\n.att-event-badge[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  background: rgba(255, 255, 255, 0.15);\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  flex-shrink: 0;\n}\n.att-close-btn[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  background: rgba(255, 255, 255, 0.12);\n  border: none;\n  border-radius: 10px;\n  color: white;\n  font-size: 16px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n}\n.att-close-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.22);\n}\n.att-live-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  background: #dcfce7;\n  color: #16a34a;\n  font-size: 11px;\n  font-weight: 600;\n  padding: 4px 10px;\n  border-radius: 20px;\n}\n.live-dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: #16a34a;\n  animation: _ngcontent-%COMP%_pulse-dot 1.5s infinite;\n}\n.att-body[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 340px 1fr;\n  flex: 1;\n  overflow: hidden;\n}\n@media (max-width: 768px) {\n  .att-body[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.scanner-col[_ngcontent-%COMP%] {\n  border-right: 1px solid var(--border);\n  display: flex;\n  flex-direction: column;\n  overflow-y: auto;\n  background: #f9fbfa;\n}\n.scanner-card[_ngcontent-%COMP%] {\n  padding: 20px;\n  flex: 1;\n}\n.sc-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text);\n  margin-bottom: 14px;\n}\n.sc-title[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n}\n.sc-pulse[_ngcontent-%COMP%] {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: var(--text-3);\n}\n.pulse-active[_ngcontent-%COMP%] {\n  background: #16a34a;\n  animation: _ngcontent-%COMP%_pulse-dot 1.4s ease infinite;\n}\n.scan-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 11px 14px;\n  border-radius: 10px;\n  margin-bottom: 12px;\n  border: 1px solid transparent;\n  animation: _ngcontent-%COMP%_fadeIn 0.2s ease;\n}\n.banner-success[_ngcontent-%COMP%] {\n  background: #f0fdf4;\n  border-color: #bbf7d0;\n}\n.banner-success[_ngcontent-%COMP%]   .sb-icon[_ngcontent-%COMP%] {\n  color: #16a34a;\n}\n.banner-error[_ngcontent-%COMP%] {\n  background: #fef2f2;\n  border-color: #fecaca;\n}\n.banner-error[_ngcontent-%COMP%]   .sb-icon[_ngcontent-%COMP%] {\n  color: #dc2626;\n}\n.sb-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.sb-body[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.sb-body[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--text);\n}\n.sb-name[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text);\n  margin-top: 2px;\n}\n.sb-email[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: var(--text-3);\n  display: block;\n}\n.scanner-status-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 12px;\n  font-size: 12px;\n  color: var(--text-2);\n  font-weight: 500;\n}\n.ssb-dot[_ngcontent-%COMP%] {\n  width: 9px;\n  height: 9px;\n  border-radius: 50%;\n}\n.dot-ready[_ngcontent-%COMP%] {\n  background: #16a34a;\n  animation: _ngcontent-%COMP%_pulse-dot 1.4s ease infinite;\n}\n.dot-offline[_ngcontent-%COMP%] {\n  background: #9ca3af;\n}\n.scanner-viewport[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  aspect-ratio: 1;\n  max-width: 300px;\n  margin: 0 auto 14px;\n  background: #0a0a0a;\n  border-radius: 14px;\n  overflow: hidden;\n}\n.live-reader-host[_ngcontent-%COMP%] {\n  width: 100% !important;\n  height: 100% !important;\n}\n#qr-live-reader[_ngcontent-%COMP%]   video[_ngcontent-%COMP%] {\n  width: 100% !important;\n  height: 100% !important;\n  object-fit: cover !important;\n}\n.scanner-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  z-index: 10;\n}\n.sv-corner[_ngcontent-%COMP%] {\n  position: absolute;\n  width: 24px;\n  height: 24px;\n}\n.sv-tl[_ngcontent-%COMP%] {\n  top: 10px;\n  left: 10px;\n  border-top: 3px solid #22c55e;\n  border-left: 3px solid #22c55e;\n  border-radius: 4px 0 0 0;\n}\n.sv-tr[_ngcontent-%COMP%] {\n  top: 10px;\n  right: 10px;\n  border-top: 3px solid #22c55e;\n  border-right: 3px solid #22c55e;\n  border-radius: 0 4px 0 0;\n}\n.sv-bl[_ngcontent-%COMP%] {\n  bottom: 10px;\n  left: 10px;\n  border-bottom: 3px solid #22c55e;\n  border-left: 3px solid #22c55e;\n  border-radius: 0 0 0 4px;\n}\n.sv-br[_ngcontent-%COMP%] {\n  bottom: 10px;\n  right: 10px;\n  border-bottom: 3px solid #22c55e;\n  border-right: 3px solid #22c55e;\n  border-radius: 0 0 4px 0;\n}\n.sv-line[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 10px;\n  right: 10px;\n  height: 2px;\n  background:\n    linear-gradient(\n      90deg,\n      transparent,\n      #22c55e,\n      transparent);\n  animation: _ngcontent-%COMP%_scan-line 2s ease-in-out infinite;\n  box-shadow: 0 0 8px rgba(34, 197, 94, 0.6);\n}\n.scanner-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  margin-bottom: 14px;\n  flex-wrap: wrap;\n  justify-content: center;\n}\n.sa-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 14px;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: var(--t);\n  border: none;\n}\n.sa-stop[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: var(--danger);\n}\n.sa-stop[_ngcontent-%COMP%]:hover {\n  background: #fecaca;\n}\n.sa-start[_ngcontent-%COMP%] {\n  background: #f0fdf4;\n  color: #16a34a;\n  border: 1px solid #bbf7d0;\n}\n.sa-start[_ngcontent-%COMP%]:hover {\n  background: #dcfce7;\n}\n.sa-upload[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  color: var(--primary);\n  border: 1px solid rgba(46, 125, 107, 0.2);\n}\n.sa-upload[_ngcontent-%COMP%]:hover {\n  background: #c7e9df;\n}\n.att-summary[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0;\n  border-top: 1px solid var(--border);\n  flex-shrink: 0;\n}\n.as-chip[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 12px 8px;\n  gap: 4px;\n  border-right: 1px solid var(--border);\n}\n.as-chip[_ngcontent-%COMP%]:last-child {\n  border-right: none;\n}\n.as-chip[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.as-chip[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--text);\n}\n.as-chip[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: var(--text-3);\n  font-weight: 500;\n}\n.chip-pending[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--warning);\n}\n.chip-in[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #2563eb;\n}\n.chip-done[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.attendee-col[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n}\n.attendee-list-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 16px 20px;\n  border-bottom: 1px solid var(--border);\n  flex-shrink: 0;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.attendee-list-header[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text);\n  margin: 0;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.attendee-list-header[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n}\n.reg-count[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  color: var(--primary);\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 600;\n}\n.attendee-list[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow-y: auto;\n  padding: 8px 0;\n}\n.attendee-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 36px 1fr auto auto 60px 36px;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 16px;\n  transition: var(--t);\n  border-bottom: 1px solid rgba(226, 232, 230, 0.4);\n}\n@media (max-width: 900px) {\n  .attendee-row[_ngcontent-%COMP%] {\n    grid-template-columns: 36px 1fr auto auto;\n  }\n  .ar-qr-mini[_ngcontent-%COMP%], \n   .ar-action[_ngcontent-%COMP%] {\n    grid-column: span 2;\n    justify-self: start;\n  }\n}\n.attendee-row[_ngcontent-%COMP%]:hover {\n  background: rgba(232, 245, 240, 0.3);\n}\n.row-checkin[_ngcontent-%COMP%] {\n  background: rgba(239, 246, 255, 0.4);\n}\n.row-completed[_ngcontent-%COMP%] {\n  background: rgba(240, 253, 244, 0.4);\n}\n.ar-avatar[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  background: var(--accent-light);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 16px;\n  color: var(--primary);\n  flex-shrink: 0;\n}\n.ar-info[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.ar-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.ar-info[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-3);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  display: block;\n}\n.ar-times[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  min-width: 80px;\n}\n.ar-time[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 11px;\n  color: var(--text-2);\n}\n.ar-time[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #2563eb;\n  font-size: 10px;\n}\n.ar-time.checkout[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.att-badge[_ngcontent-%COMP%] {\n  padding: 3px 9px;\n  border-radius: 20px;\n  font-size: 10px;\n  font-weight: 700;\n  white-space: nowrap;\n}\n.badge-pending[_ngcontent-%COMP%] {\n  background: #fef9c3;\n  color: #92400e;\n}\n.badge-in[_ngcontent-%COMP%] {\n  background: #eff6ff;\n  color: #1d4ed8;\n}\n.badge-done[_ngcontent-%COMP%] {\n  background: #f0fdf4;\n  color: #15803d;\n}\n.receipt-btn[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  background: var(--accent-light);\n  border: none;\n  border-radius: 8px;\n  color: var(--primary);\n  font-size: 14px;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n}\n.receipt-btn[_ngcontent-%COMP%]:hover {\n  background: #c7e9df;\n}\n.preview-btn[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  background: #eff6ff;\n  border: none;\n  border-radius: 8px;\n  color: #3b82f6;\n  font-size: 14px;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n}\n.preview-btn[_ngcontent-%COMP%]:hover {\n  background: #3b82f6;\n  color: white;\n}\n.ar-qr-mini[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n  width: 60px;\n  flex-shrink: 0;\n}\n.ar-qr-img[_ngcontent-%COMP%] {\n  width: 46px;\n  height: 46px;\n  border-radius: 8px;\n  border: 1px solid var(--border);\n  object-fit: contain;\n  background: white;\n}\n.ar-qr-btns[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 3px;\n}\n.qr-mini-btn[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 22px;\n  border: none;\n  border-radius: 5px;\n  background: var(--accent-light);\n  color: var(--primary);\n  font-size: 10px;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n}\n.qr-mini-btn[_ngcontent-%COMP%]:hover {\n  background: #c7e9df;\n}\n.ar-qr-missing[_ngcontent-%COMP%] {\n  width: 60px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.btn-gen-qr[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 2px;\n  width: 58px;\n  height: 54px;\n  background: var(--accent-light);\n  border: 1px dashed rgba(46, 125, 107, 0.4);\n  border-radius: 8px;\n  cursor: pointer;\n  transition: var(--t);\n  padding: 0;\n}\n.btn-gen-qr[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 15px;\n  color: var(--accent);\n}\n.btn-gen-qr[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 8px;\n  font-weight: 600;\n  color: var(--accent);\n}\n.btn-gen-qr[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #c7e9df;\n  border-color: var(--accent);\n}\n.btn-gen-qr[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.attendee-empty[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 48px 20px;\n  color: var(--text-3);\n}\n.attendee-empty[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 42px;\n  display: block;\n  margin-bottom: 10px;\n}\n.attendee-empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  margin: 0;\n}\n.att-footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 14px 24px;\n  border-top: 1px solid var(--border);\n  background: var(--bg);\n  flex-shrink: 0;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.att-footer-stats[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 20px;\n  flex-wrap: wrap;\n}\n.fs-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 13px;\n  font-weight: 500;\n}\n.fs-done[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.fs-in[_ngcontent-%COMP%] {\n  color: #2563eb;\n}\n.fs-pending[_ngcontent-%COMP%] {\n  color: var(--warning);\n}\n.btn-close-modal[_ngcontent-%COMP%] {\n  padding: 9px 20px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-2);\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-close-modal[_ngcontent-%COMP%]:hover {\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.qr-expand-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.75);\n  backdrop-filter: blur(8px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 3000;\n  padding: 16px;\n  animation: _ngcontent-%COMP%_fadeIn 0.15s ease;\n}\n.qr-expand-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  width: 100%;\n  max-width: 400px;\n  box-shadow: var(--shadow-lg);\n  animation: _ngcontent-%COMP%_slideUp 0.2s ease;\n  overflow: hidden;\n}\n.qr-expand-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 16px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n}\n.qr-expand-header[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  margin: 0;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.qr-expand-header[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  background: rgba(255, 255, 255, 0.15);\n  border: none;\n  border-radius: 8px;\n  color: white;\n  font-size: 14px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.qr-expand-header[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.25);\n}\n.qr-expand-body[_ngcontent-%COMP%] {\n  padding: 28px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: #fafafa;\n}\n.qr-expand-img[_ngcontent-%COMP%] {\n  width: 260px;\n  height: auto;\n  max-width: 100%;\n  object-fit: contain;\n  border-radius: 12px;\n  border: 1px solid var(--border);\n  background: white;\n}\n.qr-expand-footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 14px 20px;\n  border-top: 1px solid var(--border);\n  background: var(--bg);\n  flex-wrap: wrap;\n  gap: 10px;\n}\n.qr-expand-hint[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-3);\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.qr-expand-hint[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #2563eb;\n}\n.qr-expand-dl[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 7px 16px;\n  background: var(--primary);\n  color: white;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  text-decoration: none;\n  transition: var(--t);\n}\n.qr-expand-dl[_ngcontent-%COMP%]:hover {\n  background: var(--primary-h);\n}\n.mp-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 1100;\n  background: rgba(0, 0, 0, 0.45);\n  backdrop-filter: blur(2px);\n  display: flex;\n  justify-content: flex-end;\n  animation: _ngcontent-%COMP%_mpFadeIn 0.2s ease;\n}\n.mp-panel[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 380px;\n  height: 100%;\n  background: #fff;\n  display: flex;\n  flex-direction: column;\n  box-shadow: -8px 0 40px rgba(0, 0, 0, 0.18);\n  animation: _ngcontent-%COMP%_mpSlideIn 0.25s cubic-bezier(0.2, 0.9, 0.4, 1);\n  overflow-y: auto;\n}\n.mp-panel-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 18px 20px;\n  border-bottom: 1px solid #e2e8e6;\n  position: sticky;\n  top: 0;\n  background: #fff;\n  z-index: 1;\n}\n.mp-panel-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 15px;\n  font-weight: 700;\n  color: #0f2018;\n}\n.mp-panel-title[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #2e7d6b;\n  font-size: 18px;\n}\n.mp-close-btn[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border-radius: 8px;\n  border: none;\n  cursor: pointer;\n  background: #f4f7f6;\n  color: #4b5c55;\n  font-size: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.mp-close-btn[_ngcontent-%COMP%]:hover {\n  background: #e2e8e6;\n}\n.mp-identity[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 20px;\n  background:\n    linear-gradient(\n      135deg,\n      #14362d,\n      #2e7d6b);\n}\n.mp-avatar[_ngcontent-%COMP%] {\n  width: 64px;\n  height: 64px;\n  border-radius: 50%;\n  flex-shrink: 0;\n  border: 3px solid rgba(255, 255, 255, 0.35);\n  overflow: hidden;\n}\n.mp-avatar[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.mp-avatar-fallback[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  background: rgba(255, 255, 255, 0.15);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 28px;\n  color: rgba(255, 255, 255, 0.7);\n}\n.mp-name-block[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.mp-name-block[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n  color: #fff;\n  margin: 0 0 3px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.mp-name-block[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: rgba(255, 255, 255, 0.65);\n  margin: 0 0 8px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.mp-att-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 11px;\n  font-weight: 700;\n  padding: 3px 10px;\n  border-radius: 20px;\n  background: rgba(255, 255, 255, 0.15);\n  color: #fff;\n}\n.mp-att-badge[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 8px;\n}\n.mp-section[_ngcontent-%COMP%] {\n  padding: 16px 20px;\n  border-bottom: 1px solid #f1f5f4;\n}\n.mp-section-title[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  font-weight: 700;\n  color: #7b9085;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  margin-bottom: 12px;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.mp-section-title[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #2e7d6b;\n}\n.mp-info-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 7px 0;\n  border-bottom: 1px solid #f4f7f6;\n}\n.mp-info-row[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.mp-info-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #7b9085;\n}\n.mp-info-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #0f2018;\n  font-weight: 600;\n}\n.mp-info-row[_ngcontent-%COMP%]   .mp-none[_ngcontent-%COMP%] {\n  color: #cbd5e1;\n  font-weight: 400;\n}\n.mp-qr-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 12px;\n  padding-top: 4px;\n}\n.mp-qr-img[_ngcontent-%COMP%] {\n  width: 160px;\n  height: auto;\n  border-radius: 12px;\n  border: 1px solid #e2e8e6;\n}\n.mp-qr-dl[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 18px;\n  background: #14362d;\n  color: #fff;\n  border: none;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.mp-qr-dl[_ngcontent-%COMP%]:hover {\n  background: #0e2a23;\n}\n.mp-no-qr[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 10px;\n  padding: 8px 0;\n}\n.mp-no-qr[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 38px;\n  color: #cbd5e1;\n}\n.mp-no-qr[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #9ca3af;\n}\n.mp-gen-qr[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 16px;\n  background: #f0fdf4;\n  color: #16a34a;\n  border: 1px solid #bbf7d0;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.mp-gen-qr[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #dcfce7;\n}\n.mp-gen-qr[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.mp-panel-footer[_ngcontent-%COMP%] {\n  margin-top: auto;\n  padding: 16px 20px;\n  border-top: 1px solid #e2e8e6;\n  background: #fff;\n  position: sticky;\n  bottom: 0;\n}\n.mp-footer-close[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 11px;\n  border-radius: 10px;\n  border: 1px solid #e2e8e6;\n  background: #f4f7f6;\n  color: #4b5c55;\n  font-size: 14px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.mp-footer-close[_ngcontent-%COMP%]:hover {\n  background: #e2e8e6;\n}\n.event-qr-card[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #0e2a23 0%,\n      #14362d 100%);\n  border-radius: 12px;\n  padding: 14px;\n  margin-top: 14px;\n  color: white;\n}\n.eqr-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-weight: 700;\n  font-size: 13px;\n  margin-bottom: 12px;\n}\n.eqr-title[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 15px;\n  color: #5ee8b8;\n}\n.eqr-badge[_ngcontent-%COMP%] {\n  margin-left: auto;\n  background: rgba(94, 232, 184, 0.2);\n  color: #5ee8b8;\n  border: 1px solid rgba(94, 232, 184, 0.4);\n  border-radius: 20px;\n  font-size: 10px;\n  font-weight: 700;\n  padding: 2px 8px;\n}\n.eqr-body[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  align-items: flex-start;\n  flex-wrap: wrap;\n}\n.eqr-img[_ngcontent-%COMP%] {\n  width: 100px;\n  height: 100px;\n  border-radius: 8px;\n  border: 3px solid rgba(255, 255, 255, 0.3);\n  flex-shrink: 0;\n  background: white;\n  object-fit: contain;\n}\n.eqr-info[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.eqr-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.8);\n  line-height: 1.5;\n  margin: 0;\n}\n.eqr-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #5ee8b8;\n  margin-right: 4px;\n}\n.eqr-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: white;\n}\n.eqr-dl-btn[_ngcontent-%COMP%], \n.eqr-regen-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 5px 10px;\n  border-radius: 6px;\n  font-size: 11px;\n  font-weight: 600;\n  cursor: pointer;\n  text-decoration: none;\n  border: none;\n  transition: all 0.2s;\n}\n.eqr-dl-btn[_ngcontent-%COMP%] {\n  background: #5ee8b8;\n  color: #0e2a23;\n}\n.eqr-dl-btn[_ngcontent-%COMP%]:hover {\n  background: #3dd69e;\n}\n.eqr-regen-btn[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.15);\n  color: white;\n  border: 1px solid rgba(255, 255, 255, 0.3);\n}\n.eqr-regen-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.25);\n}\n.eqr-missing[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  padding: 14px;\n  text-align: center;\n}\n.eqr-missing[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 12px;\n  margin: 0;\n}\n.tqr-card[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #0e2a23 0%,\n      #1a4035 100%);\n  border-radius: 12px;\n  padding: 16px;\n  margin-top: 12px;\n  color: white;\n  border: 1px solid rgba(110, 231, 192, 0.2);\n}\n.tqr-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13px;\n  font-weight: 700;\n  margin-bottom: 8px;\n}\n.tqr-badge[_ngcontent-%COMP%] {\n  margin-left: auto;\n  background:\n    linear-gradient(\n      135deg,\n      #6ee7c0,\n      #2E7D6B);\n  color: #0e2a23;\n  font-size: 10px;\n  font-weight: 800;\n  padding: 3px 9px;\n  border-radius: 20px;\n  letter-spacing: 0.5px;\n}\n.tqr-desc[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.7);\n  margin: 0 0 14px;\n  line-height: 1.6;\n}\n.tqr-body[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  align-items: flex-start;\n}\n.tqr-img-wrap[_ngcontent-%COMP%] {\n  position: relative;\n  flex-shrink: 0;\n  width: 140px;\n  height: 140px;\n}\n.tqr-img[_ngcontent-%COMP%] {\n  width: 120px;\n  height: 120px;\n  border-radius: 10px;\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  z-index: 1;\n}\n.tqr-ring[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  transform: rotate(-90deg);\n}\n.tqr-ring-bg[_ngcontent-%COMP%] {\n  fill: none;\n  stroke: rgba(255, 255, 255, 0.1);\n  stroke-width: 5;\n}\n.tqr-ring-fill[_ngcontent-%COMP%] {\n  fill: none;\n  stroke: #6ee7c0;\n  stroke-width: 5;\n  stroke-linecap: round;\n  stroke-dasharray: 289.03;\n  stroke-dashoffset: 0;\n  transition: stroke-dashoffset 0.1s linear;\n}\n.tqr-countdown[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n  padding-bottom: 4px;\n  font-size: 13px;\n  font-weight: 800;\n  color: #6ee7c0;\n  z-index: 2;\n  text-shadow: 0 0 6px rgba(0, 0, 0, 0.6);\n}\n.tqr-info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.tqr-status[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 600;\n  color: #6ee7c0;\n  background: rgba(110, 231, 192, 0.1);\n  border: 1px solid rgba(110, 231, 192, 0.25);\n  border-radius: 8px;\n  padding: 6px 10px;\n}\n.tqr-status.tqr-expiring[_ngcontent-%COMP%] {\n  color: #fbbf24;\n  background: rgba(251, 191, 36, 0.1);\n  border-color: rgba(251, 191, 36, 0.3);\n  animation: _ngcontent-%COMP%_tqrPulse 0.6s ease-in-out infinite alternate;\n}\n@keyframes _ngcontent-%COMP%_tqrPulse {\n  from {\n    opacity: 1;\n  }\n  to {\n    opacity: 0.6;\n  }\n}\n.tqr-hint[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.6);\n  margin: 0;\n  line-height: 1.6;\n}\n.tqr-refresh-btn[_ngcontent-%COMP%], \n.tqr-start-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  background: rgba(110, 231, 192, 0.15);\n  color: #6ee7c0;\n  border: 1px solid rgba(110, 231, 192, 0.3);\n  border-radius: 8px;\n  padding: 7px 13px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 0.2s;\n  align-self: flex-start;\n}\n.tqr-refresh-btn[_ngcontent-%COMP%]:hover, \n.tqr-start-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(110, 231, 192, 0.25);\n}\n.tqr-refresh-btn[_ngcontent-%COMP%]:disabled, \n.tqr-start-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.tqr-idle[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 0;\n  text-align: center;\n}\n.tqr-idle-icon[_ngcontent-%COMP%] {\n  font-size: 40px;\n  color: rgba(110, 231, 192, 0.3);\n}\n.tqr-idle[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: rgba(255, 255, 255, 0.55);\n  margin: 0;\n}\n.tqr-start-btn[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      rgba(46, 125, 107, 0.6),\n      rgba(20, 54, 45, 0.6));\n  color: #6ee7c0;\n  border-color: rgba(110, 231, 192, 0.35);\n  padding: 9px 20px;\n  font-size: 13px;\n}\n.spin-sm[_ngcontent-%COMP%] {\n  width: 12px;\n  height: 12px;\n  border: 2px solid rgba(110, 231, 192, 0.3);\n  border-top-color: #6ee7c0;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.7s linear infinite;\n  display: inline-block;\n}\n.spin[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_spin 0.7s linear infinite;\n  display: inline-block;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    transform: translateY(20px);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_mpFadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_mpSlideIn {\n  from {\n    transform: translateX(100%);\n  }\n  to {\n    transform: translateX(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@keyframes _ngcontent-%COMP%_scan-line {\n  0% {\n    top: 10px;\n  }\n  50% {\n    top: calc(100% - 12px);\n  }\n  100% {\n    top: 10px;\n  }\n}\n@keyframes _ngcontent-%COMP%_pulse-dot {\n  0% {\n    box-shadow: 0 0 0 0 rgba(22, 163, 74, 0.5);\n  }\n  70% {\n    box-shadow: 0 0 0 8px rgba(22, 163, 74, 0);\n  }\n  100% {\n    box-shadow: 0 0 0 0 rgba(22, 163, 74, 0);\n  }\n}\n.pn-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.list-view[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.lv-toolbar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 12px 16px;\n  box-shadow: var(--shadow-sm);\n}\n.lv-search[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: 1;\n  min-width: 180px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  padding: 7px 12px;\n  color: var(--text-3);\n  font-size: 13px;\n}\n.lv-search[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  font-size: 13px;\n}\n.lv-search[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  border: none;\n  background: transparent;\n  outline: none;\n  width: 100%;\n  font-size: 13px;\n  color: var(--text);\n}\n.lv-search[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  color: var(--text-3);\n}\n.lv-filters[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.lv-filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  background: var(--bg);\n  color: var(--text);\n  font-size: 12px;\n  font-weight: 600;\n  padding: 7px 10px;\n  cursor: pointer;\n  outline: none;\n  transition: var(--t);\n}\n.lv-filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus {\n  border-color: var(--accent);\n}\n.lv-result-count[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-3);\n  white-space: nowrap;\n  margin-left: auto;\n}\n.lv-table-wrap[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  box-shadow: var(--shadow-sm);\n  overflow: hidden;\n}\n.lv-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 13px;\n}\n.lv-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border-bottom: 1px solid var(--border);\n}\n.lv-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  padding: 11px 14px;\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-3);\n  text-align: left;\n  white-space: nowrap;\n}\n.lv-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  border-bottom: 1px solid var(--border);\n  transition: background var(--t);\n}\n.lv-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.lv-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n}\n.lv-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 12px 14px;\n  vertical-align: middle;\n  color: var(--text);\n}\n.td-title[_ngcontent-%COMP%] {\n  max-width: 280px;\n}\n.lv-ev-title[_ngcontent-%COMP%] {\n  font-weight: 700;\n  font-size: 13px;\n  color: var(--text);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  max-width: 260px;\n}\n.lv-ev-loc[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-3);\n  margin-top: 2px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  max-width: 260px;\n}\n.lv-ev-loc[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 3px;\n}\n.td-date[_ngcontent-%COMP%] {\n  white-space: nowrap;\n}\n.lv-date-main[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 13px;\n}\n.lv-time[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-3);\n  margin-top: 2px;\n}\n.lv-type-pill[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 3px 9px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 700;\n  background: var(--accent-light);\n  color: var(--primary);\n  white-space: nowrap;\n}\n.lv-status-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 700;\n  white-space: nowrap;\n}\n.badge-upcoming[_ngcontent-%COMP%] {\n  background: #EFF6FF;\n  color: #2563EB;\n}\n.badge-ongoing[_ngcontent-%COMP%] {\n  background: #F0FDF4;\n  color: #16A34A;\n}\n.badge-completed[_ngcontent-%COMP%] {\n  background: #F3F4F6;\n  color: #6B7280;\n}\n.td-enroll[_ngcontent-%COMP%] {\n  min-width: 110px;\n}\n.lv-enroll-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.lv-enroll-bar[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 5px;\n  background: var(--border);\n  border-radius: 3px;\n  overflow: hidden;\n  min-width: 50px;\n}\n.lv-enroll-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  background: var(--accent);\n  border-radius: 3px;\n  transition: width 0.3s;\n}\n.lv-enroll-num[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-3);\n  white-space: nowrap;\n}\n.td-cpd[_ngcontent-%COMP%] {\n  text-align: center;\n  font-size: 13px;\n}\n.td-actions[_ngcontent-%COMP%] {\n  white-space: nowrap;\n}\n.lv-act-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 6px 9px;\n  border: none;\n  border-radius: 8px;\n  font-size: 12px;\n  cursor: pointer;\n  transition: var(--t);\n  margin-right: 4px;\n}\n.lv-act-scan[_ngcontent-%COMP%] {\n  background: #EFF6FF;\n  color: #2563EB;\n}\n.lv-act-scan[_ngcontent-%COMP%]:hover {\n  background: #DBEAFE;\n}\n.lv-act-edit[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  color: var(--primary);\n}\n.lv-act-edit[_ngcontent-%COMP%]:hover {\n  background: #c5e8de;\n}\n.lv-act-del[_ngcontent-%COMP%] {\n  background: #FEF2F2;\n  color: #DC2626;\n}\n.lv-act-del[_ngcontent-%COMP%]:hover {\n  background: #FEE2E2;\n}\n.lv-empty-row[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 40px;\n  color: var(--text-3);\n  font-size: 14px;\n}\n.lv-empty-row[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 8px;\n  font-size: 18px;\n}\n.lv-cards[_ngcontent-%COMP%] {\n  display: none;\n}\n.lv-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  box-shadow: var(--shadow-sm);\n}\n.lvc-top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.lvc-title[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text);\n  line-height: 1.3;\n}\n.lvc-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n  font-size: 12px;\n  color: var(--text-3);\n}\n.lvc-meta[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 3px;\n}\n.lvc-stats[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 14px;\n  font-size: 12px;\n  color: var(--text-2);\n}\n.lvc-stats[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 3px;\n}\n.lvc-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n  margin-top: 4px;\n}\n.lvc-actions[_ngcontent-%COMP%]   .lv-act-btn[_ngcontent-%COMP%] {\n  flex: 1;\n  justify-content: center;\n  min-width: 80px;\n}\n.lv-cards-empty[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 40px 20px;\n  color: var(--text-3);\n}\n.lv-cards-empty[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  display: block;\n  margin-bottom: 8px;\n}\n.lv-pagination[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  padding: 8px 0;\n}\n.lv-pg-btn[_ngcontent-%COMP%] {\n  min-width: 34px;\n  height: 34px;\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  background: var(--card);\n  color: var(--text-2);\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: var(--t);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0 8px;\n}\n.lv-pg-btn[_ngcontent-%COMP%]:hover:not([disabled]) {\n  background: var(--accent-light);\n  color: var(--primary);\n  border-color: var(--accent);\n}\n.lv-pg-btn.lv-pg-active[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: #fff;\n  border-color: var(--primary);\n}\n.lv-pg-btn[disabled][_ngcontent-%COMP%] {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n@media (max-width: 768px) {\n  .lv-table-wrap[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .lv-cards[_ngcontent-%COMP%] {\n    display: flex;\n    flex-direction: column;\n    gap: 12px;\n  }\n  .lv-toolbar[_ngcontent-%COMP%] {\n    gap: 8px;\n  }\n  .lv-filters[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .lv-filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n    flex: 1;\n    min-width: 0;\n    font-size: 11px;\n  }\n  .lv-search[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .lv-result-count[_ngcontent-%COMP%] {\n    width: 100%;\n    text-align: right;\n    margin-left: 0;\n  }\n  .vt-label[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .btn-create-label[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n@media (max-width: 480px) {\n  .lv-pagination[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n  }\n}\n/*# sourceMappingURL=events.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EventsComponent, [{
    type: Component,
    args: [{ selector: "app-admin-events", standalone: true, imports: [CommonModule, FormsModule, RouterModule], template: `<div class="events-container">

  <!-- \u2500\u2500 Page Header \u2500\u2500 -->
  <div class="page-nav">
    <div class="pn-left">
      <div class="pn-icon"><i class="bi bi-calendar-event-fill"></i></div>
      <div class="pn-text">
        <h1>Events Management</h1>
        <p>Create, manage and track PMS events &amp; attendance</p>
      </div>
    </div>
    <div class="pn-actions">
      <div class="view-toggle">
        <button class="vt-btn" [class.active]="currentView === 'calendar'" (click)="setView('calendar')">
          <i class="bi bi-calendar3"></i><span class="vt-label">Calendar</span>
        </button>
        <button class="vt-btn" [class.active]="currentView === 'list'" (click)="setView('list')">
          <i class="bi bi-list-ul"></i><span class="vt-label">All Events</span>
        </button>
      </div>
      <button class="btn-create" (click)="goToCreate()">
        <i class="bi bi-plus-lg"></i> <span class="btn-create-label">New Event</span>
      </button>
    </div>
  </div>

  <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 CALENDAR VIEW \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
  <div *ngIf="currentView === 'calendar'">

    <div class="cal-stats-grid">
      <div class="cal-stat">
        <div class="cstat-icon cstat-total"><i class="bi bi-calendar-event-fill"></i></div>
        <div>
          <div class="cstat-label">This month</div>
          <div class="cstat-val">{{ calendarStats.total }}</div>
        </div>
      </div>
      <div class="cal-stat">
        <div class="cstat-icon cstat-upcoming"><i class="bi bi-clock-fill"></i></div>
        <div>
          <div class="cstat-label">Upcoming</div>
          <div class="cstat-val">{{ calendarStats.upcoming }}</div>
        </div>
      </div>
      <div class="cal-stat">
        <div class="cstat-icon cstat-ongoing"><i class="bi bi-play-circle-fill"></i></div>
        <div>
          <div class="cstat-label">Ongoing</div>
          <div class="cstat-val">{{ calendarStats.ongoing }}</div>
        </div>
      </div>
      <div class="cal-stat">
        <div class="cstat-icon cstat-cpd"><i class="bi bi-mortarboard-fill"></i></div>
        <div>
          <div class="cstat-label">CPD units</div>
          <div class="cstat-val">{{ calendarStats.cpd }}</div>
        </div>
      </div>
    </div>

    <div class="cal-layout">
      <!-- Calendar grid -->
      <div class="cal-card">
        <!-- Month header -->
        <div class="cal-header">
          <div class="cal-month-nav">
            <button class="cal-nav-btn" (click)="prevMonth()"><i class="bi bi-chevron-left"></i></button>
            <span class="cal-month-title">{{ currentMonthLabel }}</span>
            <button class="cal-nav-btn" (click)="nextMonth()"><i class="bi bi-chevron-right"></i></button>
          </div>
          <div class="cal-header-right">
            <div class="cal-legend">
              <span class="leg-item"><span class="leg-dot leg-upcoming"></span>Upcoming</span>
              <span class="leg-item"><span class="leg-dot leg-ongoing"></span>Ongoing</span>
              <span class="leg-item"><span class="leg-dot leg-completed"></span>Completed</span>
            </div>
            <button class="btn-today" (click)="goToday()">Today</button>
          </div>
        </div>

        <!-- Day-of-week labels -->
        <div class="cal-dow-row">
          <div class="cal-dow" *ngFor="let d of weekDays">{{ d }}</div>
        </div>

        <!-- Day cells -->
        <div class="cal-grid">
          <div
            class="cal-cell"
            *ngFor="let day of calendarDays"
            [class.cal-cell--other]="!day.isCurrentMonth"
            [class.cal-cell--today]="day.isToday"
            [class.cal-cell--weekend]="day.isWeekend && day.isCurrentMonth"
            [class.cal-cell--selected]="selectedDate === day.dateStr"
            (click)="selectDate(day.dateStr)"
          >
            <div class="cal-day-num" [class.today-badge]="day.isToday">{{ day.day }}</div>
            <div class="cal-dot-row" *ngIf="day.events.length > 0">
              <span
                class="cal-ev-dot"
                *ngFor="let ev of day.events.slice(0, 4)"
                [ngClass]="getEventDotClass(ev.status)"
                [title]="ev.title"
              ></span>
              <span class="cal-dot-overflow" *ngIf="day.events.length > 4">+{{ day.events.length - 4 }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Side panel -->
      <div class="cal-panel">
        <ng-container *ngIf="!selectedDate">
          <div class="cal-panel-empty">
            <i class="bi bi-hand-index-thumb"></i>
            <p>Select a date to view or create events</p>
          </div>
        </ng-container>

        <ng-container *ngIf="selectedDate">
          <div class="cal-panel-header">
            <div>
              <div class="cal-panel-date">{{ getSelectedDateLabel() }}</div>
              <div class="cal-panel-count">
                <span *ngIf="selectedDateEvents.length === 0">No events scheduled</span>
                <span *ngIf="selectedDateEvents.length === 1">1 event</span>
                <span *ngIf="selectedDateEvents.length > 1">{{ selectedDateEvents.length }} events</span>
              </div>
            </div>
            <button class="btn-create-sm" (click)="createOnDate(selectedDate!)">
              <i class="bi bi-plus-lg"></i> Add event
            </button>
          </div>

          <div class="cal-panel-events" *ngIf="selectedDateEvents.length > 0">
            <div class="cal-panel-item" *ngFor="let ev of selectedDateEvents">
              <div class="cpi-dot"
                [class.dot-upcoming]="ev.status==='upcoming'"
                [class.dot-ongoing]="ev.status==='ongoing'"
                [class.dot-completed]="ev.status==='completed'">
              </div>
              <div class="cpi-body">
                <div class="cpi-title">{{ ev.title }}</div>
                <div class="cpi-meta">
                  <span><i class="bi bi-geo-alt"></i> {{ ev.location || '\u2014' }}</span>
                  <span><i class="bi bi-tag"></i> {{ ev.type }}</span>
                </div>
                <div class="cpi-badges">
                  <span class="cpi-status" [ngClass]="getStatusBadgeClass(ev.status)">{{ ev.status }}</span>
                  <span class="cpi-cpd">{{ ev.cpd_units }} CPD</span>
                  <span class="cpi-slots" *ngIf="ev.max_slots">
                    <i class="bi bi-people"></i> {{ ev.enrolled || 0 }}/{{ ev.max_slots }}
                  </span>
                </div>
              </div>
              <div class="cpi-actions">
                <button class="cpi-btn cpi-btn-scan" title="Attendance" (click)="openAttendanceModal(ev)"><i class="bi bi-qr-code-scan"></i></button>
                <button class="cpi-btn cpi-btn-edit" title="Edit" (click)="goToEdit(ev)"><i class="bi bi-pencil-fill"></i></button>
                <button class="cpi-btn cpi-btn-del" title="Delete" (click)="deleteEvent(ev.id)"><i class="bi bi-trash-fill"></i></button>
              </div>
            </div>
          </div>

          <div class="cal-panel-no-events" *ngIf="selectedDateEvents.length === 0">
            <i class="bi bi-calendar-x"></i>
            <p>Nothing scheduled on this day.</p>
            <button class="btn-create-date" (click)="createOnDate(selectedDate!)">
              <i class="bi bi-plus-lg"></i> Create event on this date
            </button>
          </div>
        </ng-container>
      </div>
    </div>

  </div><!-- end calendar view -->

  <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 LIST VIEW \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
  <div *ngIf="currentView === 'list'" class="list-view">

    <!-- Toolbar: search + filters -->
    <div class="lv-toolbar">
      <div class="lv-search">
        <i class="bi bi-search"></i>
        <input type="text" placeholder="Search events or venue\u2026"
               [(ngModel)]="searchTerm" (ngModelChange)="applyFilters()" />
      </div>
      <div class="lv-filters">
        <select [(ngModel)]="statusFilter" (ngModelChange)="applyFilters()">
          <option value="all">All Statuses</option>
          <option value="upcoming">Upcoming</option>
          <option value="ongoing">Ongoing</option>
          <option value="completed">Completed</option>
        </select>
        <select [(ngModel)]="typeFilter" (ngModelChange)="applyFilters()">
          <option value="all">All Types</option>
          <option *ngFor="let t of distinctTypes" [value]="t">{{ t }}</option>
        </select>
        <select [(ngModel)]="monthFilter" (ngModelChange)="applyFilters()">
          <option value="all">All Months</option>
          <option *ngFor="let m of monthNames" [value]="m">{{ m }}</option>
        </select>
      </div>
      <span class="lv-result-count">{{ filteredEvents.length }} event{{ filteredEvents.length !== 1 ? 's' : '' }}</span>
    </div>

    <!-- Desktop table -->
    <div class="lv-table-wrap">
      <table class="lv-table">
        <thead>
          <tr>
            <th>Event</th>
            <th>Date</th>
            <th>Type</th>
            <th>Status</th>
            <th>Enrolled</th>
            <th>CPD</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let ev of paginatedEvents" [ngClass]="'lv-row-' + ev.status">
            <td class="td-title">
              <div class="lv-ev-title">{{ ev.title }}</div>
              <div class="lv-ev-loc" *ngIf="ev.location">
                <i class="bi bi-geo-alt"></i> {{ ev.location }}
              </div>
            </td>
            <td class="td-date">
              <div class="lv-date-main">{{ ev.event_date | date:'MMM d, y' }}</div>
              <div class="lv-time" *ngIf="ev.event_time">{{ ev.event_time }}</div>
            </td>
            <td><span class="lv-type-pill">{{ ev.type }}</span></td>
            <td>
              <span class="lv-status-badge" [ngClass]="getStatusBadgeClass(ev.status)">
                {{ ev.status | titlecase }}
              </span>
            </td>
            <td class="td-enroll">
              <div class="lv-enroll-wrap">
                <div class="lv-enroll-bar">
                  <div class="lv-enroll-fill" [style.width.%]="getEnrollmentPct(ev)"></div>
                </div>
                <span class="lv-enroll-num">{{ ev.enrolled || 0 }}/{{ ev.max_slots }}</span>
              </div>
            </td>
            <td class="td-cpd"><strong>{{ ev.cpd_units }}</strong></td>
            <td class="td-actions">
              <button class="lv-act-btn lv-act-scan" title="Attendance" (click)="openAttendanceModal(ev)">
                <i class="bi bi-qr-code-scan"></i>
              </button>
              <button class="lv-act-btn lv-act-edit" title="Edit" (click)="goToEdit(ev)">
                <i class="bi bi-pencil-fill"></i>
              </button>
              <button class="lv-act-btn lv-act-del" title="Delete" (click)="deleteEvent(ev.id)">
                <i class="bi bi-trash-fill"></i>
              </button>
            </td>
          </tr>
          <tr *ngIf="paginatedEvents.length === 0">
            <td colspan="7" class="lv-empty-row">
              <i class="bi bi-calendar-x"></i> No events match your filters
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Mobile cards (shown via CSS on small screens) -->
    <div class="lv-cards">
      <div class="lv-card" *ngFor="let ev of paginatedEvents">
        <div class="lvc-top">
          <span class="lv-status-badge" [ngClass]="getStatusBadgeClass(ev.status)">{{ ev.status | titlecase }}</span>
          <span class="lv-type-pill">{{ ev.type }}</span>
        </div>
        <div class="lvc-title">{{ ev.title }}</div>
        <div class="lvc-meta">
          <span><i class="bi bi-calendar3"></i> {{ ev.event_date | date:'MMM d, y' }}</span>
          <span *ngIf="ev.location"><i class="bi bi-geo-alt"></i> {{ ev.location }}</span>
        </div>
        <div class="lvc-stats">
          <span><i class="bi bi-people"></i> {{ ev.enrolled || 0 }}/{{ ev.max_slots }}</span>
          <span><i class="bi bi-mortarboard-fill"></i> {{ ev.cpd_units }} CPD</span>
        </div>
        <div class="lvc-actions">
          <button class="lv-act-btn lv-act-scan" (click)="openAttendanceModal(ev)">
            <i class="bi bi-qr-code-scan"></i> Attendance
          </button>
          <button class="lv-act-btn lv-act-edit" (click)="goToEdit(ev)">
            <i class="bi bi-pencil-fill"></i> Edit
          </button>
          <button class="lv-act-btn lv-act-del" (click)="deleteEvent(ev.id)">
            <i class="bi bi-trash-fill"></i>
          </button>
        </div>
      </div>
      <div class="lv-cards-empty" *ngIf="paginatedEvents.length === 0">
        <i class="bi bi-calendar-x"></i>
        <p>No events match your filters</p>
      </div>
    </div>

    <!-- Pagination -->
    <div class="lv-pagination" *ngIf="totalPages > 1">
      <button class="lv-pg-btn" [disabled]="currentPage === 1" (click)="changePage(currentPage - 1)">
        <i class="bi bi-chevron-left"></i>
      </button>
      <ng-container *ngFor="let p of [].constructor(totalPages); let i = index">
        <button class="lv-pg-btn" [class.lv-pg-active]="currentPage === i + 1" (click)="changePage(i + 1)">
          {{ i + 1 }}
        </button>
      </ng-container>
      <button class="lv-pg-btn" [disabled]="currentPage === totalPages" (click)="changePage(currentPage + 1)">
        <i class="bi bi-chevron-right"></i>
      </button>
    </div>

  </div><!-- end list view -->

  <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 QR EXPAND MODAL \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
  <div
    class="qr-expand-overlay"
    *ngIf="expandedQrUrl"
    (click)="closeExpandQr()"
  >
    <div class="qr-expand-card" (click)="$event.stopPropagation()">
      <div class="qr-expand-header">
        <h4><i class="bi bi-qr-code"></i> {{ expandedQrName }}'s QR Badge</h4>
        <button (click)="closeExpandQr()"><i class="bi bi-x-lg"></i></button>
      </div>
      <div class="qr-expand-body">
        <img
          [src]="expandedQrUrl"
          [alt]="expandedQrName"
          class="qr-expand-img"
        />
      </div>
      <div class="qr-expand-footer">
        <small class="qr-expand-hint"
          ><i class="bi bi-info-circle"></i> Format:
          registrationId:userId:eventId</small
        >
        <a
          [href]="expandedQrUrl"
          [download]="'QR-' + expandedQrName + '.png'"
          class="qr-expand-dl"
        >
          <i class="bi bi-download"></i> Download
        </a>
      </div>
    </div>
  </div>

  <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 ATTENDANCE MODAL \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
  <div
    class="att-overlay"
    *ngIf="showAttendanceModal"
    (click)="closeAttendanceModal()"
  >
    <div class="att-modal" (click)="$event.stopPropagation()">
      <div class="att-header">
        <div class="att-header-left">
          <div class="att-event-badge"><i class="bi bi-qr-code-scan"></i></div>
          <div>
            <h3>{{ selectedEvent?.title }}</h3>
            <p>
              {{ selectedEvent?.event_date | date:'MMMM d, y' }} &nbsp;\xB7&nbsp;
              {{ selectedEvent?.location }}
            </p>
          </div>
        </div>
        <div style="display: flex; align-items: center; gap: 10px">
          <div class="att-live-badge">
            <div class="live-dot"></div>
            LIVE
          </div>
          <button class="att-close-btn" (click)="closeAttendanceModal()">
            <i class="bi bi-x-lg"></i>
          </button>
        </div>
      </div>

      <div class="att-body">
        <!-- LEFT: Scanner -->
        <div class="scanner-col">
          <div class="att-summary">
            <div class="as-chip chip-pending">
              <i class="bi bi-hourglass-split"></i
              ><span>{{ pendingCount }}</span><label>Pending</label>
            </div>
            <div class="as-chip chip-in">
              <i class="bi bi-box-arrow-in-right"></i
              ><span>{{ checkedInCount }}</span><label>Checked In</label>
            </div>
            <div class="as-chip chip-done">
              <i class="bi bi-patch-check-fill"></i
              ><span>{{ checkedOutCount }}</span><label>Completed</label>
            </div>
          </div>
          <div style="text-align: center; margin-top: 6px">
            <small
              style="
                font-size: 11px;
                color: #7b9085;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 5px;
              "
            >
              <i class="bi bi-arrow-repeat"></i> Counts refresh every 30 seconds
            </small>
          </div>

          <!-- \u2500\u2500 Event Check-In QR (displayed at venue for members to scan) \u2500\u2500 -->
          <div class="event-qr-card" *ngIf="selectedEvent?.event_qr_code">
            <div class="eqr-title">
              <i class="bi bi-qr-code-scan"></i>
              <span>Event Check-In QR</span>
              <span class="eqr-badge">Display at Venue</span>
            </div>
            <div class="eqr-body">
              <img
                [src]="selectedEvent.event_qr_code"
                alt="Event QR"
                class="eqr-img"
              />
              <div class="eqr-info">
                <p>
                  <i class="bi bi-info-circle-fill"></i> Members scan this QR
                  with their phone to
                  <strong>register, check in, and check out</strong> \u2014 no admin
                  action needed.
                </p>
                <a
                  [href]="selectedEvent.event_qr_code"
                  [download]="'EventQR-' + selectedEvent.title + '.png'"
                  class="eqr-dl-btn"
                >
                  <i class="bi bi-download"></i> Download QR
                </a>
                <button
                  class="eqr-regen-btn"
                  (click)="regenerateEventQR()"
                  title="Regenerate event QR"
                >
                  <i class="bi bi-arrow-repeat"></i> Regenerate
                </button>
              </div>
            </div>
          </div>
          <div
            class="event-qr-card eqr-missing"
            *ngIf="!selectedEvent?.event_qr_code"
          >
            <p><i class="bi bi-qr-code"></i> Event QR not generated yet.</p>
            <button class="eqr-regen-btn" (click)="regenerateEventQR()">
              <i class="bi bi-plus-circle"></i> Generate Event QR
            </button>
          </div>

          <!-- \u2500\u2500 INNOVATION 2: Timed / HMAC-signed QR \u2500\u2500 -->
          <div class="tqr-card">
            <div class="tqr-header">
              <i class="bi bi-shield-lock-fill"></i>
              <span>Secure Timed QR</span>
              <span class="tqr-badge">Anti-Proxy</span>
            </div>

            <p class="tqr-desc">
              This QR code expires every <strong>30 seconds</strong> and is
              cryptographically signed. Screenshots or forwarded codes are
              automatically rejected \u2014 only the live code on screen is valid.
            </p>

            <!-- QR image + countdown ring -->
            <div class="tqr-body" *ngIf="timedQrCode; else tqrIdle">
              <div class="tqr-img-wrap">
                <img [src]="timedQrCode" alt="Timed QR" class="tqr-img" />
                <!-- countdown ring overlay -->
                <svg class="tqr-ring" viewBox="0 0 100 100">
                  <circle class="tqr-ring-bg" cx="50" cy="50" r="46"/>
                  <circle
                    class="tqr-ring-fill"
                    cx="50" cy="50" r="46"
                    [style.stroke-dashoffset]="timedQrDashOffset"
                  />
                </svg>
                <div class="tqr-countdown">{{ timedQrCountdown }}s</div>
              </div>

              <div class="tqr-info">
                <div class="tqr-status" [class.tqr-expiring]="timedQrCountdown <= 8">
                  <i class="bi" [class.bi-shield-check]="timedQrCountdown > 8" [class.bi-exclamation-triangle-fill]="timedQrCountdown <= 8"></i>
                  <span *ngIf="timedQrCountdown > 8">Code valid \u2014 {{ timedQrCountdown }}s remaining</span>
                  <span *ngIf="timedQrCountdown <= 8">Refreshing soon\u2026</span>
                </div>
                <p class="tqr-hint">
                  <i class="bi bi-phone"></i>
                  Members open the PMS app, tap <strong>Scan QR</strong>, and
                  point their camera at this screen.
                </p>
                <button class="tqr-refresh-btn" (click)="fetchTimedQR()" [disabled]="timedQrLoading">
                  <span class="spin-sm" *ngIf="timedQrLoading"></span>
                  <i class="bi bi-arrow-repeat" *ngIf="!timedQrLoading"></i>
                  Refresh Now
                </button>
              </div>
            </div>

            <ng-template #tqrIdle>
              <div class="tqr-idle">
                <i class="bi bi-qr-code tqr-idle-icon"></i>
                <p>Generate a live timed code for members to scan at the venue.</p>
                <button class="tqr-start-btn" (click)="startTimedQR()" [disabled]="timedQrLoading">
                  <span class="spin-sm" *ngIf="timedQrLoading"></span>
                  <i class="bi bi-play-circle-fill" *ngIf="!timedQrLoading"></i>
                  Start Live QR
                </button>
              </div>
            </ng-template>
          </div>
          <!-- \u2500\u2500 end Timed QR \u2500\u2500 -->

        </div>

        <!-- RIGHT: Attendee list -->
        <div class="attendee-col">
          <div class="attendee-list-header">
            <h4><i class="bi bi-people-fill"></i> Registered Members</h4>
            <span class="reg-count">{{ registrations.length }} registered</span>
          </div>

          <div class="attendee-list">
            <div
              class="attendee-row"
              *ngFor="let reg of registrations"
              [class.row-completed]="reg.check_out_time"
              [class.row-checkin]="reg.check_in_time && !reg.check_out_time"
            >
              <div class="ar-avatar"><i class="bi bi-person-fill"></i></div>

              <div class="ar-info">
                <strong>{{ reg.user_name || '\u2014' }}</strong>
                <small>{{ reg.email }}</small>
              </div>

              <div class="ar-times">
                <div class="ar-time" *ngIf="reg.check_in_time">
                  <i class="bi bi-box-arrow-in-right"></i>{{ reg.check_in_time |
                  date:'h:mm a' }}
                </div>
                <div class="ar-time checkout" *ngIf="reg.check_out_time">
                  <i class="bi bi-box-arrow-right"></i>{{ reg.check_out_time |
                  date:'h:mm a' }}
                </div>
              </div>

              <div class="ar-status">
                <span class="att-badge" [ngClass]="getStatusClass(reg)"
                  >{{ getAttendanceStatus(reg) }}</span
                >
              </div>

              <div class="ar-qr-mini" *ngIf="reg.qr_code; else noQr">
                <img
                  [src]="reg.qr_code"
                  [alt]="reg.user_name"
                  class="ar-qr-img"
                />
                <div class="ar-qr-btns">
                  <button
                    class="qr-mini-btn"
                    title="View QR"
                    (click)="expandQr(reg)"
                  >
                    <i class="bi bi-zoom-in"></i>
                  </button>
                  <button
                    class="qr-mini-btn"
                    title="Download QR"
                    (click)="downloadQr(reg)"
                  >
                    <i class="bi bi-download"></i>
                  </button>
                </div>
              </div>

              <ng-template #noQr>
                <div class="ar-qr-mini ar-qr-missing">
                  <button
                    class="btn-gen-qr"
                    (click)="generateMissingQr(reg)"
                    [disabled]="isGeneratingQr[reg.id]"
                    title="Generate QR"
                  >
                    <i
                      class="bi"
                      [ngClass]="isGeneratingQr[reg.id] ? 'bi-arrow-repeat spin' : 'bi-qr-code'"
                    ></i>
                    <span
                      >{{ isGeneratingQr[reg.id] ? 'Gen\u2026' : 'Gen QR' }}</span
                    >
                  </button>
                </div>
              </ng-template>

              <div class="ar-action">
                <button
                  *ngIf="reg.check_out_time"
                  class="receipt-btn"
                  title="Download Receipt"
                  (click)="downloadReceipt(reg)"
                >
                  <i class="bi bi-file-earmark-check-fill"></i>
                </button>
                <button
                  class="preview-btn"
                  title="Preview Member"
                  (click)="openMemberPreview(reg); $event.stopPropagation()"
                >
                  <i class="bi bi-person-lines-fill"></i>
                </button>
              </div>
            </div>

            <div class="attendee-empty" *ngIf="registrations.length === 0">
              <i class="bi bi-people"></i>
              <p>No registrations yet</p>
            </div>
          </div>
        </div>
      </div>

      <div class="att-footer">
        <div class="att-footer-stats">
          <span class="fs-item fs-done"
            ><i class="bi bi-patch-check-fill"></i> {{ checkedOutCount }}
            completed</span
          >
          <span class="fs-item fs-in"
            ><i class="bi bi-box-arrow-in-right"></i> {{ checkedInCount }}
            checked in</span
          >
          <span class="fs-item fs-pending"
            ><i class="bi bi-hourglass-split"></i> {{ pendingCount }}
            pending</span
          >
        </div>
        <button class="btn-close-modal" (click)="closeAttendanceModal()">
          Close
        </button>
      </div>
    </div>
  </div>

  <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 MEMBER PREVIEW \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
  <div class="mp-overlay" *ngIf="previewReg" (click)="closeMemberPreview()">
    <div class="mp-panel" (click)="$event.stopPropagation()">
      <div class="mp-panel-header">
        <div class="mp-panel-title">
          <i class="bi bi-person-badge-fill"></i><span>Member Preview</span>
        </div>
        <button class="mp-close-btn" (click)="closeMemberPreview()">
          <i class="bi bi-x-lg"></i>
        </button>
      </div>

      <div class="mp-identity">
        <div class="mp-avatar">
          <img
            *ngIf="previewReg.photo_url"
            [src]="previewReg.photo_url"
            [alt]="previewReg.user_name"
          />
          <div *ngIf="!previewReg.photo_url" class="mp-avatar-fallback">
            <i class="bi bi-person-fill"></i>
          </div>
        </div>
        <div class="mp-name-block">
          <h3>
            {{ previewReg.user_name || '\u2014' }}<span *ngIf="previewReg.user_name"
              >, M.D.</span
            >
          </h3>
          <p>{{ previewReg.email }}</p>
          <span class="mp-att-badge" [ngClass]="getStatusClass(previewReg)">
            <i class="bi bi-circle-fill"></i> {{ getAttendanceStatus(previewReg)
            }}
          </span>
        </div>
      </div>

      <div class="mp-section">
        <div class="mp-section-title">
          <i class="bi bi-clock-history"></i> Attendance
        </div>
        <div class="mp-info-row">
          <span>Check-In</span
          ><strong *ngIf="previewReg.check_in_time"
            >{{ previewReg.check_in_time | date:'h:mm a, MMM d' }}</strong
          ><strong *ngIf="!previewReg.check_in_time" class="mp-none"
            >Not yet</strong
          >
        </div>
        <div class="mp-info-row">
          <span>Check-Out</span
          ><strong *ngIf="previewReg.check_out_time"
            >{{ previewReg.check_out_time | date:'h:mm a, MMM d' }}</strong
          ><strong *ngIf="!previewReg.check_out_time" class="mp-none"
            >Not yet</strong
          >
        </div>
        <div class="mp-info-row" *ngIf="previewReg.cpd_units">
          <span>CPD Units</span
          ><strong>{{ previewReg.cpd_units }} units</strong>
        </div>
      </div>

      <div class="mp-section" *ngIf="previewReg.qr_code">
        <div class="mp-section-title">
          <i class="bi bi-qr-code-scan"></i> Event QR Code
        </div>
        <div class="mp-qr-wrap">
          <img
            [src]="previewReg.qr_code"
            [alt]="previewReg.user_name"
            class="mp-qr-img"
          />
          <button class="mp-qr-dl" (click)="downloadQr(previewReg)">
            <i class="bi bi-download"></i> Download QR
          </button>
        </div>
      </div>

      <div class="mp-section" *ngIf="!previewReg.qr_code">
        <div class="mp-section-title">
          <i class="bi bi-qr-code"></i> Event QR Code
        </div>
        <div class="mp-no-qr">
          <i class="bi bi-qr-code"></i>
          <span>QR not yet generated</span>
          <button
            class="mp-gen-qr"
            (click)="generateMissingQr(previewReg)"
            [disabled]="isGeneratingQr[previewReg.id]"
          >
            <i
              class="bi"
              [ngClass]="isGeneratingQr[previewReg.id] ? 'bi-arrow-repeat spin' : 'bi-qr-code-scan'"
            ></i>
            {{ isGeneratingQr[previewReg.id] ? 'Generating\u2026' : 'Generate QR' }}
          </button>
        </div>
      </div>

      <div class="mp-panel-footer">
        <button class="mp-footer-close" (click)="closeMemberPreview()">
          Close
        </button>
      </div>
    </div>
  </div>
</div>
`, styles: ['/* src/app/pages/admin/events/events.css */\n:host {\n  --primary: #14362d;\n  --primary-h: #0e2a23;\n  --accent: #2e7d6b;\n  --accent-light: #e8f5f0;\n  --bg: #f4f7f6;\n  --card: #ffffff;\n  --border: #e2e8e6;\n  --text: #0f2018;\n  --text-2: #4b5c55;\n  --text-3: #7b9085;\n  --success: #16a34a;\n  --warning: #d97706;\n  --danger: #dc2626;\n  --info: #0ea5e9;\n  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04);\n  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.08);\n  --shadow-lg: 0 12px 32px rgba(0, 0, 0, 0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.events-container {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    -apple-system,\n    sans-serif;\n  box-sizing: border-box;\n}\n@media (max-width: 1024px) {\n  .events-container {\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 768px) {\n  .events-container {\n    padding: 16px;\n  }\n}\n.page-nav {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 20px;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n}\n.pn-left {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.pn-icon {\n  width: 52px;\n  height: 52px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 24px;\n  color: white;\n  flex-shrink: 0;\n  box-shadow: 0 6px 14px rgba(20, 54, 45, 0.28);\n}\n.pn-text h1 {\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--text);\n  margin: 0;\n  line-height: 1.2;\n}\n.pn-text p {\n  font-size: 13px;\n  color: var(--text-2);\n  margin: 2px 0 0;\n}\n.pn-actions {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.view-toggle {\n  display: flex;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  overflow: hidden;\n  background: var(--card);\n  box-shadow: var(--shadow-sm);\n}\n.vt-btn {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 16px;\n  border: none;\n  background: transparent;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-3);\n  cursor: pointer;\n  transition: var(--t);\n}\n.vt-btn i {\n  font-size: 14px;\n}\n.vt-btn:hover {\n  background: var(--accent-light);\n  color: var(--primary);\n}\n.vt-btn.active {\n  background: var(--primary);\n  color: white;\n}\n.btn-create {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 9px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  border: none;\n  border-radius: var(--r);\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n  box-shadow: 0 2px 8px rgba(20, 54, 45, 0.2);\n}\n.btn-create:hover {\n  opacity: 0.9;\n  transform: translateY(-1px);\n}\n.cal-stats-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 14px;\n  margin-bottom: 20px;\n}\n@media (max-width: 900px) {\n  .cal-stats-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 500px) {\n  .cal-stats-grid {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n.cal-stat {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 16px 18px;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.cal-stat:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n}\n.cstat-icon {\n  width: 42px;\n  height: 42px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 18px;\n  flex-shrink: 0;\n}\n.cstat-total {\n  background: var(--accent-light);\n  color: var(--primary);\n}\n.cstat-upcoming {\n  background: #eff6ff;\n  color: #2563eb;\n}\n.cstat-ongoing {\n  background: #f0fdf4;\n  color: #16a34a;\n}\n.cstat-cpd {\n  background: #fef9c3;\n  color: #d97706;\n}\n.cstat-label {\n  font-size: 11px;\n  color: var(--text-3);\n  font-weight: 500;\n}\n.cstat-val {\n  font-size: 24px;\n  font-weight: 800;\n  color: var(--text);\n  line-height: 1;\n  margin-top: 2px;\n}\n.cal-layout {\n  display: grid;\n  grid-template-columns: 1fr 340px;\n  gap: 20px;\n  align-items: start;\n}\n@media (max-width: 1100px) {\n  .cal-layout {\n    grid-template-columns: 1fr 300px;\n  }\n}\n@media (max-width: 900px) {\n  .cal-layout {\n    grid-template-columns: 1fr;\n  }\n}\n.cal-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-xl);\n  box-shadow: var(--shadow-md);\n  overflow: hidden;\n}\n.cal-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 16px 20px;\n  border-bottom: 1px solid var(--border);\n  flex-wrap: wrap;\n  gap: 10px;\n}\n.cal-month-nav {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.cal-month-title {\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--text);\n  min-width: 160px;\n  text-align: center;\n}\n.cal-nav-btn {\n  width: 32px;\n  height: 32px;\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  background: transparent;\n  color: var(--text-2);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 13px;\n  transition: var(--t);\n}\n.cal-nav-btn:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.cal-header-right {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.cal-legend {\n  display: flex;\n  gap: 12px;\n}\n.leg-item {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 11px;\n  color: var(--text-3);\n}\n.leg-dot {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  flex-shrink: 0;\n}\n.leg-upcoming {\n  background: #1d9e75;\n}\n.leg-ongoing {\n  background: #378add;\n}\n.leg-completed {\n  background: #888780;\n}\n.btn-today {\n  padding: 6px 14px;\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  background: transparent;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-2);\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-today:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.cal-dow-row {\n  display: grid;\n  grid-template-columns: repeat(7, 1fr);\n  background: var(--bg);\n  border-bottom: 1px solid var(--border);\n}\n.cal-dow {\n  text-align: center;\n  padding: 10px 4px;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--text-2);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.cal-grid {\n  display: grid;\n  grid-template-columns: repeat(7, 1fr);\n}\n.cal-cell {\n  min-height: 100px;\n  padding: 6px 6px 4px;\n  border-right: 1px solid var(--border);\n  border-bottom: 1px solid var(--border);\n  cursor: pointer;\n  transition: background var(--t);\n  position: relative;\n}\n.cal-cell:nth-child(7n) {\n  border-right: none;\n}\n.cal-cell:hover {\n  background: rgba(46, 125, 107, 0.06);\n}\n.cal-cell--other {\n  background: var(--bg);\n}\n.cal-cell--other .cal-day-num {\n  color: var(--text-3);\n}\n.cal-cell--weekend {\n  background: rgba(244, 247, 246, 0.6);\n}\n.cal-cell--selected {\n  background: rgba(232, 245, 240, 0.5);\n  box-shadow: inset 0 0 0 2px var(--accent);\n}\n.cal-day-num {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--text-2);\n  width: 28px;\n  height: 28px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-bottom: 6px;\n  border-radius: 50%;\n}\n.today-badge {\n  background: var(--primary);\n  color: white !important;\n  box-shadow: 0 2px 6px rgba(20, 54, 45, 0.3);\n}\n.cal-dot-row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 4px;\n  margin-top: 2px;\n  margin-bottom: 4px;\n  justify-content: center;\n}\n.cal-ev-dot {\n  width: 12px;\n  height: 12px;\n  border-radius: 50%;\n  display: inline-block;\n  flex-shrink: 0;\n  transition: transform 0.1s ease;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);\n}\n.cal-ev-dot:hover {\n  transform: scale(1.2);\n}\n.dot-upcoming {\n  background: #1d9e75;\n  border: 1px solid rgba(255, 255, 255, 0.3);\n}\n.dot-ongoing {\n  background: #378add;\n  border: 1px solid rgba(255, 255, 255, 0.3);\n}\n.dot-completed {\n  background: #888780;\n  border: 1px solid rgba(255, 255, 255, 0.3);\n}\n.cal-dot-overflow {\n  font-size: 10px;\n  font-weight: 700;\n  color: var(--text-3);\n  background: var(--bg);\n  border-radius: 12px;\n  padding: 0 5px;\n  line-height: 16px;\n  margin-left: 2px;\n}\n.cal-ev-label {\n  font-size: 9px;\n  line-height: 1.3;\n  color: var(--text-2);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  text-align: center;\n  background: rgba(0, 0, 0, 0.04);\n  border-radius: 12px;\n  padding: 2px 4px;\n  margin-top: 2px;\n}\n.cal-ev-label--multi {\n  background: var(--accent-light);\n  color: var(--primary);\n  font-weight: 600;\n}\n.cal-more {\n  font-size: 9px;\n  color: var(--text-3);\n  margin-top: 2px;\n  text-align: center;\n  font-weight: 500;\n}\n.cal-panel {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-xl);\n  box-shadow: var(--shadow-md);\n  overflow: hidden;\n  min-height: 400px;\n  display: flex;\n  flex-direction: column;\n}\n.cal-panel-empty {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 48px 20px;\n  color: var(--text-3);\n  text-align: center;\n}\n.cal-panel-empty i {\n  font-size: 42px;\n  margin-bottom: 12px;\n  display: block;\n}\n.cal-panel-empty p {\n  font-size: 14px;\n  margin: 0;\n}\n.cal-panel-header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  padding: 16px 18px;\n  border-bottom: 1px solid var(--border);\n  gap: 10px;\n}\n.cal-panel-date {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text);\n  margin-bottom: 2px;\n}\n.cal-panel-count {\n  font-size: 12px;\n  color: var(--text-3);\n}\n.btn-create-sm {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 6px 14px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  white-space: nowrap;\n  flex-shrink: 0;\n  transition: var(--t);\n}\n.btn-create-sm:hover {\n  opacity: 0.88;\n}\n.cal-panel-events {\n  flex: 1;\n  overflow-y: auto;\n  padding: 8px 0;\n}\n.cal-panel-item {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  padding: 12px 16px;\n  border-bottom: 1px solid rgba(226, 232, 230, 0.5);\n  transition: background var(--t);\n}\n.cal-panel-item:last-child {\n  border-bottom: none;\n}\n.cal-panel-item:hover {\n  background: rgba(232, 245, 240, 0.3);\n}\n.cpi-dot {\n  width: 12px;\n  height: 12px;\n  border-radius: 50%;\n  flex-shrink: 0;\n  margin-top: 4px;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);\n}\n.cpi-body {\n  flex: 1;\n  min-width: 0;\n}\n.cpi-title {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text);\n  margin-bottom: 4px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.cpi-meta {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n  margin-bottom: 6px;\n}\n.cpi-meta span {\n  font-size: 11px;\n  color: var(--text-3);\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.cpi-meta i {\n  font-size: 10px;\n}\n.cpi-badges {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.cpi-status {\n  font-size: 10px;\n  font-weight: 700;\n  padding: 2px 8px;\n  border-radius: 20px;\n  white-space: nowrap;\n}\n.badge-upcoming {\n  background: #e1f5ee;\n  color: #085041;\n}\n.badge-ongoing {\n  background: #e6f1fb;\n  color: #0c447c;\n}\n.badge-completed {\n  background: #f1efe8;\n  color: #444441;\n}\n.cpi-cpd {\n  font-size: 10px;\n  font-weight: 700;\n  padding: 2px 8px;\n  border-radius: 20px;\n  background: #fef9c3;\n  color: #92400e;\n  white-space: nowrap;\n}\n.cpi-slots {\n  font-size: 10px;\n  color: var(--text-3);\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.cpi-actions {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  flex-shrink: 0;\n}\n.cpi-btn {\n  width: 30px;\n  height: 30px;\n  border: none;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 13px;\n  cursor: pointer;\n  transition: var(--t);\n}\n.cpi-btn-scan {\n  background: var(--accent-light);\n  color: var(--primary);\n}\n.cpi-btn-scan:hover {\n  background: #c7e9df;\n}\n.cpi-btn-edit {\n  background: #eff6ff;\n  color: #2563eb;\n}\n.cpi-btn-edit:hover {\n  background: #bfdbfe;\n}\n.cpi-btn-del {\n  background: #fef2f2;\n  color: #dc2626;\n}\n.cpi-btn-del:hover {\n  background: #fecaca;\n}\n.cal-panel-no-events {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 40px 20px;\n  color: var(--text-3);\n  text-align: center;\n}\n.cal-panel-no-events i {\n  font-size: 42px;\n  margin-bottom: 12px;\n}\n.cal-panel-no-events p {\n  font-size: 14px;\n  margin: 0 0 16px;\n}\n.btn-create-date {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 9px 18px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  border: none;\n  border-radius: var(--r);\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-create-date:hover {\n  opacity: 0.9;\n}\n.filters-bar {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 14px 20px;\n  margin-bottom: 24px;\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  flex-wrap: wrap;\n  box-shadow: var(--shadow-sm);\n}\n@media (max-width: 768px) {\n  .filters-bar {\n    flex-direction: column;\n    align-items: stretch;\n  }\n}\n.search-wrap {\n  flex: 1;\n  position: relative;\n}\n.search-wrap i {\n  position: absolute;\n  left: 12px;\n  top: 50%;\n  transform: translateY(-50%);\n  color: var(--text-3);\n  font-size: 14px;\n  pointer-events: none;\n}\n.search-wrap input {\n  width: 100%;\n  padding: 10px 14px 10px 36px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  font-size: 13px;\n  color: var(--text);\n  background: var(--bg);\n  outline: none;\n  transition: var(--t);\n}\n.search-wrap input:focus {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.filter-selects {\n  display: flex;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.filter-group {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 30px;\n  padding: 7px 14px;\n}\n.filter-group label {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-3);\n  white-space: nowrap;\n}\n.filter-group select {\n  border: none;\n  background: transparent;\n  font-size: 13px;\n  color: var(--text);\n  outline: none;\n  cursor: pointer;\n}\n.table-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-xl);\n  box-shadow: var(--shadow-md);\n  overflow: hidden;\n}\n.table-card-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 18px 24px;\n  border-bottom: 1px solid var(--border);\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.tch-left {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.tch-left h3 {\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--text);\n  margin: 0;\n}\n.result-count {\n  background: var(--accent-light);\n  color: var(--primary);\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 600;\n}\n.table-responsive {\n  overflow-x: auto;\n}\n.events-table {\n  width: 100%;\n  border-collapse: collapse;\n}\n.events-table thead tr {\n  background: var(--bg);\n}\n.events-table th {\n  padding: 12px 16px;\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--text-2);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  text-align: left;\n  border-bottom: 1px solid var(--border);\n}\n.events-table td {\n  padding: 14px 16px;\n  font-size: 13px;\n  color: var(--text-2);\n  border-bottom: 1px solid rgba(226, 232, 230, 0.6);\n  vertical-align: middle;\n}\n.event-row {\n  transition: var(--t);\n}\n.event-row:hover {\n  background: rgba(46, 125, 107, 0.04);\n}\n.event-row:last-child td {\n  border-bottom: none;\n}\n.event-title-wrap {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n}\n.event-title-wrap strong {\n  display: block;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text);\n  margin-bottom: 2px;\n}\n.event-title-wrap small {\n  color: var(--text-3);\n  font-size: 11px;\n}\n.event-type-dot {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  flex-shrink: 0;\n  margin-top: 4px;\n}\n.dot-seminar {\n  background: #3b82f6;\n}\n.dot-convention {\n  background: #f59e0b;\n}\n.dot-webinar {\n  background: #10b981;\n}\n.dot-mission {\n  background: #8b5cf6;\n}\n.dot-workshop {\n  background: #ef4444;\n}\n.date-cell .date-main {\n  display: block;\n  font-weight: 600;\n  color: var(--text);\n}\n.date-cell .date-time {\n  font-size: 11px;\n  color: var(--text-3);\n}\n.type-chip {\n  padding: 3px 10px;\n  background: var(--accent-light);\n  color: var(--primary);\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 600;\n  display: inline-block;\n}\n.cpd-badge {\n  padding: 3px 10px;\n  background: #fef9c3;\n  color: #92400e;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 700;\n  display: inline-block;\n}\n.enrollment-cell {\n  min-width: 120px;\n}\n.enroll-track {\n  height: 5px;\n  background: var(--border);\n  border-radius: 10px;\n  overflow: hidden;\n  margin-bottom: 4px;\n}\n.enroll-fill {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 10px;\n}\n.enroll-text {\n  font-size: 11px;\n  color: var(--text-3);\n}\n.status-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 4px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 700;\n}\n.status-badge.badge-upcoming {\n  background: #eff6ff;\n  color: #2563eb;\n}\n.status-badge.badge-ongoing {\n  background: #f0fdf4;\n  color: #16a34a;\n}\n.status-badge.badge-completed {\n  background: #f1f5f9;\n  color: #64748b;\n}\n.btn-attendance {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 6px 14px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: var(--t);\n  white-space: nowrap;\n}\n.btn-attendance:hover {\n  background: var(--primary-h);\n}\n.actions-cell {\n  display: flex;\n  gap: 8px;\n  align-items: center;\n}\n.action-btn {\n  width: 32px;\n  height: 32px;\n  border: none;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 14px;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-edit {\n  background: #eff6ff;\n  color: #2563eb;\n}\n.btn-edit:hover {\n  background: #bfdbfe;\n}\n.btn-delete {\n  background: #fef2f2;\n  color: #dc2626;\n}\n.btn-delete:hover {\n  background: #fecaca;\n}\n.empty-row {\n  text-align: center;\n  padding: 52px 20px !important;\n  color: var(--text-3);\n}\n.empty-row i {\n  font-size: 42px;\n  display: block;\n  margin-bottom: 10px;\n}\n.empty-row p {\n  font-size: 14px;\n  margin: 0;\n}\n.pagination {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  flex-wrap: wrap;\n}\n.pagination button {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  padding: 7px 14px;\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  background: var(--card);\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-2);\n  cursor: pointer;\n  transition: var(--t);\n}\n.pagination button:hover:not(:disabled) {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.pagination button:disabled {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n.page-numbers {\n  display: flex;\n  gap: 4px;\n}\n.page-numbers button {\n  width: 34px;\n  height: 34px;\n  padding: 0;\n  justify-content: center;\n  font-size: 13px;\n}\n.page-numbers button.current {\n  background: var(--primary);\n  color: white;\n  border-color: var(--primary);\n}\n.att-overlay {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.65);\n  backdrop-filter: blur(6px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 2000;\n  padding: 16px;\n  animation: fadeIn 0.2s ease;\n}\n.att-modal {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  width: 100%;\n  max-width: 1100px;\n  max-height: 92vh;\n  display: flex;\n  flex-direction: column;\n  box-shadow: var(--shadow-lg);\n  animation: slideUp 0.22s ease;\n  overflow: hidden;\n}\n.att-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 20px 24px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      #1d5244);\n  color: white;\n  flex-shrink: 0;\n  flex-wrap: wrap;\n  gap: 10px;\n}\n.att-header-left {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.att-header-left h3 {\n  font-size: 17px;\n  font-weight: 800;\n  margin: 0;\n}\n.att-header-left p {\n  font-size: 12px;\n  opacity: 0.75;\n  margin: 3px 0 0;\n}\n.att-event-badge {\n  width: 44px;\n  height: 44px;\n  background: rgba(255, 255, 255, 0.15);\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  flex-shrink: 0;\n}\n.att-close-btn {\n  width: 36px;\n  height: 36px;\n  background: rgba(255, 255, 255, 0.12);\n  border: none;\n  border-radius: 10px;\n  color: white;\n  font-size: 16px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n}\n.att-close-btn:hover {\n  background: rgba(255, 255, 255, 0.22);\n}\n.att-live-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  background: #dcfce7;\n  color: #16a34a;\n  font-size: 11px;\n  font-weight: 600;\n  padding: 4px 10px;\n  border-radius: 20px;\n}\n.live-dot {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: #16a34a;\n  animation: pulse-dot 1.5s infinite;\n}\n.att-body {\n  display: grid;\n  grid-template-columns: 340px 1fr;\n  flex: 1;\n  overflow: hidden;\n}\n@media (max-width: 768px) {\n  .att-body {\n    grid-template-columns: 1fr;\n  }\n}\n.scanner-col {\n  border-right: 1px solid var(--border);\n  display: flex;\n  flex-direction: column;\n  overflow-y: auto;\n  background: #f9fbfa;\n}\n.scanner-card {\n  padding: 20px;\n  flex: 1;\n}\n.sc-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text);\n  margin-bottom: 14px;\n}\n.sc-title i {\n  color: var(--accent);\n}\n.sc-pulse {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: var(--text-3);\n}\n.pulse-active {\n  background: #16a34a;\n  animation: pulse-dot 1.4s ease infinite;\n}\n.scan-banner {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 11px 14px;\n  border-radius: 10px;\n  margin-bottom: 12px;\n  border: 1px solid transparent;\n  animation: fadeIn 0.2s ease;\n}\n.banner-success {\n  background: #f0fdf4;\n  border-color: #bbf7d0;\n}\n.banner-success .sb-icon {\n  color: #16a34a;\n}\n.banner-error {\n  background: #fef2f2;\n  border-color: #fecaca;\n}\n.banner-error .sb-icon {\n  color: #dc2626;\n}\n.sb-icon {\n  font-size: 20px;\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.sb-body {\n  flex: 1;\n}\n.sb-body strong {\n  display: block;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--text);\n}\n.sb-name {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text);\n  margin-top: 2px;\n}\n.sb-email {\n  font-size: 10px;\n  color: var(--text-3);\n  display: block;\n}\n.scanner-status-bar {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 12px;\n  font-size: 12px;\n  color: var(--text-2);\n  font-weight: 500;\n}\n.ssb-dot {\n  width: 9px;\n  height: 9px;\n  border-radius: 50%;\n}\n.dot-ready {\n  background: #16a34a;\n  animation: pulse-dot 1.4s ease infinite;\n}\n.dot-offline {\n  background: #9ca3af;\n}\n.scanner-viewport {\n  position: relative;\n  width: 100%;\n  aspect-ratio: 1;\n  max-width: 300px;\n  margin: 0 auto 14px;\n  background: #0a0a0a;\n  border-radius: 14px;\n  overflow: hidden;\n}\n.live-reader-host {\n  width: 100% !important;\n  height: 100% !important;\n}\n#qr-live-reader video {\n  width: 100% !important;\n  height: 100% !important;\n  object-fit: cover !important;\n}\n.scanner-overlay {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  z-index: 10;\n}\n.sv-corner {\n  position: absolute;\n  width: 24px;\n  height: 24px;\n}\n.sv-tl {\n  top: 10px;\n  left: 10px;\n  border-top: 3px solid #22c55e;\n  border-left: 3px solid #22c55e;\n  border-radius: 4px 0 0 0;\n}\n.sv-tr {\n  top: 10px;\n  right: 10px;\n  border-top: 3px solid #22c55e;\n  border-right: 3px solid #22c55e;\n  border-radius: 0 4px 0 0;\n}\n.sv-bl {\n  bottom: 10px;\n  left: 10px;\n  border-bottom: 3px solid #22c55e;\n  border-left: 3px solid #22c55e;\n  border-radius: 0 0 0 4px;\n}\n.sv-br {\n  bottom: 10px;\n  right: 10px;\n  border-bottom: 3px solid #22c55e;\n  border-right: 3px solid #22c55e;\n  border-radius: 0 0 4px 0;\n}\n.sv-line {\n  position: absolute;\n  left: 10px;\n  right: 10px;\n  height: 2px;\n  background:\n    linear-gradient(\n      90deg,\n      transparent,\n      #22c55e,\n      transparent);\n  animation: scan-line 2s ease-in-out infinite;\n  box-shadow: 0 0 8px rgba(34, 197, 94, 0.6);\n}\n.scanner-actions {\n  display: flex;\n  gap: 10px;\n  margin-bottom: 14px;\n  flex-wrap: wrap;\n  justify-content: center;\n}\n.sa-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 14px;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: var(--t);\n  border: none;\n}\n.sa-stop {\n  background: #fee2e2;\n  color: var(--danger);\n}\n.sa-stop:hover {\n  background: #fecaca;\n}\n.sa-start {\n  background: #f0fdf4;\n  color: #16a34a;\n  border: 1px solid #bbf7d0;\n}\n.sa-start:hover {\n  background: #dcfce7;\n}\n.sa-upload {\n  background: var(--accent-light);\n  color: var(--primary);\n  border: 1px solid rgba(46, 125, 107, 0.2);\n}\n.sa-upload:hover {\n  background: #c7e9df;\n}\n.att-summary {\n  display: flex;\n  gap: 0;\n  border-top: 1px solid var(--border);\n  flex-shrink: 0;\n}\n.as-chip {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 12px 8px;\n  gap: 4px;\n  border-right: 1px solid var(--border);\n}\n.as-chip:last-child {\n  border-right: none;\n}\n.as-chip i {\n  font-size: 18px;\n}\n.as-chip span {\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--text);\n}\n.as-chip label {\n  font-size: 10px;\n  color: var(--text-3);\n  font-weight: 500;\n}\n.chip-pending i {\n  color: var(--warning);\n}\n.chip-in i {\n  color: #2563eb;\n}\n.chip-done i {\n  color: var(--success);\n}\n.attendee-col {\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n}\n.attendee-list-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 16px 20px;\n  border-bottom: 1px solid var(--border);\n  flex-shrink: 0;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.attendee-list-header h4 {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text);\n  margin: 0;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.attendee-list-header h4 i {\n  color: var(--accent);\n}\n.reg-count {\n  background: var(--accent-light);\n  color: var(--primary);\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 600;\n}\n.attendee-list {\n  flex: 1;\n  overflow-y: auto;\n  padding: 8px 0;\n}\n.attendee-row {\n  display: grid;\n  grid-template-columns: 36px 1fr auto auto 60px 36px;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 16px;\n  transition: var(--t);\n  border-bottom: 1px solid rgba(226, 232, 230, 0.4);\n}\n@media (max-width: 900px) {\n  .attendee-row {\n    grid-template-columns: 36px 1fr auto auto;\n  }\n  .ar-qr-mini,\n  .ar-action {\n    grid-column: span 2;\n    justify-self: start;\n  }\n}\n.attendee-row:hover {\n  background: rgba(232, 245, 240, 0.3);\n}\n.row-checkin {\n  background: rgba(239, 246, 255, 0.4);\n}\n.row-completed {\n  background: rgba(240, 253, 244, 0.4);\n}\n.ar-avatar {\n  width: 36px;\n  height: 36px;\n  background: var(--accent-light);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 16px;\n  color: var(--primary);\n  flex-shrink: 0;\n}\n.ar-info {\n  min-width: 0;\n}\n.ar-info strong {\n  display: block;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.ar-info small {\n  font-size: 11px;\n  color: var(--text-3);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  display: block;\n}\n.ar-times {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  min-width: 80px;\n}\n.ar-time {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 11px;\n  color: var(--text-2);\n}\n.ar-time i {\n  color: #2563eb;\n  font-size: 10px;\n}\n.ar-time.checkout i {\n  color: var(--success);\n}\n.att-badge {\n  padding: 3px 9px;\n  border-radius: 20px;\n  font-size: 10px;\n  font-weight: 700;\n  white-space: nowrap;\n}\n.badge-pending {\n  background: #fef9c3;\n  color: #92400e;\n}\n.badge-in {\n  background: #eff6ff;\n  color: #1d4ed8;\n}\n.badge-done {\n  background: #f0fdf4;\n  color: #15803d;\n}\n.receipt-btn {\n  width: 32px;\n  height: 32px;\n  background: var(--accent-light);\n  border: none;\n  border-radius: 8px;\n  color: var(--primary);\n  font-size: 14px;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n}\n.receipt-btn:hover {\n  background: #c7e9df;\n}\n.preview-btn {\n  width: 32px;\n  height: 32px;\n  background: #eff6ff;\n  border: none;\n  border-radius: 8px;\n  color: #3b82f6;\n  font-size: 14px;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n}\n.preview-btn:hover {\n  background: #3b82f6;\n  color: white;\n}\n.ar-qr-mini {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n  width: 60px;\n  flex-shrink: 0;\n}\n.ar-qr-img {\n  width: 46px;\n  height: 46px;\n  border-radius: 8px;\n  border: 1px solid var(--border);\n  object-fit: contain;\n  background: white;\n}\n.ar-qr-btns {\n  display: flex;\n  gap: 3px;\n}\n.qr-mini-btn {\n  width: 22px;\n  height: 22px;\n  border: none;\n  border-radius: 5px;\n  background: var(--accent-light);\n  color: var(--primary);\n  font-size: 10px;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n}\n.qr-mini-btn:hover {\n  background: #c7e9df;\n}\n.ar-qr-missing {\n  width: 60px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.btn-gen-qr {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 2px;\n  width: 58px;\n  height: 54px;\n  background: var(--accent-light);\n  border: 1px dashed rgba(46, 125, 107, 0.4);\n  border-radius: 8px;\n  cursor: pointer;\n  transition: var(--t);\n  padding: 0;\n}\n.btn-gen-qr i {\n  font-size: 15px;\n  color: var(--accent);\n}\n.btn-gen-qr span {\n  font-size: 8px;\n  font-weight: 600;\n  color: var(--accent);\n}\n.btn-gen-qr:hover:not(:disabled) {\n  background: #c7e9df;\n  border-color: var(--accent);\n}\n.btn-gen-qr:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.attendee-empty {\n  text-align: center;\n  padding: 48px 20px;\n  color: var(--text-3);\n}\n.attendee-empty i {\n  font-size: 42px;\n  display: block;\n  margin-bottom: 10px;\n}\n.attendee-empty p {\n  font-size: 14px;\n  margin: 0;\n}\n.att-footer {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 14px 24px;\n  border-top: 1px solid var(--border);\n  background: var(--bg);\n  flex-shrink: 0;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.att-footer-stats {\n  display: flex;\n  gap: 20px;\n  flex-wrap: wrap;\n}\n.fs-item {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 13px;\n  font-weight: 500;\n}\n.fs-done {\n  color: var(--success);\n}\n.fs-in {\n  color: #2563eb;\n}\n.fs-pending {\n  color: var(--warning);\n}\n.btn-close-modal {\n  padding: 9px 20px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-2);\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-close-modal:hover {\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.qr-expand-overlay {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.75);\n  backdrop-filter: blur(8px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 3000;\n  padding: 16px;\n  animation: fadeIn 0.15s ease;\n}\n.qr-expand-card {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  width: 100%;\n  max-width: 400px;\n  box-shadow: var(--shadow-lg);\n  animation: slideUp 0.2s ease;\n  overflow: hidden;\n}\n.qr-expand-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 16px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n}\n.qr-expand-header h4 {\n  font-size: 14px;\n  font-weight: 700;\n  margin: 0;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.qr-expand-header button {\n  width: 32px;\n  height: 32px;\n  background: rgba(255, 255, 255, 0.15);\n  border: none;\n  border-radius: 8px;\n  color: white;\n  font-size: 14px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.qr-expand-header button:hover {\n  background: rgba(255, 255, 255, 0.25);\n}\n.qr-expand-body {\n  padding: 28px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: #fafafa;\n}\n.qr-expand-img {\n  width: 260px;\n  height: auto;\n  max-width: 100%;\n  object-fit: contain;\n  border-radius: 12px;\n  border: 1px solid var(--border);\n  background: white;\n}\n.qr-expand-footer {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 14px 20px;\n  border-top: 1px solid var(--border);\n  background: var(--bg);\n  flex-wrap: wrap;\n  gap: 10px;\n}\n.qr-expand-hint {\n  font-size: 11px;\n  color: var(--text-3);\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.qr-expand-hint i {\n  color: #2563eb;\n}\n.qr-expand-dl {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 7px 16px;\n  background: var(--primary);\n  color: white;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  text-decoration: none;\n  transition: var(--t);\n}\n.qr-expand-dl:hover {\n  background: var(--primary-h);\n}\n.mp-overlay {\n  position: fixed;\n  inset: 0;\n  z-index: 1100;\n  background: rgba(0, 0, 0, 0.45);\n  backdrop-filter: blur(2px);\n  display: flex;\n  justify-content: flex-end;\n  animation: mpFadeIn 0.2s ease;\n}\n.mp-panel {\n  width: 100%;\n  max-width: 380px;\n  height: 100%;\n  background: #fff;\n  display: flex;\n  flex-direction: column;\n  box-shadow: -8px 0 40px rgba(0, 0, 0, 0.18);\n  animation: mpSlideIn 0.25s cubic-bezier(0.2, 0.9, 0.4, 1);\n  overflow-y: auto;\n}\n.mp-panel-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 18px 20px;\n  border-bottom: 1px solid #e2e8e6;\n  position: sticky;\n  top: 0;\n  background: #fff;\n  z-index: 1;\n}\n.mp-panel-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 15px;\n  font-weight: 700;\n  color: #0f2018;\n}\n.mp-panel-title i {\n  color: #2e7d6b;\n  font-size: 18px;\n}\n.mp-close-btn {\n  width: 32px;\n  height: 32px;\n  border-radius: 8px;\n  border: none;\n  cursor: pointer;\n  background: #f4f7f6;\n  color: #4b5c55;\n  font-size: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.mp-close-btn:hover {\n  background: #e2e8e6;\n}\n.mp-identity {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 20px;\n  background:\n    linear-gradient(\n      135deg,\n      #14362d,\n      #2e7d6b);\n}\n.mp-avatar {\n  width: 64px;\n  height: 64px;\n  border-radius: 50%;\n  flex-shrink: 0;\n  border: 3px solid rgba(255, 255, 255, 0.35);\n  overflow: hidden;\n}\n.mp-avatar img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.mp-avatar-fallback {\n  width: 100%;\n  height: 100%;\n  background: rgba(255, 255, 255, 0.15);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 28px;\n  color: rgba(255, 255, 255, 0.7);\n}\n.mp-name-block {\n  flex: 1;\n  min-width: 0;\n}\n.mp-name-block h3 {\n  font-size: 16px;\n  font-weight: 800;\n  color: #fff;\n  margin: 0 0 3px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.mp-name-block p {\n  font-size: 12px;\n  color: rgba(255, 255, 255, 0.65);\n  margin: 0 0 8px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.mp-att-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 11px;\n  font-weight: 700;\n  padding: 3px 10px;\n  border-radius: 20px;\n  background: rgba(255, 255, 255, 0.15);\n  color: #fff;\n}\n.mp-att-badge i {\n  font-size: 8px;\n}\n.mp-section {\n  padding: 16px 20px;\n  border-bottom: 1px solid #f1f5f4;\n}\n.mp-section-title {\n  font-size: 11.5px;\n  font-weight: 700;\n  color: #7b9085;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  margin-bottom: 12px;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.mp-section-title i {\n  color: #2e7d6b;\n}\n.mp-info-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 7px 0;\n  border-bottom: 1px solid #f4f7f6;\n}\n.mp-info-row:last-child {\n  border-bottom: none;\n}\n.mp-info-row span {\n  font-size: 13px;\n  color: #7b9085;\n}\n.mp-info-row strong {\n  font-size: 13px;\n  color: #0f2018;\n  font-weight: 600;\n}\n.mp-info-row .mp-none {\n  color: #cbd5e1;\n  font-weight: 400;\n}\n.mp-qr-wrap {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 12px;\n  padding-top: 4px;\n}\n.mp-qr-img {\n  width: 160px;\n  height: auto;\n  border-radius: 12px;\n  border: 1px solid #e2e8e6;\n}\n.mp-qr-dl {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 18px;\n  background: #14362d;\n  color: #fff;\n  border: none;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.mp-qr-dl:hover {\n  background: #0e2a23;\n}\n.mp-no-qr {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 10px;\n  padding: 8px 0;\n}\n.mp-no-qr i {\n  font-size: 38px;\n  color: #cbd5e1;\n}\n.mp-no-qr span {\n  font-size: 13px;\n  color: #9ca3af;\n}\n.mp-gen-qr {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 16px;\n  background: #f0fdf4;\n  color: #16a34a;\n  border: 1px solid #bbf7d0;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.mp-gen-qr:hover:not(:disabled) {\n  background: #dcfce7;\n}\n.mp-gen-qr:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.mp-panel-footer {\n  margin-top: auto;\n  padding: 16px 20px;\n  border-top: 1px solid #e2e8e6;\n  background: #fff;\n  position: sticky;\n  bottom: 0;\n}\n.mp-footer-close {\n  width: 100%;\n  padding: 11px;\n  border-radius: 10px;\n  border: 1px solid #e2e8e6;\n  background: #f4f7f6;\n  color: #4b5c55;\n  font-size: 14px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.mp-footer-close:hover {\n  background: #e2e8e6;\n}\n.event-qr-card {\n  background:\n    linear-gradient(\n      135deg,\n      #0e2a23 0%,\n      #14362d 100%);\n  border-radius: 12px;\n  padding: 14px;\n  margin-top: 14px;\n  color: white;\n}\n.eqr-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-weight: 700;\n  font-size: 13px;\n  margin-bottom: 12px;\n}\n.eqr-title i {\n  font-size: 15px;\n  color: #5ee8b8;\n}\n.eqr-badge {\n  margin-left: auto;\n  background: rgba(94, 232, 184, 0.2);\n  color: #5ee8b8;\n  border: 1px solid rgba(94, 232, 184, 0.4);\n  border-radius: 20px;\n  font-size: 10px;\n  font-weight: 700;\n  padding: 2px 8px;\n}\n.eqr-body {\n  display: flex;\n  gap: 12px;\n  align-items: flex-start;\n  flex-wrap: wrap;\n}\n.eqr-img {\n  width: 100px;\n  height: 100px;\n  border-radius: 8px;\n  border: 3px solid rgba(255, 255, 255, 0.3);\n  flex-shrink: 0;\n  background: white;\n  object-fit: contain;\n}\n.eqr-info {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.eqr-info p {\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.8);\n  line-height: 1.5;\n  margin: 0;\n}\n.eqr-info p i {\n  color: #5ee8b8;\n  margin-right: 4px;\n}\n.eqr-info p strong {\n  color: white;\n}\n.eqr-dl-btn,\n.eqr-regen-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 5px 10px;\n  border-radius: 6px;\n  font-size: 11px;\n  font-weight: 600;\n  cursor: pointer;\n  text-decoration: none;\n  border: none;\n  transition: all 0.2s;\n}\n.eqr-dl-btn {\n  background: #5ee8b8;\n  color: #0e2a23;\n}\n.eqr-dl-btn:hover {\n  background: #3dd69e;\n}\n.eqr-regen-btn {\n  background: rgba(255, 255, 255, 0.15);\n  color: white;\n  border: 1px solid rgba(255, 255, 255, 0.3);\n}\n.eqr-regen-btn:hover {\n  background: rgba(255, 255, 255, 0.25);\n}\n.eqr-missing {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  padding: 14px;\n  text-align: center;\n}\n.eqr-missing p {\n  font-size: 12px;\n  margin: 0;\n}\n.tqr-card {\n  background:\n    linear-gradient(\n      135deg,\n      #0e2a23 0%,\n      #1a4035 100%);\n  border-radius: 12px;\n  padding: 16px;\n  margin-top: 12px;\n  color: white;\n  border: 1px solid rgba(110, 231, 192, 0.2);\n}\n.tqr-header {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13px;\n  font-weight: 700;\n  margin-bottom: 8px;\n}\n.tqr-badge {\n  margin-left: auto;\n  background:\n    linear-gradient(\n      135deg,\n      #6ee7c0,\n      #2E7D6B);\n  color: #0e2a23;\n  font-size: 10px;\n  font-weight: 800;\n  padding: 3px 9px;\n  border-radius: 20px;\n  letter-spacing: 0.5px;\n}\n.tqr-desc {\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.7);\n  margin: 0 0 14px;\n  line-height: 1.6;\n}\n.tqr-body {\n  display: flex;\n  gap: 16px;\n  align-items: flex-start;\n}\n.tqr-img-wrap {\n  position: relative;\n  flex-shrink: 0;\n  width: 140px;\n  height: 140px;\n}\n.tqr-img {\n  width: 120px;\n  height: 120px;\n  border-radius: 10px;\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  z-index: 1;\n}\n.tqr-ring {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  transform: rotate(-90deg);\n}\n.tqr-ring-bg {\n  fill: none;\n  stroke: rgba(255, 255, 255, 0.1);\n  stroke-width: 5;\n}\n.tqr-ring-fill {\n  fill: none;\n  stroke: #6ee7c0;\n  stroke-width: 5;\n  stroke-linecap: round;\n  stroke-dasharray: 289.03;\n  stroke-dashoffset: 0;\n  transition: stroke-dashoffset 0.1s linear;\n}\n.tqr-countdown {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n  padding-bottom: 4px;\n  font-size: 13px;\n  font-weight: 800;\n  color: #6ee7c0;\n  z-index: 2;\n  text-shadow: 0 0 6px rgba(0, 0, 0, 0.6);\n}\n.tqr-info {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.tqr-status {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 600;\n  color: #6ee7c0;\n  background: rgba(110, 231, 192, 0.1);\n  border: 1px solid rgba(110, 231, 192, 0.25);\n  border-radius: 8px;\n  padding: 6px 10px;\n}\n.tqr-status.tqr-expiring {\n  color: #fbbf24;\n  background: rgba(251, 191, 36, 0.1);\n  border-color: rgba(251, 191, 36, 0.3);\n  animation: tqrPulse 0.6s ease-in-out infinite alternate;\n}\n@keyframes tqrPulse {\n  from {\n    opacity: 1;\n  }\n  to {\n    opacity: 0.6;\n  }\n}\n.tqr-hint {\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.6);\n  margin: 0;\n  line-height: 1.6;\n}\n.tqr-refresh-btn,\n.tqr-start-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  background: rgba(110, 231, 192, 0.15);\n  color: #6ee7c0;\n  border: 1px solid rgba(110, 231, 192, 0.3);\n  border-radius: 8px;\n  padding: 7px 13px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 0.2s;\n  align-self: flex-start;\n}\n.tqr-refresh-btn:hover,\n.tqr-start-btn:hover {\n  background: rgba(110, 231, 192, 0.25);\n}\n.tqr-refresh-btn:disabled,\n.tqr-start-btn:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.tqr-idle {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 0;\n  text-align: center;\n}\n.tqr-idle-icon {\n  font-size: 40px;\n  color: rgba(110, 231, 192, 0.3);\n}\n.tqr-idle p {\n  font-size: 12px;\n  color: rgba(255, 255, 255, 0.55);\n  margin: 0;\n}\n.tqr-start-btn {\n  background:\n    linear-gradient(\n      135deg,\n      rgba(46, 125, 107, 0.6),\n      rgba(20, 54, 45, 0.6));\n  color: #6ee7c0;\n  border-color: rgba(110, 231, 192, 0.35);\n  padding: 9px 20px;\n  font-size: 13px;\n}\n.spin-sm {\n  width: 12px;\n  height: 12px;\n  border: 2px solid rgba(110, 231, 192, 0.3);\n  border-top-color: #6ee7c0;\n  border-radius: 50%;\n  animation: spin 0.7s linear infinite;\n  display: inline-block;\n}\n.spin {\n  animation: spin 0.7s linear infinite;\n  display: inline-block;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes slideUp {\n  from {\n    transform: translateY(20px);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n@keyframes mpFadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes mpSlideIn {\n  from {\n    transform: translateX(100%);\n  }\n  to {\n    transform: translateX(0);\n  }\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@keyframes scan-line {\n  0% {\n    top: 10px;\n  }\n  50% {\n    top: calc(100% - 12px);\n  }\n  100% {\n    top: 10px;\n  }\n}\n@keyframes pulse-dot {\n  0% {\n    box-shadow: 0 0 0 0 rgba(22, 163, 74, 0.5);\n  }\n  70% {\n    box-shadow: 0 0 0 8px rgba(22, 163, 74, 0);\n  }\n  100% {\n    box-shadow: 0 0 0 0 rgba(22, 163, 74, 0);\n  }\n}\n.pn-actions {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.list-view {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.lv-toolbar {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 12px 16px;\n  box-shadow: var(--shadow-sm);\n}\n.lv-search {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: 1;\n  min-width: 180px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  padding: 7px 12px;\n  color: var(--text-3);\n  font-size: 13px;\n}\n.lv-search i {\n  flex-shrink: 0;\n  font-size: 13px;\n}\n.lv-search input {\n  border: none;\n  background: transparent;\n  outline: none;\n  width: 100%;\n  font-size: 13px;\n  color: var(--text);\n}\n.lv-search input::placeholder {\n  color: var(--text-3);\n}\n.lv-filters {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.lv-filters select {\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  background: var(--bg);\n  color: var(--text);\n  font-size: 12px;\n  font-weight: 600;\n  padding: 7px 10px;\n  cursor: pointer;\n  outline: none;\n  transition: var(--t);\n}\n.lv-filters select:focus {\n  border-color: var(--accent);\n}\n.lv-result-count {\n  font-size: 12px;\n  color: var(--text-3);\n  white-space: nowrap;\n  margin-left: auto;\n}\n.lv-table-wrap {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  box-shadow: var(--shadow-sm);\n  overflow: hidden;\n}\n.lv-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 13px;\n}\n.lv-table thead tr {\n  background: var(--bg);\n  border-bottom: 1px solid var(--border);\n}\n.lv-table th {\n  padding: 11px 14px;\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-3);\n  text-align: left;\n  white-space: nowrap;\n}\n.lv-table tbody tr {\n  border-bottom: 1px solid var(--border);\n  transition: background var(--t);\n}\n.lv-table tbody tr:last-child {\n  border-bottom: none;\n}\n.lv-table tbody tr:hover {\n  background: var(--accent-light);\n}\n.lv-table td {\n  padding: 12px 14px;\n  vertical-align: middle;\n  color: var(--text);\n}\n.td-title {\n  max-width: 280px;\n}\n.lv-ev-title {\n  font-weight: 700;\n  font-size: 13px;\n  color: var(--text);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  max-width: 260px;\n}\n.lv-ev-loc {\n  font-size: 11px;\n  color: var(--text-3);\n  margin-top: 2px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  max-width: 260px;\n}\n.lv-ev-loc i {\n  margin-right: 3px;\n}\n.td-date {\n  white-space: nowrap;\n}\n.lv-date-main {\n  font-weight: 600;\n  font-size: 13px;\n}\n.lv-time {\n  font-size: 11px;\n  color: var(--text-3);\n  margin-top: 2px;\n}\n.lv-type-pill {\n  display: inline-block;\n  padding: 3px 9px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 700;\n  background: var(--accent-light);\n  color: var(--primary);\n  white-space: nowrap;\n}\n.lv-status-badge {\n  display: inline-block;\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 700;\n  white-space: nowrap;\n}\n.badge-upcoming {\n  background: #EFF6FF;\n  color: #2563EB;\n}\n.badge-ongoing {\n  background: #F0FDF4;\n  color: #16A34A;\n}\n.badge-completed {\n  background: #F3F4F6;\n  color: #6B7280;\n}\n.td-enroll {\n  min-width: 110px;\n}\n.lv-enroll-wrap {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.lv-enroll-bar {\n  flex: 1;\n  height: 5px;\n  background: var(--border);\n  border-radius: 3px;\n  overflow: hidden;\n  min-width: 50px;\n}\n.lv-enroll-fill {\n  height: 100%;\n  background: var(--accent);\n  border-radius: 3px;\n  transition: width 0.3s;\n}\n.lv-enroll-num {\n  font-size: 11px;\n  color: var(--text-3);\n  white-space: nowrap;\n}\n.td-cpd {\n  text-align: center;\n  font-size: 13px;\n}\n.td-actions {\n  white-space: nowrap;\n}\n.lv-act-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 6px 9px;\n  border: none;\n  border-radius: 8px;\n  font-size: 12px;\n  cursor: pointer;\n  transition: var(--t);\n  margin-right: 4px;\n}\n.lv-act-scan {\n  background: #EFF6FF;\n  color: #2563EB;\n}\n.lv-act-scan:hover {\n  background: #DBEAFE;\n}\n.lv-act-edit {\n  background: var(--accent-light);\n  color: var(--primary);\n}\n.lv-act-edit:hover {\n  background: #c5e8de;\n}\n.lv-act-del {\n  background: #FEF2F2;\n  color: #DC2626;\n}\n.lv-act-del:hover {\n  background: #FEE2E2;\n}\n.lv-empty-row {\n  text-align: center;\n  padding: 40px;\n  color: var(--text-3);\n  font-size: 14px;\n}\n.lv-empty-row i {\n  margin-right: 8px;\n  font-size: 18px;\n}\n.lv-cards {\n  display: none;\n}\n.lv-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  box-shadow: var(--shadow-sm);\n}\n.lvc-top {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.lvc-title {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text);\n  line-height: 1.3;\n}\n.lvc-meta {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n  font-size: 12px;\n  color: var(--text-3);\n}\n.lvc-meta i {\n  margin-right: 3px;\n}\n.lvc-stats {\n  display: flex;\n  gap: 14px;\n  font-size: 12px;\n  color: var(--text-2);\n}\n.lvc-stats i {\n  margin-right: 3px;\n}\n.lvc-actions {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n  margin-top: 4px;\n}\n.lvc-actions .lv-act-btn {\n  flex: 1;\n  justify-content: center;\n  min-width: 80px;\n}\n.lv-cards-empty {\n  text-align: center;\n  padding: 40px 20px;\n  color: var(--text-3);\n}\n.lv-cards-empty i {\n  font-size: 2rem;\n  display: block;\n  margin-bottom: 8px;\n}\n.lv-pagination {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  padding: 8px 0;\n}\n.lv-pg-btn {\n  min-width: 34px;\n  height: 34px;\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  background: var(--card);\n  color: var(--text-2);\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: var(--t);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0 8px;\n}\n.lv-pg-btn:hover:not([disabled]) {\n  background: var(--accent-light);\n  color: var(--primary);\n  border-color: var(--accent);\n}\n.lv-pg-btn.lv-pg-active {\n  background: var(--primary);\n  color: #fff;\n  border-color: var(--primary);\n}\n.lv-pg-btn[disabled] {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n@media (max-width: 768px) {\n  .lv-table-wrap {\n    display: none;\n  }\n  .lv-cards {\n    display: flex;\n    flex-direction: column;\n    gap: 12px;\n  }\n  .lv-toolbar {\n    gap: 8px;\n  }\n  .lv-filters {\n    width: 100%;\n  }\n  .lv-filters select {\n    flex: 1;\n    min-width: 0;\n    font-size: 11px;\n  }\n  .lv-search {\n    width: 100%;\n  }\n  .lv-result-count {\n    width: 100%;\n    text-align: right;\n    margin-left: 0;\n  }\n  .vt-label {\n    display: none;\n  }\n  .btn-create-label {\n    display: none;\n  }\n}\n@media (max-width: 480px) {\n  .lv-pagination {\n    flex-wrap: wrap;\n  }\n}\n/*# sourceMappingURL=events.css.map */\n'] }]
  }], () => [{ type: ApiService }, { type: ToastService }, { type: HttpClient }, { type: NgZone }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EventsComponent, { className: "EventsComponent", filePath: "app/pages/admin/events/events.ts", lineNumber: 37 });
})();
export {
  EventsComponent
};
//# sourceMappingURL=chunk-7YNVUFVA.js.map
