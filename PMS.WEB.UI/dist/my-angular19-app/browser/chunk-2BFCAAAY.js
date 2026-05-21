import {
  AnnouncementService
} from "./chunk-ALJKJEPI.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-XKROC2Y7.js";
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

// src/app/pages/announcement/announcement.component.ts
function AnnouncementsComponent_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 11);
    \u0275\u0275text(2, "\u23F3");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Loading announcements...");
    \u0275\u0275elementEnd()();
  }
}
function AnnouncementsComponent_ng_container_11_button_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 34);
    \u0275\u0275listener("click", function AnnouncementsComponent_ng_container_11_button_22_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.searchTerm = "");
    });
    \u0275\u0275element(1, "i", 35);
    \u0275\u0275elementEnd();
  }
}
function AnnouncementsComponent_ng_container_11_span_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.stats.unread);
  }
}
function AnnouncementsComponent_ng_container_11_button_28_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 39);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tab_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(tab_r5.count);
  }
}
function AnnouncementsComponent_ng_container_11_button_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 37);
    \u0275\u0275listener("click", function AnnouncementsComponent_ng_container_11_button_28_Template_button_click_0_listener() {
      const tab_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setTab(tab_r5.key));
    });
    \u0275\u0275text(1);
    \u0275\u0275template(2, AnnouncementsComponent_ng_container_11_button_28_span_2_Template, 2, 1, "span", 38);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tab_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", ctx_r1.activeTab === tab_r5.key);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", tab_r5.label, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", tab_r5.count > 0);
  }
}
function AnnouncementsComponent_ng_container_11_div_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40)(1, "span");
    \u0275\u0275text(2, "\u{1F4CC} Pinned");
    \u0275\u0275elementEnd()();
  }
}
function AnnouncementsComponent_ng_container_11_div_31_span_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 57);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tag_r8 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(tag_r8);
  }
}
function AnnouncementsComponent_ng_container_11_div_31_span_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 58);
    \u0275\u0275text(1, "\u25CF Unread");
    \u0275\u0275elementEnd();
  }
}
function AnnouncementsComponent_ng_container_11_div_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 41);
    \u0275\u0275listener("click", function AnnouncementsComponent_ng_container_11_div_31_Template_div_click_0_listener() {
      const ann_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.viewAnnouncement(ann_r7));
    });
    \u0275\u0275elementStart(1, "div", 42)(2, "div", 43);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 44);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 45)(8, "div", 46)(9, "h3", 47);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 48)(12, "span", 49);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 50);
    \u0275\u0275text(16, "\u{1F4CC}");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "p", 51);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 52)(20, "span", 53);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 54);
    \u0275\u0275template(23, AnnouncementsComponent_ng_container_11_div_31_span_23_Template, 2, 1, "span", 55);
    \u0275\u0275elementEnd();
    \u0275\u0275template(24, AnnouncementsComponent_ng_container_11_div_31_span_24_Template, 2, 0, "span", 56);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ann_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("unread", !ann_r7.isRead);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ann_r7.priority);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 11, ann_r7.priority));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.priorityIcon(ann_r7.priority));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ann_r7.title);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(14, 13, ann_r7.date, "MMM d, y"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ann_r7.preview);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ann_r7.author);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ann_r7.tags);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ann_r7.isRead);
  }
}
function AnnouncementsComponent_ng_container_11_div_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40)(1, "span");
    \u0275\u0275text(2, "\u{1F550} Recent Announcements");
    \u0275\u0275elementEnd()();
  }
}
function AnnouncementsComponent_ng_container_11_div_33_span_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 57);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tag_r11 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(tag_r11);
  }
}
function AnnouncementsComponent_ng_container_11_div_33_span_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 58);
    \u0275\u0275text(1, "\u25CF Unread");
    \u0275\u0275elementEnd();
  }
}
function AnnouncementsComponent_ng_container_11_div_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 59);
    \u0275\u0275listener("click", function AnnouncementsComponent_ng_container_11_div_33_Template_div_click_0_listener() {
      const ann_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.viewAnnouncement(ann_r10));
    });
    \u0275\u0275elementStart(1, "div", 42)(2, "div", 43);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 44);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 45)(8, "div", 46)(9, "h3", 47);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 48)(12, "span", 49);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "p", 51);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 52)(18, "span", 53);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 54);
    \u0275\u0275template(21, AnnouncementsComponent_ng_container_11_div_33_span_21_Template, 2, 1, "span", 55);
    \u0275\u0275elementEnd();
    \u0275\u0275template(22, AnnouncementsComponent_ng_container_11_div_33_span_22_Template, 2, 0, "span", 56);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ann_r10 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("unread", !ann_r10.isRead);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ann_r10.priority);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 11, ann_r10.priority));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.priorityIcon(ann_r10.priority));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ann_r10.title);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(14, 13, ann_r10.date, "MMM d, y"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ann_r10.preview);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ann_r10.author);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ann_r10.tags);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ann_r10.isRead);
  }
}
function AnnouncementsComponent_ng_container_11_div_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 11);
    \u0275\u0275text(2, "\u{1F4ED}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "No announcements yet");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Check back later for society news and updates.");
    \u0275\u0275elementEnd()();
  }
}
function AnnouncementsComponent_ng_container_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 12)(2, "div", 13);
    \u0275\u0275element(3, "span", 14);
    \u0275\u0275elementStart(4, "span", 15);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 16);
    \u0275\u0275element(7, "span", 17);
    \u0275\u0275elementStart(8, "span", 15);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 16);
    \u0275\u0275element(11, "span", 18);
    \u0275\u0275elementStart(12, "span", 15);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 16);
    \u0275\u0275element(15, "span", 19);
    \u0275\u0275elementStart(16, "span", 15);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 20)(19, "div", 21);
    \u0275\u0275element(20, "i", 22);
    \u0275\u0275elementStart(21, "input", 23);
    \u0275\u0275twoWayListener("ngModelChange", function AnnouncementsComponent_ng_container_11_Template_input_ngModelChange_21_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.searchTerm, $event) || (ctx_r1.searchTerm = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(22, AnnouncementsComponent_ng_container_11_button_22_Template, 2, 0, "button", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "button", 25);
    \u0275\u0275listener("click", function AnnouncementsComponent_ng_container_11_Template_button_click_23_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.markAllRead());
    });
    \u0275\u0275element(24, "i", 26);
    \u0275\u0275text(25, " Mark All Read ");
    \u0275\u0275template(26, AnnouncementsComponent_ng_container_11_span_26_Template, 2, 1, "span", 27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 28);
    \u0275\u0275template(28, AnnouncementsComponent_ng_container_11_button_28_Template, 3, 4, "button", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "div", 30);
    \u0275\u0275template(30, AnnouncementsComponent_ng_container_11_div_30_Template, 3, 0, "div", 31)(31, AnnouncementsComponent_ng_container_11_div_31_Template, 25, 16, "div", 32)(32, AnnouncementsComponent_ng_container_11_div_32_Template, 3, 0, "div", 31)(33, AnnouncementsComponent_ng_container_11_div_33_Template, 23, 16, "div", 33)(34, AnnouncementsComponent_ng_container_11_div_34_Template, 7, 0, "div", 7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", ctx_r1.stats.active, " Active");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", ctx_r1.stats.urgent, " Urgent");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", ctx_r1.stats.pinned, " Pinned");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", ctx_r1.stats.unread, " Unread");
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.searchTerm);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.searchTerm);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.stats.unread === 0);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.stats.unread > 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.filterTabs);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.pinnedAnnouncements.length);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.pinnedAnnouncements);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.pinnedAnnouncements.length && ctx_r1.regularAnnouncements.length);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.regularAnnouncements);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.pinnedAnnouncements.length && !ctx_r1.regularAnnouncements.length);
  }
}
function AnnouncementsComponent_div_12_span_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 57);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tag_r13 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(tag_r13);
  }
}
function AnnouncementsComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 60);
    \u0275\u0275listener("click", function AnnouncementsComponent_div_12_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(1, "div", 61);
    \u0275\u0275listener("click", function AnnouncementsComponent_div_12_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r12);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 62)(3, "div", 63)(4, "span", 64);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "h2");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 65);
    \u0275\u0275listener("click", function AnnouncementsComponent_div_12_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275text(9, "\u2715");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 66)(11, "div", 43);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 67)(20, "p");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 68)(23, "div", 54);
    \u0275\u0275template(24, AnnouncementsComponent_div_12_span_24_Template, 2, 1, "span", 55);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "button", 69);
    \u0275\u0275listener("click", function AnnouncementsComponent_div_12_Template_button_click_25_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275text(26, "Close");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.priorityIcon(ctx_r1.selectedAnnouncement.priority));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.selectedAnnouncement.title);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", ctx_r1.selectedAnnouncement.priority);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 8, ctx_r1.selectedAnnouncement.priority));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(16, 10, ctx_r1.selectedAnnouncement.date, "MMM d, y"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("By ", ctx_r1.selectedAnnouncement.author, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.selectedAnnouncement.full_content);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.selectedAnnouncement.tags);
  }
}
var AnnouncementsComponent = class _AnnouncementsComponent {
  announcementService;
  isLoading = false;
  activeTab = "all";
  searchTerm = "";
  selectedAnnouncement = null;
  allAnnouncements = [];
  stats = { active: 0, urgent: 0, pinned: 0, unread: 0 };
  filterTabs = [
    { key: "all", label: "All", count: 0 },
    { key: "urgent", label: "Urgent", count: 0 },
    { key: "events", label: "Events", count: 0 },
    { key: "dues", label: "Dues & Payments", count: 0 },
    { key: "general", label: "General", count: 0 }
  ];
  constructor(announcementService) {
    this.announcementService = announcementService;
  }
  ngOnInit() {
    this.load();
  }
  load() {
    this.isLoading = true;
    this.announcementService.getActive().subscribe({
      next: (res) => {
        this.allAnnouncements = res.data.map((a) => __spreadProps(__spreadValues({}, a), { isRead: false }));
        this.updateStatsAndCounts();
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }
  updateStatsAndCounts() {
    const all = this.allAnnouncements;
    this.stats = {
      active: all.length,
      urgent: all.filter((a) => a.priority === "urgent" || a.priority === "high").length,
      pinned: all.filter((a) => a.is_pinned).length,
      unread: all.filter((a) => !a.isRead).length
    };
    this.filterTabs = [
      { key: "all", label: "All", count: all.length },
      { key: "urgent", label: "Urgent", count: all.filter((a) => a.priority === "urgent" || a.priority === "high").length },
      { key: "events", label: "Events", count: all.filter((a) => a.tags.some((t) => ["Events", "CPD", "Seminar"].includes(t))).length },
      { key: "dues", label: "Dues & Payments", count: all.filter((a) => a.tags.some((t) => ["Dues", "Finance"].includes(t))).length },
      { key: "general", label: "General", count: all.filter((a) => a.priority === "info" || a.priority === "normal").length }
    ];
  }
  get filteredAnnouncements() {
    let list;
    switch (this.activeTab) {
      case "urgent":
        list = this.allAnnouncements.filter((a) => a.priority === "urgent" || a.priority === "high");
        break;
      case "events":
        list = this.allAnnouncements.filter((a) => a.tags.some((t) => ["Events", "CPD", "Seminar"].includes(t)));
        break;
      case "dues":
        list = this.allAnnouncements.filter((a) => a.tags.some((t) => ["Dues", "Finance"].includes(t)));
        break;
      case "general":
        list = this.allAnnouncements.filter((a) => a.priority === "info" || a.priority === "normal");
        break;
      default:
        list = this.allAnnouncements;
        break;
    }
    if (this.searchTerm.trim()) {
      const q = this.searchTerm.toLowerCase();
      list = list.filter((a) => a.title.toLowerCase().includes(q) || a.preview.toLowerCase().includes(q) || a.full_content.toLowerCase().includes(q));
    }
    return list;
  }
  get pinnedAnnouncements() {
    return this.filteredAnnouncements.filter((a) => a.is_pinned);
  }
  get regularAnnouncements() {
    return this.filteredAnnouncements.filter((a) => !a.is_pinned);
  }
  setTab(key) {
    this.activeTab = key;
  }
  viewAnnouncement(ann) {
    if (!ann.isRead) {
      ann.isRead = true;
      this.updateStatsAndCounts();
    }
    this.selectedAnnouncement = ann;
  }
  closeModal() {
    this.selectedAnnouncement = null;
  }
  markAllRead() {
    this.allAnnouncements.forEach((a) => a.isRead = true);
    this.updateStatsAndCounts();
  }
  priorityIcon(priority) {
    const icons = { urgent: "\u26A0\uFE0F", high: "\u{1F4E3}", normal: "\u{1F4CB}", info: "\u2139\uFE0F" };
    return icons[priority] || "\u{1F4CB}";
  }
  static \u0275fac = function AnnouncementsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AnnouncementsComponent)(\u0275\u0275directiveInject(AnnouncementService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AnnouncementsComponent, selectors: [["app-announcements"]], decls: 13, vars: 3, consts: [[1, "dashboard-container"], [1, "announcements-header"], [1, "header-left"], [1, "header-icon"], [1, "header-text"], [1, "header-title"], [1, "header-subtitle"], ["class", "empty-state", 4, "ngIf"], [4, "ngIf"], ["class", "modal-overlay", 3, "click", 4, "ngIf"], [1, "empty-state"], [1, "empty-icon"], [1, "stats-chips"], [1, "stat-chip", "active"], [1, "chip-dot", "green"], [1, "chip-label"], [1, "stat-chip"], [1, "chip-dot", "amber"], [1, "chip-dot", "blue"], [1, "chip-dot", "gray"], [1, "search-actions-row"], [1, "ann-search-box"], [1, "bi", "bi-search"], ["type", "text", "placeholder", "Search announcements\u2026", 3, "ngModelChange", "ngModel"], ["class", "clear-search", 3, "click", 4, "ngIf"], [1, "btn-mark-all", 3, "click", "disabled"], [1, "bi", "bi-check-all"], ["class", "unread-chip", 4, "ngIf"], [1, "filter-tabs"], ["class", "tab-btn", 3, "active", "click", 4, "ngFor", "ngForOf"], [1, "announcements-list"], ["class", "section-label", 4, "ngIf"], ["class", "announcement-card pinned", 3, "unread", "click", 4, "ngFor", "ngForOf"], ["class", "announcement-card", 3, "unread", "click", 4, "ngFor", "ngForOf"], [1, "clear-search", 3, "click"], [1, "bi", "bi-x"], [1, "unread-chip"], [1, "tab-btn", 3, "click"], ["class", "tab-badge", 4, "ngIf"], [1, "tab-badge"], [1, "section-label"], [1, "announcement-card", "pinned", 3, "click"], [1, "card-priority-area"], [1, "priority-badge", 3, "ngClass"], [1, "type-icon"], [1, "card-content"], [1, "card-header-row"], [1, "ann-title"], [1, "meta-group"], [1, "ann-date"], [1, "pin-indicator"], [1, "ann-preview"], [1, "card-footer-row"], [1, "ann-author"], [1, "tags-container"], ["class", "tag", 4, "ngFor", "ngForOf"], ["class", "unread-indicator", 4, "ngIf"], [1, "tag"], [1, "unread-indicator"], [1, "announcement-card", 3, "click"], [1, "modal-overlay", 3, "click"], [1, "modal-card", 3, "click"], [1, "modal-header"], [1, "modal-title-group"], [1, "modal-type-icon"], [1, "modal-close-btn", 3, "click"], [1, "modal-meta"], [1, "modal-body"], [1, "modal-footer"], [1, "btn-secondary", 3, "click"]], template: function AnnouncementsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
      \u0275\u0275text(4, "\u{1F4E2}");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div", 4)(6, "h1", 5);
      \u0275\u0275text(7, "Announcements");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p", 6);
      \u0275\u0275text(9, "Society\u2011wide news, alerts, and member notifications");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275template(10, AnnouncementsComponent_div_10_Template, 5, 0, "div", 7)(11, AnnouncementsComponent_ng_container_11_Template, 35, 14, "ng-container", 8)(12, AnnouncementsComponent_div_12_Template, 27, 13, "div", 9);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(10);
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.selectedAnnouncement);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, TitleCasePipe, DatePipe, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.dashboard-container[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (min-width: 1600px) {\n  .dashboard-container[_ngcontent-%COMP%] {\n    padding: 32px 48px;\n  }\n}\n@media (max-width: 1024px) {\n  .dashboard-container[_ngcontent-%COMP%] {\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 768px) {\n  .dashboard-container[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.announcements-header[_ngcontent-%COMP%] {\n  margin-bottom: 28px;\n}\n.announcements-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.announcements-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .header-icon[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 28px;\n  box-shadow: var(--shadow-sm);\n}\n.announcements-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .header-text[_ngcontent-%COMP%]   .header-title[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 800;\n  margin: 0 0 2px;\n  color: var(--text-dark);\n}\n.announcements-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .header-text[_ngcontent-%COMP%]   .header-subtitle[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-medium);\n  margin: 0;\n}\n.stats-chips[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n}\n.stats-chips[_ngcontent-%COMP%]   .stat-chip[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  padding: 6px 16px;\n  border-radius: 30px;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-medium);\n  transition: var(--t);\n  cursor: pointer;\n}\n.stats-chips[_ngcontent-%COMP%]   .stat-chip[_ngcontent-%COMP%]:hover {\n  border-color: var(--accent);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-sm);\n}\n.stats-chips[_ngcontent-%COMP%]   .stat-chip.active[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.stats-chips[_ngcontent-%COMP%]   .stat-chip[_ngcontent-%COMP%]   .chip-dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n}\n.stats-chips[_ngcontent-%COMP%]   .stat-chip[_ngcontent-%COMP%]   .chip-dot.green[_ngcontent-%COMP%] {\n  background: var(--success);\n}\n.stats-chips[_ngcontent-%COMP%]   .stat-chip[_ngcontent-%COMP%]   .chip-dot.amber[_ngcontent-%COMP%] {\n  background: var(--warning);\n}\n.stats-chips[_ngcontent-%COMP%]   .stat-chip[_ngcontent-%COMP%]   .chip-dot.blue[_ngcontent-%COMP%] {\n  background: var(--info);\n}\n.stats-chips[_ngcontent-%COMP%]   .stat-chip[_ngcontent-%COMP%]   .chip-dot.gray[_ngcontent-%COMP%] {\n  background: var(--text-muted);\n}\n.search-actions-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n  margin-bottom: 16px;\n  flex-wrap: wrap;\n}\n@media (max-width: 768px) {\n  .search-actions-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n}\n.ann-search-box[_ngcontent-%COMP%] {\n  flex: 1;\n  position: relative;\n  min-width: 200px;\n}\n.ann-search-box[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 12px;\n  top: 50%;\n  transform: translateY(-50%);\n  color: var(--text-muted);\n  font-size: 14px;\n  pointer-events: none;\n}\n.ann-search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 9px 38px 9px 36px;\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  background: var(--card);\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n  outline: none;\n  transition: var(--t);\n  box-sizing: border-box;\n}\n.ann-search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.ann-search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  color: var(--text-muted);\n  font-weight: 400;\n}\n.ann-search-box[_ngcontent-%COMP%]   .clear-search[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 10px;\n  top: 50%;\n  transform: translateY(-50%);\n  background: none;\n  border: none;\n  color: var(--text-muted);\n  cursor: pointer;\n  padding: 2px;\n  font-size: 16px;\n  display: flex;\n  align-items: center;\n}\n.ann-search-box[_ngcontent-%COMP%]   .clear-search[_ngcontent-%COMP%]:hover {\n  color: var(--danger);\n}\n.btn-mark-all[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 9px 18px;\n  background: var(--accent-light);\n  border: 1px solid rgba(46, 125, 107, 0.25);\n  color: var(--primary);\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n  white-space: nowrap;\n}\n.btn-mark-all[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--accent);\n  color: white;\n  border-color: var(--accent);\n  transform: translateY(-1px);\n}\n.btn-mark-all[_ngcontent-%COMP%]:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.btn-mark-all[_ngcontent-%COMP%]   .unread-chip[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  border-radius: 20px;\n  padding: 1px 7px;\n  font-size: 11px;\n  font-weight: 800;\n}\n.filter-tabs[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 2px;\n  border-bottom: 2px solid var(--border);\n  margin-bottom: 24px;\n  overflow-x: auto;\n}\n.filter-tabs[_ngcontent-%COMP%]   .tab-btn[_ngcontent-%COMP%] {\n  padding: 10px 22px;\n  background: none;\n  border: none;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--text-medium);\n  cursor: pointer;\n  border-bottom: 2px solid transparent;\n  margin-bottom: -2px;\n  white-space: nowrap;\n  transition: var(--t);\n  border-radius: 8px 8px 0 0;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.filter-tabs[_ngcontent-%COMP%]   .tab-btn[_ngcontent-%COMP%]:hover {\n  color: var(--primary);\n  background: var(--accent-light);\n}\n.filter-tabs[_ngcontent-%COMP%]   .tab-btn.active[_ngcontent-%COMP%] {\n  color: var(--primary);\n  border-bottom-color: var(--primary);\n  font-weight: 800;\n}\n.filter-tabs[_ngcontent-%COMP%]   .tab-btn[_ngcontent-%COMP%]   .tab-badge[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  color: var(--accent);\n  border-radius: 30px;\n  padding: 2px 8px;\n  font-size: 11px;\n  font-weight: 700;\n}\n.section-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--text-medium);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  margin: 20px 0 12px;\n  padding-left: 4px;\n}\n.announcements-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.announcement-card[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 20px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 20px 24px;\n  cursor: pointer;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.announcement-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.announcement-card[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}\n.announcement-card.pinned[_ngcontent-%COMP%] {\n  border-left: 4px solid var(--warning);\n}\n.announcement-card.unread[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  border-left: 4px solid var(--primary);\n}\n.announcement-card[_ngcontent-%COMP%]   .card-priority-area[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  min-width: 70px;\n}\n.announcement-card[_ngcontent-%COMP%]   .card-priority-area[_ngcontent-%COMP%]   .type-icon[_ngcontent-%COMP%] {\n  font-size: 32px;\n}\n.announcement-card[_ngcontent-%COMP%]   .card-content[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.announcement-card[_ngcontent-%COMP%]   .card-content[_ngcontent-%COMP%]   .card-header-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: baseline;\n  gap: 16px;\n  margin-bottom: 8px;\n  flex-wrap: wrap;\n}\n.announcement-card[_ngcontent-%COMP%]   .card-content[_ngcontent-%COMP%]   .card-header-row[_ngcontent-%COMP%]   .ann-title[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n  margin: 0;\n  color: var(--text-dark);\n}\n.announcement-card[_ngcontent-%COMP%]   .card-content[_ngcontent-%COMP%]   .card-header-row[_ngcontent-%COMP%]   .meta-group[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  white-space: nowrap;\n}\n.announcement-card[_ngcontent-%COMP%]   .card-content[_ngcontent-%COMP%]   .card-header-row[_ngcontent-%COMP%]   .meta-group[_ngcontent-%COMP%]   .ann-date[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-medium);\n}\n.announcement-card[_ngcontent-%COMP%]   .card-content[_ngcontent-%COMP%]   .card-header-row[_ngcontent-%COMP%]   .meta-group[_ngcontent-%COMP%]   .pin-indicator[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--warning);\n}\n.announcement-card[_ngcontent-%COMP%]   .card-content[_ngcontent-%COMP%]   .ann-preview[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-medium);\n  line-height: 1.5;\n  margin: 0 0 14px;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.announcement-card[_ngcontent-%COMP%]   .card-content[_ngcontent-%COMP%]   .card-footer-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  flex-wrap: wrap;\n}\n.announcement-card[_ngcontent-%COMP%]   .card-content[_ngcontent-%COMP%]   .card-footer-row[_ngcontent-%COMP%]   .ann-author[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-medium);\n  font-weight: 600;\n}\n.announcement-card[_ngcontent-%COMP%]   .card-content[_ngcontent-%COMP%]   .card-footer-row[_ngcontent-%COMP%]   .tags-container[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.announcement-card[_ngcontent-%COMP%]   .card-content[_ngcontent-%COMP%]   .card-footer-row[_ngcontent-%COMP%]   .unread-indicator[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--primary);\n  margin-left: auto;\n  animation: _ngcontent-%COMP%_subtlePulse 1.8s infinite;\n}\n.priority-badge[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 800;\n  padding: 4px 10px;\n  border-radius: 30px;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n  background: var(--bg);\n}\n.priority-badge.urgent[_ngcontent-%COMP%] {\n  background: #FEF2F2;\n  color: var(--danger);\n  border: 1px solid rgba(220, 38, 38, 0.2);\n}\n.priority-badge.high[_ngcontent-%COMP%] {\n  background: #FFFBEB;\n  color: #B45309;\n  border: 1px solid rgba(217, 119, 6, 0.2);\n}\n.priority-badge.normal[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: var(--success);\n  border: 1px solid rgba(22, 163, 74, 0.2);\n}\n.priority-badge.info[_ngcontent-%COMP%] {\n  background: #EFF6FF;\n  color: var(--info);\n  border: 1px solid rgba(14, 165, 233, 0.2);\n}\n.tag[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  color: var(--accent);\n  border-radius: 6px;\n  padding: 3px 10px;\n  font-size: 11px;\n  font-weight: 700;\n}\n.btn-primary[_ngcontent-%COMP%], \n.btn-secondary[_ngcontent-%COMP%] {\n  padding: 8px 20px;\n  border-radius: 10px;\n  font-weight: 700;\n  font-size: 13px;\n  cursor: pointer;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  box-shadow: var(--shadow-sm);\n}\n.btn-primary[_ngcontent-%COMP%]:active, \n.btn-secondary[_ngcontent-%COMP%]:active {\n  transform: scale(0.97);\n}\n.btn-primary[_ngcontent-%COMP%]:hover, \n.btn-secondary[_ngcontent-%COMP%]:hover {\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  border: none;\n}\n.btn-primary[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n}\n.btn-secondary[_ngcontent-%COMP%] {\n  background: white;\n  border: 1px solid var(--border);\n  color: var(--text-dark);\n}\n.btn-secondary[_ngcontent-%COMP%]:hover {\n  background: var(--bg);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.65);\n  backdrop-filter: blur(4px);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 20px;\n  animation: _ngcontent-%COMP%_fadeIn 200ms ease;\n}\n.modal-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  max-width: 640px;\n  width: 100%;\n  max-height: 85vh;\n  overflow-y: auto;\n  box-shadow: var(--shadow-lg);\n  animation: _ngcontent-%COMP%_slideUp 250ms cubic-bezier(0.2, 0.9, 0.4, 1.1);\n}\n.modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  padding: 20px 24px;\n  border-bottom: 1px solid var(--border);\n  background:\n    linear-gradient(\n      90deg,\n      var(--bg) 0%,\n      var(--card) 100%);\n}\n.modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .modal-title-group[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n}\n.modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .modal-title-group[_ngcontent-%COMP%]   .modal-type-icon[_ngcontent-%COMP%] {\n  font-size: 28px;\n}\n.modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .modal-title-group[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 800;\n  margin: 0;\n  color: var(--text-dark);\n}\n.modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .modal-close-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 20px;\n  cursor: pointer;\n  color: var(--text-medium);\n  transition: var(--t);\n  width: 32px;\n  height: 32px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 40px;\n}\n.modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .modal-close-btn[_ngcontent-%COMP%]:hover {\n  background: var(--bg);\n  color: var(--text-dark);\n  transform: rotate(90deg);\n}\n.modal-card[_ngcontent-%COMP%]   .modal-meta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  flex-wrap: wrap;\n  padding: 16px 24px;\n  font-size: 13px;\n  color: var(--text-medium);\n  border-bottom: 1px solid var(--border);\n}\n.modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%] {\n  padding: 24px;\n}\n.modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 15px;\n  line-height: 1.6;\n  color: var(--text-dark);\n}\n.modal-card[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 16px;\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n}\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 64px 24px;\n  background: var(--card);\n  border-radius: var(--r-lg);\n  border: 1px solid var(--border);\n  box-shadow: var(--shadow-sm);\n}\n.empty-state[_ngcontent-%COMP%]   .empty-icon[_ngcontent-%COMP%] {\n  font-size: 56px;\n  margin-bottom: 20px;\n  opacity: 0.6;\n}\n.empty-state[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 700;\n  margin: 0 0 8px;\n  color: var(--text-dark);\n}\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--text-medium);\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_subtlePulse {\n  0% {\n    opacity: 0.6;\n    text-shadow: 0 0 0 rgba(20, 54, 45, 0);\n  }\n  50% {\n    opacity: 1;\n    text-shadow: 0 0 2px rgba(20, 54, 45, 0.2);\n  }\n  100% {\n    opacity: 0.6;\n    text-shadow: 0 0 0 rgba(20, 54, 45, 0);\n  }\n}\n@media (max-width: 768px) {\n  .announcement-card[_ngcontent-%COMP%] {\n    flex-direction: column;\n    padding: 16px;\n  }\n  .announcement-card[_ngcontent-%COMP%]   .card-priority-area[_ngcontent-%COMP%] {\n    flex-direction: row;\n    justify-content: space-between;\n    align-items: center;\n  }\n  .filter-tabs[_ngcontent-%COMP%] {\n    overflow-x: auto;\n    white-space: nowrap;\n    flex-wrap: nowrap;\n  }\n  .stats-chips[_ngcontent-%COMP%] {\n    gap: 8px;\n  }\n  .stats-chips[_ngcontent-%COMP%]   .stat-chip[_ngcontent-%COMP%] {\n    padding: 4px 12px;\n  }\n}\n/*# sourceMappingURL=announcement.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AnnouncementsComponent, [{
    type: Component,
    args: [{ selector: "app-announcements", standalone: true, imports: [CommonModule, FormsModule], template: `<div class="dashboard-container">
  <!-- Header -->
  <div class="announcements-header">
    <div class="header-left">
      <div class="header-icon">\u{1F4E2}</div>
      <div class="header-text">
        <h1 class="header-title">Announcements</h1>
        <p class="header-subtitle">Society\u2011wide news, alerts, and member notifications</p>
      </div>
    </div>
  </div>

  <!-- Loading -->
  <div *ngIf="isLoading" class="empty-state">
    <div class="empty-icon">\u23F3</div>
    <p>Loading announcements...</p>
  </div>

  <ng-container *ngIf="!isLoading">
    <!-- Stats Chips -->
    <div class="stats-chips">
      <div class="stat-chip active">
        <span class="chip-dot green"></span>
        <span class="chip-label">{{ stats.active }} Active</span>
      </div>
      <div class="stat-chip">
        <span class="chip-dot amber"></span>
        <span class="chip-label">{{ stats.urgent }} Urgent</span>
      </div>
      <div class="stat-chip">
        <span class="chip-dot blue"></span>
        <span class="chip-label">{{ stats.pinned }} Pinned</span>
      </div>
      <div class="stat-chip">
        <span class="chip-dot gray"></span>
        <span class="chip-label">{{ stats.unread }} Unread</span>
      </div>
    </div>

    <!-- Search + Mark All Row -->
    <div class="search-actions-row">
      <div class="ann-search-box">
        <i class="bi bi-search"></i>
        <input type="text" [(ngModel)]="searchTerm" placeholder="Search announcements\u2026" />
        <button *ngIf="searchTerm" class="clear-search" (click)="searchTerm = ''">
          <i class="bi bi-x"></i>
        </button>
      </div>
      <button class="btn-mark-all" (click)="markAllRead()" [disabled]="stats.unread === 0">
        <i class="bi bi-check-all"></i> Mark All Read
        <span *ngIf="stats.unread > 0" class="unread-chip">{{ stats.unread }}</span>
      </button>
    </div>

    <!-- Filter Tabs (dynamic counts) -->
    <div class="filter-tabs">
      <button
        *ngFor="let tab of filterTabs"
        class="tab-btn"
        [class.active]="activeTab === tab.key"
        (click)="setTab(tab.key)"
      >
        {{ tab.label }}
        <span class="tab-badge" *ngIf="tab.count > 0">{{ tab.count }}</span>
      </button>
    </div>

    <!-- Announcements List -->
    <div class="announcements-list">
      <!-- Pinned section (only if any) -->
      <div class="section-label" *ngIf="pinnedAnnouncements.length">
        <span>\u{1F4CC} Pinned</span>
      </div>
      <div
        class="announcement-card pinned"
        *ngFor="let ann of pinnedAnnouncements"
        [class.unread]="!ann.isRead"
        (click)="viewAnnouncement(ann)"
      >
        <div class="card-priority-area">
          <div class="priority-badge" [ngClass]="ann.priority">{{ ann.priority | titlecase }}</div>
          <div class="type-icon">{{ priorityIcon(ann.priority) }}</div>
        </div>
        <div class="card-content">
          <div class="card-header-row">
            <h3 class="ann-title">{{ ann.title }}</h3>
            <div class="meta-group">
              <span class="ann-date">{{ ann.date | date:'MMM d, y' }}</span>
              <span class="pin-indicator">\u{1F4CC}</span>
            </div>
          </div>
          <p class="ann-preview">{{ ann.preview }}</p>
          <div class="card-footer-row">
            <span class="ann-author">{{ ann.author }}</span>
            <div class="tags-container">
              <span class="tag" *ngFor="let tag of ann.tags">{{ tag }}</span>
            </div>
            <span class="unread-indicator" *ngIf="!ann.isRead">\u25CF Unread</span>
          </div>
        </div>
      </div>

      <!-- Regular announcements section -->
      <div class="section-label" *ngIf="pinnedAnnouncements.length && regularAnnouncements.length">
        <span>\u{1F550} Recent Announcements</span>
      </div>
      <div
        class="announcement-card"
        *ngFor="let ann of regularAnnouncements"
        [class.unread]="!ann.isRead"
        (click)="viewAnnouncement(ann)"
      >
        <div class="card-priority-area">
          <div class="priority-badge" [ngClass]="ann.priority">{{ ann.priority | titlecase }}</div>
          <div class="type-icon">{{ priorityIcon(ann.priority) }}</div>
        </div>
        <div class="card-content">
          <div class="card-header-row">
            <h3 class="ann-title">{{ ann.title }}</h3>
            <div class="meta-group">
              <span class="ann-date">{{ ann.date | date:'MMM d, y' }}</span>
            </div>
          </div>
          <p class="ann-preview">{{ ann.preview }}</p>
          <div class="card-footer-row">
            <span class="ann-author">{{ ann.author }}</span>
            <div class="tags-container">
              <span class="tag" *ngFor="let tag of ann.tags">{{ tag }}</span>
            </div>
            <span class="unread-indicator" *ngIf="!ann.isRead">\u25CF Unread</span>
          </div>
        </div>
      </div>

      <!-- Empty state -->
      <div class="empty-state" *ngIf="!pinnedAnnouncements.length && !regularAnnouncements.length">
        <div class="empty-icon">\u{1F4ED}</div>
        <h3>No announcements yet</h3>
        <p>Check back later for society news and updates.</p>
      </div>
    </div>
  </ng-container>

  <!-- Detail Modal -->
  <div class="modal-overlay" *ngIf="selectedAnnouncement" (click)="closeModal()">
    <div class="modal-card" (click)="$event.stopPropagation()">
      <div class="modal-header">
        <div class="modal-title-group">
          <span class="modal-type-icon">{{ priorityIcon(selectedAnnouncement.priority) }}</span>
          <h2>{{ selectedAnnouncement.title }}</h2>
        </div>
        <button class="modal-close-btn" (click)="closeModal()">\u2715</button>
      </div>
      <div class="modal-meta">
        <div class="priority-badge" [ngClass]="selectedAnnouncement.priority">{{ selectedAnnouncement.priority | titlecase }}</div>
        <span>{{ selectedAnnouncement.date | date:'MMM d, y' }}</span>
        <span>By {{ selectedAnnouncement.author }}</span>
      </div>
      <div class="modal-body">
        <p>{{ selectedAnnouncement.full_content }}</p>
      </div>
      <div class="modal-footer">
        <div class="tags-container">
          <span class="tag" *ngFor="let tag of selectedAnnouncement.tags">{{ tag }}</span>
        </div>
        <button class="btn-secondary" (click)="closeModal()">Close</button>
      </div>
    </div>
  </div>
</div>`, styles: ['/* src/app/pages/announcement/announcement.component.scss */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.dashboard-container {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (min-width: 1600px) {\n  .dashboard-container {\n    padding: 32px 48px;\n  }\n}\n@media (max-width: 1024px) {\n  .dashboard-container {\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 768px) {\n  .dashboard-container {\n    padding: 16px;\n  }\n}\n.announcements-header {\n  margin-bottom: 28px;\n}\n.announcements-header .header-left {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.announcements-header .header-left .header-icon {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 28px;\n  box-shadow: var(--shadow-sm);\n}\n.announcements-header .header-left .header-text .header-title {\n  font-size: 24px;\n  font-weight: 800;\n  margin: 0 0 2px;\n  color: var(--text-dark);\n}\n.announcements-header .header-left .header-text .header-subtitle {\n  font-size: 13px;\n  color: var(--text-medium);\n  margin: 0;\n}\n.stats-chips {\n  display: flex;\n  gap: 12px;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n}\n.stats-chips .stat-chip {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  padding: 6px 16px;\n  border-radius: 30px;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-medium);\n  transition: var(--t);\n  cursor: pointer;\n}\n.stats-chips .stat-chip:hover {\n  border-color: var(--accent);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-sm);\n}\n.stats-chips .stat-chip.active {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.stats-chips .stat-chip .chip-dot {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n}\n.stats-chips .stat-chip .chip-dot.green {\n  background: var(--success);\n}\n.stats-chips .stat-chip .chip-dot.amber {\n  background: var(--warning);\n}\n.stats-chips .stat-chip .chip-dot.blue {\n  background: var(--info);\n}\n.stats-chips .stat-chip .chip-dot.gray {\n  background: var(--text-muted);\n}\n.search-actions-row {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n  margin-bottom: 16px;\n  flex-wrap: wrap;\n}\n@media (max-width: 768px) {\n  .search-actions-row {\n    flex-direction: column;\n    align-items: stretch;\n  }\n}\n.ann-search-box {\n  flex: 1;\n  position: relative;\n  min-width: 200px;\n}\n.ann-search-box i {\n  position: absolute;\n  left: 12px;\n  top: 50%;\n  transform: translateY(-50%);\n  color: var(--text-muted);\n  font-size: 14px;\n  pointer-events: none;\n}\n.ann-search-box input {\n  width: 100%;\n  padding: 9px 38px 9px 36px;\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  background: var(--card);\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n  outline: none;\n  transition: var(--t);\n  box-sizing: border-box;\n}\n.ann-search-box input:focus {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.ann-search-box input::placeholder {\n  color: var(--text-muted);\n  font-weight: 400;\n}\n.ann-search-box .clear-search {\n  position: absolute;\n  right: 10px;\n  top: 50%;\n  transform: translateY(-50%);\n  background: none;\n  border: none;\n  color: var(--text-muted);\n  cursor: pointer;\n  padding: 2px;\n  font-size: 16px;\n  display: flex;\n  align-items: center;\n}\n.ann-search-box .clear-search:hover {\n  color: var(--danger);\n}\n.btn-mark-all {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 9px 18px;\n  background: var(--accent-light);\n  border: 1px solid rgba(46, 125, 107, 0.25);\n  color: var(--primary);\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n  white-space: nowrap;\n}\n.btn-mark-all:hover:not(:disabled) {\n  background: var(--accent);\n  color: white;\n  border-color: var(--accent);\n  transform: translateY(-1px);\n}\n.btn-mark-all:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.btn-mark-all .unread-chip {\n  background: var(--primary);\n  color: white;\n  border-radius: 20px;\n  padding: 1px 7px;\n  font-size: 11px;\n  font-weight: 800;\n}\n.filter-tabs {\n  display: flex;\n  gap: 2px;\n  border-bottom: 2px solid var(--border);\n  margin-bottom: 24px;\n  overflow-x: auto;\n}\n.filter-tabs .tab-btn {\n  padding: 10px 22px;\n  background: none;\n  border: none;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--text-medium);\n  cursor: pointer;\n  border-bottom: 2px solid transparent;\n  margin-bottom: -2px;\n  white-space: nowrap;\n  transition: var(--t);\n  border-radius: 8px 8px 0 0;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.filter-tabs .tab-btn:hover {\n  color: var(--primary);\n  background: var(--accent-light);\n}\n.filter-tabs .tab-btn.active {\n  color: var(--primary);\n  border-bottom-color: var(--primary);\n  font-weight: 800;\n}\n.filter-tabs .tab-btn .tab-badge {\n  background: var(--accent-light);\n  color: var(--accent);\n  border-radius: 30px;\n  padding: 2px 8px;\n  font-size: 11px;\n  font-weight: 700;\n}\n.section-label {\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--text-medium);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  margin: 20px 0 12px;\n  padding-left: 4px;\n}\n.announcements-list {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.announcement-card {\n  display: flex;\n  gap: 20px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 20px 24px;\n  cursor: pointer;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.announcement-card:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.announcement-card:active {\n  transform: translateY(0);\n}\n.announcement-card.pinned {\n  border-left: 4px solid var(--warning);\n}\n.announcement-card.unread {\n  background: var(--accent-light);\n  border-left: 4px solid var(--primary);\n}\n.announcement-card .card-priority-area {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  min-width: 70px;\n}\n.announcement-card .card-priority-area .type-icon {\n  font-size: 32px;\n}\n.announcement-card .card-content {\n  flex: 1;\n}\n.announcement-card .card-content .card-header-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: baseline;\n  gap: 16px;\n  margin-bottom: 8px;\n  flex-wrap: wrap;\n}\n.announcement-card .card-content .card-header-row .ann-title {\n  font-size: 16px;\n  font-weight: 800;\n  margin: 0;\n  color: var(--text-dark);\n}\n.announcement-card .card-content .card-header-row .meta-group {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  white-space: nowrap;\n}\n.announcement-card .card-content .card-header-row .meta-group .ann-date {\n  font-size: 12px;\n  color: var(--text-medium);\n}\n.announcement-card .card-content .card-header-row .meta-group .pin-indicator {\n  font-size: 12px;\n  color: var(--warning);\n}\n.announcement-card .card-content .ann-preview {\n  font-size: 13px;\n  color: var(--text-medium);\n  line-height: 1.5;\n  margin: 0 0 14px;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.announcement-card .card-content .card-footer-row {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  flex-wrap: wrap;\n}\n.announcement-card .card-content .card-footer-row .ann-author {\n  font-size: 12px;\n  color: var(--text-medium);\n  font-weight: 600;\n}\n.announcement-card .card-content .card-footer-row .tags-container {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.announcement-card .card-content .card-footer-row .unread-indicator {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--primary);\n  margin-left: auto;\n  animation: subtlePulse 1.8s infinite;\n}\n.priority-badge {\n  font-size: 10px;\n  font-weight: 800;\n  padding: 4px 10px;\n  border-radius: 30px;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n  background: var(--bg);\n}\n.priority-badge.urgent {\n  background: #FEF2F2;\n  color: var(--danger);\n  border: 1px solid rgba(220, 38, 38, 0.2);\n}\n.priority-badge.high {\n  background: #FFFBEB;\n  color: #B45309;\n  border: 1px solid rgba(217, 119, 6, 0.2);\n}\n.priority-badge.normal {\n  background: #DCFCE7;\n  color: var(--success);\n  border: 1px solid rgba(22, 163, 74, 0.2);\n}\n.priority-badge.info {\n  background: #EFF6FF;\n  color: var(--info);\n  border: 1px solid rgba(14, 165, 233, 0.2);\n}\n.tag {\n  background: var(--accent-light);\n  color: var(--accent);\n  border-radius: 6px;\n  padding: 3px 10px;\n  font-size: 11px;\n  font-weight: 700;\n}\n.btn-primary,\n.btn-secondary {\n  padding: 8px 20px;\n  border-radius: 10px;\n  font-weight: 700;\n  font-size: 13px;\n  cursor: pointer;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  box-shadow: var(--shadow-sm);\n}\n.btn-primary:active,\n.btn-secondary:active {\n  transform: scale(0.97);\n}\n.btn-primary:hover,\n.btn-secondary:hover {\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.btn-primary {\n  background: var(--primary);\n  color: white;\n  border: none;\n}\n.btn-primary:hover {\n  background: var(--primary-hover);\n}\n.btn-secondary {\n  background: white;\n  border: 1px solid var(--border);\n  color: var(--text-dark);\n}\n.btn-secondary:hover {\n  background: var(--bg);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.modal-overlay {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.65);\n  backdrop-filter: blur(4px);\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 20px;\n  animation: fadeIn 200ms ease;\n}\n.modal-card {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  max-width: 640px;\n  width: 100%;\n  max-height: 85vh;\n  overflow-y: auto;\n  box-shadow: var(--shadow-lg);\n  animation: slideUp 250ms cubic-bezier(0.2, 0.9, 0.4, 1.1);\n}\n.modal-card .modal-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  padding: 20px 24px;\n  border-bottom: 1px solid var(--border);\n  background:\n    linear-gradient(\n      90deg,\n      var(--bg) 0%,\n      var(--card) 100%);\n}\n.modal-card .modal-header .modal-title-group {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n}\n.modal-card .modal-header .modal-title-group .modal-type-icon {\n  font-size: 28px;\n}\n.modal-card .modal-header .modal-title-group h2 {\n  font-size: 20px;\n  font-weight: 800;\n  margin: 0;\n  color: var(--text-dark);\n}\n.modal-card .modal-header .modal-close-btn {\n  background: none;\n  border: none;\n  font-size: 20px;\n  cursor: pointer;\n  color: var(--text-medium);\n  transition: var(--t);\n  width: 32px;\n  height: 32px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 40px;\n}\n.modal-card .modal-header .modal-close-btn:hover {\n  background: var(--bg);\n  color: var(--text-dark);\n  transform: rotate(90deg);\n}\n.modal-card .modal-meta {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  flex-wrap: wrap;\n  padding: 16px 24px;\n  font-size: 13px;\n  color: var(--text-medium);\n  border-bottom: 1px solid var(--border);\n}\n.modal-card .modal-body {\n  padding: 24px;\n}\n.modal-card .modal-body p {\n  font-size: 15px;\n  line-height: 1.6;\n  color: var(--text-dark);\n}\n.modal-card .modal-footer {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 16px;\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n}\n.empty-state {\n  text-align: center;\n  padding: 64px 24px;\n  background: var(--card);\n  border-radius: var(--r-lg);\n  border: 1px solid var(--border);\n  box-shadow: var(--shadow-sm);\n}\n.empty-state .empty-icon {\n  font-size: 56px;\n  margin-bottom: 20px;\n  opacity: 0.6;\n}\n.empty-state h3 {\n  font-size: 18px;\n  font-weight: 700;\n  margin: 0 0 8px;\n  color: var(--text-dark);\n}\n.empty-state p {\n  font-size: 14px;\n  color: var(--text-medium);\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes subtlePulse {\n  0% {\n    opacity: 0.6;\n    text-shadow: 0 0 0 rgba(20, 54, 45, 0);\n  }\n  50% {\n    opacity: 1;\n    text-shadow: 0 0 2px rgba(20, 54, 45, 0.2);\n  }\n  100% {\n    opacity: 0.6;\n    text-shadow: 0 0 0 rgba(20, 54, 45, 0);\n  }\n}\n@media (max-width: 768px) {\n  .announcement-card {\n    flex-direction: column;\n    padding: 16px;\n  }\n  .announcement-card .card-priority-area {\n    flex-direction: row;\n    justify-content: space-between;\n    align-items: center;\n  }\n  .filter-tabs {\n    overflow-x: auto;\n    white-space: nowrap;\n    flex-wrap: nowrap;\n  }\n  .stats-chips {\n    gap: 8px;\n  }\n  .stats-chips .stat-chip {\n    padding: 4px 12px;\n  }\n}\n/*# sourceMappingURL=announcement.component.css.map */\n'] }]
  }], () => [{ type: AnnouncementService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AnnouncementsComponent, { className: "AnnouncementsComponent", filePath: "app/pages/announcement/announcement.component.ts", lineNumber: 17 });
})();
export {
  AnnouncementsComponent
};
//# sourceMappingURL=chunk-2BFCAAAY.js.map
