import {
  Chart,
  registerables
} from "./chunk-LAKU7FLX.js";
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
  Injectable,
  catchError,
  forkJoin,
  of,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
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
  __spreadValues
} from "./chunk-YP43Q66R.js";

// src/app/shared/services/dashboard.service.ts
var DashboardService = class _DashboardService {
  http;
  base = `${environment.apiUrl}/dashboard`;
  constructor(http) {
    this.http = http;
  }
  getStats() {
    return this.http.get(`${this.base}/stats`);
  }
  getMembershipGrowth() {
    return this.http.get(`${this.base}/growth`);
  }
  getRevenueByMonth() {
    return this.http.get(`${this.base}/revenue`);
  }
  getRecentMembers() {
    return this.http.get(`${this.base}/members`);
  }
  getRecentActivity() {
    return this.http.get(`${this.base}/activity`);
  }
  static \u0275fac = function DashboardService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DashboardService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _DashboardService, factory: _DashboardService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DashboardService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpClient }], null);
})();

// src/app/pages/admin/dashboard/dashboard.ts
var _c0 = () => [1, 2, 3, 4];
var _c1 = () => [1, 2, 3, 4, 5];
var _forTrack0 = ($index, $item) => $item.label;
var _forTrack1 = ($index, $item) => $item.membership_id;
var _forTrack2 = ($index, $item) => $item.timestamp;
function DashboardComponent_Conditional_31_Conditional_1_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35);
    \u0275\u0275element(1, "div", 36);
    \u0275\u0275elementStart(2, "div", 37);
    \u0275\u0275element(3, "div", 38)(4, "div", 39)(5, "div", 40);
    \u0275\u0275elementEnd()();
  }
}
function DashboardComponent_Conditional_31_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DashboardComponent_Conditional_31_Conditional_1_For_1_Template, 6, 0, "div", 35, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c0));
  }
}
function DashboardComponent_Conditional_31_Conditional_2_For_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2", 46);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "number");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const card_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u20B1", \u0275\u0275pipeBind1(2, 1, card_r1.value), "");
  }
}
function DashboardComponent_Conditional_31_Conditional_2_For_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2", 46);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "number");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const card_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, card_r1.value));
  }
}
function DashboardComponent_Conditional_31_Conditional_2_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42)(1, "div", 43);
    \u0275\u0275element(2, "i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 44)(4, "span", 45);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, DashboardComponent_Conditional_31_Conditional_2_For_1_Conditional_6_Template, 3, 3, "h2", 46)(7, DashboardComponent_Conditional_31_Conditional_2_For_1_Conditional_7_Template, 3, 3, "h2", 46);
    \u0275\u0275elementStart(8, "span", 47);
    \u0275\u0275element(9, "i", 48);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const card_r1 = ctx.$implicit;
    const \u0275$index_73_r2 = ctx.$index;
    \u0275\u0275styleProp("--i", \u0275$index_73_r2);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", card_r1.iconBg);
    \u0275\u0275advance();
    \u0275\u0275classMap(card_r1.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(card_r1.label);
    \u0275\u0275advance();
    \u0275\u0275conditional(card_r1.label === "Total Income" ? 6 : 7);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("positive", card_r1.trend > 0)("negative", card_r1.trend < 0)("neutral", card_r1.trend === 0);
    \u0275\u0275advance();
    \u0275\u0275classProp("bi-arrow-up-short", card_r1.trend > 0)("bi-arrow-down-short", card_r1.trend < 0)("bi-dash", card_r1.trend === 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", card_r1.trend > 0 ? "+" : "", "", card_r1.trend, "% vs last month ");
  }
}
function DashboardComponent_Conditional_31_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DashboardComponent_Conditional_31_Conditional_2_For_1_Template, 11, 22, "div", 41, _forTrack0);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(ctx_r2.statsCards);
  }
}
function DashboardComponent_Conditional_31_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 26);
  }
}
function DashboardComponent_Conditional_31_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "canvas", 27);
  }
}
function DashboardComponent_Conditional_31_Conditional_24_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49);
    \u0275\u0275element(1, "div", 50);
    \u0275\u0275elementStart(2, "div", 37);
    \u0275\u0275element(3, "div", 39)(4, "div", 38);
    \u0275\u0275elementEnd()();
  }
}
function DashboardComponent_Conditional_31_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DashboardComponent_Conditional_31_Conditional_24_For_1_Template, 5, 0, "div", 49, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c1));
  }
}
function DashboardComponent_Conditional_31_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30);
    \u0275\u0275element(1, "i", 51);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "No members yet");
    \u0275\u0275elementEnd()();
  }
}
function DashboardComponent_Conditional_31_Conditional_26_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 52)(1, "div", 53);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 54)(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 55);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span", 56);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_13_0;
    const m_r4 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (tmp_13_0 = m_r4.full_name == null ? null : m_r4.full_name.charAt(0)) !== null && tmp_13_0 !== void 0 ? tmp_13_0 : "?", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(m_r4.full_name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r4.membership_id);
    \u0275\u0275advance();
    \u0275\u0275classProp("active", m_r4.status === "active");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", m_r4.status, " ");
  }
}
function DashboardComponent_Conditional_31_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DashboardComponent_Conditional_31_Conditional_26_For_1_Template, 10, 6, "div", 52, _forTrack1);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(ctx_r2.recentMembers);
  }
}
function DashboardComponent_Conditional_31_Conditional_35_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 57);
    \u0275\u0275element(1, "div", 40)(2, "div", 39)(3, "div", 38);
    \u0275\u0275elementEnd();
  }
}
function DashboardComponent_Conditional_31_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33);
    \u0275\u0275repeaterCreate(1, DashboardComponent_Conditional_31_Conditional_35_For_2_Template, 4, 0, "div", 57, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c1));
  }
}
function DashboardComponent_Conditional_31_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30);
    \u0275\u0275element(1, "i", 58);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "No activity recorded yet");
    \u0275\u0275elementEnd()();
  }
}
function DashboardComponent_Conditional_31_Conditional_37_For_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 62);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td")(6, "span", 63);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "td", 64);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const a_r5 = ctx.$implicit;
    const \u0275$index_238_r6 = ctx.$index;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275$index_238_r6 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(a_r5.email || "System");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(a_r5.action);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(10, 4, a_r5.timestamp, "MMM d, y \xB7 h:mm a"));
  }
}
function DashboardComponent_Conditional_31_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 34)(1, "thead")(2, "tr")(3, "th");
    \u0275\u0275text(4, "#");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "th");
    \u0275\u0275element(6, "i", 59);
    \u0275\u0275text(7, "User");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275element(9, "i", 60);
    \u0275\u0275text(10, "Action");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th");
    \u0275\u0275element(12, "i", 61);
    \u0275\u0275text(13, "Timestamp");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "tbody");
    \u0275\u0275repeaterCreate(15, DashboardComponent_Conditional_31_Conditional_37_For_16_Template, 11, 7, "tr", null, _forTrack2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(15);
    \u0275\u0275repeater(ctx_r2.recentActivities);
  }
}
function DashboardComponent_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275template(1, DashboardComponent_Conditional_31_Conditional_1_Template, 2, 1)(2, DashboardComponent_Conditional_31_Conditional_2_Template, 2, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 17)(4, "div", 20)(5, "div", 21)(6, "div", 22)(7, "h3");
    \u0275\u0275text(8, "Membership Growth");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 23);
    \u0275\u0275text(10, "Last 6 months");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "span", 24);
    \u0275\u0275text(12, "Live");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 25);
    \u0275\u0275template(14, DashboardComponent_Conditional_31_Conditional_14_Template, 1, 0, "div", 26)(15, DashboardComponent_Conditional_31_Conditional_15_Template, 1, 0, "canvas", 27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 28)(17, "div", 21)(18, "div", 22)(19, "h3");
    \u0275\u0275text(20, "Recent Members");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span", 23);
    \u0275\u0275text(22, "Latest signups");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "div", 29);
    \u0275\u0275template(24, DashboardComponent_Conditional_31_Conditional_24_Template, 2, 1)(25, DashboardComponent_Conditional_31_Conditional_25_Template, 4, 0, "div", 30)(26, DashboardComponent_Conditional_31_Conditional_26_Template, 2, 0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "div", 31)(28, "div", 21)(29, "div", 22)(30, "h3");
    \u0275\u0275text(31, "Recent Activity");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "span", 23);
    \u0275\u0275text(33, "Audit log \u2014 last 10 entries");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(34, "div", 32);
    \u0275\u0275template(35, DashboardComponent_Conditional_31_Conditional_35_Template, 3, 1, "div", 33)(36, DashboardComponent_Conditional_31_Conditional_36_Template, 4, 0, "div", 30)(37, DashboardComponent_Conditional_31_Conditional_37_Template, 17, 0, "table", 34);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isLoading ? 1 : 2);
    \u0275\u0275advance(13);
    \u0275\u0275conditional(ctx_r2.isLoading ? 14 : 15);
    \u0275\u0275advance(10);
    \u0275\u0275conditional(ctx_r2.isLoading ? 24 : ctx_r2.recentMembers.length === 0 ? 25 : 26);
    \u0275\u0275advance(11);
    \u0275\u0275conditional(ctx_r2.isLoading ? 35 : ctx_r2.recentActivities.length === 0 ? 36 : 37);
  }
}
function DashboardComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "div", 18)(2, "div", 21)(3, "div", 22)(4, "h3");
    \u0275\u0275text(5, "Revenue Trend");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 23);
    \u0275\u0275text(7, "Monthly income (PHP)");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 25);
    \u0275\u0275element(9, "canvas", 65);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 66)(11, "div", 21)(12, "div", 22)(13, "h3");
    \u0275\u0275text(14, "Member Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 23);
    \u0275\u0275text(16, "Current snapshot");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 67)(18, "div", 68)(19, "div", 69);
    \u0275\u0275element(20, "i", 70);
    \u0275\u0275elementStart(21, "span", 71);
    \u0275\u0275text(22, "Total Members");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "span", 72);
    \u0275\u0275text(24);
    \u0275\u0275pipe(25, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 73)(27, "div", 69);
    \u0275\u0275element(28, "i", 74);
    \u0275\u0275elementStart(29, "span", 71);
    \u0275\u0275text(30, "Active Members");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "span", 75);
    \u0275\u0275text(32);
    \u0275\u0275pipe(33, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "div", 76)(35, "div", 69);
    \u0275\u0275element(36, "i", 77);
    \u0275\u0275elementStart(37, "span", 71);
    \u0275\u0275text(38, "Pending CPD Requests");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "span", 78);
    \u0275\u0275text(40);
    \u0275\u0275pipe(41, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "div", 79)(43, "div", 69);
    \u0275\u0275element(44, "i", 80);
    \u0275\u0275elementStart(45, "span", 71);
    \u0275\u0275text(46, "Active Events");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(47, "span", 81);
    \u0275\u0275text(48);
    \u0275\u0275pipe(49, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(50, "div", 82)(51, "div", 69);
    \u0275\u0275element(52, "i", 83);
    \u0275\u0275elementStart(53, "span", 71);
    \u0275\u0275text(54, "Total Revenue");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(55, "span", 84);
    \u0275\u0275text(56);
    \u0275\u0275pipe(57, "number");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(24);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(25, 5, ctx_r2.stats.totalMembers));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(33, 7, ctx_r2.stats.activeMembers));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(41, 9, ctx_r2.stats.pendingCpd));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(49, 11, ctx_r2.stats.activeEvents));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1("\u20B1", \u0275\u0275pipeBind1(57, 13, ctx_r2.stats.totalIncome), "");
  }
}
function DashboardComponent_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 18)(1, "div", 21)(2, "div", 22)(3, "h3");
    \u0275\u0275text(4, "Generate Report");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 23);
    \u0275\u0275text(6, "Export data as PDF");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(7, "i", 85);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 86)(9, "div", 87)(10, "div", 88)(11, "label", 89);
    \u0275\u0275text(12, "Report Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "select", 90);
    \u0275\u0275twoWayListener("ngModelChange", function DashboardComponent_Conditional_33_Template_select_ngModelChange_13_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.reportType, $event) || (ctx_r2.reportType = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(14, "option", 91);
    \u0275\u0275text(15, "Member Report");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "option", 92);
    \u0275\u0275text(17, "Financial Report");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "option", 93);
    \u0275\u0275text(19, "Events Report");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "option", 94);
    \u0275\u0275text(21, "CPD Report");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(22, "div", 88)(23, "label", 95);
    \u0275\u0275text(24, "Date Range");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "input", 96);
    \u0275\u0275twoWayListener("ngModelChange", function DashboardComponent_Conditional_33_Template_input_ngModelChange_25_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.reportMonth, $event) || (ctx_r2.reportMonth = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 97)(27, "button", 98);
    \u0275\u0275listener("click", function DashboardComponent_Conditional_33_Template_button_click_27_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.generateReport());
    });
    \u0275\u0275element(28, "i", 99);
    \u0275\u0275elementStart(29, "span");
    \u0275\u0275text(30, "Generate PDF");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(13);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.reportType);
    \u0275\u0275advance(12);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.reportMonth);
  }
}
Chart.register(...registerables);
var FALLBACK_STATS = { totalMembers: 0, activeMembers: 0, pendingCpd: 0, activeEvents: 0, totalIncome: 0 };
var FALLBACK_GROWTH = Array.from({ length: 6 }, (_, i) => ({ month: `Month ${i + 1}`, count: 0 }));
var FALLBACK_REVENUE = Array.from({ length: 6 }, (_, i) => ({ month: `Month ${i + 1}`, revenue: 0 }));
var DashboardComponent = class _DashboardComponent {
  dashboardSvc;
  toast;
  today = /* @__PURE__ */ new Date();
  activeTab = "overview";
  isLoading = true;
  statsLoaded = false;
  chartsLoaded = false;
  stats = __spreadValues({}, FALLBACK_STATS);
  statsCards = [
    { label: "Total Members", value: 0, icon: "bi bi-people-fill", iconBg: "#14362D", trend: 0 },
    { label: "Pending CPD", value: 0, icon: "bi bi-clock-history", iconBg: "#F59E0B", trend: 0 },
    { label: "Active Events", value: 0, icon: "bi bi-calendar-event", iconBg: "#10B981", trend: 0 },
    { label: "Total Income", value: 0, icon: "bi bi-currency-dollar", iconBg: "#1B7C5E", trend: 0 }
  ];
  recentMembers = [];
  recentActivities = [];
  reportType = "members";
  reportMonth = (/* @__PURE__ */ new Date()).toISOString().slice(0, 7);
  memberChart;
  revenueChart;
  acquisitionChart;
  growthData = FALLBACK_GROWTH;
  revenueData = FALLBACK_REVENUE;
  constructor(dashboardSvc, toast) {
    this.dashboardSvc = dashboardSvc;
    this.toast = toast;
  }
  ngOnInit() {
    this.loadDashboardData();
  }
  ngAfterViewInit() {
    setTimeout(() => {
      if (this.chartsLoaded)
        this.renderCharts();
    }, 200);
  }
  ngOnDestroy() {
    this.memberChart?.destroy();
    this.revenueChart?.destroy();
    this.acquisitionChart?.destroy();
  }
  loadDashboardData() {
    this.isLoading = true;
    forkJoin({
      stats: this.dashboardSvc.getStats().pipe(catchError(() => of({ success: false, data: FALLBACK_STATS }))),
      growth: this.dashboardSvc.getMembershipGrowth().pipe(catchError(() => of({ success: false, data: FALLBACK_GROWTH }))),
      revenue: this.dashboardSvc.getRevenueByMonth().pipe(catchError(() => of({ success: false, data: FALLBACK_REVENUE }))),
      members: this.dashboardSvc.getRecentMembers().pipe(catchError(() => of({ success: false, data: [] }))),
      activity: this.dashboardSvc.getRecentActivity().pipe(catchError(() => of({ success: false, data: [] })))
    }).subscribe({
      next: (res) => {
        this.stats = res.stats.data ?? FALLBACK_STATS;
        this.statsCards[0].value = this.stats.totalMembers;
        this.statsCards[1].value = this.stats.pendingCpd;
        this.statsCards[2].value = this.stats.activeEvents;
        this.statsCards[3].value = this.stats.totalIncome;
        this.growthData = (res.growth.data ?? FALLBACK_GROWTH).length ? res.growth.data : FALLBACK_GROWTH;
        this.revenueData = (res.revenue.data ?? FALLBACK_REVENUE).length ? res.revenue.data : FALLBACK_REVENUE;
        this.recentMembers = res.members.data ?? [];
        this.recentActivities = res.activity.data ?? [];
        this.isLoading = false;
        this.statsLoaded = true;
        this.chartsLoaded = true;
        setTimeout(() => this.renderCharts(), 50);
      },
      error: (err) => {
        console.error("Dashboard load error", err);
        this.toast.show("Dashboard loaded with limited data", "warning");
        this.isLoading = false;
      }
    });
  }
  setActiveTab(tab) {
    this.activeTab = tab;
    if (tab === "analytics")
      setTimeout(() => this.renderCharts(), 50);
  }
  renderCharts() {
    this.initMemberChart();
    this.initAnalyticsCharts();
  }
  initMemberChart() {
    const canvas = document.getElementById("memberChart");
    if (!canvas)
      return;
    this.memberChart?.destroy();
    this.memberChart = new Chart(canvas, {
      type: "line",
      data: {
        labels: this.growthData.map((d) => d.month),
        datasets: [{
          label: "New Members",
          data: this.growthData.map((d) => d.count),
          borderColor: "#14362D",
          backgroundColor: "rgba(20,54,45,.1)",
          fill: true,
          tension: 0.3,
          pointBackgroundColor: "#14362D",
          pointBorderColor: "#fff",
          pointRadius: 4,
          pointHoverRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: "top" }, tooltip: { backgroundColor: "#14362D" } },
        scales: {
          y: { beginAtZero: true, grid: { color: "#E5E7EB" } },
          x: { grid: { display: false } }
        }
      }
    });
  }
  initAnalyticsCharts() {
    const revenueCanvas = document.getElementById("revenueChart");
    if (revenueCanvas) {
      this.revenueChart?.destroy();
      this.revenueChart = new Chart(revenueCanvas, {
        type: "bar",
        data: {
          labels: this.revenueData.map((d) => d.month),
          datasets: [{
            label: "Revenue (\u20B1)",
            data: this.revenueData.map((d) => d.revenue),
            backgroundColor: "#14362D",
            borderRadius: 8
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: "top" } },
          scales: {
            y: {
              beginAtZero: true,
              ticks: { callback: (v) => "\u20B1" + Number(v).toLocaleString() }
            }
          }
        }
      });
    }
  }
  formatCurrency(val) {
    return new Intl.NumberFormat("en-PH", {
      style: "currency",
      currency: "PHP",
      maximumFractionDigits: 0
    }).format(val ?? 0);
  }
  generateReport() {
    this.toast.show(`Generating ${this.reportType} report for ${this.reportMonth}\u2026`, "info");
  }
  static \u0275fac = function DashboardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DashboardComponent)(\u0275\u0275directiveInject(DashboardService), \u0275\u0275directiveInject(ToastService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DashboardComponent, selectors: [["app-dashboard"]], decls: 34, vars: 16, consts: [[1, "dashboard"], [1, "dash-header"], [1, "dash-header-left"], [1, "dash-greeting"], [1, "greeting-eyebrow"], [1, "greeting-title"], [1, "greeting-sub"], [1, "dash-header-right"], [1, "dash-date-chip"], [1, "bi", "bi-calendar3"], ["role", "tablist", 1, "tabs"], ["role", "tab", 1, "tab-btn", 3, "click"], [1, "bi", "bi-speedometer2"], [1, "bi", "bi-graph-up-arrow"], [1, "bi", "bi-file-earmark-bar-graph"], [1, "tab-indicator"], ["role", "tabpanel", 1, "dashboard-content"], [1, "two-columns"], [1, "card", 2, "--i", "0"], [1, "stats-grid"], [1, "card", 2, "--i", "4"], [1, "card-header"], [1, "card-title-group"], [1, "subtitle"], [1, "card-badge", "badge-primary"], [1, "chart-container"], [1, "chart-skeleton"], ["id", "memberChart"], [1, "card", 2, "--i", "5"], [1, "member-list"], [1, "empty-state"], [1, "card", "full-width", 2, "--i", "6"], [1, "table-responsive"], [1, "table-skeleton"], [1, "activity-table"], [1, "stat-card", "skeleton-card"], [1, "skeleton-icon"], [1, "skeleton-lines"], [1, "skeleton-line", "short"], [1, "skeleton-line", "long"], [1, "skeleton-line", "medium"], [1, "stat-card", 3, "--i"], [1, "stat-card"], [1, "stat-icon"], [1, "stat-info"], [1, "stat-label"], [1, "stat-value"], [1, "stat-trend"], [1, "bi"], [1, "member-item", "skeleton-member"], [1, "skeleton-avatar"], [1, "bi", "bi-people"], [1, "member-item"], [1, "member-avatar-circle"], [1, "member-details"], [1, "member-id"], [1, "status-pill"], [1, "skeleton-row"], [1, "bi", "bi-clock-history"], [1, "bi", "bi-person-badge", "me-1"], [1, "bi", "bi-activity", "me-1"], [1, "bi", "bi-clock", "me-1"], [1, "row-num"], [1, "action-chip"], [1, "ts-col"], ["id", "revenueChart"], [1, "card", 2, "--i", "1"], [1, "analytics-summary"], [1, "summary-item", "si-default"], [1, "si-label-group"], [1, "bi", "bi-people-fill"], [1, "summary-label"], [1, "summary-value"], [1, "summary-item", "si-green"], [1, "bi", "bi-person-check-fill"], [1, "summary-value", "green"], [1, "summary-item", "si-orange"], [1, "bi", "bi-hourglass-split"], [1, "summary-value", "orange"], [1, "summary-item", "si-blue"], [1, "bi", "bi-calendar-event-fill"], [1, "summary-value", "blue"], [1, "summary-item", "si-primary"], [1, "bi", "bi-cash-coin"], [1, "summary-value", "primary"], [1, "bi", "bi-file-earmark-pdf", "report-header-icon"], [1, "report-form"], [1, "form-row"], [1, "form-group"], ["for", "reportType"], ["id", "reportType", 1, "form-control", 3, "ngModelChange", "ngModel"], ["value", "members"], ["value", "financial"], ["value", "events"], ["value", "cpd"], ["for", "reportMonth"], ["id", "reportMonth", "type", "month", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "form-group", "action-group"], [1, "btn-generate", 3, "click"], [1, "bi", "bi-file-pdf-fill"]], template: function DashboardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "span", 4);
      \u0275\u0275text(5, "Admin Portal");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "h1", 5);
      \u0275\u0275text(7, "Dashboard Overview");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p", 6);
      \u0275\u0275text(9, "Pampanga Medical Society \xB7 Real-time member data");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(10, "div", 7)(11, "div", 8);
      \u0275\u0275element(12, "i", 9);
      \u0275\u0275elementStart(13, "span");
      \u0275\u0275text(14);
      \u0275\u0275pipe(15, "date");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(16, "div", 10)(17, "button", 11);
      \u0275\u0275listener("click", function DashboardComponent_Template_button_click_17_listener() {
        return ctx.setActiveTab("overview");
      });
      \u0275\u0275element(18, "i", 12);
      \u0275\u0275elementStart(19, "span");
      \u0275\u0275text(20, "Overview");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(21, "button", 11);
      \u0275\u0275listener("click", function DashboardComponent_Template_button_click_21_listener() {
        return ctx.setActiveTab("analytics");
      });
      \u0275\u0275element(22, "i", 13);
      \u0275\u0275elementStart(23, "span");
      \u0275\u0275text(24, "Analytics");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(25, "button", 11);
      \u0275\u0275listener("click", function DashboardComponent_Template_button_click_25_listener() {
        return ctx.setActiveTab("reports");
      });
      \u0275\u0275element(26, "i", 14);
      \u0275\u0275elementStart(27, "span");
      \u0275\u0275text(28, "Reports");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(29, "div", 15);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "div", 16);
      \u0275\u0275template(31, DashboardComponent_Conditional_31_Template, 38, 4)(32, DashboardComponent_Conditional_32_Template, 58, 15, "div", 17)(33, DashboardComponent_Conditional_33_Template, 31, 2, "div", 18);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(14);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(15, 13, ctx.today, "MMMM d, yyyy"));
      \u0275\u0275advance(3);
      \u0275\u0275classProp("active", ctx.activeTab === "overview");
      \u0275\u0275attribute("aria-selected", ctx.activeTab === "overview");
      \u0275\u0275advance(4);
      \u0275\u0275classProp("active", ctx.activeTab === "analytics");
      \u0275\u0275attribute("aria-selected", ctx.activeTab === "analytics");
      \u0275\u0275advance(4);
      \u0275\u0275classProp("active", ctx.activeTab === "reports");
      \u0275\u0275attribute("aria-selected", ctx.activeTab === "reports");
      \u0275\u0275advance(6);
      \u0275\u0275conditional(ctx.activeTab === "overview" ? 31 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.activeTab === "analytics" ? 32 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.activeTab === "reports" ? 33 : -1);
    }
  }, dependencies: [CommonModule, DecimalPipe, DatePipe, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-h: #0E2A23;\n  --primary-light: #2E7D6B;\n  --primary-soft: rgba(20, 54, 45, 0.08);\n  --primary-glow: rgba(20, 54, 45, 0.15);\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --white: #FFFFFF;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --subtle: #F9FAFB;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #10B981;\n  --success-soft: #DCFCE7;\n  --warning: #F59E0B;\n  --warning-soft: #FEF3C7;\n  --danger: #EF4444;\n  --danger-soft: #FEE2E2;\n  --info: #3B82F6;\n  --info-soft: #DBEAFE;\n  --shadow-xs: 0 1px 2px rgba(0,0,0,0.04);\n  --shadow-sm: 0 2px 8px rgba(0,0,0,0.06);\n  --shadow-md: 0 8px 24px rgba(0,0,0,0.09);\n  --shadow-lg: 0 20px 48px rgba(0,0,0,0.12);\n  --shadow-primary: 0 8px 20px rgba(20, 54, 45, 0.25);\n  --r-sm: 8px;\n  --r-md: 12px;\n  --r-lg: 16px;\n  --r-xl: 20px;\n  --r-pill: 999px;\n  --t-fast: 150ms ease;\n  --t-base: 220ms ease;\n  --t-slow: 350ms ease;\n}\n@keyframes _ngcontent-%COMP%_shimmer {\n  0% {\n    background-position: -800px 0;\n  }\n  100% {\n    background-position: 800px 0;\n  }\n}\n@keyframes _ngcontent-%COMP%_fadeSlideUp {\n  from {\n    opacity: 0;\n    transform: translateY(18px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_scaleIn {\n  from {\n    opacity: 0;\n    transform: scale(0.96);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n@keyframes _ngcontent-%COMP%_pulseGlow {\n  0%, 100% {\n    box-shadow: 0 0 0 0 rgba(20, 54, 45, 0);\n  }\n  50% {\n    box-shadow: 0 0 0 6px rgba(20, 54, 45, 0.08);\n  }\n}\n.dashboard[_ngcontent-%COMP%] {\n  background: var(--bg);\n  padding: 2rem 2rem 3rem;\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    -apple-system,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n.dash-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 1rem;\n  margin-bottom: 2rem;\n  flex-wrap: wrap;\n  animation: _ngcontent-%COMP%_fadeSlideUp var(--t-slow) both;\n}\n.greeting-eyebrow[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 1.2px;\n  color: var(--primary-light);\n  display: block;\n  margin-bottom: 4px;\n}\n.greeting-title[_ngcontent-%COMP%] {\n  font-size: 1.75rem;\n  font-weight: 800;\n  color: var(--primary);\n  margin: 0 0 4px;\n  line-height: 1.15;\n}\n.greeting-sub[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n}\n.dash-date-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.45rem 1rem;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-pill);\n  font-size: 0.78rem;\n  font-weight: 700;\n  color: var(--text-medium);\n  box-shadow: var(--shadow-xs);\n  white-space: nowrap;\n}\n.dash-date-chip[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--primary-light);\n}\n.tabs[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  gap: 4px;\n  margin-bottom: 2rem;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 6px;\n  box-shadow: var(--shadow-xs);\n  width: fit-content;\n  animation: _ngcontent-%COMP%_fadeSlideUp var(--t-slow) 60ms both;\n}\n.tab-btn[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.45rem;\n  padding: 0.6rem 1.4rem;\n  border: none;\n  background: transparent;\n  cursor: pointer;\n  border-radius: var(--r-md);\n  font-weight: 800;\n  font-size: 0.875rem;\n  color: var(--text-muted);\n  transition: color var(--t-base), background var(--t-base);\n  white-space: nowrap;\n}\n.tab-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  transition: transform var(--t-base);\n}\n.tab-btn[_ngcontent-%COMP%]:hover {\n  background: var(--primary-soft);\n  color: var(--primary);\n}\n.tab-btn[_ngcontent-%COMP%]:hover   i[_ngcontent-%COMP%] {\n  transform: scale(1.15);\n}\n.tab-btn.active[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  box-shadow: var(--shadow-primary);\n}\n.tab-btn.active[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  transform: none;\n}\n.dashboard-content[_ngcontent-%COMP%] {\n  min-height: 300px;\n}\n.stats-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 1.25rem;\n  margin-bottom: 1.5rem;\n}\n.stat-card[_ngcontent-%COMP%], \n.card[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_fadeSlideUp var(--t-slow) calc(80ms + var(--i, 0) * 60ms) both;\n}\n.stat-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border-radius: var(--r-lg);\n  padding: 1.35rem 1.25rem;\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  box-shadow: var(--shadow-sm);\n  border: 1px solid var(--border);\n  cursor: pointer;\n  position: relative;\n  overflow: hidden;\n  transition:\n    transform var(--t-base),\n    box-shadow var(--t-base),\n    border-color var(--t-base);\n}\n.stat-card[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  height: 3px;\n  background: var(--primary-light);\n  opacity: 0;\n  transition: opacity var(--t-base);\n}\n.stat-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  box-shadow: var(--shadow-md);\n  border-color: transparent;\n}\n.stat-card[_ngcontent-%COMP%]:hover::before {\n  opacity: 1;\n}\n.stat-icon[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: var(--r-md);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.5rem;\n  color: white;\n  flex-shrink: 0;\n  transition: transform var(--t-base);\n}\n.stat-card[_ngcontent-%COMP%]:hover   .stat-icon[_ngcontent-%COMP%] {\n  transform: rotate(-4deg) scale(1.08);\n}\n.stat-info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.stat-label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.68rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.7px;\n  color: var(--text-medium);\n  margin-bottom: 4px;\n}\n.stat-value[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  font-weight: 800;\n  margin: 0 0 5px;\n  color: var(--primary);\n  line-height: 1.1;\n  letter-spacing: -0.5px;\n}\n.stat-trend[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  font-weight: 800;\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  padding: 2px 7px;\n  border-radius: var(--r-pill);\n}\n.stat-trend.positive[_ngcontent-%COMP%] {\n  background: var(--success-soft);\n  color: #065F46;\n}\n.stat-trend.negative[_ngcontent-%COMP%] {\n  background: var(--danger-soft);\n  color: #991B1B;\n}\n.stat-trend.neutral[_ngcontent-%COMP%] {\n  background: var(--bg);\n  color: var(--text-muted);\n}\n.stat-trend[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n}\n.two-columns[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 3fr 2fr;\n  gap: 1.25rem;\n  margin-bottom: 1.25rem;\n}\n.card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border-radius: var(--r-lg);\n  box-shadow: var(--shadow-sm);\n  border: 1px solid var(--border);\n  overflow: hidden;\n  transition: box-shadow var(--t-base);\n}\n.card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.card.full-width[_ngcontent-%COMP%] {\n  margin-bottom: 0;\n}\n.card-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1.1rem 1.5rem;\n  border-bottom: 1px solid var(--border);\n  background:\n    linear-gradient(\n      90deg,\n      var(--bg) 0%,\n      var(--card) 100%);\n}\n.card-title-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.card-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1rem;\n  font-weight: 800;\n  color: var(--text-dark);\n  letter-spacing: -0.2px;\n}\n.card-header[_ngcontent-%COMP%]   .subtitle[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  font-weight: 700;\n  color: var(--text-muted);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.card-badge[_ngcontent-%COMP%] {\n  font-size: 0.65rem;\n  font-weight: 800;\n  padding: 3px 9px;\n  border-radius: var(--r-pill);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.badge-primary[_ngcontent-%COMP%] {\n  background: var(--primary-soft);\n  color: var(--primary);\n  border: 1px solid rgba(20, 54, 45, 0.12);\n  animation: _ngcontent-%COMP%_pulseGlow 2.5s infinite;\n}\n.chart-container[_ngcontent-%COMP%] {\n  height: 260px;\n  padding: 1rem;\n  position: relative;\n}\n.member-list[_ngcontent-%COMP%] {\n  padding: 0;\n}\n.member-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.85rem;\n  padding: 0.8rem 1.5rem;\n  border-bottom: 1px solid var(--border);\n  transition: background var(--t-fast);\n}\n.member-item[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.member-item[_ngcontent-%COMP%]:hover {\n  background: var(--primary-soft);\n}\n.member-avatar-circle[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--primary-light));\n  color: white;\n  font-size: 0.85rem;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  text-transform: uppercase;\n}\n.member-details[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n  min-width: 0;\n}\n.member-details[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n  font-weight: 800;\n  color: var(--text-dark);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.member-id[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  font-weight: 600;\n  color: var(--text-muted);\n}\n.status-pill[_ngcontent-%COMP%] {\n  font-size: 0.65rem;\n  font-weight: 800;\n  padding: 3px 10px;\n  border-radius: var(--r-pill);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  background: var(--bg);\n  color: var(--text-medium);\n  border: 1px solid var(--border);\n  white-space: nowrap;\n}\n.status-pill.active[_ngcontent-%COMP%] {\n  background: var(--success-soft);\n  color: #065F46;\n  border-color: rgba(16, 185, 129, 0.2);\n}\n.empty-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 2.5rem 1rem;\n  color: var(--text-muted);\n}\n.empty-state[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  opacity: 0.45;\n}\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  margin: 0;\n  font-weight: 600;\n}\n.table-responsive[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.activity-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 0.85rem;\n}\n.activity-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  padding: 0.75rem 1rem;\n  background: var(--subtle);\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n  border-bottom: 2px solid var(--border);\n  white-space: nowrap;\n}\n.activity-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 0.8rem 1rem;\n  color: var(--text-dark);\n  border-bottom: 1px solid var(--border);\n  vertical-align: middle;\n}\n.activity-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:nth-child(even)   td[_ngcontent-%COMP%] {\n  background: rgba(20, 54, 45, 0.018);\n}\n.activity-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\n  border-bottom: none;\n}\n.activity-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  transition: background var(--t-fast);\n}\n.activity-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover   td[_ngcontent-%COMP%] {\n  background: var(--primary-soft);\n}\n.row-num[_ngcontent-%COMP%] {\n  width: 36px;\n  font-size: 0.7rem;\n  font-weight: 800;\n  color: var(--text-muted);\n  text-align: center;\n}\n.action-chip[_ngcontent-%COMP%] {\n  display: inline-block;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: var(--r-sm);\n  padding: 2px 8px;\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: var(--text-medium);\n  font-family:\n    "JetBrains Mono",\n    "Fira Code",\n    monospace;\n}\n.ts-col[_ngcontent-%COMP%] {\n  color: var(--text-medium);\n  font-size: 0.8rem;\n  white-space: nowrap;\n}\n.analytics-summary[_ngcontent-%COMP%] {\n  padding: 1rem 1.25rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.6rem;\n}\n.summary-item[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 0.8rem 1rem;\n  background: var(--subtle);\n  border-radius: var(--r-md);\n  border-left: 3px solid var(--border);\n  transition: transform var(--t-fast), box-shadow var(--t-fast);\n}\n.summary-item[_ngcontent-%COMP%]:hover {\n  transform: translateX(3px);\n  box-shadow: var(--shadow-xs);\n}\n.si-green[_ngcontent-%COMP%] {\n  border-left-color: var(--success);\n}\n.si-orange[_ngcontent-%COMP%] {\n  border-left-color: var(--warning);\n}\n.si-blue[_ngcontent-%COMP%] {\n  border-left-color: var(--info);\n}\n.si-primary[_ngcontent-%COMP%] {\n  border-left-color: var(--primary-light);\n}\n.si-default[_ngcontent-%COMP%] {\n  border-left-color: var(--border);\n}\n.si-label-group[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.6rem;\n}\n.si-label-group[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  color: var(--text-muted);\n}\n.summary-label[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.summary-value[_ngcontent-%COMP%] {\n  font-weight: 800;\n  font-size: 1.05rem;\n  color: var(--text-dark);\n}\n.summary-value.green[_ngcontent-%COMP%] {\n  color: #059669;\n}\n.summary-value.orange[_ngcontent-%COMP%] {\n  color: #D97706;\n}\n.summary-value.blue[_ngcontent-%COMP%] {\n  color: #2563EB;\n}\n.summary-value.primary[_ngcontent-%COMP%] {\n  color: var(--primary);\n}\n.report-form[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n}\n.report-header-icon[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n  color: var(--danger);\n  opacity: 0.7;\n}\n.form-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1.25rem;\n  align-items: flex-end;\n}\n.form-group[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 180px;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n}\n.form-control[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 0.6rem 0.85rem;\n  border: 1.5px solid var(--border);\n  border-radius: var(--r-md);\n  font-size: 0.875rem;\n  font-weight: 500;\n  color: var(--text-dark);\n  background: var(--card);\n  transition: border-color var(--t-base), box-shadow var(--t-base);\n  box-sizing: border-box;\n  appearance: auto;\n}\n.form-control[_ngcontent-%COMP%]:hover {\n  border-color: var(--primary-light);\n}\n.form-control[_ngcontent-%COMP%]:focus {\n  border-color: var(--primary);\n  outline: none;\n  box-shadow: 0 0 0 3px var(--primary-soft);\n}\n.action-group[_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n}\n.btn-generate[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.65rem 1.5rem;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: var(--r-pill);\n  font-size: 0.875rem;\n  font-weight: 800;\n  cursor: pointer;\n  transition:\n    background var(--t-base),\n    transform var(--t-fast),\n    box-shadow var(--t-base);\n  box-shadow: var(--shadow-primary);\n  white-space: nowrap;\n}\n.btn-generate[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  color: #FF6B6B;\n}\n.btn-generate[_ngcontent-%COMP%]:hover {\n  background: var(--primary-h);\n  transform: translateY(-2px);\n  box-shadow: 0 10px 28px rgba(20, 54, 45, 0.3);\n}\n.btn-generate[_ngcontent-%COMP%]:active {\n  transform: translateY(1px);\n  box-shadow: var(--shadow-sm);\n}\n.shimmer-base[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #EFEFEF 25%,\n      #E2E2E2 50%,\n      #EFEFEF 75%);\n  background-size: 800px 100%;\n  animation: _ngcontent-%COMP%_shimmer 1.5s ease-in-out infinite;\n  border-radius: 4px;\n}\n.skeleton-card[_ngcontent-%COMP%] {\n  pointer-events: none;\n  min-height: 100px;\n}\n.skeleton-icon[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: var(--r-md);\n  flex-shrink: 0;\n  background:\n    linear-gradient(\n      90deg,\n      #EFEFEF 25%,\n      #E2E2E2 50%,\n      #EFEFEF 75%);\n  background-size: 800px 100%;\n  animation: _ngcontent-%COMP%_shimmer 1.5s ease-in-out infinite;\n}\n.skeleton-lines[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.skeleton-line[_ngcontent-%COMP%] {\n  height: 11px;\n  border-radius: 4px;\n  background:\n    linear-gradient(\n      90deg,\n      #EFEFEF 25%,\n      #E2E2E2 50%,\n      #EFEFEF 75%);\n  background-size: 800px 100%;\n  animation: _ngcontent-%COMP%_shimmer 1.5s ease-in-out infinite;\n}\n.skeleton-line.short[_ngcontent-%COMP%] {\n  width: 38%;\n}\n.skeleton-line.medium[_ngcontent-%COMP%] {\n  width: 62%;\n}\n.skeleton-line.long[_ngcontent-%COMP%] {\n  width: 82%;\n  height: 18px;\n}\n.chart-skeleton[_ngcontent-%COMP%] {\n  height: 100%;\n  border-radius: var(--r-md);\n  background:\n    linear-gradient(\n      90deg,\n      #EFEFEF 25%,\n      #E2E2E2 50%,\n      #EFEFEF 75%);\n  background-size: 800px 100%;\n  animation: _ngcontent-%COMP%_shimmer 1.5s ease-in-out infinite;\n}\n.skeleton-member[_ngcontent-%COMP%] {\n  pointer-events: none;\n}\n.skeleton-avatar[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  flex-shrink: 0;\n  background:\n    linear-gradient(\n      90deg,\n      #EFEFEF 25%,\n      #E2E2E2 50%,\n      #EFEFEF 75%);\n  background-size: 800px 100%;\n  animation: _ngcontent-%COMP%_shimmer 1.5s ease-in-out infinite;\n}\n.table-skeleton[_ngcontent-%COMP%] {\n  padding: 1rem 1.5rem;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.skeleton-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n  align-items: center;\n}\n@media (max-width: 1280px) {\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 1024px) {\n  .two-columns[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n@media (max-width: 768px) {\n  .dashboard[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n  .dash-header[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n  .greeting-title[_ngcontent-%COMP%] {\n    font-size: 1.4rem;\n  }\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n    gap: 0.85rem;\n  }\n  .tabs[_ngcontent-%COMP%] {\n    width: 100%;\n    border-radius: var(--r-md);\n  }\n  .tab-btn[_ngcontent-%COMP%] {\n    flex: 1;\n    justify-content: center;\n    padding: 0.55rem 0.75rem;\n    font-size: 0.8rem;\n  }\n  .stat-value[_ngcontent-%COMP%] {\n    font-size: 1.6rem;\n  }\n}\n@media (max-width: 480px) {\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .form-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .action-group[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .btn-generate[_ngcontent-%COMP%] {\n    width: 100%;\n    justify-content: center;\n  }\n}\n/*# sourceMappingURL=dashboard.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DashboardComponent, [{
    type: Component,
    args: [{ selector: "app-dashboard", standalone: true, imports: [CommonModule, FormsModule], template: `<div class="dashboard">

  <!-- \u2500\u2500 Dashboard Header (Serial Position Effect: prime info first) \u2500\u2500 -->
  <div class="dash-header">
    <div class="dash-header-left">
      <div class="dash-greeting">
        <span class="greeting-eyebrow">Admin Portal</span>
        <h1 class="greeting-title">Dashboard Overview</h1>
        <p class="greeting-sub">Pampanga Medical Society \xB7 Real-time member data</p>
      </div>
    </div>
    <div class="dash-header-right">
      <div class="dash-date-chip">
        <i class="bi bi-calendar3"></i>
        <span>{{ today | date:'MMMM d, yyyy' }}</span>
      </div>
    </div>
  </div>

  <!-- \u2500\u2500 Tabs (Hick's Law: 3 clear options, icon + label) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->
  <div class="tabs" role="tablist">
    <button class="tab-btn" role="tab" [class.active]="activeTab==='overview'"
            [attr.aria-selected]="activeTab==='overview'"
            (click)="setActiveTab('overview')">
      <i class="bi bi-speedometer2"></i>
      <span>Overview</span>
    </button>
    <button class="tab-btn" role="tab" [class.active]="activeTab==='analytics'"
            [attr.aria-selected]="activeTab==='analytics'"
            (click)="setActiveTab('analytics')">
      <i class="bi bi-graph-up-arrow"></i>
      <span>Analytics</span>
    </button>
    <button class="tab-btn" role="tab" [class.active]="activeTab==='reports'"
            [attr.aria-selected]="activeTab==='reports'"
            (click)="setActiveTab('reports')">
      <i class="bi bi-file-earmark-bar-graph"></i>
      <span>Reports</span>
    </button>
    <div class="tab-indicator"></div>
  </div>

  <div class="dashboard-content" role="tabpanel">

    <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
         OVERVIEW TAB
    \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
    @if (activeTab === 'overview') {

      <!-- Stats Grid (Fitts's Law: large targets; Von Restorff: colour accent per card) -->
      <div class="stats-grid">
        @if (isLoading) {
          @for (_ of [1,2,3,4]; track $index) {
            <div class="stat-card skeleton-card">
              <div class="skeleton-icon"></div>
              <div class="skeleton-lines">
                <div class="skeleton-line short"></div>
                <div class="skeleton-line long"></div>
                <div class="skeleton-line medium"></div>
              </div>
            </div>
          }
        } @else {
          @for (card of statsCards; track card.label; let i = $index) {
            <div class="stat-card" [style.--i]="i">
              <div class="stat-icon" [style.backgroundColor]="card.iconBg">
                <i [class]="card.icon"></i>
              </div>
              <div class="stat-info">
                <span class="stat-label">{{ card.label }}</span>
                @if (card.label === 'Total Income') {
                  <h2 class="stat-value">\u20B1{{ card.value | number }}</h2>
                } @else {
                  <h2 class="stat-value">{{ card.value | number }}</h2>
                }
                <span class="stat-trend"
                      [class.positive]="card.trend > 0"
                      [class.negative]="card.trend < 0"
                      [class.neutral]="card.trend === 0">
                  <i class="bi"
                     [class.bi-arrow-up-short]="card.trend > 0"
                     [class.bi-arrow-down-short]="card.trend < 0"
                     [class.bi-dash]="card.trend === 0"></i>
                  {{ card.trend > 0 ? '+' : '' }}{{ card.trend }}% vs last month
                </span>
              </div>
            </div>
          }
        }
      </div>

      <!-- Two-column: Chart + Members (Miller's Law: chunked into 2 groups) -->
      <div class="two-columns">

        <!-- Membership Growth Chart -->
        <div class="card" style="--i:4">
          <div class="card-header">
            <div class="card-title-group">
              <h3>Membership Growth</h3>
              <span class="subtitle">Last 6 months</span>
            </div>
            <span class="card-badge badge-primary">Live</span>
          </div>
          <div class="chart-container">
            @if (isLoading) { <div class="chart-skeleton"></div> }
            @else            { <canvas id="memberChart"></canvas> }
          </div>
        </div>

        <!-- Recent Members -->
        <div class="card" style="--i:5">
          <div class="card-header">
            <div class="card-title-group">
              <h3>Recent Members</h3>
              <span class="subtitle">Latest signups</span>
            </div>
          </div>
          <div class="member-list">
            @if (isLoading) {
              @for (_ of [1,2,3,4,5]; track $index) {
                <div class="member-item skeleton-member">
                  <div class="skeleton-avatar"></div>
                  <div class="skeleton-lines">
                    <div class="skeleton-line long"></div>
                    <div class="skeleton-line short"></div>
                  </div>
                </div>
              }
            } @else if (recentMembers.length === 0) {
              <div class="empty-state">
                <i class="bi bi-people"></i>
                <p>No members yet</p>
              </div>
            } @else {
              @for (m of recentMembers; track m.membership_id; let i = $index) {
                <div class="member-item">
                  <div class="member-avatar-circle">
                    {{ m.full_name?.charAt(0) ?? '?' }}
                  </div>
                  <div class="member-details">
                    <strong>{{ m.full_name }}</strong>
                    <span class="member-id">{{ m.membership_id }}</span>
                  </div>
                  <span class="status-pill" [class.active]="m.status==='active'">
                    {{ m.status }}
                  </span>
                </div>
              }
            }
          </div>
        </div>
      </div>

      <!-- Recent Activity Table (Law of Proximity: rows, Gestalt grouping) -->
      <div class="card full-width" style="--i:6">
        <div class="card-header">
          <div class="card-title-group">
            <h3>Recent Activity</h3>
            <span class="subtitle">Audit log \u2014 last 10 entries</span>
          </div>
        </div>
        <div class="table-responsive">
          @if (isLoading) {
            <div class="table-skeleton">
              @for (_ of [1,2,3,4,5]; track $index) {
                <div class="skeleton-row">
                  <div class="skeleton-line medium"></div>
                  <div class="skeleton-line long"></div>
                  <div class="skeleton-line short"></div>
                </div>
              }
            </div>
          } @else if (recentActivities.length === 0) {
            <div class="empty-state">
              <i class="bi bi-clock-history"></i>
              <p>No activity recorded yet</p>
            </div>
          } @else {
            <table class="activity-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th><i class="bi bi-person-badge me-1"></i>User</th>
                  <th><i class="bi bi-activity me-1"></i>Action</th>
                  <th><i class="bi bi-clock me-1"></i>Timestamp</th>
                </tr>
              </thead>
              <tbody>
                @for (a of recentActivities; track a.timestamp; let i = $index) {
                  <tr>
                    <td class="row-num">{{ i + 1 }}</td>
                    <td>{{ a.email || 'System' }}</td>
                    <td><span class="action-chip">{{ a.action }}</span></td>
                    <td class="ts-col">{{ a.timestamp | date:'MMM d, y \xB7 h:mm a' }}</td>
                  </tr>
                }
              </tbody>
            </table>
          }
        </div>
      </div>
    }

    <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
         ANALYTICS TAB
    \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
    @if (activeTab === 'analytics') {
      <div class="two-columns">

        <div class="card" style="--i:0">
          <div class="card-header">
            <div class="card-title-group">
              <h3>Revenue Trend</h3>
              <span class="subtitle">Monthly income (PHP)</span>
            </div>
          </div>
          <div class="chart-container"><canvas id="revenueChart"></canvas></div>
        </div>

        <!-- Summary (Gestalt Similarity: coloured left borders = semantic grouping) -->
        <div class="card" style="--i:1">
          <div class="card-header">
            <div class="card-title-group">
              <h3>Member Status</h3>
              <span class="subtitle">Current snapshot</span>
            </div>
          </div>
          <div class="analytics-summary">
            <div class="summary-item si-default">
              <div class="si-label-group">
                <i class="bi bi-people-fill"></i>
                <span class="summary-label">Total Members</span>
              </div>
              <span class="summary-value">{{ stats.totalMembers | number }}</span>
            </div>
            <div class="summary-item si-green">
              <div class="si-label-group">
                <i class="bi bi-person-check-fill"></i>
                <span class="summary-label">Active Members</span>
              </div>
              <span class="summary-value green">{{ stats.activeMembers | number }}</span>
            </div>
            <div class="summary-item si-orange">
              <div class="si-label-group">
                <i class="bi bi-hourglass-split"></i>
                <span class="summary-label">Pending CPD Requests</span>
              </div>
              <span class="summary-value orange">{{ stats.pendingCpd | number }}</span>
            </div>
            <div class="summary-item si-blue">
              <div class="si-label-group">
                <i class="bi bi-calendar-event-fill"></i>
                <span class="summary-label">Active Events</span>
              </div>
              <span class="summary-value blue">{{ stats.activeEvents | number }}</span>
            </div>
            <div class="summary-item si-primary">
              <div class="si-label-group">
                <i class="bi bi-cash-coin"></i>
                <span class="summary-label">Total Revenue</span>
              </div>
              <span class="summary-value primary">\u20B1{{ stats.totalIncome | number }}</span>
            </div>
          </div>
        </div>
      </div>
    }

    <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
         REPORTS TAB  (Tesler's Law: hide complexity, expose essentials)
    \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
    @if (activeTab === 'reports') {
      <div class="card" style="--i:0">
        <div class="card-header">
          <div class="card-title-group">
            <h3>Generate Report</h3>
            <span class="subtitle">Export data as PDF</span>
          </div>
          <i class="bi bi-file-earmark-pdf report-header-icon"></i>
        </div>
        <div class="report-form">
          <div class="form-row">
            <div class="form-group">
              <label for="reportType">Report Type</label>
              <select id="reportType" [(ngModel)]="reportType" class="form-control">
                <option value="members">Member Report</option>
                <option value="financial">Financial Report</option>
                <option value="events">Events Report</option>
                <option value="cpd">CPD Report</option>
              </select>
            </div>
            <div class="form-group">
              <label for="reportMonth">Date Range</label>
              <input id="reportMonth" type="month" [(ngModel)]="reportMonth" class="form-control">
            </div>
            <div class="form-group action-group">
              <button class="btn-generate" (click)="generateReport()">
                <i class="bi bi-file-pdf-fill"></i>
                <span>Generate PDF</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    }

  </div>
</div>
`, styles: ['/* src/app/pages/admin/dashboard/dashboard.css */\n:host {\n  --primary: #14362D;\n  --primary-h: #0E2A23;\n  --primary-light: #2E7D6B;\n  --primary-soft: rgba(20, 54, 45, 0.08);\n  --primary-glow: rgba(20, 54, 45, 0.15);\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --white: #FFFFFF;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --subtle: #F9FAFB;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #10B981;\n  --success-soft: #DCFCE7;\n  --warning: #F59E0B;\n  --warning-soft: #FEF3C7;\n  --danger: #EF4444;\n  --danger-soft: #FEE2E2;\n  --info: #3B82F6;\n  --info-soft: #DBEAFE;\n  --shadow-xs: 0 1px 2px rgba(0,0,0,0.04);\n  --shadow-sm: 0 2px 8px rgba(0,0,0,0.06);\n  --shadow-md: 0 8px 24px rgba(0,0,0,0.09);\n  --shadow-lg: 0 20px 48px rgba(0,0,0,0.12);\n  --shadow-primary: 0 8px 20px rgba(20, 54, 45, 0.25);\n  --r-sm: 8px;\n  --r-md: 12px;\n  --r-lg: 16px;\n  --r-xl: 20px;\n  --r-pill: 999px;\n  --t-fast: 150ms ease;\n  --t-base: 220ms ease;\n  --t-slow: 350ms ease;\n}\n@keyframes shimmer {\n  0% {\n    background-position: -800px 0;\n  }\n  100% {\n    background-position: 800px 0;\n  }\n}\n@keyframes fadeSlideUp {\n  from {\n    opacity: 0;\n    transform: translateY(18px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes scaleIn {\n  from {\n    opacity: 0;\n    transform: scale(0.96);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n@keyframes pulseGlow {\n  0%, 100% {\n    box-shadow: 0 0 0 0 rgba(20, 54, 45, 0);\n  }\n  50% {\n    box-shadow: 0 0 0 6px rgba(20, 54, 45, 0.08);\n  }\n}\n.dashboard {\n  background: var(--bg);\n  padding: 2rem 2rem 3rem;\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    -apple-system,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n.dash-header {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 1rem;\n  margin-bottom: 2rem;\n  flex-wrap: wrap;\n  animation: fadeSlideUp var(--t-slow) both;\n}\n.greeting-eyebrow {\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 1.2px;\n  color: var(--primary-light);\n  display: block;\n  margin-bottom: 4px;\n}\n.greeting-title {\n  font-size: 1.75rem;\n  font-weight: 800;\n  color: var(--primary);\n  margin: 0 0 4px;\n  line-height: 1.15;\n}\n.greeting-sub {\n  font-size: 0.82rem;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n}\n.dash-date-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.45rem 1rem;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-pill);\n  font-size: 0.78rem;\n  font-weight: 700;\n  color: var(--text-medium);\n  box-shadow: var(--shadow-xs);\n  white-space: nowrap;\n}\n.dash-date-chip i {\n  color: var(--primary-light);\n}\n.tabs {\n  position: relative;\n  display: flex;\n  gap: 4px;\n  margin-bottom: 2rem;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 6px;\n  box-shadow: var(--shadow-xs);\n  width: fit-content;\n  animation: fadeSlideUp var(--t-slow) 60ms both;\n}\n.tab-btn {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.45rem;\n  padding: 0.6rem 1.4rem;\n  border: none;\n  background: transparent;\n  cursor: pointer;\n  border-radius: var(--r-md);\n  font-weight: 800;\n  font-size: 0.875rem;\n  color: var(--text-muted);\n  transition: color var(--t-base), background var(--t-base);\n  white-space: nowrap;\n}\n.tab-btn i {\n  font-size: 1rem;\n  transition: transform var(--t-base);\n}\n.tab-btn:hover {\n  background: var(--primary-soft);\n  color: var(--primary);\n}\n.tab-btn:hover i {\n  transform: scale(1.15);\n}\n.tab-btn.active {\n  background: var(--primary);\n  color: white;\n  box-shadow: var(--shadow-primary);\n}\n.tab-btn.active i {\n  transform: none;\n}\n.dashboard-content {\n  min-height: 300px;\n}\n.stats-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 1.25rem;\n  margin-bottom: 1.5rem;\n}\n.stat-card,\n.card {\n  animation: fadeSlideUp var(--t-slow) calc(80ms + var(--i, 0) * 60ms) both;\n}\n.stat-card {\n  background: var(--card);\n  border-radius: var(--r-lg);\n  padding: 1.35rem 1.25rem;\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  box-shadow: var(--shadow-sm);\n  border: 1px solid var(--border);\n  cursor: pointer;\n  position: relative;\n  overflow: hidden;\n  transition:\n    transform var(--t-base),\n    box-shadow var(--t-base),\n    border-color var(--t-base);\n}\n.stat-card::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  height: 3px;\n  background: var(--primary-light);\n  opacity: 0;\n  transition: opacity var(--t-base);\n}\n.stat-card:hover {\n  transform: translateY(-4px);\n  box-shadow: var(--shadow-md);\n  border-color: transparent;\n}\n.stat-card:hover::before {\n  opacity: 1;\n}\n.stat-icon {\n  width: 52px;\n  height: 52px;\n  border-radius: var(--r-md);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.5rem;\n  color: white;\n  flex-shrink: 0;\n  transition: transform var(--t-base);\n}\n.stat-card:hover .stat-icon {\n  transform: rotate(-4deg) scale(1.08);\n}\n.stat-info {\n  flex: 1;\n  min-width: 0;\n}\n.stat-label {\n  display: block;\n  font-size: 0.68rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.7px;\n  color: var(--text-medium);\n  margin-bottom: 4px;\n}\n.stat-value {\n  font-size: 2rem;\n  font-weight: 800;\n  margin: 0 0 5px;\n  color: var(--primary);\n  line-height: 1.1;\n  letter-spacing: -0.5px;\n}\n.stat-trend {\n  font-size: 0.72rem;\n  font-weight: 800;\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  padding: 2px 7px;\n  border-radius: var(--r-pill);\n}\n.stat-trend.positive {\n  background: var(--success-soft);\n  color: #065F46;\n}\n.stat-trend.negative {\n  background: var(--danger-soft);\n  color: #991B1B;\n}\n.stat-trend.neutral {\n  background: var(--bg);\n  color: var(--text-muted);\n}\n.stat-trend i {\n  font-size: 0.9rem;\n}\n.two-columns {\n  display: grid;\n  grid-template-columns: 3fr 2fr;\n  gap: 1.25rem;\n  margin-bottom: 1.25rem;\n}\n.card {\n  background: var(--card);\n  border-radius: var(--r-lg);\n  box-shadow: var(--shadow-sm);\n  border: 1px solid var(--border);\n  overflow: hidden;\n  transition: box-shadow var(--t-base);\n}\n.card:hover {\n  box-shadow: var(--shadow-md);\n}\n.card.full-width {\n  margin-bottom: 0;\n}\n.card-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1.1rem 1.5rem;\n  border-bottom: 1px solid var(--border);\n  background:\n    linear-gradient(\n      90deg,\n      var(--bg) 0%,\n      var(--card) 100%);\n}\n.card-title-group {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.card-header h3 {\n  margin: 0;\n  font-size: 1rem;\n  font-weight: 800;\n  color: var(--text-dark);\n  letter-spacing: -0.2px;\n}\n.card-header .subtitle {\n  font-size: 0.68rem;\n  font-weight: 700;\n  color: var(--text-muted);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.card-badge {\n  font-size: 0.65rem;\n  font-weight: 800;\n  padding: 3px 9px;\n  border-radius: var(--r-pill);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.badge-primary {\n  background: var(--primary-soft);\n  color: var(--primary);\n  border: 1px solid rgba(20, 54, 45, 0.12);\n  animation: pulseGlow 2.5s infinite;\n}\n.chart-container {\n  height: 260px;\n  padding: 1rem;\n  position: relative;\n}\n.member-list {\n  padding: 0;\n}\n.member-item {\n  display: flex;\n  align-items: center;\n  gap: 0.85rem;\n  padding: 0.8rem 1.5rem;\n  border-bottom: 1px solid var(--border);\n  transition: background var(--t-fast);\n}\n.member-item:last-child {\n  border-bottom: none;\n}\n.member-item:hover {\n  background: var(--primary-soft);\n}\n.member-avatar-circle {\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--primary-light));\n  color: white;\n  font-size: 0.85rem;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  text-transform: uppercase;\n}\n.member-details {\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n  min-width: 0;\n}\n.member-details strong {\n  font-size: 0.875rem;\n  font-weight: 800;\n  color: var(--text-dark);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.member-id {\n  font-size: 0.68rem;\n  font-weight: 600;\n  color: var(--text-muted);\n}\n.status-pill {\n  font-size: 0.65rem;\n  font-weight: 800;\n  padding: 3px 10px;\n  border-radius: var(--r-pill);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  background: var(--bg);\n  color: var(--text-medium);\n  border: 1px solid var(--border);\n  white-space: nowrap;\n}\n.status-pill.active {\n  background: var(--success-soft);\n  color: #065F46;\n  border-color: rgba(16, 185, 129, 0.2);\n}\n.empty-state {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 2.5rem 1rem;\n  color: var(--text-muted);\n}\n.empty-state i {\n  font-size: 2.5rem;\n  opacity: 0.45;\n}\n.empty-state p {\n  font-size: 0.82rem;\n  margin: 0;\n  font-weight: 600;\n}\n.table-responsive {\n  overflow-x: auto;\n}\n.activity-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 0.85rem;\n}\n.activity-table thead th {\n  padding: 0.75rem 1rem;\n  background: var(--subtle);\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n  border-bottom: 2px solid var(--border);\n  white-space: nowrap;\n}\n.activity-table tbody td {\n  padding: 0.8rem 1rem;\n  color: var(--text-dark);\n  border-bottom: 1px solid var(--border);\n  vertical-align: middle;\n}\n.activity-table tbody tr:nth-child(even) td {\n  background: rgba(20, 54, 45, 0.018);\n}\n.activity-table tbody tr:last-child td {\n  border-bottom: none;\n}\n.activity-table tbody tr {\n  transition: background var(--t-fast);\n}\n.activity-table tbody tr:hover td {\n  background: var(--primary-soft);\n}\n.row-num {\n  width: 36px;\n  font-size: 0.7rem;\n  font-weight: 800;\n  color: var(--text-muted);\n  text-align: center;\n}\n.action-chip {\n  display: inline-block;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: var(--r-sm);\n  padding: 2px 8px;\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: var(--text-medium);\n  font-family:\n    "JetBrains Mono",\n    "Fira Code",\n    monospace;\n}\n.ts-col {\n  color: var(--text-medium);\n  font-size: 0.8rem;\n  white-space: nowrap;\n}\n.analytics-summary {\n  padding: 1rem 1.25rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.6rem;\n}\n.summary-item {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 0.8rem 1rem;\n  background: var(--subtle);\n  border-radius: var(--r-md);\n  border-left: 3px solid var(--border);\n  transition: transform var(--t-fast), box-shadow var(--t-fast);\n}\n.summary-item:hover {\n  transform: translateX(3px);\n  box-shadow: var(--shadow-xs);\n}\n.si-green {\n  border-left-color: var(--success);\n}\n.si-orange {\n  border-left-color: var(--warning);\n}\n.si-blue {\n  border-left-color: var(--info);\n}\n.si-primary {\n  border-left-color: var(--primary-light);\n}\n.si-default {\n  border-left-color: var(--border);\n}\n.si-label-group {\n  display: flex;\n  align-items: center;\n  gap: 0.6rem;\n}\n.si-label-group i {\n  font-size: 0.9rem;\n  color: var(--text-muted);\n}\n.summary-label {\n  font-size: 0.82rem;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.summary-value {\n  font-weight: 800;\n  font-size: 1.05rem;\n  color: var(--text-dark);\n}\n.summary-value.green {\n  color: #059669;\n}\n.summary-value.orange {\n  color: #D97706;\n}\n.summary-value.blue {\n  color: #2563EB;\n}\n.summary-value.primary {\n  color: var(--primary);\n}\n.report-form {\n  padding: 1.5rem;\n}\n.report-header-icon {\n  font-size: 1.6rem;\n  color: var(--danger);\n  opacity: 0.7;\n}\n.form-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1.25rem;\n  align-items: flex-end;\n}\n.form-group {\n  flex: 1;\n  min-width: 180px;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.form-group label {\n  font-size: 0.7rem;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n}\n.form-control {\n  width: 100%;\n  padding: 0.6rem 0.85rem;\n  border: 1.5px solid var(--border);\n  border-radius: var(--r-md);\n  font-size: 0.875rem;\n  font-weight: 500;\n  color: var(--text-dark);\n  background: var(--card);\n  transition: border-color var(--t-base), box-shadow var(--t-base);\n  box-sizing: border-box;\n  appearance: auto;\n}\n.form-control:hover {\n  border-color: var(--primary-light);\n}\n.form-control:focus {\n  border-color: var(--primary);\n  outline: none;\n  box-shadow: 0 0 0 3px var(--primary-soft);\n}\n.action-group {\n  flex: 0 0 auto;\n}\n.btn-generate {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.65rem 1.5rem;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: var(--r-pill);\n  font-size: 0.875rem;\n  font-weight: 800;\n  cursor: pointer;\n  transition:\n    background var(--t-base),\n    transform var(--t-fast),\n    box-shadow var(--t-base);\n  box-shadow: var(--shadow-primary);\n  white-space: nowrap;\n}\n.btn-generate i {\n  font-size: 1rem;\n  color: #FF6B6B;\n}\n.btn-generate:hover {\n  background: var(--primary-h);\n  transform: translateY(-2px);\n  box-shadow: 0 10px 28px rgba(20, 54, 45, 0.3);\n}\n.btn-generate:active {\n  transform: translateY(1px);\n  box-shadow: var(--shadow-sm);\n}\n.shimmer-base {\n  background:\n    linear-gradient(\n      90deg,\n      #EFEFEF 25%,\n      #E2E2E2 50%,\n      #EFEFEF 75%);\n  background-size: 800px 100%;\n  animation: shimmer 1.5s ease-in-out infinite;\n  border-radius: 4px;\n}\n.skeleton-card {\n  pointer-events: none;\n  min-height: 100px;\n}\n.skeleton-icon {\n  width: 52px;\n  height: 52px;\n  border-radius: var(--r-md);\n  flex-shrink: 0;\n  background:\n    linear-gradient(\n      90deg,\n      #EFEFEF 25%,\n      #E2E2E2 50%,\n      #EFEFEF 75%);\n  background-size: 800px 100%;\n  animation: shimmer 1.5s ease-in-out infinite;\n}\n.skeleton-lines {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.skeleton-line {\n  height: 11px;\n  border-radius: 4px;\n  background:\n    linear-gradient(\n      90deg,\n      #EFEFEF 25%,\n      #E2E2E2 50%,\n      #EFEFEF 75%);\n  background-size: 800px 100%;\n  animation: shimmer 1.5s ease-in-out infinite;\n}\n.skeleton-line.short {\n  width: 38%;\n}\n.skeleton-line.medium {\n  width: 62%;\n}\n.skeleton-line.long {\n  width: 82%;\n  height: 18px;\n}\n.chart-skeleton {\n  height: 100%;\n  border-radius: var(--r-md);\n  background:\n    linear-gradient(\n      90deg,\n      #EFEFEF 25%,\n      #E2E2E2 50%,\n      #EFEFEF 75%);\n  background-size: 800px 100%;\n  animation: shimmer 1.5s ease-in-out infinite;\n}\n.skeleton-member {\n  pointer-events: none;\n}\n.skeleton-avatar {\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  flex-shrink: 0;\n  background:\n    linear-gradient(\n      90deg,\n      #EFEFEF 25%,\n      #E2E2E2 50%,\n      #EFEFEF 75%);\n  background-size: 800px 100%;\n  animation: shimmer 1.5s ease-in-out infinite;\n}\n.table-skeleton {\n  padding: 1rem 1.5rem;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.skeleton-row {\n  display: flex;\n  gap: 1rem;\n  align-items: center;\n}\n@media (max-width: 1280px) {\n  .stats-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 1024px) {\n  .two-columns {\n    grid-template-columns: 1fr;\n  }\n}\n@media (max-width: 768px) {\n  .dashboard {\n    padding: 1rem;\n  }\n  .dash-header {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n  .greeting-title {\n    font-size: 1.4rem;\n  }\n  .stats-grid {\n    grid-template-columns: 1fr 1fr;\n    gap: 0.85rem;\n  }\n  .tabs {\n    width: 100%;\n    border-radius: var(--r-md);\n  }\n  .tab-btn {\n    flex: 1;\n    justify-content: center;\n    padding: 0.55rem 0.75rem;\n    font-size: 0.8rem;\n  }\n  .stat-value {\n    font-size: 1.6rem;\n  }\n}\n@media (max-width: 480px) {\n  .stats-grid {\n    grid-template-columns: 1fr;\n  }\n  .form-row {\n    flex-direction: column;\n  }\n  .action-group {\n    width: 100%;\n  }\n  .btn-generate {\n    width: 100%;\n    justify-content: center;\n  }\n}\n/*# sourceMappingURL=dashboard.css.map */\n'] }]
  }], () => [{ type: DashboardService }, { type: ToastService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DashboardComponent, { className: "DashboardComponent", filePath: "app/pages/admin/dashboard/dashboard.ts", lineNumber: 24 });
})();
export {
  DashboardComponent
};
//# sourceMappingURL=chunk-5ZFGVB4H.js.map
