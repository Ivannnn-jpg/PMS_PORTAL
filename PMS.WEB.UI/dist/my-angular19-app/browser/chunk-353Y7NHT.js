import {
  ReputationService
} from "./chunk-HIPKFQP7.js";
import {
  getAvatarByUserId,
  resolvePhotoUrl
} from "./chunk-5EU7PDWZ.js";
import {
  MEDICAL_SPECIALTIES,
  MembersService
} from "./chunk-QDLNBDC6.js";
import "./chunk-RE6FPQOA.js";
import "./chunk-RLOKVC3F.js";
import {
  ConfirmDialogComponent
} from "./chunk-ZJSOGP6C.js";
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
import "./chunk-YP43Q66R.js";

// src/app/pages/admin/members/members.ts
function MembersComponent_option_101_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 53);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const spec_r1 = ctx.$implicit;
    \u0275\u0275property("value", spec_r1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(spec_r1);
  }
}
function MembersComponent_div_112_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 54)(1, "div", 55);
    \u0275\u0275element(2, "i", 56);
    \u0275\u0275elementStart(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " member(s) selected ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 57)(7, "button", 58);
    \u0275\u0275listener("click", function MembersComponent_div_112_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.exportCsv("selected"));
    });
    \u0275\u0275element(8, "i", 46);
    \u0275\u0275text(9, " Export Selected CSV ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 59);
    \u0275\u0275listener("click", function MembersComponent_div_112_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.clearSelection());
    });
    \u0275\u0275element(11, "i", 60);
    \u0275\u0275text(12, " Clear ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.selectedIds.size);
  }
}
function MembersComponent_div_129_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 61)(1, "label", 62)(2, "input", 63);
    \u0275\u0275listener("change", function MembersComponent_div_129_Template_input_change_2_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.toggleSelectAll());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Select all on this page");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "span", 64);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", ctx_r2.allPageSelected);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", ctx_r2.filteredMembers.length, " total results");
  }
}
function MembersComponent_div_130_div_1_img_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 95);
  }
  if (rf & 2) {
    const member_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx_r2.getMemberAvatar(member_r6), \u0275\u0275sanitizeUrl)("alt", ctx_r2.getFullName(member_r6) || "Avatar");
  }
}
function MembersComponent_div_130_div_1_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 96);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const member_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.getInitials(member_r6), " ");
  }
}
function MembersComponent_div_130_div_1_ng_container_16_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 103);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const rep_r7 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u{1F525} ", rep_r7.event_streak, " ");
  }
}
function MembersComponent_div_130_div_1_ng_container_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 97)(2, "span", 98);
    \u0275\u0275element(3, "i", 99);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 100);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 101);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, MembersComponent_div_130_div_1_ng_container_16_span_9_Template, 2, 1, "span", 102);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const rep_r7 = ctx.ngIf;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" #", rep_r7.rank_position, " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r2.getTierColor(rep_r7.tier))("border-color", ctx_r2.getTierColor(rep_r7.tier))("background", ctx_r2.getTierColor(rep_r7.tier) + "18");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", rep_r7.tier, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", rep_r7.total_points, " pts");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", rep_r7.event_streak > 0);
  }
}
function MembersComponent_div_130_div_1_div_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 104)(1, "span", 105);
    \u0275\u0275text(2, "No ranking data");
    \u0275\u0275elementEnd()();
  }
}
function MembersComponent_div_130_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 68)(1, "div", 69)(2, "input", 63);
    \u0275\u0275listener("change", function MembersComponent_div_130_div_1_Template_input_change_2_listener() {
      const member_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggleSelect(member_r6.user_id));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "div", 70)(4, "div", 71)(5, "div", 72);
    \u0275\u0275template(6, MembersComponent_div_130_div_1_img_6_Template, 1, 2, "img", 73)(7, MembersComponent_div_130_div_1_span_7_Template, 2, 1, "span", 74);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "strong");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 75)(11, "span", 76);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 77);
    \u0275\u0275element(14, "i", 78);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(16, MembersComponent_div_130_div_1_ng_container_16_Template, 10, 10, "ng-container", 79)(17, MembersComponent_div_130_div_1_div_17_Template, 3, 0, "div", 80);
    \u0275\u0275elementStart(18, "div", 81);
    \u0275\u0275element(19, "i", 82);
    \u0275\u0275elementStart(20, "span");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 81);
    \u0275\u0275element(23, "i", 83);
    \u0275\u0275elementStart(24, "span");
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 84)(27, "div", 85)(28, "span");
    \u0275\u0275text(29, "CPD Progress");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "span");
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 86);
    \u0275\u0275element(33, "div", 87);
    \u0275\u0275elementStart(34, "span");
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(36, "div", 88)(37, "button", 89);
    \u0275\u0275listener("click", function MembersComponent_div_130_div_1_Template_button_click_37_listener() {
      const member_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.viewMember(member_r6));
    });
    \u0275\u0275element(38, "i", 90);
    \u0275\u0275text(39, " Profile ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "button", 91);
    \u0275\u0275listener("click", function MembersComponent_div_130_div_1_Template_button_click_40_listener() {
      const member_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openAnalytics(member_r6));
    });
    \u0275\u0275element(41, "i", 92);
    \u0275\u0275text(42, " Analytics ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "button", 93);
    \u0275\u0275listener("click", function MembersComponent_div_130_div_1_Template_button_click_43_listener() {
      const member_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.deleteMember(member_r6.user_id));
    });
    \u0275\u0275element(44, "i", 94);
    \u0275\u0275text(45, " Deactivate ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const member_r6 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("selected", ctx_r2.selectedIds.has(member_r6.user_id))("health-on-track", ctx_r2.getCpdHealthLabel(member_r6) === "on-track")("health-caution", ctx_r2.getCpdHealthLabel(member_r6) === "caution")("health-at-risk", ctx_r2.getCpdHealthLabel(member_r6) === "at-risk")("card-qualified", ctx_r2.isQualified(member_r6));
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", ctx_r2.selectedIds.has(member_r6.user_id));
    \u0275\u0275advance(3);
    \u0275\u0275classProp("avatar-qualified", ctx_r2.isQualified(member_r6));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.getMemberAvatar(member_r6));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.getMemberAvatar(member_r6));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.getFullName(member_r6));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", member_r6.status === "active")("inactive", member_r6.status !== "active");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", member_r6.status === "active" ? "Active" : "Inactive", " ");
    \u0275\u0275advance();
    \u0275\u0275classProp("qb-yes", ctx_r2.isQualified(member_r6))("qb-no", !ctx_r2.isQualified(member_r6));
    \u0275\u0275advance();
    \u0275\u0275classProp("bi-patch-check-fill", ctx_r2.isQualified(member_r6))("bi-patch-exclamation-fill", !ctx_r2.isQualified(member_r6));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.isQualified(member_r6) ? "Qualified" : "Not Qualified", " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.getMemberRep(member_r6));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.getMemberRep(member_r6));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("License: ", member_r6.license_number || "\u2014", "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(member_r6.specialty || "General Practice");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2("", member_r6.cpd_points_earned || 0, " / ", member_r6.cpd_required || 0, " units");
    \u0275\u0275advance();
    \u0275\u0275classProp("bar-on-track", ctx_r2.getCpdHealthLabel(member_r6) === "on-track")("bar-caution", ctx_r2.getCpdHealthLabel(member_r6) === "caution")("bar-at-risk", ctx_r2.getCpdHealthLabel(member_r6) === "at-risk");
    \u0275\u0275advance();
    \u0275\u0275styleProp("width", ctx_r2.getCpdPercentage(member_r6), "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r2.getCpdPercentage(member_r6), "%");
  }
}
function MembersComponent_div_130_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 106);
    \u0275\u0275element(1, "i", 107);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "No members found matching your filters.");
    \u0275\u0275elementEnd()();
  }
}
function MembersComponent_div_130_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 65);
    \u0275\u0275template(1, MembersComponent_div_130_div_1_Template, 46, 45, "div", 66)(2, MembersComponent_div_130_div_2_Template, 4, 0, "div", 67);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.paginatedMembers);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.filteredMembers.length === 0);
  }
}
function MembersComponent_div_131_tr_23_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "span", 137);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const rep_r11 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275classProp("rank-gold", rep_r11.rank_position === 1)("rank-silver", rep_r11.rank_position === 2)("rank-bronze", rep_r11.rank_position === 3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", rep_r11.rank_position <= 3 ? rep_r11.rank_position === 1 ? "\u{1F947}" : rep_r11.rank_position === 2 ? "\u{1F948}" : "\u{1F949}" : "#" + rep_r11.rank_position, " ");
  }
}
function MembersComponent_div_131_tr_23_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 138);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function MembersComponent_div_131_tr_23_img_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 139);
  }
  if (rf & 2) {
    const member_r10 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx_r2.getMemberAvatar(member_r10), \u0275\u0275sanitizeUrl);
  }
}
function MembersComponent_div_131_tr_23_span_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 96);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const member_r10 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.getInitials(member_r10));
  }
}
function MembersComponent_div_131_tr_23_ng_container_21_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 144);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const rep_r12 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u{1F525} ", rep_r12.event_streak, "");
  }
}
function MembersComponent_div_131_tr_23_ng_container_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 140)(2, "span", 141);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 142);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, MembersComponent_div_131_tr_23_ng_container_21_span_6_Template, 2, 1, "span", 143);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const rep_r12 = ctx.ngIf;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ctx_r2.getTierColor(rep_r12.tier))("border-color", ctx_r2.getTierColor(rep_r12.tier))("background", ctx_r2.getTierColor(rep_r12.tier) + "18");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", rep_r12.tier, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", rep_r12.total_points, " pts");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", rep_r12.event_streak > 0);
  }
}
function MembersComponent_div_131_tr_23_span_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 138);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function MembersComponent_div_131_tr_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 120)(1, "td", 110)(2, "input", 63);
    \u0275\u0275listener("change", function MembersComponent_div_131_tr_23_Template_input_change_2_listener() {
      const member_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggleSelect(member_r10.user_id));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "td", 111);
    \u0275\u0275template(4, MembersComponent_div_131_tr_23_ng_container_4_Template, 3, 7, "ng-container", 121)(5, MembersComponent_div_131_tr_23_ng_template_5_Template, 2, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 112)(8, "div", 122)(9, "div", 123);
    \u0275\u0275template(10, MembersComponent_div_131_tr_23_img_10_Template, 1, 1, "img", 124)(11, MembersComponent_div_131_tr_23_span_11_Template, 2, 1, "span", 74);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div")(13, "div", 125);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 126);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(17, "td", 113)(18, "span", 127);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "td", 114);
    \u0275\u0275template(21, MembersComponent_div_131_tr_23_ng_container_21_Template, 7, 9, "ng-container", 79)(22, MembersComponent_div_131_tr_23_span_22_Template, 2, 0, "span", 128);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "td", 115)(24, "div", 129)(25, "div", 130);
    \u0275\u0275element(26, "div", 131);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "span", 132);
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(29, "td", 116)(30, "span", 76);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "td", 117)(33, "span", 77);
    \u0275\u0275element(34, "i", 78);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "td", 118)(37, "div", 133)(38, "button", 134);
    \u0275\u0275listener("click", function MembersComponent_div_131_tr_23_Template_button_click_38_listener() {
      const member_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.viewMember(member_r10));
    });
    \u0275\u0275element(39, "i", 90);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "button", 135);
    \u0275\u0275listener("click", function MembersComponent_div_131_tr_23_Template_button_click_40_listener() {
      const member_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openAnalytics(member_r10));
    });
    \u0275\u0275element(41, "i", 92);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "button", 136);
    \u0275\u0275listener("click", function MembersComponent_div_131_tr_23_Template_button_click_42_listener() {
      const member_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.deleteMember(member_r10.user_id));
    });
    \u0275\u0275element(43, "i", 94);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const member_r10 = ctx.$implicit;
    const noRank_r13 = \u0275\u0275reference(6);
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("rt-selected", ctx_r2.selectedIds.has(member_r10.user_id))("rt-qualified", ctx_r2.isQualified(member_r10))("rt-top3", ctx_r2.getMemberRep(member_r10) && ctx_r2.getMemberRep(member_r10).rank_position <= 3);
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", ctx_r2.selectedIds.has(member_r10.user_id));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.getMemberRep(member_r10))("ngIfElse", noRank_r13);
    \u0275\u0275advance(5);
    \u0275\u0275classProp("avatar-qualified", ctx_r2.isQualified(member_r10));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.getMemberAvatar(member_r10));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.getMemberAvatar(member_r10));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.getFullName(member_r10));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(member_r10.email);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(member_r10.specialty || "General Practice");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.getMemberRep(member_r10));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.getMemberRep(member_r10));
    \u0275\u0275advance(4);
    \u0275\u0275styleProp("width", ctx_r2.getCpdPercentage(member_r10), "%");
    \u0275\u0275classProp("fill-on-track", ctx_r2.getCpdHealthLabel(member_r10) === "on-track")("fill-caution", ctx_r2.getCpdHealthLabel(member_r10) === "caution")("fill-at-risk", ctx_r2.getCpdHealthLabel(member_r10) === "at-risk");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r2.getCpdPercentage(member_r10), "%");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", member_r10.status === "active")("inactive", member_r10.status !== "active");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", member_r10.status === "active" ? "Active" : "Inactive", " ");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("qb-yes", ctx_r2.isQualified(member_r10))("qb-no", !ctx_r2.isQualified(member_r10));
    \u0275\u0275advance();
    \u0275\u0275classProp("bi-patch-check-fill", ctx_r2.isQualified(member_r10))("bi-patch-exclamation-fill", !ctx_r2.isQualified(member_r10));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.isQualified(member_r10) ? "Qualified" : "Not Yet", " ");
  }
}
function MembersComponent_div_131_div_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 106);
    \u0275\u0275element(1, "i", 107);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "No members found matching your filters.");
    \u0275\u0275elementEnd()();
  }
}
function MembersComponent_div_131_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 108)(1, "table", 109)(2, "thead")(3, "tr")(4, "th", 110)(5, "input", 63);
    \u0275\u0275listener("change", function MembersComponent_div_131_Template_input_change_5_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.toggleSelectAll());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "th", 111);
    \u0275\u0275text(7, "Rank");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 112);
    \u0275\u0275text(9, "Member");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 113);
    \u0275\u0275text(11, "Specialty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 114);
    \u0275\u0275text(13, "Tier / Points");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 115);
    \u0275\u0275text(15, "CPD Progress");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th", 116);
    \u0275\u0275text(17, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "th", 117);
    \u0275\u0275text(19, "Qualified");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "th", 118);
    \u0275\u0275text(21, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(22, "tbody");
    \u0275\u0275template(23, MembersComponent_div_131_tr_23_Template, 44, 41, "tr", 119);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(24, MembersComponent_div_131_div_24_Template, 4, 0, "div", 67);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("checked", ctx_r2.allPageSelected);
    \u0275\u0275advance(18);
    \u0275\u0275property("ngForOf", ctx_r2.paginatedMembers);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.filteredMembers.length === 0);
  }
}
function MembersComponent_div_132_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 145)(1, "button", 146);
    \u0275\u0275listener("click", function MembersComponent_div_132_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.changePage(ctx_r2.currentPage - 1));
    });
    \u0275\u0275text(2, " \u2190 Previous ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 146);
    \u0275\u0275listener("click", function MembersComponent_div_132_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.changePage(ctx_r2.currentPage + 1));
    });
    \u0275\u0275text(6, " Next \u2192 ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage === 1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("Page ", ctx_r2.currentPage, " of ", ctx_r2.totalPages, "");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage === ctx_r2.totalPages);
  }
}
function MembersComponent_div_134_img_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 139);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx_r2.getMemberAvatar(ctx_r2.analyticsTarget), \u0275\u0275sanitizeUrl);
  }
}
function MembersComponent_div_134_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 96);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.getInitials(ctx_r2.analyticsTarget));
  }
}
function MembersComponent_div_134_div_72_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 177)(1, "div", 178);
    \u0275\u0275element(2, "i", 99);
    \u0275\u0275text(3, " Reputation & Ranking ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 179)(5, "div", 180)(6, "div", 181);
    \u0275\u0275text(7, "\u{1F3C6}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 182);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 183);
    \u0275\u0275text(11, "Overall Rank");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 184)(13, "div", 181);
    \u0275\u0275text(14, "\u25C8");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 182);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 183);
    \u0275\u0275text(18, "Tier");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 185)(20, "div", 181);
    \u0275\u0275text(21, "\u2B50");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 182);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 183);
    \u0275\u0275text(25, "Total Points");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 186)(27, "div", 181);
    \u0275\u0275text(28, "\u{1F525}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "div", 182);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "div", 183);
    \u0275\u0275text(32, "Current Streak");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(33, "div", 187);
    \u0275\u0275element(34, "i", 78);
    \u0275\u0275elementStart(35, "div")(36, "strong");
    \u0275\u0275text(37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "span");
    \u0275\u0275text(39);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const rep_r16 = ctx.ngIf;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", rep_r16.rank_position === 1 ? "\u{1F947}" : rep_r16.rank_position === 2 ? "\u{1F948}" : rep_r16.rank_position === 3 ? "\u{1F949}" : "#" + rep_r16.rank_position, " ");
    \u0275\u0275advance(4);
    \u0275\u0275styleProp("font-size", "1.1rem")("color", ctx_r2.getTierColor(rep_r16.tier));
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ctx_r2.getTierColor(rep_r16.tier));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(rep_r16.tier);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(rep_r16.total_points);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(rep_r16.event_streak);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("qual-yes", ctx_r2.isQualified(ctx_r2.analyticsTarget))("qual-no", !ctx_r2.isQualified(ctx_r2.analyticsTarget));
    \u0275\u0275advance();
    \u0275\u0275classProp("bi-patch-check-fill", ctx_r2.isQualified(ctx_r2.analyticsTarget))("bi-patch-exclamation-fill", !ctx_r2.isQualified(ctx_r2.analyticsTarget));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.isQualified(ctx_r2.analyticsTarget) ? "Member is Qualified" : "Member is Not Yet Qualified");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.isQualified(ctx_r2.analyticsTarget) ? "Active status + CPD requirement met (100%)" : "Requires active status and full CPD completion (100%)");
  }
}
function MembersComponent_div_134_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 147)(1, "div", 148)(2, "div", 149)(3, "div", 150)(4, "div", 151);
    \u0275\u0275template(5, MembersComponent_div_134_img_5_Template, 1, 1, "img", 124)(6, MembersComponent_div_134_span_6_Template, 2, 1, "span", 74);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div")(8, "h3");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "small", 152);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "button", 153);
    \u0275\u0275listener("click", function MembersComponent_div_134_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeAnalytics());
    });
    \u0275\u0275text(13, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 154)(15, "div", 155)(16, "div", 156)(17, "span", 157);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span", 158);
    \u0275\u0275text(20, "CPD");
    \u0275\u0275element(21, "br");
    \u0275\u0275text(22, "Health");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 159)(24, "div", 160);
    \u0275\u0275element(25, "i", 161);
    \u0275\u0275elementStart(26, "div")(27, "strong");
    \u0275\u0275text(28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "span");
    \u0275\u0275text(30, "Units Earned");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(31, "div", 160);
    \u0275\u0275element(32, "i", 162);
    \u0275\u0275elementStart(33, "div")(34, "strong");
    \u0275\u0275text(35);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "span");
    \u0275\u0275text(37, "Units Required");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(38, "div", 160);
    \u0275\u0275element(39, "i", 163);
    \u0275\u0275elementStart(40, "div")(41, "strong");
    \u0275\u0275text(42);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "span");
    \u0275\u0275text(44, "Days Until Deadline");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(45, "div", 160);
    \u0275\u0275element(46, "i", 164);
    \u0275\u0275elementStart(47, "div")(48, "strong");
    \u0275\u0275text(49);
    \u0275\u0275pipe(50, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "span");
    \u0275\u0275text(52, "Units Remaining");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(53, "div", 165)(54, "div", 166)(55, "span");
    \u0275\u0275text(56, "PRC Cycle Progress (2024 \u2013 2026)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "span", 167);
    \u0275\u0275text(58);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(59, "div", 168);
    \u0275\u0275element(60, "div", 169);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "div", 170)(62, "span");
    \u0275\u0275text(63, "0");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(64, "span");
    \u0275\u0275text(65, "25%");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "span");
    \u0275\u0275text(67, "50%");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "span");
    \u0275\u0275text(69, "75%");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(70, "span");
    \u0275\u0275text(71, "100%");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(72, MembersComponent_div_134_div_72_Template, 40, 20, "div", 171);
    \u0275\u0275elementStart(73, "div", 172)(74, "div", 173)(75, "label");
    \u0275\u0275text(76, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(77, "span");
    \u0275\u0275text(78);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(79, "div", 173)(80, "label");
    \u0275\u0275text(81, "Phone");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(82, "span");
    \u0275\u0275text(83);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(84, "div", 173)(85, "label");
    \u0275\u0275text(86, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(87, "span", 76);
    \u0275\u0275text(88);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(89, "div", 173)(90, "label");
    \u0275\u0275text(91, "Member Since");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(92, "span");
    \u0275\u0275text(93);
    \u0275\u0275pipe(94, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(95, "div", 173)(96, "label");
    \u0275\u0275text(97, "Address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(98, "span");
    \u0275\u0275text(99);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(100, "div", 174)(101, "button", 175);
    \u0275\u0275listener("click", function MembersComponent_div_134_Template_button_click_101_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeAnalytics());
    });
    \u0275\u0275text(102, "Close");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(103, "button", 176);
    \u0275\u0275listener("click", function MembersComponent_div_134_Template_button_click_103_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r2 = \u0275\u0275nextContext();
      ctx_r2.exportCsv("selected");
      return \u0275\u0275resetView(ctx_r2.selectedIds.add(ctx_r2.analyticsTarget.user_id));
    });
    \u0275\u0275element(104, "i", 46);
    \u0275\u0275text(105, " Export Record ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", ctx_r2.getMemberAvatar(ctx_r2.analyticsTarget));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.getMemberAvatar(ctx_r2.analyticsTarget));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.getFullName(ctx_r2.analyticsTarget));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r2.analyticsTarget.specialty || "General Practice", " \xB7 License: ", ctx_r2.analyticsTarget.license_number || "\u2014", "");
    \u0275\u0275advance(5);
    \u0275\u0275classProp("ring-on-track", ctx_r2.getCpdHealthLabel(ctx_r2.analyticsTarget) === "on-track")("ring-caution", ctx_r2.getCpdHealthLabel(ctx_r2.analyticsTarget) === "caution")("ring-at-risk", ctx_r2.getCpdHealthLabel(ctx_r2.analyticsTarget) === "at-risk");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r2.analyticsCompliancePct, "%");
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(ctx_r2.analyticsTarget.cpd_points_earned || 0);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r2.analyticsTarget.cpd_required || 45);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r2.analyticsDaysLeft);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(50, 41, (ctx_r2.analyticsTarget.cpd_required || 45) - (ctx_r2.analyticsTarget.cpd_points_earned || 0), "1.0-0"));
    \u0275\u0275advance(8);
    \u0275\u0275classProp("hb-on-track", ctx_r2.getCpdHealthLabel(ctx_r2.analyticsTarget) === "on-track")("hb-caution", ctx_r2.getCpdHealthLabel(ctx_r2.analyticsTarget) === "caution")("hb-at-risk", ctx_r2.getCpdHealthLabel(ctx_r2.analyticsTarget) === "at-risk");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.getCpdHealthLabel(ctx_r2.analyticsTarget) === "on-track" ? "\u2705 On Track" : ctx_r2.getCpdHealthLabel(ctx_r2.analyticsTarget) === "caution" ? "\u26A0\uFE0F Caution" : "\u{1F6A8} At Risk", " ");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r2.analyticsCompliancePct, "%");
    \u0275\u0275classProp("fill-on-track", ctx_r2.getCpdHealthLabel(ctx_r2.analyticsTarget) === "on-track")("fill-caution", ctx_r2.getCpdHealthLabel(ctx_r2.analyticsTarget) === "caution")("fill-at-risk", ctx_r2.getCpdHealthLabel(ctx_r2.analyticsTarget) === "at-risk");
    \u0275\u0275advance(12);
    \u0275\u0275property("ngIf", ctx_r2.getMemberRep(ctx_r2.analyticsTarget));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r2.analyticsTarget.email);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.analyticsTarget.phone_number || "\u2014");
    \u0275\u0275advance(4);
    \u0275\u0275classProp("active", ctx_r2.analyticsTarget.status === "active")("inactive", ctx_r2.analyticsTarget.status !== "active");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.analyticsTarget.status, " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(94, 44, ctx_r2.analyticsTarget.created_at, "mediumDate"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r2.analyticsTarget.address || "\u2014");
  }
}
var MembersComponent = class _MembersComponent {
  membersService;
  reputationService;
  toast;
  router;
  members = [];
  filteredMembers = [];
  paginatedMembers = [];
  distinctSpecialties = MEDICAL_SPECIALTIES;
  searchTerm = "";
  statusFilter = "all";
  specialtyFilter = "all";
  cpdFilter = "all";
  healthFilter = "all";
  currentPage = 1;
  pageSize = 10;
  totalPages = 1;
  showModal = false;
  isEdit = false;
  form = {};
  isSubmitting = false;
  formTouched = false;
  showConfirm = false;
  pendingDeleteId = null;
  // ── Bulk Select ─────────────────────────────────────────────────
  selectedIds = /* @__PURE__ */ new Set();
  isExporting = false;
  // ── View mode ────────────────────────────────────────────────────
  viewMode = "grid";
  // ── Reputation / Rankings ────────────────────────────────────────
  leaderboard = [];
  leaderboardMap = /* @__PURE__ */ new Map();
  qualifiedCount = 0;
  unqualifiedCount = 0;
  TIER_COLORS = {
    "Bronze": "#CD7F32",
    "Silver": "#94A3B8",
    "Gold": "#D97706",
    "Platinum": "#7C3AED",
    "Diamond": "#0EA5E9"
  };
  TIER_ORDER = {
    "Bronze": 1,
    "Silver": 2,
    "Gold": 3,
    "Platinum": 4,
    "Diamond": 5
  };
  // ── Analytics Modal ─────────────────────────────────────────────
  showAnalytics = false;
  analyticsTarget = null;
  stats = {
    totalMembers: 0,
    activeMembers: 0,
    avgCpdCompletion: 0,
    specialtyCount: 0,
    activePercentage: 0
  };
  // Extra computed stats
  onTrackCount = 0;
  cautionCount = 0;
  atRiskCount = 0;
  constructor(membersService, reputationService, toast, router) {
    this.membersService = membersService;
    this.reputationService = reputationService;
    this.toast = toast;
    this.router = router;
  }
  viewMember(member) {
    this.router.navigate(["/admin/members", member.user_id]);
  }
  ngOnInit() {
    this.loadMembers();
    this.loadLeaderboard();
  }
  ngOnDestroy() {
  }
  loadMembers() {
    this.membersService.getMembers().subscribe({
      next: (res) => {
        this.members = res.data || [];
        this.stats = this.membersService.calculateStats(this.members);
        this.recalcHealthCounts();
        this.applyFilters();
      },
      error: (err) => {
        this.toast.show("Failed to load members", "danger");
        console.error(err);
      }
    });
  }
  recalcHealthCounts() {
    this.onTrackCount = this.members.filter((m) => this.getCpdHealthLabel(m) === "on-track").length;
    this.cautionCount = this.members.filter((m) => this.getCpdHealthLabel(m) === "caution").length;
    this.atRiskCount = this.members.filter((m) => this.getCpdHealthLabel(m) === "at-risk").length;
    this.recalcQualifiedCounts();
  }
  // ── Reputation helpers ───────────────────────────────────────────
  loadLeaderboard() {
    this.reputationService.getLeaderboard(500).subscribe({
      next: (res) => {
        this.leaderboard = res.data || [];
        this.leaderboardMap.clear();
        this.leaderboard.forEach((e) => this.leaderboardMap.set(e.user_id, e));
        this.recalcQualifiedCounts();
      },
      error: () => {
      }
    });
  }
  recalcQualifiedCounts() {
    this.qualifiedCount = this.members.filter((m) => this.isQualified(m)).length;
    this.unqualifiedCount = this.members.length - this.qualifiedCount;
  }
  /** A member is "qualified" when they are active AND have met their CPD requirement (≥ 100%). */
  isQualified(member) {
    return member.status === "active" && this.getCpdPercentage(member) >= 100;
  }
  getMemberRep(member) {
    return this.leaderboardMap.get(member.user_id) ?? null;
  }
  getTierColor(tier) {
    return this.TIER_COLORS[tier] ?? "#7B9085";
  }
  applyFilters() {
    let filtered = [...this.members];
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter((m) => m.first_name?.toLowerCase().includes(term) || m.last_name?.toLowerCase().includes(term) || m.middle_name?.toLowerCase().includes(term) || m.license_number?.toLowerCase().includes(term) || m.specialty?.toLowerCase().includes(term) || m.email?.toLowerCase().includes(term));
    }
    if (this.statusFilter !== "all")
      filtered = filtered.filter((m) => m.status === this.statusFilter);
    if (this.specialtyFilter !== "all")
      filtered = filtered.filter((m) => m.specialty === this.specialtyFilter);
    if (this.cpdFilter !== "all") {
      filtered = filtered.filter((m) => this.cpdFilter === "complete" ? this.getCpdPercentage(m) >= 100 : this.getCpdPercentage(m) < 100);
    }
    if (this.healthFilter !== "all") {
      filtered = filtered.filter((m) => this.getCpdHealthLabel(m) === this.healthFilter);
    }
    this.filteredMembers = filtered;
    this.totalPages = Math.ceil(this.filteredMembers.length / this.pageSize) || 1;
    this.currentPage = 1;
    this.selectedIds.clear();
    this.updatePaginatedMembers();
  }
  updatePaginatedMembers() {
    const start = (this.currentPage - 1) * this.pageSize;
    this.paginatedMembers = this.filteredMembers.slice(start, start + this.pageSize);
  }
  changePage(page) {
    if (page < 1 || page > this.totalPages)
      return;
    this.currentPage = page;
    this.updatePaginatedMembers();
  }
  getCpdPercentage(member) {
    return this.membersService.getCpdPercentage(member);
  }
  /** Returns 'on-track' | 'caution' | 'at-risk' */
  getCpdHealthLabel(member) {
    const pct = this.getCpdPercentage(member);
    if (pct >= 75)
      return "on-track";
    if (pct >= 50)
      return "caution";
    return "at-risk";
  }
  getMemberAvatar(member) {
    return resolvePhotoUrl(member.photo_url) ?? getAvatarByUserId(member.user_id);
  }
  getInitials(member) {
    const f = member.first_name?.[0] ?? "";
    const l = member.last_name?.[0] ?? "";
    return (f + l).toUpperCase() || "?";
  }
  getFullName(member) {
    return [member.first_name, member.middle_name, member.last_name].filter(Boolean).join(" ");
  }
  // ── Bulk Select ─────────────────────────────────────────────────
  get allPageSelected() {
    return this.paginatedMembers.length > 0 && this.paginatedMembers.every((m) => this.selectedIds.has(m.user_id));
  }
  toggleSelectAll() {
    if (this.allPageSelected) {
      this.paginatedMembers.forEach((m) => this.selectedIds.delete(m.user_id));
    } else {
      this.paginatedMembers.forEach((m) => this.selectedIds.add(m.user_id));
    }
  }
  toggleSelect(userId) {
    this.selectedIds.has(userId) ? this.selectedIds.delete(userId) : this.selectedIds.add(userId);
  }
  clearSelection() {
    this.selectedIds.clear();
  }
  // ── CSV Export ───────────────────────────────────────────────────
  exportCsv(subset = "all") {
    let rows;
    if (subset === "selected" && this.selectedIds.size > 0) {
      rows = this.members.filter((m) => this.selectedIds.has(m.user_id));
    } else if (subset === "filtered") {
      rows = this.filteredMembers;
    } else {
      rows = this.members;
    }
    this.isExporting = true;
    const headers = ["ID", "First Name", "Middle Name", "Last Name", "Email", "Phone", "License No", "Specialty", "CPD Earned", "CPD Required", "CPD %", "CPD Health", "Status", "Joined"];
    const escape = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const csvRows = [
      headers.join(","),
      ...rows.map((m) => [
        m.user_id,
        m.first_name,
        m.middle_name ?? "",
        m.last_name,
        m.email,
        m.phone_number ?? "",
        m.license_number ?? "",
        m.specialty ?? "",
        m.cpd_points_earned ?? 0,
        m.cpd_required ?? 0,
        this.getCpdPercentage(m),
        this.getCpdHealthLabel(m),
        m.status,
        m.created_at ? new Date(m.created_at).toLocaleDateString() : ""
      ].map(escape).join(","))
    ];
    const blob = new Blob([csvRows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `pms_members_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    this.isExporting = false;
    this.toast.show(`Exported ${rows.length} member(s) to CSV`, "success");
  }
  // ── Analytics Modal ─────────────────────────────────────────────
  openAnalytics(member) {
    this.analyticsTarget = member;
    this.showAnalytics = true;
  }
  closeAnalytics() {
    this.showAnalytics = false;
    this.analyticsTarget = null;
  }
  get analyticsCompliancePct() {
    return this.analyticsTarget ? this.getCpdPercentage(this.analyticsTarget) : 0;
  }
  get analyticsDaysLeft() {
    const deadline = /* @__PURE__ */ new Date("2026-12-31");
    return Math.max(0, Math.ceil((deadline.getTime() - Date.now()) / 864e5));
  }
  isFormValid() {
    this.formTouched = true;
    if (this.isSubmitting)
      return false;
    if (!this.form.first_name?.trim())
      return false;
    if (!this.form.last_name?.trim())
      return false;
    if (!this.form.email?.trim())
      return false;
    if (!this.isEdit && (!this.form.password?.trim() || this.form.password.length < 8))
      return false;
    return true;
  }
  deleteMember(userId) {
    if (!userId)
      return;
    this.pendingDeleteId = userId;
    this.showConfirm = true;
  }
  confirmDelete() {
    if (!this.pendingDeleteId)
      return;
    this.membersService.deleteMember(this.pendingDeleteId).subscribe({
      next: () => {
        this.toast.show("Member deactivated successfully", "success");
        this.loadMembers();
      },
      error: (err) => {
        this.toast.show(err.error?.message || "Failed to delete member", "danger");
      }
    });
    this.pendingDeleteId = null;
    this.showConfirm = false;
  }
  cancelDelete() {
    this.pendingDeleteId = null;
    this.showConfirm = false;
  }
  static \u0275fac = function MembersComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MembersComponent)(\u0275\u0275directiveInject(MembersService), \u0275\u0275directiveInject(ReputationService), \u0275\u0275directiveInject(ToastService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MembersComponent, selectors: [["app-members"]], decls: 135, vars: 35, consts: [["noRank", ""], ["title", "Deactivate Member", "message", "This member will be deactivated and hidden from all listings. Their data is preserved for audit purposes.", "confirmLabel", "Deactivate", "cancelLabel", "Keep Member", "variant", "danger", "icon", "bi bi-person-x-fill", 3, "confirmed", "cancelled", "visible"], [1, "members-container"], [1, "stats-grid"], [1, "stat-card"], [1, "stat-icon"], [1, "bi", "bi-people-fill"], [1, "stat-info"], [1, "bi", "bi-person-check-fill"], [1, "bi", "bi-award-fill"], [1, "bi", "bi-hospital-fill"], [1, "health-summary-bar"], [1, "health-tile", "on-track", 3, "click"], [1, "bi", "bi-check-circle-fill"], [1, "health-tile", "caution", 3, "click"], [1, "bi", "bi-exclamation-triangle-fill"], [1, "health-tile", "at-risk", 3, "click"], [1, "bi", "bi-x-circle-fill"], [1, "health-tile", "qualified", 3, "click"], [1, "bi", "bi-patch-check-fill"], [1, "health-tile", "not-qualified", 3, "click"], [1, "bi", "bi-patch-exclamation-fill"], [1, "filters-bar"], [1, "filter-group", "search-group"], [1, "bi", "bi-search"], ["type", "text", "placeholder", "Search by name, license, or specialty...", 3, "ngModelChange", "input", "ngModel"], [1, "filter-group"], [3, "ngModelChange", "change", "ngModel"], ["value", "all"], ["value", "active"], ["value", "inactive"], [3, "value", 4, "ngFor", "ngForOf"], ["value", "complete"], ["value", "partial"], ["class", "bulk-toolbar", 4, "ngIf"], [1, "card"], [1, "card-header"], [1, "bi", "bi-people"], [1, "count-badge"], [2, "display", "flex", "gap", "10px", "align-items", "center"], [1, "view-toggle"], ["title", "Card view", 1, "vt-btn", 3, "click"], [1, "bi", "bi-grid-fill"], ["title", "Ranking list", 1, "vt-btn", 3, "click"], [1, "bi", "bi-list-ol"], [1, "btn-primary", 3, "click", "disabled"], [1, "bi", "bi-download"], ["class", "select-all-row", 4, "ngIf"], ["class", "members-grid", 4, "ngIf"], ["class", "ranking-table-wrap", 4, "ngIf"], ["class", "pagination", 4, "ngIf"], [1, "modal", 3, "click"], ["class", "modal-dialog", 4, "ngIf"], [3, "value"], [1, "bulk-toolbar"], [1, "bulk-info"], [1, "bi", "bi-check2-square"], [1, "bulk-actions"], [1, "btn-bulk", 3, "click"], [1, "btn-bulk", "secondary", 3, "click"], [1, "bi", "bi-x"], [1, "select-all-row"], [1, "checkbox-label"], ["type", "checkbox", 3, "change", "checked"], [1, "total-label"], [1, "members-grid"], ["class", "member-card", 3, "selected", "health-on-track", "health-caution", "health-at-risk", "card-qualified", 4, "ngFor", "ngForOf"], ["class", "empty-state-grid", 4, "ngIf"], [1, "member-card"], [1, "card-select"], [1, "card-header-row"], [1, "member-name"], [1, "member-avatar"], ["class", "member-avatar-img", 3, "src", "alt", 4, "ngIf"], ["class", "member-avatar-initials", 4, "ngIf"], [2, "display", "flex", "flex-direction", "column", "align-items", "flex-end", "gap", "4px"], [1, "status-badge"], [1, "qualified-badge"], [1, "bi"], [4, "ngIf"], ["class", "card-rep-row no-rep", 4, "ngIf"], [1, "card-detail-row"], [1, "bi", "bi-card-list"], [1, "bi", "bi-hospital"], [1, "cpd-section"], [1, "cpd-label"], [1, "progress-bar-container"], [1, "progress-fill"], [1, "card-actions"], ["title", "View Profile", 1, "icon-btn", 3, "click"], [1, "bi", "bi-person-lines-fill"], ["title", "Analytics", 1, "icon-btn", 3, "click"], [1, "bi", "bi-bar-chart-line"], ["title", "Deactivate", 1, "icon-btn", "danger", 3, "click"], [1, "bi", "bi-trash"], [1, "member-avatar-img", 3, "src", "alt"], [1, "member-avatar-initials"], [1, "card-rep-row"], [1, "rank-pill"], [1, "bi", "bi-trophy-fill"], [1, "tier-chip"], [1, "pts-chip"], ["class", "streak-mini", "title", "Current streak", 4, "ngIf"], ["title", "Current streak", 1, "streak-mini"], [1, "card-rep-row", "no-rep"], [1, "pts-chip", "muted"], [1, "empty-state-grid"], [1, "bi", "bi-people", 2, "font-size", "48px", "opacity", ".3"], [1, "ranking-table-wrap"], [1, "ranking-table"], [1, "col-check"], [1, "col-rank"], [1, "col-member"], [1, "col-specialty"], [1, "col-tier"], [1, "col-cpd"], [1, "col-status"], [1, "col-qualified"], [1, "col-actions"], ["class", "rt-row", 3, "rt-selected", "rt-qualified", "rt-top3", 4, "ngFor", "ngForOf"], [1, "rt-row"], [4, "ngIf", "ngIfElse"], [1, "rt-member-cell"], [1, "member-avatar", "sm"], ["class", "member-avatar-img", 3, "src", 4, "ngIf"], [1, "rt-name"], [1, "rt-email"], [1, "rt-specialty"], ["class", "rt-rank-none", 4, "ngIf"], [1, "rt-cpd-cell"], [1, "rt-cpd-bar"], [1, "rt-cpd-fill"], [1, "rt-cpd-pct"], [1, "rt-actions"], ["title", "View Profile", 1, "icon-btn", "sm", 3, "click"], ["title", "Analytics", 1, "icon-btn", "sm", 3, "click"], ["title", "Deactivate", 1, "icon-btn", "sm", "danger", 3, "click"], [1, "rt-rank-num"], [1, "rt-rank-none"], [1, "member-avatar-img", 3, "src"], [1, "rt-tier-cell"], [1, "tier-chip", "sm"], [1, "rt-pts"], ["class", "streak-mini", 4, "ngIf"], [1, "streak-mini"], [1, "pagination"], [3, "click", "disabled"], [1, "modal-dialog"], [1, "modal-content"], [1, "modal-header"], [2, "display", "flex", "align-items", "center", "gap", "12px"], [1, "member-avatar", 2, "width", "44px", "height", "44px"], [2, "color", "#7B9085"], [1, "close-btn", 3, "click"], [1, "modal-body"], [1, "analytics-score-row"], [1, "score-ring"], [1, "score-pct"], [1, "score-label"], [1, "score-details"], [1, "score-stat"], [1, "bi", "bi-award"], [1, "bi", "bi-bullseye"], [1, "bi", "bi-calendar-x"], [1, "bi", "bi-graph-up-arrow"], [1, "analytics-progress-section"], [1, "analytics-progress-label"], [1, "health-badge"], [1, "analytics-progress-bar"], [1, "analytics-fill"], [1, "analytics-progress-ticks"], ["class", "analytics-rep-section", 4, "ngIf"], [1, "analytics-details-grid"], [1, "detail-item"], [1, "modal-footer"], [1, "btn-secondary-modal", 3, "click"], [1, "btn-primary-modal", 3, "click"], [1, "analytics-rep-section"], [1, "analytics-rep-header"], [1, "analytics-rep-grid"], [1, "rep-stat-card", "rank"], [1, "rep-stat-icon"], [1, "rep-stat-val"], [1, "rep-stat-lbl"], [1, "rep-stat-card", "tier"], [1, "rep-stat-card", "points"], [1, "rep-stat-card", "streak"], [1, "analytics-qual-banner"]], template: function MembersComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "app-confirm-dialog", 1);
      \u0275\u0275listener("confirmed", function MembersComponent_Template_app_confirm_dialog_confirmed_0_listener() {
        return ctx.confirmDelete();
      })("cancelled", function MembersComponent_Template_app_confirm_dialog_cancelled_0_listener() {
        return ctx.cancelDelete();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1, "div", 2)(2, "div", 3)(3, "div", 4)(4, "div", 5);
      \u0275\u0275element(5, "i", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "div", 7)(7, "span");
      \u0275\u0275text(8, "Total Members");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "h2");
      \u0275\u0275text(10);
      \u0275\u0275pipe(11, "number");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "small");
      \u0275\u0275text(13);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(14, "div", 4)(15, "div", 5);
      \u0275\u0275element(16, "i", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "div", 7)(18, "span");
      \u0275\u0275text(19, "Active Members");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "h2");
      \u0275\u0275text(21);
      \u0275\u0275pipe(22, "number");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "small");
      \u0275\u0275text(24);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(25, "div", 4)(26, "div", 5);
      \u0275\u0275element(27, "i", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "div", 7)(29, "span");
      \u0275\u0275text(30, "Avg. CPD Completion");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "h2");
      \u0275\u0275text(32);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "small");
      \u0275\u0275text(34, "Target: 100%");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(35, "div", 4)(36, "div", 5);
      \u0275\u0275element(37, "i", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "div", 7)(39, "span");
      \u0275\u0275text(40, "Specialties");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "h2");
      \u0275\u0275text(42);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "small");
      \u0275\u0275text(44, "Diverse fields");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(45, "div", 11)(46, "div", 12);
      \u0275\u0275listener("click", function MembersComponent_Template_div_click_46_listener() {
        ctx.healthFilter = ctx.healthFilter === "on-track" ? "all" : "on-track";
        return ctx.applyFilters();
      });
      \u0275\u0275element(47, "i", 13);
      \u0275\u0275elementStart(48, "div")(49, "strong");
      \u0275\u0275text(50);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(51, "span");
      \u0275\u0275text(52, "On Track (\u226575%)");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(53, "div", 14);
      \u0275\u0275listener("click", function MembersComponent_Template_div_click_53_listener() {
        ctx.healthFilter = ctx.healthFilter === "caution" ? "all" : "caution";
        return ctx.applyFilters();
      });
      \u0275\u0275element(54, "i", 15);
      \u0275\u0275elementStart(55, "div")(56, "strong");
      \u0275\u0275text(57);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(58, "span");
      \u0275\u0275text(59, "Caution (50\u201374%)");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(60, "div", 16);
      \u0275\u0275listener("click", function MembersComponent_Template_div_click_60_listener() {
        ctx.healthFilter = ctx.healthFilter === "at-risk" ? "all" : "at-risk";
        return ctx.applyFilters();
      });
      \u0275\u0275element(61, "i", 17);
      \u0275\u0275elementStart(62, "div")(63, "strong");
      \u0275\u0275text(64);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(65, "span");
      \u0275\u0275text(66, "At Risk (<50%)");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(67, "div", 18);
      \u0275\u0275listener("click", function MembersComponent_Template_div_click_67_listener() {
        ctx.cpdFilter = ctx.cpdFilter === "complete" ? "all" : "complete";
        ctx.statusFilter = "active";
        return ctx.applyFilters();
      });
      \u0275\u0275element(68, "i", 19);
      \u0275\u0275elementStart(69, "div")(70, "strong");
      \u0275\u0275text(71);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(72, "span");
      \u0275\u0275text(73, "Qualified Members");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(74, "div", 20);
      \u0275\u0275listener("click", function MembersComponent_Template_div_click_74_listener() {
        ctx.cpdFilter = ctx.cpdFilter === "partial" ? "all" : "partial";
        return ctx.applyFilters();
      });
      \u0275\u0275element(75, "i", 21);
      \u0275\u0275elementStart(76, "div")(77, "strong");
      \u0275\u0275text(78);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(79, "span");
      \u0275\u0275text(80, "Not Yet Qualified");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(81, "div", 22)(82, "div", 23);
      \u0275\u0275element(83, "i", 24);
      \u0275\u0275elementStart(84, "input", 25);
      \u0275\u0275twoWayListener("ngModelChange", function MembersComponent_Template_input_ngModelChange_84_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.searchTerm, $event) || (ctx.searchTerm = $event);
        return $event;
      });
      \u0275\u0275listener("input", function MembersComponent_Template_input_input_84_listener() {
        return ctx.applyFilters();
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(85, "div", 26)(86, "label");
      \u0275\u0275text(87, "Status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(88, "select", 27);
      \u0275\u0275twoWayListener("ngModelChange", function MembersComponent_Template_select_ngModelChange_88_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.statusFilter, $event) || (ctx.statusFilter = $event);
        return $event;
      });
      \u0275\u0275listener("change", function MembersComponent_Template_select_change_88_listener() {
        return ctx.applyFilters();
      });
      \u0275\u0275elementStart(89, "option", 28);
      \u0275\u0275text(90, "All");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(91, "option", 29);
      \u0275\u0275text(92, "Active");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(93, "option", 30);
      \u0275\u0275text(94, "Inactive");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(95, "div", 26)(96, "label");
      \u0275\u0275text(97, "Specialty");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(98, "select", 27);
      \u0275\u0275twoWayListener("ngModelChange", function MembersComponent_Template_select_ngModelChange_98_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.specialtyFilter, $event) || (ctx.specialtyFilter = $event);
        return $event;
      });
      \u0275\u0275listener("change", function MembersComponent_Template_select_change_98_listener() {
        return ctx.applyFilters();
      });
      \u0275\u0275elementStart(99, "option", 28);
      \u0275\u0275text(100, "All Specialties");
      \u0275\u0275elementEnd();
      \u0275\u0275template(101, MembersComponent_option_101_Template, 2, 2, "option", 31);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(102, "div", 26)(103, "label");
      \u0275\u0275text(104, "CPD Status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(105, "select", 27);
      \u0275\u0275twoWayListener("ngModelChange", function MembersComponent_Template_select_ngModelChange_105_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.cpdFilter, $event) || (ctx.cpdFilter = $event);
        return $event;
      });
      \u0275\u0275listener("change", function MembersComponent_Template_select_change_105_listener() {
        return ctx.applyFilters();
      });
      \u0275\u0275elementStart(106, "option", 28);
      \u0275\u0275text(107, "All");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(108, "option", 32);
      \u0275\u0275text(109, "Complete (\u2265100%)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(110, "option", 33);
      \u0275\u0275text(111, "Partial (<100%)");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275template(112, MembersComponent_div_112_Template, 13, 1, "div", 34);
      \u0275\u0275elementStart(113, "div", 35)(114, "div", 36)(115, "h3");
      \u0275\u0275element(116, "i", 37);
      \u0275\u0275text(117, " Member Directory ");
      \u0275\u0275elementStart(118, "span", 38);
      \u0275\u0275text(119);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(120, "div", 39)(121, "div", 40)(122, "button", 41);
      \u0275\u0275listener("click", function MembersComponent_Template_button_click_122_listener() {
        return ctx.viewMode = "grid";
      });
      \u0275\u0275element(123, "i", 42);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(124, "button", 43);
      \u0275\u0275listener("click", function MembersComponent_Template_button_click_124_listener() {
        return ctx.viewMode = "list";
      });
      \u0275\u0275element(125, "i", 44);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(126, "button", 45);
      \u0275\u0275listener("click", function MembersComponent_Template_button_click_126_listener() {
        return ctx.exportCsv("filtered");
      });
      \u0275\u0275element(127, "i", 46);
      \u0275\u0275text(128, " Export CSV ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(129, MembersComponent_div_129_Template, 7, 2, "div", 47)(130, MembersComponent_div_130_Template, 3, 2, "div", 48)(131, MembersComponent_div_131_Template, 25, 3, "div", 49)(132, MembersComponent_div_132_Template, 7, 4, "div", 50);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(133, "div", 51);
      \u0275\u0275listener("click", function MembersComponent_Template_div_click_133_listener($event) {
        return $event.target === $event.currentTarget && ctx.closeAnalytics();
      });
      \u0275\u0275template(134, MembersComponent_div_134_Template, 106, 47, "div", 52);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275property("visible", ctx.showConfirm);
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 31, ctx.stats.totalMembers));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1("Active: ", ctx.stats.activeMembers, "");
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(22, 33, ctx.stats.activeMembers));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1("", ctx.stats.activePercentage, "% of total");
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate1("", ctx.stats.avgCpdCompletion, "%");
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate(ctx.stats.specialtyCount);
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate(ctx.onTrackCount);
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(ctx.cautionCount);
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(ctx.atRiskCount);
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(ctx.qualifiedCount);
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(ctx.unqualifiedCount);
      \u0275\u0275advance(6);
      \u0275\u0275twoWayProperty("ngModel", ctx.searchTerm);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.statusFilter);
      \u0275\u0275advance(10);
      \u0275\u0275twoWayProperty("ngModel", ctx.specialtyFilter);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngForOf", ctx.distinctSpecialties);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.cpdFilter);
      \u0275\u0275advance(7);
      \u0275\u0275property("ngIf", ctx.selectedIds.size > 0);
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(ctx.filteredMembers.length);
      \u0275\u0275advance(3);
      \u0275\u0275classProp("active", ctx.viewMode === "grid");
      \u0275\u0275advance(2);
      \u0275\u0275classProp("active", ctx.viewMode === "list");
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.isExporting);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", ctx.paginatedMembers.length > 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.viewMode === "grid");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.viewMode === "list");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.totalPages > 1);
      \u0275\u0275advance();
      \u0275\u0275classProp("show", ctx.showAnalytics);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.analyticsTarget);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, DecimalPipe, DatePipe, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel, RouterModule, ConfirmDialogComponent], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.members-container[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (max-width: 1024px) {\n  .members-container[_ngcontent-%COMP%] {\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 768px) {\n  .members-container[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.hero-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 32px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: var(--r-xl);\n  padding: 24px 32px;\n  color: white;\n}\n.hero-header[_ngcontent-%COMP%]   .hero-text[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 800;\n  margin: 0 0 8px;\n  letter-spacing: -0.3px;\n}\n.hero-header[_ngcontent-%COMP%]   .hero-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  margin: 0;\n  opacity: 0.9;\n}\n.hero-header[_ngcontent-%COMP%]   .hero-icon[_ngcontent-%COMP%] {\n  font-size: 48px;\n  background: rgba(255, 255, 255, 0.15);\n  width: 72px;\n  height: 72px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 60px;\n  backdrop-filter: blur(4px);\n}\n@media (max-width: 768px) {\n  .hero-header[_ngcontent-%COMP%] {\n    flex-direction: column;\n    text-align: center;\n    gap: 16px;\n    padding: 20px 24px;\n  }\n  .hero-header[_ngcontent-%COMP%]   .hero-text[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: 24px;\n  }\n  .hero-header[_ngcontent-%COMP%]   .hero-icon[_ngcontent-%COMP%] {\n    width: 56px;\n    height: 56px;\n    font-size: 32px;\n  }\n}\n.stats-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 20px;\n  margin-bottom: 28px;\n}\n@media (max-width: 1400px) {\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 768px) {\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.stat-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 18px 20px;\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  cursor: pointer;\n}\n.stat-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  background: var(--accent-light);\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 24px;\n  color: var(--accent);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  color: var(--text-medium);\n  display: block;\n  margin-bottom: 4px;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 30px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n  line-height: 1.2;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--text-muted);\n}\n.health-summary-bar[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  margin-bottom: 20px;\n  flex-wrap: wrap;\n}\n@media (max-width: 768px) {\n  .health-summary-bar[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n}\n.health-tile[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 18px;\n  border-radius: var(--r);\n  cursor: pointer;\n  transition: var(--t);\n  border: 2px solid transparent;\n}\n.health-tile[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 22px;\n}\n.health-tile[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.health-tile[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 800;\n}\n.health-tile[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  opacity: 0.9;\n}\n.health-tile[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  filter: brightness(1.02);\n}\n.health-tile.on-track[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #065F46;\n  border-color: #6EE7B7;\n}\n.health-tile.caution[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: #92400E;\n  border-color: #FCD34D;\n}\n.health-tile.at-risk[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: #991B1B;\n  border-color: #FCA5A5;\n}\n.health-tile.info[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  color: var(--primary);\n  border-color: transparent;\n  cursor: default;\n}\n.health-tile.qualified[_ngcontent-%COMP%] {\n  background: #EDE9FE;\n  color: #4C1D95;\n  border-color: #C4B5FD;\n}\n.health-tile.not-qualified[_ngcontent-%COMP%] {\n  background: #FFF7ED;\n  color: #92400E;\n  border-color: #FED7AA;\n}\n.filters-bar[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 16px 24px;\n  margin-bottom: 24px;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 20px;\n  align-items: flex-end;\n  box-shadow: var(--shadow-sm);\n}\n@media (max-width: 768px) {\n  .filters-bar[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n}\n.filters-bar[_ngcontent-%COMP%]   .filter-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-width: 160px;\n}\n.filters-bar[_ngcontent-%COMP%]   .filter-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n}\n.filters-bar[_ngcontent-%COMP%]   .filter-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], \n.filters-bar[_ngcontent-%COMP%]   .filter-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  padding: 8px 12px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  background: var(--card);\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n  transition: var(--t);\n  outline: none;\n}\n[_ngcontent-%COMP%]:is(.filters-bar .filter-group select, .filters-bar .filter-group input):focus {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.filters-bar[_ngcontent-%COMP%]   .search-group[_ngcontent-%COMP%] {\n  flex: 2;\n  position: relative;\n}\n.filters-bar[_ngcontent-%COMP%]   .search-group[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 12px;\n  top: 50%;\n  transform: translateY(-50%);\n  color: var(--text-muted);\n  font-size: 14px;\n  pointer-events: none;\n}\n.filters-bar[_ngcontent-%COMP%]   .search-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  padding-left: 36px;\n  width: 100%;\n}\n.bulk-toolbar[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  border-radius: var(--r);\n  padding: 12px 20px;\n  margin-bottom: 16px;\n  animation: _ngcontent-%COMP%_slideUp 0.2s ease;\n}\n.bulk-toolbar[_ngcontent-%COMP%]   .bulk-info[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 14px;\n  font-weight: 600;\n}\n.bulk-toolbar[_ngcontent-%COMP%]   .bulk-info[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.bulk-toolbar[_ngcontent-%COMP%]   .bulk-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 800;\n}\n.bulk-toolbar[_ngcontent-%COMP%]   .bulk-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n}\n.bulk-toolbar[_ngcontent-%COMP%]   .btn-bulk[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.15);\n  border: 1px solid rgba(255, 255, 255, 0.3);\n  color: white;\n  padding: 8px 16px;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  transition: var(--t);\n}\n.bulk-toolbar[_ngcontent-%COMP%]   .btn-bulk[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.25);\n  transform: translateY(-1px);\n}\n.bulk-toolbar[_ngcontent-%COMP%]   .btn-bulk.secondary[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.05);\n}\n.card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 14px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n  margin: 0;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.select-all-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 10px 24px;\n  border-bottom: 1px solid var(--border);\n  background: var(--bg);\n}\n.select-all-row[_ngcontent-%COMP%]   .checkbox-label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  color: var(--text-medium);\n}\n.select-all-row[_ngcontent-%COMP%]   .checkbox-label[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  cursor: pointer;\n  accent-color: var(--accent);\n}\n.select-all-row[_ngcontent-%COMP%]   .total-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-muted);\n}\n.count-badge[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.2);\n  border-radius: 30px;\n  padding: 2px 10px;\n  font-size: 12px;\n  font-weight: 700;\n  margin-left: 8px;\n}\n.view-toggle[_ngcontent-%COMP%] {\n  display: flex;\n  background: rgba(255, 255, 255, 0.15);\n  border: 1px solid rgba(255, 255, 255, 0.25);\n  border-radius: 8px;\n  padding: 3px;\n  gap: 2px;\n}\n.vt-btn[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  color: rgba(255, 255, 255, 0.75);\n  width: 30px;\n  height: 30px;\n  border-radius: 6px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 14px;\n  transition: var(--t);\n}\n.vt-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.2);\n  color: white;\n}\n.vt-btn.active[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.3);\n  color: white;\n}\n.members-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));\n  gap: 20px;\n  padding: 24px;\n}\n@media (max-width: 768px) {\n  .members-grid[_ngcontent-%COMP%] {\n    padding: 16px;\n    grid-template-columns: 1fr;\n  }\n}\n.member-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  padding: 18px;\n  transition: var(--t);\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  position: relative;\n}\n.member-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.member-card.selected[_ngcontent-%COMP%] {\n  border-color: #2563EB;\n  box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.2);\n}\n.member-card.health-on-track[_ngcontent-%COMP%] {\n  border-left: 4px solid #16A34A;\n}\n.member-card.health-caution[_ngcontent-%COMP%] {\n  border-left: 4px solid #D97706;\n}\n.member-card.health-at-risk[_ngcontent-%COMP%] {\n  border-left: 4px solid #DC2626;\n}\n.member-card.card-qualified[_ngcontent-%COMP%] {\n  border-left: 4px solid #7C3AED;\n}\n.member-card[_ngcontent-%COMP%]   .card-select[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  margin-bottom: -8px;\n}\n.member-card[_ngcontent-%COMP%]   .card-select[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  cursor: pointer;\n  accent-color: var(--accent);\n}\n.member-card[_ngcontent-%COMP%]   .card-header-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.member-card[_ngcontent-%COMP%]   .card-header-row[_ngcontent-%COMP%]   .member-name[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-weight: 800;\n  font-size: 15px;\n  color: var(--text-dark);\n}\n.member-card[_ngcontent-%COMP%]   .card-header-row[_ngcontent-%COMP%]   .member-name[_ngcontent-%COMP%]   .member-avatar[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  box-shadow: 0 0 0 2px rgba(20, 54, 45, 0.1);\n}\n.member-card[_ngcontent-%COMP%]   .card-header-row[_ngcontent-%COMP%]   .member-name[_ngcontent-%COMP%]   .member-avatar[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.member-card[_ngcontent-%COMP%]   .card-header-row[_ngcontent-%COMP%]   .member-name[_ngcontent-%COMP%]   .member-avatar[_ngcontent-%COMP%]   .member-avatar-initials[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 800;\n  color: white;\n}\n.member-card[_ngcontent-%COMP%]   .card-header-row[_ngcontent-%COMP%]   .member-name[_ngcontent-%COMP%]   .member-avatar.avatar-qualified[_ngcontent-%COMP%] {\n  box-shadow: 0 0 0 2px #7C3AED, 0 0 0 4px #EDE9FE;\n}\n.member-card[_ngcontent-%COMP%]   .card-header-row[_ngcontent-%COMP%]   .status-badge[_ngcontent-%COMP%] {\n  padding: 4px 12px;\n  border-radius: 30px;\n  font-size: 11px;\n  font-weight: 800;\n}\n.member-card[_ngcontent-%COMP%]   .card-header-row[_ngcontent-%COMP%]   .status-badge.active[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.member-card[_ngcontent-%COMP%]   .card-header-row[_ngcontent-%COMP%]   .status-badge.inactive[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: #991B1B;\n}\n.member-card[_ngcontent-%COMP%]   .card-rep-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  flex-wrap: wrap;\n  padding: 6px 0;\n  border-top: 1px solid var(--border);\n  border-bottom: 1px solid var(--border);\n}\n.member-card[_ngcontent-%COMP%]   .card-rep-row.no-rep[_ngcontent-%COMP%] {\n  opacity: 0.55;\n}\n.member-card[_ngcontent-%COMP%]   .rank-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 11px;\n  font-weight: 800;\n  background: var(--primary);\n  color: white;\n  padding: 3px 9px;\n  border-radius: 100px;\n}\n.member-card[_ngcontent-%COMP%]   .rank-pill[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: #FBBF24;\n}\n.member-card[_ngcontent-%COMP%]   .tier-chip[_ngcontent-%COMP%] {\n  display: inline-block;\n  font-size: 10px;\n  font-weight: 800;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n  padding: 3px 9px;\n  border-radius: 100px;\n  border: 1px solid;\n}\n.member-card[_ngcontent-%COMP%]   .tier-chip.sm[_ngcontent-%COMP%] {\n  font-size: 9px;\n  padding: 2px 7px;\n}\n.member-card[_ngcontent-%COMP%]   .pts-chip[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--text-medium);\n  background: var(--bg);\n  border: 1px solid var(--border);\n  padding: 3px 9px;\n  border-radius: 100px;\n}\n.member-card[_ngcontent-%COMP%]   .pts-chip.muted[_ngcontent-%COMP%] {\n  color: var(--text-muted);\n}\n.member-card[_ngcontent-%COMP%]   .streak-mini[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  color: #EA580C;\n}\n.member-card[_ngcontent-%COMP%]   .card-detail-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n}\n.member-card[_ngcontent-%COMP%]   .card-detail-row[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  width: 20px;\n  color: var(--accent);\n  font-size: 14px;\n}\n.member-card[_ngcontent-%COMP%]   .cpd-section[_ngcontent-%COMP%] {\n  margin-top: 6px;\n}\n.member-card[_ngcontent-%COMP%]   .cpd-section[_ngcontent-%COMP%]   .cpd-label[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-medium);\n  margin-bottom: 6px;\n}\n.member-card[_ngcontent-%COMP%]   .cpd-section[_ngcontent-%COMP%]   .cpd-label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:first-child {\n  color: var(--text-muted);\n}\n.member-card[_ngcontent-%COMP%]   .cpd-section[_ngcontent-%COMP%]   .progress-bar-container[_ngcontent-%COMP%] {\n  background: var(--border);\n  border-radius: 30px;\n  height: 26px;\n  position: relative;\n  overflow: hidden;\n}\n.member-card[_ngcontent-%COMP%]   .cpd-section[_ngcontent-%COMP%]   .progress-bar-container.bar-on-track[_ngcontent-%COMP%]   .progress-fill[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #059669,\n      #10B981);\n}\n.member-card[_ngcontent-%COMP%]   .cpd-section[_ngcontent-%COMP%]   .progress-bar-container.bar-caution[_ngcontent-%COMP%]   .progress-fill[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #D97706,\n      #FBBF24);\n}\n.member-card[_ngcontent-%COMP%]   .cpd-section[_ngcontent-%COMP%]   .progress-bar-container.bar-at-risk[_ngcontent-%COMP%]   .progress-fill[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #DC2626,\n      #EF4444);\n}\n.member-card[_ngcontent-%COMP%]   .cpd-section[_ngcontent-%COMP%]   .progress-bar-container[_ngcontent-%COMP%]   .progress-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  width: 0%;\n  transition: width 0.3s ease;\n}\n.member-card[_ngcontent-%COMP%]   .cpd-section[_ngcontent-%COMP%]   .progress-bar-container[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 10px;\n  top: 50%;\n  transform: translateY(-50%);\n  font-size: 11px;\n  font-weight: 800;\n  color: white;\n  text-shadow: 0 0 2px rgba(0, 0, 0, 0.2);\n}\n.member-card[_ngcontent-%COMP%]   .qualified-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 10px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  white-space: nowrap;\n}\n.member-card[_ngcontent-%COMP%]   .qualified-badge.qb-yes[_ngcontent-%COMP%] {\n  background: #EDE9FE;\n  color: #4C1D95;\n  border: 1px solid #C4B5FD;\n}\n.member-card[_ngcontent-%COMP%]   .qualified-badge.qb-no[_ngcontent-%COMP%] {\n  background: #FFF7ED;\n  color: #92400E;\n  border: 1px solid #FED7AA;\n}\n.member-card[_ngcontent-%COMP%]   .card-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  margin-top: 8px;\n}\n.member-card[_ngcontent-%COMP%]   .card-actions[_ngcontent-%COMP%]   .icon-btn[_ngcontent-%COMP%] {\n  flex: 1;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  padding: 8px 0;\n  border-radius: var(--r);\n  font-size: 12px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  color: var(--text-medium);\n}\n.member-card[_ngcontent-%COMP%]   .card-actions[_ngcontent-%COMP%]   .icon-btn[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n  transform: translateY(-1px);\n}\n.member-card[_ngcontent-%COMP%]   .card-actions[_ngcontent-%COMP%]   .icon-btn.danger[_ngcontent-%COMP%]:hover {\n  background: #FEE2E2;\n  color: var(--danger);\n  border-color: var(--danger);\n}\n.empty-state-grid[_ngcontent-%COMP%] {\n  grid-column: 1 / -1;\n  text-align: center;\n  padding: 48px;\n  color: var(--text-muted);\n  font-size: 14px;\n  font-weight: 500;\n}\n.ranking-table-wrap[_ngcontent-%COMP%] {\n  overflow-x: auto;\n  padding: 0 0 8px;\n}\n.ranking-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 13px;\n}\n.ranking-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border-bottom: 2px solid var(--border);\n}\n.ranking-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  padding: 10px 14px;\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  color: var(--text-medium);\n  text-align: left;\n  white-space: nowrap;\n}\n.ranking-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr.rt-row[_ngcontent-%COMP%] {\n  border-bottom: 1px solid var(--border);\n  transition: background var(--t);\n}\n.ranking-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr.rt-row[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n}\n.ranking-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr.rt-row.rt-selected[_ngcontent-%COMP%] {\n  background: #EFF6FF;\n}\n.ranking-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr.rt-row.rt-qualified[_ngcontent-%COMP%] {\n  border-left: 3px solid #7C3AED;\n}\n.ranking-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr.rt-row.rt-top3[_ngcontent-%COMP%] {\n  background: #FFFBEB;\n}\n.ranking-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 10px 14px;\n  vertical-align: middle;\n  color: var(--text-dark);\n}\n.col-check[_ngcontent-%COMP%] {\n  width: 36px;\n}\n.col-rank[_ngcontent-%COMP%] {\n  width: 68px;\n  text-align: center;\n}\n.col-member[_ngcontent-%COMP%] {\n  min-width: 200px;\n}\n.col-specialty[_ngcontent-%COMP%] {\n  min-width: 140px;\n}\n.col-tier[_ngcontent-%COMP%] {\n  min-width: 160px;\n}\n.col-cpd[_ngcontent-%COMP%] {\n  min-width: 140px;\n}\n.col-status[_ngcontent-%COMP%] {\n  width: 90px;\n}\n.col-qualified[_ngcontent-%COMP%] {\n  width: 110px;\n}\n.col-actions[_ngcontent-%COMP%] {\n  width: 96px;\n}\n.rt-rank-num[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  font-weight: 800;\n  color: var(--text-muted);\n  display: block;\n  text-align: center;\n}\n.rt-rank-num.rank-gold[_ngcontent-%COMP%] {\n  color: #D97706;\n}\n.rt-rank-num.rank-silver[_ngcontent-%COMP%] {\n  color: #94A3B8;\n}\n.rt-rank-num.rank-bronze[_ngcontent-%COMP%] {\n  color: #CD7F32;\n}\n.rt-rank-none[_ngcontent-%COMP%] {\n  color: var(--text-muted);\n  font-size: 12px;\n}\n.rt-member-cell[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.rt-name[_ngcontent-%COMP%] {\n  font-weight: 800;\n  color: var(--text-dark);\n  font-size: 13px;\n}\n.rt-email[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-muted);\n  margin-top: 1px;\n}\n.rt-specialty[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.rt-tier-cell[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  flex-wrap: wrap;\n}\n.rt-pts[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--text-medium);\n}\n.rt-cpd-cell[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.rt-cpd-bar[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 80px;\n  height: 8px;\n  background: var(--border);\n  border-radius: 99px;\n  overflow: hidden;\n}\n.rt-cpd-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  border-radius: 99px;\n  transition: width 0.3s ease;\n}\n.rt-cpd-fill.fill-on-track[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #059669,\n      #10B981);\n}\n.rt-cpd-fill.fill-caution[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #D97706,\n      #FBBF24);\n}\n.rt-cpd-fill.fill-at-risk[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #DC2626,\n      #EF4444);\n}\n.rt-cpd-pct[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--text-medium);\n  white-space: nowrap;\n}\n.rt-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n}\n.icon-btn.sm[_ngcontent-%COMP%] {\n  padding: 6px 8px;\n  font-size: 13px;\n  min-width: 28px;\n  justify-content: center;\n}\n.member-avatar.sm[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  flex-shrink: 0;\n}\n.pagination[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  gap: 16px;\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n}\n.pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  padding: 6px 14px;\n  border-radius: 30px;\n  font-size: 12px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n  color: var(--text-dark);\n}\n.pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.pagination[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background: white;\n  color: var(--primary);\n  border: none;\n  padding: 10px 20px;\n  border-radius: 10px;\n  font-weight: 800;\n  font-size: 13px;\n  cursor: pointer;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  box-shadow: var(--shadow-sm);\n}\n.btn-primary[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.btn-primary[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}\n.modal[_ngcontent-%COMP%] {\n  display: none;\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.6);\n  backdrop-filter: blur(4px);\n  align-items: center;\n  justify-content: center;\n  z-index: 1050;\n}\n.modal.show[_ngcontent-%COMP%] {\n  display: flex;\n}\n.modal[_ngcontent-%COMP%]   .modal-dialog[_ngcontent-%COMP%] {\n  width: 90%;\n  max-width: 750px;\n  border-radius: var(--r-xl);\n  box-shadow: var(--shadow-lg);\n  animation: _ngcontent-%COMP%_slideUp 0.25s ease;\n  overflow: hidden;\n  background: var(--card);\n}\n.modal[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%] {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  overflow: hidden;\n}\n.modal[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 18px 24px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n}\n.modal[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 800;\n  margin: 0;\n}\n.modal[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.15);\n  border: none;\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  font-size: 20px;\n  cursor: pointer;\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n}\n.modal[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]:hover {\n  background: var(--danger);\n  transform: rotate(90deg);\n}\n.modal[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%] {\n  padding: 24px;\n  max-height: 70vh;\n  overflow-y: auto;\n  color: var(--text-dark);\n}\n.modal[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%] {\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  background: var(--bg);\n  border-radius: 0 0 var(--r-xl) var(--r-xl);\n}\n.analytics-score-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 24px;\n  align-items: center;\n  margin-bottom: 24px;\n}\n@media (max-width: 600px) {\n  .analytics-score-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n}\n.score-ring[_ngcontent-%COMP%] {\n  width: 110px;\n  height: 110px;\n  border-radius: 50%;\n  border: 8px solid #E2E8E6;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.score-ring.ring-on-track[_ngcontent-%COMP%] {\n  border-color: #10B981;\n}\n.score-ring.ring-caution[_ngcontent-%COMP%] {\n  border-color: #FBBF24;\n}\n.score-ring.ring-at-risk[_ngcontent-%COMP%] {\n  border-color: #EF4444;\n}\n.score-ring[_ngcontent-%COMP%]   .score-pct[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.score-ring[_ngcontent-%COMP%]   .score-label[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  color: var(--text-muted);\n  text-align: center;\n  line-height: 1.3;\n}\n.score-details[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n  flex: 1;\n}\n.score-stat[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 14px;\n  background: var(--bg);\n  border-radius: var(--r);\n  border: 1px solid var(--border);\n}\n.score-stat[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 20px;\n}\n.score-stat[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.score-stat[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.score-stat[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--text-muted);\n}\n.analytics-progress-section[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n.analytics-progress-section[_ngcontent-%COMP%]   .analytics-progress-label[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-medium);\n  margin-bottom: 8px;\n}\n.analytics-progress-section[_ngcontent-%COMP%]   .analytics-progress-bar[_ngcontent-%COMP%] {\n  background: var(--border);\n  border-radius: 30px;\n  height: 14px;\n  position: relative;\n  overflow: hidden;\n}\n.analytics-progress-section[_ngcontent-%COMP%]   .analytics-progress-bar[_ngcontent-%COMP%]   .analytics-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  border-radius: 30px;\n  transition: width 0.5s ease;\n}\n.analytics-progress-section[_ngcontent-%COMP%]   .analytics-progress-bar[_ngcontent-%COMP%]   .analytics-fill.fill-on-track[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #059669,\n      #10B981);\n}\n.analytics-progress-section[_ngcontent-%COMP%]   .analytics-progress-bar[_ngcontent-%COMP%]   .analytics-fill.fill-caution[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #D97706,\n      #FBBF24);\n}\n.analytics-progress-section[_ngcontent-%COMP%]   .analytics-progress-bar[_ngcontent-%COMP%]   .analytics-fill.fill-at-risk[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #DC2626,\n      #EF4444);\n}\n.analytics-progress-section[_ngcontent-%COMP%]   .analytics-progress-ticks[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  font-size: 10px;\n  font-weight: 600;\n  color: var(--text-muted);\n  margin-top: 4px;\n}\n.analytics-rep-section[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #14362D08,\n      #2E7D6B05);\n  border: 1px solid rgba(46, 125, 107, 0.15);\n  border-radius: var(--r-lg);\n  padding: 16px;\n  margin-bottom: 20px;\n}\n.analytics-rep-header[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--primary);\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin-bottom: 14px;\n}\n.analytics-rep-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #D97706;\n}\n.analytics-rep-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 10px;\n  margin-bottom: 14px;\n}\n@media (max-width: 600px) {\n  .analytics-rep-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n.rep-stat-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  padding: 12px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n  text-align: center;\n  box-shadow: var(--shadow-sm);\n}\n.rep-stat-card[_ngcontent-%COMP%]   .rep-stat-icon[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n  line-height: 1;\n}\n.rep-stat-card[_ngcontent-%COMP%]   .rep-stat-val[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 800;\n  color: var(--text-dark);\n  line-height: 1;\n}\n.rep-stat-card[_ngcontent-%COMP%]   .rep-stat-lbl[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 800;\n  color: var(--text-muted);\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n}\n.analytics-qual-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 11px 14px;\n  border-radius: var(--r);\n  font-size: 13px;\n}\n.analytics-qual-banner[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 18px;\n  flex-shrink: 0;\n}\n.analytics-qual-banner[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.analytics-qual-banner[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-weight: 800;\n}\n.analytics-qual-banner[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 11px;\n  opacity: 0.85;\n}\n.analytics-qual-banner.qual-yes[_ngcontent-%COMP%] {\n  background: #EDE9FE;\n  color: #4C1D95;\n  border: 1px solid #C4B5FD;\n}\n.analytics-qual-banner.qual-no[_ngcontent-%COMP%] {\n  background: #FFF7ED;\n  color: #92400E;\n  border: 1px solid #FED7AA;\n}\n.analytics-details-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n}\n@media (max-width: 600px) {\n  .analytics-details-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.detail-item[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--text-muted);\n  text-transform: uppercase;\n  display: block;\n  margin-bottom: 2px;\n}\n.detail-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-dark);\n}\n.btn-primary-modal[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  border: none;\n  padding: 10px 20px;\n  border-radius: 10px;\n  font-weight: 800;\n  font-size: 13px;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  transition: var(--t);\n}\n.btn-primary-modal[_ngcontent-%COMP%]:hover {\n  opacity: 0.9;\n  transform: translateY(-1px);\n}\n.btn-secondary-modal[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-medium);\n  padding: 10px 20px;\n  border-radius: 10px;\n  font-weight: 700;\n  font-size: 13px;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-secondary-modal[_ngcontent-%COMP%]:hover {\n  border-color: var(--accent);\n  color: var(--primary);\n  background: var(--card);\n}\n.health-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 10px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.health-badge.hb-on-track[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.health-badge.hb-caution[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.health-badge.hb-at-risk[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: #991B1B;\n}\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    transform: translateY(30px);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n/*# sourceMappingURL=members.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MembersComponent, [{
    type: Component,
    args: [{ selector: "app-members", standalone: true, imports: [CommonModule, FormsModule, RouterModule, ConfirmDialogComponent], template: `<app-confirm-dialog
  [visible]="showConfirm"
  title="Deactivate Member"
  message="This member will be deactivated and hidden from all listings. Their data is preserved for audit purposes."
  confirmLabel="Deactivate"
  cancelLabel="Keep Member"
  variant="danger"
  icon="bi bi-person-x-fill"
  (confirmed)="confirmDelete()"
  (cancelled)="cancelDelete()">
</app-confirm-dialog>

<div class="members-container">

  <!-- \u{1F4CA} STATS CARDS -->
  <div class="stats-grid">
    <div class="stat-card">
      <div class="stat-icon"><i class="bi bi-people-fill"></i></div>
      <div class="stat-info">
        <span>Total Members</span>
        <h2>{{ stats.totalMembers | number }}</h2>
        <small>Active: {{ stats.activeMembers }}</small>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-icon"><i class="bi bi-person-check-fill"></i></div>
      <div class="stat-info">
        <span>Active Members</span>
        <h2>{{ stats.activeMembers | number }}</h2>
        <small>{{ stats.activePercentage }}% of total</small>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-icon"><i class="bi bi-award-fill"></i></div>
      <div class="stat-info">
        <span>Avg. CPD Completion</span>
        <h2>{{ stats.avgCpdCompletion }}%</h2>
        <small>Target: 100%</small>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-icon"><i class="bi bi-hospital-fill"></i></div>
      <div class="stat-info">
        <span>Specialties</span>
        <h2>{{ stats.specialtyCount }}</h2>
        <small>Diverse fields</small>
      </div>
    </div>
  </div>

  <!-- \u{1F3E5} CPD HEALTH + QUALIFICATION SUMMARY BAR -->
  <div class="health-summary-bar">
    <div class="health-tile on-track" (click)="healthFilter = healthFilter === 'on-track' ? 'all' : 'on-track'; applyFilters()">
      <i class="bi bi-check-circle-fill"></i>
      <div>
        <strong>{{ onTrackCount }}</strong>
        <span>On Track (\u226575%)</span>
      </div>
    </div>
    <div class="health-tile caution" (click)="healthFilter = healthFilter === 'caution' ? 'all' : 'caution'; applyFilters()">
      <i class="bi bi-exclamation-triangle-fill"></i>
      <div>
        <strong>{{ cautionCount }}</strong>
        <span>Caution (50\u201374%)</span>
      </div>
    </div>
    <div class="health-tile at-risk" (click)="healthFilter = healthFilter === 'at-risk' ? 'all' : 'at-risk'; applyFilters()">
      <i class="bi bi-x-circle-fill"></i>
      <div>
        <strong>{{ atRiskCount }}</strong>
        <span>At Risk (&lt;50%)</span>
      </div>
    </div>
    <!-- Qualification tile -->
    <div class="health-tile qualified" (click)="cpdFilter = cpdFilter === 'complete' ? 'all' : 'complete'; statusFilter = 'active'; applyFilters()">
      <i class="bi bi-patch-check-fill"></i>
      <div>
        <strong>{{ qualifiedCount }}</strong>
        <span>Qualified Members</span>
      </div>
    </div>
    <div class="health-tile not-qualified" (click)="cpdFilter = cpdFilter === 'partial' ? 'all' : 'partial'; applyFilters()">
      <i class="bi bi-patch-exclamation-fill"></i>
      <div>
        <strong>{{ unqualifiedCount }}</strong>
        <span>Not Yet Qualified</span>
      </div>
    </div>
  </div>

  <!-- \u{1F50D} SEARCH & FILTERS -->
  <div class="filters-bar">
    <div class="filter-group search-group">
      <i class="bi bi-search"></i>
      <input
        type="text"
        placeholder="Search by name, license, or specialty..."
        [(ngModel)]="searchTerm"
        (input)="applyFilters()"
      />
    </div>
    <div class="filter-group">
      <label>Status</label>
      <select [(ngModel)]="statusFilter" (change)="applyFilters()">
        <option value="all">All</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>
    </div>
    <div class="filter-group">
      <label>Specialty</label>
      <select [(ngModel)]="specialtyFilter" (change)="applyFilters()">
        <option value="all">All Specialties</option>
        <option *ngFor="let spec of distinctSpecialties" [value]="spec">{{ spec }}</option>
      </select>
    </div>
    <div class="filter-group">
      <label>CPD Status</label>
      <select [(ngModel)]="cpdFilter" (change)="applyFilters()">
        <option value="all">All</option>
        <option value="complete">Complete (\u2265100%)</option>
        <option value="partial">Partial (&lt;100%)</option>
      </select>
    </div>
  </div>

  <!-- \u2705 BULK ACTIONS TOOLBAR -->
  <div class="bulk-toolbar" *ngIf="selectedIds.size > 0">
    <div class="bulk-info">
      <i class="bi bi-check2-square"></i>
      <strong>{{ selectedIds.size }}</strong> member(s) selected
    </div>
    <div class="bulk-actions">
      <button class="btn-bulk" (click)="exportCsv('selected')">
        <i class="bi bi-download"></i> Export Selected CSV
      </button>
      <button class="btn-bulk secondary" (click)="clearSelection()">
        <i class="bi bi-x"></i> Clear
      </button>
    </div>
  </div>

  <!-- \u{1F4C7} MEMBERS GRID -->
  <div class="card">
    <div class="card-header">
      <h3><i class="bi bi-people"></i> Member Directory
        <span class="count-badge">{{ filteredMembers.length }}</span>
      </h3>
      <div style="display:flex; gap:10px; align-items:center;">
        <!-- View-mode toggle -->
        <div class="view-toggle">
          <button class="vt-btn" [class.active]="viewMode==='grid'" (click)="viewMode='grid'" title="Card view">
            <i class="bi bi-grid-fill"></i>
          </button>
          <button class="vt-btn" [class.active]="viewMode==='list'" (click)="viewMode='list'" title="Ranking list">
            <i class="bi bi-list-ol"></i>
          </button>
        </div>
        <button class="btn-primary" (click)="exportCsv('filtered')" [disabled]="isExporting">
          <i class="bi bi-download"></i> Export CSV
        </button>
      </div>
    </div>

    <!-- Select All Row -->
    <div class="select-all-row" *ngIf="paginatedMembers.length > 0">
      <label class="checkbox-label">
        <input type="checkbox" [checked]="allPageSelected" (change)="toggleSelectAll()" />
        <span>Select all on this page</span>
      </label>
      <span class="total-label">{{ filteredMembers.length }} total results</span>
    </div>

    <!-- \u2550\u2550\u2550 CARD GRID VIEW \u2550\u2550\u2550 -->
    <div class="members-grid" *ngIf="viewMode === 'grid'">
      <div *ngFor="let member of paginatedMembers"
           class="member-card"
           [class.selected]="selectedIds.has(member.user_id)"
           [class.health-on-track]="getCpdHealthLabel(member) === 'on-track'"
           [class.health-caution]="getCpdHealthLabel(member) === 'caution'"
           [class.health-at-risk]="getCpdHealthLabel(member) === 'at-risk'"
           [class.card-qualified]="isQualified(member)">

        <!-- Selection Checkbox -->
        <div class="card-select">
          <input type="checkbox"
                 [checked]="selectedIds.has(member.user_id)"
                 (change)="toggleSelect(member.user_id)" />
        </div>

        <!-- Card header: Avatar + Name + badges -->
        <div class="card-header-row">
          <div class="member-name">
            <div class="member-avatar" [class.avatar-qualified]="isQualified(member)">
              <img *ngIf="getMemberAvatar(member)"
                   [src]="getMemberAvatar(member)"
                   [alt]="getFullName(member) || 'Avatar'"
                   class="member-avatar-img" />
              <span *ngIf="!getMemberAvatar(member)" class="member-avatar-initials">
                {{ getInitials(member) }}
              </span>
            </div>
            <strong>{{ getFullName(member) }}</strong>
          </div>
          <div style="display:flex; flex-direction:column; align-items:flex-end; gap:4px;">
            <span class="status-badge" [class.active]="member.status === 'active'" [class.inactive]="member.status !== 'active'">
              {{ member.status === 'active' ? 'Active' : 'Inactive' }}
            </span>
            <!-- Qualified badge -->
            <span class="qualified-badge" [class.qb-yes]="isQualified(member)" [class.qb-no]="!isQualified(member)">
              <i class="bi" [class.bi-patch-check-fill]="isQualified(member)" [class.bi-patch-exclamation-fill]="!isQualified(member)"></i>
              {{ isQualified(member) ? 'Qualified' : 'Not Qualified' }}
            </span>
          </div>
        </div>

        <!-- Reputation row: rank + tier + points -->
        <ng-container *ngIf="getMemberRep(member) as rep">
          <div class="card-rep-row">
            <span class="rank-pill">
              <i class="bi bi-trophy-fill"></i> #{{ rep.rank_position }}
            </span>
            <span class="tier-chip"
                  [style.color]="getTierColor(rep.tier)"
                  [style.border-color]="getTierColor(rep.tier)"
                  [style.background]="getTierColor(rep.tier) + '18'">
              {{ rep.tier }}
            </span>
            <span class="pts-chip">{{ rep.total_points }} pts</span>
            <span class="streak-mini" *ngIf="rep.event_streak > 0" title="Current streak">
              \u{1F525} {{ rep.event_streak }}
            </span>
          </div>
        </ng-container>
        <div class="card-rep-row no-rep" *ngIf="!getMemberRep(member)">
          <span class="pts-chip muted">No ranking data</span>
        </div>

        <!-- License & Specialty -->
        <div class="card-detail-row">
          <i class="bi bi-card-list"></i>
          <span>License: {{ member.license_number || '\u2014' }}</span>
        </div>
        <div class="card-detail-row">
          <i class="bi bi-hospital"></i>
          <span>{{ member.specialty || 'General Practice' }}</span>
        </div>

        <!-- CPD Progress Bar -->
        <div class="cpd-section">
          <div class="cpd-label">
            <span>CPD Progress</span>
            <span>{{ member.cpd_points_earned || 0 }} / {{ member.cpd_required || 0 }} units</span>
          </div>
          <div class="progress-bar-container" [class.bar-on-track]="getCpdHealthLabel(member) === 'on-track'"
               [class.bar-caution]="getCpdHealthLabel(member) === 'caution'"
               [class.bar-at-risk]="getCpdHealthLabel(member) === 'at-risk'">
            <div class="progress-fill" [style.width.%]="getCpdPercentage(member)"></div>
            <span>{{ getCpdPercentage(member) }}%</span>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="card-actions">
          <button class="icon-btn" title="View Profile" (click)="viewMember(member)">
            <i class="bi bi-person-lines-fill"></i> Profile
          </button>
          <button class="icon-btn" title="Analytics" (click)="openAnalytics(member)">
            <i class="bi bi-bar-chart-line"></i> Analytics
          </button>
          <button class="icon-btn danger" title="Deactivate" (click)="deleteMember(member.user_id)">
            <i class="bi bi-trash"></i> Deactivate
          </button>
        </div>
      </div>

      <!-- Empty state -->
      <div *ngIf="filteredMembers.length === 0" class="empty-state-grid">
        <i class="bi bi-people" style="font-size:48px; opacity:.3;"></i>
        <p>No members found matching your filters.</p>
      </div>
    </div>

    <!-- \u2550\u2550\u2550 RANKING LIST VIEW \u2550\u2550\u2550 -->
    <div class="ranking-table-wrap" *ngIf="viewMode === 'list'">
      <table class="ranking-table">
        <thead>
          <tr>
            <th class="col-check"><input type="checkbox" [checked]="allPageSelected" (change)="toggleSelectAll()" /></th>
            <th class="col-rank">Rank</th>
            <th class="col-member">Member</th>
            <th class="col-specialty">Specialty</th>
            <th class="col-tier">Tier / Points</th>
            <th class="col-cpd">CPD Progress</th>
            <th class="col-status">Status</th>
            <th class="col-qualified">Qualified</th>
            <th class="col-actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let member of paginatedMembers; let i = index"
              class="rt-row"
              [class.rt-selected]="selectedIds.has(member.user_id)"
              [class.rt-qualified]="isQualified(member)"
              [class.rt-top3]="getMemberRep(member) && getMemberRep(member)!.rank_position <= 3">

            <td class="col-check">
              <input type="checkbox" [checked]="selectedIds.has(member.user_id)" (change)="toggleSelect(member.user_id)" />
            </td>

            <!-- Rank -->
            <td class="col-rank">
              <ng-container *ngIf="getMemberRep(member) as rep; else noRank">
                <span class="rt-rank-num" [class.rank-gold]="rep.rank_position === 1" [class.rank-silver]="rep.rank_position === 2" [class.rank-bronze]="rep.rank_position === 3">
                  {{ rep.rank_position <= 3 ? (rep.rank_position === 1 ? '\u{1F947}' : rep.rank_position === 2 ? '\u{1F948}' : '\u{1F949}') : '#' + rep.rank_position }}
                </span>
              </ng-container>
              <ng-template #noRank><span class="rt-rank-none">\u2014</span></ng-template>
            </td>

            <!-- Member -->
            <td class="col-member">
              <div class="rt-member-cell">
                <div class="member-avatar sm" [class.avatar-qualified]="isQualified(member)">
                  <img *ngIf="getMemberAvatar(member)" [src]="getMemberAvatar(member)" class="member-avatar-img" />
                  <span *ngIf="!getMemberAvatar(member)" class="member-avatar-initials">{{ getInitials(member) }}</span>
                </div>
                <div>
                  <div class="rt-name">{{ getFullName(member) }}</div>
                  <div class="rt-email">{{ member.email }}</div>
                </div>
              </div>
            </td>

            <!-- Specialty -->
            <td class="col-specialty">
              <span class="rt-specialty">{{ member.specialty || 'General Practice' }}</span>
            </td>

            <!-- Tier / Points -->
            <td class="col-tier">
              <ng-container *ngIf="getMemberRep(member) as rep">
                <div class="rt-tier-cell">
                  <span class="tier-chip sm"
                        [style.color]="getTierColor(rep.tier)"
                        [style.border-color]="getTierColor(rep.tier)"
                        [style.background]="getTierColor(rep.tier) + '18'">
                    {{ rep.tier }}
                  </span>
                  <span class="rt-pts">{{ rep.total_points }} pts</span>
                  <span class="streak-mini" *ngIf="rep.event_streak > 0">\u{1F525} {{ rep.event_streak }}</span>
                </div>
              </ng-container>
              <span class="rt-rank-none" *ngIf="!getMemberRep(member)">\u2014</span>
            </td>

            <!-- CPD -->
            <td class="col-cpd">
              <div class="rt-cpd-cell">
                <div class="rt-cpd-bar">
                  <div class="rt-cpd-fill"
                       [style.width.%]="getCpdPercentage(member)"
                       [class.fill-on-track]="getCpdHealthLabel(member) === 'on-track'"
                       [class.fill-caution]="getCpdHealthLabel(member) === 'caution'"
                       [class.fill-at-risk]="getCpdHealthLabel(member) === 'at-risk'">
                  </div>
                </div>
                <span class="rt-cpd-pct">{{ getCpdPercentage(member) }}%</span>
              </div>
            </td>

            <!-- Status -->
            <td class="col-status">
              <span class="status-badge" [class.active]="member.status === 'active'" [class.inactive]="member.status !== 'active'">
                {{ member.status === 'active' ? 'Active' : 'Inactive' }}
              </span>
            </td>

            <!-- Qualified -->
            <td class="col-qualified">
              <span class="qualified-badge" [class.qb-yes]="isQualified(member)" [class.qb-no]="!isQualified(member)">
                <i class="bi" [class.bi-patch-check-fill]="isQualified(member)" [class.bi-patch-exclamation-fill]="!isQualified(member)"></i>
                {{ isQualified(member) ? 'Qualified' : 'Not Yet' }}
              </span>
            </td>

            <!-- Actions -->
            <td class="col-actions">
              <div class="rt-actions">
                <button class="icon-btn sm" title="View Profile" (click)="viewMember(member)">
                  <i class="bi bi-person-lines-fill"></i>
                </button>
                <button class="icon-btn sm" title="Analytics" (click)="openAnalytics(member)">
                  <i class="bi bi-bar-chart-line"></i>
                </button>
                <button class="icon-btn sm danger" title="Deactivate" (click)="deleteMember(member.user_id)">
                  <i class="bi bi-trash"></i>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <div *ngIf="filteredMembers.length === 0" class="empty-state-grid">
        <i class="bi bi-people" style="font-size:48px; opacity:.3;"></i>
        <p>No members found matching your filters.</p>
      </div>
    </div>

    <!-- Pagination -->
    <div class="pagination" *ngIf="totalPages > 1">
      <button [disabled]="currentPage === 1" (click)="changePage(currentPage - 1)">
        \u2190 Previous
      </button>
      <span>Page {{ currentPage }} of {{ totalPages }}</span>
      <button [disabled]="currentPage === totalPages" (click)="changePage(currentPage + 1)">
        Next \u2192
      </button>
    </div>
  </div>
</div>

<!-- \u{1F4CA} ANALYTICS MODAL -->
<div class="modal" [class.show]="showAnalytics" (click)="$event.target === $event.currentTarget && closeAnalytics()">
  <div class="modal-dialog" *ngIf="analyticsTarget">
    <div class="modal-content">
      <div class="modal-header">
        <div style="display:flex; align-items:center; gap:12px;">
          <div class="member-avatar" style="width:44px;height:44px;">
            <img *ngIf="getMemberAvatar(analyticsTarget)" [src]="getMemberAvatar(analyticsTarget)" class="member-avatar-img" />
            <span *ngIf="!getMemberAvatar(analyticsTarget)" class="member-avatar-initials">{{ getInitials(analyticsTarget) }}</span>
          </div>
          <div>
            <h3>{{ getFullName(analyticsTarget) }}</h3>
            <small style="color:#7B9085;">{{ analyticsTarget.specialty || 'General Practice' }} \xB7 License: {{ analyticsTarget.license_number || '\u2014' }}</small>
          </div>
        </div>
        <button class="close-btn" (click)="closeAnalytics()">&times;</button>
      </div>
      <div class="modal-body">
        <!-- CPD Health Score -->
        <div class="analytics-score-row">
          <div class="score-ring"
               [class.ring-on-track]="getCpdHealthLabel(analyticsTarget) === 'on-track'"
               [class.ring-caution]="getCpdHealthLabel(analyticsTarget) === 'caution'"
               [class.ring-at-risk]="getCpdHealthLabel(analyticsTarget) === 'at-risk'">
            <span class="score-pct">{{ analyticsCompliancePct }}%</span>
            <span class="score-label">CPD<br>Health</span>
          </div>
          <div class="score-details">
            <div class="score-stat">
              <i class="bi bi-award"></i>
              <div>
                <strong>{{ analyticsTarget.cpd_points_earned || 0 }}</strong>
                <span>Units Earned</span>
              </div>
            </div>
            <div class="score-stat">
              <i class="bi bi-bullseye"></i>
              <div>
                <strong>{{ analyticsTarget.cpd_required || 45 }}</strong>
                <span>Units Required</span>
              </div>
            </div>
            <div class="score-stat">
              <i class="bi bi-calendar-x"></i>
              <div>
                <strong>{{ analyticsDaysLeft }}</strong>
                <span>Days Until Deadline</span>
              </div>
            </div>
            <div class="score-stat">
              <i class="bi bi-graph-up-arrow"></i>
              <div>
                <strong>{{ (analyticsTarget.cpd_required || 45) - (analyticsTarget.cpd_points_earned || 0) | number:'1.0-0' }}</strong>
                <span>Units Remaining</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Progress bar detail -->
        <div class="analytics-progress-section">
          <div class="analytics-progress-label">
            <span>PRC Cycle Progress (2024 \u2013 2026)</span>
            <span class="health-badge"
                  [class.hb-on-track]="getCpdHealthLabel(analyticsTarget) === 'on-track'"
                  [class.hb-caution]="getCpdHealthLabel(analyticsTarget) === 'caution'"
                  [class.hb-at-risk]="getCpdHealthLabel(analyticsTarget) === 'at-risk'">
              {{ getCpdHealthLabel(analyticsTarget) === 'on-track' ? '\u2705 On Track' : getCpdHealthLabel(analyticsTarget) === 'caution' ? '\u26A0\uFE0F Caution' : '\u{1F6A8} At Risk' }}
            </span>
          </div>
          <div class="analytics-progress-bar">
            <div class="analytics-fill"
                 [style.width.%]="analyticsCompliancePct"
                 [class.fill-on-track]="getCpdHealthLabel(analyticsTarget) === 'on-track'"
                 [class.fill-caution]="getCpdHealthLabel(analyticsTarget) === 'caution'"
                 [class.fill-at-risk]="getCpdHealthLabel(analyticsTarget) === 'at-risk'">
            </div>
          </div>
          <div class="analytics-progress-ticks">
            <span>0</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span>
          </div>
        </div>

        <!-- Reputation / Ranking Section -->
        <div class="analytics-rep-section" *ngIf="getMemberRep(analyticsTarget) as rep">
          <div class="analytics-rep-header">
            <i class="bi bi-trophy-fill"></i> Reputation & Ranking
          </div>
          <div class="analytics-rep-grid">
            <div class="rep-stat-card rank">
              <div class="rep-stat-icon">\u{1F3C6}</div>
              <div class="rep-stat-val">
                {{ rep.rank_position === 1 ? '\u{1F947}' : rep.rank_position === 2 ? '\u{1F948}' : rep.rank_position === 3 ? '\u{1F949}' : '#' + rep.rank_position }}
              </div>
              <div class="rep-stat-lbl">Overall Rank</div>
            </div>
            <div class="rep-stat-card tier">
              <div class="rep-stat-icon" [style.font-size]="'1.1rem'" [style.color]="getTierColor(rep.tier)">\u25C8</div>
              <div class="rep-stat-val" [style.color]="getTierColor(rep.tier)">{{ rep.tier }}</div>
              <div class="rep-stat-lbl">Tier</div>
            </div>
            <div class="rep-stat-card points">
              <div class="rep-stat-icon">\u2B50</div>
              <div class="rep-stat-val">{{ rep.total_points }}</div>
              <div class="rep-stat-lbl">Total Points</div>
            </div>
            <div class="rep-stat-card streak">
              <div class="rep-stat-icon">\u{1F525}</div>
              <div class="rep-stat-val">{{ rep.event_streak }}</div>
              <div class="rep-stat-lbl">Current Streak</div>
            </div>
          </div>
          <!-- Qualification status banner -->
          <div class="analytics-qual-banner" [class.qual-yes]="isQualified(analyticsTarget)" [class.qual-no]="!isQualified(analyticsTarget)">
            <i class="bi" [class.bi-patch-check-fill]="isQualified(analyticsTarget)" [class.bi-patch-exclamation-fill]="!isQualified(analyticsTarget)"></i>
            <div>
              <strong>{{ isQualified(analyticsTarget) ? 'Member is Qualified' : 'Member is Not Yet Qualified' }}</strong>
              <span>{{ isQualified(analyticsTarget) ? 'Active status + CPD requirement met (100%)' : 'Requires active status and full CPD completion (100%)' }}</span>
            </div>
          </div>
        </div>

        <!-- Member Details -->
        <div class="analytics-details-grid">
          <div class="detail-item"><label>Email</label><span>{{ analyticsTarget.email }}</span></div>
          <div class="detail-item"><label>Phone</label><span>{{ analyticsTarget.phone_number || '\u2014' }}</span></div>
          <div class="detail-item"><label>Status</label>
            <span class="status-badge" [class.active]="analyticsTarget.status === 'active'" [class.inactive]="analyticsTarget.status !== 'active'">
              {{ analyticsTarget.status }}
            </span>
          </div>
          <div class="detail-item"><label>Member Since</label><span>{{ analyticsTarget.created_at | date:'mediumDate' }}</span></div>
          <div class="detail-item"><label>Address</label><span>{{ analyticsTarget.address || '\u2014' }}</span></div>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn-secondary-modal" (click)="closeAnalytics()">Close</button>
        <button class="btn-primary-modal" (click)="exportCsv('selected'); selectedIds.add(analyticsTarget!.user_id)">
          <i class="bi bi-download"></i> Export Record
        </button>
      </div>
    </div>
  </div>
</div>
`, styles: ['/* src/app/pages/admin/members/members.css */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.members-container {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (max-width: 1024px) {\n  .members-container {\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 768px) {\n  .members-container {\n    padding: 16px;\n  }\n}\n.hero-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 32px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: var(--r-xl);\n  padding: 24px 32px;\n  color: white;\n}\n.hero-header .hero-text h1 {\n  font-size: 28px;\n  font-weight: 800;\n  margin: 0 0 8px;\n  letter-spacing: -0.3px;\n}\n.hero-header .hero-text p {\n  font-size: 14px;\n  font-weight: 500;\n  margin: 0;\n  opacity: 0.9;\n}\n.hero-header .hero-icon {\n  font-size: 48px;\n  background: rgba(255, 255, 255, 0.15);\n  width: 72px;\n  height: 72px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 60px;\n  backdrop-filter: blur(4px);\n}\n@media (max-width: 768px) {\n  .hero-header {\n    flex-direction: column;\n    text-align: center;\n    gap: 16px;\n    padding: 20px 24px;\n  }\n  .hero-header .hero-text h1 {\n    font-size: 24px;\n  }\n  .hero-header .hero-icon {\n    width: 56px;\n    height: 56px;\n    font-size: 32px;\n  }\n}\n.stats-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 20px;\n  margin-bottom: 28px;\n}\n@media (max-width: 1400px) {\n  .stats-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 768px) {\n  .stats-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.stat-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 18px 20px;\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  cursor: pointer;\n}\n.stat-card:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.stat-card .stat-icon {\n  width: 52px;\n  height: 52px;\n  background: var(--accent-light);\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 24px;\n  color: var(--accent);\n}\n.stat-card .stat-info {\n  flex: 1;\n}\n.stat-card .stat-info span {\n  font-size: 13px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  color: var(--text-medium);\n  display: block;\n  margin-bottom: 4px;\n}\n.stat-card .stat-info h2 {\n  font-size: 30px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n  line-height: 1.2;\n}\n.stat-card .stat-info small {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--text-muted);\n}\n.health-summary-bar {\n  display: flex;\n  gap: 12px;\n  margin-bottom: 20px;\n  flex-wrap: wrap;\n}\n@media (max-width: 768px) {\n  .health-summary-bar {\n    flex-direction: column;\n  }\n}\n.health-tile {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 18px;\n  border-radius: var(--r);\n  cursor: pointer;\n  transition: var(--t);\n  border: 2px solid transparent;\n}\n.health-tile i {\n  font-size: 22px;\n}\n.health-tile div {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.health-tile strong {\n  font-size: 22px;\n  font-weight: 800;\n}\n.health-tile span {\n  font-size: 12px;\n  font-weight: 600;\n  opacity: 0.9;\n}\n.health-tile:hover {\n  transform: translateY(-2px);\n  filter: brightness(1.02);\n}\n.health-tile.on-track {\n  background: #DCFCE7;\n  color: #065F46;\n  border-color: #6EE7B7;\n}\n.health-tile.caution {\n  background: #FEF3C7;\n  color: #92400E;\n  border-color: #FCD34D;\n}\n.health-tile.at-risk {\n  background: #FEE2E2;\n  color: #991B1B;\n  border-color: #FCA5A5;\n}\n.health-tile.info {\n  background: var(--accent-light);\n  color: var(--primary);\n  border-color: transparent;\n  cursor: default;\n}\n.health-tile.qualified {\n  background: #EDE9FE;\n  color: #4C1D95;\n  border-color: #C4B5FD;\n}\n.health-tile.not-qualified {\n  background: #FFF7ED;\n  color: #92400E;\n  border-color: #FED7AA;\n}\n.filters-bar {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 16px 24px;\n  margin-bottom: 24px;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 20px;\n  align-items: flex-end;\n  box-shadow: var(--shadow-sm);\n}\n@media (max-width: 768px) {\n  .filters-bar {\n    flex-direction: column;\n    align-items: stretch;\n  }\n}\n.filters-bar .filter-group {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-width: 160px;\n}\n.filters-bar .filter-group label {\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n}\n.filters-bar .filter-group select,\n.filters-bar .filter-group input {\n  padding: 8px 12px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  background: var(--card);\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n  transition: var(--t);\n  outline: none;\n}\n:is(.filters-bar .filter-group select, .filters-bar .filter-group input):focus {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.filters-bar .search-group {\n  flex: 2;\n  position: relative;\n}\n.filters-bar .search-group i {\n  position: absolute;\n  left: 12px;\n  top: 50%;\n  transform: translateY(-50%);\n  color: var(--text-muted);\n  font-size: 14px;\n  pointer-events: none;\n}\n.filters-bar .search-group input {\n  padding-left: 36px;\n  width: 100%;\n}\n.bulk-toolbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  border-radius: var(--r);\n  padding: 12px 20px;\n  margin-bottom: 16px;\n  animation: slideUp 0.2s ease;\n}\n.bulk-toolbar .bulk-info {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 14px;\n  font-weight: 600;\n}\n.bulk-toolbar .bulk-info i {\n  font-size: 18px;\n}\n.bulk-toolbar .bulk-info strong {\n  font-size: 18px;\n  font-weight: 800;\n}\n.bulk-toolbar .bulk-actions {\n  display: flex;\n  gap: 10px;\n}\n.bulk-toolbar .btn-bulk {\n  background: rgba(255, 255, 255, 0.15);\n  border: 1px solid rgba(255, 255, 255, 0.3);\n  color: white;\n  padding: 8px 16px;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  transition: var(--t);\n}\n.bulk-toolbar .btn-bulk:hover {\n  background: rgba(255, 255, 255, 0.25);\n  transform: translateY(-1px);\n}\n.bulk-toolbar .btn-bulk.secondary {\n  background: rgba(255, 255, 255, 0.05);\n}\n.card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.card:hover {\n  box-shadow: var(--shadow-md);\n}\n.card .card-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 14px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n}\n.card .card-header h3 {\n  font-size: 16px;\n  font-weight: 800;\n  margin: 0;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.card .card-header h3 i {\n  font-size: 18px;\n}\n.select-all-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 10px 24px;\n  border-bottom: 1px solid var(--border);\n  background: var(--bg);\n}\n.select-all-row .checkbox-label {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  color: var(--text-medium);\n}\n.select-all-row .checkbox-label input[type=checkbox] {\n  width: 16px;\n  height: 16px;\n  cursor: pointer;\n  accent-color: var(--accent);\n}\n.select-all-row .total-label {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-muted);\n}\n.count-badge {\n  background: rgba(255, 255, 255, 0.2);\n  border-radius: 30px;\n  padding: 2px 10px;\n  font-size: 12px;\n  font-weight: 700;\n  margin-left: 8px;\n}\n.view-toggle {\n  display: flex;\n  background: rgba(255, 255, 255, 0.15);\n  border: 1px solid rgba(255, 255, 255, 0.25);\n  border-radius: 8px;\n  padding: 3px;\n  gap: 2px;\n}\n.vt-btn {\n  background: transparent;\n  border: none;\n  color: rgba(255, 255, 255, 0.75);\n  width: 30px;\n  height: 30px;\n  border-radius: 6px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 14px;\n  transition: var(--t);\n}\n.vt-btn:hover {\n  background: rgba(255, 255, 255, 0.2);\n  color: white;\n}\n.vt-btn.active {\n  background: rgba(255, 255, 255, 0.3);\n  color: white;\n}\n.members-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));\n  gap: 20px;\n  padding: 24px;\n}\n@media (max-width: 768px) {\n  .members-grid {\n    padding: 16px;\n    grid-template-columns: 1fr;\n  }\n}\n.member-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  padding: 18px;\n  transition: var(--t);\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  position: relative;\n}\n.member-card:hover {\n  transform: translateY(-4px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.member-card.selected {\n  border-color: #2563EB;\n  box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.2);\n}\n.member-card.health-on-track {\n  border-left: 4px solid #16A34A;\n}\n.member-card.health-caution {\n  border-left: 4px solid #D97706;\n}\n.member-card.health-at-risk {\n  border-left: 4px solid #DC2626;\n}\n.member-card.card-qualified {\n  border-left: 4px solid #7C3AED;\n}\n.member-card .card-select {\n  display: flex;\n  justify-content: flex-end;\n  margin-bottom: -8px;\n}\n.member-card .card-select input[type=checkbox] {\n  width: 16px;\n  height: 16px;\n  cursor: pointer;\n  accent-color: var(--accent);\n}\n.member-card .card-header-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.member-card .card-header-row .member-name {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-weight: 800;\n  font-size: 15px;\n  color: var(--text-dark);\n}\n.member-card .card-header-row .member-name .member-avatar {\n  width: 40px;\n  height: 40px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  box-shadow: 0 0 0 2px rgba(20, 54, 45, 0.1);\n}\n.member-card .card-header-row .member-name .member-avatar img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.member-card .card-header-row .member-name .member-avatar .member-avatar-initials {\n  font-size: 14px;\n  font-weight: 800;\n  color: white;\n}\n.member-card .card-header-row .member-name .member-avatar.avatar-qualified {\n  box-shadow: 0 0 0 2px #7C3AED, 0 0 0 4px #EDE9FE;\n}\n.member-card .card-header-row .status-badge {\n  padding: 4px 12px;\n  border-radius: 30px;\n  font-size: 11px;\n  font-weight: 800;\n}\n.member-card .card-header-row .status-badge.active {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.member-card .card-header-row .status-badge.inactive {\n  background: #FEE2E2;\n  color: #991B1B;\n}\n.member-card .card-rep-row {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  flex-wrap: wrap;\n  padding: 6px 0;\n  border-top: 1px solid var(--border);\n  border-bottom: 1px solid var(--border);\n}\n.member-card .card-rep-row.no-rep {\n  opacity: 0.55;\n}\n.member-card .rank-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 11px;\n  font-weight: 800;\n  background: var(--primary);\n  color: white;\n  padding: 3px 9px;\n  border-radius: 100px;\n}\n.member-card .rank-pill i {\n  font-size: 10px;\n  color: #FBBF24;\n}\n.member-card .tier-chip {\n  display: inline-block;\n  font-size: 10px;\n  font-weight: 800;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n  padding: 3px 9px;\n  border-radius: 100px;\n  border: 1px solid;\n}\n.member-card .tier-chip.sm {\n  font-size: 9px;\n  padding: 2px 7px;\n}\n.member-card .pts-chip {\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--text-medium);\n  background: var(--bg);\n  border: 1px solid var(--border);\n  padding: 3px 9px;\n  border-radius: 100px;\n}\n.member-card .pts-chip.muted {\n  color: var(--text-muted);\n}\n.member-card .streak-mini {\n  font-size: 11px;\n  font-weight: 700;\n  color: #EA580C;\n}\n.member-card .card-detail-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n}\n.member-card .card-detail-row i {\n  width: 20px;\n  color: var(--accent);\n  font-size: 14px;\n}\n.member-card .cpd-section {\n  margin-top: 6px;\n}\n.member-card .cpd-section .cpd-label {\n  display: flex;\n  justify-content: space-between;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-medium);\n  margin-bottom: 6px;\n}\n.member-card .cpd-section .cpd-label span:first-child {\n  color: var(--text-muted);\n}\n.member-card .cpd-section .progress-bar-container {\n  background: var(--border);\n  border-radius: 30px;\n  height: 26px;\n  position: relative;\n  overflow: hidden;\n}\n.member-card .cpd-section .progress-bar-container.bar-on-track .progress-fill {\n  background:\n    linear-gradient(\n      90deg,\n      #059669,\n      #10B981);\n}\n.member-card .cpd-section .progress-bar-container.bar-caution .progress-fill {\n  background:\n    linear-gradient(\n      90deg,\n      #D97706,\n      #FBBF24);\n}\n.member-card .cpd-section .progress-bar-container.bar-at-risk .progress-fill {\n  background:\n    linear-gradient(\n      90deg,\n      #DC2626,\n      #EF4444);\n}\n.member-card .cpd-section .progress-bar-container .progress-fill {\n  height: 100%;\n  width: 0%;\n  transition: width 0.3s ease;\n}\n.member-card .cpd-section .progress-bar-container span {\n  position: absolute;\n  left: 10px;\n  top: 50%;\n  transform: translateY(-50%);\n  font-size: 11px;\n  font-weight: 800;\n  color: white;\n  text-shadow: 0 0 2px rgba(0, 0, 0, 0.2);\n}\n.member-card .qualified-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 10px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  white-space: nowrap;\n}\n.member-card .qualified-badge.qb-yes {\n  background: #EDE9FE;\n  color: #4C1D95;\n  border: 1px solid #C4B5FD;\n}\n.member-card .qualified-badge.qb-no {\n  background: #FFF7ED;\n  color: #92400E;\n  border: 1px solid #FED7AA;\n}\n.member-card .card-actions {\n  display: flex;\n  gap: 12px;\n  margin-top: 8px;\n}\n.member-card .card-actions .icon-btn {\n  flex: 1;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  padding: 8px 0;\n  border-radius: var(--r);\n  font-size: 12px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  color: var(--text-medium);\n}\n.member-card .card-actions .icon-btn:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n  transform: translateY(-1px);\n}\n.member-card .card-actions .icon-btn.danger:hover {\n  background: #FEE2E2;\n  color: var(--danger);\n  border-color: var(--danger);\n}\n.empty-state-grid {\n  grid-column: 1 / -1;\n  text-align: center;\n  padding: 48px;\n  color: var(--text-muted);\n  font-size: 14px;\n  font-weight: 500;\n}\n.ranking-table-wrap {\n  overflow-x: auto;\n  padding: 0 0 8px;\n}\n.ranking-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 13px;\n}\n.ranking-table thead tr {\n  background: var(--bg);\n  border-bottom: 2px solid var(--border);\n}\n.ranking-table th {\n  padding: 10px 14px;\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  color: var(--text-medium);\n  text-align: left;\n  white-space: nowrap;\n}\n.ranking-table tbody tr.rt-row {\n  border-bottom: 1px solid var(--border);\n  transition: background var(--t);\n}\n.ranking-table tbody tr.rt-row:hover {\n  background: var(--accent-light);\n}\n.ranking-table tbody tr.rt-row.rt-selected {\n  background: #EFF6FF;\n}\n.ranking-table tbody tr.rt-row.rt-qualified {\n  border-left: 3px solid #7C3AED;\n}\n.ranking-table tbody tr.rt-row.rt-top3 {\n  background: #FFFBEB;\n}\n.ranking-table td {\n  padding: 10px 14px;\n  vertical-align: middle;\n  color: var(--text-dark);\n}\n.col-check {\n  width: 36px;\n}\n.col-rank {\n  width: 68px;\n  text-align: center;\n}\n.col-member {\n  min-width: 200px;\n}\n.col-specialty {\n  min-width: 140px;\n}\n.col-tier {\n  min-width: 160px;\n}\n.col-cpd {\n  min-width: 140px;\n}\n.col-status {\n  width: 90px;\n}\n.col-qualified {\n  width: 110px;\n}\n.col-actions {\n  width: 96px;\n}\n.rt-rank-num {\n  font-size: 1.1rem;\n  font-weight: 800;\n  color: var(--text-muted);\n  display: block;\n  text-align: center;\n}\n.rt-rank-num.rank-gold {\n  color: #D97706;\n}\n.rt-rank-num.rank-silver {\n  color: #94A3B8;\n}\n.rt-rank-num.rank-bronze {\n  color: #CD7F32;\n}\n.rt-rank-none {\n  color: var(--text-muted);\n  font-size: 12px;\n}\n.rt-member-cell {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.rt-name {\n  font-weight: 800;\n  color: var(--text-dark);\n  font-size: 13px;\n}\n.rt-email {\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-muted);\n  margin-top: 1px;\n}\n.rt-specialty {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.rt-tier-cell {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  flex-wrap: wrap;\n}\n.rt-pts {\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--text-medium);\n}\n.rt-cpd-cell {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.rt-cpd-bar {\n  flex: 1;\n  min-width: 80px;\n  height: 8px;\n  background: var(--border);\n  border-radius: 99px;\n  overflow: hidden;\n}\n.rt-cpd-fill {\n  height: 100%;\n  border-radius: 99px;\n  transition: width 0.3s ease;\n}\n.rt-cpd-fill.fill-on-track {\n  background:\n    linear-gradient(\n      90deg,\n      #059669,\n      #10B981);\n}\n.rt-cpd-fill.fill-caution {\n  background:\n    linear-gradient(\n      90deg,\n      #D97706,\n      #FBBF24);\n}\n.rt-cpd-fill.fill-at-risk {\n  background:\n    linear-gradient(\n      90deg,\n      #DC2626,\n      #EF4444);\n}\n.rt-cpd-pct {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--text-medium);\n  white-space: nowrap;\n}\n.rt-actions {\n  display: flex;\n  gap: 6px;\n}\n.icon-btn.sm {\n  padding: 6px 8px;\n  font-size: 13px;\n  min-width: 28px;\n  justify-content: center;\n}\n.member-avatar.sm {\n  width: 32px;\n  height: 32px;\n  flex-shrink: 0;\n}\n.pagination {\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  gap: 16px;\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n}\n.pagination button {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  padding: 6px 14px;\n  border-radius: 30px;\n  font-size: 12px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n  color: var(--text-dark);\n}\n.pagination button:hover:not(:disabled) {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.pagination button:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.pagination span {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.btn-primary {\n  background: white;\n  color: var(--primary);\n  border: none;\n  padding: 10px 20px;\n  border-radius: 10px;\n  font-weight: 800;\n  font-size: 13px;\n  cursor: pointer;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  box-shadow: var(--shadow-sm);\n}\n.btn-primary:hover {\n  background: var(--accent-light);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.btn-primary:active {\n  transform: translateY(0);\n}\n.modal {\n  display: none;\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.6);\n  backdrop-filter: blur(4px);\n  align-items: center;\n  justify-content: center;\n  z-index: 1050;\n}\n.modal.show {\n  display: flex;\n}\n.modal .modal-dialog {\n  width: 90%;\n  max-width: 750px;\n  border-radius: var(--r-xl);\n  box-shadow: var(--shadow-lg);\n  animation: slideUp 0.25s ease;\n  overflow: hidden;\n  background: var(--card);\n}\n.modal .modal-content {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  overflow: hidden;\n}\n.modal .modal-content .modal-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 18px 24px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n}\n.modal .modal-content .modal-header h3 {\n  font-size: 18px;\n  font-weight: 800;\n  margin: 0;\n}\n.modal .modal-content .modal-header .close-btn {\n  background: rgba(255, 255, 255, 0.15);\n  border: none;\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  font-size: 20px;\n  cursor: pointer;\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n}\n.modal .modal-content .modal-header .close-btn:hover {\n  background: var(--danger);\n  transform: rotate(90deg);\n}\n.modal .modal-content .modal-body {\n  padding: 24px;\n  max-height: 70vh;\n  overflow-y: auto;\n  color: var(--text-dark);\n}\n.modal .modal-content .modal-footer {\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  background: var(--bg);\n  border-radius: 0 0 var(--r-xl) var(--r-xl);\n}\n.analytics-score-row {\n  display: flex;\n  gap: 24px;\n  align-items: center;\n  margin-bottom: 24px;\n}\n@media (max-width: 600px) {\n  .analytics-score-row {\n    flex-direction: column;\n  }\n}\n.score-ring {\n  width: 110px;\n  height: 110px;\n  border-radius: 50%;\n  border: 8px solid #E2E8E6;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.score-ring.ring-on-track {\n  border-color: #10B981;\n}\n.score-ring.ring-caution {\n  border-color: #FBBF24;\n}\n.score-ring.ring-at-risk {\n  border-color: #EF4444;\n}\n.score-ring .score-pct {\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.score-ring .score-label {\n  font-size: 10px;\n  font-weight: 700;\n  color: var(--text-muted);\n  text-align: center;\n  line-height: 1.3;\n}\n.score-details {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n  flex: 1;\n}\n.score-stat {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 14px;\n  background: var(--bg);\n  border-radius: var(--r);\n  border: 1px solid var(--border);\n}\n.score-stat i {\n  color: var(--accent);\n  font-size: 20px;\n}\n.score-stat div {\n  display: flex;\n  flex-direction: column;\n}\n.score-stat strong {\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.score-stat span {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--text-muted);\n}\n.analytics-progress-section {\n  margin-bottom: 20px;\n}\n.analytics-progress-section .analytics-progress-label {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-medium);\n  margin-bottom: 8px;\n}\n.analytics-progress-section .analytics-progress-bar {\n  background: var(--border);\n  border-radius: 30px;\n  height: 14px;\n  position: relative;\n  overflow: hidden;\n}\n.analytics-progress-section .analytics-progress-bar .analytics-fill {\n  height: 100%;\n  border-radius: 30px;\n  transition: width 0.5s ease;\n}\n.analytics-progress-section .analytics-progress-bar .analytics-fill.fill-on-track {\n  background:\n    linear-gradient(\n      90deg,\n      #059669,\n      #10B981);\n}\n.analytics-progress-section .analytics-progress-bar .analytics-fill.fill-caution {\n  background:\n    linear-gradient(\n      90deg,\n      #D97706,\n      #FBBF24);\n}\n.analytics-progress-section .analytics-progress-bar .analytics-fill.fill-at-risk {\n  background:\n    linear-gradient(\n      90deg,\n      #DC2626,\n      #EF4444);\n}\n.analytics-progress-section .analytics-progress-ticks {\n  display: flex;\n  justify-content: space-between;\n  font-size: 10px;\n  font-weight: 600;\n  color: var(--text-muted);\n  margin-top: 4px;\n}\n.analytics-rep-section {\n  background:\n    linear-gradient(\n      135deg,\n      #14362D08,\n      #2E7D6B05);\n  border: 1px solid rgba(46, 125, 107, 0.15);\n  border-radius: var(--r-lg);\n  padding: 16px;\n  margin-bottom: 20px;\n}\n.analytics-rep-header {\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--primary);\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin-bottom: 14px;\n}\n.analytics-rep-header i {\n  color: #D97706;\n}\n.analytics-rep-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 10px;\n  margin-bottom: 14px;\n}\n@media (max-width: 600px) {\n  .analytics-rep-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n.rep-stat-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  padding: 12px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n  text-align: center;\n  box-shadow: var(--shadow-sm);\n}\n.rep-stat-card .rep-stat-icon {\n  font-size: 1.3rem;\n  line-height: 1;\n}\n.rep-stat-card .rep-stat-val {\n  font-size: 1.2rem;\n  font-weight: 800;\n  color: var(--text-dark);\n  line-height: 1;\n}\n.rep-stat-card .rep-stat-lbl {\n  font-size: 10px;\n  font-weight: 800;\n  color: var(--text-muted);\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n}\n.analytics-qual-banner {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 11px 14px;\n  border-radius: var(--r);\n  font-size: 13px;\n}\n.analytics-qual-banner i {\n  font-size: 18px;\n  flex-shrink: 0;\n}\n.analytics-qual-banner div {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.analytics-qual-banner strong {\n  font-weight: 800;\n}\n.analytics-qual-banner span {\n  font-size: 11px;\n  opacity: 0.85;\n}\n.analytics-qual-banner.qual-yes {\n  background: #EDE9FE;\n  color: #4C1D95;\n  border: 1px solid #C4B5FD;\n}\n.analytics-qual-banner.qual-no {\n  background: #FFF7ED;\n  color: #92400E;\n  border: 1px solid #FED7AA;\n}\n.analytics-details-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n}\n@media (max-width: 600px) {\n  .analytics-details-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.detail-item label {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--text-muted);\n  text-transform: uppercase;\n  display: block;\n  margin-bottom: 2px;\n}\n.detail-item span {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-dark);\n}\n.btn-primary-modal {\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  border: none;\n  padding: 10px 20px;\n  border-radius: 10px;\n  font-weight: 800;\n  font-size: 13px;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  transition: var(--t);\n}\n.btn-primary-modal:hover {\n  opacity: 0.9;\n  transform: translateY(-1px);\n}\n.btn-secondary-modal {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-medium);\n  padding: 10px 20px;\n  border-radius: 10px;\n  font-weight: 700;\n  font-size: 13px;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-secondary-modal:hover {\n  border-color: var(--accent);\n  color: var(--primary);\n  background: var(--card);\n}\n.health-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-size: 10px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.health-badge.hb-on-track {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.health-badge.hb-caution {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.health-badge.hb-at-risk {\n  background: #FEE2E2;\n  color: #991B1B;\n}\n@keyframes slideUp {\n  from {\n    transform: translateY(30px);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n/*# sourceMappingURL=members.css.map */\n'] }]
  }], () => [{ type: MembersService }, { type: ReputationService }, { type: ToastService }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MembersComponent, { className: "MembersComponent", filePath: "app/pages/admin/members/members.ts", lineNumber: 23 });
})();
export {
  MembersComponent
};
//# sourceMappingURL=chunk-353Y7NHT.js.map
