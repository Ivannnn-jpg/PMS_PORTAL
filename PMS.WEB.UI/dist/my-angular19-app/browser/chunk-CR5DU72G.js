import {
  ReputationService
} from "./chunk-HIPKFQP7.js";
import {
  RouterModule
} from "./chunk-P42OOR57.js";
import "./chunk-ISJUEPJY.js";
import "./chunk-OZNHZY64.js";
import {
  CommonModule,
  Component,
  DatePipe,
  NgForOf,
  NgIf,
  SlicePipe,
  catchError,
  forkJoin,
  of,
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
  ɵɵpipeBind2,
  ɵɵpipeBind3,
  ɵɵproperty,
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
  ɵɵtextInterpolate2
} from "./chunk-NHDL425O.js";
import "./chunk-YP43Q66R.js";

// src/app/pages/reputation/reputation.component.ts
function ReputationComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275element(1, "div", 8);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Loading your reputation\u2026");
    \u0275\u0275elementEnd()();
  }
}
function ReputationComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "p");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.error || "Reputation data unavailable. Make sure the database migration has been run.");
  }
}
function ReputationComponent_ng_container_3_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Rank #", ctx_r0.reputation.summary.rank_position, " ");
  }
}
function ReputationComponent_ng_container_3_div_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ctx_r0.nextTierPoints, " pts to ", ctx_r0.nextTierLabel, " ");
  }
}
function ReputationComponent_ng_container_3_div_52_div_6_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41)(1, "div", 42);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 43);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 44);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const b_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", b_r3.color + "22")("border-color", b_r3.color);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", b_r3.icon, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(b_r3.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(7, 7, b_r3.earned_at, "mediumDate"));
  }
}
function ReputationComponent_ng_container_3_div_52_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39);
    \u0275\u0275template(1, ReputationComponent_ng_container_3_div_52_div_6_div_1_Template, 8, 10, "div", 40);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.reputation.badges);
  }
}
function ReputationComponent_ng_container_3_div_52_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 45);
    \u0275\u0275text(1, "Keep participating to earn your first badge!");
    \u0275\u0275elementEnd();
  }
}
function ReputationComponent_ng_container_3_div_52_div_12_div_1_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const e_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(e_r4.note);
  }
}
function ReputationComponent_ng_container_3_div_52_div_12_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48)(1, "div", 49);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, ReputationComponent_ng_container_3_div_52_div_12_div_1_div_3_Template, 2, 1, "div", 50);
    \u0275\u0275elementStart(4, "div", 51);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 52);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const e_r4 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.actionLabel(e_r4.action));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", e_r4.note);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(6, 4, e_r4.created_at, "mediumDate"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("+", e_r4.points, " pts");
  }
}
function ReputationComponent_ng_container_3_div_52_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46);
    \u0275\u0275template(1, ReputationComponent_ng_container_3_div_52_div_12_div_1_Template, 9, 7, "div", 47);
    \u0275\u0275pipe(2, "slice");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", \u0275\u0275pipeBind3(2, 1, ctx_r0.reputation.ledger, 0, 8));
  }
}
function ReputationComponent_ng_container_3_div_52_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 45);
    \u0275\u0275text(1, "No activity yet. Attend an event to get started!");
    \u0275\u0275elementEnd();
  }
}
function ReputationComponent_ng_container_3_div_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "div", 34)(2, "h3", 35);
    \u0275\u0275text(3, "Your Badges ");
    \u0275\u0275elementStart(4, "span", 36);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(6, ReputationComponent_ng_container_3_div_52_div_6_Template, 2, 1, "div", 37)(7, ReputationComponent_ng_container_3_div_52_ng_template_7_Template, 2, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 34)(10, "h3", 35);
    \u0275\u0275text(11, "Recent Activity");
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, ReputationComponent_ng_container_3_div_52_div_12_Template, 3, 5, "div", 38)(13, ReputationComponent_ng_container_3_div_52_ng_template_13_Template, 2, 0, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const noBadges_r5 = \u0275\u0275reference(8);
    const noLedger_r6 = \u0275\u0275reference(14);
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.reputation.badges.length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.reputation.badges.length)("ngIfElse", noBadges_r5);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", ctx_r0.reputation.ledger.length)("ngIfElse", noLedger_r6);
  }
}
function ReputationComponent_ng_container_3_div_53_div_1_div_4_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 60);
    \u0275\u0275text(1, "Earned");
    \u0275\u0275elementEnd();
  }
}
function ReputationComponent_ng_container_3_div_53_div_1_div_4_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 61);
    \u0275\u0275text(1, "Locked");
    \u0275\u0275elementEnd();
  }
}
function ReputationComponent_ng_container_3_div_53_div_1_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 56)(1, "div", 42)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 43);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 57);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, ReputationComponent_ng_container_3_div_53_div_1_div_4_div_8_Template, 2, 0, "div", 58)(9, ReputationComponent_ng_container_3_div_53_div_1_div_4_div_9_Template, 2, 0, "div", 59);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const b_r7 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("earned", ctx_r0.earnedSlugs.has(b_r7.slug))("locked", !ctx_r0.earnedSlugs.has(b_r7.slug));
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", ctx_r0.earnedSlugs.has(b_r7.slug) ? b_r7.color + "22" : "rgba(255,255,255,.04)")("border-color", ctx_r0.earnedSlugs.has(b_r7.slug) ? b_r7.color : "rgba(255,255,255,.1)");
    \u0275\u0275advance();
    \u0275\u0275styleProp("filter", ctx_r0.earnedSlugs.has(b_r7.slug) ? "none" : "grayscale(1) opacity(.35)");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(b_r7.icon);
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r0.earnedSlugs.has(b_r7.slug) ? b_r7.color : "#6b7280");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(b_r7.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(b_r7.description);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.earnedSlugs.has(b_r7.slug));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.earnedSlugs.has(b_r7.slug));
  }
}
function ReputationComponent_ng_container_3_div_53_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34)(1, "h3", 35);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 39);
    \u0275\u0275template(4, ReputationComponent_ng_container_3_div_53_div_1_div_4_Template, 10, 17, "div", 55);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const cat_r8 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.CATEGORY_LABELS[cat_r8]);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r0.badgesByCategory(cat_r8));
  }
}
function ReputationComponent_ng_container_3_div_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33);
    \u0275\u0275template(1, ReputationComponent_ng_container_3_div_53_div_1_Template, 5, 2, "div", 54);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.CATEGORIES);
  }
}
function ReputationComponent_ng_container_3_div_54_div_5_img_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 76);
  }
  if (rf & 2) {
    const m_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", m_r9.avatar_url, \u0275\u0275sanitizeUrl)("alt", m_r9.full_name);
  }
}
function ReputationComponent_ng_container_3_div_54_div_5_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 77);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r9.full_name.charAt(0));
  }
}
function ReputationComponent_ng_container_3_div_54_div_5_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 78);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u{1F525} ", m_r9.event_streak, "");
  }
}
function ReputationComponent_ng_container_3_div_54_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 65)(1, "div", 66);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 67);
    \u0275\u0275template(4, ReputationComponent_ng_container_3_div_54_div_5_img_4_Template, 1, 2, "img", 68)(5, ReputationComponent_ng_container_3_div_54_div_5_div_5_Template, 2, 1, "div", 69);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 70)(7, "div", 71);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 72);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 73)(12, "div", 74);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, ReputationComponent_ng_container_3_div_54_div_5_div_14_Template, 2, 1, "div", 75);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const m_r9 = ctx.$implicit;
    const i_r10 = ctx.index;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("top3", i_r10 < 3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.rankLabel(i_r10));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", m_r9.avatar_url);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !m_r9.avatar_url);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(m_r9.full_name);
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r0.TIER_COLORS[m_r9.tier]);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r9.tier);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", m_r9.total_points, " pts");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", m_r9.event_streak > 0);
  }
}
function ReputationComponent_ng_container_3_div_54_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 45);
    \u0275\u0275text(1, "No ranking data yet.");
    \u0275\u0275elementEnd();
  }
}
function ReputationComponent_ng_container_3_div_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "div", 34)(2, "h3", 35);
    \u0275\u0275text(3, "Top Members");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 62);
    \u0275\u0275template(5, ReputationComponent_ng_container_3_div_54_div_5_Template, 15, 11, "div", 63)(6, ReputationComponent_ng_container_3_div_54_div_6_Template, 2, 0, "div", 64);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngForOf", ctx_r0.leaderboard);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.leaderboard.length);
  }
}
function ReputationComponent_ng_container_3_div_55_div_4_div_1_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const e_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(e_r11.note);
  }
}
function ReputationComponent_ng_container_3_div_55_div_4_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48)(1, "div", 49);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, ReputationComponent_ng_container_3_div_55_div_4_div_1_div_3_Template, 2, 1, "div", 50);
    \u0275\u0275elementStart(4, "div", 51);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 52);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const e_r11 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.actionLabel(e_r11.action));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", e_r11.note);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(6, 4, e_r11.created_at, "medium"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("+", e_r11.points, " pts");
  }
}
function ReputationComponent_ng_container_3_div_55_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 80);
    \u0275\u0275template(1, ReputationComponent_ng_container_3_div_55_div_4_div_1_Template, 9, 7, "div", 47);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.reputation.ledger);
  }
}
function ReputationComponent_ng_container_3_div_55_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 45);
    \u0275\u0275text(1, "No points history yet.");
    \u0275\u0275elementEnd();
  }
}
function ReputationComponent_ng_container_3_div_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "div", 34)(2, "h3", 35);
    \u0275\u0275text(3, "Points History");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, ReputationComponent_ng_container_3_div_55_div_4_Template, 2, 1, "div", 79)(5, ReputationComponent_ng_container_3_div_55_ng_template_5_Template, 2, 0, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const noHistoryMsg_r12 = \u0275\u0275reference(6);
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r0.reputation.ledger.length)("ngIfElse", noHistoryMsg_r12);
  }
}
function ReputationComponent_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 10)(2, "div", 11)(3, "div", 12);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 13)(6, "span", 14);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 15);
    \u0275\u0275text(9, "points");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, ReputationComponent_ng_container_3_div_10_Template, 2, 1, "div", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 17)(12, "div", 18)(13, "div", 19)(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 20);
    \u0275\u0275element(19, "div", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275template(20, ReputationComponent_ng_container_3_div_20_Template, 2, 2, "div", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 23)(22, "div", 24)(23, "span", 25);
    \u0275\u0275text(24, "\u{1F525}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span", 26);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "span", 27);
    \u0275\u0275text(28, "Current streak");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div", 24)(30, "span", 25);
    \u0275\u0275text(31, "\u26A1");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "span", 26);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "span", 27);
    \u0275\u0275text(35, "Best streak");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 24)(37, "span", 25);
    \u0275\u0275text(38, "\u{1F3C5}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "span", 26);
    \u0275\u0275text(40);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "span", 27);
    \u0275\u0275text(42, "Badges earned");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(43, "div", 28)(44, "button", 29);
    \u0275\u0275listener("click", function ReputationComponent_ng_container_3_Template_button_click_44_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.setTab("overview"));
    });
    \u0275\u0275text(45, "Overview");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "button", 29);
    \u0275\u0275listener("click", function ReputationComponent_ng_container_3_Template_button_click_46_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.setTab("badges"));
    });
    \u0275\u0275text(47, "Badges");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "button", 29);
    \u0275\u0275listener("click", function ReputationComponent_ng_container_3_Template_button_click_48_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.setTab("leaderboard"));
    });
    \u0275\u0275text(49, "Leaderboard");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "button", 29);
    \u0275\u0275listener("click", function ReputationComponent_ng_container_3_Template_button_click_50_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.setTab("history"));
    });
    \u0275\u0275text(51, "History");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(52, ReputationComponent_ng_container_3_div_52_Template, 15, 5, "div", 30)(53, ReputationComponent_ng_container_3_div_53_Template, 2, 1, "div", 30)(54, ReputationComponent_ng_container_3_div_54_Template, 7, 2, "div", 30)(55, ReputationComponent_ng_container_3_div_55_Template, 7, 2, "div", 30);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("border-color", ctx_r0.tierColor)("color", ctx_r0.tierColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.reputation.summary.tier, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.reputation.summary.total_points);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r0.reputation.summary.rank_position);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.reputation.summary.tier);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.nextTierLabel);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r0.tierProgress, "%")("background", ctx_r0.tierColor);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.nextTierPoints);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.reputation.summary.event_streak);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r0.reputation.summary.longest_streak);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r0.reputation.badges.length);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("active", ctx_r0.activeTab === "overview");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r0.activeTab === "badges");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r0.activeTab === "leaderboard");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r0.activeTab === "history");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r0.activeTab === "overview");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.activeTab === "badges");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.activeTab === "leaderboard");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.activeTab === "history");
  }
}
var ReputationComponent = class _ReputationComponent {
  reputationSvc;
  activeTab = "overview";
  reputation = null;
  allBadges = [];
  leaderboard = [];
  loading = true;
  error = "";
  ACTION_LABELS = {
    event_attended: "Event Attended",
    cpd_approved: "CPD Approved",
    dues_paid: "Dues Paid",
    mission_joined: "Mission Joined"
  };
  TIER_COLORS = {
    Legend: "#fcd34d",
    Champion: "#60a5fa",
    Achiever: "#6ee7c0",
    Contributor: "#a78bfa",
    Newcomer: "#9ca3af"
  };
  constructor(reputationSvc) {
    this.reputationSvc = reputationSvc;
  }
  ngOnInit() {
    forkJoin({
      my: this.reputationSvc.getMyReputation().pipe(catchError(() => of(null))),
      allBadges: this.reputationSvc.getAllBadges().pipe(catchError(() => of(null))),
      leaderboard: this.reputationSvc.getLeaderboard(20).pipe(catchError(() => of(null)))
    }).subscribe({
      next: ({ my, allBadges, leaderboard }) => {
        if (my)
          this.reputation = my.data;
        if (allBadges)
          this.allBadges = allBadges.data;
        if (leaderboard)
          this.leaderboard = leaderboard.data;
        this.loading = false;
      },
      error: () => {
        this.error = "Failed to load reputation data.";
        this.loading = false;
      }
    });
  }
  setTab(tab) {
    this.activeTab = tab;
  }
  get earnedSlugs() {
    return new Set(this.reputation?.badges.map((b) => b.slug) ?? []);
  }
  get tierColor() {
    return this.TIER_COLORS[this.reputation?.summary.tier ?? ""] ?? "#9ca3af";
  }
  get tierProgress() {
    const pts = this.reputation?.summary.total_points ?? 0;
    const thresholds = [0, 50, 100, 200, 500];
    for (let i = thresholds.length - 1; i >= 0; i--) {
      if (pts >= thresholds[i]) {
        const next = thresholds[i + 1];
        if (!next)
          return 100;
        return Math.round((pts - thresholds[i]) / (next - thresholds[i]) * 100);
      }
    }
    return 0;
  }
  get nextTierLabel() {
    const tier = this.reputation?.summary.tier ?? "Newcomer";
    const map = {
      Newcomer: "Contributor",
      Contributor: "Achiever",
      Achiever: "Champion",
      Champion: "Legend",
      Legend: "Max Tier"
    };
    return map[tier] ?? "Contributor";
  }
  get nextTierPoints() {
    const pts = this.reputation?.summary.total_points ?? 0;
    const thresholds = [50, 100, 200, 500];
    for (const t of thresholds) {
      if (pts < t)
        return t - pts;
    }
    return null;
  }
  badgesByCategory(category) {
    return this.allBadges.filter((b) => b.category === category);
  }
  CATEGORIES = ["general", "events", "streaks", "cpd", "dues", "missions", "ranking"];
  CATEGORY_LABELS = {
    general: "General",
    events: "Events",
    streaks: "Streaks",
    cpd: "CPD",
    dues: "Dues",
    missions: "Missions",
    ranking: "Rankings"
  };
  actionLabel(action) {
    return this.ACTION_LABELS[action] ?? action;
  }
  rankLabel(i) {
    if (i === 0)
      return "\u{1F947}";
    if (i === 1)
      return "\u{1F948}";
    if (i === 2)
      return "\u{1F949}";
    return `#${i + 1}`;
  }
  static \u0275fac = function ReputationComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReputationComponent)(\u0275\u0275directiveInject(ReputationService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ReputationComponent, selectors: [["app-reputation"]], decls: 4, vars: 3, consts: [["noBadges", ""], ["noLedger", ""], ["noHistoryMsg", ""], [1, "rep-page"], ["class", "loading-state", 4, "ngIf"], ["class", "error-state", 4, "ngIf"], [4, "ngIf"], [1, "loading-state"], [1, "spinner"], [1, "error-state"], [1, "hero-strip"], [1, "hero-left"], [1, "tier-badge"], [1, "hero-points"], [1, "pts-number"], [1, "pts-label"], ["class", "rank-chip", 4, "ngIf"], [1, "hero-right"], [1, "tier-progress-wrap"], [1, "tier-progress-labels"], [1, "progress-bar"], [1, "progress-fill"], ["class", "tier-hint", 4, "ngIf"], [1, "streak-row"], [1, "streak-card"], [1, "streak-icon"], [1, "streak-val"], [1, "streak-lbl"], [1, "tabs-row"], [1, "tab-btn", 3, "click"], ["class", "tab-content", 4, "ngIf"], [1, "rank-chip"], [1, "tier-hint"], [1, "tab-content"], [1, "section-card"], [1, "section-title"], [1, "count-chip"], ["class", "badges-grid", 4, "ngIf", "ngIfElse"], ["class", "ledger-list", 4, "ngIf", "ngIfElse"], [1, "badges-grid"], ["class", "badge-item earned", 4, "ngFor", "ngForOf"], [1, "badge-item", "earned"], [1, "badge-icon"], [1, "badge-label"], [1, "badge-date"], [1, "empty-msg"], [1, "ledger-list"], ["class", "ledger-row", 4, "ngFor", "ngForOf"], [1, "ledger-row"], [1, "ledger-action"], ["class", "ledger-note", 4, "ngIf"], [1, "ledger-meta"], [1, "ledger-pts"], [1, "ledger-note"], ["class", "section-card", 4, "ngFor", "ngForOf"], ["class", "badge-item", 3, "earned", "locked", 4, "ngFor", "ngForOf"], [1, "badge-item"], [1, "badge-desc"], ["class", "badge-date earned-tag", 4, "ngIf"], ["class", "badge-date locked-tag", 4, "ngIf"], [1, "badge-date", "earned-tag"], [1, "badge-date", "locked-tag"], [1, "leaderboard-list"], ["class", "lb-row", 3, "top3", 4, "ngFor", "ngForOf"], ["class", "empty-msg", 4, "ngIf"], [1, "lb-row"], [1, "lb-rank"], [1, "lb-avatar"], [3, "src", "alt", 4, "ngIf"], ["class", "avatar-init", 4, "ngIf"], [1, "lb-info"], [1, "lb-name"], [1, "lb-tier"], [1, "lb-right"], [1, "lb-pts"], ["class", "lb-streak", 4, "ngIf"], [3, "src", "alt"], [1, "avatar-init"], [1, "lb-streak"], ["class", "ledger-list full", 4, "ngIf", "ngIfElse"], [1, "ledger-list", "full"]], template: function ReputationComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 3);
      \u0275\u0275template(1, ReputationComponent_div_1_Template, 4, 0, "div", 4)(2, ReputationComponent_div_2_Template, 3, 1, "div", 5)(3, ReputationComponent_ng_container_3_Template, 56, 29, "ng-container", 6);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.loading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.loading && (ctx.error || !ctx.reputation));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.loading && !ctx.error && ctx.reputation);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, SlicePipe, DatePipe, RouterModule], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --gold: #D97706;\n  --gold-bg: #FFFBEB;\n  --gold-border: #FDE68A;\n  --shadow-sm: 0 2px 6px rgba(0,0,0,0.04);\n  --shadow-md: 0 8px 20px rgba(0,0,0,0.08);\n  --shadow-lg: 0 16px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 16px;\n  --r-xl: 24px;\n  --t: 280ms cubic-bezier(0.2, 0.9, 0.4, 1.1);\n}\n.rep-page[_ngcontent-%COMP%] {\n  padding: 28px 32px;\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n}\n@media (max-width: 768px) {\n  .rep-page[_ngcontent-%COMP%] {\n    padding: 20px;\n    gap: 20px;\n  }\n}\n@media (max-width: 480px) {\n  .rep-page[_ngcontent-%COMP%] {\n    padding: 16px;\n    gap: 16px;\n  }\n}\n.loading-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 16px;\n  padding: 80px 24px;\n  color: var(--text-muted);\n}\n.loading-state[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border: 3px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n.loading-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  margin: 0;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.error-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 60px 24px;\n  background: var(--card);\n  border-radius: var(--r-lg);\n  border: 1px solid var(--border);\n  color: var(--danger);\n  font-size: 14px;\n  font-weight: 500;\n}\n.hero-strip[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  gap: 32px;\n  background:\n    linear-gradient(\n      135deg,\n      #0A1C16 0%,\n      #14362D 40%,\n      #1E4A3A 100%);\n  border-radius: var(--r-xl);\n  padding: 32px 36px;\n  flex-wrap: wrap;\n  overflow: hidden;\n  box-shadow: var(--shadow-lg);\n}\n.hero-strip[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  top: -80px;\n  left: -60px;\n  width: 380px;\n  height: 380px;\n  background:\n    radial-gradient(\n      circle,\n      rgba(46, 125, 107, 0.4) 0%,\n      transparent 70%);\n  pointer-events: none;\n  animation: _ngcontent-%COMP%_glowPulse 4s ease-in-out infinite;\n}\n.hero-strip[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  inset: 0;\n  background-image: radial-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px);\n  background-size: 28px 28px;\n  pointer-events: none;\n}\n@media (max-width: 768px) {\n  .hero-strip[_ngcontent-%COMP%] {\n    flex-direction: column;\n    gap: 20px;\n    padding: 24px;\n  }\n}\n@keyframes _ngcontent-%COMP%_glowPulse {\n  0%, 100% {\n    opacity: 0.6;\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(1.05);\n  }\n}\n.hero-left[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 12px;\n  min-width: 140px;\n}\n@media (max-width: 768px) {\n  .hero-left[_ngcontent-%COMP%] {\n    flex-direction: row;\n    flex-wrap: wrap;\n    justify-content: center;\n  }\n}\n.tier-badge[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 2px;\n  padding: 6px 16px;\n  border: 2px solid currentColor;\n  border-radius: 100px;\n  backdrop-filter: blur(4px);\n  background: rgba(0, 0, 0, 0.2);\n}\n.hero-points[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n}\n.pts-number[_ngcontent-%COMP%] {\n  font-size: 56px;\n  font-weight: 900;\n  color: white;\n  line-height: 1;\n  letter-spacing: -2px;\n  text-shadow: 0 0 40px rgba(94, 232, 184, 0.5);\n}\n.pts-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  color: rgba(255, 255, 255, 0.55);\n  text-transform: uppercase;\n  letter-spacing: 1.5px;\n}\n.rank-chip[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.12);\n  color: rgba(255, 255, 255, 0.85);\n  font-size: 12px;\n  font-weight: 800;\n  padding: 6px 14px;\n  border-radius: 100px;\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  backdrop-filter: blur(4px);\n}\n.hero-right[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  justify-content: center;\n  min-width: 240px;\n}\n.tier-progress-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.tier-progress-labels[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  font-size: 12px;\n  font-weight: 600;\n  color: rgba(255, 255, 255, 0.6);\n}\n.progress-bar[_ngcontent-%COMP%] {\n  height: 10px;\n  background: rgba(255, 255, 255, 0.12);\n  border-radius: 99px;\n  overflow: hidden;\n  border: 1px solid rgba(255, 255, 255, 0.08);\n}\n.progress-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  border-radius: 99px;\n  transition: width 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);\n  box-shadow: 0 0 16px currentColor;\n}\n.tier-hint[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 500;\n  color: rgba(255, 255, 255, 0.4);\n}\n.streak-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.streak-card[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 90px;\n  background: rgba(255, 255, 255, 0.08);\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  border-radius: var(--r);\n  padding: 12px 10px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  transition: all var(--t);\n}\n.streak-card[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.15);\n  transform: translateY(-2px);\n}\n.streak-card[_ngcontent-%COMP%]   .streak-icon[_ngcontent-%COMP%] {\n  font-size: 22px;\n  line-height: 1;\n}\n.streak-card[_ngcontent-%COMP%]   .streak-val[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 800;\n  color: white;\n  letter-spacing: -0.5px;\n  line-height: 1;\n}\n.streak-card[_ngcontent-%COMP%]   .streak-lbl[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  color: rgba(255, 255, 255, 0.5);\n  text-align: center;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.tabs-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 60px;\n  padding: 6px;\n  box-shadow: var(--shadow-sm);\n  flex-wrap: wrap;\n}\n@media (max-width: 600px) {\n  .tabs-row[_ngcontent-%COMP%] {\n    border-radius: var(--r-lg);\n    gap: 4px;\n  }\n}\n.tab-btn[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: fit-content;\n  background: transparent;\n  border: none;\n  color: var(--text-medium);\n  font-size: 14px;\n  font-weight: 700;\n  padding: 10px 20px;\n  cursor: pointer;\n  border-radius: 60px;\n  transition: all var(--t);\n  white-space: nowrap;\n}\n.tab-btn[_ngcontent-%COMP%]:hover:not(.active) {\n  color: var(--primary);\n  background: var(--accent-light);\n}\n.tab-btn.active[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  box-shadow: var(--shadow-sm);\n}\n@media (max-width: 600px) {\n  .tab-btn[_ngcontent-%COMP%] {\n    padding: 8px 14px;\n    font-size: 13px;\n    border-radius: 40px;\n  }\n}\n.tab-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.section-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 24px;\n  box-shadow: var(--shadow-sm);\n  transition: all var(--t);\n}\n.section-card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n  transform: translateY(-2px);\n}\n@media (max-width: 600px) {\n  .section-card[_ngcontent-%COMP%] {\n    padding: 18px;\n  }\n}\n.section-title[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 20px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  letter-spacing: -0.3px;\n}\n.section-title[_ngcontent-%COMP%]::before {\n  content: "";\n  display: inline-block;\n  width: 4px;\n  height: 20px;\n  background: var(--accent);\n  border-radius: 99px;\n  flex-shrink: 0;\n}\n.count-chip[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  color: var(--accent);\n  font-size: 11px;\n  font-weight: 800;\n  padding: 4px 10px;\n  border-radius: 100px;\n  border: 1px solid rgba(46, 125, 107, 0.2);\n}\n.empty-msg[_ngcontent-%COMP%] {\n  color: var(--text-muted);\n  font-size: 14px;\n  font-weight: 500;\n  text-align: center;\n  padding: 48px 24px;\n  background: var(--bg);\n  border-radius: var(--r);\n  border: 1px dashed var(--border);\n  margin: 0;\n}\n.badges-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));\n  gap: 16px;\n}\n@media (max-width: 600px) {\n  .badges-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));\n    gap: 12px;\n  }\n}\n.badge-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  text-align: center;\n  padding: 16px 10px 14px;\n  border-radius: var(--r);\n  border: 1px solid var(--border);\n  background: var(--card);\n  transition: all var(--t);\n}\n.badge-item.earned[_ngcontent-%COMP%] {\n  cursor: default;\n}\n.badge-item.earned[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.badge-item.locked[_ngcontent-%COMP%] {\n  background: var(--bg);\n  opacity: 0.7;\n}\n.badge-item.locked[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-sm);\n}\n.badge-icon[_ngcontent-%COMP%] {\n  width: 64px;\n  height: 64px;\n  border-radius: 50%;\n  border: 2px solid transparent;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 28px;\n  transition: all var(--t);\n}\n.badge-item.earned[_ngcontent-%COMP%]:hover   .badge-icon[_ngcontent-%COMP%] {\n  transform: scale(1.08);\n}\n.badge-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 800;\n  line-height: 1.3;\n  color: var(--text-dark);\n}\n.badge-desc[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 500;\n  color: var(--text-muted);\n  line-height: 1.4;\n}\n.badge-date[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 800;\n  letter-spacing: 0.3px;\n  text-transform: uppercase;\n  padding: 4px 10px;\n  border-radius: 100px;\n  margin-top: 4px;\n}\n.earned-tag[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  color: var(--accent);\n  border: 1px solid rgba(46, 125, 107, 0.2);\n}\n.locked-tag[_ngcontent-%COMP%] {\n  background: var(--bg);\n  color: var(--text-muted);\n  border: 1px solid var(--border);\n}\n.ledger-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0;\n}\n.ledger-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr auto auto;\n  grid-template-rows: auto auto;\n  align-items: center;\n  gap: 4px 16px;\n  padding: 16px 0;\n  border-bottom: 1px solid var(--border);\n}\n.ledger-row[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n@media (max-width: 600px) {\n  .ledger-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr auto;\n    gap: 8px;\n  }\n}\n.ledger-action[_ngcontent-%COMP%] {\n  grid-column: 1;\n  grid-row: 1;\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.ledger-action[_ngcontent-%COMP%]::before {\n  content: "";\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: var(--accent);\n  flex-shrink: 0;\n}\n.ledger-note[_ngcontent-%COMP%] {\n  grid-column: 1;\n  grid-row: 2;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-muted);\n  padding-left: 18px;\n}\n.ledger-meta[_ngcontent-%COMP%] {\n  grid-column: 2;\n  grid-row: 1/3;\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--text-muted);\n  white-space: nowrap;\n}\n@media (max-width: 600px) {\n  .ledger-meta[_ngcontent-%COMP%] {\n    grid-column: 2;\n    grid-row: 1;\n    white-space: normal;\n    text-align: right;\n  }\n}\n.ledger-pts[_ngcontent-%COMP%] {\n  grid-column: 3;\n  grid-row: 1/3;\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--accent);\n  white-space: nowrap;\n  background: var(--accent-light);\n  padding: 4px 12px;\n  border-radius: 100px;\n  border: 1px solid rgba(46, 125, 107, 0.2);\n  text-align: center;\n}\n@media (max-width: 600px) {\n  .ledger-pts[_ngcontent-%COMP%] {\n    grid-column: 2;\n    grid-row: 2;\n    justify-self: end;\n  }\n}\n.leaderboard-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.lb-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  padding: 12px 16px;\n  border-radius: var(--r);\n  background: var(--bg);\n  border: 1px solid var(--border);\n  transition: all var(--t);\n}\n.lb-row[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  transform: translateX(4px);\n}\n.lb-row.top3[_ngcontent-%COMP%] {\n  background: var(--gold-bg);\n  border-color: var(--gold-border);\n  position: relative;\n  overflow: hidden;\n}\n.lb-row.top3[_ngcontent-%COMP%]::before {\n  content: "\\1f3c6";\n  position: absolute;\n  right: -20px;\n  top: -20px;\n  font-size: 60px;\n  opacity: 0.1;\n  pointer-events: none;\n}\n.lb-row.top3[_ngcontent-%COMP%]:hover {\n  background: #FEF9C3;\n  border-color: #FCD34D;\n}\n.lb-rank[_ngcontent-%COMP%] {\n  font-size: 18px;\n  min-width: 44px;\n  text-align: center;\n  font-weight: 800;\n  color: var(--text-muted);\n}\n.top3[_ngcontent-%COMP%]   .lb-rank[_ngcontent-%COMP%] {\n  color: var(--gold);\n  font-size: 22px;\n}\n.lb-avatar[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border-radius: 50%;\n  overflow: hidden;\n  flex-shrink: 0;\n  border: 2px solid var(--border);\n}\n.top3[_ngcontent-%COMP%]   .lb-avatar[_ngcontent-%COMP%] {\n  border-color: var(--gold-border);\n}\n.lb-avatar[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.avatar-init[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  background: var(--accent-light);\n  color: var(--accent);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 800;\n  font-size: 16px;\n}\n.top3[_ngcontent-%COMP%]   .avatar-init[_ngcontent-%COMP%] {\n  background: var(--gold-bg);\n  color: var(--gold);\n}\n.lb-info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.lb-name[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.lb-tier[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  margin-top: 2px;\n}\n.lb-right[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 4px;\n}\n.lb-pts[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--accent);\n  background: var(--accent-light);\n  padding: 4px 12px;\n  border-radius: 100px;\n  border: 1px solid rgba(46, 125, 107, 0.2);\n}\n.lb-streak[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  color: #EA580C;\n}\n@media (max-width: 700px) {\n  .hero-strip[_ngcontent-%COMP%] {\n    gap: 20px;\n    padding: 24px;\n  }\n  .hero-left[_ngcontent-%COMP%] {\n    flex-direction: row;\n    flex-wrap: wrap;\n    justify-content: center;\n  }\n  .pts-number[_ngcontent-%COMP%] {\n    font-size: 40px;\n  }\n  .badges-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(auto-fill, minmax(95px, 1fr));\n    gap: 12px;\n  }\n  .badge-icon[_ngcontent-%COMP%] {\n    width: 52px;\n    height: 52px;\n    font-size: 24px;\n  }\n}\n@media (max-width: 480px) {\n  .streak-row[_ngcontent-%COMP%] {\n    gap: 8px;\n  }\n  .streak-card[_ngcontent-%COMP%] {\n    min-width: 75px;\n    padding: 10px 6px;\n  }\n  .streak-card[_ngcontent-%COMP%]   .streak-val[_ngcontent-%COMP%] {\n    font-size: 20px;\n  }\n  .streak-card[_ngcontent-%COMP%]   .streak-icon[_ngcontent-%COMP%] {\n    font-size: 18px;\n  }\n  .lb-row[_ngcontent-%COMP%] {\n    gap: 10px;\n    padding: 10px 12px;\n  }\n  .lb-rank[_ngcontent-%COMP%] {\n    min-width: 32px;\n    font-size: 14px;\n  }\n  .lb-avatar[_ngcontent-%COMP%] {\n    width: 36px;\n    height: 36px;\n  }\n  .lb-pts[_ngcontent-%COMP%] {\n    font-size: 12px;\n    padding: 3px 8px;\n  }\n}\n/*# sourceMappingURL=reputation.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReputationComponent, [{
    type: Component,
    args: [{ selector: "app-reputation", standalone: true, imports: [CommonModule, RouterModule], template: `<div class="rep-page">

  <!-- Loading -->
  <div *ngIf="loading" class="loading-state">
    <div class="spinner"></div>
    <p>Loading your reputation\u2026</p>
  </div>

  <!-- Error / no data -->
  <div *ngIf="!loading && (error || !reputation)" class="error-state">
    <p>{{ error || 'Reputation data unavailable. Make sure the database migration has been run.' }}</p>
  </div>

  <!-- Content -->
  <ng-container *ngIf="!loading && !error && reputation">

    <!-- Hero strip -->
    <div class="hero-strip">
      <div class="hero-left">
        <div class="tier-badge" [style.border-color]="tierColor" [style.color]="tierColor">
          {{ reputation.summary.tier }}
        </div>
        <div class="hero-points">
          <span class="pts-number">{{ reputation.summary.total_points }}</span>
          <span class="pts-label">points</span>
        </div>
        <div class="rank-chip" *ngIf="reputation.summary.rank_position">
          Rank #{{ reputation.summary.rank_position }}
        </div>
      </div>

      <div class="hero-right">
        <!-- Progress to next tier -->
        <div class="tier-progress-wrap">
          <div class="tier-progress-labels">
            <span>{{ reputation.summary.tier }}</span>
            <span>{{ nextTierLabel }}</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" [style.width.%]="tierProgress" [style.background]="tierColor"></div>
          </div>
          <div class="tier-hint" *ngIf="nextTierPoints">
            {{ nextTierPoints }} pts to {{ nextTierLabel }}
          </div>
        </div>

        <!-- Streak -->
        <div class="streak-row">
          <div class="streak-card">
            <span class="streak-icon">\u{1F525}</span>
            <span class="streak-val">{{ reputation.summary.event_streak }}</span>
            <span class="streak-lbl">Current streak</span>
          </div>
          <div class="streak-card">
            <span class="streak-icon">\u26A1</span>
            <span class="streak-val">{{ reputation.summary.longest_streak }}</span>
            <span class="streak-lbl">Best streak</span>
          </div>
          <div class="streak-card">
            <span class="streak-icon">\u{1F3C5}</span>
            <span class="streak-val">{{ reputation.badges.length }}</span>
            <span class="streak-lbl">Badges earned</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Tabs -->
    <div class="tabs-row">
      <button class="tab-btn" [class.active]="activeTab==='overview'"    (click)="setTab('overview')">Overview</button>
      <button class="tab-btn" [class.active]="activeTab==='badges'"      (click)="setTab('badges')">Badges</button>
      <button class="tab-btn" [class.active]="activeTab==='leaderboard'" (click)="setTab('leaderboard')">Leaderboard</button>
      <button class="tab-btn" [class.active]="activeTab==='history'"     (click)="setTab('history')">History</button>
    </div>

    <!-- \u2500\u2500 OVERVIEW \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->
    <div *ngIf="activeTab==='overview'" class="tab-content">

      <!-- Earned badges preview -->
      <div class="section-card">
        <h3 class="section-title">Your Badges <span class="count-chip">{{ reputation.badges.length }}</span></h3>
        <div class="badges-grid" *ngIf="reputation.badges.length; else noBadges">
          <div class="badge-item earned" *ngFor="let b of reputation.badges">
            <div class="badge-icon" [style.background]="b.color + '22'" [style.border-color]="b.color">
              {{ b.icon }}
            </div>
            <div class="badge-label">{{ b.label }}</div>
            <div class="badge-date">{{ b.earned_at | date:'mediumDate' }}</div>
          </div>
        </div>
        <ng-template #noBadges>
          <p class="empty-msg">Keep participating to earn your first badge!</p>
        </ng-template>
      </div>

      <!-- Recent activity -->
      <div class="section-card">
        <h3 class="section-title">Recent Activity</h3>
        <div class="ledger-list" *ngIf="reputation.ledger.length; else noLedger">
          <div class="ledger-row" *ngFor="let e of reputation.ledger | slice:0:8">
            <div class="ledger-action">{{ actionLabel(e.action) }}</div>
            <div class="ledger-note" *ngIf="e.note">{{ e.note }}</div>
            <div class="ledger-meta">{{ e.created_at | date:'mediumDate' }}</div>
            <div class="ledger-pts">+{{ e.points }} pts</div>
          </div>
        </div>
        <ng-template #noLedger>
          <p class="empty-msg">No activity yet. Attend an event to get started!</p>
        </ng-template>
      </div>

    </div>

    <!-- \u2500\u2500 BADGES \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->
    <div *ngIf="activeTab==='badges'" class="tab-content">
      <div *ngFor="let cat of CATEGORIES" class="section-card">
        <h3 class="section-title">{{ CATEGORY_LABELS[cat] }}</h3>
        <div class="badges-grid">
          <div
            class="badge-item"
            *ngFor="let b of badgesByCategory(cat)"
            [class.earned]="earnedSlugs.has(b.slug)"
            [class.locked]="!earnedSlugs.has(b.slug)"
          >
            <div
              class="badge-icon"
              [style.background]="earnedSlugs.has(b.slug) ? b.color + '22' : 'rgba(255,255,255,.04)'"
              [style.border-color]="earnedSlugs.has(b.slug) ? b.color : 'rgba(255,255,255,.1)'"
            >
              <span [style.filter]="earnedSlugs.has(b.slug) ? 'none' : 'grayscale(1) opacity(.35)'">{{ b.icon }}</span>
            </div>
            <div class="badge-label" [style.color]="earnedSlugs.has(b.slug) ? b.color : '#6b7280'">{{ b.label }}</div>
            <div class="badge-desc">{{ b.description }}</div>
            <div class="badge-date earned-tag" *ngIf="earnedSlugs.has(b.slug)">Earned</div>
            <div class="badge-date locked-tag" *ngIf="!earnedSlugs.has(b.slug)">Locked</div>
          </div>
        </div>
      </div>
    </div>

    <!-- \u2500\u2500 LEADERBOARD \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->
    <div *ngIf="activeTab==='leaderboard'" class="tab-content">
      <div class="section-card">
        <h3 class="section-title">Top Members</h3>
        <div class="leaderboard-list">
          <div class="lb-row" *ngFor="let m of leaderboard; let i = index" [class.top3]="i < 3">
            <div class="lb-rank">{{ rankLabel(i) }}</div>
            <div class="lb-avatar">
              <img *ngIf="m.avatar_url" [src]="m.avatar_url" [alt]="m.full_name">
              <div *ngIf="!m.avatar_url" class="avatar-init">{{ m.full_name.charAt(0) }}</div>
            </div>
            <div class="lb-info">
              <div class="lb-name">{{ m.full_name }}</div>
              <div class="lb-tier" [style.color]="TIER_COLORS[m.tier]">{{ m.tier }}</div>
            </div>
            <div class="lb-right">
              <div class="lb-pts">{{ m.total_points }} pts</div>
              <div class="lb-streak" *ngIf="m.event_streak > 0">\u{1F525} {{ m.event_streak }}</div>
            </div>
          </div>
          <div *ngIf="!leaderboard.length" class="empty-msg">No ranking data yet.</div>
        </div>
      </div>
    </div>

    <!-- \u2500\u2500 HISTORY \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->
    <div *ngIf="activeTab==='history'" class="tab-content">
      <div class="section-card">
        <h3 class="section-title">Points History</h3>
        <div class="ledger-list full" *ngIf="reputation.ledger.length; else noHistoryMsg">
          <div class="ledger-row" *ngFor="let e of reputation.ledger">
            <div class="ledger-action">{{ actionLabel(e.action) }}</div>
            <div class="ledger-note" *ngIf="e.note">{{ e.note }}</div>
            <div class="ledger-meta">{{ e.created_at | date:'medium' }}</div>
            <div class="ledger-pts">+{{ e.points }} pts</div>
          </div>
        </div>
        <ng-template #noHistoryMsg>
          <p class="empty-msg">No points history yet.</p>
        </ng-template>
      </div>
    </div>

  </ng-container>
</div>
`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/reputation/reputation.component.scss */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --gold: #D97706;\n  --gold-bg: #FFFBEB;\n  --gold-border: #FDE68A;\n  --shadow-sm: 0 2px 6px rgba(0,0,0,0.04);\n  --shadow-md: 0 8px 20px rgba(0,0,0,0.08);\n  --shadow-lg: 0 16px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 16px;\n  --r-xl: 24px;\n  --t: 280ms cubic-bezier(0.2, 0.9, 0.4, 1.1);\n}\n.rep-page {\n  padding: 28px 32px;\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n}\n@media (max-width: 768px) {\n  .rep-page {\n    padding: 20px;\n    gap: 20px;\n  }\n}\n@media (max-width: 480px) {\n  .rep-page {\n    padding: 16px;\n    gap: 16px;\n  }\n}\n.loading-state {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 16px;\n  padding: 80px 24px;\n  color: var(--text-muted);\n}\n.loading-state .spinner {\n  width: 44px;\n  height: 44px;\n  border: 3px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n}\n.loading-state p {\n  font-size: 14px;\n  font-weight: 500;\n  margin: 0;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.error-state {\n  text-align: center;\n  padding: 60px 24px;\n  background: var(--card);\n  border-radius: var(--r-lg);\n  border: 1px solid var(--border);\n  color: var(--danger);\n  font-size: 14px;\n  font-weight: 500;\n}\n.hero-strip {\n  position: relative;\n  display: flex;\n  gap: 32px;\n  background:\n    linear-gradient(\n      135deg,\n      #0A1C16 0%,\n      #14362D 40%,\n      #1E4A3A 100%);\n  border-radius: var(--r-xl);\n  padding: 32px 36px;\n  flex-wrap: wrap;\n  overflow: hidden;\n  box-shadow: var(--shadow-lg);\n}\n.hero-strip::before {\n  content: "";\n  position: absolute;\n  top: -80px;\n  left: -60px;\n  width: 380px;\n  height: 380px;\n  background:\n    radial-gradient(\n      circle,\n      rgba(46, 125, 107, 0.4) 0%,\n      transparent 70%);\n  pointer-events: none;\n  animation: glowPulse 4s ease-in-out infinite;\n}\n.hero-strip::after {\n  content: "";\n  position: absolute;\n  inset: 0;\n  background-image: radial-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px);\n  background-size: 28px 28px;\n  pointer-events: none;\n}\n@media (max-width: 768px) {\n  .hero-strip {\n    flex-direction: column;\n    gap: 20px;\n    padding: 24px;\n  }\n}\n@keyframes glowPulse {\n  0%, 100% {\n    opacity: 0.6;\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(1.05);\n  }\n}\n.hero-left {\n  position: relative;\n  z-index: 1;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 12px;\n  min-width: 140px;\n}\n@media (max-width: 768px) {\n  .hero-left {\n    flex-direction: row;\n    flex-wrap: wrap;\n    justify-content: center;\n  }\n}\n.tier-badge {\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 2px;\n  padding: 6px 16px;\n  border: 2px solid currentColor;\n  border-radius: 100px;\n  backdrop-filter: blur(4px);\n  background: rgba(0, 0, 0, 0.2);\n}\n.hero-points {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n}\n.pts-number {\n  font-size: 56px;\n  font-weight: 900;\n  color: white;\n  line-height: 1;\n  letter-spacing: -2px;\n  text-shadow: 0 0 40px rgba(94, 232, 184, 0.5);\n}\n.pts-label {\n  font-size: 11px;\n  font-weight: 700;\n  color: rgba(255, 255, 255, 0.55);\n  text-transform: uppercase;\n  letter-spacing: 1.5px;\n}\n.rank-chip {\n  background: rgba(255, 255, 255, 0.12);\n  color: rgba(255, 255, 255, 0.85);\n  font-size: 12px;\n  font-weight: 800;\n  padding: 6px 14px;\n  border-radius: 100px;\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  backdrop-filter: blur(4px);\n}\n.hero-right {\n  position: relative;\n  z-index: 1;\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  justify-content: center;\n  min-width: 240px;\n}\n.tier-progress-wrap {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.tier-progress-labels {\n  display: flex;\n  justify-content: space-between;\n  font-size: 12px;\n  font-weight: 600;\n  color: rgba(255, 255, 255, 0.6);\n}\n.progress-bar {\n  height: 10px;\n  background: rgba(255, 255, 255, 0.12);\n  border-radius: 99px;\n  overflow: hidden;\n  border: 1px solid rgba(255, 255, 255, 0.08);\n}\n.progress-fill {\n  height: 100%;\n  border-radius: 99px;\n  transition: width 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);\n  box-shadow: 0 0 16px currentColor;\n}\n.tier-hint {\n  font-size: 11px;\n  font-weight: 500;\n  color: rgba(255, 255, 255, 0.4);\n}\n.streak-row {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.streak-card {\n  flex: 1;\n  min-width: 90px;\n  background: rgba(255, 255, 255, 0.08);\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  border-radius: var(--r);\n  padding: 12px 10px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  transition: all var(--t);\n}\n.streak-card:hover {\n  background: rgba(255, 255, 255, 0.15);\n  transform: translateY(-2px);\n}\n.streak-card .streak-icon {\n  font-size: 22px;\n  line-height: 1;\n}\n.streak-card .streak-val {\n  font-size: 24px;\n  font-weight: 800;\n  color: white;\n  letter-spacing: -0.5px;\n  line-height: 1;\n}\n.streak-card .streak-lbl {\n  font-size: 10px;\n  font-weight: 700;\n  color: rgba(255, 255, 255, 0.5);\n  text-align: center;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.tabs-row {\n  display: flex;\n  gap: 4px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 60px;\n  padding: 6px;\n  box-shadow: var(--shadow-sm);\n  flex-wrap: wrap;\n}\n@media (max-width: 600px) {\n  .tabs-row {\n    border-radius: var(--r-lg);\n    gap: 4px;\n  }\n}\n.tab-btn {\n  flex: 1;\n  min-width: fit-content;\n  background: transparent;\n  border: none;\n  color: var(--text-medium);\n  font-size: 14px;\n  font-weight: 700;\n  padding: 10px 20px;\n  cursor: pointer;\n  border-radius: 60px;\n  transition: all var(--t);\n  white-space: nowrap;\n}\n.tab-btn:hover:not(.active) {\n  color: var(--primary);\n  background: var(--accent-light);\n}\n.tab-btn.active {\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  box-shadow: var(--shadow-sm);\n}\n@media (max-width: 600px) {\n  .tab-btn {\n    padding: 8px 14px;\n    font-size: 13px;\n    border-radius: 40px;\n  }\n}\n.tab-content {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.section-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 24px;\n  box-shadow: var(--shadow-sm);\n  transition: all var(--t);\n}\n.section-card:hover {\n  box-shadow: var(--shadow-md);\n  transform: translateY(-2px);\n}\n@media (max-width: 600px) {\n  .section-card {\n    padding: 18px;\n  }\n}\n.section-title {\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 20px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  letter-spacing: -0.3px;\n}\n.section-title::before {\n  content: "";\n  display: inline-block;\n  width: 4px;\n  height: 20px;\n  background: var(--accent);\n  border-radius: 99px;\n  flex-shrink: 0;\n}\n.count-chip {\n  background: var(--accent-light);\n  color: var(--accent);\n  font-size: 11px;\n  font-weight: 800;\n  padding: 4px 10px;\n  border-radius: 100px;\n  border: 1px solid rgba(46, 125, 107, 0.2);\n}\n.empty-msg {\n  color: var(--text-muted);\n  font-size: 14px;\n  font-weight: 500;\n  text-align: center;\n  padding: 48px 24px;\n  background: var(--bg);\n  border-radius: var(--r);\n  border: 1px dashed var(--border);\n  margin: 0;\n}\n.badges-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));\n  gap: 16px;\n}\n@media (max-width: 600px) {\n  .badges-grid {\n    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));\n    gap: 12px;\n  }\n}\n.badge-item {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  text-align: center;\n  padding: 16px 10px 14px;\n  border-radius: var(--r);\n  border: 1px solid var(--border);\n  background: var(--card);\n  transition: all var(--t);\n}\n.badge-item.earned {\n  cursor: default;\n}\n.badge-item.earned:hover {\n  transform: translateY(-4px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.badge-item.locked {\n  background: var(--bg);\n  opacity: 0.7;\n}\n.badge-item.locked:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-sm);\n}\n.badge-icon {\n  width: 64px;\n  height: 64px;\n  border-radius: 50%;\n  border: 2px solid transparent;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 28px;\n  transition: all var(--t);\n}\n.badge-item.earned:hover .badge-icon {\n  transform: scale(1.08);\n}\n.badge-label {\n  font-size: 12px;\n  font-weight: 800;\n  line-height: 1.3;\n  color: var(--text-dark);\n}\n.badge-desc {\n  font-size: 10px;\n  font-weight: 500;\n  color: var(--text-muted);\n  line-height: 1.4;\n}\n.badge-date {\n  font-size: 10px;\n  font-weight: 800;\n  letter-spacing: 0.3px;\n  text-transform: uppercase;\n  padding: 4px 10px;\n  border-radius: 100px;\n  margin-top: 4px;\n}\n.earned-tag {\n  background: var(--accent-light);\n  color: var(--accent);\n  border: 1px solid rgba(46, 125, 107, 0.2);\n}\n.locked-tag {\n  background: var(--bg);\n  color: var(--text-muted);\n  border: 1px solid var(--border);\n}\n.ledger-list {\n  display: flex;\n  flex-direction: column;\n  gap: 0;\n}\n.ledger-row {\n  display: grid;\n  grid-template-columns: 1fr auto auto;\n  grid-template-rows: auto auto;\n  align-items: center;\n  gap: 4px 16px;\n  padding: 16px 0;\n  border-bottom: 1px solid var(--border);\n}\n.ledger-row:last-child {\n  border-bottom: none;\n}\n@media (max-width: 600px) {\n  .ledger-row {\n    grid-template-columns: 1fr auto;\n    gap: 8px;\n  }\n}\n.ledger-action {\n  grid-column: 1;\n  grid-row: 1;\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.ledger-action::before {\n  content: "";\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: var(--accent);\n  flex-shrink: 0;\n}\n.ledger-note {\n  grid-column: 1;\n  grid-row: 2;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-muted);\n  padding-left: 18px;\n}\n.ledger-meta {\n  grid-column: 2;\n  grid-row: 1/3;\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--text-muted);\n  white-space: nowrap;\n}\n@media (max-width: 600px) {\n  .ledger-meta {\n    grid-column: 2;\n    grid-row: 1;\n    white-space: normal;\n    text-align: right;\n  }\n}\n.ledger-pts {\n  grid-column: 3;\n  grid-row: 1/3;\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--accent);\n  white-space: nowrap;\n  background: var(--accent-light);\n  padding: 4px 12px;\n  border-radius: 100px;\n  border: 1px solid rgba(46, 125, 107, 0.2);\n  text-align: center;\n}\n@media (max-width: 600px) {\n  .ledger-pts {\n    grid-column: 2;\n    grid-row: 2;\n    justify-self: end;\n  }\n}\n.leaderboard-list {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.lb-row {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  padding: 12px 16px;\n  border-radius: var(--r);\n  background: var(--bg);\n  border: 1px solid var(--border);\n  transition: all var(--t);\n}\n.lb-row:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  transform: translateX(4px);\n}\n.lb-row.top3 {\n  background: var(--gold-bg);\n  border-color: var(--gold-border);\n  position: relative;\n  overflow: hidden;\n}\n.lb-row.top3::before {\n  content: "\\1f3c6";\n  position: absolute;\n  right: -20px;\n  top: -20px;\n  font-size: 60px;\n  opacity: 0.1;\n  pointer-events: none;\n}\n.lb-row.top3:hover {\n  background: #FEF9C3;\n  border-color: #FCD34D;\n}\n.lb-rank {\n  font-size: 18px;\n  min-width: 44px;\n  text-align: center;\n  font-weight: 800;\n  color: var(--text-muted);\n}\n.top3 .lb-rank {\n  color: var(--gold);\n  font-size: 22px;\n}\n.lb-avatar {\n  width: 44px;\n  height: 44px;\n  border-radius: 50%;\n  overflow: hidden;\n  flex-shrink: 0;\n  border: 2px solid var(--border);\n}\n.top3 .lb-avatar {\n  border-color: var(--gold-border);\n}\n.lb-avatar img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.avatar-init {\n  width: 100%;\n  height: 100%;\n  background: var(--accent-light);\n  color: var(--accent);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 800;\n  font-size: 16px;\n}\n.top3 .avatar-init {\n  background: var(--gold-bg);\n  color: var(--gold);\n}\n.lb-info {\n  flex: 1;\n  min-width: 0;\n}\n.lb-name {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.lb-tier {\n  font-size: 11px;\n  font-weight: 700;\n  margin-top: 2px;\n}\n.lb-right {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 4px;\n}\n.lb-pts {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--accent);\n  background: var(--accent-light);\n  padding: 4px 12px;\n  border-radius: 100px;\n  border: 1px solid rgba(46, 125, 107, 0.2);\n}\n.lb-streak {\n  font-size: 11px;\n  font-weight: 800;\n  color: #EA580C;\n}\n@media (max-width: 700px) {\n  .hero-strip {\n    gap: 20px;\n    padding: 24px;\n  }\n  .hero-left {\n    flex-direction: row;\n    flex-wrap: wrap;\n    justify-content: center;\n  }\n  .pts-number {\n    font-size: 40px;\n  }\n  .badges-grid {\n    grid-template-columns: repeat(auto-fill, minmax(95px, 1fr));\n    gap: 12px;\n  }\n  .badge-icon {\n    width: 52px;\n    height: 52px;\n    font-size: 24px;\n  }\n}\n@media (max-width: 480px) {\n  .streak-row {\n    gap: 8px;\n  }\n  .streak-card {\n    min-width: 75px;\n    padding: 10px 6px;\n  }\n  .streak-card .streak-val {\n    font-size: 20px;\n  }\n  .streak-card .streak-icon {\n    font-size: 18px;\n  }\n  .lb-row {\n    gap: 10px;\n    padding: 10px 12px;\n  }\n  .lb-rank {\n    min-width: 32px;\n    font-size: 14px;\n  }\n  .lb-avatar {\n    width: 36px;\n    height: 36px;\n  }\n  .lb-pts {\n    font-size: 12px;\n    padding: 3px 8px;\n  }\n}\n/*# sourceMappingURL=reputation.component.css.map */\n'] }]
  }], () => [{ type: ReputationService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ReputationComponent, { className: "ReputationComponent", filePath: "app/pages/reputation/reputation.component.ts", lineNumber: 21 });
})();
export {
  ReputationComponent
};
//# sourceMappingURL=chunk-CR5DU72G.js.map
