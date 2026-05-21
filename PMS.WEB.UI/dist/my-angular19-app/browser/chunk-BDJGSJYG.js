import {
  Html5Qrcode
} from "./chunk-BNSU32OK.js";
import {
  ApiService
} from "./chunk-OZO52FZW.js";
import {
  TokenService
} from "./chunk-RLOKVC3F.js";
import {
  Router,
  RouterLink,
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
  DecimalPipe,
  NgClass,
  NgForOf,
  NgIf,
  NgZone,
  TitleCasePipe,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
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
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-NHDL425O.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-YP43Q66R.js";

// src/app/pages/events/events.component.ts
function EventsComponent_div_1_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35);
    \u0275\u0275element(1, "i", 36);
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " volunteer slots remaining ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.missionEvent == null ? null : ctx_r1.missionEvent.missionSlotsLeft);
  }
}
function EventsComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275listener("click", function EventsComponent_div_1_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeMissionAlert());
    });
    \u0275\u0275elementStart(1, "div", 24);
    \u0275\u0275listener("click", function EventsComponent_div_1_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 25);
    \u0275\u0275element(3, "i", 26);
    \u0275\u0275text(4, " Medical Mission Alert");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h2");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 27);
    \u0275\u0275element(8, "i", 11);
    \u0275\u0275text(9);
    \u0275\u0275element(10, "i", 28);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 29);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, EventsComponent_div_1_div_14_Template, 5, 1, "div", 30);
    \u0275\u0275elementStart(15, "div", 31)(16, "button", 32);
    \u0275\u0275listener("click", function EventsComponent_div_1_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.registerFromMission());
    });
    \u0275\u0275element(17, "i", 33);
    \u0275\u0275text(18, " Volunteer Now ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "button", 34);
    \u0275\u0275listener("click", function EventsComponent_div_1_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeMissionAlert());
    });
    \u0275\u0275text(20, "Remind Me Later");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.missionEvent == null ? null : ctx_r1.missionEvent.title);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate3(" ", ctx_r1.missionEvent == null ? null : ctx_r1.missionEvent.month, " ", ctx_r1.missionEvent == null ? null : ctx_r1.missionEvent.day, ", ", ctx_r1.missionEvent == null ? null : ctx_r1.missionEvent.year, " \xA0|\xA0 ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.missionEvent == null ? null : ctx_r1.missionEvent.venue, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((ctx_r1.missionEvent == null ? null : ctx_r1.missionEvent.description) || "Join us for this medical mission. Limited slots available \u2014 sign up now!");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (ctx_r1.missionEvent == null ? null : ctx_r1.missionEvent.missionSlotsLeft) !== void 0);
  }
}
function EventsComponent_div_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37)(1, "div", 38)(2, "div", 39);
    \u0275\u0275element(3, "i", 40);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 41)(5, "div", 42);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 43);
    \u0275\u0275text(8, "Upcoming Events");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 38)(10, "div", 44);
    \u0275\u0275element(11, "i", 45);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 41)(13, "div", 42);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 43);
    \u0275\u0275text(16, "My Registrations");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 38)(18, "div", 46);
    \u0275\u0275element(19, "i", 47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 41)(21, "div", 42);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 43);
    \u0275\u0275text(24, "CPD Units Available");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "div", 38)(26, "div", 48);
    \u0275\u0275element(27, "i", 49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "div", 41)(29, "div", 42);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "div", 43);
    \u0275\u0275text(32, "Units Earned");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(33, "div", 38)(34, "div", 50);
    \u0275\u0275element(35, "i", 51);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "div", 41)(37, "div", 42);
    \u0275\u0275text(38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "div", 43);
    \u0275\u0275text(40, "This Month");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.upcomingCount);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.registeredCount);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.totalCpdAvailable);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.earnedCpdUnits);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.thisMonthCount);
  }
}
function EventsComponent_div_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 52)(1, "div", 53)(2, "div", 54);
    \u0275\u0275element(3, "i", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 55)(5, "strong");
    \u0275\u0275text(6, "Medical Mission Program");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8, "Join outreach activities and earn service CPD credits");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 56)(10, "a", 57);
    \u0275\u0275element(11, "i", 58);
    \u0275\u0275text(12, " View Missions");
    \u0275\u0275elementEnd()()();
  }
}
function EventsComponent_div_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 59)(1, "a", 60);
    \u0275\u0275element(2, "i", 61);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "CPD Progress");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "a", 62);
    \u0275\u0275element(6, "i", 49);
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8, "Certificates");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "a", 63);
    \u0275\u0275element(10, "i", 26);
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12, "Missions & Volunteering");
    \u0275\u0275elementEnd()()();
  }
}
function EventsComponent_div_21_p_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, " Based on your CPD gap in ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.recommendedBecause);
  }
}
function EventsComponent_div_21_div_12_ng_container_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "i", 84);
    \u0275\u0275text(2, " Register ");
    \u0275\u0275elementContainerEnd();
  }
}
function EventsComponent_div_21_div_12_ng_container_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "i", 85);
    \u0275\u0275text(2, " Registered ");
    \u0275\u0275elementContainerEnd();
  }
}
function EventsComponent_div_21_div_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 72)(1, "div", 73)(2, "span", 74);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 75);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 76)(7, "div", 77);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "h4", 78);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 79);
    \u0275\u0275element(12, "i", 80);
    \u0275\u0275text(13);
    \u0275\u0275elementStart(14, "span", 81);
    \u0275\u0275text(15, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275element(16, "i", 82);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "button", 83);
    \u0275\u0275listener("click", function EventsComponent_div_21_div_12_Template_button_click_18_listener() {
      const rec_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleRegister(rec_r4));
    });
    \u0275\u0275template(19, EventsComponent_div_21_div_12_ng_container_19_Template, 3, 0, "ng-container", 19)(20, EventsComponent_div_21_div_12_ng_container_20_Template, 3, 0, "ng-container", 19);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const rec_r4 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(rec_r4.month);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(rec_r4.day);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(rec_r4.typeLabel);
    \u0275\u0275advance();
    \u0275\u0275property("title", rec_r4.title);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(rec_r4.title);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", rec_r4.venue, " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", rec_r4.cpdUnits, " CPD units ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", rec_r4.isRegistered);
    \u0275\u0275attribute("aria-label", rec_r4.isRegistered ? "Already registered" : "Register for " + rec_r4.title);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !rec_r4.isRegistered);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", rec_r4.isRegistered);
  }
}
function EventsComponent_div_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 64)(1, "div", 65)(2, "div", 66)(3, "div", 67);
    \u0275\u0275element(4, "i", 68);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div")(6, "h3");
    \u0275\u0275text(7, "Recommended for You");
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, EventsComponent_div_21_p_8_Template, 4, 1, "p", 19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "span", 69);
    \u0275\u0275text(10, "AI Suggestions");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 70);
    \u0275\u0275template(12, EventsComponent_div_21_div_12_Template, 21, 11, "div", 71);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275property("ngIf", ctx_r1.recommendedBecause);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", ctx_r1.recommendations);
  }
}
function EventsComponent_div_22_button_2_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 99);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.registeredCount);
  }
}
function EventsComponent_div_22_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 96);
    \u0275\u0275listener("click", function EventsComponent_div_22_button_2_Template_button_click_0_listener() {
      const tab_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setTab(tab_r7.key));
    });
    \u0275\u0275element(1, "i", 97);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, EventsComponent_div_22_button_2_span_4_Template, 2, 1, "span", 98);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tab_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", ctx_r1.activeTab === tab_r7.key);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", tab_r7.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(tab_r7.label);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", tab_r7.key === "registered" && ctx_r1.registeredCount > 0);
  }
}
function EventsComponent_div_22_option_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 100);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r8 = ctx.$implicit;
    \u0275\u0275property("value", t_r8);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r8);
  }
}
function EventsComponent_div_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 86)(1, "div", 87);
    \u0275\u0275template(2, EventsComponent_div_22_button_2_Template, 5, 5, "button", 88);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 89)(4, "div", 90);
    \u0275\u0275element(5, "i", 91);
    \u0275\u0275elementStart(6, "input", 92);
    \u0275\u0275twoWayListener("ngModelChange", function EventsComponent_div_22_Template_input_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.searchQuery, $event) || (ctx_r1.searchQuery = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("input", function EventsComponent_div_22_Template_input_input_6_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.applyFilters());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "select", 93);
    \u0275\u0275twoWayListener("ngModelChange", function EventsComponent_div_22_Template_select_ngModelChange_7_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.typeFilter, $event) || (ctx_r1.typeFilter = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(8, "option", 94);
    \u0275\u0275text(9, "All Types");
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, EventsComponent_div_22_option_10_Template, 2, 2, "option", 95);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.filterTabs);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.searchQuery);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.typeFilter);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.distinctTypes);
  }
}
function EventsComponent_div_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 101);
    \u0275\u0275element(1, "div", 102);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Loading events\u2026");
    \u0275\u0275elementEnd()();
  }
}
function EventsComponent_ng_container_24_div_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 132);
    \u0275\u0275element(1, "i", 133);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", ctx_r1.events.length, " event", ctx_r1.events.length !== 1 ? "s" : "", "");
  }
}
function EventsComponent_ng_container_24_div_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 134);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r10 = ctx.$implicit;
    \u0275\u0275classProp("cal-wd-weekend", d_r10 === "Sun" || d_r10 === "Sat");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r10);
  }
}
function EventsComponent_ng_container_24_div_26_div_1_div_3_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 143);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ev_r13 = ctx.$implicit;
    \u0275\u0275property("ngClass", "pill-" + ev_r13.type);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ev_r13.typeLabel);
  }
}
function EventsComponent_ng_container_24_div_26_div_1_div_3_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 144);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const day_r12 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("+", day_r12.events.length - 2, "");
  }
}
function EventsComponent_ng_container_24_div_26_div_1_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 140);
    \u0275\u0275template(1, EventsComponent_ng_container_24_div_26_div_1_div_3_span_1_Template, 2, 2, "span", 141)(2, EventsComponent_ng_container_24_div_26_div_1_div_3_span_2_Template, 2, 1, "span", 142);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const day_r12 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", day_r12.events.slice(0, 2));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", day_r12.events.length > 2);
  }
}
function EventsComponent_ng_container_24_div_26_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 137);
    \u0275\u0275listener("click", function EventsComponent_ng_container_24_div_26_div_1_Template_div_click_0_listener() {
      const day_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.selectCalDate(day_r12.dateStr));
    });
    \u0275\u0275elementStart(1, "span", 138);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, EventsComponent_ng_container_24_div_26_div_1_div_3_Template, 3, 2, "div", 139);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const day_r12 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("cal-other", !day_r12.isCurrentMonth)("cal-today", day_r12.isToday)("cal-weekend", day_r12.isWeekend)("cal-has-ev", day_r12.events.length > 0)("cal-selected", ctx_r1.selectedCalDate === day_r12.dateStr);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(day_r12.day);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", day_r12.events.length > 0);
  }
}
function EventsComponent_ng_container_24_div_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 135);
    \u0275\u0275template(1, EventsComponent_ng_container_24_div_26_div_1_Template, 4, 12, "div", 136);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.calendarDays)("ngForTrackBy", ctx_r1.trackByDateStr);
  }
}
function EventsComponent_ng_container_24_div_27_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 150);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const day_r14 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(day_r14);
  }
}
function EventsComponent_ng_container_24_div_27_div_4_div_3_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 156);
    \u0275\u0275listener("click", function EventsComponent_ng_container_24_div_27_div_4_div_3_div_1_Template_div_click_0_listener() {
      const ev_r16 = \u0275\u0275restoreView(_r15).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.viewEvent(ev_r16));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ev_r16 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ev_r16.title);
  }
}
function EventsComponent_ng_container_24_div_27_div_4_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 154);
    \u0275\u0275template(1, EventsComponent_ng_container_24_div_27_div_4_div_3_div_1_Template, 2, 1, "div", 155);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const day_r17 = ctx.$implicit;
    const hour_r18 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.getEventsAt(day_r17, hour_r18));
  }
}
function EventsComponent_ng_container_24_div_27_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 151)(1, "div", 152);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, EventsComponent_ng_container_24_div_27_div_4_div_3_Template, 2, 1, "div", 153);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const hour_r18 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(hour_r18);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.weekDays);
  }
}
function EventsComponent_ng_container_24_div_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 145)(1, "div", 146);
    \u0275\u0275element(2, "div", 147);
    \u0275\u0275template(3, EventsComponent_ng_container_24_div_27_div_3_Template, 2, 1, "div", 148);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, EventsComponent_ng_container_24_div_27_div_4_Template, 4, 2, "div", 149);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.weekDays);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.weekHours);
  }
}
function EventsComponent_ng_container_24_div_42_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 162)(1, "div", 163)(2, "span", 164);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 165);
    \u0275\u0275text(5, "Upcoming");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(6, "div", 166);
    \u0275\u0275elementStart(7, "div", 163)(8, "span", 167);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 165);
    \u0275\u0275text(11, "Registered");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(12, "div", 166);
    \u0275\u0275elementStart(13, "div", 163)(14, "span", 168);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 165);
    \u0275\u0275text(17, "CPD Avail.");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.upcomingCount);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.registeredCount);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.totalCpdAvailable);
  }
}
function EventsComponent_ng_container_24_div_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 157)(1, "div", 158);
    \u0275\u0275element(2, "i", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 159);
    \u0275\u0275text(4, "Pick a day");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 160);
    \u0275\u0275text(6, "Click any date on the calendar to see its events");
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, EventsComponent_ng_container_24_div_42_div_7_Template, 18, 3, "div", 161);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngIf", ctx_r1.events.length > 0);
  }
}
function EventsComponent_ng_container_24_ng_container_43_span_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 178);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", ctx_r1.selectedCalEvents.length, " event", ctx_r1.selectedCalEvents.length !== 1 ? "s" : "", "");
  }
}
function EventsComponent_ng_container_24_ng_container_43_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 179);
    \u0275\u0275element(1, "i", 180);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "No events scheduled");
    \u0275\u0275elementEnd()();
  }
}
function EventsComponent_ng_container_24_ng_container_43_div_16_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 199);
    \u0275\u0275element(1, "i", 45);
    \u0275\u0275text(2, " Enrolled");
    \u0275\u0275elementEnd();
  }
}
function EventsComponent_ng_container_24_ng_container_43_div_16_span_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 200);
    \u0275\u0275element(1, "i", 47);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ev_r20 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ev_r20.cpdUnits, " CPD units");
  }
}
function EventsComponent_ng_container_24_ng_container_43_div_16_span_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 201);
    \u0275\u0275element(1, "i", 202);
    \u0275\u0275text(2, " Checked In");
    \u0275\u0275elementEnd();
  }
}
function EventsComponent_ng_container_24_ng_container_43_div_16_span_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 203);
    \u0275\u0275element(1, "i", 204);
    \u0275\u0275text(2, " Completed");
    \u0275\u0275elementEnd();
  }
}
function EventsComponent_ng_container_24_ng_container_43_div_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 181);
    \u0275\u0275listener("click", function EventsComponent_ng_container_24_ng_container_43_div_16_Template_div_click_0_listener() {
      const ev_r20 = \u0275\u0275restoreView(_r19).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.viewEvent(ev_r20));
    });
    \u0275\u0275element(1, "div", 182);
    \u0275\u0275elementStart(2, "div", 183)(3, "div", 184)(4, "span", 185);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 186);
    \u0275\u0275element(7, "i", 187);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, EventsComponent_ng_container_24_ng_container_43_div_16_span_10_Template, 3, 0, "span", 188);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "h4", 189);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 190)(14, "span", 191);
    \u0275\u0275element(15, "i", 192);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span", 193);
    \u0275\u0275text(18, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span", 191);
    \u0275\u0275element(20, "i", 80);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 194);
    \u0275\u0275template(23, EventsComponent_ng_container_24_ng_container_43_div_16_span_23_Template, 3, 1, "span", 195)(24, EventsComponent_ng_container_24_ng_container_43_div_16_span_24_Template, 3, 0, "span", 196)(25, EventsComponent_ng_container_24_ng_container_43_div_16_span_25_Template, 3, 0, "span", 197);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 198);
    \u0275\u0275element(27, "i", 112);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ev_r20 = ctx.$implicit;
    \u0275\u0275classProp("ag-registered", ev_r20.isRegistered);
    \u0275\u0275property("ngClass", "ag-type-" + ev_r20.type);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", "strip-" + ev_r20.type);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", "pill-" + ev_r20.type);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ev_r20.typeLabel);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", "astat-" + ev_r20.status);
    \u0275\u0275advance();
    \u0275\u0275classProp("bi-clock-fill", ev_r20.status === "upcoming")("bi-broadcast", ev_r20.status === "ongoing")("bi-check-circle-fill", ev_r20.status === "completed");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 21, ev_r20.status));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ev_r20.isRegistered);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ev_r20.title);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ev_r20.time, "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ev_r20.venue, "");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ev_r20.cpdUnits > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ev_r20.isRegistered && ev_r20.checkInTime && !ev_r20.checkOutTime);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ev_r20.isRegistered && ev_r20.checkOutTime);
  }
}
function EventsComponent_ng_container_24_ng_container_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 169)(2, "div", 170)(3, "span", 171);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div")(7, "span", 172);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 173);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(13, EventsComponent_ng_container_24_ng_container_43_span_13_Template, 2, 2, "span", 174);
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, EventsComponent_ng_container_24_ng_container_43_div_14_Template, 4, 0, "div", 175);
    \u0275\u0275elementStart(15, "div", 176);
    \u0275\u0275template(16, EventsComponent_ng_container_24_ng_container_43_div_16_Template, 28, 23, "div", 177);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 6, ctx_r1.selectedCalDate, "d"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(9, 9, ctx_r1.selectedCalDate, "EEEE"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(12, 12, ctx_r1.selectedCalDate, "MMMM yyyy"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.selectedCalEvents.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectedCalEvents.length === 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.selectedCalEvents);
  }
}
function EventsComponent_ng_container_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 103)(2, "div", 104)(3, "div", 105)(4, "div", 106)(5, "button", 107);
    \u0275\u0275listener("click", function EventsComponent_ng_container_24_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.prevMonth());
    });
    \u0275\u0275element(6, "i", 108);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 109)(8, "span", 110);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 111);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "button", 107);
    \u0275\u0275listener("click", function EventsComponent_ng_container_24_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.nextMonth());
    });
    \u0275\u0275element(13, "i", 112);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 113)(15, "div", 114)(16, "button", 115);
    \u0275\u0275listener("click", function EventsComponent_ng_container_24_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.calendarViewMode = "month");
    });
    \u0275\u0275text(17, "Month");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "button", 115);
    \u0275\u0275listener("click", function EventsComponent_ng_container_24_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.calendarViewMode = "week");
    });
    \u0275\u0275text(19, "Week");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(20, EventsComponent_ng_container_24_div_20_Template, 3, 2, "div", 116);
    \u0275\u0275elementStart(21, "button", 117);
    \u0275\u0275listener("click", function EventsComponent_ng_container_24_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goToday());
    });
    \u0275\u0275element(22, "i", 118);
    \u0275\u0275text(23, " Today");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(24, "div", 119);
    \u0275\u0275template(25, EventsComponent_ng_container_24_div_25_Template, 2, 3, "div", 120);
    \u0275\u0275elementEnd();
    \u0275\u0275template(26, EventsComponent_ng_container_24_div_26_Template, 2, 2, "div", 121)(27, EventsComponent_ng_container_24_div_27_Template, 5, 2, "div", 122);
    \u0275\u0275elementStart(28, "div", 123)(29, "span", 124);
    \u0275\u0275text(30, "Event types:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "span", 125);
    \u0275\u0275text(32, "Seminar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "span", 126);
    \u0275\u0275text(34, "Convention");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "span", 127);
    \u0275\u0275text(36, "Webinar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "span", 128);
    \u0275\u0275text(38, "Mission");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "span", 129);
    \u0275\u0275text(40, "Workshop");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(41, "div", 130);
    \u0275\u0275template(42, EventsComponent_ng_container_24_div_42_Template, 8, 1, "div", 131)(43, EventsComponent_ng_container_24_ng_container_43_Template, 17, 15, "ng-container", 19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r1.months[ctx_r1.calendarMonth]);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.calendarYear);
    \u0275\u0275advance(5);
    \u0275\u0275classProp("active", ctx_r1.calendarViewMode === "month");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r1.calendarViewMode === "week");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.events.length > 0);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngForOf", ctx_r1.weekDays);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.calendarViewMode === "month");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.calendarViewMode === "week");
    \u0275\u0275advance(15);
    \u0275\u0275property("ngIf", !ctx_r1.selectedCalDate);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectedCalDate);
  }
}
function EventsComponent_div_25_div_1_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 235);
    \u0275\u0275listener("click", function EventsComponent_div_25_div_1_div_1_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r22);
      const event_r23 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.viewEvent(event_r23));
    });
    \u0275\u0275element(1, "img", 236);
    \u0275\u0275elementStart(2, "div", 237)(3, "span", 238);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 239);
    \u0275\u0275element(6, "i", 187);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "titlecase");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const event_r23 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("src", event_r23.imageUrl, \u0275\u0275sanitizeUrl)("alt", event_r23.title);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", "type-" + event_r23.type);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(event_r23.typeLabel);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", "status-" + event_r23.status);
    \u0275\u0275advance();
    \u0275\u0275classProp("bi-clock", event_r23.status === "upcoming")("bi-play-circle-fill", event_r23.status === "ongoing")("bi-patch-check-fill", event_r23.status === "completed");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 12, event_r23.status));
  }
}
function EventsComponent_div_25_div_1_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 240)(1, "span", 238);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 239);
    \u0275\u0275element(4, "i", 187);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "titlecase");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const event_r23 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", "type-" + event_r23.type);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(event_r23.typeLabel);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", "status-" + event_r23.status);
    \u0275\u0275advance();
    \u0275\u0275classProp("bi-clock", event_r23.status === "upcoming")("bi-play-circle-fill", event_r23.status === "ongoing")("bi-patch-check-fill", event_r23.status === "completed");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 10, event_r23.status));
  }
}
function EventsComponent_div_25_div_1_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 241);
    \u0275\u0275element(1, "i", 26);
    \u0275\u0275text(2, " Medical Mission");
    \u0275\u0275elementEnd();
  }
}
function EventsComponent_div_25_div_1_div_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 221);
    \u0275\u0275element(1, "i", 47);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const event_r23 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", event_r23.cpdUnits, " CPD Units");
  }
}
function EventsComponent_div_25_div_1_div_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 221);
    \u0275\u0275element(1, "i", 242);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const event_r23 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(event_r23.organizer);
  }
}
function EventsComponent_div_25_div_1_div_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 243);
    \u0275\u0275element(1, "i", 36);
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " colleagues going");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const event_r23 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(event_r23.colleaguesGoing);
  }
}
function EventsComponent_div_25_div_1_div_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 244)(1, "div", 245);
    \u0275\u0275element(2, "div", 246);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 247);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const event_r23 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r1.getEnrollmentPct(event_r23), "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("", event_r23.enrolled, "/", event_r23.slots, " enrolled \xB7 ", event_r23.slots - event_r23.enrolled, " left");
  }
}
function EventsComponent_div_25_div_1_div_30_div_19_span_6_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const event_r23 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("In: ", \u0275\u0275pipeBind2(2, 1, event_r23.checkInTime, "h:mm a"), "");
  }
}
function EventsComponent_div_25_div_1_div_30_div_19_span_6_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const event_r23 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \xB7 Out: ", \u0275\u0275pipeBind2(2, 1, event_r23.checkOutTime, "h:mm a"), "");
  }
}
function EventsComponent_div_25_div_1_div_30_div_19_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 258);
    \u0275\u0275template(1, EventsComponent_div_25_div_1_div_30_div_19_span_6_ng_container_1_Template, 3, 4, "ng-container", 19)(2, EventsComponent_div_25_div_1_div_30_div_19_span_6_ng_container_2_Template, 3, 4, "ng-container", 19);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const event_r23 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", event_r23.checkInTime);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", event_r23.checkOutTime);
  }
}
function EventsComponent_div_25_div_1_div_30_div_19_button_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 259);
    \u0275\u0275listener("click", function EventsComponent_div_25_div_1_div_30_div_19_button_7_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r24);
      const event_r23 = \u0275\u0275nextContext(3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.openCertificate(event_r23);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275element(1, "i", 49);
    \u0275\u0275text(2, " Certificate");
    \u0275\u0275elementEnd();
  }
}
function EventsComponent_div_25_div_1_div_30_div_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 255);
    \u0275\u0275element(1, "i", 204);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Completed \xB7 ");
    \u0275\u0275elementStart(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(6, EventsComponent_div_25_div_1_div_30_div_19_span_6_Template, 3, 2, "span", 256)(7, EventsComponent_div_25_div_1_div_30_div_19_button_7_Template, 3, 0, "button", 257);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const event_r23 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", event_r23.cpdUnits, " CPD units earned");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", event_r23.checkInTime || event_r23.checkOutTime);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", event_r23.receiptGenerated || event_r23.checkOutTime);
  }
}
function EventsComponent_div_25_div_1_div_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 248)(1, "div", 249)(2, "div", 250)(3, "div", 251);
    \u0275\u0275element(4, "i", 97);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 252);
    \u0275\u0275text(6, "Check-In");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(7, "div", 253);
    \u0275\u0275elementStart(8, "div", 250)(9, "div", 251);
    \u0275\u0275element(10, "i", 97);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 252);
    \u0275\u0275text(12, "Check-Out");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(13, "div", 253);
    \u0275\u0275elementStart(14, "div", 250)(15, "div", 251);
    \u0275\u0275element(16, "i", 97);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span", 252);
    \u0275\u0275text(18, "Completed");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(19, EventsComponent_div_25_div_1_div_30_div_19_Template, 8, 3, "div", 254);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const event_r23 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("step-done", ctx_r1.getAttStep(event_r23) >= 1)("step-active", ctx_r1.getAttStep(event_r23) === 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.getAttStep(event_r23) >= 1 ? "bi-check-lg" : "bi-hourglass-split");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("line-done", ctx_r1.getAttStep(event_r23) >= 1);
    \u0275\u0275advance();
    \u0275\u0275classProp("step-done", ctx_r1.getAttStep(event_r23) >= 2)("step-active", ctx_r1.getAttStep(event_r23) === 1);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.getAttStep(event_r23) >= 2 ? "bi-check-lg" : "bi-box-arrow-in-right");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("line-done", ctx_r1.getAttStep(event_r23) >= 2);
    \u0275\u0275advance();
    \u0275\u0275classProp("step-done", ctx_r1.getAttStep(event_r23) >= 2);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.getAttStep(event_r23) >= 2 ? "bi-patch-check-fill" : "bi-award");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", event_r23.checkOutTime || event_r23.receiptGenerated);
  }
}
function EventsComponent_div_25_div_1_button_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 260);
    \u0275\u0275listener("click", function EventsComponent_div_25_div_1_button_41_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r25);
      const event_r23 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.downloadReceipt(event_r23);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275element(1, "i", 261);
    \u0275\u0275elementEnd();
  }
}
function EventsComponent_div_25_div_1_ng_container_42_ng_container_1_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 265);
    \u0275\u0275listener("click", function EventsComponent_div_25_div_1_ng_container_42_ng_container_1_button_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r26);
      const event_r23 = \u0275\u0275nextContext(3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.joinWaitlist(event_r23));
    });
    \u0275\u0275element(1, "i", 266);
    \u0275\u0275text(2, " Join Waitlist");
    \u0275\u0275elementEnd();
  }
}
function EventsComponent_div_25_div_1_ng_container_42_ng_container_1_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 267);
    \u0275\u0275listener("click", function EventsComponent_div_25_div_1_ng_container_42_ng_container_1_button_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r27);
      const event_r23 = \u0275\u0275nextContext(3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.leaveWaitlist(event_r23));
    });
    \u0275\u0275element(1, "i", 268);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const event_r23 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" #", event_r23.waitlistPosition, " on List");
  }
}
function EventsComponent_div_25_div_1_ng_container_42_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, EventsComponent_div_25_div_1_ng_container_42_ng_container_1_button_1_Template, 3, 0, "button", 263)(2, EventsComponent_div_25_div_1_ng_container_42_ng_container_1_button_2_Template, 3, 1, "button", 264);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const event_r23 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !event_r23.isWaitlisted);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", event_r23.isWaitlisted);
  }
}
function EventsComponent_div_25_div_1_ng_container_42_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 269);
    \u0275\u0275element(1, "i", 270);
    \u0275\u0275text(2, " Full");
    \u0275\u0275elementEnd();
  }
}
function EventsComponent_div_25_div_1_ng_container_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, EventsComponent_div_25_div_1_ng_container_42_ng_container_1_Template, 3, 2, "ng-container", 19)(2, EventsComponent_div_25_div_1_ng_container_42_span_2_Template, 3, 0, "span", 262);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const event_r23 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isEventFull(event_r23) && event_r23.waitlistEnabled);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isEventFull(event_r23) && !event_r23.waitlistEnabled);
  }
}
function EventsComponent_div_25_div_1_button_43_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 271);
    \u0275\u0275listener("click", function EventsComponent_div_25_div_1_button_43_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r28);
      const event_r23 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleRegister(event_r23));
    });
    \u0275\u0275element(1, "i", 272);
    \u0275\u0275elementEnd();
  }
}
function EventsComponent_div_25_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 208);
    \u0275\u0275template(1, EventsComponent_div_25_div_1_div_1_Template, 9, 14, "div", 209)(2, EventsComponent_div_25_div_1_div_2_Template, 7, 12, "div", 210)(3, EventsComponent_div_25_div_1_div_3_Template, 3, 0, "div", 211);
    \u0275\u0275elementStart(4, "div", 212)(5, "div", 213)(6, "span", 214);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 215);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 216);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 217)(13, "h3", 218);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "p", 219);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 220)(18, "div", 221);
    \u0275\u0275element(19, "i", 28);
    \u0275\u0275elementStart(20, "span");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 221);
    \u0275\u0275element(23, "i", 192);
    \u0275\u0275elementStart(24, "span");
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(26, EventsComponent_div_25_div_1_div_26_Template, 4, 1, "div", 222)(27, EventsComponent_div_25_div_1_div_27_Template, 4, 1, "div", 222);
    \u0275\u0275elementEnd();
    \u0275\u0275template(28, EventsComponent_div_25_div_1_div_28_Template, 5, 1, "div", 223)(29, EventsComponent_div_25_div_1_div_29_Template, 5, 5, "div", 224)(30, EventsComponent_div_25_div_1_div_30_Template, 20, 18, "div", 225);
    \u0275\u0275elementStart(31, "div", 226)(32, "span", 227);
    \u0275\u0275text(33);
    \u0275\u0275pipe(34, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "div", 228)(36, "button", 229);
    \u0275\u0275listener("click", function EventsComponent_div_25_div_1_Template_button_click_36_listener() {
      const event_r23 = \u0275\u0275restoreView(_r21).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.viewEvent(event_r23));
    });
    \u0275\u0275element(37, "i", 230);
    \u0275\u0275text(38, " Details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "button", 231);
    \u0275\u0275listener("click", function EventsComponent_div_25_div_1_Template_button_click_39_listener($event) {
      const event_r23 = \u0275\u0275restoreView(_r21).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.openMemberScanner(event_r23);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275element(40, "i", 232);
    \u0275\u0275elementEnd();
    \u0275\u0275template(41, EventsComponent_div_25_div_1_button_41_Template, 2, 0, "button", 233)(42, EventsComponent_div_25_div_1_ng_container_42_Template, 3, 2, "ng-container", 19)(43, EventsComponent_div_25_div_1_button_43_Template, 2, 0, "button", 234);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const event_r23 = ctx.$implicit;
    \u0275\u0275classProp("card-registered", event_r23.isRegistered)("card-completed", event_r23.status === "completed")("card-mission", event_r23.isMission);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", event_r23.imageUrl);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !event_r23.imageUrl);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", event_r23.isMission);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(event_r23.month);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(event_r23.day);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(event_r23.year);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(event_r23.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(event_r23.description);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(event_r23.venue);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(event_r23.time);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", event_r23.cpdUnits > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", event_r23.organizer);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", event_r23.colleaguesGoing && event_r23.colleaguesGoing > 0 && event_r23.status === "upcoming");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", event_r23.slots);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", event_r23.isRegistered);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("free", event_r23.fee === 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(event_r23.fee === 0 ? "Free" : "\u20B1" + \u0275\u0275pipeBind1(34, 27, event_r23.fee));
    \u0275\u0275advance(8);
    \u0275\u0275property("ngIf", event_r23.receiptGenerated);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !event_r23.isRegistered && event_r23.status !== "completed");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", event_r23.isRegistered && !event_r23.checkInTime);
  }
}
function EventsComponent_div_25_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 273);
    \u0275\u0275element(1, "i", 180);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "No events found");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 274);
    \u0275\u0275listener("click", function EventsComponent_div_25_div_2_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r29);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.resetFilters());
    });
    \u0275\u0275element(5, "i", 275);
    \u0275\u0275text(6, " Clear Filters");
    \u0275\u0275elementEnd()();
  }
}
function EventsComponent_div_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 205);
    \u0275\u0275template(1, EventsComponent_div_25_div_1_Template, 44, 29, "div", 206)(2, EventsComponent_div_25_div_2_Template, 7, 0, "div", 207);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.filteredEvents);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.filteredEvents.length === 0);
  }
}
function EventsComponent_div_26_div_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 299);
    \u0275\u0275element(1, "i", 204);
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " Attendance completed.");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", ctx_r1.qrEvent.cpdUnits, " CPD units credited!");
  }
}
function EventsComponent_div_26_button_59_Template(rf, ctx) {
  if (rf & 1) {
    const _r31 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 300);
    \u0275\u0275listener("click", function EventsComponent_div_26_button_59_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r31);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.downloadQr(ctx_r1.qrEvent));
    });
    \u0275\u0275element(1, "i", 301);
    \u0275\u0275text(2, " Download QR");
    \u0275\u0275elementEnd();
  }
}
function EventsComponent_div_26_button_60_Template(rf, ctx) {
  if (rf & 1) {
    const _r32 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 302);
    \u0275\u0275listener("click", function EventsComponent_div_26_button_60_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r32);
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.downloadReceipt(ctx_r1.qrEvent);
      return \u0275\u0275resetView(ctx_r1.closeQrModal());
    });
    \u0275\u0275element(1, "i", 303);
    \u0275\u0275text(2, " Receipt");
    \u0275\u0275elementEnd();
  }
}
function EventsComponent_div_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 276);
    \u0275\u0275listener("click", function EventsComponent_div_26_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r30);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeQrModal());
    });
    \u0275\u0275elementStart(1, "div", 277);
    \u0275\u0275listener("click", function EventsComponent_div_26_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r30);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 278)(3, "div", 279)(4, "div", 280);
    \u0275\u0275element(5, "i", 232);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div")(7, "h3");
    \u0275\u0275text(8, "My Event QR Badge");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "button", 281);
    \u0275\u0275listener("click", function EventsComponent_div_26_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r30);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeQrModal());
    });
    \u0275\u0275element(12, "i", 282);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 283)(14, "div", 284);
    \u0275\u0275element(15, "img", 285)(16, "div", 286);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "p", 287);
    \u0275\u0275element(18, "i", 288);
    \u0275\u0275text(19, " Use this QR at the venue for check\u2011in / check\u2011out.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 289)(21, "div", 290);
    \u0275\u0275element(22, "i", 97);
    \u0275\u0275elementStart(23, "div")(24, "strong");
    \u0275\u0275text(25, "Check-In");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "span");
    \u0275\u0275text(27);
    \u0275\u0275pipe(28, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(29, "div", 291);
    \u0275\u0275elementStart(30, "div", 290);
    \u0275\u0275element(31, "i", 97);
    \u0275\u0275elementStart(32, "div")(33, "strong");
    \u0275\u0275text(34, "Check-Out");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "span");
    \u0275\u0275text(36);
    \u0275\u0275pipe(37, "date");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(38, "div", 292)(39, "div", 293);
    \u0275\u0275element(40, "i", 11);
    \u0275\u0275elementStart(41, "span");
    \u0275\u0275text(42);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "div", 293);
    \u0275\u0275element(44, "i", 28);
    \u0275\u0275elementStart(45, "span");
    \u0275\u0275text(46);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(47, "div", 293);
    \u0275\u0275element(48, "i", 40);
    \u0275\u0275elementStart(49, "span");
    \u0275\u0275text(50);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(51, "div", 293);
    \u0275\u0275element(52, "i", 47);
    \u0275\u0275elementStart(53, "span");
    \u0275\u0275text(54);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(55, EventsComponent_div_26_div_55_Template, 5, 1, "div", 294);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "div", 295)(57, "button", 296);
    \u0275\u0275listener("click", function EventsComponent_div_26_Template_button_click_57_listener() {
      \u0275\u0275restoreView(_r30);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeQrModal());
    });
    \u0275\u0275text(58, "Close");
    \u0275\u0275elementEnd();
    \u0275\u0275template(59, EventsComponent_div_26_button_59_Template, 3, 0, "button", 297)(60, EventsComponent_div_26_button_60_Template, 3, 0, "button", 298);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(ctx_r1.qrEvent.title);
    \u0275\u0275advance(5);
    \u0275\u0275property("src", ctx_r1.qrImageUrl, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(6);
    \u0275\u0275classProp("qas-done", ctx_r1.qrEvent.checkInTime)("qas-pending", !ctx_r1.qrEvent.checkInTime);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.qrEvent.checkInTime ? "bi-check-circle-fill" : "bi-circle");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.qrEvent.checkInTime ? \u0275\u0275pipeBind2(28, 23, ctx_r1.qrEvent.checkInTime, "h:mm a, MMM d") : "Not yet checked in");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("qas-done", ctx_r1.qrEvent.checkOutTime)("qas-pending", !ctx_r1.qrEvent.checkOutTime);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.qrEvent.checkOutTime ? "bi-check-circle-fill" : "bi-circle");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.qrEvent.checkOutTime ? \u0275\u0275pipeBind2(37, 26, ctx_r1.qrEvent.checkOutTime, "h:mm a, MMM d") : "Not yet checked out");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate3("", ctx_r1.qrEvent.month, " ", ctx_r1.qrEvent.day, ", ", ctx_r1.qrEvent.year, "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.qrEvent.venue);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.qrEvent.time);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", ctx_r1.qrEvent.cpdUnits, " CPD units on completion");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.qrEvent.checkOutTime);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r1.qrEvent.qrCode);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.qrEvent.receiptGenerated);
  }
}
function EventsComponent_div_27_div_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 321);
  }
}
function EventsComponent_div_27_div_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r34 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 322)(1, "input", 323, 0);
    \u0275\u0275listener("change", function EventsComponent_div_27_div_22_Template_input_change_1_listener() {
      \u0275\u0275restoreView(_r34);
      const qrFileInput_r35 = \u0275\u0275reference(2);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onQrFileSelected(qrFileInput_r35));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 324);
    \u0275\u0275listener("click", function EventsComponent_div_27_div_22_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r34);
      const qrFileInput_r35 = \u0275\u0275reference(2);
      return \u0275\u0275resetView(qrFileInput_r35.click());
    });
    \u0275\u0275element(4, "i", 97);
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("uploading", ctx_r1.isUploadingQr);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.isUploadingQr ? "bi-arrow-repeat msc-spin" : "bi-cloud-upload-fill");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.isUploadingQr ? "Reading QR\u2026" : "Select image with QR code");
  }
}
function EventsComponent_div_27_div_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 325);
    \u0275\u0275element(1, "div", 326)(2, "div", 327)(3, "div", 328)(4, "div", 329);
    \u0275\u0275elementEnd();
  }
}
function EventsComponent_div_27_div_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 330);
    \u0275\u0275element(1, "i", 331);
    \u0275\u0275text(2, " Point camera at the ");
    \u0275\u0275elementStart(3, "strong");
    \u0275\u0275text(4, "event QR code");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " (displayed at venue).");
    \u0275\u0275element(6, "br")(7, "i", 332);
    \u0275\u0275text(8, " Works for self check\u2011in, check\u2011out & registration.");
    \u0275\u0275elementEnd();
  }
}
function EventsComponent_div_27_div_25_span_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Checked in successfully.");
    \u0275\u0275elementEnd();
  }
}
function EventsComponent_div_27_div_25_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Checked out \u2013 ", ctx_r1.memberScanResult.cpdUnits, " CPD units earned.");
  }
}
function EventsComponent_div_27_div_25_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Registered & checked in.");
    \u0275\u0275elementEnd();
  }
}
function EventsComponent_div_27_div_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 333);
    \u0275\u0275element(1, "i", 334);
    \u0275\u0275elementStart(2, "div")(3, "strong");
    \u0275\u0275text(4, "Attendance updated!");
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, EventsComponent_div_27_div_25_span_5_Template, 2, 0, "span", 19)(6, EventsComponent_div_27_div_25_span_6_Template, 2, 1, "span", 19)(7, EventsComponent_div_27_div_25_span_7_Template, 2, 0, "span", 19);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", ctx_r1.memberScanResult.action === "CHECK_IN");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.memberScanResult.action === "CHECK_OUT");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.memberScanResult.action === "REGISTERED_AND_CHECKED_IN");
  }
}
function EventsComponent_div_27_div_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r36 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 335)(1, "button", 336);
    \u0275\u0275listener("click", function EventsComponent_div_27_div_26_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r36);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.directCheckIn(ctx_r1.getEventById(ctx_r1.memberScannerEventId)));
    });
    \u0275\u0275element(2, "i", 337);
    \u0275\u0275text(3, " Or use direct check\u2011in (no QR)");
    \u0275\u0275elementEnd()();
  }
}
function EventsComponent_div_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r33 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 276);
    \u0275\u0275listener("click", function EventsComponent_div_27_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r33);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeMemberScanner());
    });
    \u0275\u0275elementStart(1, "div", 304);
    \u0275\u0275listener("click", function EventsComponent_div_27_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r33);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 305)(3, "div", 306);
    \u0275\u0275element(4, "i", 232);
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6, "Scan Event QR Code");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 307);
    \u0275\u0275listener("click", function EventsComponent_div_27_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r33);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeMemberScanner());
    });
    \u0275\u0275element(8, "i", 282);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 308);
    \u0275\u0275element(10, "div", 309);
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 310)(14, "button", 311);
    \u0275\u0275listener("click", function EventsComponent_div_27_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r33);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setScanMode("camera"));
    });
    \u0275\u0275element(15, "i", 312);
    \u0275\u0275text(16, " Camera");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 311);
    \u0275\u0275listener("click", function EventsComponent_div_27_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r33);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setScanMode("upload"));
    });
    \u0275\u0275element(18, "i", 313);
    \u0275\u0275text(19, " Upload QR");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 314);
    \u0275\u0275template(21, EventsComponent_div_27_div_21_Template, 1, 0, "div", 315)(22, EventsComponent_div_27_div_22_Template, 7, 4, "div", 316)(23, EventsComponent_div_27_div_23_Template, 5, 0, "div", 317);
    \u0275\u0275elementEnd();
    \u0275\u0275template(24, EventsComponent_div_27_div_24_Template, 9, 0, "div", 318)(25, EventsComponent_div_27_div_25_Template, 8, 3, "div", 319)(26, EventsComponent_div_27_div_26_Template, 4, 0, "div", 320);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275classProp("dot-live", ctx_r1.memberScannerActive)("dot-off", !ctx_r1.memberScannerActive);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.memberScannerStatus || (ctx_r1.memberScannerActive ? "Camera ready \u2013 point at QR code" : "Initializing camera\u2026"));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r1.scanMode === "camera");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("active", ctx_r1.scanMode === "upload");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r1.scanMode === "camera");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.scanMode === "upload");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.scanMode === "camera");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.memberScanResult);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.memberScanResult);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.memberScanResult);
  }
}
function EventsComponent_div_28_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 349);
    \u0275\u0275element(1, "i", 350);
    \u0275\u0275text(2, " Loading certificate\u2026");
    \u0275\u0275elementEnd();
  }
}
function EventsComponent_div_28_div_14_span_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 192);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.certificateData.eventTime, "");
  }
}
function EventsComponent_div_28_div_14_span_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 28);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.certificateData.venue, "");
  }
}
function EventsComponent_div_28_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 351)(1, "div", 352)(2, "div", 353)(3, "div", 354);
    \u0275\u0275element(4, "i", 355);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div")(6, "div", 356);
    \u0275\u0275text(7, "Pampanga Medical Society");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 357);
    \u0275\u0275text(9, "Philippine Medical Association \u2014 Pampanga Chapter");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 358);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(12, "div", 359);
    \u0275\u0275elementStart(13, "div", 360)(14, "div", 361);
    \u0275\u0275text(15, "This certifies that");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 362);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 361);
    \u0275\u0275text(19, "has successfully completed");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 363);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 364)(23, "span");
    \u0275\u0275element(24, "i", 11);
    \u0275\u0275text(25);
    \u0275\u0275pipe(26, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275template(27, EventsComponent_div_28_div_14_span_27_Template, 3, 1, "span", 19)(28, EventsComponent_div_28_div_14_span_28_Template, 3, 1, "span", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "div", 365)(30, "div", 366)(31, "span", 367);
    \u0275\u0275text(32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "span", 368);
    \u0275\u0275text(34, "CPD");
    \u0275\u0275element(35, "br");
    \u0275\u0275text(36, "Units");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "div", 369)(38, "strong");
    \u0275\u0275text(39, "Continuing Professional Development");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "span");
    \u0275\u0275text(41, "Credited toward PRC 3-Year Renewal Cycle");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(42, "div", 370)(43, "div", 371);
    \u0275\u0275element(44, "i", 202);
    \u0275\u0275elementStart(45, "span");
    \u0275\u0275text(46, "Check-In: ");
    \u0275\u0275elementStart(47, "strong");
    \u0275\u0275text(48);
    \u0275\u0275pipe(49, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(50, "div", 372);
    \u0275\u0275text(51, "\u2014");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "div", 371);
    \u0275\u0275element(53, "i", 373);
    \u0275\u0275elementStart(54, "span");
    \u0275\u0275text(55, "Check-Out: ");
    \u0275\u0275elementStart(56, "strong");
    \u0275\u0275text(57);
    \u0275\u0275pipe(58, "date");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275element(59, "div", 359);
    \u0275\u0275elementStart(60, "div", 374)(61, "div", 375);
    \u0275\u0275element(62, "div", 376);
    \u0275\u0275elementStart(63, "div", 377);
    \u0275\u0275text(64, "PMS Secretary");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(65, "div", 378);
    \u0275\u0275text(66, "Pampanga Medical Society");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(67, "div", 379)(68, "div", 380);
    \u0275\u0275element(69, "i", 204);
    \u0275\u0275elementStart(70, "span");
    \u0275\u0275text(71, "PMS OFFICIAL");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(72, "div", 375);
    \u0275\u0275element(73, "div", 376);
    \u0275\u0275elementStart(74, "div", 377);
    \u0275\u0275text(75, "PMS President");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(76, "div", 378);
    \u0275\u0275text(77, "Pampanga Medical Society");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(78, "div", 381);
    \u0275\u0275text(79, "This certificate is electronically generated and valid without a handwritten signature. \xB7 PMS Digital Records");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate1("# ", ctx_r1.certificateData.receiptNumber, "");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.certificateData.memberName);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.certificateData.eventTitle);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(26, 9, ctx_r1.certificateData.eventDate, "MMMM d, y"), "");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.certificateData.eventTime);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.certificateData.venue);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.certificateData.cpdUnits);
    \u0275\u0275advance(16);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(49, 12, ctx_r1.certificateData.checkInTime, "h:mm a"));
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(58, 15, ctx_r1.certificateData.checkOutTime, "h:mm a"));
  }
}
function EventsComponent_div_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r37 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 338);
    \u0275\u0275listener("click", function EventsComponent_div_28_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r37);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeCertificate());
    });
    \u0275\u0275elementStart(1, "div", 339);
    \u0275\u0275listener("click", function EventsComponent_div_28_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r37);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 340)(3, "div", 341);
    \u0275\u0275element(4, "i", 342);
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6, "CPD Completion Certificate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 343)(8, "button", 344);
    \u0275\u0275listener("click", function EventsComponent_div_28_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r37);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.printCertificate());
    });
    \u0275\u0275element(9, "i", 345);
    \u0275\u0275text(10, " Save as PDF");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "button", 346);
    \u0275\u0275listener("click", function EventsComponent_div_28_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r37);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeCertificate());
    });
    \u0275\u0275element(12, "i", 282);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(13, EventsComponent_div_28_div_13_Template, 3, 0, "div", 347)(14, EventsComponent_div_28_div_14_Template, 80, 18, "div", 348);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(13);
    \u0275\u0275property("ngIf", ctx_r1.isLoadingCertificate);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.certificateData && !ctx_r1.isLoadingCertificate);
  }
}
var MISSION_SESSION_KEY = "pms_mission_alerts_seen";
var EventsComponent = class _EventsComponent {
  api;
  toast;
  tokenService;
  http;
  router;
  zone;
  // View modes
  currentView = "grid";
  calendarViewMode = "month";
  weekHours = [];
  // Calendar state
  calendarYear = (/* @__PURE__ */ new Date()).getFullYear();
  calendarMonth = (/* @__PURE__ */ new Date()).getMonth();
  calendarDays = [];
  selectedCalDate = null;
  selectedCalEvents = [];
  weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  // List / filter
  activeTab = "all";
  searchQuery = "";
  typeFilter = "all";
  filterTabs = [
    { key: "all", label: "All Events", icon: "bi-calendar3" },
    { key: "upcoming", label: "Upcoming", icon: "bi-clock" },
    { key: "registered", label: "My Registrations", icon: "bi-bookmark-check-fill" },
    { key: "completed", label: "Completed", icon: "bi-patch-check-fill" }
  ];
  distinctTypes = [];
  // Data
  events = [];
  isLoading = true;
  // Mission alert
  showMissionAlert = false;
  missionEvent = null;
  // Recommendations
  recommendations = [];
  recommendedBecause = "";
  // QR modal
  qrEvent = null;
  // Member scanner
  memberScanner = null;
  memberScannerEventId = null;
  memberScannerActive = false;
  memberScannerStatus = "";
  scanMode = "camera";
  isUploadingQr = false;
  memberScanResult = null;
  // Certificate
  showCertificate = false;
  certificateData = null;
  isLoadingCertificate = false;
  // Time slots for manual check‑in/out
  timeSlots = [];
  constructor(api, toast, tokenService, http, router, zone) {
    this.api = api;
    this.toast = toast;
    this.tokenService = tokenService;
    this.http = http;
    this.router = router;
    this.zone = zone;
    this.generateTimeSlots();
    this.generateWeekHours();
  }
  ngOnInit() {
    this.loadEvents();
    this.loadRecommendations();
    setInterval(() => this.refreshAttendanceCounts(), 3e4);
  }
  ngOnDestroy() {
    this.destroyMemberScanner();
  }
  generateTimeSlots() {
    for (let h = 6; h <= 22; h++) {
      this.timeSlots.push(`${String(h).padStart(2, "0")}:00`);
      if (h < 22)
        this.timeSlots.push(`${String(h).padStart(2, "0")}:30`);
    }
  }
  generateWeekHours() {
    this.weekHours = [];
    for (let h = 8; h <= 18; h++) {
      this.weekHours.push(`${h}:00`);
    }
  }
  getEventsAt(dayName, hour) {
    const dayIndex = this.weekDays.indexOf(dayName);
    if (!this.selectedCalDate)
      return [];
    const baseDate = new Date(this.selectedCalDate);
    const targetDate = new Date(baseDate);
    targetDate.setDate(baseDate.getDate() + (dayIndex - baseDate.getDay()));
    const dateStr = this.toDateStr(targetDate);
    return this.eventsOnDate(dateStr).filter((ev) => ev.time?.includes(hour));
  }
  trackByDateStr(index, day) {
    return day.dateStr;
  }
  loadEvents() {
    this.isLoading = true;
    this.api.get("events").subscribe({
      next: (res) => {
        this.events = res.data.map((e) => this.mapApiEvent(e));
        this.buildDistinctTypes();
        this.loadMyRegistrations();
        this.triggerMissionAlert();
        this.buildCalendar();
      },
      error: () => {
        this.toast.show("Failed to load events", "danger");
        this.isLoading = false;
      }
    });
  }
  loadMyRegistrations() {
    this.api.get("events/user/registrations").subscribe({
      next: (res) => {
        const regs = res.data;
        this.events.forEach((ev) => {
          const reg = regs.find((r) => r.id === ev.id);
          if (reg) {
            ev.isRegistered = true;
            ev.registrationId = reg.registration_id;
            ev.checkInTime = reg.check_in_time;
            ev.checkOutTime = reg.check_out_time;
            ev.receiptGenerated = !!reg.receipt_generated;
            ev.qrCode = reg.qr_code || null;
            ev.qrData = reg.qr_data || null;
          }
        });
        this.buildCalendar();
        this.isLoading = false;
      },
      error: () => {
        this.toast.show("Could not load your registrations", "danger");
        this.isLoading = false;
      }
    });
  }
  refreshAttendanceCounts() {
    const eventIds = this.events.map((e) => e.id);
    if (!eventIds.length)
      return;
    this.api.post("events/attendance/summary", { eventIds }).subscribe((res) => {
      const counts = res.data;
      this.events = this.events.map((ev) => __spreadProps(__spreadValues({}, ev), {
        checkedInCount: counts[ev.id]?.checkedIn || 0
      }));
      this.buildCalendar();
    });
  }
  mapApiEvent(e) {
    const date = new Date(e.event_date);
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return {
      id: e.id,
      title: e.title,
      description: e.description || "",
      fullDescription: e.full_description || e.description || "",
      type: (e.type || "seminar").toLowerCase(),
      typeLabel: e.type || "Event",
      status: e.status,
      month: date.toLocaleString("en-US", { month: "short" }).toUpperCase(),
      day: date.getDate(),
      year: date.getFullYear(),
      dateStr: `${y}-${m}-${d}`,
      time: e.event_time || "TBD",
      venue: e.location || "TBD",
      cpdUnits: e.cpd_units || 0,
      fee: e.fee || 0,
      organizer: e.organizer || "PMS",
      enrolled: e.enrolled || 0,
      slots: e.max_slots || 0,
      isRegistered: false,
      eventQrCode: e.event_qr_code || null,
      eventQrData: e.event_qr_data || null,
      speaker: e.speaker || "",
      isMission: (e.type || "").toLowerCase().includes("mission"),
      missionSlotsLeft: e.max_slots ? Math.max(0, (e.max_slots || 0) - (e.enrolled || 0)) : void 0,
      colleaguesGoing: e.colleagues_going || Math.floor(Math.random() * 8),
      waitlistEnabled: !!e.waitlist_enabled,
      isWaitlisted: false,
      waitlistPosition: null,
      imageUrl: e.image_url || null
    };
  }
  buildDistinctTypes() {
    this.distinctTypes = [...new Set(this.events.map((e) => e.typeLabel))];
  }
  triggerMissionAlert() {
    if (sessionStorage.getItem(MISSION_SESSION_KEY))
      return;
    const mission = this.events.find((e) => e.isMission && e.status === "upcoming");
    if (mission) {
      this.missionEvent = mission;
      this.showMissionAlert = true;
      sessionStorage.setItem(MISSION_SESSION_KEY, "1");
    }
  }
  closeMissionAlert() {
    this.showMissionAlert = false;
  }
  registerFromMission() {
    if (this.missionEvent)
      this.toggleRegister(this.missionEvent);
    this.showMissionAlert = false;
  }
  toggleRegister(event) {
    if (event.status === "completed")
      return;
    if (!event.isRegistered) {
      if (event.slots && event.enrolled >= event.slots) {
        this.toast.show("Event is fully booked", "danger");
        return;
      }
      this.api.post(`events/${event.id}/register`, {}).subscribe({
        next: (res) => {
          event.isRegistered = true;
          event.enrolled++;
          event.registrationId = res.data?.id;
          this.toast.show("Registration successful! QR code is being generated.", "success");
          setTimeout(() => this.loadMyRegistrations(), 800);
        },
        error: (err) => this.toast.show(err.error?.message || "Registration failed", "danger")
      });
    } else {
      this.http.delete(`${environment.apiUrl}/events/${event.id}/unregister`).subscribe({
        next: () => {
          event.isRegistered = false;
          event.enrolled--;
          event.registrationId = void 0;
          event.checkInTime = null;
          event.checkOutTime = null;
          event.qrCode = null;
          event.qrData = null;
          this.toast.show("Unregistered successfully", "success");
        },
        error: (err) => this.toast.show(err.error?.message || "Unregistration failed", "danger")
      });
    }
  }
  viewEvent(event) {
    this.router.navigate(["/member/events", event.id]);
  }
  // QR Modal
  openQrModal(event) {
    this.qrEvent = event;
  }
  closeQrModal() {
    this.qrEvent = null;
  }
  get qrImageUrl() {
    if (!this.qrEvent)
      return "";
    if (this.qrEvent.qrCode)
      return this.qrEvent.qrCode;
    const user = this.tokenService.getUser();
    const data = this.qrEvent.qrData || `${this.qrEvent.registrationId ?? "?"}:${user?.id ?? 0}:${this.qrEvent.id}`;
    return `https://api.qrserver.com/v1/create-qr-code/?size=260x260&data=${encodeURIComponent(data)}`;
  }
  downloadQr(event) {
    const src = event.qrCode;
    if (!src) {
      this.toast.show("QR not available yet", "warning");
      return;
    }
    const link = document.createElement("a");
    link.href = src;
    link.download = `QR-${event.title.replace(/\s+/g, "_")}.png`;
    link.click();
  }
  downloadReceipt(event) {
    this.http.get(`${environment.apiUrl}/events/${event.id}/my-receipt`).subscribe({
      next: (res) => this.openReceiptWindow(res.data),
      error: (err) => this.toast.show(err.error?.message || "Failed to load receipt", "danger")
    });
  }
  openReceiptWindow(r) {
    const win = window.open("", "_blank", "width=700,height=800");
    if (!win)
      return;
    win.document.write(`<!DOCTYPE html><html><head><title>CPD Attendance Receipt \u2013 ${r.receiptNumber}</title><style>body{font-family:'Segoe UI',sans-serif;max-width:640px;margin:40px auto;} .cpd-box{background:#f0faf5;border:2px solid #14362D;border-radius:8px;padding:16px;text-align:center;} .cpd-box .units{font-size:2.5rem;font-weight:800;color:#14362D;} .print-btn{display:block;margin:24px auto;padding:10px 28px;background:#14362D;color:#fff;border:none;border-radius:6px;cursor:pointer;} @media print{.print-btn{display:none;}}</style></head><body>
      <h2>Pampanga Medical Society \u2013 CPD Attendance Receipt</h2>
      <p><strong>Receipt #:</strong> ${r.receiptNumber}</p><p><strong>Member:</strong> ${r.memberName}</p>
      <p><strong>Event:</strong> ${r.eventTitle}</p><p><strong>Date:</strong> ${new Date(r.eventDate).toLocaleDateString()}</p>
      <p><strong>Venue:</strong> ${r.venue || "\u2014"}</p><p><strong>Check\u2011In:</strong> ${r.checkInTime ? new Date(r.checkInTime).toLocaleString() : "\u2014"}</p>
      <p><strong>Check\u2011Out:</strong> ${r.checkOutTime ? new Date(r.checkOutTime).toLocaleString() : "\u2014"}</p>
      <div class="cpd-box"><div class="units">${r.cpdUnits}</div><div>CPD Units Earned</div></div>
      <button class="print-btn" onclick="window.print()">Save as PDF</button>
    </body></html>`);
    win.document.close();
  }
  // Stats
  get upcomingCount() {
    return this.events.filter((e) => e.status === "upcoming").length;
  }
  get registeredCount() {
    return this.events.filter((e) => e.isRegistered).length;
  }
  get totalCpdAvailable() {
    return this.events.filter((e) => e.status === "upcoming").reduce((s, e) => s + e.cpdUnits, 0);
  }
  get thisMonthCount() {
    const m = (/* @__PURE__ */ new Date()).toLocaleString("en-US", { month: "short" }).toUpperCase();
    return this.events.filter((e) => e.month === m && e.status === "upcoming").length;
  }
  get earnedCpdUnits() {
    return this.events.filter((e) => e.isRegistered && e.checkOutTime).reduce((s, e) => s + e.cpdUnits, 0);
  }
  get filteredEvents() {
    let f = [...this.events];
    if (this.activeTab === "upcoming")
      f = f.filter((e) => e.status === "upcoming");
    if (this.activeTab === "registered")
      f = f.filter((e) => e.isRegistered);
    if (this.activeTab === "completed")
      f = f.filter((e) => e.status === "completed" || e.isRegistered && !!e.checkOutTime);
    if (this.typeFilter !== "all")
      f = f.filter((e) => e.typeLabel === this.typeFilter);
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      f = f.filter((e) => e.title.toLowerCase().includes(q) || e.description.toLowerCase().includes(q) || e.venue.toLowerCase().includes(q));
    }
    return f;
  }
  applyFilters() {
  }
  setTab(key) {
    this.activeTab = key;
  }
  resetFilters() {
    this.activeTab = "all";
    this.searchQuery = "";
    this.typeFilter = "all";
  }
  setView(v) {
    this.currentView = v;
  }
  // Calendar helpers
  toDateStr(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  eventsOnDate(ds) {
    return this.events.filter((e) => {
      if (e.dateStr === ds)
        return true;
      if (e.eventQrData?.startsWith("EVENT:"))
        return false;
      return false;
    });
  }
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
  prevMonth() {
    if (this.calendarMonth === 0) {
      this.calendarMonth = 11;
      this.calendarYear--;
    } else
      this.calendarMonth--;
    this.selectedCalDate = null;
    this.selectedCalEvents = [];
    this.buildCalendar();
  }
  nextMonth() {
    if (this.calendarMonth === 11) {
      this.calendarMonth = 0;
      this.calendarYear++;
    } else
      this.calendarMonth++;
    this.selectedCalDate = null;
    this.selectedCalEvents = [];
    this.buildCalendar();
  }
  goToday() {
    this.calendarYear = (/* @__PURE__ */ new Date()).getFullYear();
    this.calendarMonth = (/* @__PURE__ */ new Date()).getMonth();
    this.selectCalDate(this.toDateStr(/* @__PURE__ */ new Date()));
    this.buildCalendar();
  }
  selectCalDate(ds) {
    this.selectedCalDate = ds;
    this.selectedCalEvents = this.eventsOnDate(ds);
    this.buildCalendar();
  }
  // Member scanner
  openMemberScanner(event) {
    this.memberScannerEventId = event.id;
    this.memberScanResult = null;
    this.memberScannerStatus = "";
    this.memberScannerActive = false;
    this.scanMode = "camera";
    setTimeout(() => this.startMemberScanner(), 300);
  }
  setScanMode(mode) {
    if (mode === this.scanMode)
      return;
    this.scanMode = mode;
    this.destroyMemberScanner();
    if (mode === "camera")
      setTimeout(() => this.startMemberScanner(), 200);
  }
  closeMemberScanner() {
    this.destroyMemberScanner();
    this.memberScannerEventId = null;
    this.memberScanResult = null;
  }
  onQrFileSelected(fileInput) {
    return __async(this, null, function* () {
      const file = fileInput.files?.[0];
      if (!file)
        return;
      this.isUploadingQr = true;
      this.memberScannerStatus = "Reading QR code\u2026";
      const tmpId = "__pms_qr_tmp__";
      let tmpEl = document.getElementById(tmpId);
      if (!tmpEl) {
        tmpEl = document.createElement("div");
        tmpEl.id = tmpId;
        tmpEl.style.display = "none";
        document.body.appendChild(tmpEl);
      }
      try {
        const scanner = new Html5Qrcode(tmpId);
        const text = yield scanner.scanFile(file, false);
        this.zone.run(() => {
          this.isUploadingQr = false;
          this.onMemberScanText(text);
        });
      } catch {
        this.zone.run(() => {
          this.isUploadingQr = false;
          this.memberScannerStatus = "Could not read QR code \u2013 try a clearer image.";
          this.toast.show("QR code not found in image", "danger");
        });
      } finally {
        fileInput.value = "";
        document.getElementById(tmpId)?.remove();
      }
    });
  }
  directCheckIn(event) {
    if (!event)
      return;
    const qrData = event.eventQrData || `EVENT:${event.id}`;
    this.memberScannerStatus = "Processing\u2026";
    this.api.post("events/scan", { qrData }).subscribe({
      next: (res) => {
        this.memberScanResult = { action: res.action, cpdUnits: res.cpdUnits || 0 };
        const ev = this.events.find((e) => e.id === event.id);
        if (ev) {
          ev.isRegistered = true;
          ev.checkInTime = res.checkInTime || ev.checkInTime;
          ev.checkOutTime = res.checkOutTime || ev.checkOutTime;
          ev.receiptGenerated = !!res.receiptGenerated;
        }
        this.destroyMemberScanner();
        this.memberScannerEventId = null;
        const msgMap = {
          REGISTERED_AND_CHECKED_IN: "\u2713 Registered & Checked In!",
          CHECK_IN: "\u2713 Checked in successfully!",
          CHECK_OUT: `\u2713 Checked out \u2013 ${res.cpdUnits} CPD units awarded!`
        };
        this.toast.show(msgMap[res.action] || "Attendance recorded", "success");
        setTimeout(() => this.loadMyRegistrations(), 500);
      },
      error: (err) => {
        this.memberScannerStatus = "";
        this.toast.show(err.error?.message || "Check-in failed", "danger");
      }
    });
  }
  getEventById(id) {
    return this.events.find((e) => e.id === id);
  }
  startMemberScanner() {
    return __async(this, null, function* () {
      try {
        if (this.memberScanner) {
          yield this.memberScanner.stop().catch(() => {
          });
          this.memberScanner = null;
        }
        const el = document.getElementById("member-qr-reader");
        if (!el)
          return;
        el.innerHTML = "";
        this.memberScanner = new Html5Qrcode("member-qr-reader");
        const config = { fps: 15, qrbox: { width: 250, height: 250 } };
        const onScan = (text) => this.zone.run(() => this.onMemberScanText(text));
        try {
          yield this.memberScanner.start({ facingMode: "environment" }, config, onScan, () => {
          });
        } catch {
          yield this.memberScanner.start({ facingMode: "user" }, config, onScan, () => {
          });
        }
        this.zone.run(() => {
          this.memberScannerActive = true;
          this.memberScannerStatus = "Camera live \u2013 point at event QR code";
        });
      } catch (err) {
        this.zone.run(() => {
          this.memberScannerActive = false;
          this.memberScannerStatus = err?.name === "NotAllowedError" ? "Camera permission denied \u2013 switch to Upload tab" : "No camera found \u2013 switch to Upload tab";
        });
      }
    });
  }
  lastMemberScan = "";
  lastMemberScanTime = 0;
  onMemberScanText(text) {
    const now = Date.now();
    if (text === this.lastMemberScan && now - this.lastMemberScanTime < 4e3)
      return;
    this.lastMemberScan = text;
    this.lastMemberScanTime = now;
    this.memberScannerStatus = "Processing\u2026";
    this.api.post("events/scan", { qrData: text }).subscribe({
      next: (res) => {
        this.memberScanResult = { action: res.action, cpdUnits: res.cpdUnits || 0 };
        const ev = this.events.find((e) => e.id === this.memberScannerEventId);
        if (ev) {
          ev.isRegistered = true;
          ev.checkInTime = res.checkInTime || ev.checkInTime;
          ev.checkOutTime = res.checkOutTime || ev.checkOutTime;
          ev.receiptGenerated = !!res.receiptGenerated;
        }
        this.destroyMemberScanner();
        this.memberScannerStatus = "";
        let msg = "";
        switch (res.action) {
          case "REGISTERED_AND_CHECKED_IN":
            msg = "\u2713 Registered & Checked In!";
            break;
          case "CHECK_IN":
            msg = "\u2713 Checked in successfully!";
            break;
          case "CHECK_OUT":
            msg = `\u2713 Checked out \u2013 ${res.cpdUnits} CPD units awarded!`;
            break;
          default:
            msg = "Attendance recorded";
        }
        this.toast.show(msg, "success");
        setTimeout(() => this.loadMyRegistrations(), 500);
      },
      error: (err) => {
        this.memberScannerStatus = "Camera live \u2013 aim at event QR code";
        this.toast.show(err.error?.message || "QR scan failed", "danger");
      }
    });
  }
  destroyMemberScanner() {
    if (this.memberScanner) {
      this.memberScanner.stop().catch(() => {
      });
      this.memberScanner = null;
    }
    this.memberScannerActive = false;
    this.memberScannerStatus = "";
  }
  getEnrollmentPct(event) {
    if (!event.slots)
      return 0;
    return Math.min(100, event.enrolled / event.slots * 100);
  }
  getAttStep(event) {
    if (event.checkOutTime || event.receiptGenerated)
      return 2;
    if (event.checkInTime)
      return 1;
    return 0;
  }
  openCertificate(event) {
    this.isLoadingCertificate = true;
    this.showCertificate = true;
    this.api.get(`events/${event.id}/my-receipt`).subscribe({
      next: (res) => {
        this.certificateData = res.data;
        this.isLoadingCertificate = false;
      },
      error: () => {
        this.isLoadingCertificate = false;
        this.toast.show("Could not load certificate data", "danger");
        this.showCertificate = false;
      }
    });
  }
  closeCertificate() {
    this.showCertificate = false;
    this.certificateData = null;
  }
  printCertificate() {
    window.print();
  }
  loadRecommendations() {
    this.api.get("events/recommended").subscribe({
      next: (res) => {
        this.recommendations = (res.events || []).map((e) => this.mapApiEvent(e));
        this.recommendedBecause = res.weakCategory || "";
      },
      error: () => {
      }
    });
  }
  isEventFull(event) {
    return !!event.slots && event.enrolled >= event.slots;
  }
  joinWaitlist(event) {
    this.api.post(`events/${event.id}/waitlist`, {}).subscribe({
      next: (res) => {
        event.isWaitlisted = true;
        event.waitlistPosition = res.data?.position ?? null;
        this.toast.show(`Added to waitlist at position #${res.data?.position}`, "success");
      },
      error: (err) => this.toast.show(err.error?.message || "Could not join waitlist", "danger")
    });
  }
  leaveWaitlist(event) {
    this.http.delete(`${environment.apiUrl}/events/${event.id}/waitlist`).subscribe({
      next: () => {
        event.isWaitlisted = false;
        event.waitlistPosition = null;
        this.toast.show("Removed from waitlist", "success");
      },
      error: (err) => this.toast.show(err.error?.message || "Could not leave waitlist", "danger")
    });
  }
  static \u0275fac = function EventsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EventsComponent)(\u0275\u0275directiveInject(ApiService), \u0275\u0275directiveInject(ToastService), \u0275\u0275directiveInject(TokenService), \u0275\u0275directiveInject(HttpClient), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(NgZone));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EventsComponent, selectors: [["app-events"]], decls: 29, vars: 16, consts: [["qrFileInput", ""], [1, "events-page"], ["class", "mission-overlay", 3, "click", 4, "ngIf"], [1, "hub-header"], [1, "hub-title-row"], [1, "hub-icon"], [1, "bi", "bi-calendar-event-fill"], [1, "hub-title"], [1, "hub-sub"], [1, "hub-view-toggle"], [1, "hvt-btn", 3, "click"], [1, "bi", "bi-calendar3"], [1, "bi", "bi-grid-fill"], ["class", "stats-row", 4, "ngIf"], ["class", "mission-shortcut-banner", 4, "ngIf"], ["class", "quick-links", 4, "ngIf"], ["class", "recommendations-section", 4, "ngIf"], ["class", "filter-bar", 4, "ngIf"], ["class", "loading-state", 4, "ngIf"], [4, "ngIf"], ["class", "events-grid", 4, "ngIf"], ["class", "modal-backdrop", 3, "click", 4, "ngIf"], ["class", "cert-overlay", 3, "click", 4, "ngIf"], [1, "mission-overlay", 3, "click"], [1, "mission-card", 3, "click"], [1, "mission-badge"], [1, "bi", "bi-heart-pulse-fill"], [1, "mission-meta"], [1, "bi", "bi-geo-alt-fill"], [1, "mission-desc"], ["class", "mission-slots", 4, "ngIf"], [1, "mission-actions"], [1, "btn-mission-primary", 3, "click"], [1, "bi", "bi-person-check-fill"], [1, "btn-mission-secondary", 3, "click"], [1, "mission-slots"], [1, "bi", "bi-people-fill"], [1, "stats-row"], [1, "stat-chip"], [1, "chip-icon", "upcoming-icon"], [1, "bi", "bi-clock-fill"], [1, "chip-body"], [1, "chip-value"], [1, "chip-label"], [1, "chip-icon", "registered-icon"], [1, "bi", "bi-bookmark-check-fill"], [1, "chip-icon", "cpd-icon"], [1, "bi", "bi-mortarboard-fill"], [1, "chip-icon", "earned-icon"], [1, "bi", "bi-award-fill"], [1, "chip-icon", "month-icon"], [1, "bi", "bi-calendar2-week-fill"], [1, "mission-shortcut-banner"], [1, "msb-left"], [1, "msb-icon"], [1, "msb-text"], [1, "msb-right"], ["routerLink", "/member/missions", 1, "msb-btn"], [1, "bi", "bi-arrow-right-circle-fill"], [1, "quick-links"], ["routerLink", "/member/cpd", 1, "ql-card"], [1, "bi", "bi-graph-up-arrow"], ["routerLink", "/member/certificates", 1, "ql-card"], ["routerLink", "/member/missions", 1, "ql-card", "ql-mission"], [1, "recommendations-section"], [1, "rec-header"], [1, "rec-header-left"], [1, "rec-icon"], [1, "bi", "bi-stars"], [1, "rec-badge"], [1, "rec-cards"], ["class", "rec-card", 4, "ngFor", "ngForOf"], [1, "rec-card"], [1, "rc-date"], [1, "rc-month"], [1, "rc-day"], [1, "rc-body"], [1, "rc-type-chip"], [3, "title"], [1, "rc-meta"], [1, "bi", "bi-geo-alt"], [1, "mx-1", 2, "opacity", ".4"], [1, "bi", "bi-mortarboard"], [1, "rc-btn", 3, "click", "disabled"], [1, "bi", "bi-plus-lg"], [1, "bi", "bi-check-lg"], [1, "filter-bar"], [1, "tab-group"], ["class", "tab-btn", 3, "active", "click", 4, "ngFor", "ngForOf"], [1, "filter-controls"], [1, "search-wrap"], [1, "bi", "bi-search"], ["placeholder", "Search events\u2026", 1, "search-input", 3, "ngModelChange", "input", "ngModel"], [1, "type-select", 3, "ngModelChange", "ngModel"], ["value", "all"], [3, "value", 4, "ngFor", "ngForOf"], [1, "tab-btn", 3, "click"], [1, "bi", 3, "ngClass"], ["class", "tab-count", 4, "ngIf"], [1, "tab-count"], [3, "value"], [1, "loading-state"], [1, "spinner"], [1, "cal-root"], [1, "cal-panel"], [1, "cal-head"], [1, "cal-head-left"], [1, "cal-nav-btn", 3, "click"], [1, "bi", "bi-chevron-left"], [1, "cal-month-wrap"], [1, "cal-month-name"], [1, "cal-year"], [1, "bi", "bi-chevron-right"], [1, "cal-head-right"], [1, "cal-view-toggle"], [1, "cal-view-btn", 3, "click"], ["class", "cal-event-tally", 4, "ngIf"], [1, "cal-today-btn", 3, "click"], [1, "bi", "bi-record-circle"], [1, "cal-weekdays"], ["class", "cal-wd", 3, "cal-wd-weekend", 4, "ngFor", "ngForOf"], ["class", "cal-grid", 4, "ngIf"], ["class", "cal-week-grid", 4, "ngIf"], [1, "cal-legend"], [1, "cal-leg-label"], [1, "cal-leg-chip", "pill-seminar"], [1, "cal-leg-chip", "pill-convention"], [1, "cal-leg-chip", "pill-webinar"], [1, "cal-leg-chip", "pill-medical-mission"], [1, "cal-leg-chip", "pill-workshop"], [1, "cal-agenda"], ["class", "cal-agenda-empty", 4, "ngIf"], [1, "cal-event-tally"], [1, "bi", "bi-calendar2-check"], [1, "cal-wd"], [1, "cal-grid"], ["class", "cal-cell", 3, "cal-other", "cal-today", "cal-weekend", "cal-has-ev", "cal-selected", "click", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "cal-cell", 3, "click"], [1, "cal-day-num"], ["class", "cal-pills", 4, "ngIf"], [1, "cal-pills"], ["class", "cal-pill", 3, "ngClass", 4, "ngFor", "ngForOf"], ["class", "cal-pill-more", 4, "ngIf"], [1, "cal-pill", 3, "ngClass"], [1, "cal-pill-more"], [1, "cal-week-grid"], [1, "cal-week-header"], [1, "cal-time-col"], ["class", "cal-week-day", 4, "ngFor", "ngForOf"], ["class", "cal-week-body", 4, "ngFor", "ngForOf"], [1, "cal-week-day"], [1, "cal-week-body"], [1, "cal-time-slot"], ["class", "cal-week-cell", 4, "ngFor", "ngForOf"], [1, "cal-week-cell"], ["class", "cal-week-event", 3, "click", 4, "ngFor", "ngForOf"], [1, "cal-week-event", 3, "click"], [1, "cal-agenda-empty"], [1, "cal-ae-icon"], [1, "cal-ae-title"], [1, "cal-ae-sub"], ["class", "cal-month-summary", 4, "ngIf"], [1, "cal-month-summary"], [1, "cal-ms-item"], [1, "cal-ms-num"], [1, "cal-ms-lbl"], [1, "cal-ms-sep"], [1, "cal-ms-num", "reg"], [1, "cal-ms-num", "cpd"], [1, "cal-agenda-head"], [1, "cal-ah-date"], [1, "cal-ah-num"], [1, "cal-ah-weekday"], [1, "cal-ah-month"], ["class", "cal-ah-count", 4, "ngIf"], ["class", "cal-agenda-none", 4, "ngIf"], [1, "cal-agenda-list"], ["class", "cal-ag-card", 3, "ag-registered", "ngClass", "click", 4, "ngFor", "ngForOf"], [1, "cal-ah-count"], [1, "cal-agenda-none"], [1, "bi", "bi-calendar-x"], [1, "cal-ag-card", 3, "click", "ngClass"], [1, "ag-strip", 3, "ngClass"], [1, "ag-body"], [1, "ag-top"], [1, "ag-type-pill", 3, "ngClass"], [1, "ag-status", 3, "ngClass"], [1, "bi"], ["class", "ag-reg-badge", 4, "ngIf"], [1, "ag-title"], [1, "ag-meta"], [1, "ag-meta-item"], [1, "bi", "bi-clock"], [1, "ag-meta-sep"], [1, "ag-footer"], ["class", "ag-cpd", 4, "ngIf"], ["class", "ag-att checked-in", 4, "ngIf"], ["class", "ag-att completed", 4, "ngIf"], [1, "ag-caret"], [1, "ag-reg-badge"], [1, "ag-cpd"], [1, "ag-att", "checked-in"], [1, "bi", "bi-box-arrow-in-right"], [1, "ag-att", "completed"], [1, "bi", "bi-patch-check-fill"], [1, "events-grid"], ["class", "event-card", 3, "card-registered", "card-completed", "card-mission", 4, "ngFor", "ngForOf"], ["class", "empty-state", 4, "ngIf"], [1, "event-card"], ["class", "card-image", 3, "click", 4, "ngIf"], ["class", "card-top-bar", 4, "ngIf"], ["class", "mission-indicator", 4, "ngIf"], [1, "card-date-row"], [1, "date-block"], [1, "date-month"], [1, "date-day"], [1, "date-year"], [1, "card-meta-stack"], [1, "card-title"], [1, "card-desc"], [1, "meta-grid"], [1, "meta-item"], ["class", "meta-item", 4, "ngIf"], ["class", "social-proof", 4, "ngIf"], ["class", "enrollment-bar", 4, "ngIf"], ["class", "att-flow", 4, "ngIf"], [1, "card-footer"], [1, "fee-tag"], [1, "footer-actions"], [1, "btn-detail", 3, "click"], [1, "bi", "bi-arrow-right-circle"], ["title", "Scan event QR", 1, "btn-qr", 3, "click"], [1, "bi", "bi-qr-code-scan"], ["class", "btn-receipt", "title", "Download receipt", 3, "click", 4, "ngIf"], ["class", "btn-unregister", "title", "Cancel registration", 3, "click", 4, "ngIf"], [1, "card-image", 3, "click"], ["loading", "lazy", 3, "src", "alt"], [1, "card-image-pills"], [1, "type-pill", 3, "ngClass"], [1, "status-pill", 3, "ngClass"], [1, "card-top-bar"], [1, "mission-indicator"], [1, "bi", "bi-building"], [1, "social-proof"], [1, "enrollment-bar"], [1, "enroll-track"], [1, "enroll-fill"], [1, "enroll-text"], [1, "att-flow"], [1, "att-steps"], [1, "att-step"], [1, "step-dot"], [1, "step-label"], [1, "att-step-line"], ["class", "att-completed-row", 4, "ngIf"], [1, "att-completed-row"], ["class", "att-times", 4, "ngIf"], ["class", "btn-certificate", "title", "Download CPD Certificate", 3, "click", 4, "ngIf"], [1, "att-times"], ["title", "Download CPD Certificate", 1, "btn-certificate", 3, "click"], ["title", "Download receipt", 1, "btn-receipt", 3, "click"], [1, "bi", "bi-file-earmark-check"], ["class", "full-badge", 4, "ngIf"], ["class", "btn-waitlist", 3, "click", 4, "ngIf"], ["class", "btn-waitlist btn-on-waitlist", 3, "click", 4, "ngIf"], [1, "btn-waitlist", 3, "click"], [1, "bi", "bi-list-ol"], [1, "btn-waitlist", "btn-on-waitlist", 3, "click"], [1, "bi", "bi-hourglass-split"], [1, "full-badge"], [1, "bi", "bi-slash-circle"], ["title", "Cancel registration", 1, "btn-unregister", 3, "click"], [1, "bi", "bi-x-circle"], [1, "empty-state"], [1, "btn-clear", 3, "click"], [1, "bi", "bi-arrow-counterclockwise"], [1, "modal-backdrop", 3, "click"], [1, "qr-modal", 3, "click"], [1, "qm-header"], [1, "qm-header-left"], [1, "qm-header-icon"], [1, "close-btn", 3, "click"], [1, "bi", "bi-x-lg"], [1, "qm-body"], [1, "qr-frame"], ["alt", "QR Code", "width", "240", "height", "240", 3, "src"], [1, "qr-scan-line"], [1, "qr-instruction"], [1, "bi", "bi-info-circle-fill"], [1, "qr-att-status"], [1, "qas-item"], [1, "qas-divider"], [1, "qr-reg-details"], [1, "qrd-row"], ["class", "qr-cpd-note", 4, "ngIf"], [1, "qm-footer"], [1, "btn-outline-modal", 3, "click"], ["class", "btn-qr-dl", 3, "click", 4, "ngIf"], ["class", "btn-qr-receipt", 3, "click", 4, "ngIf"], [1, "qr-cpd-note"], [1, "btn-qr-dl", 3, "click"], [1, "bi", "bi-download"], [1, "btn-qr-receipt", 3, "click"], [1, "bi", "bi-file-earmark-check-fill"], [1, "member-scanner-modal", 3, "click"], [1, "member-scanner-card"], [1, "msc-header"], [1, "msc-close", 3, "click"], [1, "msc-status-bar"], [1, "msc-dot"], [1, "msc-tabs"], [1, "msc-tab", 3, "click"], [1, "bi", "bi-camera-fill"], [1, "bi", "bi-image-fill"], [1, "msc-viewport"], ["id", "member-qr-reader", 4, "ngIf"], ["class", "msc-upload-area", 4, "ngIf"], ["class", "msc-corners", 4, "ngIf"], ["class", "msc-hint", 4, "ngIf"], ["class", "scan-result-banner", 4, "ngIf"], ["class", "msc-direct-row", 4, "ngIf"], ["id", "member-qr-reader"], [1, "msc-upload-area"], ["type", "file", "accept", "image/*", 2, "display", "none", 3, "change"], [1, "msc-upload-label", 3, "click"], [1, "msc-corners"], [1, "msc-corner", "tl"], [1, "msc-corner", "tr"], [1, "msc-corner", "bl"], [1, "msc-corner", "br"], [1, "msc-hint"], [1, "bi", "bi-info-circle"], [1, "bi", "bi-clock-history"], [1, "scan-result-banner"], [1, "bi", "bi-check-circle-fill"], [1, "msc-direct-row"], [1, "eqcm-direct-btn", 3, "click"], [1, "bi", "bi-arrow-repeat"], [1, "cert-overlay", 3, "click"], [1, "cert-modal", 3, "click"], [1, "cert-actions", "no-print"], [1, "cert-actions-left"], [1, "bi", "bi-award-fill", "cert-modal-icon"], [1, "cert-actions-right"], [1, "ca-btn", "ca-print", 3, "click"], [1, "bi", "bi-printer-fill"], [1, "ca-btn", "ca-close", 3, "click"], ["class", "cert-loading no-print", 4, "ngIf"], ["class", "certificate print-target", 4, "ngIf"], [1, "cert-loading", "no-print"], [1, "bi", "bi-arrow-repeat", "spin"], [1, "certificate", "print-target"], [1, "cert-head"], [1, "cert-logo-row"], [1, "cert-logo-circle"], [1, "bi", "bi-hospital-fill"], [1, "cert-org"], [1, "cert-org-sub"], [1, "cert-receipt-no"], [1, "cert-gold-bar"], [1, "cert-body"], [1, "cert-presents"], [1, "cert-name"], [1, "cert-event-title"], [1, "cert-event-meta"], [1, "cert-cpd-badge"], [1, "cpd-badge-circle"], [1, "cpd-num"], [1, "cpd-lbl"], [1, "cpd-badge-text"], [1, "cert-attendance"], [1, "ca-item"], [1, "ca-sep"], [1, "bi", "bi-box-arrow-right"], [1, "cert-foot"], [1, "cf-sig"], [1, "cf-sig-line"], [1, "cf-sig-name"], [1, "cf-sig-title"], [1, "cf-seal"], [1, "cf-seal-circle"], [1, "cert-footnote"]], template: function EventsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1);
      \u0275\u0275template(1, EventsComponent_div_1_Template, 21, 7, "div", 2);
      \u0275\u0275elementStart(2, "div", 3)(3, "div", 4)(4, "div", 5);
      \u0275\u0275element(5, "i", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "div")(7, "h1", 7);
      \u0275\u0275text(8, "Society Events Hub");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "p", 8);
      \u0275\u0275text(10, "Discover PMS seminars, conventions & medical missions");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(11, "div", 9)(12, "button", 10);
      \u0275\u0275listener("click", function EventsComponent_Template_button_click_12_listener() {
        return ctx.setView("calendar");
      });
      \u0275\u0275element(13, "i", 11);
      \u0275\u0275text(14, " Calendar ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "button", 10);
      \u0275\u0275listener("click", function EventsComponent_Template_button_click_15_listener() {
        return ctx.setView("grid");
      });
      \u0275\u0275element(16, "i", 12);
      \u0275\u0275text(17, " Cards ");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275template(18, EventsComponent_div_18_Template, 41, 5, "div", 13)(19, EventsComponent_div_19_Template, 13, 0, "div", 14)(20, EventsComponent_div_20_Template, 13, 0, "div", 15)(21, EventsComponent_div_21_Template, 13, 2, "div", 16)(22, EventsComponent_div_22_Template, 11, 4, "div", 17)(23, EventsComponent_div_23_Template, 4, 0, "div", 18)(24, EventsComponent_ng_container_24_Template, 44, 12, "ng-container", 19)(25, EventsComponent_div_25_Template, 3, 2, "div", 20)(26, EventsComponent_div_26_Template, 61, 29, "div", 21)(27, EventsComponent_div_27_Template, 27, 15, "div", 21)(28, EventsComponent_div_28_Template, 15, 2, "div", 22);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showMissionAlert);
      \u0275\u0275advance(11);
      \u0275\u0275classProp("active", ctx.currentView === "calendar");
      \u0275\u0275advance(3);
      \u0275\u0275classProp("active", ctx.currentView === "grid");
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.recommendations.length > 0 && ctx.activeTab === "all");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.currentView === "grid");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.currentView === "calendar" && !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading && ctx.currentView === "grid");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.qrEvent);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.memberScannerEventId !== null);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showCertificate);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DecimalPipe, TitleCasePipe, DatePipe, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel, RouterModule, RouterLink], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-h: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #E2E8E6;\n  --text: #0F2018;\n  --text-2: #4B5C55;\n  --text-3: #7B9085;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --mission: #7C3AED;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,.10);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,.14);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.cal-event-chips[_ngcontent-%COMP%] {\n  margin-top: 4px;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.cal-chip[_ngcontent-%COMP%] {\n  font-size: 10px;\n  padding: 2px 6px;\n  border-radius: 12px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  cursor: pointer;\n  background: #f0f0f0;\n}\n.cal-chip[_ngcontent-%COMP%]:hover {\n  opacity: 0.8;\n}\n.chip-upcoming[_ngcontent-%COMP%] {\n  background: #E0F2FE;\n  color: #0369A1;\n}\n.chip-ongoing[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #166534;\n}\n.chip-completed[_ngcontent-%COMP%] {\n  background: #F3F4F6;\n  color: #4B5563;\n  text-decoration: line-through;\n}\n.cal-chip-more[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: #7B9085;\n  cursor: pointer;\n  margin-top: 2px;\n}\n.cal-chip-more[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.cal-att-badge[_ngcontent-%COMP%] {\n  font-size: 9px;\n  margin-top: 2px;\n  color: #16A34A;\n}\n.cal-att-badge[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 8px;\n}\n.cal-view-toggle[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4px;\n  background: var(--bg, #f4f7f6);\n  border: 1.5px solid var(--border);\n  border-radius: 20px;\n  padding: 3px;\n}\n.cal-view-toggle[_ngcontent-%COMP%]   .cal-view-btn[_ngcontent-%COMP%] {\n  padding: 5px 14px;\n  font-size: 12px;\n  font-weight: 600;\n  border: none;\n  background: transparent;\n  border-radius: 16px;\n  cursor: pointer;\n  color: var(--text-2, #4b5c55);\n  transition: all 0.18s;\n}\n.cal-view-toggle[_ngcontent-%COMP%]   .cal-view-btn.active[_ngcontent-%COMP%] {\n  background: #fff;\n  color: var(--primary, #14362d);\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);\n  border: 1.5px solid var(--accent, #2e7d6b);\n}\n.cal-view-toggle[_ngcontent-%COMP%]   .cal-view-btn[_ngcontent-%COMP%]:hover:not(.active) {\n  background: var(--accent-light, #e8f5f0);\n  color: var(--primary, #14362d);\n}\n.cal-week-grid[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  overflow-x: auto;\n}\n.cal-week-header[_ngcontent-%COMP%] {\n  display: flex;\n  background: var(--bg);\n  border-bottom: 1px solid var(--border);\n}\n.cal-week-header[_ngcontent-%COMP%]   .cal-time-col[_ngcontent-%COMP%] {\n  width: 60px;\n}\n.cal-week-header[_ngcontent-%COMP%]   .cal-week-day[_ngcontent-%COMP%] {\n  flex: 1;\n  text-align: center;\n  padding: 8px;\n  font-weight: 600;\n}\n.cal-week-body[_ngcontent-%COMP%] {\n  display: flex;\n  border-bottom: 1px solid var(--border);\n}\n.cal-week-body[_ngcontent-%COMP%]   .cal-time-slot[_ngcontent-%COMP%] {\n  width: 60px;\n  padding: 8px;\n  font-size: 11px;\n  color: var(--text-3);\n}\n.cal-week-body[_ngcontent-%COMP%]   .cal-week-cell[_ngcontent-%COMP%] {\n  flex: 1;\n  min-height: 40px;\n  border-left: 1px solid var(--border);\n  padding: 2px;\n}\n.cal-week-event[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  color: var(--primary, #14362d);\n  font-size: 11px;\n  font-weight: 600;\n  padding: 3px 6px;\n  border-radius: 5px;\n  margin-bottom: 3px;\n  cursor: pointer;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  border-left: 2px solid var(--accent, #2e7d6b);\n}\n.events-page[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  box-sizing: border-box;\n}\n@media (max-width: 1024px) {\n  .events-page[_ngcontent-%COMP%] {\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 768px) {\n  .events-page[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.mission-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.65);\n  backdrop-filter: blur(4px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 2000;\n  animation: _ngcontent-%COMP%_fadeIn 0.2s ease;\n}\n.mission-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  padding: 36px;\n  max-width: 480px;\n  width: 90%;\n  box-shadow: var(--shadow-lg);\n  animation: _ngcontent-%COMP%_slideUp 0.25s ease;\n  text-align: center;\n}\n.mission-card[_ngcontent-%COMP%]   .mission-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--mission),\n      #9F67F5);\n  color: white;\n  padding: 6px 16px;\n  border-radius: 30px;\n  font-size: 12px;\n  font-weight: 700;\n  letter-spacing: 0.5px;\n  margin-bottom: 16px;\n}\n.mission-card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--text);\n  margin: 0 0 10px;\n  line-height: 1.3;\n}\n.mission-card[_ngcontent-%COMP%]   .mission-meta[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-2);\n  margin: 0 0 12px;\n}\n.mission-card[_ngcontent-%COMP%]   .mission-meta[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 4px;\n  color: var(--accent);\n}\n.mission-card[_ngcontent-%COMP%]   .mission-desc[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--text-2);\n  line-height: 1.6;\n  margin: 0 0 16px;\n}\n.mission-card[_ngcontent-%COMP%]   .mission-slots[_ngcontent-%COMP%] {\n  background: #F3E8FF;\n  color: var(--mission);\n  border-radius: 8px;\n  padding: 10px 16px;\n  font-size: 14px;\n  font-weight: 600;\n  margin-bottom: 20px;\n}\n.mission-card[_ngcontent-%COMP%]   .mission-slots[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 6px;\n}\n.mission-card[_ngcontent-%COMP%]   .mission-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  justify-content: center;\n  flex-wrap: wrap;\n}\n.mission-card[_ngcontent-%COMP%]   .btn-mission-primary[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      var(--mission),\n      #9F67F5);\n  color: white;\n  border: none;\n  padding: 12px 24px;\n  border-radius: 10px;\n  font-weight: 700;\n  font-size: 14px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  transition: var(--t);\n}\n.mission-card[_ngcontent-%COMP%]   .btn-mission-primary[_ngcontent-%COMP%]:hover {\n  opacity: 0.9;\n  transform: translateY(-1px);\n}\n.mission-card[_ngcontent-%COMP%]   .btn-mission-secondary[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-2);\n  padding: 12px 20px;\n  border-radius: 10px;\n  font-size: 14px;\n  cursor: pointer;\n  transition: var(--t);\n}\n.mission-card[_ngcontent-%COMP%]   .btn-mission-secondary[_ngcontent-%COMP%]:hover {\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.hub-header[_ngcontent-%COMP%] {\n  margin-bottom: 24px;\n}\n.hub-header[_ngcontent-%COMP%]   .hub-title-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.hub-header[_ngcontent-%COMP%]   .hub-icon[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 26px;\n  color: white;\n  flex-shrink: 0;\n  box-shadow: 0 4px 12px rgba(20, 54, 45, 0.25);\n}\n.hub-header[_ngcontent-%COMP%]   .hub-title[_ngcontent-%COMP%] {\n  font-size: 26px;\n  font-weight: 800;\n  color: var(--text);\n  margin: 0;\n  line-height: 1.2;\n}\n.hub-header[_ngcontent-%COMP%]   .hub-sub[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--text-2);\n  margin: 2px 0 0;\n}\n.stats-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(5, 1fr);\n  gap: 14px;\n  margin-bottom: 24px;\n}\n@media (max-width: 1200px) {\n  .stats-row[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, 1fr);\n  }\n}\n@media (max-width: 768px) {\n  .stats-row[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n.stat-chip[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 16px;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.stat-chip[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n}\n.stat-chip[_ngcontent-%COMP%]   .chip-icon[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 20px;\n  flex-shrink: 0;\n}\n.stat-chip[_ngcontent-%COMP%]   .chip-icon.upcoming-icon[_ngcontent-%COMP%] {\n  background: #EFF6FF;\n  color: #2563EB;\n}\n.stat-chip[_ngcontent-%COMP%]   .chip-icon.registered-icon[_ngcontent-%COMP%] {\n  background: #F0FDF4;\n  color: #16A34A;\n}\n.stat-chip[_ngcontent-%COMP%]   .chip-icon.cpd-icon[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  color: var(--primary);\n}\n.stat-chip[_ngcontent-%COMP%]   .chip-icon.earned-icon[_ngcontent-%COMP%] {\n  background: #FEF9C3;\n  color: #CA8A04;\n}\n.stat-chip[_ngcontent-%COMP%]   .chip-icon.month-icon[_ngcontent-%COMP%] {\n  background: #FFF7ED;\n  color: #EA580C;\n}\n.stat-chip[_ngcontent-%COMP%]   .chip-value[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 800;\n  color: var(--text);\n  line-height: 1;\n}\n.stat-chip[_ngcontent-%COMP%]   .chip-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-2);\n  font-weight: 500;\n  margin-top: 2px;\n}\n.mission-shortcut-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  background:\n    linear-gradient(\n      135deg,\n      #4C1D95,\n      var(--mission),\n      #9F67F5);\n  border-radius: var(--r-lg);\n  padding: 16px 22px;\n  margin-bottom: 20px;\n  box-shadow: 0 4px 16px rgba(124, 58, 237, 0.25);\n  gap: 16px;\n  flex-wrap: wrap;\n}\n.mission-shortcut-banner[_ngcontent-%COMP%]   .msb-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.mission-shortcut-banner[_ngcontent-%COMP%]   .msb-icon[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  background: rgba(255, 255, 255, 0.15);\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: white;\n  flex-shrink: 0;\n}\n.mission-shortcut-banner[_ngcontent-%COMP%]   .msb-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.mission-shortcut-banner[_ngcontent-%COMP%]   .msb-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 700;\n  color: white;\n}\n.mission-shortcut-banner[_ngcontent-%COMP%]   .msb-text[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: rgba(255, 255, 255, 0.8);\n}\n.mission-shortcut-banner[_ngcontent-%COMP%]   .msb-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  background: rgba(255, 255, 255, 0.2);\n  border: 1px solid rgba(255, 255, 255, 0.35);\n  color: white;\n  padding: 9px 18px;\n  border-radius: 30px;\n  font-size: 13px;\n  font-weight: 600;\n  text-decoration: none;\n  transition: var(--t);\n  white-space: nowrap;\n}\n.mission-shortcut-banner[_ngcontent-%COMP%]   .msb-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.32);\n  transform: translateX(2px);\n}\n.quick-links[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  margin-bottom: 20px;\n  flex-wrap: wrap;\n}\n@media (max-width: 768px) {\n  .quick-links[_ngcontent-%COMP%] {\n    gap: 8px;\n  }\n}\n.ql-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 18px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 30px;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-2);\n  text-decoration: none;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.ql-card[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 15px;\n  color: var(--accent);\n  transition: var(--t);\n}\n.ql-card[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n}\n.ql-card[_ngcontent-%COMP%]:hover   i[_ngcontent-%COMP%] {\n  color: var(--primary);\n}\n.ql-card.ql-mission[_ngcontent-%COMP%] {\n  border-color: rgba(124, 58, 237, 0.3);\n}\n.ql-card.ql-mission[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--mission);\n}\n.ql-card.ql-mission[_ngcontent-%COMP%]:hover {\n  background: #F3E8FF;\n  border-color: var(--mission);\n  color: #4C1D95;\n}\n.ql-card.ql-mission[_ngcontent-%COMP%]:hover   i[_ngcontent-%COMP%] {\n  color: #4C1D95;\n}\n.filter-bar[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 14px 20px;\n  margin-bottom: 24px;\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  flex-wrap: wrap;\n  box-shadow: var(--shadow-sm);\n}\n@media (max-width: 768px) {\n  .filter-bar[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n}\n.tab-group[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n  flex-wrap: wrap;\n  flex: 1;\n}\n.tab-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 16px;\n  border: 1px solid var(--border);\n  border-radius: 30px;\n  background: var(--bg);\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-2);\n  cursor: pointer;\n  transition: var(--t);\n  white-space: nowrap;\n}\n.tab-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 13px;\n}\n.tab-btn[_ngcontent-%COMP%]   .tab-count[_ngcontent-%COMP%] {\n  background: var(--accent);\n  color: white;\n  border-radius: 30px;\n  padding: 1px 7px;\n  font-size: 10px;\n  font-weight: 700;\n}\n.tab-btn.active[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  border-color: var(--primary);\n  box-shadow: 0 2px 8px rgba(20, 54, 45, 0.2);\n}\n.tab-btn[_ngcontent-%COMP%]:hover:not(.active) {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.filter-controls[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  align-items: center;\n}\n@media (max-width: 768px) {\n  .filter-controls[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n.search-wrap[_ngcontent-%COMP%] {\n  position: relative;\n}\n.search-wrap[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 10px;\n  top: 50%;\n  transform: translateY(-50%);\n  color: var(--text-3);\n  font-size: 13px;\n  pointer-events: none;\n}\n.search-wrap[_ngcontent-%COMP%]   .search-input[_ngcontent-%COMP%] {\n  padding: 8px 12px 8px 32px;\n  border: 1px solid var(--border);\n  border-radius: 30px;\n  font-size: 13px;\n  color: var(--text);\n  background: var(--bg);\n  outline: none;\n  width: 220px;\n  transition: var(--t);\n}\n.search-wrap[_ngcontent-%COMP%]   .search-input[_ngcontent-%COMP%]:focus {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n@media (max-width: 768px) {\n  .search-wrap[_ngcontent-%COMP%]   .search-input[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n.type-select[_ngcontent-%COMP%] {\n  padding: 8px 12px;\n  border: 1px solid var(--border);\n  border-radius: 30px;\n  font-size: 13px;\n  color: var(--text);\n  background: var(--bg);\n  outline: none;\n  cursor: pointer;\n  transition: var(--t);\n}\n.type-select[_ngcontent-%COMP%]:focus {\n  border-color: var(--accent);\n}\n.loading-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 60px 20px;\n  color: var(--text-3);\n}\n.loading-state[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border: 3px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n  margin: 0 auto 16px;\n}\n.loading-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n.events-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));\n  gap: 20px;\n}\n@media (max-width: 768px) {\n  .events-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.event-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 14px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  position: relative;\n  overflow: hidden;\n}\n.event-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  box-shadow: var(--shadow-md);\n  border-color: rgba(46, 125, 107, 0.3);\n}\n.event-card.card-registered[_ngcontent-%COMP%] {\n  border-left: 3px solid var(--success);\n}\n.event-card.card-mission[_ngcontent-%COMP%] {\n  border-left: 3px solid var(--mission);\n}\n.event-card.card-mission[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  right: 0;\n  width: 80px;\n  height: 80px;\n  background:\n    radial-gradient(\n      circle at top right,\n      rgba(124, 58, 237, 0.08),\n      transparent 70%);\n}\n.event-card.card-completed[_ngcontent-%COMP%] {\n  opacity: 0.85;\n}\n.card-image[_ngcontent-%COMP%] {\n  position: relative;\n  margin: -14px -14px 0;\n  height: 110px;\n  overflow: hidden;\n  border-radius: var(--r-lg) var(--r-lg) 0 0;\n  cursor: pointer;\n  flex-shrink: 0;\n}\n.card-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  object-position: center;\n  display: block;\n  transition: transform 0.35s ease;\n}\n.card-image[_ngcontent-%COMP%]:hover   img[_ngcontent-%COMP%] {\n  transform: scale(1.04);\n}\n.card-image[_ngcontent-%COMP%]   .card-image-pills[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 10px;\n  left: 12px;\n  display: flex;\n  gap: 6px;\n  flex-wrap: wrap;\n}\n.card-top-bar[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.type-pill[_ngcontent-%COMP%] {\n  padding: 3px 10px;\n  border-radius: 30px;\n  font-size: 10px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.type-pill.type-seminar[_ngcontent-%COMP%] {\n  background: #EFF6FF;\n  color: #1D4ED8;\n}\n.type-pill.type-convention[_ngcontent-%COMP%] {\n  background: #FFF7ED;\n  color: #C2410C;\n}\n.type-pill.type-webinar[_ngcontent-%COMP%] {\n  background: #F0FDF4;\n  color: #15803D;\n}\n.type-pill.type-mission[_ngcontent-%COMP%] {\n  background: #F3E8FF;\n  color: #6D28D9;\n}\n.type-pill.type-workshop[_ngcontent-%COMP%] {\n  background: #FEF9C3;\n  color: #92400E;\n}\n.status-pill[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  padding: 3px 10px;\n  border-radius: 30px;\n  font-size: 10px;\n  font-weight: 700;\n}\n.status-pill.status-upcoming[_ngcontent-%COMP%] {\n  background: #EFF6FF;\n  color: #2563EB;\n}\n.status-pill.status-ongoing[_ngcontent-%COMP%] {\n  background: #F0FDF4;\n  color: #16A34A;\n}\n.status-pill.status-completed[_ngcontent-%COMP%] {\n  background: #F8FAFC;\n  color: #64748B;\n}\n.mission-indicator[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--mission);\n}\n.mission-indicator[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 13px;\n}\n.card-date-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 14px;\n  align-items: flex-start;\n}\n.date-block[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  border-radius: 8px;\n  padding: 6px 10px;\n  min-width: 44px;\n  flex-shrink: 0;\n}\n.date-block[_ngcontent-%COMP%]   .date-month[_ngcontent-%COMP%] {\n  font-size: 8px;\n  font-weight: 700;\n  letter-spacing: 1px;\n  opacity: 0.85;\n}\n.date-block[_ngcontent-%COMP%]   .date-day[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 900;\n  line-height: 1;\n}\n.date-block[_ngcontent-%COMP%]   .date-year[_ngcontent-%COMP%] {\n  font-size: 8px;\n  opacity: 0.75;\n}\n.card-meta-stack[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.card-title[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text);\n  margin: 0 0 3px;\n  line-height: 1.3;\n  display: -webkit-box;\n  -webkit-line-clamp: 1;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.card-desc[_ngcontent-%COMP%] {\n  display: none;\n}\n.card-meta-inline[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  flex-wrap: nowrap;\n  overflow: hidden;\n}\n.cmi-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 11px;\n  color: var(--text-2);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.cmi-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 11px;\n  flex-shrink: 0;\n}\n.cmi-item.cpd-chip[_ngcontent-%COMP%] {\n  color: #1D4ED8;\n  flex-shrink: 0;\n}\n.cmi-item.cpd-chip[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #1D4ED8;\n}\n.cmi-dot[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-3);\n  flex-shrink: 0;\n}\n.att-chip-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.att-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 3px 9px;\n  border-radius: 30px;\n  font-size: 11px;\n  font-weight: 600;\n}\n.att-chip.chip-pending[_ngcontent-%COMP%] {\n  background: #FEF9C3;\n  color: #92400E;\n}\n.att-chip.chip-in[_ngcontent-%COMP%] {\n  background: #EFF6FF;\n  color: #1D4ED8;\n}\n.att-chip.chip-done[_ngcontent-%COMP%] {\n  background: #F0FDF4;\n  color: #15803D;\n}\n.meta-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 6px 12px;\n}\n.meta-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  color: var(--text-2);\n}\n.meta-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 12px;\n  flex-shrink: 0;\n}\n.meta-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.social-proof[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--accent);\n  font-weight: 500;\n}\n.social-proof[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 4px;\n}\n.enrollment-bar[_ngcontent-%COMP%]   .enroll-track[_ngcontent-%COMP%] {\n  height: 5px;\n  background: var(--border);\n  border-radius: 30px;\n  overflow: hidden;\n  margin-bottom: 4px;\n}\n.enrollment-bar[_ngcontent-%COMP%]   .enroll-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 30px;\n  transition: width 0.4s ease;\n}\n.enrollment-bar[_ngcontent-%COMP%]   .enroll-text[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-3);\n}\n.att-chips[_ngcontent-%COMP%]   .att-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 4px 10px;\n  border-radius: 30px;\n  font-size: 11px;\n  font-weight: 600;\n}\n.att-chips[_ngcontent-%COMP%]   .att-chip.chip-pending[_ngcontent-%COMP%] {\n  background: #FEF9C3;\n  color: #92400E;\n}\n.att-chips[_ngcontent-%COMP%]   .att-chip.chip-in[_ngcontent-%COMP%] {\n  background: #EFF6FF;\n  color: #1D4ED8;\n}\n.att-chips[_ngcontent-%COMP%]   .att-chip.chip-done[_ngcontent-%COMP%] {\n  background: #F0FDF4;\n  color: #15803D;\n}\n.card-footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-top: auto;\n  padding-top: 8px;\n  border-top: 1px solid var(--border);\n  gap: 8px;\n}\n.fee-tag[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text);\n}\n.fee-tag.free[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.footer-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n  align-items: center;\n}\n.btn-detail[_ngcontent-%COMP%] {\n  padding: 6px 12px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-2);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  transition: var(--t);\n}\n.btn-detail[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.btn-qr[_ngcontent-%COMP%], \n.btn-receipt[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 8px;\n  border: 1px solid var(--border);\n  background: var(--bg);\n  font-size: 14px;\n  color: var(--text-2);\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-qr[_ngcontent-%COMP%]:hover, \n.btn-receipt[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.btn-register[_ngcontent-%COMP%] {\n  padding: 6px 14px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  transition: var(--t);\n}\n.btn-register[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--primary-h);\n  transform: translateY(-1px);\n}\n.btn-register[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.btn-register.btn-registered[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  color: var(--primary);\n  border: 1px solid rgba(46, 125, 107, 0.3);\n}\n.btn-register.btn-completed[_ngcontent-%COMP%] {\n  background: #F1F5F9;\n  color: #94A3B8;\n}\n.empty-state[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n  text-align: center;\n  padding: 60px 20px;\n  color: var(--text-3);\n}\n.empty-state[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 48px;\n  display: block;\n  margin-bottom: 12px;\n}\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 15px;\n  margin: 0 0 16px;\n}\n.empty-state[_ngcontent-%COMP%]   .btn-clear[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  border: none;\n  padding: 10px 20px;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  transition: var(--t);\n}\n.empty-state[_ngcontent-%COMP%]   .btn-clear[_ngcontent-%COMP%]:hover {\n  background: var(--primary-h);\n}\n.modal-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.6);\n  backdrop-filter: blur(4px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1500;\n  animation: _ngcontent-%COMP%_fadeIn 0.2s ease;\n}\n.detail-modal[_ngcontent-%COMP%], \n.qr-modal[_ngcontent-%COMP%] {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  width: 90%;\n  max-width: 580px;\n  box-shadow: var(--shadow-lg);\n  animation: _ngcontent-%COMP%_slideUp 0.25s ease;\n  overflow: hidden;\n}\n.dm-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  padding: 20px 24px 0;\n}\n.dm-header[_ngcontent-%COMP%]   .dm-badges[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.dm-body[_ngcontent-%COMP%] {\n  padding: 16px 24px 20px;\n  max-height: 65vh;\n  overflow-y: auto;\n}\n.dm-title[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--text);\n  margin: 12px 0 16px;\n}\n.dm-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n}\n@media (max-width: 500px) {\n  .dm-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.dm-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n}\n.dm-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 16px;\n  color: var(--accent);\n  margin-top: 2px;\n  flex-shrink: 0;\n}\n.dm-item[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 10px;\n  color: var(--text-3);\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  margin-bottom: 2px;\n}\n.dm-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text);\n}\n.dm-desc[_ngcontent-%COMP%] {\n  margin-top: 16px;\n  padding-top: 16px;\n  border-top: 1px solid var(--border);\n}\n.dm-desc[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-2);\n  margin: 0 0 8px;\n}\n.dm-desc[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-2);\n  line-height: 1.7;\n  margin: 0;\n}\n.dm-footer[_ngcontent-%COMP%], \n.qm-footer[_ngcontent-%COMP%] {\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  justify-content: flex-end;\n  gap: 10px;\n  background: var(--bg);\n}\n.close-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 20px;\n  color: var(--text-3);\n  cursor: pointer;\n  padding: 4px;\n  border-radius: 6px;\n  transition: var(--t);\n}\n.close-btn[_ngcontent-%COMP%]:hover {\n  color: var(--danger);\n  background: #FEE2E2;\n}\n.btn-outline-modal[_ngcontent-%COMP%] {\n  padding: 9px 18px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-2);\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-outline-modal[_ngcontent-%COMP%]:hover {\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.btn-primary-modal[_ngcontent-%COMP%] {\n  padding: 9px 18px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  transition: var(--t);\n}\n.btn-primary-modal[_ngcontent-%COMP%]:hover {\n  background: var(--primary-h);\n}\n.btn-primary-modal.btn-unregister[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: var(--danger);\n  border: 1px solid #FECACA;\n}\n.btn-primary-modal.btn-unregister[_ngcontent-%COMP%]:hover {\n  background: #FCA5A5;\n}\n.btn-qr-modal[_ngcontent-%COMP%] {\n  padding: 9px 18px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  transition: var(--t);\n}\n.btn-qr-modal[_ngcontent-%COMP%]:hover {\n  background: var(--primary-h);\n}\n.card-qr-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  background: var(--accent-light);\n  border: 1px solid rgba(46, 125, 107, 0.2);\n  border-radius: 10px;\n  padding: 8px 12px;\n  cursor: pointer;\n  transition: var(--t);\n}\n.card-qr-row[_ngcontent-%COMP%]:hover {\n  background: #C7E9DF;\n  border-color: var(--accent);\n}\n.card-qr-thumb[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: 8px;\n  border: 1px solid var(--border);\n  background: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  position: relative;\n  overflow: hidden;\n}\n.card-qr-thumb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n}\n.card-qr-thumb[_ngcontent-%COMP%]   .qr-thumb-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  background: rgba(20, 54, 45, 0.5);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  opacity: 0;\n  transition: var(--t);\n  color: white;\n  font-size: 16px;\n  cursor: pointer;\n}\n.card-qr-thumb[_ngcontent-%COMP%]:hover   .qr-thumb-overlay[_ngcontent-%COMP%] {\n  opacity: 1;\n}\n.card-qr-thumb.qr-thumb-pending[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border-style: dashed;\n  flex-direction: column;\n  gap: 2px;\n}\n.card-qr-thumb.qr-thumb-pending[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 18px;\n  color: var(--text-3);\n}\n.card-qr-thumb.qr-thumb-pending[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 8px;\n  color: var(--text-3);\n}\n.card-qr-label[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.card-qr-label[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--primary);\n}\n.card-qr-label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: var(--text-2);\n}\n.qr-modal[_ngcontent-%COMP%] {\n  max-width: 440px;\n  display: flex;\n  flex-direction: column;\n}\n.qm-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 18px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  flex-shrink: 0;\n}\n.qm-header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.qm-header-left[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 700;\n  margin: 0;\n  color: white;\n}\n.qm-header-left[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 11px;\n  opacity: 0.8;\n  margin: 2px 0 0;\n}\n.qm-header-icon[_ngcontent-%COMP%] {\n  width: 38px;\n  height: 38px;\n  background: rgba(255, 255, 255, 0.15);\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 18px;\n  flex-shrink: 0;\n}\n.qm-body[_ngcontent-%COMP%] {\n  padding: 20px;\n  text-align: center;\n  overflow-y: auto;\n  max-height: 70vh;\n}\n.qr-frame[_ngcontent-%COMP%] {\n  width: 260px;\n  height: 260px;\n  border: 2px solid var(--border);\n  border-radius: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 14px;\n  padding: 8px;\n  box-shadow: var(--shadow-md);\n  background: white;\n  position: relative;\n  overflow: hidden;\n}\n.qr-frame[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  border-radius: 8px;\n  z-index: 1;\n  position: relative;\n}\n.qr-scan-line[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 10px;\n  right: 10px;\n  height: 2px;\n  background:\n    linear-gradient(\n      90deg,\n      transparent,\n      var(--accent),\n      transparent);\n  animation: _ngcontent-%COMP%_scan-qr 2s ease-in-out infinite;\n  z-index: 2;\n  box-shadow: 0 0 6px rgba(46, 125, 107, 0.5);\n}\n.qr-instruction[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-2);\n  margin: 0 0 16px;\n  line-height: 1.5;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n}\n.qr-instruction[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #2563EB;\n  font-size: 13px;\n}\n.qr-att-status[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  overflow: hidden;\n  margin-bottom: 14px;\n  text-align: left;\n}\n.qas-item[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 14px;\n}\n.qas-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 20px;\n  flex-shrink: 0;\n  color: var(--text-3);\n}\n.qas-item[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.qas-item[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--text-3);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.qas-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-2);\n}\n.qas-item.qas-done[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.qas-item.qas-done[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.qas-item.qas-done[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--text);\n  font-weight: 600;\n}\n.qas-item.qas-pending[_ngcontent-%COMP%] {\n  opacity: 0.6;\n}\n.qas-divider[_ngcontent-%COMP%] {\n  width: 1px;\n  background: var(--border);\n  align-self: stretch;\n}\n.qr-reg-details[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  margin-bottom: 14px;\n  text-align: left;\n}\n.qrd-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 12px;\n  color: var(--text-2);\n}\n.qrd-row[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 13px;\n  flex-shrink: 0;\n}\n.qr-cpd-note[_ngcontent-%COMP%] {\n  background: #F0FDF4;\n  border: 1px solid #BBF7D0;\n  border-radius: 8px;\n  padding: 10px 14px;\n  font-size: 12px;\n  color: #15803D;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-weight: 500;\n  text-align: left;\n}\n.qr-cpd-note[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 16px;\n  flex-shrink: 0;\n}\n.btn-qr-dl[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 9px 18px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-qr-dl[_ngcontent-%COMP%]:hover {\n  background: var(--primary-h);\n  transform: translateY(-1px);\n}\n.btn-qr-receipt[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 9px 18px;\n  background: var(--accent-light);\n  color: var(--primary);\n  border: 1px solid rgba(46, 125, 107, 0.3);\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-qr-receipt[_ngcontent-%COMP%]:hover {\n  background: #C7E9DF;\n}\n@keyframes _ngcontent-%COMP%_scan-qr {\n  0% {\n    top: 10px;\n  }\n  50% {\n    top: calc(100% - 12px);\n  }\n  100% {\n    top: 10px;\n  }\n}\n.btn-unregister[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 8px;\n  border: 1px solid #FECACA;\n  background: #FEF2F2;\n  font-size: 13px;\n  color: var(--danger);\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-unregister[_ngcontent-%COMP%]:hover {\n  background: #FCA5A5;\n  border-color: var(--danger);\n}\n.btn-register[_ngcontent-%COMP%] {\n  padding: 6px 14px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  transition: var(--t);\n}\n.btn-register[_ngcontent-%COMP%]:hover {\n  background: var(--primary-h);\n  transform: translateY(-1px);\n}\n.att-flow[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding: 12px;\n  background: var(--accent-light);\n  border: 1px solid rgba(46, 125, 107, 0.15);\n  border-radius: 10px;\n  margin-bottom: 4px;\n}\n.att-steps[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0;\n  margin-bottom: 4px;\n}\n.att-step[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n  flex-shrink: 0;\n}\n.att-step[_ngcontent-%COMP%]   .step-dot[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  border: 2px solid var(--border);\n  background: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 12px;\n  color: var(--text-3);\n  transition: var(--t);\n}\n.att-step[_ngcontent-%COMP%]   .step-label[_ngcontent-%COMP%] {\n  font-size: 9px;\n  font-weight: 600;\n  color: var(--text-3);\n  text-align: center;\n  line-height: 1.3;\n}\n.att-step[_ngcontent-%COMP%]   .step-label[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 8px;\n  color: var(--accent);\n  display: block;\n}\n.att-step.step-active[_ngcontent-%COMP%]   .step-dot[_ngcontent-%COMP%] {\n  border-color: var(--accent);\n  color: var(--accent);\n  background: white;\n}\n.att-step.step-done[_ngcontent-%COMP%]   .step-dot[_ngcontent-%COMP%] {\n  background: var(--success);\n  border-color: var(--success);\n  color: white;\n}\n.att-step.step-done[_ngcontent-%COMP%]   .step-label[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.att-step-line[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 2px;\n  background: var(--border);\n  margin-bottom: 14px;\n  transition: var(--t);\n}\n.att-step-line.line-done[_ngcontent-%COMP%] {\n  background: var(--success);\n}\n.att-picker-row[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.att-time-picker[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  background: white;\n  border: 1px solid rgba(46, 125, 107, 0.3);\n  border-radius: 8px;\n  padding: 6px 10px;\n  flex-wrap: wrap;\n}\n.att-time-picker[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 14px;\n  flex-shrink: 0;\n}\n.time-select[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 110px;\n  padding: 5px 8px;\n  border: 1px solid var(--border);\n  border-radius: 6px;\n  font-size: 12px;\n  color: var(--text);\n  background: var(--bg);\n  outline: none;\n  cursor: pointer;\n}\n.time-select[_ngcontent-%COMP%]:focus {\n  border-color: var(--accent);\n}\n.btn-att-confirm[_ngcontent-%COMP%] {\n  padding: 6px 14px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: 6px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  transition: var(--t);\n  white-space: nowrap;\n}\n.btn-att-confirm[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--primary-h);\n}\n.btn-att-confirm[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.btn-att-confirm.btn-checkout[_ngcontent-%COMP%] {\n  background: var(--accent);\n}\n.btn-att-confirm.btn-checkout[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #236556;\n}\n.btn-att-cancel[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  border: 1px solid var(--border);\n  background: var(--bg);\n  border-radius: 6px;\n  font-size: 12px;\n  color: var(--text-3);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n  flex-shrink: 0;\n}\n.btn-att-cancel[_ngcontent-%COMP%]:hover {\n  border-color: var(--danger);\n  color: var(--danger);\n  background: #FEF2F2;\n}\n.btn-att-action[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 8px 14px;\n  border: none;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  transition: var(--t);\n}\n.btn-att-action.btn-checkin[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n}\n.btn-att-action.btn-checkin[_ngcontent-%COMP%]:hover {\n  background: var(--primary-h);\n  transform: translateY(-1px);\n}\n.btn-att-action.btn-checkout[_ngcontent-%COMP%] {\n  background: var(--accent);\n  color: white;\n}\n.btn-att-action.btn-checkout[_ngcontent-%COMP%]:hover {\n  background: #236556;\n  transform: translateY(-1px);\n}\n.att-time-info[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--success);\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-weight: 600;\n}\n.att-qr-hint[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  font-size: 11.5px;\n  color: rgba(255, 255, 255, 0.38);\n  background: rgba(46, 125, 107, 0.07);\n  border: 1px solid rgba(46, 125, 107, 0.18);\n  border-radius: 8px;\n  padding: 8px 12px;\n  margin-top: 4px;\n}\n.att-qr-hint[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: rgba(93, 212, 176, 0.6);\n  font-size: 14px;\n  flex-shrink: 0;\n}\n.att-completed-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  font-size: 12px;\n  color: var(--success);\n  font-weight: 600;\n  padding: 6px 10px;\n  background: #F0FDF4;\n  border: 1px solid #BBF7D0;\n  border-radius: 8px;\n}\n.att-completed-row[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 14px;\n  margin-bottom: 2px;\n}\n.att-completed-row[_ngcontent-%COMP%]   .att-times[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: var(--text-2);\n  font-weight: 400;\n}\n.btn-certificate[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 5px 12px;\n  background:\n    linear-gradient(\n      135deg,\n      #14362D,\n      #2E7D6B);\n  color: white;\n  border: none;\n  border-radius: 6px;\n  font-size: 11px;\n  font-weight: 700;\n  cursor: pointer;\n  margin-top: 4px;\n  align-self: flex-start;\n  transition: opacity 0.2s;\n}\n.btn-certificate[_ngcontent-%COMP%]:hover {\n  opacity: 0.88;\n}\n.btn-certificate[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 13px;\n}\n@keyframes _ngcontent-%COMP%_recFadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(8px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_recPulse {\n  0%, 100% {\n    opacity: 1;\n    transform: scale(1);\n  }\n  50% {\n    opacity: 0.4;\n    transform: scale(0.85);\n  }\n}\n.recommendations-section[_ngcontent-%COMP%] {\n  margin-bottom: 1.75rem;\n  background:\n    linear-gradient(\n      135deg,\n      rgba(46, 125, 107, 0.05) 0%,\n      rgba(20, 54, 45, 0.03) 100%);\n  border: 1px solid rgba(46, 125, 107, 0.14);\n  border-radius: var(--r-lg);\n  padding: 1.125rem 1.25rem 1.25rem;\n  animation: _ngcontent-%COMP%_recFadeIn 0.35s ease both;\n}\n.rec-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n  margin-bottom: 1rem;\n  flex-wrap: wrap;\n}\n.rec-header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.rec-header-left[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 0.9375rem;\n  font-weight: 700;\n  color: var(--text);\n  margin: 0 0 2px;\n  letter-spacing: -0.01em;\n  line-height: 1.2;\n}\n.rec-header-left[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 0.775rem;\n  color: var(--text-3);\n  margin: 0;\n  line-height: 1.3;\n}\n.rec-header-left[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-weight: 600;\n}\n.rec-icon[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.25rem;\n  height: 2.25rem;\n  border-radius: 0.625rem;\n  background: var(--accent-light);\n  border: 1px solid rgba(46, 125, 107, 0.2);\n  flex-shrink: 0;\n}\n.rec-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  color: var(--accent);\n}\n.rec-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  font-size: 0.67rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  color: var(--accent);\n  background: var(--accent-light);\n  border: 1px solid rgba(46, 125, 107, 0.22);\n  border-radius: 100px;\n  padding: 0.3em 0.85em;\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.rec-badge[_ngcontent-%COMP%]::before {\n  content: "";\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--accent);\n  display: inline-block;\n  animation: _ngcontent-%COMP%_recPulse 2s ease-in-out infinite;\n  flex-shrink: 0;\n}\n.rec-cards[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));\n  gap: 0.75rem;\n}\n.rec-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.875rem;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 0.875rem;\n  padding: 0.875rem 1rem;\n  transition:\n    box-shadow 0.18s ease,\n    border-color 0.18s ease,\n    transform 0.18s ease;\n  cursor: default;\n  box-shadow: var(--shadow-sm);\n}\n.rec-card[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 0 0 1.5px var(--accent), 0 6px 20px rgba(46, 125, 107, 0.12);\n  border-color: var(--accent);\n  transform: translateY(-2px);\n}\n.rc-date[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  width: 3.25rem;\n  height: 3.25rem;\n  border-radius: 0.75rem;\n  background: var(--accent);\n  line-height: 1;\n  gap: 3px;\n}\n.rc-month[_ngcontent-%COMP%] {\n  font-size: 0.58rem;\n  font-weight: 700;\n  letter-spacing: 0.09em;\n  text-transform: uppercase;\n  color: rgba(255, 255, 255, 0.75);\n}\n.rc-day[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n  font-weight: 800;\n  color: #fff;\n  letter-spacing: -0.04em;\n  line-height: 1;\n}\n.rc-body[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.rc-body[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n  font-weight: 700;\n  color: var(--text);\n  margin: 4px 0 5px;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n  line-height: 1.35;\n  letter-spacing: -0.01em;\n}\n.rc-type-chip[_ngcontent-%COMP%] {\n  display: inline-block;\n  font-size: 0.6rem;\n  font-weight: 700;\n  letter-spacing: 0.07em;\n  text-transform: uppercase;\n  color: var(--accent);\n  background: var(--accent-light);\n  border: 1px solid rgba(46, 125, 107, 0.18);\n  border-radius: 100px;\n  padding: 0.13em 0.65em;\n  line-height: 1.7;\n}\n.rc-meta[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: var(--text-3);\n  margin: 0;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  display: flex;\n  align-items: center;\n  gap: 0.25rem;\n}\n.rc-meta[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  flex-shrink: 0;\n  color: var(--text-3);\n}\n.rc-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  flex-shrink: 0;\n  font-size: 0.78rem;\n  font-weight: 700;\n  padding: 0.5rem 1rem;\n  border-radius: 0.625rem;\n  border: none;\n  background: var(--accent);\n  color: #fff;\n  cursor: pointer;\n  white-space: nowrap;\n  transition:\n    background 0.16s ease,\n    box-shadow 0.16s ease,\n    transform 0.12s ease;\n  line-height: 1;\n  box-shadow: 0 2px 8px rgba(46, 125, 107, 0.3);\n}\n.rc-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n}\n.rc-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--primary);\n  box-shadow: 0 4px 14px rgba(46, 125, 107, 0.38);\n  transform: translateY(-1px);\n}\n.rc-btn[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: translateY(0);\n  box-shadow: none;\n}\n.rc-btn[_ngcontent-%COMP%]:disabled {\n  background: var(--accent-light);\n  color: var(--accent);\n  border: 1px solid rgba(46, 125, 107, 0.2);\n  cursor: default;\n  box-shadow: none;\n}\n@media (max-width: 767px) {\n  .recommendations-section[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n  .rec-cards[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .rec-card[_ngcontent-%COMP%] {\n    padding: 0.75rem 0.875rem;\n    gap: 0.75rem;\n  }\n  .rc-date[_ngcontent-%COMP%] {\n    width: 2.75rem;\n    height: 2.75rem;\n  }\n  .rc-day[_ngcontent-%COMP%] {\n    font-size: 1.1rem;\n  }\n  .rc-btn[_ngcontent-%COMP%] {\n    font-size: 0.72rem;\n    padding: 0.4rem 0.75rem;\n  }\n}\n@media (max-width: 480px) {\n  .rec-header[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n    gap: 0.5rem;\n  }\n}\n.detail-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.55);\n  backdrop-filter: blur(4px);\n  display: flex;\n  justify-content: flex-end;\n  z-index: 1400;\n  animation: _ngcontent-%COMP%_fadeIn 0.2s ease;\n}\n.detail-panel[_ngcontent-%COMP%] {\n  width: 520px;\n  max-width: 95vw;\n  background: var(--card);\n  height: 100%;\n  display: flex;\n  flex-direction: column;\n  box-shadow: -8px 0 40px rgba(0, 0, 0, 0.18);\n  animation: _ngcontent-%COMP%_slideInRight 0.25s ease;\n  overflow: hidden;\n}\n@media (max-width: 600px) {\n  .detail-panel[_ngcontent-%COMP%] {\n    width: 100%;\n    max-width: 100%;\n  }\n}\n@keyframes _ngcontent-%COMP%_slideInRight {\n  from {\n    transform: translateX(40px);\n    opacity: 0;\n  }\n  to {\n    transform: translateX(0);\n    opacity: 1;\n  }\n}\n.detail-breadcrumb[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 20px;\n  background: var(--bg);\n  border-bottom: 1px solid var(--border);\n  flex-shrink: 0;\n}\n.breadcrumb-back[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  background: none;\n  border: none;\n  font-size: 13px;\n  color: var(--accent);\n  font-weight: 600;\n  cursor: pointer;\n  padding: 4px 8px;\n  border-radius: 6px;\n  transition: var(--t);\n}\n.breadcrumb-back[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n}\n.breadcrumb-sep[_ngcontent-%COMP%] {\n  color: var(--text-3);\n  font-size: 14px;\n}\n.breadcrumb-current[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-2);\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  max-width: 260px;\n}\n.detail-header[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  padding: 20px 24px;\n  flex-shrink: 0;\n}\n.detail-header.dh-mission[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #4C1D95,\n      #7C3AED);\n}\n.detail-header.dh-seminar[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #1E3A5F,\n      #2563EB);\n}\n.detail-header.dh-convention[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #14362D,\n      #2E7D6B);\n}\n.dh-top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 10px;\n}\n.dh-top[_ngcontent-%COMP%]   .dh-close[_ngcontent-%COMP%] {\n  margin-left: auto;\n  background: rgba(255, 255, 255, 0.15);\n  border: none;\n  color: white;\n  width: 28px;\n  height: 28px;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  font-size: 14px;\n  transition: var(--t);\n}\n.dh-top[_ngcontent-%COMP%]   .dh-close[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.3);\n}\n.dh-title[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 800;\n  color: white;\n  margin: 0 0 10px;\n  line-height: 1.3;\n}\n.dh-meta-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n  font-size: 12px;\n  color: rgba(255, 255, 255, 0.8);\n}\n.dh-meta-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.dh-meta-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 12px;\n}\n.detail-body[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow-y: auto;\n  padding: 20px 24px;\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.ds-title[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-2);\n  margin: 0 0 8px;\n  display: flex;\n  align-items: center;\n  gap: 7px;\n}\n.ds-title[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 14px;\n}\n.ds-text[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-2);\n  line-height: 1.7;\n  margin: 0;\n}\n.detail-info-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 10px;\n}\n@media (max-width: 400px) {\n  .detail-info-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.dig-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  padding: 10px 12px;\n}\n.dig-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 18px;\n  color: var(--accent);\n  flex-shrink: 0;\n  margin-top: 1px;\n}\n.dig-item[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n.dig-item[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 9px;\n  color: var(--text-3);\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.dig-item[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text);\n  font-weight: 700;\n  word-break: break-word;\n}\n.detail-att-section[_ngcontent-%COMP%], \n.detail-qr-section[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--border);\n  padding-top: 16px;\n}\n.detail-qr-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  align-items: flex-start;\n}\n@media (max-width: 400px) {\n  .detail-qr-wrap[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n}\n.detail-qr-img-box[_ngcontent-%COMP%] {\n  width: 90px;\n  height: 90px;\n  border: 2px solid var(--border);\n  border-radius: 12px;\n  background: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  position: relative;\n  overflow: hidden;\n  cursor: pointer;\n}\n.detail-qr-img-box[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n}\n.detail-qr-img-box[_ngcontent-%COMP%]   .dqr-pending[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n}\n.detail-qr-img-box[_ngcontent-%COMP%]   .dqr-pending[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 28px;\n  color: var(--text-3);\n}\n.detail-qr-img-box[_ngcontent-%COMP%]   .dqr-pending[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 9px;\n  color: var(--text-3);\n}\n.detail-qr-img-box[_ngcontent-%COMP%]   .dqr-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  background: rgba(20, 54, 45, 0.5);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  opacity: 0;\n  transition: var(--t);\n  color: white;\n  font-size: 20px;\n}\n.detail-qr-img-box[_ngcontent-%COMP%]:hover   .dqr-overlay[_ngcontent-%COMP%] {\n  opacity: 1;\n}\n.detail-qr-hint[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.detail-qr-hint[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-2);\n  margin: 0;\n  display: flex;\n  align-items: flex-start;\n  gap: 6px;\n  line-height: 1.5;\n}\n.detail-qr-hint[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  flex-shrink: 0;\n  margin-top: 1px;\n}\n.detail-footer[_ngcontent-%COMP%] {\n  padding: 14px 24px;\n  border-top: 1px solid var(--border);\n  background: var(--bg);\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n  align-items: center;\n  flex-shrink: 0;\n}\n.btn-detail-back[_ngcontent-%COMP%] {\n  background: none;\n  border: 1px solid var(--border);\n  color: var(--text-2);\n  padding: 8px 14px;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  transition: var(--t);\n}\n.btn-detail-back[_ngcontent-%COMP%]:hover {\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.btn-detail-register[_ngcontent-%COMP%] {\n  padding: 8px 18px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  transition: var(--t);\n}\n.btn-detail-register[_ngcontent-%COMP%]:hover {\n  background: var(--primary-h);\n  transform: translateY(-1px);\n}\n.btn-detail-qr[_ngcontent-%COMP%] {\n  padding: 8px 14px;\n  background: var(--accent-light);\n  color: var(--primary);\n  border: 1px solid rgba(46, 125, 107, 0.3);\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  transition: var(--t);\n}\n.btn-detail-qr[_ngcontent-%COMP%]:hover {\n  background: #C7E9DF;\n}\n.btn-detail-receipt[_ngcontent-%COMP%] {\n  padding: 8px 14px;\n  background: #F0FDF4;\n  color: var(--success);\n  border: 1px solid #BBF7D0;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  transition: var(--t);\n}\n.btn-detail-receipt[_ngcontent-%COMP%]:hover {\n  background: #DCFCE7;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    transform: translateY(24px);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.cert-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.75);\n  backdrop-filter: blur(6px);\n  z-index: 2000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 20px;\n  animation: _ngcontent-%COMP%_fadeIn 0.2s ease;\n}\n.cert-modal[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 16px;\n  overflow: hidden;\n  width: 100%;\n  max-width: 780px;\n  max-height: 92vh;\n  overflow-y: auto;\n  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);\n}\n.cert-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 14px 20px;\n  background: #F8FAFC;\n  border-bottom: 1px solid #E2E8F0;\n}\n.cert-actions-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 15px;\n  font-weight: 700;\n  color: #14362D;\n}\n.cert-actions-left[_ngcontent-%COMP%]   .cert-modal-icon[_ngcontent-%COMP%] {\n  font-size: 22px;\n  color: #2E7D6B;\n}\n.cert-actions-right[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\n.ca-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 16px;\n  border-radius: 8px;\n  border: none;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: opacity 0.2s;\n}\n.ca-btn.ca-print[_ngcontent-%COMP%] {\n  background: #14362D;\n  color: white;\n}\n.ca-btn.ca-print[_ngcontent-%COMP%]:hover {\n  opacity: 0.88;\n}\n.ca-btn.ca-close[_ngcontent-%COMP%] {\n  background: #F1F5F9;\n  color: #64748B;\n}\n.ca-btn.ca-close[_ngcontent-%COMP%]:hover {\n  background: #E2E8F0;\n}\n.cert-loading[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  padding: 60px;\n  font-size: 15px;\n  color: #64748B;\n}\n.cert-loading[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n  font-size: 20px;\n}\n.certificate[_ngcontent-%COMP%] {\n  padding: 48px 56px;\n  font-family: "Georgia", serif;\n  background: white;\n  color: #1A1A1A;\n}\n@media (max-width: 600px) {\n  .certificate[_ngcontent-%COMP%] {\n    padding: 32px 24px;\n  }\n}\n.cert-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 20px;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.cert-logo-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.cert-logo-circle[_ngcontent-%COMP%] {\n  width: 56px;\n  height: 56px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      #14362D,\n      #2E7D6B);\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 26px;\n  flex-shrink: 0;\n}\n.cert-org[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  color: #14362D;\n}\n.cert-org-sub[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #64748B;\n  margin-top: 2px;\n}\n.cert-receipt-no[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #94A3B8;\n  font-family: monospace;\n}\n.cert-gold-bar[_ngcontent-%COMP%] {\n  height: 4px;\n  background:\n    linear-gradient(\n      90deg,\n      #B8960C,\n      #F2C94C,\n      #B8960C);\n  border-radius: 2px;\n  margin: 20px 0;\n}\n.cert-body[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 20px 0;\n}\n.cert-presents[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #64748B;\n  margin-bottom: 8px;\n  letter-spacing: 0.5px;\n}\n.cert-name[_ngcontent-%COMP%] {\n  font-size: 36px;\n  font-weight: 700;\n  color: #14362D;\n  border-bottom: 2px solid #B8960C;\n  display: inline-block;\n  padding-bottom: 4px;\n  margin-bottom: 16px;\n}\n@media (max-width: 600px) {\n  .cert-name[_ngcontent-%COMP%] {\n    font-size: 28px;\n  }\n}\n.cert-event-title[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 700;\n  color: #0F172A;\n  margin-bottom: 14px;\n  line-height: 1.3;\n}\n@media (max-width: 600px) {\n  .cert-event-title[_ngcontent-%COMP%] {\n    font-size: 18px;\n  }\n}\n.cert-event-meta[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  gap: 20px;\n  flex-wrap: wrap;\n  font-size: 13px;\n  color: #475569;\n  margin-bottom: 24px;\n}\n.cert-event-meta[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.cert-event-meta[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #2E7D6B;\n}\n.cert-cpd-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 20px;\n  background:\n    linear-gradient(\n      135deg,\n      #14362D,\n      #2E7D6B);\n  color: white;\n  padding: 18px 28px;\n  border-radius: 16px;\n  margin-bottom: 24px;\n  text-align: left;\n}\n.cpd-badge-circle[_ngcontent-%COMP%] {\n  width: 72px;\n  height: 72px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.2);\n  border: 3px solid rgba(255, 255, 255, 0.4);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.cpd-badge-circle[_ngcontent-%COMP%]   .cpd-num[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 800;\n  line-height: 1;\n}\n.cpd-badge-circle[_ngcontent-%COMP%]   .cpd-lbl[_ngcontent-%COMP%] {\n  font-size: 9px;\n  text-align: center;\n  opacity: 0.85;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.cpd-badge-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 14px;\n  font-weight: 700;\n  margin-bottom: 4px;\n}\n.cpd-badge-text[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  opacity: 0.8;\n}\n.cert-attendance[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 16px;\n  font-size: 13px;\n  color: #475569;\n  margin-bottom: 8px;\n}\n.cert-attendance[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #2E7D6B;\n  margin-right: 4px;\n}\n.cert-attendance[_ngcontent-%COMP%]   .ca-sep[_ngcontent-%COMP%] {\n  color: #CBD5E1;\n}\n.cert-foot[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  padding: 24px 0 0;\n}\n.cf-sig[_ngcontent-%COMP%] {\n  text-align: center;\n  flex: 1;\n}\n.cf-sig-line[_ngcontent-%COMP%] {\n  height: 1px;\n  background: #0F172A;\n  width: 160px;\n  margin: 0 auto 8px;\n}\n.cf-sig-name[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  color: #0F172A;\n}\n.cf-sig-title[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #64748B;\n}\n.cf-seal[_ngcontent-%COMP%] {\n  text-align: center;\n  flex: 0 0 auto;\n  padding: 0 24px;\n}\n.cf-seal-circle[_ngcontent-%COMP%] {\n  width: 80px;\n  height: 80px;\n  border-radius: 50%;\n  border: 3px double #B8960C;\n  color: #B8960C;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 2px;\n}\n.cf-seal-circle[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 22px;\n}\n.cf-seal-circle[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 8px;\n  font-weight: 700;\n  letter-spacing: 0.5px;\n  text-align: center;\n}\n.cert-footnote[_ngcontent-%COMP%] {\n  text-align: center;\n  font-size: 10px;\n  color: #94A3B8;\n  margin-top: 24px;\n  border-top: 1px solid #E2E8F0;\n  padding-top: 12px;\n}\n.btn-waitlist[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 16px;\n  background:\n    linear-gradient(\n      135deg,\n      #7C3AED,\n      #A855F7);\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: 200ms ease;\n}\n.btn-waitlist[_ngcontent-%COMP%]:hover {\n  opacity: 0.85;\n  transform: translateY(-1px);\n}\n.btn-on-waitlist[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #D97706,\n      #F59E0B);\n}\n.full-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 6px 12px;\n  background: #FEF2F2;\n  border: 1px solid #FECACA;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--danger);\n}\n@media print {\n  body[_ngcontent-%COMP%]    > *[_ngcontent-%COMP%]:not(app-root) {\n    display: none !important;\n  }\n  .no-print[_ngcontent-%COMP%] {\n    display: none !important;\n  }\n  .cert-overlay[_ngcontent-%COMP%] {\n    position: static;\n    background: none;\n    padding: 0;\n  }\n  .cert-modal[_ngcontent-%COMP%] {\n    box-shadow: none;\n    max-height: none;\n    border-radius: 0;\n  }\n  .certificate[_ngcontent-%COMP%] {\n    padding: 20px 30px;\n  }\n  @page {\n    size: A4 landscape;\n    margin: 10mm;\n  }\n}\n.hub-header[_ngcontent-%COMP%] {\n  margin-bottom: 0;\n}\n.hub-header[_ngcontent-%COMP%]   .hub-title-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  flex-wrap: wrap;\n}\n.hub-header[_ngcontent-%COMP%]   .hub-title-row[_ngcontent-%COMP%]   .hub-view-toggle[_ngcontent-%COMP%] {\n  margin-left: auto;\n  display: flex;\n  gap: 4px;\n  background: var(--card, #fff);\n  border: 1px solid var(--border, #e2e8e6);\n  border-radius: 10px;\n  padding: 4px;\n}\n.hub-header[_ngcontent-%COMP%]   .hub-title-row[_ngcontent-%COMP%]   .hub-view-toggle[_ngcontent-%COMP%]   .hvt-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 6px 14px;\n  border-radius: 7px;\n  border: none;\n  background: transparent;\n  color: var(--text-2, #4b5c55);\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.hub-header[_ngcontent-%COMP%]   .hub-title-row[_ngcontent-%COMP%]   .hub-view-toggle[_ngcontent-%COMP%]   .hvt-btn.active[_ngcontent-%COMP%] {\n  background: var(--accent-light, #e8f5f0);\n  color: var(--primary, #14362d);\n  border: 1.5px solid var(--accent, #2e7d6b);\n}\n.hub-header[_ngcontent-%COMP%]   .hub-title-row[_ngcontent-%COMP%]   .hub-view-toggle[_ngcontent-%COMP%]   .hvt-btn[_ngcontent-%COMP%]:hover:not(.active) {\n  background: var(--accent-light, #e8f5f0);\n}\n.pill-seminar[_ngcontent-%COMP%] {\n  background: rgba(37, 99, 235, 0.18);\n  color: rgb(19.4285714286, 79.6571428571, 211.7714285714);\n  border: 1px solid rgba(37, 99, 235, 0.35);\n  font-weight: 800;\n}\n.pill-convention[_ngcontent-%COMP%] {\n  background: rgba(124, 58, 237, 0.18);\n  color: rgb(99.3153488372, 21.2818604651, 232.9181395349);\n  border: 1px solid rgba(124, 58, 237, 0.35);\n  font-weight: 800;\n}\n.pill-webinar[_ngcontent-%COMP%] {\n  background: rgba(8, 145, 178, 0.18);\n  color: rgb(6.2451612903, 113.1935483871, 138.9548387097);\n  border: 1px solid rgba(8, 145, 178, 0.35);\n  font-weight: 800;\n}\n.pill-medical-mission[_ngcontent-%COMP%] {\n  background: rgba(190, 24, 93, 0.18);\n  color: rgb(153.7757009346, 19.4242990654, 75.2691588785);\n  border: 1px solid rgba(190, 24, 93, 0.35);\n  font-weight: 800;\n}\n.pill-workshop[_ngcontent-%COMP%] {\n  background: rgba(217, 119, 6, 0.18);\n  color: rgb(177.2977578475, 97.2278026906, 4.9022421525);\n  border: 1px solid rgba(217, 119, 6, 0.35);\n  font-weight: 800;\n}\n.strip-seminar[_ngcontent-%COMP%] {\n  background: #2563eb;\n}\n.strip-convention[_ngcontent-%COMP%] {\n  background: #7c3aed;\n}\n.strip-webinar[_ngcontent-%COMP%] {\n  background: #0891b2;\n}\n.strip-medical-mission[_ngcontent-%COMP%] {\n  background: #be185d;\n}\n.strip-workshop[_ngcontent-%COMP%] {\n  background: #d97706;\n}\n.cal-root[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 340px;\n  gap: 20px;\n  margin-top: 20px;\n  align-items: start;\n}\n@media (max-width: 960px) {\n  .cal-root[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.cal-panel[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 18px;\n  border: 1px solid var(--border, #e2e8e6);\n  padding: 22px 20px 16px;\n  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(255, 255, 255, 0.9) inset;\n}\n.cal-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 18px;\n}\n.cal-head-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.cal-month-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  gap: 6px;\n}\n.cal-month-name[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--primary, #14362d);\n  letter-spacing: -0.3px;\n}\n.cal-year[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-3, #7b9085);\n}\n.cal-nav-btn[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border-radius: 10px;\n  border: 1.5px solid var(--border, #e2e8e6);\n  background: #fff;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--text-2, #4b5c55);\n  font-size: 13px;\n  transition: all 0.18s;\n}\n.cal-nav-btn[_ngcontent-%COMP%]:hover {\n  background: var(--primary, #14362d);\n  border-color: var(--primary, #14362d);\n  color: #fff;\n  box-shadow: 0 2px 8px rgba(20, 54, 45, 0.2);\n}\n.cal-head-right[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.cal-event-tally[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--text-3, #7b9085);\n  background: #f4f7f6;\n  padding: 5px 10px;\n  border-radius: 20px;\n  border: 1px solid var(--border, #e2e8e6);\n}\n.cal-event-tally[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent, #2e7d6b);\n}\n.cal-today-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  padding: 6px 14px;\n  border-radius: 10px;\n  border: 1.5px solid var(--accent, #2e7d6b);\n  background: transparent;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--accent, #2e7d6b);\n  cursor: pointer;\n  transition: all 0.18s;\n}\n.cal-today-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 10px;\n}\n.cal-today-btn[_ngcontent-%COMP%]:hover {\n  background: var(--primary, #14362d);\n  border-color: var(--primary, #14362d);\n  color: #fff;\n  box-shadow: 0 2px 8px rgba(20, 54, 45, 0.22);\n}\n.cal-weekdays[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(7, 1fr);\n  margin-bottom: 6px;\n  border-bottom: 1px solid var(--border, #e2e8e6);\n  padding-bottom: 8px;\n}\n.cal-wd[_ngcontent-%COMP%] {\n  text-align: center;\n  font-size: 10px;\n  font-weight: 800;\n  color: var(--text-3, #7b9085);\n  letter-spacing: 0.6px;\n  text-transform: uppercase;\n  padding: 2px 0;\n}\n.cal-wd.cal-wd-weekend[_ngcontent-%COMP%] {\n  color: #cbd5e1;\n}\n.cal-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(7, 1fr);\n  gap: 4px;\n}\n.cal-cell[_ngcontent-%COMP%] {\n  min-height: 92px;\n  border-radius: 10px;\n  padding: 8px 5px 6px;\n  cursor: pointer;\n  transition:\n    background 0.14s,\n    box-shadow 0.14s,\n    transform 0.1s;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 3px;\n  position: relative;\n  border: 1.5px solid transparent;\n}\n.cal-cell[_ngcontent-%COMP%]:hover:not(.cal-other) {\n  background: var(--accent-light, #e8f5f0);\n  border-color: #c8e6de;\n  transform: translateY(-1px);\n  box-shadow: 0 3px 10px rgba(20, 54, 45, 0.08);\n}\n.cal-cell.cal-other[_ngcontent-%COMP%] {\n  opacity: 0.28;\n  cursor: default;\n  pointer-events: none;\n}\n.cal-cell.cal-weekend[_ngcontent-%COMP%]:not(.cal-today):not(.cal-selected) {\n  background: #fafbfc;\n}\n.cal-cell.cal-today[_ngcontent-%COMP%] {\n  background: var(--accent-light, #e8f5f0);\n  border-color: var(--accent, #2e7d6b);\n  border-width: 2px;\n  box-shadow: 0 3px 12px rgba(46, 125, 107, 0.2);\n}\n.cal-cell.cal-today[_ngcontent-%COMP%]   .cal-day-num[_ngcontent-%COMP%] {\n  color: var(--primary, #14362d);\n  font-weight: 900;\n}\n.cal-cell.cal-today[_ngcontent-%COMP%]   .cal-pill[_ngcontent-%COMP%] {\n  opacity: 1;\n}\n.cal-cell.cal-selected[_ngcontent-%COMP%]:not(.cal-today) {\n  background: var(--accent-light, #e8f5f0);\n  border-color: var(--accent, #2e7d6b);\n  box-shadow: 0 2px 10px rgba(46, 125, 107, 0.15);\n}\n.cal-cell.cal-selected[_ngcontent-%COMP%]:not(.cal-today)   .cal-day-num[_ngcontent-%COMP%] {\n  color: var(--primary, #14362d);\n  font-weight: 800;\n}\n.cal-cell.cal-has-ev[_ngcontent-%COMP%]   .cal-day-num[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: var(--primary, #14362d);\n}\n.cal-day-num[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--text, #0f2018);\n  line-height: 1;\n  margin-bottom: 3px;\n}\n.cal-pills[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  width: 100%;\n  align-items: center;\n}\n.cal-pill[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  padding: 2px 6px;\n  border-radius: 20px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  max-width: 94%;\n  width: 94%;\n  text-align: center;\n  letter-spacing: 0.2px;\n  text-transform: uppercase;\n  line-height: 1.3;\n}\n.cal-pill-more[_ngcontent-%COMP%] {\n  font-size: 9px;\n  font-weight: 700;\n  color: var(--text-3, #7b9085);\n  background: #f1f5f9;\n  border-radius: 20px;\n  padding: 2px 6px;\n  border: 1px solid #e2e8f0;\n}\n.cal-legend[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-wrap: wrap;\n  margin-top: 14px;\n  padding-top: 12px;\n  border-top: 1px solid var(--border, #e2e8e6);\n}\n.cal-leg-label[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 600;\n  color: var(--text-3, #7b9085);\n  margin-right: 2px;\n}\n.cal-leg-chip[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  padding: 3px 10px;\n  border-radius: 20px;\n  letter-spacing: 0.3px;\n  text-transform: uppercase;\n  cursor: default;\n}\n.cal-agenda[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 18px;\n  border: 1px solid var(--border, #e2e8e6);\n  padding: 20px;\n  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);\n  min-height: 420px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.cal-agenda-empty[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  gap: 4px;\n  padding: 24px 16px;\n}\n.cal-ae-icon[_ngcontent-%COMP%] {\n  width: 54px;\n  height: 54px;\n  border-radius: 16px;\n  background: var(--accent-light, #e8f5f0);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: var(--accent, #2e7d6b);\n  margin-bottom: 8px;\n}\n.cal-ae-title[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 700;\n  color: var(--text, #0f2018);\n  margin: 0;\n}\n.cal-ae-sub[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-3, #7b9085);\n  margin: 0;\n}\n.cal-month-summary[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0;\n  margin-top: 20px;\n  background: #f4f7f6;\n  border-radius: 12px;\n  border: 1px solid var(--border, #e2e8e6);\n  overflow: hidden;\n}\n.cal-ms-item[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 10px 8px;\n}\n.cal-ms-sep[_ngcontent-%COMP%] {\n  width: 1px;\n  height: 36px;\n  background: var(--border, #e2e8e6);\n}\n.cal-ms-num[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n  font-weight: 800;\n  color: var(--primary, #14362d);\n  line-height: 1;\n}\n.cal-ms-num.reg[_ngcontent-%COMP%] {\n  color: #2563eb;\n}\n.cal-ms-num.cpd[_ngcontent-%COMP%] {\n  color: var(--accent, #2e7d6b);\n}\n.cal-ms-lbl[_ngcontent-%COMP%] {\n  font-size: 9px;\n  font-weight: 600;\n  color: var(--text-3, #7b9085);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  margin-top: 2px;\n}\n.cal-agenda-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 12px 16px;\n  background: var(--accent-light, #e8f5f0);\n  border: 1.5px solid #c8e6de;\n  border-radius: 12px;\n  color: var(--text, #0f2018);\n}\n.cal-ah-date[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.cal-ah-num[_ngcontent-%COMP%] {\n  font-size: 2.2rem;\n  font-weight: 900;\n  line-height: 1;\n  color: var(--primary, #14362d);\n}\n.cal-ah-weekday[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text, #0f2018);\n}\n.cal-ah-month[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 11px;\n  color: var(--text-2, #4b5c55);\n}\n.cal-ah-count[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  background: rgba(46, 125, 107, 0.12);\n  padding: 4px 10px;\n  border-radius: 20px;\n  border: 1px solid rgba(46, 125, 107, 0.25);\n  color: var(--primary, #14362d);\n}\n.cal-agenda-none[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 32px;\n  color: var(--text-3, #7b9085);\n}\n.cal-agenda-none[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 28px;\n  opacity: 0.4;\n  margin-bottom: 8px;\n}\n.cal-agenda-none[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  margin: 0;\n}\n.cal-agenda-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.cal-ag-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: stretch;\n  border-radius: 12px;\n  border: 1.5px solid var(--border, #e2e8e6);\n  background: #fff;\n  cursor: pointer;\n  overflow: hidden;\n  transition:\n    box-shadow 0.18s,\n    transform 0.14s,\n    border-color 0.14s;\n}\n.cal-ag-card[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 4px 16px rgba(20, 54, 45, 0.1);\n  transform: translateX(2px);\n  border-color: #c8e6de;\n}\n.cal-ag-card.ag-registered[_ngcontent-%COMP%] {\n  border-color: var(--accent, #2e7d6b);\n  background: #fafffe;\n}\n.ag-strip[_ngcontent-%COMP%] {\n  width: 4px;\n  flex-shrink: 0;\n  background: var(--text-3, #cbd5e1);\n}\n.ag-body[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 13px 13px 11px;\n  min-width: 0;\n}\n.ag-top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin-bottom: 7px;\n  flex-wrap: wrap;\n}\n.ag-type-pill[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  padding: 3px 8px;\n  border-radius: 20px;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.ag-status[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 3px;\n  font-size: 10px;\n  font-weight: 700;\n  padding: 3px 8px;\n  border-radius: 20px;\n}\n.ag-status.astat-upcoming[_ngcontent-%COMP%] {\n  background: #eff6ff;\n  color: #2563eb;\n}\n.ag-status.astat-ongoing[_ngcontent-%COMP%] {\n  background: #f0fdf4;\n  color: #16a34a;\n}\n.ag-status.astat-completed[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  color: #64748b;\n}\n.ag-status[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 9px;\n}\n.ag-reg-badge[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 3px;\n  font-size: 10px;\n  font-weight: 700;\n  padding: 3px 8px;\n  border-radius: 20px;\n  background: #e8f5f0;\n  color: #15803d;\n}\n.ag-reg-badge[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 9px;\n}\n.ag-title[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text, #0f2018);\n  margin: 0 0 6px;\n  line-height: 1.35;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.ag-meta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 12px;\n  color: var(--text-2, #4b5c55);\n  margin-bottom: 8px;\n  flex-wrap: wrap;\n}\n.ag-meta-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 3px;\n}\n.ag-meta-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 10px;\n}\n.ag-meta-sep[_ngcontent-%COMP%] {\n  color: #cbd5e1;\n  font-size: 10px;\n}\n.ag-footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-wrap: wrap;\n}\n.ag-cpd[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--primary, #14362d);\n  background: #f0faf5;\n  padding: 3px 9px;\n  border-radius: 20px;\n}\n.ag-cpd[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 10px;\n}\n.ag-att[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 11px;\n  font-weight: 700;\n  padding: 3px 9px;\n  border-radius: 20px;\n}\n.ag-att.checked-in[_ngcontent-%COMP%] {\n  background: #fffbeb;\n  color: #d97706;\n}\n.ag-att.completed[_ngcontent-%COMP%] {\n  background: #f0fdf4;\n  color: #16a34a;\n}\n.ag-att[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 10px;\n}\n.ag-caret[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  padding: 0 12px;\n  color: #cbd5e1;\n  font-size: 11px;\n  transition: color 0.15s;\n}\n.cal-ag-card[_ngcontent-%COMP%]:hover   .ag-caret[_ngcontent-%COMP%] {\n  color: var(--accent, #2e7d6b);\n}\n.card-qr-scan-cta[_ngcontent-%COMP%] {\n  margin: 8px 0 4px;\n}\n.card-qr-scan-cta[_ngcontent-%COMP%]   .btn-scan-qr[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 10px;\n  background:\n    linear-gradient(\n      135deg,\n      #14362d 0%,\n      #1a5c49 100%);\n  color: white;\n  border: none;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.card-qr-scan-cta[_ngcontent-%COMP%]   .btn-scan-qr[_ngcontent-%COMP%]:hover {\n  opacity: 0.88;\n  transform: translateY(-1px);\n}\n.card-qr-scan-cta[_ngcontent-%COMP%]   .btn-scan-qr[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n.event-qr-card-member[_ngcontent-%COMP%] {\n  margin-top: 20px;\n  background: #fff;\n  border: 1.5px solid #d4e9e0;\n  border-radius: 18px;\n  overflow: hidden;\n  box-shadow: 0 4px 18px rgba(20, 54, 45, 0.07);\n  transition: box-shadow 0.3s;\n}\n.event-qr-card-member[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 8px 28px rgba(20, 54, 45, 0.13);\n}\n.eqcm-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 16px 18px 14px;\n  background:\n    linear-gradient(\n      135deg,\n      #f0faf5 0%,\n      #e4f4ed 100%);\n  border-bottom: 1px solid #d4e9e0;\n}\n.eqcm-header[_ngcontent-%COMP%]   .eqcm-header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  flex: 1;\n}\n.eqcm-header[_ngcontent-%COMP%]   .eqcm-icon[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  background:\n    linear-gradient(\n      135deg,\n      #14362d,\n      #2e7d6b);\n  border-radius: 11px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: white;\n  font-size: 18px;\n  flex-shrink: 0;\n  box-shadow: 0 3px 10px rgba(20, 54, 45, 0.25);\n}\n.eqcm-header[_ngcontent-%COMP%]   .eqcm-title[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 800;\n  color: #0f2018;\n  margin: 0 0 3px;\n}\n.eqcm-header[_ngcontent-%COMP%]   .eqcm-sub[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #4b5c55;\n  margin: 0;\n  line-height: 1.4;\n}\n.eqcm-status-pill[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  padding: 5px 11px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 700;\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.eqcm-status-pill.pill-pending[_ngcontent-%COMP%] {\n  background: #fef3c7;\n  color: #92400e;\n  border: 1px solid #fde68a;\n}\n.eqcm-status-pill.pill-registered[_ngcontent-%COMP%] {\n  background: #eff6ff;\n  color: #1d4ed8;\n  border: 1px solid #bfdbfe;\n}\n.eqcm-status-pill.pill-checkin[_ngcontent-%COMP%] {\n  background: #f0fdf4;\n  color: #15803d;\n  border: 1px solid #86efac;\n}\n.eqcm-status-pill.pill-done[_ngcontent-%COMP%] {\n  background: #f0fdf4;\n  color: #15803d;\n  border: 1px solid #86efac;\n}\n.eqcm-body[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 160px 1fr;\n  gap: 0;\n  min-height: 220px;\n}\n@media (max-width: 500px) {\n  .eqcm-body[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.eqcm-qr-box[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      160deg,\n      #0e2a23 0%,\n      #14362d 100%);\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 10px;\n}\n.eqcm-qr-box[_ngcontent-%COMP%]   .eqcm-qr-label-top[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  color: #5ee8b8;\n  letter-spacing: 0.8px;\n  text-transform: uppercase;\n}\n.eqcm-qr-box[_ngcontent-%COMP%]   .eqcm-qr-img-wrap[_ngcontent-%COMP%] {\n  position: relative;\n  width: 120px;\n  height: 120px;\n  border-radius: 12px;\n  overflow: hidden;\n  border: 3px solid rgba(255, 255, 255, 0.2);\n}\n.eqcm-qr-box[_ngcontent-%COMP%]   .eqcm-qr-img-wrap[_ngcontent-%COMP%]   .eqcm-qr-img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  background: white;\n  border-radius: 9px;\n}\n.eqcm-qr-box[_ngcontent-%COMP%]   .eqcm-qr-img-wrap[_ngcontent-%COMP%]   .eqcm-qr-hover-overlay[_ngcontent-%COMP%] {\n  display: none;\n  opacity: 0;\n  transition: opacity 0.25s ease;\n  border-radius: 9px;\n  color: white;\n}\n.eqcm-qr-box[_ngcontent-%COMP%]   .eqcm-qr-img-wrap[_ngcontent-%COMP%]   .eqcm-qr-hover-overlay[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 22px;\n  color: #5ee8b8;\n}\n.eqcm-qr-box[_ngcontent-%COMP%]   .eqcm-qr-img-wrap[_ngcontent-%COMP%]   .eqcm-qr-hover-overlay[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  color: #5ee8b8;\n}\n.eqcm-qr-box[_ngcontent-%COMP%]   .eqcm-save-qr-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 6px 14px;\n  background: rgba(255, 255, 255, 0.12);\n  border: 1px solid rgba(255, 255, 255, 0.25);\n  border-radius: 8px;\n  color: #5ee8b8;\n  font-size: 12px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: background 0.18s;\n  width: 100%;\n}\n.eqcm-qr-box[_ngcontent-%COMP%]   .eqcm-save-qr-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.2);\n}\n.eqcm-qr-box[_ngcontent-%COMP%]   .eqcm-save-qr-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 13px;\n}\n.eqcm-qr-box[_ngcontent-%COMP%]   .eqcm-qr-caption[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: rgba(255, 255, 255, 0.6);\n  text-align: center;\n  margin: 0;\n  line-height: 1.4;\n}\n.eqcm-qr-box[_ngcontent-%COMP%]   .eqcm-qr-caption[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #5ee8b8;\n  margin-right: 3px;\n}\n.eqcm-qr-box[_ngcontent-%COMP%]   .eqcm-qr-caption[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.9);\n}\n.eqcm-qr-box.eqcm-qr-pending[_ngcontent-%COMP%] {\n  justify-content: center;\n}\n.eqcm-qr-box.eqcm-qr-pending[_ngcontent-%COMP%]   .eqcm-qr-placeholder[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  color: rgba(255, 255, 255, 0.4);\n}\n.eqcm-qr-box.eqcm-qr-pending[_ngcontent-%COMP%]   .eqcm-qr-placeholder[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 32px;\n}\n.eqcm-qr-box.eqcm-qr-pending[_ngcontent-%COMP%]   .eqcm-qr-placeholder[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 11px;\n}\n.eqcm-scanner-side[_ngcontent-%COMP%] {\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  background: #fafdfb;\n}\n.eqcm-scanner-side[_ngcontent-%COMP%]   .eqcm-instructions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.eqcm-scanner-side[_ngcontent-%COMP%]   .eqcm-step[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  font-size: 12px;\n  color: #4b5c55;\n  line-height: 1.4;\n}\n.eqcm-scanner-side[_ngcontent-%COMP%]   .eqcm-step[_ngcontent-%COMP%]   .step-num[_ngcontent-%COMP%] {\n  min-width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      #14362d,\n      #2e7d6b);\n  color: white;\n  font-size: 11px;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.eqcm-scanner-side[_ngcontent-%COMP%]   .eqcm-step[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #14362d;\n}\n.eqcm-scanner-side[_ngcontent-%COMP%]   .eqcm-scan-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 11px;\n  background:\n    linear-gradient(\n      135deg,\n      #14362d 0%,\n      #1a5c49 100%);\n  color: white;\n  border: none;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.22s;\n  letter-spacing: 0.3px;\n  box-shadow: 0 3px 12px rgba(20, 54, 45, 0.25);\n}\n.eqcm-scanner-side[_ngcontent-%COMP%]   .eqcm-scan-btn[_ngcontent-%COMP%]:hover {\n  background:\n    linear-gradient(\n      135deg,\n      #0e2a23 0%,\n      #14362d 100%);\n  transform: translateY(-2px);\n  box-shadow: 0 6px 18px rgba(20, 54, 45, 0.35);\n}\n.eqcm-scanner-side[_ngcontent-%COMP%]   .eqcm-scan-btn[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}\n.eqcm-scanner-side[_ngcontent-%COMP%]   .eqcm-scan-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n.eqcm-steps-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  padding: 14px 18px;\n  border-top: 1px solid #e8f2ed;\n  background: #f8fbf9;\n  gap: 0;\n}\n.eqcm-steps-row[_ngcontent-%COMP%]   .eqcm-step-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex: 1;\n}\n.eqcm-steps-row[_ngcontent-%COMP%]   .eqcm-step-item.step-done[_ngcontent-%COMP%]   .eqcm-step-dot[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #14362d,\n      #2e7d6b);\n  color: white;\n  border-color: #14362d;\n}\n.eqcm-steps-row[_ngcontent-%COMP%]   .eqcm-step-item[_ngcontent-%COMP%]   .eqcm-step-dot[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  border: 2px solid #d4e9e0;\n  background: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #7b9085;\n  font-size: 14px;\n  flex-shrink: 0;\n  transition: all 0.2s;\n}\n.eqcm-steps-row[_ngcontent-%COMP%]   .eqcm-step-item[_ngcontent-%COMP%]   .eqcm-step-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n}\n.eqcm-steps-row[_ngcontent-%COMP%]   .eqcm-step-item[_ngcontent-%COMP%]   .eqcm-step-info[_ngcontent-%COMP%]   .eqcm-step-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n  color: #0f2018;\n}\n.eqcm-steps-row[_ngcontent-%COMP%]   .eqcm-step-item[_ngcontent-%COMP%]   .eqcm-step-info[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: #7b9085;\n}\n.eqcm-steps-row[_ngcontent-%COMP%]   .eqcm-step-item[_ngcontent-%COMP%]   .eqcm-step-info[_ngcontent-%COMP%]   .step-pending[_ngcontent-%COMP%] {\n  color: #b0c4bb;\n  font-style: italic;\n}\n.eqcm-steps-row[_ngcontent-%COMP%]   .eqcm-step-line[_ngcontent-%COMP%] {\n  flex: 0 0 24px;\n  height: 2px;\n  background: #d4e9e0;\n  margin: 0 4px;\n  border-radius: 2px;\n}\n.eqcm-steps-row[_ngcontent-%COMP%]   .eqcm-step-line.line-done[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #14362d,\n      #2e7d6b);\n}\n.detail-att-complete[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px;\n  background: #f0fdf4;\n  border: 1.5px solid #86efac;\n  border-radius: 12px;\n  margin-top: 14px;\n  color: #15803d;\n}\n.detail-att-complete[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 24px;\n  flex-shrink: 0;\n}\n.detail-att-complete[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.detail-att-complete[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 14px;\n  font-weight: 700;\n}\n.detail-att-complete[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #16a34a;\n}\n.detail-att-complete[_ngcontent-%COMP%]   .btn-certificate-detail[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  padding: 6px 12px;\n  background: #16a34a;\n  color: white;\n  border: none;\n  border-radius: 7px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.detail-att-complete[_ngcontent-%COMP%]   .btn-certificate-detail[_ngcontent-%COMP%]:hover {\n  background: #15803d;\n}\n.btn-detail-scan[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  padding: 10px 18px;\n  background:\n    linear-gradient(\n      135deg,\n      #14362d,\n      #2e7d6b);\n  color: white;\n  border: none;\n  border-radius: 9px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.btn-detail-scan[_ngcontent-%COMP%]:hover {\n  opacity: 0.88;\n}\n.btn-detail-scan[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 15px;\n}\n.member-scan-section[_ngcontent-%COMP%] {\n  margin-top: 16px;\n}\n.member-scanner-card[_ngcontent-%COMP%] {\n  background: #0e2a23;\n  border-radius: 14px;\n  overflow: hidden;\n}\n.member-scanner-card[_ngcontent-%COMP%]   .msc-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 14px;\n  background: rgba(255, 255, 255, 0.07);\n  color: white;\n  font-size: 13px;\n  font-weight: 700;\n}\n.member-scanner-card[_ngcontent-%COMP%]   .msc-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 15px;\n  color: #5ee8b8;\n}\n.member-scanner-card[_ngcontent-%COMP%]   .msc-header[_ngcontent-%COMP%]   .msc-close[_ngcontent-%COMP%] {\n  margin-left: auto;\n  width: 28px;\n  height: 28px;\n  border-radius: 6px;\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  background: transparent;\n  color: white;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 12px;\n}\n.member-scanner-card[_ngcontent-%COMP%]   .msc-header[_ngcontent-%COMP%]   .msc-close[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.15);\n}\n.member-scanner-card[_ngcontent-%COMP%]   .msc-status-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  padding: 6px 14px;\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.7);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.08);\n}\n.member-scanner-card[_ngcontent-%COMP%]   .msc-status-bar[_ngcontent-%COMP%]   .msc-dot[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n}\n.member-scanner-card[_ngcontent-%COMP%]   .msc-status-bar[_ngcontent-%COMP%]   .msc-dot.dot-live[_ngcontent-%COMP%] {\n  background: #5ee8b8;\n  animation: _ngcontent-%COMP%_pulse-green 1.5s infinite;\n}\n.member-scanner-card[_ngcontent-%COMP%]   .msc-status-bar[_ngcontent-%COMP%]   .msc-dot.dot-off[_ngcontent-%COMP%] {\n  background: #ef4444;\n}\n.member-scanner-card[_ngcontent-%COMP%]   .eqcm-direct-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 9px;\n  margin-top: 8px;\n  background: rgba(94, 232, 184, 0.12);\n  color: #5ee8b8;\n  border: 1px solid rgba(94, 232, 184, 0.35);\n  border-radius: 10px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s;\n  letter-spacing: 0.3px;\n}\n.member-scanner-card[_ngcontent-%COMP%]   .eqcm-direct-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(94, 232, 184, 0.22);\n  border-color: #5ee8b8;\n}\n.member-scanner-card[_ngcontent-%COMP%]   .eqcm-direct-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n.member-scanner-card[_ngcontent-%COMP%]   .msc-tabs[_ngcontent-%COMP%] {\n  display: flex;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.12);\n}\n.member-scanner-card[_ngcontent-%COMP%]   .msc-tab[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 10px 0;\n  background: transparent;\n  border: none;\n  color: rgba(255, 255, 255, 0.5);\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: color 0.15s, border-bottom 0.15s;\n  border-bottom: 2px solid transparent;\n}\n.member-scanner-card[_ngcontent-%COMP%]   .msc-tab[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 13px;\n}\n.member-scanner-card[_ngcontent-%COMP%]   .msc-tab.active[_ngcontent-%COMP%] {\n  color: #5ee8b8;\n  border-bottom-color: #5ee8b8;\n}\n.member-scanner-card[_ngcontent-%COMP%]   .msc-tab[_ngcontent-%COMP%]:hover:not(.active) {\n  color: rgba(255, 255, 255, 0.8);\n}\n.member-scanner-card[_ngcontent-%COMP%]   .msc-viewport[_ngcontent-%COMP%] {\n  position: relative;\n  background: black;\n  min-height: 220px;\n}\n.member-scanner-card[_ngcontent-%COMP%]   .msc-viewport[_ngcontent-%COMP%]   #member-qr-reader[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 200px;\n}\n.member-scanner-card[_ngcontent-%COMP%]   .msc-viewport[_ngcontent-%COMP%]   .msc-corners[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n}\n.member-scanner-card[_ngcontent-%COMP%]   .msc-viewport[_ngcontent-%COMP%]   .msc-corners[_ngcontent-%COMP%]   .msc-corner[_ngcontent-%COMP%] {\n  position: absolute;\n  width: 20px;\n  height: 20px;\n  border-color: #5ee8b8;\n  border-style: solid;\n}\n.member-scanner-card[_ngcontent-%COMP%]   .msc-viewport[_ngcontent-%COMP%]   .msc-corners[_ngcontent-%COMP%]   .msc-corner.tl[_ngcontent-%COMP%] {\n  top: 12px;\n  left: 12px;\n  border-width: 3px 0 0 3px;\n  border-radius: 3px 0 0 0;\n}\n.member-scanner-card[_ngcontent-%COMP%]   .msc-viewport[_ngcontent-%COMP%]   .msc-corners[_ngcontent-%COMP%]   .msc-corner.tr[_ngcontent-%COMP%] {\n  top: 12px;\n  right: 12px;\n  border-width: 3px 3px 0 0;\n  border-radius: 0 3px 0 0;\n}\n.member-scanner-card[_ngcontent-%COMP%]   .msc-viewport[_ngcontent-%COMP%]   .msc-corners[_ngcontent-%COMP%]   .msc-corner.bl[_ngcontent-%COMP%] {\n  bottom: 12px;\n  left: 12px;\n  border-width: 0 0 3px 3px;\n  border-radius: 0 0 0 3px;\n}\n.member-scanner-card[_ngcontent-%COMP%]   .msc-viewport[_ngcontent-%COMP%]   .msc-corners[_ngcontent-%COMP%]   .msc-corner.br[_ngcontent-%COMP%] {\n  bottom: 12px;\n  right: 12px;\n  border-width: 0 3px 3px 0;\n  border-radius: 0 0 3px 0;\n}\n.member-scanner-card[_ngcontent-%COMP%]   .msc-upload-area[_ngcontent-%COMP%] {\n  padding: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.member-scanner-card[_ngcontent-%COMP%]   .msc-upload-label[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  width: 100%;\n  min-height: 120px;\n  border: 2px dashed rgba(94, 232, 184, 0.5);\n  border-radius: 12px;\n  background: rgba(94, 232, 184, 0.05);\n  color: #5ee8b8;\n  cursor: pointer;\n  transition: background 0.18s, border-color 0.18s;\n  font-size: 13px;\n  font-weight: 600;\n}\n.member-scanner-card[_ngcontent-%COMP%]   .msc-upload-label[_ngcontent-%COMP%]:hover {\n  background: rgba(94, 232, 184, 0.12);\n  border-color: #5ee8b8;\n}\n.member-scanner-card[_ngcontent-%COMP%]   .msc-upload-label.uploading[_ngcontent-%COMP%] {\n  opacity: 0.7;\n  cursor: not-allowed;\n}\n.member-scanner-card[_ngcontent-%COMP%]   .msc-upload-label[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 28px;\n}\n.member-scanner-card[_ngcontent-%COMP%]   .msc-spin[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_msc-spin-anim 0.8s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_msc-spin-anim {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.member-scanner-card[_ngcontent-%COMP%]   .msc-hint[_ngcontent-%COMP%] {\n  padding: 10px 14px;\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.65);\n  margin: 0;\n  line-height: 1.5;\n}\n.member-scanner-card[_ngcontent-%COMP%]   .msc-hint[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #5ee8b8;\n  margin-right: 5px;\n}\n.member-scanner-card[_ngcontent-%COMP%]   .msc-hint[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.9);\n}\n.scan-result-banner[_ngcontent-%COMP%] {\n  margin-top: 12px;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px;\n  background:\n    linear-gradient(\n      135deg,\n      #f0fdf4,\n      #dcfce7);\n  border: 1.5px solid #86efac;\n  border-radius: 12px;\n  color: #15803d;\n}\n.scan-result-banner[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 24px;\n  flex-shrink: 0;\n}\n.scan-result-banner[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 14px;\n  font-weight: 700;\n}\n.scan-result-banner[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #16a34a;\n}\n@keyframes _ngcontent-%COMP%_pulse-green {\n  0% {\n    box-shadow: 0 0 0 0 rgba(94, 232, 184, 0.5);\n  }\n  70% {\n    box-shadow: 0 0 0 6px rgba(94, 232, 184, 0);\n  }\n  100% {\n    box-shadow: 0 0 0 0 rgba(94, 232, 184, 0);\n  }\n}\n/*# sourceMappingURL=events.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EventsComponent, [{
    type: Component,
    args: [{ selector: "app-events", standalone: true, imports: [CommonModule, FormsModule, RouterModule], template: `<div class="events-page">

  <!-- Mission Alert Modal -->
  <div class="mission-overlay" *ngIf="showMissionAlert" (click)="closeMissionAlert()">
    <div class="mission-card" (click)="$event.stopPropagation()">
      <div class="mission-badge"><i class="bi bi-heart-pulse-fill"></i> Medical Mission Alert</div>
      <h2>{{ missionEvent?.title }}</h2>
      <p class="mission-meta">
        <i class="bi bi-calendar3"></i> {{ missionEvent?.month }} {{ missionEvent?.day }}, {{ missionEvent?.year }}
        &nbsp;|&nbsp;
        <i class="bi bi-geo-alt-fill"></i> {{ missionEvent?.venue }}
      </p>
      <p class="mission-desc">{{ missionEvent?.description || 'Join us for this medical mission. Limited slots available \u2014 sign up now!' }}</p>
      <div class="mission-slots" *ngIf="missionEvent?.missionSlotsLeft !== undefined">
        <i class="bi bi-people-fill"></i> <strong>{{ missionEvent?.missionSlotsLeft }}</strong> volunteer slots remaining
      </div>
      <div class="mission-actions">
        <button class="btn-mission-primary" (click)="registerFromMission()">
          <i class="bi bi-person-check-fill"></i> Volunteer Now
        </button>
        <button class="btn-mission-secondary" (click)="closeMissionAlert()">Remind Me Later</button>
      </div>
    </div>
  </div>

  <!-- Hub Header -->
  <div class="hub-header">
    <div class="hub-title-row">
      <div class="hub-icon"><i class="bi bi-calendar-event-fill"></i></div>
      <div>
        <h1 class="hub-title">Society Events Hub</h1>
        <p class="hub-sub">Discover PMS seminars, conventions &amp; medical missions</p>
      </div>
      <div class="hub-view-toggle">
        <button class="hvt-btn" [class.active]="currentView === 'calendar'" (click)="setView('calendar')">
          <i class="bi bi-calendar3"></i> Calendar
        </button>
        <button class="hvt-btn" [class.active]="currentView === 'grid'" (click)="setView('grid')">
          <i class="bi bi-grid-fill"></i> Cards
        </button>
      </div>
    </div>
  </div>

  <!-- Stats Row -->
  <div class="stats-row" *ngIf="!isLoading">
    <div class="stat-chip"><div class="chip-icon upcoming-icon"><i class="bi bi-clock-fill"></i></div><div class="chip-body"><div class="chip-value">{{ upcomingCount }}</div><div class="chip-label">Upcoming Events</div></div></div>
    <div class="stat-chip"><div class="chip-icon registered-icon"><i class="bi bi-bookmark-check-fill"></i></div><div class="chip-body"><div class="chip-value">{{ registeredCount }}</div><div class="chip-label">My Registrations</div></div></div>
    <div class="stat-chip"><div class="chip-icon cpd-icon"><i class="bi bi-mortarboard-fill"></i></div><div class="chip-body"><div class="chip-value">{{ totalCpdAvailable }}</div><div class="chip-label">CPD Units Available</div></div></div>
    <div class="stat-chip"><div class="chip-icon earned-icon"><i class="bi bi-award-fill"></i></div><div class="chip-body"><div class="chip-value">{{ earnedCpdUnits }}</div><div class="chip-label">Units Earned</div></div></div>
    <div class="stat-chip"><div class="chip-icon month-icon"><i class="bi bi-calendar2-week-fill"></i></div><div class="chip-body"><div class="chip-value">{{ thisMonthCount }}</div><div class="chip-label">This Month</div></div></div>
  </div>

  <!-- Medical Mission Shortcut Banner -->
  <div class="mission-shortcut-banner" *ngIf="!isLoading">
    <div class="msb-left"><div class="msb-icon"><i class="bi bi-heart-pulse-fill"></i></div><div class="msb-text"><strong>Medical Mission Program</strong><span>Join outreach activities and earn service CPD credits</span></div></div>
    <div class="msb-right"><a routerLink="/member/missions" class="msb-btn"><i class="bi bi-arrow-right-circle-fill"></i> View Missions</a></div>
  </div>

  <!-- Quick Links -->
  <div class="quick-links" *ngIf="!isLoading">
    <a routerLink="/member/cpd" class="ql-card"><i class="bi bi-graph-up-arrow"></i><span>CPD Progress</span></a>
    <a routerLink="/member/certificates" class="ql-card"><i class="bi bi-award-fill"></i><span>Certificates</span></a>
    <a routerLink="/member/missions" class="ql-card ql-mission"><i class="bi bi-heart-pulse-fill"></i><span>Missions & Volunteering</span></a>
  </div>

  <!-- Smart Event Recommendations -->
<div class="recommendations-section"
     *ngIf="recommendations.length > 0 && activeTab === 'all'">

  <!-- Header -->
  <div class="rec-header">
    <div class="rec-header-left">
      <div class="rec-icon">
        <i class="bi bi-stars"></i>
      </div>
      <div>
        <h3>Recommended for You</h3>
        <p *ngIf="recommendedBecause">
          Based on your CPD gap in <strong>{{ recommendedBecause }}</strong>
        </p>
      </div>
    </div>
    <span class="rec-badge">AI Suggestions</span>
  </div>

  <!-- Cards -->
  <div class="rec-cards">
    <div class="rec-card" *ngFor="let rec of recommendations">

      <!-- Date block -->
      <div class="rc-date">
        <span class="rc-month">{{ rec.month }}</span>
        <span class="rc-day">{{ rec.day }}</span>
      </div>

      <!-- Body -->
      <div class="rc-body">
        <div class="rc-type-chip">{{ rec.typeLabel }}</div>
        <h4 [title]="rec.title">{{ rec.title }}</h4>
        <p class="rc-meta">
          <i class="bi bi-geo-alt"></i>{{ rec.venue }}
          <span class="mx-1" style="opacity:.4;">\xB7</span>
          <i class="bi bi-mortarboard"></i>{{ rec.cpdUnits }} CPD units
        </p>
      </div>

      <!-- Action -->
      <button class="rc-btn"
              (click)="toggleRegister(rec)"
              [disabled]="rec.isRegistered"
              [attr.aria-label]="rec.isRegistered ? 'Already registered' : 'Register for ' + rec.title">
        <ng-container *ngIf="!rec.isRegistered">
          <i class="bi bi-plus-lg"></i> Register
        </ng-container>
        <ng-container *ngIf="rec.isRegistered">
          <i class="bi bi-check-lg"></i> Registered
        </ng-container>
      </button>

    </div>
  </div>

</div>


  <!-- Filter Bar (grid view only) -->
  <div class="filter-bar" *ngIf="currentView === 'grid'">
    <div class="tab-group"><button *ngFor="let tab of filterTabs" class="tab-btn" [class.active]="activeTab === tab.key" (click)="setTab(tab.key)"><i class="bi" [ngClass]="tab.icon"></i><span>{{ tab.label }}</span><span class="tab-count" *ngIf="tab.key === 'registered' && registeredCount > 0">{{ registeredCount }}</span></button></div>
    <div class="filter-controls"><div class="search-wrap"><i class="bi bi-search"></i><input [(ngModel)]="searchQuery" (input)="applyFilters()" placeholder="Search events\u2026" class="search-input"></div><select [(ngModel)]="typeFilter" class="type-select"><option value="all">All Types</option><option *ngFor="let t of distinctTypes" [value]="t">{{ t }}</option></select></div>
  </div>

  <!-- Loading State -->
  <div class="loading-state" *ngIf="isLoading"><div class="spinner"></div><p>Loading events\u2026</p></div>

  <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 CALENDAR VIEW \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
  <ng-container *ngIf="currentView === 'calendar' && !isLoading">
    <div class="cal-root">
      <div class="cal-panel">
        <div class="cal-head"><div class="cal-head-left"><button class="cal-nav-btn" (click)="prevMonth()"><i class="bi bi-chevron-left"></i></button><div class="cal-month-wrap"><span class="cal-month-name">{{ months[calendarMonth] }}</span><span class="cal-year">{{ calendarYear }}</span></div><button class="cal-nav-btn" (click)="nextMonth()"><i class="bi bi-chevron-right"></i></button></div><div class="cal-head-right"><div class="cal-view-toggle"><button class="cal-view-btn" [class.active]="calendarViewMode === 'month'" (click)="calendarViewMode = 'month'">Month</button><button class="cal-view-btn" [class.active]="calendarViewMode === 'week'" (click)="calendarViewMode = 'week'">Week</button></div><div class="cal-event-tally" *ngIf="events.length > 0"><i class="bi bi-calendar2-check"></i> {{ events.length }} event{{ events.length !== 1 ? 's' : '' }}</div><button class="cal-today-btn" (click)="goToday()"><i class="bi bi-record-circle"></i> Today</button></div></div>
        <div class="cal-weekdays"><div class="cal-wd" *ngFor="let d of weekDays" [class.cal-wd-weekend]="d === 'Sun' || d === 'Sat'">{{ d }}</div></div>
        <!-- Month View -->
        <div class="cal-grid" *ngIf="calendarViewMode === 'month'"><div class="cal-cell" *ngFor="let day of calendarDays; trackBy: trackByDateStr" [class.cal-other]="!day.isCurrentMonth" [class.cal-today]="day.isToday" [class.cal-weekend]="day.isWeekend" [class.cal-has-ev]="day.events.length > 0" [class.cal-selected]="selectedCalDate === day.dateStr" (click)="selectCalDate(day.dateStr)"><span class="cal-day-num">{{ day.day }}</span><div class="cal-pills" *ngIf="day.events.length > 0"><span class="cal-pill" *ngFor="let ev of day.events.slice(0, 2)" [ngClass]="'pill-' + ev.type">{{ ev.typeLabel }}</span><span class="cal-pill-more" *ngIf="day.events.length > 2">+{{ day.events.length - 2 }}</span></div></div></div>
        <!-- Week View -->
        <div class="cal-week-grid" *ngIf="calendarViewMode === 'week'"><div class="cal-week-header"><div class="cal-time-col"></div><div class="cal-week-day" *ngFor="let day of weekDays">{{ day }}</div></div><div class="cal-week-body" *ngFor="let hour of weekHours"><div class="cal-time-slot">{{ hour }}</div><div class="cal-week-cell" *ngFor="let day of weekDays"><div class="cal-week-event" *ngFor="let ev of getEventsAt(day, hour)" (click)="viewEvent(ev)">{{ ev.title }}</div></div></div></div>
        <div class="cal-legend"><span class="cal-leg-label">Event types:</span><span class="cal-leg-chip pill-seminar">Seminar</span><span class="cal-leg-chip pill-convention">Convention</span><span class="cal-leg-chip pill-webinar">Webinar</span><span class="cal-leg-chip pill-medical-mission">Mission</span><span class="cal-leg-chip pill-workshop">Workshop</span></div>
      </div>
      <div class="cal-agenda"><div class="cal-agenda-empty" *ngIf="!selectedCalDate"><div class="cal-ae-icon"><i class="bi bi-calendar3"></i></div><p class="cal-ae-title">Pick a day</p><p class="cal-ae-sub">Click any date on the calendar to see its events</p><div class="cal-month-summary" *ngIf="events.length > 0"><div class="cal-ms-item"><span class="cal-ms-num">{{ upcomingCount }}</span><span class="cal-ms-lbl">Upcoming</span></div><div class="cal-ms-sep"></div><div class="cal-ms-item"><span class="cal-ms-num reg">{{ registeredCount }}</span><span class="cal-ms-lbl">Registered</span></div><div class="cal-ms-sep"></div><div class="cal-ms-item"><span class="cal-ms-num cpd">{{ totalCpdAvailable }}</span><span class="cal-ms-lbl">CPD Avail.</span></div></div></div>
        <ng-container *ngIf="selectedCalDate"><div class="cal-agenda-head"><div class="cal-ah-date"><span class="cal-ah-num">{{ selectedCalDate | date:'d' }}</span><div><span class="cal-ah-weekday">{{ selectedCalDate | date:'EEEE' }}</span><span class="cal-ah-month">{{ selectedCalDate | date:'MMMM yyyy' }}</span></div></div><span class="cal-ah-count" *ngIf="selectedCalEvents.length > 0">{{ selectedCalEvents.length }} event{{ selectedCalEvents.length !== 1 ? 's' : '' }}</span></div>
        <div class="cal-agenda-none" *ngIf="selectedCalEvents.length === 0"><i class="bi bi-calendar-x"></i><p>No events scheduled</p></div>
        <div class="cal-agenda-list"><div class="cal-ag-card" *ngFor="let ev of selectedCalEvents" [class.ag-registered]="ev.isRegistered" [ngClass]="'ag-type-' + ev.type" (click)="viewEvent(ev)"><div class="ag-strip" [ngClass]="'strip-' + ev.type"></div><div class="ag-body"><div class="ag-top"><span class="ag-type-pill" [ngClass]="'pill-' + ev.type">{{ ev.typeLabel }}</span><span class="ag-status" [ngClass]="'astat-' + ev.status"><i class="bi" [class.bi-clock-fill]="ev.status === 'upcoming'" [class.bi-broadcast]="ev.status === 'ongoing'" [class.bi-check-circle-fill]="ev.status === 'completed'"></i>{{ ev.status | titlecase }}</span><span class="ag-reg-badge" *ngIf="ev.isRegistered"><i class="bi bi-bookmark-check-fill"></i> Enrolled</span></div><h4 class="ag-title">{{ ev.title }}</h4><div class="ag-meta"><span class="ag-meta-item"><i class="bi bi-clock"></i> {{ ev.time }}</span><span class="ag-meta-sep">\xB7</span><span class="ag-meta-item"><i class="bi bi-geo-alt"></i> {{ ev.venue }}</span></div><div class="ag-footer"><span class="ag-cpd" *ngIf="ev.cpdUnits > 0"><i class="bi bi-mortarboard-fill"></i> {{ ev.cpdUnits }} CPD units</span><span class="ag-att checked-in" *ngIf="ev.isRegistered && ev.checkInTime && !ev.checkOutTime"><i class="bi bi-box-arrow-in-right"></i> Checked In</span><span class="ag-att completed" *ngIf="ev.isRegistered && ev.checkOutTime"><i class="bi bi-patch-check-fill"></i> Completed</span></div></div><div class="ag-caret"><i class="bi bi-chevron-right"></i></div></div></div></ng-container>
      </div>
    </div>
  </ng-container>

  <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 EVENTS GRID VIEW \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
  <div class="events-grid" *ngIf="!isLoading && currentView === 'grid'">
    <div class="event-card" *ngFor="let event of filteredEvents" [class.card-registered]="event.isRegistered" [class.card-completed]="event.status === 'completed'" [class.card-mission]="event.isMission">
      <!-- Event image (if uploaded by admin) -->
      <div class="card-image" *ngIf="event.imageUrl" (click)="viewEvent(event)">
        <img [src]="event.imageUrl" [alt]="event.title" loading="lazy" />
        <div class="card-image-pills">
          <span class="type-pill" [ngClass]="'type-' + event.type">{{ event.typeLabel }}</span>
          <span class="status-pill" [ngClass]="'status-' + event.status"><i class="bi" [class.bi-clock]="event.status === 'upcoming'" [class.bi-play-circle-fill]="event.status === 'ongoing'" [class.bi-patch-check-fill]="event.status === 'completed'"></i>{{ event.status | titlecase }}</span>
        </div>
      </div>
      <div class="card-top-bar" *ngIf="!event.imageUrl"><span class="type-pill" [ngClass]="'type-' + event.type">{{ event.typeLabel }}</span><span class="status-pill" [ngClass]="'status-' + event.status"><i class="bi" [class.bi-clock]="event.status === 'upcoming'" [class.bi-play-circle-fill]="event.status === 'ongoing'" [class.bi-patch-check-fill]="event.status === 'completed'"></i>{{ event.status | titlecase }}</span></div>
      <div class="mission-indicator" *ngIf="event.isMission"><i class="bi bi-heart-pulse-fill"></i> Medical Mission</div>
      <div class="card-date-row"><div class="date-block"><span class="date-month">{{ event.month }}</span><span class="date-day">{{ event.day }}</span><span class="date-year">{{ event.year }}</span></div><div class="card-meta-stack"><h3 class="card-title">{{ event.title }}</h3><p class="card-desc">{{ event.description }}</p></div></div>
      <div class="meta-grid"><div class="meta-item"><i class="bi bi-geo-alt-fill"></i><span>{{ event.venue }}</span></div><div class="meta-item"><i class="bi bi-clock"></i><span>{{ event.time }}</span></div><div class="meta-item" *ngIf="event.cpdUnits > 0"><i class="bi bi-mortarboard-fill"></i><span>{{ event.cpdUnits }} CPD Units</span></div><div class="meta-item" *ngIf="event.organizer"><i class="bi bi-building"></i><span>{{ event.organizer }}</span></div></div>
      <div class="social-proof" *ngIf="event.colleaguesGoing && event.colleaguesGoing > 0 && event.status === 'upcoming'"><i class="bi bi-people-fill"></i> <strong>{{ event.colleaguesGoing }}</strong> colleagues going</div>
      <div class="enrollment-bar" *ngIf="event.slots"><div class="enroll-track"><div class="enroll-fill" [style.width.%]="getEnrollmentPct(event)"></div></div><span class="enroll-text">{{ event.enrolled }}/{{ event.slots }} enrolled \xB7 {{ event.slots - event.enrolled }} left</span></div>

      <!-- Attendance Flow (registered events) -->
      <div class="att-flow" *ngIf="event.isRegistered"><div class="att-steps"><div class="att-step" [class.step-done]="getAttStep(event) >= 1" [class.step-active]="getAttStep(event) === 0"><div class="step-dot"><i class="bi" [ngClass]="getAttStep(event) >= 1 ? 'bi-check-lg' : 'bi-hourglass-split'"></i></div><span class="step-label">Check-In</span></div><div class="att-step-line" [class.line-done]="getAttStep(event) >= 1"></div><div class="att-step" [class.step-done]="getAttStep(event) >= 2" [class.step-active]="getAttStep(event) === 1"><div class="step-dot"><i class="bi" [ngClass]="getAttStep(event) >= 2 ? 'bi-check-lg' : 'bi-box-arrow-in-right'"></i></div><span class="step-label">Check-Out</span></div><div class="att-step-line" [class.line-done]="getAttStep(event) >= 2"></div><div class="att-step" [class.step-done]="getAttStep(event) >= 2"><div class="step-dot"><i class="bi" [ngClass]="getAttStep(event) >= 2 ? 'bi-patch-check-fill' : 'bi-award'"></i></div><span class="step-label">Completed</span></div></div><div class="att-completed-row" *ngIf="event.checkOutTime || event.receiptGenerated"><i class="bi bi-patch-check-fill"></i><span>Completed \xB7 <strong>{{ event.cpdUnits }} CPD units earned</strong></span><span class="att-times" *ngIf="event.checkInTime || event.checkOutTime"><ng-container *ngIf="event.checkInTime">In: {{ event.checkInTime | date:'h:mm a' }}</ng-container><ng-container *ngIf="event.checkOutTime"> \xB7 Out: {{ event.checkOutTime | date:'h:mm a' }}</ng-container></span><button class="btn-certificate" *ngIf="event.receiptGenerated || event.checkOutTime" (click)="openCertificate(event); $event.stopPropagation()" title="Download CPD Certificate"><i class="bi bi-award-fill"></i> Certificate</button></div></div>

      <div class="card-footer"><span class="fee-tag" [class.free]="event.fee === 0">{{ event.fee === 0 ? 'Free' : '\u20B1' + (event.fee | number) }}</span><div class="footer-actions"><button class="btn-detail" (click)="viewEvent(event)"><i class="bi bi-arrow-right-circle"></i> Details</button><button class="btn-qr" (click)="openMemberScanner(event); $event.stopPropagation()" title="Scan event QR"><i class="bi bi-qr-code-scan"></i></button><button class="btn-receipt" *ngIf="event.receiptGenerated" (click)="downloadReceipt(event); $event.stopPropagation()" title="Download receipt"><i class="bi bi-file-earmark-check"></i></button><ng-container *ngIf="!event.isRegistered && event.status !== 'completed'"><ng-container *ngIf="isEventFull(event) && event.waitlistEnabled"><button class="btn-waitlist" *ngIf="!event.isWaitlisted" (click)="joinWaitlist(event)"><i class="bi bi-list-ol"></i> Join Waitlist</button><button class="btn-waitlist btn-on-waitlist" *ngIf="event.isWaitlisted" (click)="leaveWaitlist(event)"><i class="bi bi-hourglass-split"></i> #{{ event.waitlistPosition }} on List</button></ng-container><span class="full-badge" *ngIf="isEventFull(event) && !event.waitlistEnabled"><i class="bi bi-slash-circle"></i> Full</span></ng-container><button class="btn-unregister" *ngIf="event.isRegistered && !event.checkInTime" (click)="toggleRegister(event)" title="Cancel registration"><i class="bi bi-x-circle"></i></button></div></div>
    </div>
    <div class="empty-state" *ngIf="filteredEvents.length === 0"><i class="bi bi-calendar-x"></i><p>No events found</p><button class="btn-clear" (click)="resetFilters()"><i class="bi bi-arrow-counterclockwise"></i> Clear Filters</button></div>
  </div>

  <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 QR MODAL (Member QR Badge) \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
  <div class="modal-backdrop" *ngIf="qrEvent" (click)="closeQrModal()"><div class="qr-modal" (click)="$event.stopPropagation()"><div class="qm-header"><div class="qm-header-left"><div class="qm-header-icon"><i class="bi bi-qr-code-scan"></i></div><div><h3>My Event QR Badge</h3><p>{{ qrEvent.title }}</p></div></div><button class="close-btn" (click)="closeQrModal()"><i class="bi bi-x-lg"></i></button></div><div class="qm-body"><div class="qr-frame"><img [src]="qrImageUrl" alt="QR Code" width="240" height="240" /><div class="qr-scan-line"></div></div><p class="qr-instruction"><i class="bi bi-info-circle-fill"></i> Use this QR at the venue for check\u2011in / check\u2011out.</p><div class="qr-att-status"><div class="qas-item" [class.qas-done]="qrEvent.checkInTime" [class.qas-pending]="!qrEvent.checkInTime"><i class="bi" [ngClass]="qrEvent.checkInTime ? 'bi-check-circle-fill' : 'bi-circle'"></i><div><strong>Check-In</strong><span>{{ qrEvent.checkInTime ? (qrEvent.checkInTime | date:'h:mm a, MMM d') : 'Not yet checked in' }}</span></div></div><div class="qas-divider"></div><div class="qas-item" [class.qas-done]="qrEvent.checkOutTime" [class.qas-pending]="!qrEvent.checkOutTime"><i class="bi" [ngClass]="qrEvent.checkOutTime ? 'bi-check-circle-fill' : 'bi-circle'"></i><div><strong>Check-Out</strong><span>{{ qrEvent.checkOutTime ? (qrEvent.checkOutTime | date:'h:mm a, MMM d') : 'Not yet checked out' }}</span></div></div></div><div class="qr-reg-details"><div class="qrd-row"><i class="bi bi-calendar3"></i><span>{{ qrEvent.month }} {{ qrEvent.day }}, {{ qrEvent.year }}</span></div><div class="qrd-row"><i class="bi bi-geo-alt-fill"></i><span>{{ qrEvent.venue }}</span></div><div class="qrd-row"><i class="bi bi-clock-fill"></i><span>{{ qrEvent.time }}</span></div><div class="qrd-row"><i class="bi bi-mortarboard-fill"></i><span>{{ qrEvent.cpdUnits }} CPD units on completion</span></div></div><div class="qr-cpd-note" *ngIf="qrEvent.checkOutTime"><i class="bi bi-patch-check-fill"></i> <strong>{{ qrEvent.cpdUnits }} CPD units credited!</strong> Attendance completed.</div></div><div class="qm-footer"><button class="btn-outline-modal" (click)="closeQrModal()">Close</button><button class="btn-qr-dl" (click)="downloadQr(qrEvent)" *ngIf="qrEvent.qrCode"><i class="bi bi-download"></i> Download QR</button><button class="btn-qr-receipt" *ngIf="qrEvent.receiptGenerated" (click)="downloadReceipt(qrEvent); closeQrModal()"><i class="bi bi-file-earmark-check-fill"></i> Receipt</button></div></div></div>

  <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 MEMBER SCANNER MODAL (Check\u2011in/out via QR) \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
  <div class="modal-backdrop" *ngIf="memberScannerEventId !== null" (click)="closeMemberScanner()"><div class="member-scanner-modal" (click)="$event.stopPropagation()"><div class="member-scanner-card"><div class="msc-header"><i class="bi bi-qr-code-scan"></i> <span>Scan Event QR Code</span><button class="msc-close" (click)="closeMemberScanner()"><i class="bi bi-x-lg"></i></button></div><div class="msc-status-bar"><div class="msc-dot" [class.dot-live]="memberScannerActive" [class.dot-off]="!memberScannerActive"></div><span>{{ memberScannerStatus || (memberScannerActive ? 'Camera ready \u2013 point at QR code' : 'Initializing camera\u2026') }}</span></div><div class="msc-tabs"><button class="msc-tab" [class.active]="scanMode === 'camera'" (click)="setScanMode('camera')"><i class="bi bi-camera-fill"></i> Camera</button><button class="msc-tab" [class.active]="scanMode === 'upload'" (click)="setScanMode('upload')"><i class="bi bi-image-fill"></i> Upload QR</button></div><div class="msc-viewport"><div id="member-qr-reader" *ngIf="scanMode === 'camera'"></div><div class="msc-upload-area" *ngIf="scanMode === 'upload'"><input type="file" accept="image/*" #qrFileInput (change)="onQrFileSelected(qrFileInput)" style="display: none;" /><button class="msc-upload-label" (click)="qrFileInput.click()" [class.uploading]="isUploadingQr"><i class="bi" [ngClass]="isUploadingQr ? 'bi-arrow-repeat msc-spin' : 'bi-cloud-upload-fill'"></i><span>{{ isUploadingQr ? 'Reading QR\u2026' : 'Select image with QR code' }}</span></button></div><div class="msc-corners" *ngIf="scanMode === 'camera'"><div class="msc-corner tl"></div><div class="msc-corner tr"></div><div class="msc-corner bl"></div><div class="msc-corner br"></div></div></div><div class="msc-hint" *ngIf="!memberScanResult"><i class="bi bi-info-circle"></i> Point camera at the <strong>event QR code</strong> (displayed at venue).<br><i class="bi bi-clock-history"></i> Works for self check\u2011in, check\u2011out & registration.</div><div class="scan-result-banner" *ngIf="memberScanResult"><i class="bi bi-check-circle-fill"></i><div><strong>Attendance updated!</strong><span *ngIf="memberScanResult.action === 'CHECK_IN'">Checked in successfully.</span><span *ngIf="memberScanResult.action === 'CHECK_OUT'">Checked out \u2013 {{ memberScanResult.cpdUnits }} CPD units earned.</span><span *ngIf="memberScanResult.action === 'REGISTERED_AND_CHECKED_IN'">Registered & checked in.</span></div></div><div class="msc-direct-row" *ngIf="!memberScanResult"><button class="eqcm-direct-btn" (click)="directCheckIn(getEventById(memberScannerEventId))"><i class="bi bi-arrow-repeat"></i> Or use direct check\u2011in (no QR)</button></div></div></div></div>

  <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 CPD CERTIFICATE PRINT OVERLAY \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
  <div class="cert-overlay" *ngIf="showCertificate" (click)="closeCertificate()"><div class="cert-modal" (click)="$event.stopPropagation()"><div class="cert-actions no-print"><div class="cert-actions-left"><i class="bi bi-award-fill cert-modal-icon"></i><span>CPD Completion Certificate</span></div><div class="cert-actions-right"><button class="ca-btn ca-print" (click)="printCertificate()"><i class="bi bi-printer-fill"></i> Save as PDF</button><button class="ca-btn ca-close" (click)="closeCertificate()"><i class="bi bi-x-lg"></i></button></div></div><div class="cert-loading no-print" *ngIf="isLoadingCertificate"><i class="bi bi-arrow-repeat spin"></i> Loading certificate\u2026</div><div class="certificate print-target" *ngIf="certificateData && !isLoadingCertificate"><div class="cert-head"><div class="cert-logo-row"><div class="cert-logo-circle"><i class="bi bi-hospital-fill"></i></div><div><div class="cert-org">Pampanga Medical Society</div><div class="cert-org-sub">Philippine Medical Association \u2014 Pampanga Chapter</div></div></div><div class="cert-receipt-no"># {{ certificateData.receiptNumber }}</div></div><div class="cert-gold-bar"></div><div class="cert-body"><div class="cert-presents">This certifies that</div><div class="cert-name">{{ certificateData.memberName }}</div><div class="cert-presents">has successfully completed</div><div class="cert-event-title">{{ certificateData.eventTitle }}</div><div class="cert-event-meta"><span><i class="bi bi-calendar3"></i> {{ certificateData.eventDate | date:'MMMM d, y' }}</span><span *ngIf="certificateData.eventTime"><i class="bi bi-clock"></i> {{ certificateData.eventTime }}</span><span *ngIf="certificateData.venue"><i class="bi bi-geo-alt-fill"></i> {{ certificateData.venue }}</span></div><div class="cert-cpd-badge"><div class="cpd-badge-circle"><span class="cpd-num">{{ certificateData.cpdUnits }}</span><span class="cpd-lbl">CPD<br>Units</span></div><div class="cpd-badge-text"><strong>Continuing Professional Development</strong><span>Credited toward PRC 3-Year Renewal Cycle</span></div></div><div class="cert-attendance"><div class="ca-item"><i class="bi bi-box-arrow-in-right"></i><span>Check-In: <strong>{{ certificateData.checkInTime | date:'h:mm a' }}</strong></span></div><div class="ca-sep">\u2014</div><div class="ca-item"><i class="bi bi-box-arrow-right"></i><span>Check-Out: <strong>{{ certificateData.checkOutTime | date:'h:mm a' }}</strong></span></div></div></div><div class="cert-gold-bar"></div><div class="cert-foot"><div class="cf-sig"><div class="cf-sig-line"></div><div class="cf-sig-name">PMS Secretary</div><div class="cf-sig-title">Pampanga Medical Society</div></div><div class="cf-seal"><div class="cf-seal-circle"><i class="bi bi-patch-check-fill"></i><span>PMS OFFICIAL</span></div></div><div class="cf-sig"><div class="cf-sig-line"></div><div class="cf-sig-name">PMS President</div><div class="cf-sig-title">Pampanga Medical Society</div></div></div><div class="cert-footnote">This certificate is electronically generated and valid without a handwritten signature. \xB7 PMS Digital Records</div></div></div></div>

</div>`, styles: ['/* src/app/pages/events/events.component.scss */\n:host {\n  --primary: #14362D;\n  --primary-h: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #E2E8E6;\n  --text: #0F2018;\n  --text-2: #4B5C55;\n  --text-3: #7B9085;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --mission: #7C3AED;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,.10);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,.14);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.cal-event-chips {\n  margin-top: 4px;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.cal-chip {\n  font-size: 10px;\n  padding: 2px 6px;\n  border-radius: 12px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  cursor: pointer;\n  background: #f0f0f0;\n}\n.cal-chip:hover {\n  opacity: 0.8;\n}\n.chip-upcoming {\n  background: #E0F2FE;\n  color: #0369A1;\n}\n.chip-ongoing {\n  background: #DCFCE7;\n  color: #166534;\n}\n.chip-completed {\n  background: #F3F4F6;\n  color: #4B5563;\n  text-decoration: line-through;\n}\n.cal-chip-more {\n  font-size: 10px;\n  color: #7B9085;\n  cursor: pointer;\n  margin-top: 2px;\n}\n.cal-chip-more:hover {\n  text-decoration: underline;\n}\n.cal-att-badge {\n  font-size: 9px;\n  margin-top: 2px;\n  color: #16A34A;\n}\n.cal-att-badge i {\n  font-size: 8px;\n}\n.cal-view-toggle {\n  display: flex;\n  gap: 4px;\n  background: var(--bg, #f4f7f6);\n  border: 1.5px solid var(--border);\n  border-radius: 20px;\n  padding: 3px;\n}\n.cal-view-toggle .cal-view-btn {\n  padding: 5px 14px;\n  font-size: 12px;\n  font-weight: 600;\n  border: none;\n  background: transparent;\n  border-radius: 16px;\n  cursor: pointer;\n  color: var(--text-2, #4b5c55);\n  transition: all 0.18s;\n}\n.cal-view-toggle .cal-view-btn.active {\n  background: #fff;\n  color: var(--primary, #14362d);\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);\n  border: 1.5px solid var(--accent, #2e7d6b);\n}\n.cal-view-toggle .cal-view-btn:hover:not(.active) {\n  background: var(--accent-light, #e8f5f0);\n  color: var(--primary, #14362d);\n}\n.cal-week-grid {\n  display: flex;\n  flex-direction: column;\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  overflow-x: auto;\n}\n.cal-week-header {\n  display: flex;\n  background: var(--bg);\n  border-bottom: 1px solid var(--border);\n}\n.cal-week-header .cal-time-col {\n  width: 60px;\n}\n.cal-week-header .cal-week-day {\n  flex: 1;\n  text-align: center;\n  padding: 8px;\n  font-weight: 600;\n}\n.cal-week-body {\n  display: flex;\n  border-bottom: 1px solid var(--border);\n}\n.cal-week-body .cal-time-slot {\n  width: 60px;\n  padding: 8px;\n  font-size: 11px;\n  color: var(--text-3);\n}\n.cal-week-body .cal-week-cell {\n  flex: 1;\n  min-height: 40px;\n  border-left: 1px solid var(--border);\n  padding: 2px;\n}\n.cal-week-event {\n  background: var(--accent-light);\n  color: var(--primary, #14362d);\n  font-size: 11px;\n  font-weight: 600;\n  padding: 3px 6px;\n  border-radius: 5px;\n  margin-bottom: 3px;\n  cursor: pointer;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  border-left: 2px solid var(--accent, #2e7d6b);\n}\n.events-page {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  box-sizing: border-box;\n}\n@media (max-width: 1024px) {\n  .events-page {\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 768px) {\n  .events-page {\n    padding: 16px;\n  }\n}\n.mission-overlay {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.65);\n  backdrop-filter: blur(4px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 2000;\n  animation: fadeIn 0.2s ease;\n}\n.mission-card {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  padding: 36px;\n  max-width: 480px;\n  width: 90%;\n  box-shadow: var(--shadow-lg);\n  animation: slideUp 0.25s ease;\n  text-align: center;\n}\n.mission-card .mission-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--mission),\n      #9F67F5);\n  color: white;\n  padding: 6px 16px;\n  border-radius: 30px;\n  font-size: 12px;\n  font-weight: 700;\n  letter-spacing: 0.5px;\n  margin-bottom: 16px;\n}\n.mission-card h2 {\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--text);\n  margin: 0 0 10px;\n  line-height: 1.3;\n}\n.mission-card .mission-meta {\n  font-size: 13px;\n  color: var(--text-2);\n  margin: 0 0 12px;\n}\n.mission-card .mission-meta i {\n  margin-right: 4px;\n  color: var(--accent);\n}\n.mission-card .mission-desc {\n  font-size: 14px;\n  color: var(--text-2);\n  line-height: 1.6;\n  margin: 0 0 16px;\n}\n.mission-card .mission-slots {\n  background: #F3E8FF;\n  color: var(--mission);\n  border-radius: 8px;\n  padding: 10px 16px;\n  font-size: 14px;\n  font-weight: 600;\n  margin-bottom: 20px;\n}\n.mission-card .mission-slots i {\n  margin-right: 6px;\n}\n.mission-card .mission-actions {\n  display: flex;\n  gap: 12px;\n  justify-content: center;\n  flex-wrap: wrap;\n}\n.mission-card .btn-mission-primary {\n  background:\n    linear-gradient(\n      135deg,\n      var(--mission),\n      #9F67F5);\n  color: white;\n  border: none;\n  padding: 12px 24px;\n  border-radius: 10px;\n  font-weight: 700;\n  font-size: 14px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  transition: var(--t);\n}\n.mission-card .btn-mission-primary:hover {\n  opacity: 0.9;\n  transform: translateY(-1px);\n}\n.mission-card .btn-mission-secondary {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-2);\n  padding: 12px 20px;\n  border-radius: 10px;\n  font-size: 14px;\n  cursor: pointer;\n  transition: var(--t);\n}\n.mission-card .btn-mission-secondary:hover {\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.hub-header {\n  margin-bottom: 24px;\n}\n.hub-header .hub-title-row {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.hub-header .hub-icon {\n  width: 52px;\n  height: 52px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 26px;\n  color: white;\n  flex-shrink: 0;\n  box-shadow: 0 4px 12px rgba(20, 54, 45, 0.25);\n}\n.hub-header .hub-title {\n  font-size: 26px;\n  font-weight: 800;\n  color: var(--text);\n  margin: 0;\n  line-height: 1.2;\n}\n.hub-header .hub-sub {\n  font-size: 14px;\n  color: var(--text-2);\n  margin: 2px 0 0;\n}\n.stats-row {\n  display: grid;\n  grid-template-columns: repeat(5, 1fr);\n  gap: 14px;\n  margin-bottom: 24px;\n}\n@media (max-width: 1200px) {\n  .stats-row {\n    grid-template-columns: repeat(3, 1fr);\n  }\n}\n@media (max-width: 768px) {\n  .stats-row {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n.stat-chip {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 16px;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.stat-chip:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n}\n.stat-chip .chip-icon {\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 20px;\n  flex-shrink: 0;\n}\n.stat-chip .chip-icon.upcoming-icon {\n  background: #EFF6FF;\n  color: #2563EB;\n}\n.stat-chip .chip-icon.registered-icon {\n  background: #F0FDF4;\n  color: #16A34A;\n}\n.stat-chip .chip-icon.cpd-icon {\n  background: var(--accent-light);\n  color: var(--primary);\n}\n.stat-chip .chip-icon.earned-icon {\n  background: #FEF9C3;\n  color: #CA8A04;\n}\n.stat-chip .chip-icon.month-icon {\n  background: #FFF7ED;\n  color: #EA580C;\n}\n.stat-chip .chip-value {\n  font-size: 24px;\n  font-weight: 800;\n  color: var(--text);\n  line-height: 1;\n}\n.stat-chip .chip-label {\n  font-size: 11px;\n  color: var(--text-2);\n  font-weight: 500;\n  margin-top: 2px;\n}\n.mission-shortcut-banner {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  background:\n    linear-gradient(\n      135deg,\n      #4C1D95,\n      var(--mission),\n      #9F67F5);\n  border-radius: var(--r-lg);\n  padding: 16px 22px;\n  margin-bottom: 20px;\n  box-shadow: 0 4px 16px rgba(124, 58, 237, 0.25);\n  gap: 16px;\n  flex-wrap: wrap;\n}\n.mission-shortcut-banner .msb-left {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.mission-shortcut-banner .msb-icon {\n  width: 44px;\n  height: 44px;\n  background: rgba(255, 255, 255, 0.15);\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: white;\n  flex-shrink: 0;\n}\n.mission-shortcut-banner .msb-text {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.mission-shortcut-banner .msb-text strong {\n  font-size: 15px;\n  font-weight: 700;\n  color: white;\n}\n.mission-shortcut-banner .msb-text span {\n  font-size: 12px;\n  color: rgba(255, 255, 255, 0.8);\n}\n.mission-shortcut-banner .msb-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  background: rgba(255, 255, 255, 0.2);\n  border: 1px solid rgba(255, 255, 255, 0.35);\n  color: white;\n  padding: 9px 18px;\n  border-radius: 30px;\n  font-size: 13px;\n  font-weight: 600;\n  text-decoration: none;\n  transition: var(--t);\n  white-space: nowrap;\n}\n.mission-shortcut-banner .msb-btn:hover {\n  background: rgba(255, 255, 255, 0.32);\n  transform: translateX(2px);\n}\n.quick-links {\n  display: flex;\n  gap: 12px;\n  margin-bottom: 20px;\n  flex-wrap: wrap;\n}\n@media (max-width: 768px) {\n  .quick-links {\n    gap: 8px;\n  }\n}\n.ql-card {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 18px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 30px;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-2);\n  text-decoration: none;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.ql-card i {\n  font-size: 15px;\n  color: var(--accent);\n  transition: var(--t);\n}\n.ql-card:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n}\n.ql-card:hover i {\n  color: var(--primary);\n}\n.ql-card.ql-mission {\n  border-color: rgba(124, 58, 237, 0.3);\n}\n.ql-card.ql-mission i {\n  color: var(--mission);\n}\n.ql-card.ql-mission:hover {\n  background: #F3E8FF;\n  border-color: var(--mission);\n  color: #4C1D95;\n}\n.ql-card.ql-mission:hover i {\n  color: #4C1D95;\n}\n.filter-bar {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 14px 20px;\n  margin-bottom: 24px;\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  flex-wrap: wrap;\n  box-shadow: var(--shadow-sm);\n}\n@media (max-width: 768px) {\n  .filter-bar {\n    flex-direction: column;\n    align-items: stretch;\n  }\n}\n.tab-group {\n  display: flex;\n  gap: 6px;\n  flex-wrap: wrap;\n  flex: 1;\n}\n.tab-btn {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 16px;\n  border: 1px solid var(--border);\n  border-radius: 30px;\n  background: var(--bg);\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-2);\n  cursor: pointer;\n  transition: var(--t);\n  white-space: nowrap;\n}\n.tab-btn i {\n  font-size: 13px;\n}\n.tab-btn .tab-count {\n  background: var(--accent);\n  color: white;\n  border-radius: 30px;\n  padding: 1px 7px;\n  font-size: 10px;\n  font-weight: 700;\n}\n.tab-btn.active {\n  background: var(--primary);\n  color: white;\n  border-color: var(--primary);\n  box-shadow: 0 2px 8px rgba(20, 54, 45, 0.2);\n}\n.tab-btn:hover:not(.active) {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.filter-controls {\n  display: flex;\n  gap: 10px;\n  align-items: center;\n}\n@media (max-width: 768px) {\n  .filter-controls {\n    width: 100%;\n  }\n}\n.search-wrap {\n  position: relative;\n}\n.search-wrap i {\n  position: absolute;\n  left: 10px;\n  top: 50%;\n  transform: translateY(-50%);\n  color: var(--text-3);\n  font-size: 13px;\n  pointer-events: none;\n}\n.search-wrap .search-input {\n  padding: 8px 12px 8px 32px;\n  border: 1px solid var(--border);\n  border-radius: 30px;\n  font-size: 13px;\n  color: var(--text);\n  background: var(--bg);\n  outline: none;\n  width: 220px;\n  transition: var(--t);\n}\n.search-wrap .search-input:focus {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n@media (max-width: 768px) {\n  .search-wrap .search-input {\n    width: 100%;\n  }\n}\n.type-select {\n  padding: 8px 12px;\n  border: 1px solid var(--border);\n  border-radius: 30px;\n  font-size: 13px;\n  color: var(--text);\n  background: var(--bg);\n  outline: none;\n  cursor: pointer;\n  transition: var(--t);\n}\n.type-select:focus {\n  border-color: var(--accent);\n}\n.loading-state {\n  text-align: center;\n  padding: 60px 20px;\n  color: var(--text-3);\n}\n.loading-state .spinner {\n  width: 40px;\n  height: 40px;\n  border: 3px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n  margin: 0 auto 16px;\n}\n.loading-state p {\n  font-size: 14px;\n}\n.events-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));\n  gap: 20px;\n}\n@media (max-width: 768px) {\n  .events-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.event-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 14px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  position: relative;\n  overflow: hidden;\n}\n.event-card:hover {\n  transform: translateY(-4px);\n  box-shadow: var(--shadow-md);\n  border-color: rgba(46, 125, 107, 0.3);\n}\n.event-card.card-registered {\n  border-left: 3px solid var(--success);\n}\n.event-card.card-mission {\n  border-left: 3px solid var(--mission);\n}\n.event-card.card-mission::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  right: 0;\n  width: 80px;\n  height: 80px;\n  background:\n    radial-gradient(\n      circle at top right,\n      rgba(124, 58, 237, 0.08),\n      transparent 70%);\n}\n.event-card.card-completed {\n  opacity: 0.85;\n}\n.card-image {\n  position: relative;\n  margin: -14px -14px 0;\n  height: 110px;\n  overflow: hidden;\n  border-radius: var(--r-lg) var(--r-lg) 0 0;\n  cursor: pointer;\n  flex-shrink: 0;\n}\n.card-image img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  object-position: center;\n  display: block;\n  transition: transform 0.35s ease;\n}\n.card-image:hover img {\n  transform: scale(1.04);\n}\n.card-image .card-image-pills {\n  position: absolute;\n  bottom: 10px;\n  left: 12px;\n  display: flex;\n  gap: 6px;\n  flex-wrap: wrap;\n}\n.card-top-bar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.type-pill {\n  padding: 3px 10px;\n  border-radius: 30px;\n  font-size: 10px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.type-pill.type-seminar {\n  background: #EFF6FF;\n  color: #1D4ED8;\n}\n.type-pill.type-convention {\n  background: #FFF7ED;\n  color: #C2410C;\n}\n.type-pill.type-webinar {\n  background: #F0FDF4;\n  color: #15803D;\n}\n.type-pill.type-mission {\n  background: #F3E8FF;\n  color: #6D28D9;\n}\n.type-pill.type-workshop {\n  background: #FEF9C3;\n  color: #92400E;\n}\n.status-pill {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  padding: 3px 10px;\n  border-radius: 30px;\n  font-size: 10px;\n  font-weight: 700;\n}\n.status-pill.status-upcoming {\n  background: #EFF6FF;\n  color: #2563EB;\n}\n.status-pill.status-ongoing {\n  background: #F0FDF4;\n  color: #16A34A;\n}\n.status-pill.status-completed {\n  background: #F8FAFC;\n  color: #64748B;\n}\n.mission-indicator {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--mission);\n}\n.mission-indicator i {\n  font-size: 13px;\n}\n.card-date-row {\n  display: flex;\n  gap: 14px;\n  align-items: flex-start;\n}\n.date-block {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  border-radius: 8px;\n  padding: 6px 10px;\n  min-width: 44px;\n  flex-shrink: 0;\n}\n.date-block .date-month {\n  font-size: 8px;\n  font-weight: 700;\n  letter-spacing: 1px;\n  opacity: 0.85;\n}\n.date-block .date-day {\n  font-size: 18px;\n  font-weight: 900;\n  line-height: 1;\n}\n.date-block .date-year {\n  font-size: 8px;\n  opacity: 0.75;\n}\n.card-meta-stack {\n  flex: 1;\n  min-width: 0;\n}\n.card-title {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text);\n  margin: 0 0 3px;\n  line-height: 1.3;\n  display: -webkit-box;\n  -webkit-line-clamp: 1;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.card-desc {\n  display: none;\n}\n.card-meta-inline {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  flex-wrap: nowrap;\n  overflow: hidden;\n}\n.cmi-item {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 11px;\n  color: var(--text-2);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.cmi-item i {\n  color: var(--accent);\n  font-size: 11px;\n  flex-shrink: 0;\n}\n.cmi-item.cpd-chip {\n  color: #1D4ED8;\n  flex-shrink: 0;\n}\n.cmi-item.cpd-chip i {\n  color: #1D4ED8;\n}\n.cmi-dot {\n  font-size: 11px;\n  color: var(--text-3);\n  flex-shrink: 0;\n}\n.att-chip-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.att-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 3px 9px;\n  border-radius: 30px;\n  font-size: 11px;\n  font-weight: 600;\n}\n.att-chip.chip-pending {\n  background: #FEF9C3;\n  color: #92400E;\n}\n.att-chip.chip-in {\n  background: #EFF6FF;\n  color: #1D4ED8;\n}\n.att-chip.chip-done {\n  background: #F0FDF4;\n  color: #15803D;\n}\n.meta-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 6px 12px;\n}\n.meta-item {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  color: var(--text-2);\n}\n.meta-item i {\n  color: var(--accent);\n  font-size: 12px;\n  flex-shrink: 0;\n}\n.meta-item span {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.social-proof {\n  font-size: 12px;\n  color: var(--accent);\n  font-weight: 500;\n}\n.social-proof i {\n  margin-right: 4px;\n}\n.enrollment-bar .enroll-track {\n  height: 5px;\n  background: var(--border);\n  border-radius: 30px;\n  overflow: hidden;\n  margin-bottom: 4px;\n}\n.enrollment-bar .enroll-fill {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 30px;\n  transition: width 0.4s ease;\n}\n.enrollment-bar .enroll-text {\n  font-size: 11px;\n  color: var(--text-3);\n}\n.att-chips .att-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 4px 10px;\n  border-radius: 30px;\n  font-size: 11px;\n  font-weight: 600;\n}\n.att-chips .att-chip.chip-pending {\n  background: #FEF9C3;\n  color: #92400E;\n}\n.att-chips .att-chip.chip-in {\n  background: #EFF6FF;\n  color: #1D4ED8;\n}\n.att-chips .att-chip.chip-done {\n  background: #F0FDF4;\n  color: #15803D;\n}\n.card-footer {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-top: auto;\n  padding-top: 8px;\n  border-top: 1px solid var(--border);\n  gap: 8px;\n}\n.fee-tag {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text);\n}\n.fee-tag.free {\n  color: var(--success);\n}\n.footer-actions {\n  display: flex;\n  gap: 6px;\n  align-items: center;\n}\n.btn-detail {\n  padding: 6px 12px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-2);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  transition: var(--t);\n}\n.btn-detail:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.btn-qr,\n.btn-receipt {\n  width: 32px;\n  height: 32px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 8px;\n  border: 1px solid var(--border);\n  background: var(--bg);\n  font-size: 14px;\n  color: var(--text-2);\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-qr:hover,\n.btn-receipt:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.btn-register {\n  padding: 6px 14px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  transition: var(--t);\n}\n.btn-register:hover:not(:disabled) {\n  background: var(--primary-h);\n  transform: translateY(-1px);\n}\n.btn-register:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.btn-register.btn-registered {\n  background: var(--accent-light);\n  color: var(--primary);\n  border: 1px solid rgba(46, 125, 107, 0.3);\n}\n.btn-register.btn-completed {\n  background: #F1F5F9;\n  color: #94A3B8;\n}\n.empty-state {\n  grid-column: 1/-1;\n  text-align: center;\n  padding: 60px 20px;\n  color: var(--text-3);\n}\n.empty-state i {\n  font-size: 48px;\n  display: block;\n  margin-bottom: 12px;\n}\n.empty-state p {\n  font-size: 15px;\n  margin: 0 0 16px;\n}\n.empty-state .btn-clear {\n  background: var(--primary);\n  color: white;\n  border: none;\n  padding: 10px 20px;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  transition: var(--t);\n}\n.empty-state .btn-clear:hover {\n  background: var(--primary-h);\n}\n.modal-backdrop {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.6);\n  backdrop-filter: blur(4px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1500;\n  animation: fadeIn 0.2s ease;\n}\n.detail-modal,\n.qr-modal {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  width: 90%;\n  max-width: 580px;\n  box-shadow: var(--shadow-lg);\n  animation: slideUp 0.25s ease;\n  overflow: hidden;\n}\n.dm-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  padding: 20px 24px 0;\n}\n.dm-header .dm-badges {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.dm-body {\n  padding: 16px 24px 20px;\n  max-height: 65vh;\n  overflow-y: auto;\n}\n.dm-title {\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--text);\n  margin: 12px 0 16px;\n}\n.dm-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n}\n@media (max-width: 500px) {\n  .dm-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.dm-item {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n}\n.dm-item i {\n  font-size: 16px;\n  color: var(--accent);\n  margin-top: 2px;\n  flex-shrink: 0;\n}\n.dm-item label {\n  display: block;\n  font-size: 10px;\n  color: var(--text-3);\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  margin-bottom: 2px;\n}\n.dm-item span {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text);\n}\n.dm-desc {\n  margin-top: 16px;\n  padding-top: 16px;\n  border-top: 1px solid var(--border);\n}\n.dm-desc h4 {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-2);\n  margin: 0 0 8px;\n}\n.dm-desc p {\n  font-size: 13px;\n  color: var(--text-2);\n  line-height: 1.7;\n  margin: 0;\n}\n.dm-footer,\n.qm-footer {\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  justify-content: flex-end;\n  gap: 10px;\n  background: var(--bg);\n}\n.close-btn {\n  background: none;\n  border: none;\n  font-size: 20px;\n  color: var(--text-3);\n  cursor: pointer;\n  padding: 4px;\n  border-radius: 6px;\n  transition: var(--t);\n}\n.close-btn:hover {\n  color: var(--danger);\n  background: #FEE2E2;\n}\n.btn-outline-modal {\n  padding: 9px 18px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-2);\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-outline-modal:hover {\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.btn-primary-modal {\n  padding: 9px 18px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  transition: var(--t);\n}\n.btn-primary-modal:hover {\n  background: var(--primary-h);\n}\n.btn-primary-modal.btn-unregister {\n  background: #FEE2E2;\n  color: var(--danger);\n  border: 1px solid #FECACA;\n}\n.btn-primary-modal.btn-unregister:hover {\n  background: #FCA5A5;\n}\n.btn-qr-modal {\n  padding: 9px 18px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  transition: var(--t);\n}\n.btn-qr-modal:hover {\n  background: var(--primary-h);\n}\n.card-qr-row {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  background: var(--accent-light);\n  border: 1px solid rgba(46, 125, 107, 0.2);\n  border-radius: 10px;\n  padding: 8px 12px;\n  cursor: pointer;\n  transition: var(--t);\n}\n.card-qr-row:hover {\n  background: #C7E9DF;\n  border-color: var(--accent);\n}\n.card-qr-thumb {\n  width: 52px;\n  height: 52px;\n  border-radius: 8px;\n  border: 1px solid var(--border);\n  background: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  position: relative;\n  overflow: hidden;\n}\n.card-qr-thumb img {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n}\n.card-qr-thumb .qr-thumb-overlay {\n  position: absolute;\n  inset: 0;\n  background: rgba(20, 54, 45, 0.5);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  opacity: 0;\n  transition: var(--t);\n  color: white;\n  font-size: 16px;\n  cursor: pointer;\n}\n.card-qr-thumb:hover .qr-thumb-overlay {\n  opacity: 1;\n}\n.card-qr-thumb.qr-thumb-pending {\n  background: var(--bg);\n  border-style: dashed;\n  flex-direction: column;\n  gap: 2px;\n}\n.card-qr-thumb.qr-thumb-pending i {\n  font-size: 18px;\n  color: var(--text-3);\n}\n.card-qr-thumb.qr-thumb-pending span {\n  font-size: 8px;\n  color: var(--text-3);\n}\n.card-qr-label {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.card-qr-label strong {\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--primary);\n}\n.card-qr-label span {\n  font-size: 10px;\n  color: var(--text-2);\n}\n.qr-modal {\n  max-width: 440px;\n  display: flex;\n  flex-direction: column;\n}\n.qm-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 18px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  flex-shrink: 0;\n}\n.qm-header-left {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.qm-header-left h3 {\n  font-size: 15px;\n  font-weight: 700;\n  margin: 0;\n  color: white;\n}\n.qm-header-left p {\n  font-size: 11px;\n  opacity: 0.8;\n  margin: 2px 0 0;\n}\n.qm-header-icon {\n  width: 38px;\n  height: 38px;\n  background: rgba(255, 255, 255, 0.15);\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 18px;\n  flex-shrink: 0;\n}\n.qm-body {\n  padding: 20px;\n  text-align: center;\n  overflow-y: auto;\n  max-height: 70vh;\n}\n.qr-frame {\n  width: 260px;\n  height: 260px;\n  border: 2px solid var(--border);\n  border-radius: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 14px;\n  padding: 8px;\n  box-shadow: var(--shadow-md);\n  background: white;\n  position: relative;\n  overflow: hidden;\n}\n.qr-frame img {\n  border-radius: 8px;\n  z-index: 1;\n  position: relative;\n}\n.qr-scan-line {\n  position: absolute;\n  left: 10px;\n  right: 10px;\n  height: 2px;\n  background:\n    linear-gradient(\n      90deg,\n      transparent,\n      var(--accent),\n      transparent);\n  animation: scan-qr 2s ease-in-out infinite;\n  z-index: 2;\n  box-shadow: 0 0 6px rgba(46, 125, 107, 0.5);\n}\n.qr-instruction {\n  font-size: 12px;\n  color: var(--text-2);\n  margin: 0 0 16px;\n  line-height: 1.5;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n}\n.qr-instruction i {\n  color: #2563EB;\n  font-size: 13px;\n}\n.qr-att-status {\n  display: flex;\n  align-items: center;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  overflow: hidden;\n  margin-bottom: 14px;\n  text-align: left;\n}\n.qas-item {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 14px;\n}\n.qas-item i {\n  font-size: 20px;\n  flex-shrink: 0;\n  color: var(--text-3);\n}\n.qas-item div {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.qas-item strong {\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--text-3);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.qas-item span {\n  font-size: 11px;\n  color: var(--text-2);\n}\n.qas-item.qas-done i {\n  color: var(--success);\n}\n.qas-item.qas-done strong {\n  color: var(--success);\n}\n.qas-item.qas-done span {\n  color: var(--text);\n  font-weight: 600;\n}\n.qas-item.qas-pending {\n  opacity: 0.6;\n}\n.qas-divider {\n  width: 1px;\n  background: var(--border);\n  align-self: stretch;\n}\n.qr-reg-details {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  margin-bottom: 14px;\n  text-align: left;\n}\n.qrd-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 12px;\n  color: var(--text-2);\n}\n.qrd-row i {\n  color: var(--accent);\n  font-size: 13px;\n  flex-shrink: 0;\n}\n.qr-cpd-note {\n  background: #F0FDF4;\n  border: 1px solid #BBF7D0;\n  border-radius: 8px;\n  padding: 10px 14px;\n  font-size: 12px;\n  color: #15803D;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-weight: 500;\n  text-align: left;\n}\n.qr-cpd-note i {\n  font-size: 16px;\n  flex-shrink: 0;\n}\n.btn-qr-dl {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 9px 18px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-qr-dl:hover {\n  background: var(--primary-h);\n  transform: translateY(-1px);\n}\n.btn-qr-receipt {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 9px 18px;\n  background: var(--accent-light);\n  color: var(--primary);\n  border: 1px solid rgba(46, 125, 107, 0.3);\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-qr-receipt:hover {\n  background: #C7E9DF;\n}\n@keyframes scan-qr {\n  0% {\n    top: 10px;\n  }\n  50% {\n    top: calc(100% - 12px);\n  }\n  100% {\n    top: 10px;\n  }\n}\n.btn-unregister {\n  width: 30px;\n  height: 30px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 8px;\n  border: 1px solid #FECACA;\n  background: #FEF2F2;\n  font-size: 13px;\n  color: var(--danger);\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-unregister:hover {\n  background: #FCA5A5;\n  border-color: var(--danger);\n}\n.btn-register {\n  padding: 6px 14px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  transition: var(--t);\n}\n.btn-register:hover {\n  background: var(--primary-h);\n  transform: translateY(-1px);\n}\n.att-flow {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding: 12px;\n  background: var(--accent-light);\n  border: 1px solid rgba(46, 125, 107, 0.15);\n  border-radius: 10px;\n  margin-bottom: 4px;\n}\n.att-steps {\n  display: flex;\n  align-items: center;\n  gap: 0;\n  margin-bottom: 4px;\n}\n.att-step {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n  flex-shrink: 0;\n}\n.att-step .step-dot {\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  border: 2px solid var(--border);\n  background: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 12px;\n  color: var(--text-3);\n  transition: var(--t);\n}\n.att-step .step-label {\n  font-size: 9px;\n  font-weight: 600;\n  color: var(--text-3);\n  text-align: center;\n  line-height: 1.3;\n}\n.att-step .step-label small {\n  font-size: 8px;\n  color: var(--accent);\n  display: block;\n}\n.att-step.step-active .step-dot {\n  border-color: var(--accent);\n  color: var(--accent);\n  background: white;\n}\n.att-step.step-done .step-dot {\n  background: var(--success);\n  border-color: var(--success);\n  color: white;\n}\n.att-step.step-done .step-label {\n  color: var(--success);\n}\n.att-step-line {\n  flex: 1;\n  height: 2px;\n  background: var(--border);\n  margin-bottom: 14px;\n  transition: var(--t);\n}\n.att-step-line.line-done {\n  background: var(--success);\n}\n.att-picker-row {\n  width: 100%;\n}\n.att-time-picker {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  background: white;\n  border: 1px solid rgba(46, 125, 107, 0.3);\n  border-radius: 8px;\n  padding: 6px 10px;\n  flex-wrap: wrap;\n}\n.att-time-picker i {\n  color: var(--accent);\n  font-size: 14px;\n  flex-shrink: 0;\n}\n.time-select {\n  flex: 1;\n  min-width: 110px;\n  padding: 5px 8px;\n  border: 1px solid var(--border);\n  border-radius: 6px;\n  font-size: 12px;\n  color: var(--text);\n  background: var(--bg);\n  outline: none;\n  cursor: pointer;\n}\n.time-select:focus {\n  border-color: var(--accent);\n}\n.btn-att-confirm {\n  padding: 6px 14px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: 6px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  transition: var(--t);\n  white-space: nowrap;\n}\n.btn-att-confirm:hover:not(:disabled) {\n  background: var(--primary-h);\n}\n.btn-att-confirm:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.btn-att-confirm.btn-checkout {\n  background: var(--accent);\n}\n.btn-att-confirm.btn-checkout:hover:not(:disabled) {\n  background: #236556;\n}\n.btn-att-cancel {\n  width: 28px;\n  height: 28px;\n  border: 1px solid var(--border);\n  background: var(--bg);\n  border-radius: 6px;\n  font-size: 12px;\n  color: var(--text-3);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n  flex-shrink: 0;\n}\n.btn-att-cancel:hover {\n  border-color: var(--danger);\n  color: var(--danger);\n  background: #FEF2F2;\n}\n.btn-att-action {\n  width: 100%;\n  padding: 8px 14px;\n  border: none;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  transition: var(--t);\n}\n.btn-att-action.btn-checkin {\n  background: var(--primary);\n  color: white;\n}\n.btn-att-action.btn-checkin:hover {\n  background: var(--primary-h);\n  transform: translateY(-1px);\n}\n.btn-att-action.btn-checkout {\n  background: var(--accent);\n  color: white;\n}\n.btn-att-action.btn-checkout:hover {\n  background: #236556;\n  transform: translateY(-1px);\n}\n.att-time-info {\n  font-size: 11px;\n  color: var(--success);\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-weight: 600;\n}\n.att-qr-hint {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  font-size: 11.5px;\n  color: rgba(255, 255, 255, 0.38);\n  background: rgba(46, 125, 107, 0.07);\n  border: 1px solid rgba(46, 125, 107, 0.18);\n  border-radius: 8px;\n  padding: 8px 12px;\n  margin-top: 4px;\n}\n.att-qr-hint i {\n  color: rgba(93, 212, 176, 0.6);\n  font-size: 14px;\n  flex-shrink: 0;\n}\n.att-completed-row {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  font-size: 12px;\n  color: var(--success);\n  font-weight: 600;\n  padding: 6px 10px;\n  background: #F0FDF4;\n  border: 1px solid #BBF7D0;\n  border-radius: 8px;\n}\n.att-completed-row i {\n  font-size: 14px;\n  margin-bottom: 2px;\n}\n.att-completed-row .att-times {\n  font-size: 10px;\n  color: var(--text-2);\n  font-weight: 400;\n}\n.btn-certificate {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 5px 12px;\n  background:\n    linear-gradient(\n      135deg,\n      #14362D,\n      #2E7D6B);\n  color: white;\n  border: none;\n  border-radius: 6px;\n  font-size: 11px;\n  font-weight: 700;\n  cursor: pointer;\n  margin-top: 4px;\n  align-self: flex-start;\n  transition: opacity 0.2s;\n}\n.btn-certificate:hover {\n  opacity: 0.88;\n}\n.btn-certificate i {\n  font-size: 13px;\n}\n@keyframes recFadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(8px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes recPulse {\n  0%, 100% {\n    opacity: 1;\n    transform: scale(1);\n  }\n  50% {\n    opacity: 0.4;\n    transform: scale(0.85);\n  }\n}\n.recommendations-section {\n  margin-bottom: 1.75rem;\n  background:\n    linear-gradient(\n      135deg,\n      rgba(46, 125, 107, 0.05) 0%,\n      rgba(20, 54, 45, 0.03) 100%);\n  border: 1px solid rgba(46, 125, 107, 0.14);\n  border-radius: var(--r-lg);\n  padding: 1.125rem 1.25rem 1.25rem;\n  animation: recFadeIn 0.35s ease both;\n}\n.rec-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n  margin-bottom: 1rem;\n  flex-wrap: wrap;\n}\n.rec-header-left {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.rec-header-left h3 {\n  font-size: 0.9375rem;\n  font-weight: 700;\n  color: var(--text);\n  margin: 0 0 2px;\n  letter-spacing: -0.01em;\n  line-height: 1.2;\n}\n.rec-header-left p {\n  font-size: 0.775rem;\n  color: var(--text-3);\n  margin: 0;\n  line-height: 1.3;\n}\n.rec-header-left p strong {\n  color: var(--accent);\n  font-weight: 600;\n}\n.rec-icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.25rem;\n  height: 2.25rem;\n  border-radius: 0.625rem;\n  background: var(--accent-light);\n  border: 1px solid rgba(46, 125, 107, 0.2);\n  flex-shrink: 0;\n}\n.rec-icon i {\n  font-size: 1rem;\n  color: var(--accent);\n}\n.rec-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  font-size: 0.67rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  color: var(--accent);\n  background: var(--accent-light);\n  border: 1px solid rgba(46, 125, 107, 0.22);\n  border-radius: 100px;\n  padding: 0.3em 0.85em;\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.rec-badge::before {\n  content: "";\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--accent);\n  display: inline-block;\n  animation: recPulse 2s ease-in-out infinite;\n  flex-shrink: 0;\n}\n.rec-cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));\n  gap: 0.75rem;\n}\n.rec-card {\n  display: flex;\n  align-items: center;\n  gap: 0.875rem;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 0.875rem;\n  padding: 0.875rem 1rem;\n  transition:\n    box-shadow 0.18s ease,\n    border-color 0.18s ease,\n    transform 0.18s ease;\n  cursor: default;\n  box-shadow: var(--shadow-sm);\n}\n.rec-card:hover {\n  box-shadow: 0 0 0 1.5px var(--accent), 0 6px 20px rgba(46, 125, 107, 0.12);\n  border-color: var(--accent);\n  transform: translateY(-2px);\n}\n.rc-date {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  width: 3.25rem;\n  height: 3.25rem;\n  border-radius: 0.75rem;\n  background: var(--accent);\n  line-height: 1;\n  gap: 3px;\n}\n.rc-month {\n  font-size: 0.58rem;\n  font-weight: 700;\n  letter-spacing: 0.09em;\n  text-transform: uppercase;\n  color: rgba(255, 255, 255, 0.75);\n}\n.rc-day {\n  font-size: 1.3rem;\n  font-weight: 800;\n  color: #fff;\n  letter-spacing: -0.04em;\n  line-height: 1;\n}\n.rc-body {\n  flex: 1;\n  min-width: 0;\n}\n.rc-body h4 {\n  font-size: 0.875rem;\n  font-weight: 700;\n  color: var(--text);\n  margin: 4px 0 5px;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n  line-height: 1.35;\n  letter-spacing: -0.01em;\n}\n.rc-type-chip {\n  display: inline-block;\n  font-size: 0.6rem;\n  font-weight: 700;\n  letter-spacing: 0.07em;\n  text-transform: uppercase;\n  color: var(--accent);\n  background: var(--accent-light);\n  border: 1px solid rgba(46, 125, 107, 0.18);\n  border-radius: 100px;\n  padding: 0.13em 0.65em;\n  line-height: 1.7;\n}\n.rc-meta {\n  font-size: 0.72rem;\n  color: var(--text-3);\n  margin: 0;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  display: flex;\n  align-items: center;\n  gap: 0.25rem;\n}\n.rc-meta i {\n  font-size: 0.68rem;\n  flex-shrink: 0;\n  color: var(--text-3);\n}\n.rc-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  flex-shrink: 0;\n  font-size: 0.78rem;\n  font-weight: 700;\n  padding: 0.5rem 1rem;\n  border-radius: 0.625rem;\n  border: none;\n  background: var(--accent);\n  color: #fff;\n  cursor: pointer;\n  white-space: nowrap;\n  transition:\n    background 0.16s ease,\n    box-shadow 0.16s ease,\n    transform 0.12s ease;\n  line-height: 1;\n  box-shadow: 0 2px 8px rgba(46, 125, 107, 0.3);\n}\n.rc-btn i {\n  font-size: 0.75rem;\n}\n.rc-btn:hover:not(:disabled) {\n  background: var(--primary);\n  box-shadow: 0 4px 14px rgba(46, 125, 107, 0.38);\n  transform: translateY(-1px);\n}\n.rc-btn:active:not(:disabled) {\n  transform: translateY(0);\n  box-shadow: none;\n}\n.rc-btn:disabled {\n  background: var(--accent-light);\n  color: var(--accent);\n  border: 1px solid rgba(46, 125, 107, 0.2);\n  cursor: default;\n  box-shadow: none;\n}\n@media (max-width: 767px) {\n  .recommendations-section {\n    padding: 1rem;\n  }\n  .rec-cards {\n    grid-template-columns: 1fr;\n  }\n  .rec-card {\n    padding: 0.75rem 0.875rem;\n    gap: 0.75rem;\n  }\n  .rc-date {\n    width: 2.75rem;\n    height: 2.75rem;\n  }\n  .rc-day {\n    font-size: 1.1rem;\n  }\n  .rc-btn {\n    font-size: 0.72rem;\n    padding: 0.4rem 0.75rem;\n  }\n}\n@media (max-width: 480px) {\n  .rec-header {\n    flex-wrap: wrap;\n    gap: 0.5rem;\n  }\n}\n.detail-overlay {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.55);\n  backdrop-filter: blur(4px);\n  display: flex;\n  justify-content: flex-end;\n  z-index: 1400;\n  animation: fadeIn 0.2s ease;\n}\n.detail-panel {\n  width: 520px;\n  max-width: 95vw;\n  background: var(--card);\n  height: 100%;\n  display: flex;\n  flex-direction: column;\n  box-shadow: -8px 0 40px rgba(0, 0, 0, 0.18);\n  animation: slideInRight 0.25s ease;\n  overflow: hidden;\n}\n@media (max-width: 600px) {\n  .detail-panel {\n    width: 100%;\n    max-width: 100%;\n  }\n}\n@keyframes slideInRight {\n  from {\n    transform: translateX(40px);\n    opacity: 0;\n  }\n  to {\n    transform: translateX(0);\n    opacity: 1;\n  }\n}\n.detail-breadcrumb {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 20px;\n  background: var(--bg);\n  border-bottom: 1px solid var(--border);\n  flex-shrink: 0;\n}\n.breadcrumb-back {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  background: none;\n  border: none;\n  font-size: 13px;\n  color: var(--accent);\n  font-weight: 600;\n  cursor: pointer;\n  padding: 4px 8px;\n  border-radius: 6px;\n  transition: var(--t);\n}\n.breadcrumb-back:hover {\n  background: var(--accent-light);\n}\n.breadcrumb-sep {\n  color: var(--text-3);\n  font-size: 14px;\n}\n.breadcrumb-current {\n  font-size: 12px;\n  color: var(--text-2);\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  max-width: 260px;\n}\n.detail-header {\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  padding: 20px 24px;\n  flex-shrink: 0;\n}\n.detail-header.dh-mission {\n  background:\n    linear-gradient(\n      135deg,\n      #4C1D95,\n      #7C3AED);\n}\n.detail-header.dh-seminar {\n  background:\n    linear-gradient(\n      135deg,\n      #1E3A5F,\n      #2563EB);\n}\n.detail-header.dh-convention {\n  background:\n    linear-gradient(\n      135deg,\n      #14362D,\n      #2E7D6B);\n}\n.dh-top {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 10px;\n}\n.dh-top .dh-close {\n  margin-left: auto;\n  background: rgba(255, 255, 255, 0.15);\n  border: none;\n  color: white;\n  width: 28px;\n  height: 28px;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  font-size: 14px;\n  transition: var(--t);\n}\n.dh-top .dh-close:hover {\n  background: rgba(255, 255, 255, 0.3);\n}\n.dh-title {\n  font-size: 18px;\n  font-weight: 800;\n  color: white;\n  margin: 0 0 10px;\n  line-height: 1.3;\n}\n.dh-meta-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n  font-size: 12px;\n  color: rgba(255, 255, 255, 0.8);\n}\n.dh-meta-row span {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.dh-meta-row span i {\n  font-size: 12px;\n}\n.detail-body {\n  flex: 1;\n  overflow-y: auto;\n  padding: 20px 24px;\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.ds-title {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-2);\n  margin: 0 0 8px;\n  display: flex;\n  align-items: center;\n  gap: 7px;\n}\n.ds-title i {\n  color: var(--accent);\n  font-size: 14px;\n}\n.ds-text {\n  font-size: 13px;\n  color: var(--text-2);\n  line-height: 1.7;\n  margin: 0;\n}\n.detail-info-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 10px;\n}\n@media (max-width: 400px) {\n  .detail-info-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.dig-item {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  padding: 10px 12px;\n}\n.dig-item i {\n  font-size: 18px;\n  color: var(--accent);\n  flex-shrink: 0;\n  margin-top: 1px;\n}\n.dig-item div {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n.dig-item small {\n  font-size: 9px;\n  color: var(--text-3);\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.dig-item strong {\n  font-size: 13px;\n  color: var(--text);\n  font-weight: 700;\n  word-break: break-word;\n}\n.detail-att-section,\n.detail-qr-section {\n  border-top: 1px solid var(--border);\n  padding-top: 16px;\n}\n.detail-qr-wrap {\n  display: flex;\n  gap: 16px;\n  align-items: flex-start;\n}\n@media (max-width: 400px) {\n  .detail-qr-wrap {\n    flex-direction: column;\n  }\n}\n.detail-qr-img-box {\n  width: 90px;\n  height: 90px;\n  border: 2px solid var(--border);\n  border-radius: 12px;\n  background: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  position: relative;\n  overflow: hidden;\n  cursor: pointer;\n}\n.detail-qr-img-box img {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n}\n.detail-qr-img-box .dqr-pending {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n}\n.detail-qr-img-box .dqr-pending i {\n  font-size: 28px;\n  color: var(--text-3);\n}\n.detail-qr-img-box .dqr-pending span {\n  font-size: 9px;\n  color: var(--text-3);\n}\n.detail-qr-img-box .dqr-overlay {\n  position: absolute;\n  inset: 0;\n  background: rgba(20, 54, 45, 0.5);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  opacity: 0;\n  transition: var(--t);\n  color: white;\n  font-size: 20px;\n}\n.detail-qr-img-box:hover .dqr-overlay {\n  opacity: 1;\n}\n.detail-qr-hint {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.detail-qr-hint p {\n  font-size: 11px;\n  color: var(--text-2);\n  margin: 0;\n  display: flex;\n  align-items: flex-start;\n  gap: 6px;\n  line-height: 1.5;\n}\n.detail-qr-hint p i {\n  color: var(--accent);\n  flex-shrink: 0;\n  margin-top: 1px;\n}\n.detail-footer {\n  padding: 14px 24px;\n  border-top: 1px solid var(--border);\n  background: var(--bg);\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n  align-items: center;\n  flex-shrink: 0;\n}\n.btn-detail-back {\n  background: none;\n  border: 1px solid var(--border);\n  color: var(--text-2);\n  padding: 8px 14px;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  transition: var(--t);\n}\n.btn-detail-back:hover {\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.btn-detail-register {\n  padding: 8px 18px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  transition: var(--t);\n}\n.btn-detail-register:hover {\n  background: var(--primary-h);\n  transform: translateY(-1px);\n}\n.btn-detail-qr {\n  padding: 8px 14px;\n  background: var(--accent-light);\n  color: var(--primary);\n  border: 1px solid rgba(46, 125, 107, 0.3);\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  transition: var(--t);\n}\n.btn-detail-qr:hover {\n  background: #C7E9DF;\n}\n.btn-detail-receipt {\n  padding: 8px 14px;\n  background: #F0FDF4;\n  color: var(--success);\n  border: 1px solid #BBF7D0;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  transition: var(--t);\n}\n.btn-detail-receipt:hover {\n  background: #DCFCE7;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes slideUp {\n  from {\n    transform: translateY(24px);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.cert-overlay {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.75);\n  backdrop-filter: blur(6px);\n  z-index: 2000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 20px;\n  animation: fadeIn 0.2s ease;\n}\n.cert-modal {\n  background: white;\n  border-radius: 16px;\n  overflow: hidden;\n  width: 100%;\n  max-width: 780px;\n  max-height: 92vh;\n  overflow-y: auto;\n  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);\n}\n.cert-actions {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 14px 20px;\n  background: #F8FAFC;\n  border-bottom: 1px solid #E2E8F0;\n}\n.cert-actions-left {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 15px;\n  font-weight: 700;\n  color: #14362D;\n}\n.cert-actions-left .cert-modal-icon {\n  font-size: 22px;\n  color: #2E7D6B;\n}\n.cert-actions-right {\n  display: flex;\n  gap: 8px;\n}\n.ca-btn {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 16px;\n  border-radius: 8px;\n  border: none;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: opacity 0.2s;\n}\n.ca-btn.ca-print {\n  background: #14362D;\n  color: white;\n}\n.ca-btn.ca-print:hover {\n  opacity: 0.88;\n}\n.ca-btn.ca-close {\n  background: #F1F5F9;\n  color: #64748B;\n}\n.ca-btn.ca-close:hover {\n  background: #E2E8F0;\n}\n.cert-loading {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  padding: 60px;\n  font-size: 15px;\n  color: #64748B;\n}\n.cert-loading i {\n  animation: spin 0.8s linear infinite;\n  font-size: 20px;\n}\n.certificate {\n  padding: 48px 56px;\n  font-family: "Georgia", serif;\n  background: white;\n  color: #1A1A1A;\n}\n@media (max-width: 600px) {\n  .certificate {\n    padding: 32px 24px;\n  }\n}\n.cert-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 20px;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.cert-logo-row {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.cert-logo-circle {\n  width: 56px;\n  height: 56px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      #14362D,\n      #2E7D6B);\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 26px;\n  flex-shrink: 0;\n}\n.cert-org {\n  font-size: 16px;\n  font-weight: 700;\n  color: #14362D;\n}\n.cert-org-sub {\n  font-size: 11px;\n  color: #64748B;\n  margin-top: 2px;\n}\n.cert-receipt-no {\n  font-size: 11px;\n  color: #94A3B8;\n  font-family: monospace;\n}\n.cert-gold-bar {\n  height: 4px;\n  background:\n    linear-gradient(\n      90deg,\n      #B8960C,\n      #F2C94C,\n      #B8960C);\n  border-radius: 2px;\n  margin: 20px 0;\n}\n.cert-body {\n  text-align: center;\n  padding: 20px 0;\n}\n.cert-presents {\n  font-size: 14px;\n  color: #64748B;\n  margin-bottom: 8px;\n  letter-spacing: 0.5px;\n}\n.cert-name {\n  font-size: 36px;\n  font-weight: 700;\n  color: #14362D;\n  border-bottom: 2px solid #B8960C;\n  display: inline-block;\n  padding-bottom: 4px;\n  margin-bottom: 16px;\n}\n@media (max-width: 600px) {\n  .cert-name {\n    font-size: 28px;\n  }\n}\n.cert-event-title {\n  font-size: 22px;\n  font-weight: 700;\n  color: #0F172A;\n  margin-bottom: 14px;\n  line-height: 1.3;\n}\n@media (max-width: 600px) {\n  .cert-event-title {\n    font-size: 18px;\n  }\n}\n.cert-event-meta {\n  display: flex;\n  justify-content: center;\n  gap: 20px;\n  flex-wrap: wrap;\n  font-size: 13px;\n  color: #475569;\n  margin-bottom: 24px;\n}\n.cert-event-meta span {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.cert-event-meta i {\n  color: #2E7D6B;\n}\n.cert-cpd-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 20px;\n  background:\n    linear-gradient(\n      135deg,\n      #14362D,\n      #2E7D6B);\n  color: white;\n  padding: 18px 28px;\n  border-radius: 16px;\n  margin-bottom: 24px;\n  text-align: left;\n}\n.cpd-badge-circle {\n  width: 72px;\n  height: 72px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.2);\n  border: 3px solid rgba(255, 255, 255, 0.4);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.cpd-badge-circle .cpd-num {\n  font-size: 28px;\n  font-weight: 800;\n  line-height: 1;\n}\n.cpd-badge-circle .cpd-lbl {\n  font-size: 9px;\n  text-align: center;\n  opacity: 0.85;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.cpd-badge-text strong {\n  display: block;\n  font-size: 14px;\n  font-weight: 700;\n  margin-bottom: 4px;\n}\n.cpd-badge-text span {\n  font-size: 12px;\n  opacity: 0.8;\n}\n.cert-attendance {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 16px;\n  font-size: 13px;\n  color: #475569;\n  margin-bottom: 8px;\n}\n.cert-attendance i {\n  color: #2E7D6B;\n  margin-right: 4px;\n}\n.cert-attendance .ca-sep {\n  color: #CBD5E1;\n}\n.cert-foot {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  padding: 24px 0 0;\n}\n.cf-sig {\n  text-align: center;\n  flex: 1;\n}\n.cf-sig-line {\n  height: 1px;\n  background: #0F172A;\n  width: 160px;\n  margin: 0 auto 8px;\n}\n.cf-sig-name {\n  font-size: 13px;\n  font-weight: 700;\n  color: #0F172A;\n}\n.cf-sig-title {\n  font-size: 11px;\n  color: #64748B;\n}\n.cf-seal {\n  text-align: center;\n  flex: 0 0 auto;\n  padding: 0 24px;\n}\n.cf-seal-circle {\n  width: 80px;\n  height: 80px;\n  border-radius: 50%;\n  border: 3px double #B8960C;\n  color: #B8960C;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 2px;\n}\n.cf-seal-circle i {\n  font-size: 22px;\n}\n.cf-seal-circle span {\n  font-size: 8px;\n  font-weight: 700;\n  letter-spacing: 0.5px;\n  text-align: center;\n}\n.cert-footnote {\n  text-align: center;\n  font-size: 10px;\n  color: #94A3B8;\n  margin-top: 24px;\n  border-top: 1px solid #E2E8F0;\n  padding-top: 12px;\n}\n.btn-waitlist {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 16px;\n  background:\n    linear-gradient(\n      135deg,\n      #7C3AED,\n      #A855F7);\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: 200ms ease;\n}\n.btn-waitlist:hover {\n  opacity: 0.85;\n  transform: translateY(-1px);\n}\n.btn-on-waitlist {\n  background:\n    linear-gradient(\n      135deg,\n      #D97706,\n      #F59E0B);\n}\n.full-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 6px 12px;\n  background: #FEF2F2;\n  border: 1px solid #FECACA;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--danger);\n}\n@media print {\n  body > *:not(app-root) {\n    display: none !important;\n  }\n  .no-print {\n    display: none !important;\n  }\n  .cert-overlay {\n    position: static;\n    background: none;\n    padding: 0;\n  }\n  .cert-modal {\n    box-shadow: none;\n    max-height: none;\n    border-radius: 0;\n  }\n  .certificate {\n    padding: 20px 30px;\n  }\n  @page {\n    size: A4 landscape;\n    margin: 10mm;\n  }\n}\n.hub-header {\n  margin-bottom: 0;\n}\n.hub-header .hub-title-row {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  flex-wrap: wrap;\n}\n.hub-header .hub-title-row .hub-view-toggle {\n  margin-left: auto;\n  display: flex;\n  gap: 4px;\n  background: var(--card, #fff);\n  border: 1px solid var(--border, #e2e8e6);\n  border-radius: 10px;\n  padding: 4px;\n}\n.hub-header .hub-title-row .hub-view-toggle .hvt-btn {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 6px 14px;\n  border-radius: 7px;\n  border: none;\n  background: transparent;\n  color: var(--text-2, #4b5c55);\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.hub-header .hub-title-row .hub-view-toggle .hvt-btn.active {\n  background: var(--accent-light, #e8f5f0);\n  color: var(--primary, #14362d);\n  border: 1.5px solid var(--accent, #2e7d6b);\n}\n.hub-header .hub-title-row .hub-view-toggle .hvt-btn:hover:not(.active) {\n  background: var(--accent-light, #e8f5f0);\n}\n.pill-seminar {\n  background: rgba(37, 99, 235, 0.18);\n  color: rgb(19.4285714286, 79.6571428571, 211.7714285714);\n  border: 1px solid rgba(37, 99, 235, 0.35);\n  font-weight: 800;\n}\n.pill-convention {\n  background: rgba(124, 58, 237, 0.18);\n  color: rgb(99.3153488372, 21.2818604651, 232.9181395349);\n  border: 1px solid rgba(124, 58, 237, 0.35);\n  font-weight: 800;\n}\n.pill-webinar {\n  background: rgba(8, 145, 178, 0.18);\n  color: rgb(6.2451612903, 113.1935483871, 138.9548387097);\n  border: 1px solid rgba(8, 145, 178, 0.35);\n  font-weight: 800;\n}\n.pill-medical-mission {\n  background: rgba(190, 24, 93, 0.18);\n  color: rgb(153.7757009346, 19.4242990654, 75.2691588785);\n  border: 1px solid rgba(190, 24, 93, 0.35);\n  font-weight: 800;\n}\n.pill-workshop {\n  background: rgba(217, 119, 6, 0.18);\n  color: rgb(177.2977578475, 97.2278026906, 4.9022421525);\n  border: 1px solid rgba(217, 119, 6, 0.35);\n  font-weight: 800;\n}\n.strip-seminar {\n  background: #2563eb;\n}\n.strip-convention {\n  background: #7c3aed;\n}\n.strip-webinar {\n  background: #0891b2;\n}\n.strip-medical-mission {\n  background: #be185d;\n}\n.strip-workshop {\n  background: #d97706;\n}\n.cal-root {\n  display: grid;\n  grid-template-columns: 1fr 340px;\n  gap: 20px;\n  margin-top: 20px;\n  align-items: start;\n}\n@media (max-width: 960px) {\n  .cal-root {\n    grid-template-columns: 1fr;\n  }\n}\n.cal-panel {\n  background: #fff;\n  border-radius: 18px;\n  border: 1px solid var(--border, #e2e8e6);\n  padding: 22px 20px 16px;\n  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(255, 255, 255, 0.9) inset;\n}\n.cal-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 18px;\n}\n.cal-head-left {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.cal-month-wrap {\n  display: flex;\n  align-items: baseline;\n  gap: 6px;\n}\n.cal-month-name {\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--primary, #14362d);\n  letter-spacing: -0.3px;\n}\n.cal-year {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-3, #7b9085);\n}\n.cal-nav-btn {\n  width: 34px;\n  height: 34px;\n  border-radius: 10px;\n  border: 1.5px solid var(--border, #e2e8e6);\n  background: #fff;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--text-2, #4b5c55);\n  font-size: 13px;\n  transition: all 0.18s;\n}\n.cal-nav-btn:hover {\n  background: var(--primary, #14362d);\n  border-color: var(--primary, #14362d);\n  color: #fff;\n  box-shadow: 0 2px 8px rgba(20, 54, 45, 0.2);\n}\n.cal-head-right {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.cal-event-tally {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--text-3, #7b9085);\n  background: #f4f7f6;\n  padding: 5px 10px;\n  border-radius: 20px;\n  border: 1px solid var(--border, #e2e8e6);\n}\n.cal-event-tally i {\n  color: var(--accent, #2e7d6b);\n}\n.cal-today-btn {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  padding: 6px 14px;\n  border-radius: 10px;\n  border: 1.5px solid var(--accent, #2e7d6b);\n  background: transparent;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--accent, #2e7d6b);\n  cursor: pointer;\n  transition: all 0.18s;\n}\n.cal-today-btn i {\n  font-size: 10px;\n}\n.cal-today-btn:hover {\n  background: var(--primary, #14362d);\n  border-color: var(--primary, #14362d);\n  color: #fff;\n  box-shadow: 0 2px 8px rgba(20, 54, 45, 0.22);\n}\n.cal-weekdays {\n  display: grid;\n  grid-template-columns: repeat(7, 1fr);\n  margin-bottom: 6px;\n  border-bottom: 1px solid var(--border, #e2e8e6);\n  padding-bottom: 8px;\n}\n.cal-wd {\n  text-align: center;\n  font-size: 10px;\n  font-weight: 800;\n  color: var(--text-3, #7b9085);\n  letter-spacing: 0.6px;\n  text-transform: uppercase;\n  padding: 2px 0;\n}\n.cal-wd.cal-wd-weekend {\n  color: #cbd5e1;\n}\n.cal-grid {\n  display: grid;\n  grid-template-columns: repeat(7, 1fr);\n  gap: 4px;\n}\n.cal-cell {\n  min-height: 92px;\n  border-radius: 10px;\n  padding: 8px 5px 6px;\n  cursor: pointer;\n  transition:\n    background 0.14s,\n    box-shadow 0.14s,\n    transform 0.1s;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 3px;\n  position: relative;\n  border: 1.5px solid transparent;\n}\n.cal-cell:hover:not(.cal-other) {\n  background: var(--accent-light, #e8f5f0);\n  border-color: #c8e6de;\n  transform: translateY(-1px);\n  box-shadow: 0 3px 10px rgba(20, 54, 45, 0.08);\n}\n.cal-cell.cal-other {\n  opacity: 0.28;\n  cursor: default;\n  pointer-events: none;\n}\n.cal-cell.cal-weekend:not(.cal-today):not(.cal-selected) {\n  background: #fafbfc;\n}\n.cal-cell.cal-today {\n  background: var(--accent-light, #e8f5f0);\n  border-color: var(--accent, #2e7d6b);\n  border-width: 2px;\n  box-shadow: 0 3px 12px rgba(46, 125, 107, 0.2);\n}\n.cal-cell.cal-today .cal-day-num {\n  color: var(--primary, #14362d);\n  font-weight: 900;\n}\n.cal-cell.cal-today .cal-pill {\n  opacity: 1;\n}\n.cal-cell.cal-selected:not(.cal-today) {\n  background: var(--accent-light, #e8f5f0);\n  border-color: var(--accent, #2e7d6b);\n  box-shadow: 0 2px 10px rgba(46, 125, 107, 0.15);\n}\n.cal-cell.cal-selected:not(.cal-today) .cal-day-num {\n  color: var(--primary, #14362d);\n  font-weight: 800;\n}\n.cal-cell.cal-has-ev .cal-day-num {\n  font-weight: 700;\n  color: var(--primary, #14362d);\n}\n.cal-day-num {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--text, #0f2018);\n  line-height: 1;\n  margin-bottom: 3px;\n}\n.cal-pills {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  width: 100%;\n  align-items: center;\n}\n.cal-pill {\n  font-size: 10px;\n  font-weight: 700;\n  padding: 2px 6px;\n  border-radius: 20px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  max-width: 94%;\n  width: 94%;\n  text-align: center;\n  letter-spacing: 0.2px;\n  text-transform: uppercase;\n  line-height: 1.3;\n}\n.cal-pill-more {\n  font-size: 9px;\n  font-weight: 700;\n  color: var(--text-3, #7b9085);\n  background: #f1f5f9;\n  border-radius: 20px;\n  padding: 2px 6px;\n  border: 1px solid #e2e8f0;\n}\n.cal-legend {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-wrap: wrap;\n  margin-top: 14px;\n  padding-top: 12px;\n  border-top: 1px solid var(--border, #e2e8e6);\n}\n.cal-leg-label {\n  font-size: 10px;\n  font-weight: 600;\n  color: var(--text-3, #7b9085);\n  margin-right: 2px;\n}\n.cal-leg-chip {\n  font-size: 10px;\n  font-weight: 700;\n  padding: 3px 10px;\n  border-radius: 20px;\n  letter-spacing: 0.3px;\n  text-transform: uppercase;\n  cursor: default;\n}\n.cal-agenda {\n  background: #fff;\n  border-radius: 18px;\n  border: 1px solid var(--border, #e2e8e6);\n  padding: 20px;\n  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);\n  min-height: 420px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.cal-agenda-empty {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  gap: 4px;\n  padding: 24px 16px;\n}\n.cal-ae-icon {\n  width: 54px;\n  height: 54px;\n  border-radius: 16px;\n  background: var(--accent-light, #e8f5f0);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: var(--accent, #2e7d6b);\n  margin-bottom: 8px;\n}\n.cal-ae-title {\n  font-size: 15px;\n  font-weight: 700;\n  color: var(--text, #0f2018);\n  margin: 0;\n}\n.cal-ae-sub {\n  font-size: 12px;\n  color: var(--text-3, #7b9085);\n  margin: 0;\n}\n.cal-month-summary {\n  display: flex;\n  align-items: center;\n  gap: 0;\n  margin-top: 20px;\n  background: #f4f7f6;\n  border-radius: 12px;\n  border: 1px solid var(--border, #e2e8e6);\n  overflow: hidden;\n}\n.cal-ms-item {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 10px 8px;\n}\n.cal-ms-sep {\n  width: 1px;\n  height: 36px;\n  background: var(--border, #e2e8e6);\n}\n.cal-ms-num {\n  font-size: 1.3rem;\n  font-weight: 800;\n  color: var(--primary, #14362d);\n  line-height: 1;\n}\n.cal-ms-num.reg {\n  color: #2563eb;\n}\n.cal-ms-num.cpd {\n  color: var(--accent, #2e7d6b);\n}\n.cal-ms-lbl {\n  font-size: 9px;\n  font-weight: 600;\n  color: var(--text-3, #7b9085);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  margin-top: 2px;\n}\n.cal-agenda-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 12px 16px;\n  background: var(--accent-light, #e8f5f0);\n  border: 1.5px solid #c8e6de;\n  border-radius: 12px;\n  color: var(--text, #0f2018);\n}\n.cal-ah-date {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.cal-ah-num {\n  font-size: 2.2rem;\n  font-weight: 900;\n  line-height: 1;\n  color: var(--primary, #14362d);\n}\n.cal-ah-weekday {\n  display: block;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text, #0f2018);\n}\n.cal-ah-month {\n  display: block;\n  font-size: 11px;\n  color: var(--text-2, #4b5c55);\n}\n.cal-ah-count {\n  font-size: 11px;\n  font-weight: 700;\n  background: rgba(46, 125, 107, 0.12);\n  padding: 4px 10px;\n  border-radius: 20px;\n  border: 1px solid rgba(46, 125, 107, 0.25);\n  color: var(--primary, #14362d);\n}\n.cal-agenda-none {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 32px;\n  color: var(--text-3, #7b9085);\n}\n.cal-agenda-none i {\n  font-size: 28px;\n  opacity: 0.4;\n  margin-bottom: 8px;\n}\n.cal-agenda-none p {\n  font-size: 13px;\n  margin: 0;\n}\n.cal-agenda-list {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.cal-ag-card {\n  display: flex;\n  align-items: stretch;\n  border-radius: 12px;\n  border: 1.5px solid var(--border, #e2e8e6);\n  background: #fff;\n  cursor: pointer;\n  overflow: hidden;\n  transition:\n    box-shadow 0.18s,\n    transform 0.14s,\n    border-color 0.14s;\n}\n.cal-ag-card:hover {\n  box-shadow: 0 4px 16px rgba(20, 54, 45, 0.1);\n  transform: translateX(2px);\n  border-color: #c8e6de;\n}\n.cal-ag-card.ag-registered {\n  border-color: var(--accent, #2e7d6b);\n  background: #fafffe;\n}\n.ag-strip {\n  width: 4px;\n  flex-shrink: 0;\n  background: var(--text-3, #cbd5e1);\n}\n.ag-body {\n  flex: 1;\n  padding: 13px 13px 11px;\n  min-width: 0;\n}\n.ag-top {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin-bottom: 7px;\n  flex-wrap: wrap;\n}\n.ag-type-pill {\n  font-size: 10px;\n  font-weight: 700;\n  padding: 3px 8px;\n  border-radius: 20px;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.ag-status {\n  display: flex;\n  align-items: center;\n  gap: 3px;\n  font-size: 10px;\n  font-weight: 700;\n  padding: 3px 8px;\n  border-radius: 20px;\n}\n.ag-status.astat-upcoming {\n  background: #eff6ff;\n  color: #2563eb;\n}\n.ag-status.astat-ongoing {\n  background: #f0fdf4;\n  color: #16a34a;\n}\n.ag-status.astat-completed {\n  background: #f8fafc;\n  color: #64748b;\n}\n.ag-status i {\n  font-size: 9px;\n}\n.ag-reg-badge {\n  display: flex;\n  align-items: center;\n  gap: 3px;\n  font-size: 10px;\n  font-weight: 700;\n  padding: 3px 8px;\n  border-radius: 20px;\n  background: #e8f5f0;\n  color: #15803d;\n}\n.ag-reg-badge i {\n  font-size: 9px;\n}\n.ag-title {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text, #0f2018);\n  margin: 0 0 6px;\n  line-height: 1.35;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.ag-meta {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 12px;\n  color: var(--text-2, #4b5c55);\n  margin-bottom: 8px;\n  flex-wrap: wrap;\n}\n.ag-meta-item {\n  display: flex;\n  align-items: center;\n  gap: 3px;\n}\n.ag-meta-item i {\n  font-size: 10px;\n}\n.ag-meta-sep {\n  color: #cbd5e1;\n  font-size: 10px;\n}\n.ag-footer {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-wrap: wrap;\n}\n.ag-cpd {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--primary, #14362d);\n  background: #f0faf5;\n  padding: 3px 9px;\n  border-radius: 20px;\n}\n.ag-cpd i {\n  font-size: 10px;\n}\n.ag-att {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 11px;\n  font-weight: 700;\n  padding: 3px 9px;\n  border-radius: 20px;\n}\n.ag-att.checked-in {\n  background: #fffbeb;\n  color: #d97706;\n}\n.ag-att.completed {\n  background: #f0fdf4;\n  color: #16a34a;\n}\n.ag-att i {\n  font-size: 10px;\n}\n.ag-caret {\n  display: flex;\n  align-items: center;\n  padding: 0 12px;\n  color: #cbd5e1;\n  font-size: 11px;\n  transition: color 0.15s;\n}\n.cal-ag-card:hover .ag-caret {\n  color: var(--accent, #2e7d6b);\n}\n.card-qr-scan-cta {\n  margin: 8px 0 4px;\n}\n.card-qr-scan-cta .btn-scan-qr {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 10px;\n  background:\n    linear-gradient(\n      135deg,\n      #14362d 0%,\n      #1a5c49 100%);\n  color: white;\n  border: none;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.card-qr-scan-cta .btn-scan-qr:hover {\n  opacity: 0.88;\n  transform: translateY(-1px);\n}\n.card-qr-scan-cta .btn-scan-qr i {\n  font-size: 16px;\n}\n.event-qr-card-member {\n  margin-top: 20px;\n  background: #fff;\n  border: 1.5px solid #d4e9e0;\n  border-radius: 18px;\n  overflow: hidden;\n  box-shadow: 0 4px 18px rgba(20, 54, 45, 0.07);\n  transition: box-shadow 0.3s;\n}\n.event-qr-card-member:hover {\n  box-shadow: 0 8px 28px rgba(20, 54, 45, 0.13);\n}\n.eqcm-header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 16px 18px 14px;\n  background:\n    linear-gradient(\n      135deg,\n      #f0faf5 0%,\n      #e4f4ed 100%);\n  border-bottom: 1px solid #d4e9e0;\n}\n.eqcm-header .eqcm-header-left {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  flex: 1;\n}\n.eqcm-header .eqcm-icon {\n  width: 42px;\n  height: 42px;\n  background:\n    linear-gradient(\n      135deg,\n      #14362d,\n      #2e7d6b);\n  border-radius: 11px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: white;\n  font-size: 18px;\n  flex-shrink: 0;\n  box-shadow: 0 3px 10px rgba(20, 54, 45, 0.25);\n}\n.eqcm-header .eqcm-title {\n  font-size: 15px;\n  font-weight: 800;\n  color: #0f2018;\n  margin: 0 0 3px;\n}\n.eqcm-header .eqcm-sub {\n  font-size: 11px;\n  color: #4b5c55;\n  margin: 0;\n  line-height: 1.4;\n}\n.eqcm-status-pill {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  padding: 5px 11px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 700;\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.eqcm-status-pill.pill-pending {\n  background: #fef3c7;\n  color: #92400e;\n  border: 1px solid #fde68a;\n}\n.eqcm-status-pill.pill-registered {\n  background: #eff6ff;\n  color: #1d4ed8;\n  border: 1px solid #bfdbfe;\n}\n.eqcm-status-pill.pill-checkin {\n  background: #f0fdf4;\n  color: #15803d;\n  border: 1px solid #86efac;\n}\n.eqcm-status-pill.pill-done {\n  background: #f0fdf4;\n  color: #15803d;\n  border: 1px solid #86efac;\n}\n.eqcm-body {\n  display: grid;\n  grid-template-columns: 160px 1fr;\n  gap: 0;\n  min-height: 220px;\n}\n@media (max-width: 500px) {\n  .eqcm-body {\n    grid-template-columns: 1fr;\n  }\n}\n.eqcm-qr-box {\n  background:\n    linear-gradient(\n      160deg,\n      #0e2a23 0%,\n      #14362d 100%);\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 10px;\n}\n.eqcm-qr-box .eqcm-qr-label-top {\n  font-size: 10px;\n  font-weight: 700;\n  color: #5ee8b8;\n  letter-spacing: 0.8px;\n  text-transform: uppercase;\n}\n.eqcm-qr-box .eqcm-qr-img-wrap {\n  position: relative;\n  width: 120px;\n  height: 120px;\n  border-radius: 12px;\n  overflow: hidden;\n  border: 3px solid rgba(255, 255, 255, 0.2);\n}\n.eqcm-qr-box .eqcm-qr-img-wrap .eqcm-qr-img {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  background: white;\n  border-radius: 9px;\n}\n.eqcm-qr-box .eqcm-qr-img-wrap .eqcm-qr-hover-overlay {\n  display: none;\n  opacity: 0;\n  transition: opacity 0.25s ease;\n  border-radius: 9px;\n  color: white;\n}\n.eqcm-qr-box .eqcm-qr-img-wrap .eqcm-qr-hover-overlay i {\n  font-size: 22px;\n  color: #5ee8b8;\n}\n.eqcm-qr-box .eqcm-qr-img-wrap .eqcm-qr-hover-overlay span {\n  font-size: 11px;\n  font-weight: 700;\n  color: #5ee8b8;\n}\n.eqcm-qr-box .eqcm-save-qr-btn {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 6px 14px;\n  background: rgba(255, 255, 255, 0.12);\n  border: 1px solid rgba(255, 255, 255, 0.25);\n  border-radius: 8px;\n  color: #5ee8b8;\n  font-size: 12px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: background 0.18s;\n  width: 100%;\n}\n.eqcm-qr-box .eqcm-save-qr-btn:hover {\n  background: rgba(255, 255, 255, 0.2);\n}\n.eqcm-qr-box .eqcm-save-qr-btn i {\n  font-size: 13px;\n}\n.eqcm-qr-box .eqcm-qr-caption {\n  font-size: 10px;\n  color: rgba(255, 255, 255, 0.6);\n  text-align: center;\n  margin: 0;\n  line-height: 1.4;\n}\n.eqcm-qr-box .eqcm-qr-caption i {\n  color: #5ee8b8;\n  margin-right: 3px;\n}\n.eqcm-qr-box .eqcm-qr-caption strong {\n  color: rgba(255, 255, 255, 0.9);\n}\n.eqcm-qr-box.eqcm-qr-pending {\n  justify-content: center;\n}\n.eqcm-qr-box.eqcm-qr-pending .eqcm-qr-placeholder {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  color: rgba(255, 255, 255, 0.4);\n}\n.eqcm-qr-box.eqcm-qr-pending .eqcm-qr-placeholder i {\n  font-size: 32px;\n}\n.eqcm-qr-box.eqcm-qr-pending .eqcm-qr-placeholder span {\n  font-size: 11px;\n}\n.eqcm-scanner-side {\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  background: #fafdfb;\n}\n.eqcm-scanner-side .eqcm-instructions {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.eqcm-scanner-side .eqcm-step {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  font-size: 12px;\n  color: #4b5c55;\n  line-height: 1.4;\n}\n.eqcm-scanner-side .eqcm-step .step-num {\n  min-width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      #14362d,\n      #2e7d6b);\n  color: white;\n  font-size: 11px;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.eqcm-scanner-side .eqcm-step strong {\n  color: #14362d;\n}\n.eqcm-scanner-side .eqcm-scan-btn {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 11px;\n  background:\n    linear-gradient(\n      135deg,\n      #14362d 0%,\n      #1a5c49 100%);\n  color: white;\n  border: none;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.22s;\n  letter-spacing: 0.3px;\n  box-shadow: 0 3px 12px rgba(20, 54, 45, 0.25);\n}\n.eqcm-scanner-side .eqcm-scan-btn:hover {\n  background:\n    linear-gradient(\n      135deg,\n      #0e2a23 0%,\n      #14362d 100%);\n  transform: translateY(-2px);\n  box-shadow: 0 6px 18px rgba(20, 54, 45, 0.35);\n}\n.eqcm-scanner-side .eqcm-scan-btn:active {\n  transform: translateY(0);\n}\n.eqcm-scanner-side .eqcm-scan-btn i {\n  font-size: 16px;\n}\n.eqcm-steps-row {\n  display: flex;\n  align-items: center;\n  padding: 14px 18px;\n  border-top: 1px solid #e8f2ed;\n  background: #f8fbf9;\n  gap: 0;\n}\n.eqcm-steps-row .eqcm-step-item {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex: 1;\n}\n.eqcm-steps-row .eqcm-step-item.step-done .eqcm-step-dot {\n  background:\n    linear-gradient(\n      135deg,\n      #14362d,\n      #2e7d6b);\n  color: white;\n  border-color: #14362d;\n}\n.eqcm-steps-row .eqcm-step-item .eqcm-step-dot {\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  border: 2px solid #d4e9e0;\n  background: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #7b9085;\n  font-size: 14px;\n  flex-shrink: 0;\n  transition: all 0.2s;\n}\n.eqcm-steps-row .eqcm-step-item .eqcm-step-info {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n}\n.eqcm-steps-row .eqcm-step-item .eqcm-step-info .eqcm-step-label {\n  font-size: 12px;\n  font-weight: 700;\n  color: #0f2018;\n}\n.eqcm-steps-row .eqcm-step-item .eqcm-step-info small {\n  font-size: 10px;\n  color: #7b9085;\n}\n.eqcm-steps-row .eqcm-step-item .eqcm-step-info .step-pending {\n  color: #b0c4bb;\n  font-style: italic;\n}\n.eqcm-steps-row .eqcm-step-line {\n  flex: 0 0 24px;\n  height: 2px;\n  background: #d4e9e0;\n  margin: 0 4px;\n  border-radius: 2px;\n}\n.eqcm-steps-row .eqcm-step-line.line-done {\n  background:\n    linear-gradient(\n      90deg,\n      #14362d,\n      #2e7d6b);\n}\n.detail-att-complete {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px;\n  background: #f0fdf4;\n  border: 1.5px solid #86efac;\n  border-radius: 12px;\n  margin-top: 14px;\n  color: #15803d;\n}\n.detail-att-complete i {\n  font-size: 24px;\n  flex-shrink: 0;\n}\n.detail-att-complete div {\n  flex: 1;\n}\n.detail-att-complete div strong {\n  display: block;\n  font-size: 14px;\n  font-weight: 700;\n}\n.detail-att-complete div span {\n  font-size: 12px;\n  color: #16a34a;\n}\n.detail-att-complete .btn-certificate-detail {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  padding: 6px 12px;\n  background: #16a34a;\n  color: white;\n  border: none;\n  border-radius: 7px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.detail-att-complete .btn-certificate-detail:hover {\n  background: #15803d;\n}\n.btn-detail-scan {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  padding: 10px 18px;\n  background:\n    linear-gradient(\n      135deg,\n      #14362d,\n      #2e7d6b);\n  color: white;\n  border: none;\n  border-radius: 9px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.btn-detail-scan:hover {\n  opacity: 0.88;\n}\n.btn-detail-scan i {\n  font-size: 15px;\n}\n.member-scan-section {\n  margin-top: 16px;\n}\n.member-scanner-card {\n  background: #0e2a23;\n  border-radius: 14px;\n  overflow: hidden;\n}\n.member-scanner-card .msc-header {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 14px;\n  background: rgba(255, 255, 255, 0.07);\n  color: white;\n  font-size: 13px;\n  font-weight: 700;\n}\n.member-scanner-card .msc-header i {\n  font-size: 15px;\n  color: #5ee8b8;\n}\n.member-scanner-card .msc-header .msc-close {\n  margin-left: auto;\n  width: 28px;\n  height: 28px;\n  border-radius: 6px;\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  background: transparent;\n  color: white;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 12px;\n}\n.member-scanner-card .msc-header .msc-close:hover {\n  background: rgba(255, 255, 255, 0.15);\n}\n.member-scanner-card .msc-status-bar {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  padding: 6px 14px;\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.7);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.08);\n}\n.member-scanner-card .msc-status-bar .msc-dot {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n}\n.member-scanner-card .msc-status-bar .msc-dot.dot-live {\n  background: #5ee8b8;\n  animation: pulse-green 1.5s infinite;\n}\n.member-scanner-card .msc-status-bar .msc-dot.dot-off {\n  background: #ef4444;\n}\n.member-scanner-card .eqcm-direct-btn {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 9px;\n  margin-top: 8px;\n  background: rgba(94, 232, 184, 0.12);\n  color: #5ee8b8;\n  border: 1px solid rgba(94, 232, 184, 0.35);\n  border-radius: 10px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s;\n  letter-spacing: 0.3px;\n}\n.member-scanner-card .eqcm-direct-btn:hover {\n  background: rgba(94, 232, 184, 0.22);\n  border-color: #5ee8b8;\n}\n.member-scanner-card .eqcm-direct-btn i {\n  font-size: 14px;\n}\n.member-scanner-card .msc-tabs {\n  display: flex;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.12);\n}\n.member-scanner-card .msc-tab {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 10px 0;\n  background: transparent;\n  border: none;\n  color: rgba(255, 255, 255, 0.5);\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: color 0.15s, border-bottom 0.15s;\n  border-bottom: 2px solid transparent;\n}\n.member-scanner-card .msc-tab i {\n  font-size: 13px;\n}\n.member-scanner-card .msc-tab.active {\n  color: #5ee8b8;\n  border-bottom-color: #5ee8b8;\n}\n.member-scanner-card .msc-tab:hover:not(.active) {\n  color: rgba(255, 255, 255, 0.8);\n}\n.member-scanner-card .msc-viewport {\n  position: relative;\n  background: black;\n  min-height: 220px;\n}\n.member-scanner-card .msc-viewport #member-qr-reader {\n  width: 100%;\n  min-height: 200px;\n}\n.member-scanner-card .msc-viewport .msc-corners {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n}\n.member-scanner-card .msc-viewport .msc-corners .msc-corner {\n  position: absolute;\n  width: 20px;\n  height: 20px;\n  border-color: #5ee8b8;\n  border-style: solid;\n}\n.member-scanner-card .msc-viewport .msc-corners .msc-corner.tl {\n  top: 12px;\n  left: 12px;\n  border-width: 3px 0 0 3px;\n  border-radius: 3px 0 0 0;\n}\n.member-scanner-card .msc-viewport .msc-corners .msc-corner.tr {\n  top: 12px;\n  right: 12px;\n  border-width: 3px 3px 0 0;\n  border-radius: 0 3px 0 0;\n}\n.member-scanner-card .msc-viewport .msc-corners .msc-corner.bl {\n  bottom: 12px;\n  left: 12px;\n  border-width: 0 0 3px 3px;\n  border-radius: 0 0 0 3px;\n}\n.member-scanner-card .msc-viewport .msc-corners .msc-corner.br {\n  bottom: 12px;\n  right: 12px;\n  border-width: 0 3px 3px 0;\n  border-radius: 0 0 3px 0;\n}\n.member-scanner-card .msc-upload-area {\n  padding: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.member-scanner-card .msc-upload-label {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  width: 100%;\n  min-height: 120px;\n  border: 2px dashed rgba(94, 232, 184, 0.5);\n  border-radius: 12px;\n  background: rgba(94, 232, 184, 0.05);\n  color: #5ee8b8;\n  cursor: pointer;\n  transition: background 0.18s, border-color 0.18s;\n  font-size: 13px;\n  font-weight: 600;\n}\n.member-scanner-card .msc-upload-label:hover {\n  background: rgba(94, 232, 184, 0.12);\n  border-color: #5ee8b8;\n}\n.member-scanner-card .msc-upload-label.uploading {\n  opacity: 0.7;\n  cursor: not-allowed;\n}\n.member-scanner-card .msc-upload-label i {\n  font-size: 28px;\n}\n.member-scanner-card .msc-spin {\n  animation: msc-spin-anim 0.8s linear infinite;\n}\n@keyframes msc-spin-anim {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.member-scanner-card .msc-hint {\n  padding: 10px 14px;\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.65);\n  margin: 0;\n  line-height: 1.5;\n}\n.member-scanner-card .msc-hint i {\n  color: #5ee8b8;\n  margin-right: 5px;\n}\n.member-scanner-card .msc-hint strong {\n  color: rgba(255, 255, 255, 0.9);\n}\n.scan-result-banner {\n  margin-top: 12px;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px;\n  background:\n    linear-gradient(\n      135deg,\n      #f0fdf4,\n      #dcfce7);\n  border: 1.5px solid #86efac;\n  border-radius: 12px;\n  color: #15803d;\n}\n.scan-result-banner i {\n  font-size: 24px;\n  flex-shrink: 0;\n}\n.scan-result-banner div strong {\n  display: block;\n  font-size: 14px;\n  font-weight: 700;\n}\n.scan-result-banner div span {\n  font-size: 12px;\n  color: #16a34a;\n}\n@keyframes pulse-green {\n  0% {\n    box-shadow: 0 0 0 0 rgba(94, 232, 184, 0.5);\n  }\n  70% {\n    box-shadow: 0 0 0 6px rgba(94, 232, 184, 0);\n  }\n  100% {\n    box-shadow: 0 0 0 0 rgba(94, 232, 184, 0);\n  }\n}\n/*# sourceMappingURL=events.component.css.map */\n'] }]
  }], () => [{ type: ApiService }, { type: ToastService }, { type: TokenService }, { type: HttpClient }, { type: Router }, { type: NgZone }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EventsComponent, { className: "EventsComponent", filePath: "app/pages/events/events.component.ts", lineNumber: 71 });
})();
export {
  EventsComponent
};
//# sourceMappingURL=chunk-BDJGSJYG.js.map
