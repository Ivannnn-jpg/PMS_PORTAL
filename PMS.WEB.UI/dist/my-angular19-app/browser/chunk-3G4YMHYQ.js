import {
  ElectionService
} from "./chunk-BPOXTTNP.js";
import {
  TokenService
} from "./chunk-RLOKVC3F.js";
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
  NgForOf,
  NgIf,
  Pipe,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdefinePipe,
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
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate4
} from "./chunk-NHDL425O.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-YP43Q66R.js";

// src/app/pages/voting/election-history/election-history.component.ts
function ElectionHistoryComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275element(1, "span", 5);
    \u0275\u0275text(2, " Loading past elections\u2026 ");
    \u0275\u0275elementEnd();
  }
}
function ElectionHistoryComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275element(1, "i", 7);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "No past elections found.");
    \u0275\u0275elementEnd()();
  }
}
function ElectionHistoryComponent_div_3_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 18);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const e_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", e_r2.votes_cast, " voters");
  }
}
function ElectionHistoryComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "div", 9)(2, "div", 10);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 11)(5, "span");
    \u0275\u0275element(6, "i", 12);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "date");
    \u0275\u0275pipe(9, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, ElectionHistoryComponent_div_3_span_10_Template, 3, 1, "span", 13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 14)(12, "span", 15);
    \u0275\u0275text(13, "Completed");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 16);
    \u0275\u0275listener("click", function ElectionHistoryComponent_div_3_Template_button_click_14_listener() {
      const e_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.viewResults(e_r2));
    });
    \u0275\u0275text(15, " View Results ");
    \u0275\u0275element(16, "i", 17);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const e_r2 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(e_r2.title);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(8, 4, e_r2.start_date, "MMM d, y"), " \u2013 ", \u0275\u0275pipeBind2(9, 7, e_r2.end_date, "MMM d, y"), "");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", e_r2.votes_cast != null);
  }
}
var ElectionHistoryComponent = class _ElectionHistoryComponent {
  electionService;
  elections = [];
  isLoading = true;
  constructor(electionService) {
    this.electionService = electionService;
  }
  ngOnInit() {
    this.electionService.getHistory().subscribe({
      next: (res) => {
        this.elections = (res.data ?? []).filter((e) => e.status === "closed");
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }
  viewResults(election) {
    this.electionService.getResults(election.id).subscribe({
      next: (res) => {
        const e = res.data;
        const lines = (e.ballot ?? []).map((pos) => {
          const winner = (pos.candidates ?? []).sort((a, b) => b.votes - a.votes)[0];
          return `${pos.name}: ${winner ? winner.name + " (" + winner.votes + " votes)" : "No candidates"}`;
        });
        alert(`Results \u2014 ${e.title}

${lines.join("\n") || "No results yet."}`);
      },
      error: () => alert("Could not load results for this election.")
    });
  }
  static \u0275fac = function ElectionHistoryComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ElectionHistoryComponent)(\u0275\u0275directiveInject(ElectionService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ElectionHistoryComponent, selectors: [["app-election-history"]], decls: 4, vars: 3, consts: [[1, "history-wrap"], ["class", "history-loading", 4, "ngIf"], ["class", "history-empty", 4, "ngIf"], ["class", "history-card", 4, "ngFor", "ngForOf"], [1, "history-loading"], [1, "spinner-sm"], [1, "history-empty"], [1, "bi", "bi-inbox"], [1, "history-card"], [1, "hc-left"], [1, "hc-title"], [1, "hc-meta"], [1, "bi", "bi-calendar3"], [4, "ngIf"], [1, "hc-right"], [1, "hc-badge", "completed"], [1, "btn-ghost", 3, "click"], [1, "bi", "bi-arrow-right"], [1, "bi", "bi-people"]], template: function ElectionHistoryComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275template(1, ElectionHistoryComponent_div_1_Template, 3, 0, "div", 1)(2, ElectionHistoryComponent_div_2_Template, 4, 0, "div", 2)(3, ElectionHistoryComponent_div_3_Template, 17, 10, "div", 3);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading && ctx.elections.length === 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngForOf", ctx.elections);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, DatePipe], styles: ["\n\n.history-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.history-loading[_ngcontent-%COMP%], \n.history-empty[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 32px;\n  color: #7B9085;\n  font-size: 14px;\n}\n.history-empty[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 36px;\n  display: block;\n  margin-bottom: 8px;\n}\n.spinner-sm[_ngcontent-%COMP%] {\n  display: inline-block;\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  border: 2px solid #E2E8E6;\n  border-top-color: #14362D;\n  animation: _ngcontent-%COMP%_spin 0.7s linear infinite;\n  margin-right: 8px;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.history-card[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  background: #fff;\n  border: 1px solid #E2E8E6;\n  border-radius: 14px;\n  padding: 16px 20px;\n  gap: 12px;\n  transition: box-shadow 200ms ease;\n}\n.history-card[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);\n}\n.hc-title[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 600;\n  color: #0F2018;\n  margin-bottom: 4px;\n}\n.hc-meta[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #7B9085;\n  display: flex;\n  gap: 16px;\n  flex-wrap: wrap;\n}\n.hc-meta[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.hc-right[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-shrink: 0;\n}\n.hc-badge[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  padding: 3px 12px;\n  border-radius: 30px;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.hc-badge.completed[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #16A34A;\n}\n.btn-ghost[_ngcontent-%COMP%] {\n  background: none;\n  border: 1px solid #14362D;\n  color: #14362D;\n  padding: 6px 14px;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  transition: 200ms ease;\n}\n.btn-ghost[_ngcontent-%COMP%]:hover {\n  background: #14362D;\n  color: #fff;\n}\n/*# sourceMappingURL=election-history.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ElectionHistoryComponent, [{
    type: Component,
    args: [{ selector: "app-election-history", standalone: true, imports: [CommonModule], template: `
    <div class="history-wrap">
      <div class="history-loading" *ngIf="isLoading">
        <span class="spinner-sm"></span> Loading past elections\u2026
      </div>

      <div class="history-empty" *ngIf="!isLoading && elections.length === 0">
        <i class="bi bi-inbox"></i>
        <p>No past elections found.</p>
      </div>

      <div class="history-card" *ngFor="let e of elections">
        <div class="hc-left">
          <div class="hc-title">{{ e.title }}</div>
          <div class="hc-meta">
            <span><i class="bi bi-calendar3"></i> {{ e.start_date | date:'MMM d, y' }} \u2013 {{ e.end_date | date:'MMM d, y' }}</span>
            <span *ngIf="e.votes_cast != null"><i class="bi bi-people"></i> {{ e.votes_cast }} voters</span>
          </div>
        </div>
        <div class="hc-right">
          <span class="hc-badge completed">Completed</span>
          <button class="btn-ghost" (click)="viewResults(e)">
            View Results <i class="bi bi-arrow-right"></i>
          </button>
        </div>
      </div>
    </div>
  `, styles: ["/* angular:styles/component:scss;9ac276eb3a933da58626c43adf474b4fc1eb72d8f8eccd9cd7f6088a8ea46b0c;C:/Users/Ivan Pineda/OneDrive/Documents/PMS/PMS_CAPSTONE/PMS.WEB.UI/src/app/pages/voting/election-history/election-history.component.ts */\n.history-wrap {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.history-loading,\n.history-empty {\n  text-align: center;\n  padding: 32px;\n  color: #7B9085;\n  font-size: 14px;\n}\n.history-empty i {\n  font-size: 36px;\n  display: block;\n  margin-bottom: 8px;\n}\n.spinner-sm {\n  display: inline-block;\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  border: 2px solid #E2E8E6;\n  border-top-color: #14362D;\n  animation: spin 0.7s linear infinite;\n  margin-right: 8px;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.history-card {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  background: #fff;\n  border: 1px solid #E2E8E6;\n  border-radius: 14px;\n  padding: 16px 20px;\n  gap: 12px;\n  transition: box-shadow 200ms ease;\n}\n.history-card:hover {\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);\n}\n.hc-title {\n  font-size: 15px;\n  font-weight: 600;\n  color: #0F2018;\n  margin-bottom: 4px;\n}\n.hc-meta {\n  font-size: 12px;\n  color: #7B9085;\n  display: flex;\n  gap: 16px;\n  flex-wrap: wrap;\n}\n.hc-meta span {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.hc-right {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-shrink: 0;\n}\n.hc-badge {\n  font-size: 11px;\n  font-weight: 700;\n  padding: 3px 12px;\n  border-radius: 30px;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.hc-badge.completed {\n  background: #DCFCE7;\n  color: #16A34A;\n}\n.btn-ghost {\n  background: none;\n  border: 1px solid #14362D;\n  color: #14362D;\n  padding: 6px 14px;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  transition: 200ms ease;\n}\n.btn-ghost:hover {\n  background: #14362D;\n  color: #fff;\n}\n/*# sourceMappingURL=election-history.component.css.map */\n"] }]
  }], () => [{ type: ElectionService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ElectionHistoryComponent, { className: "ElectionHistoryComponent", filePath: "app/pages/voting/election-history/election-history.component.ts", lineNumber: 80 });
})();

// src/app/pages/voting/voting.component.ts
function VotingComponent_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275element(1, "span", 12);
    \u0275\u0275text(2, " LIVE ELECTION ACTIVE ");
    \u0275\u0275elementEnd();
  }
}
function VotingComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 14)(2, "div", 15);
    \u0275\u0275text(3, "\u{1F5F3}\uFE0F");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "div", 16);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 17);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "date");
    \u0275\u0275pipe(10, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 18)(12, "div", 19);
    \u0275\u0275text(13, "Time Remaining");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 20);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.activeElection.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate4(" Voting period: ", \u0275\u0275pipeBind2(9, 6, ctx_r0.activeElection.start_date, "mediumDate"), " \u2014 ", \u0275\u0275pipeBind2(10, 9, ctx_r0.activeElection.end_date, "mediumDate"), " \xA0\xB7\xA0 ", ctx_r0.votersCount, " eligible voters \xA0\xB7\xA0 ", ctx_r0.turnout, "% turnout so far ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r0.timeRemaining);
  }
}
function VotingComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "div", 22);
    \u0275\u0275text(2, "\u{1F5F3}\uFE0F");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2");
    \u0275\u0275text(4, "No Active Election");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "There is currently no ongoing election. When the PMS Board opens an election, you will be able to cast your vote here.");
    \u0275\u0275elementEnd()();
  }
}
function VotingComponent_ng_container_13_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" Active member \xB7 Dues paid \xB7 ", ctx_r0.currentMember.name, " (", ctx_r0.currentMember.memberId, ") ");
  }
}
function VotingComponent_ng_container_13_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.currentMember.ineligibleReason, " ");
  }
}
function VotingComponent_ng_container_13_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32)(1, "span", 33);
    \u0275\u0275text(2, "\u2713 Vote Cast");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 34);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.currentMember.votedAt);
  }
}
function VotingComponent_ng_container_13_button_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 35);
    \u0275\u0275listener("click", function VotingComponent_ng_container_13_button_11_Template_button_click_0_listener() {
      const t_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.activeTab = t_r3.key);
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", ctx_r0.activeTab === t_r3.key);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3.label, " ");
  }
}
function VotingComponent_ng_container_13_div_12_div_6_div_7_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 58);
  }
}
function VotingComponent_ng_container_13_div_12_div_6_div_7_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 59)(1, "div", 60);
    \u0275\u0275element(2, "div", 61);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 62);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const candidate_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", candidate_r5.votePercent, "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", candidate_r5.votePercent, "%");
  }
}
function VotingComponent_ng_container_13_div_12_div_6_div_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 48);
    \u0275\u0275listener("click", function VotingComponent_ng_container_13_div_12_div_6_div_7_Template_div_click_0_listener() {
      const candidate_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const position_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(!ctx_r0.currentMember.hasVoted && ctx_r0.selectCandidate(position_r6, candidate_r5));
    });
    \u0275\u0275elementStart(1, "div", 49);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 50)(4, "div", 51);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 52);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 53);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 54)(11, "div", 55);
    \u0275\u0275template(12, VotingComponent_ng_container_13_div_12_div_6_div_7_div_12_Template, 1, 0, "div", 56);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(13, VotingComponent_ng_container_13_div_12_div_6_div_7_div_13_Template, 5, 3, "div", 57);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const candidate_r5 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("selected", candidate_r5.isSelected)("voted", ctx_r0.currentMember.hasVoted);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(candidate_r5.initials);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(candidate_r5.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(candidate_r5.specialty);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(candidate_r5.track);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", candidate_r5.isSelected);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", candidate_r5.isSelected);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.currentMember.hasVoted);
  }
}
function VotingComponent_ng_container_13_div_12_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42)(1, "div", 43)(2, "div", 44);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 45);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 46);
    \u0275\u0275template(7, VotingComponent_ng_container_13_div_12_div_6_div_7_Template, 14, 12, "div", 47);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const position_r6 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(position_r6.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Vote for ", position_r6.max_votes, "");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", position_r6.candidates);
  }
}
function VotingComponent_ng_container_13_div_12_div_7_i_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 67);
  }
}
function VotingComponent_ng_container_13_div_12_div_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 63)(1, "button", 64);
    \u0275\u0275listener("click", function VotingComponent_ng_container_13_div_12_div_7_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.submitVote());
    });
    \u0275\u0275template(2, VotingComponent_ng_container_13_div_12_div_7_i_2_Template, 1, 0, "i", 65);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 66);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r0.allPositionsSelected || ctx_r0.isSubmitting);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.isSubmitting);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u{1F5F3}\uFE0F ", ctx_r0.isSubmitting ? "Submitting\u2026" : "Submit Official Vote", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r0.selectedCount, "/", ctx_r0.ballot.length, " positions selected");
  }
}
function VotingComponent_ng_container_13_div_12_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 68)(1, "span", 69);
    \u0275\u0275text(2, "\u2705");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div")(4, "div", 70);
    \u0275\u0275text(5, "Your vote has been recorded.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 71);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("Voted on ", ctx_r0.currentMember.votedAt, ". Results will be announced at the General Assembly.");
  }
}
function VotingComponent_ng_container_13_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "div", 36);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 37);
    \u0275\u0275text(4, "Select one candidate per position. You may not change your vote after submission.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 38);
    \u0275\u0275template(6, VotingComponent_ng_container_13_div_12_div_6_Template, 8, 3, "div", 39);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, VotingComponent_ng_container_13_div_12_div_7_Template, 6, 5, "div", 40)(8, VotingComponent_ng_container_13_div_12_div_8_Template, 8, 1, "div", 41);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u{1F4CB} Official Ballot \u2014 ", ctx_r0.activeElection.title, "");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", ctx_r0.ballot);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.currentMember.hasVoted && ctx_r0.currentMember.isEligible);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.currentMember.hasVoted);
  }
}
function VotingComponent_ng_container_13_div_13_div_13_div_4_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 94);
    \u0275\u0275text(1, "Leading");
    \u0275\u0275elementEnd();
  }
}
function VotingComponent_ng_container_13_div_13_div_13_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 84)(1, "div", 85)(2, "div", 86);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "div", 87);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 88);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, VotingComponent_ng_container_13_div_13_div_13_div_4_span_9_Template, 2, 0, "span", 89);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 90);
    \u0275\u0275element(11, "div", 91);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 92);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 93);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const candidate_r8 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(candidate_r8.initials);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(candidate_r8.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(candidate_r8.specialty);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", candidate_r8.isLeading);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", candidate_r8.votePercent, "%");
    \u0275\u0275classProp("leading", candidate_r8.isLeading);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", candidate_r8.votePercent, "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", candidate_r8.votes, " votes");
  }
}
function VotingComponent_ng_container_13_div_13_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 80)(1, "div", 81);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 82);
    \u0275\u0275template(4, VotingComponent_ng_container_13_div_13_div_13_div_4_Template, 16, 10, "div", 83);
    \u0275\u0275pipe(5, "sortByVote");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const position_r9 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(position_r9.name);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", \u0275\u0275pipeBind1(5, 2, position_r9.candidates));
  }
}
function VotingComponent_ng_container_13_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "div", 36);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 72);
    \u0275\u0275text(4, "Results are updated in real-time as votes are cast.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 73)(6, "span", 74);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 75);
    \u0275\u0275element(9, "div", 76);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 77);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 78);
    \u0275\u0275template(13, VotingComponent_ng_container_13_div_13_div_13_Template, 6, 4, "div", 79);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u{1F4CA} Live Results \u2014 ", ctx_r0.activeElection.title, "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("Voter Turnout: ", ctx_r0.turnout, "%");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r0.turnout, "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r0.votescast, " / ", ctx_r0.votersCount, " votes");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r0.ballot);
  }
}
function VotingComponent_ng_container_13_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "div", 36);
    \u0275\u0275text(2, "\u{1F550} Election History");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "app-election-history");
    \u0275\u0275elementEnd();
  }
}
function VotingComponent_ng_container_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 23)(2, "div", 24);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 25)(5, "div", 26);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, VotingComponent_ng_container_13_div_7_Template, 2, 2, "div", 27)(8, VotingComponent_ng_container_13_div_8_Template, 2, 1, "div", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, VotingComponent_ng_container_13_div_9_Template, 5, 1, "div", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 29);
    \u0275\u0275template(11, VotingComponent_ng_container_13_button_11_Template, 2, 3, "button", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, VotingComponent_ng_container_13_div_12_Template, 9, 4, "div", 10)(13, VotingComponent_ng_container_13_div_13_Template, 14, 7, "div", 10)(14, VotingComponent_ng_container_13_div_14_Template, 4, 0, "div", 10);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.currentMember.isEligible ? "eligible" : "not-eligible");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.currentMember.isEligible ? "\u2705" : "\u274C");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.currentMember.isEligible ? "You are eligible to vote" : "You are NOT eligible to vote", " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.currentMember.isEligible);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.currentMember.isEligible);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.currentMember.hasVoted);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r0.tabs);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.activeTab === "ballot");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.activeTab === "results");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.activeTab === "history");
  }
}
var SortByVotePipe = class _SortByVotePipe {
  transform(candidates) {
    return [...candidates].sort((a, b) => (b.votes ?? 0) - (a.votes ?? 0));
  }
  static \u0275fac = function SortByVotePipe_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SortByVotePipe)();
  };
  static \u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "sortByVote", type: _SortByVotePipe, pure: true });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SortByVotePipe, [{
    type: Pipe,
    args: [{ name: "sortByVote", standalone: true }]
  }], null, null);
})();
var VotingComponent = class _VotingComponent {
  electionService;
  toast;
  tokenService;
  isLoading = true;
  activeTab = "ballot";
  timeRemaining = "\u2014";
  timerInterval;
  tabs = [
    { key: "ballot", label: "\u{1F4CB} Ballot" },
    { key: "results", label: "\u{1F4CA} Live Results" },
    { key: "history", label: "\u{1F550} History" }
  ];
  activeElection = null;
  // ballot enriched with frontend flags
  ballot = [];
  // positions with candidates having isSelected, votePercent, isLeading, initials, etc.
  // Computed properties from activeElection
  get hasLiveElection() {
    return !!this.activeElection;
  }
  get votescast() {
    return this.activeElection?.votes_cast ?? 0;
  }
  get votersCount() {
    return this.activeElection?.total_voters ?? 0;
  }
  get turnout() {
    if (!this.votersCount)
      return 0;
    return Math.round(this.votescast / this.votersCount * 100);
  }
  currentMember = {
    isEligible: true,
    name: "Member",
    memberId: "\u2014",
    hasVoted: false,
    votedAt: null,
    ineligibleReason: ""
  };
  get selectedCount() {
    return this.ballot.filter((p) => p.candidates.some((c) => c.isSelected)).length;
  }
  get allPositionsSelected() {
    return this.ballot.length > 0 && this.selectedCount === this.ballot.length;
  }
  isSubmitting = false;
  constructor(electionService, toast, tokenService) {
    this.electionService = electionService;
    this.toast = toast;
    this.tokenService = tokenService;
  }
  ngOnInit() {
    const user = this.tokenService.getUser();
    if (user) {
      const fullName = [user.first_name, user.middle_name, user.last_name].filter(Boolean).join(" ");
      const memberId = user.user_id ? `PMS-${String(user.user_id).padStart(4, "0")}` : "\u2014";
      this.currentMember = __spreadProps(__spreadValues({}, this.currentMember), {
        name: fullName || user.email || "Member",
        memberId,
        isEligible: user.status === "active",
        ineligibleReason: user.status !== "active" ? "Your membership is not active." : ""
      });
    }
    this.electionService.getActive().subscribe({
      next: (res) => {
        this.activeElection = res.data;
        if (res.data) {
          this.ballot = this.enrichBallot(res.data.ballot ?? []);
          this.startTimer();
          this.currentMember.hasVoted = res.data.has_voted ?? false;
          if (this.currentMember.hasVoted) {
            this.currentMember.votedAt = (/* @__PURE__ */ new Date()).toLocaleString();
          }
        }
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
        this.toast.show("Failed to load election data", "danger");
      }
    });
  }
  ngOnDestroy() {
    if (this.timerInterval)
      clearInterval(this.timerInterval);
  }
  enrichBallot(positions) {
    return positions.map((pos) => __spreadProps(__spreadValues({}, pos), {
      max_votes: pos.max_votes,
      // keep original
      candidates: (pos.candidates || []).map((c) => __spreadProps(__spreadValues({}, c), {
        isSelected: false,
        initials: this.getInitials(c.name),
        specialty: c.specialty || "General Medicine",
        track: c.track || "General Track",
        votePercent: 0,
        isLeading: false
      }))
    }));
  }
  getInitials(name) {
    return name.split(" ").map((n) => n[0]).join("").toUpperCase().substring(0, 2);
  }
  startTimer() {
    if (!this.activeElection)
      return;
    const end = new Date(this.activeElection.end_date);
    end.setHours(23, 59, 59, 999);
    const tick = () => {
      const diff = Math.max(0, end.getTime() - Date.now());
      const h = Math.floor(diff / 36e5);
      const m = Math.floor(diff % 36e5 / 6e4);
      const s = Math.floor(diff % 6e4 / 1e3);
      this.timeRemaining = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    };
    tick();
    this.timerInterval = setInterval(tick, 1e3);
  }
  selectCandidate(position, candidate) {
    if (this.currentMember.hasVoted)
      return;
    position.candidates.forEach((c) => c.isSelected = false);
    candidate.isSelected = true;
  }
  // Called from template to compute real-time vote percentages for results
  updateCandidateStats() {
    for (const position of this.ballot) {
      const totalVotes = position.candidates.reduce((sum, c) => sum + (c.votes ?? 0), 0);
      for (const candidate of position.candidates) {
        candidate.votePercent = totalVotes ? Math.round((candidate.votes ?? 0) / totalVotes * 100) : 0;
        const maxVotes = Math.max(...position.candidates.map((c) => c.votes ?? 0));
        candidate.isLeading = (candidate.votes ?? 0) === maxVotes && maxVotes > 0;
      }
    }
  }
  submitVote() {
    if (!this.allPositionsSelected || !this.activeElection)
      return;
    const votes = this.ballot.map((pos) => {
      const selected = pos.candidates.find((c) => c.isSelected);
      return { position_id: pos.id, candidate_id: selected.id };
    });
    this.isSubmitting = true;
    this.electionService.castVote(this.activeElection.id, { votes }).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.currentMember.hasVoted = true;
        this.currentMember.votedAt = (/* @__PURE__ */ new Date()).toLocaleString();
        if (this.activeElection) {
          this.activeElection.has_voted = true;
          this.activeElection.votes_cast = (this.activeElection.votes_cast ?? 0) + 1;
        }
        this.toast.show("Your vote has been recorded!", "success");
      },
      error: (err) => {
        this.isSubmitting = false;
        this.toast.show(err.error?.message || "Failed to submit vote", "danger");
      }
    });
  }
  static \u0275fac = function VotingComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _VotingComponent)(\u0275\u0275directiveInject(ElectionService), \u0275\u0275directiveInject(ToastService), \u0275\u0275directiveInject(TokenService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VotingComponent, selectors: [["app-voting"]], decls: 14, vars: 4, consts: [[1, "voting-page"], [1, "page-header"], [1, "header-left"], [1, "page-icon"], [1, "bi", "bi-ballot-fill"], [1, "page-title"], [1, "page-subtitle"], ["class", "live-badge", 4, "ngIf"], ["class", "election-banner", 4, "ngIf"], ["class", "no-election-state", 4, "ngIf"], [4, "ngIf"], [1, "live-badge"], [1, "pulse-dot"], [1, "election-banner"], [1, "banner-left"], [1, "banner-icon"], [1, "banner-title"], [1, "banner-meta"], [1, "banner-timer"], [1, "timer-label"], [1, "timer-value"], [1, "no-election-state"], [1, "no-election-icon"], [1, "eligibility-card", 3, "ngClass"], [1, "eligibility-icon"], [1, "eligibility-info"], [1, "eligibility-title"], ["class", "eligibility-sub", 4, "ngIf"], ["class", "vote-status", 4, "ngIf"], [1, "tabs-row"], ["class", "tab-btn", 3, "active", "click", 4, "ngFor", "ngForOf"], [1, "eligibility-sub"], [1, "vote-status"], [1, "voted-badge"], [1, "voted-time"], [1, "tab-btn", 3, "click"], [1, "section-title"], [1, "ballot-note"], [1, "ballot-positions"], ["class", "position-card", 4, "ngFor", "ngForOf"], ["class", "submit-row", 4, "ngIf"], ["class", "voted-message", 4, "ngIf"], [1, "position-card"], [1, "position-header"], [1, "position-name"], [1, "position-note"], [1, "candidates-list"], ["class", "candidate-row", 3, "selected", "voted", "click", 4, "ngFor", "ngForOf"], [1, "candidate-row", 3, "click"], [1, "candidate-avatar"], [1, "candidate-info"], [1, "candidate-name"], [1, "candidate-specialty"], [1, "candidate-track"], [1, "candidate-select"], [1, "radio-outer"], ["class", "radio-inner", 4, "ngIf"], ["class", "live-result", 4, "ngIf"], [1, "radio-inner"], [1, "live-result"], [1, "result-bar-wrap"], [1, "result-bar"], [1, "result-pct"], [1, "submit-row"], [1, "btn-submit-vote", 3, "click", "disabled"], ["class", "bi bi-arrow-repeat spin", 4, "ngIf"], [1, "submit-note"], [1, "bi", "bi-arrow-repeat", "spin"], [1, "voted-message"], [1, "voted-icon"], [1, "voted-title"], [1, "voted-sub"], [1, "results-note"], [1, "results-turnout-bar"], [1, "turnout-label"], [1, "turnout-track"], [1, "turnout-fill"], [1, "turnout-count"], [1, "results-positions"], ["class", "results-position-card", 4, "ngFor", "ngForOf"], [1, "results-position-card"], [1, "results-position-name"], [1, "results-candidates"], ["class", "result-candidate", 4, "ngFor", "ngForOf"], [1, "result-candidate"], [1, "rc-left"], [1, "candidate-avatar", "sm"], [1, "rc-name"], [1, "rc-specialty"], ["class", "leading-badge", 4, "ngIf"], [1, "rc-bar-wrap"], [1, "rc-bar"], [1, "rc-pct"], [1, "rc-votes"], [1, "leading-badge"]], template: function VotingComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div")(6, "h1", 5);
      \u0275\u0275text(7, "Voting / Elections");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p", 6);
      \u0275\u0275text(9, "Live voting and officer election management for PMS members");
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(10, VotingComponent_div_10_Template, 3, 0, "div", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275template(11, VotingComponent_div_11_Template, 16, 12, "div", 8)(12, VotingComponent_div_12_Template, 7, 0, "div", 9)(13, VotingComponent_ng_container_13_Template, 15, 10, "ng-container", 10);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(10);
      \u0275\u0275property("ngIf", ctx.hasLiveElection);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.activeElection);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading && !ctx.activeElection);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading && ctx.activeElection);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DatePipe, SortByVotePipe, ElectionHistoryComponent], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.voting-page[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (min-width: 1600px) {\n  .voting-page[_ngcontent-%COMP%] {\n    padding: 32px 48px;\n  }\n}\n@media (max-width: 768px) {\n  .voting-page[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 28px;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n.page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .page-icon[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 24px;\n  box-shadow: var(--shadow-sm);\n}\n.page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .page-title[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 800;\n  margin: 0 0 2px;\n  color: var(--text-dark);\n}\n.page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   .page-subtitle[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n}\n.page-header[_ngcontent-%COMP%]   .live-badge[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: var(--accent-light);\n  color: var(--primary);\n  font-size: 12px;\n  font-weight: 800;\n  padding: 8px 16px;\n  border-radius: 30px;\n  letter-spacing: 0.5px;\n  box-shadow: var(--shadow-sm);\n}\n.page-header[_ngcontent-%COMP%]   .live-badge[_ngcontent-%COMP%]   .pulse-dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  background: var(--danger);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_pulse 1.5s ease infinite;\n}\n@keyframes _ngcontent-%COMP%_pulse {\n  0%, 100% {\n    opacity: 1;\n    transform: scale(1);\n  }\n  50% {\n    opacity: 0.4;\n    transform: scale(0.8);\n  }\n}\n.election-banner[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-xl);\n  padding: 20px 24px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 24px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.election-banner[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n  transform: translateY(-2px);\n}\n.election-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.election-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-icon[_ngcontent-%COMP%] {\n  font-size: 32px;\n}\n.election-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-title[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 4px;\n}\n.election-banner[_ngcontent-%COMP%]   .banner-left[_ngcontent-%COMP%]   .banner-meta[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.election-banner[_ngcontent-%COMP%]   .banner-timer[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.election-banner[_ngcontent-%COMP%]   .banner-timer[_ngcontent-%COMP%]   .timer-label[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 800;\n  color: var(--text-muted);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  margin-bottom: 4px;\n}\n.election-banner[_ngcontent-%COMP%]   .banner-timer[_ngcontent-%COMP%]   .timer-value[_ngcontent-%COMP%] {\n  font-size: 26px;\n  font-weight: 800;\n  color: var(--primary);\n  font-variant-numeric: tabular-nums;\n}\n@media (max-width: 768px) {\n  .election-banner[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 12px;\n  }\n}\n.eligibility-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  border-radius: var(--r-lg);\n  padding: 18px 24px;\n  margin-bottom: 24px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.eligibility-card.eligible[_ngcontent-%COMP%] {\n  border-left: 4px solid var(--success);\n}\n.eligibility-card.eligible[_ngcontent-%COMP%]   .eligibility-title[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.eligibility-card.not-eligible[_ngcontent-%COMP%] {\n  border-left: 4px solid var(--danger);\n}\n.eligibility-card.not-eligible[_ngcontent-%COMP%]   .eligibility-title[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.eligibility-card[_ngcontent-%COMP%]   .eligibility-icon[_ngcontent-%COMP%] {\n  font-size: 32px;\n  flex-shrink: 0;\n}\n.eligibility-card[_ngcontent-%COMP%]   .eligibility-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.eligibility-card[_ngcontent-%COMP%]   .eligibility-info[_ngcontent-%COMP%]   .eligibility-title[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 800;\n  margin-bottom: 4px;\n}\n.eligibility-card[_ngcontent-%COMP%]   .eligibility-info[_ngcontent-%COMP%]   .eligibility-sub[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.eligibility-card[_ngcontent-%COMP%]   .vote-status[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 4px;\n}\n.eligibility-card[_ngcontent-%COMP%]   .vote-status[_ngcontent-%COMP%]   .voted-badge[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: var(--success);\n  font-size: 12px;\n  font-weight: 800;\n  padding: 4px 12px;\n  border-radius: 30px;\n}\n.eligibility-card[_ngcontent-%COMP%]   .vote-status[_ngcontent-%COMP%]   .voted-time[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--text-muted);\n}\n@media (max-width: 768px) {\n  .eligibility-card[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n    text-align: center;\n  }\n  .eligibility-card[_ngcontent-%COMP%]   .vote-status[_ngcontent-%COMP%] {\n    align-items: center;\n  }\n}\n.tabs-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 2px;\n  border-bottom: 2px solid var(--border);\n  margin-bottom: 24px;\n  overflow-x: auto;\n}\n.tabs-row[_ngcontent-%COMP%]   .tab-btn[_ngcontent-%COMP%] {\n  padding: 10px 22px;\n  background: none;\n  border: none;\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text-muted);\n  cursor: pointer;\n  border-bottom: 2px solid transparent;\n  margin-bottom: -2px;\n  white-space: nowrap;\n  transition: var(--t);\n  border-radius: 8px 8px 0 0;\n}\n.tabs-row[_ngcontent-%COMP%]   .tab-btn[_ngcontent-%COMP%]:hover {\n  color: var(--primary);\n  background: var(--accent-light);\n}\n.tabs-row[_ngcontent-%COMP%]   .tab-btn.active[_ngcontent-%COMP%] {\n  color: var(--primary);\n  border-bottom-color: var(--primary);\n  font-weight: 800;\n}\n.section-title[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 6px;\n}\n.ballot-note[_ngcontent-%COMP%], \n.results-note[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-medium);\n  margin-bottom: 24px;\n}\n.ballot-positions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.position-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.position-card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.position-card[_ngcontent-%COMP%]   .position-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 14px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n}\n.position-card[_ngcontent-%COMP%]   .position-header[_ngcontent-%COMP%]   .position-name[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n}\n.position-card[_ngcontent-%COMP%]   .position-header[_ngcontent-%COMP%]   .position-note[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  opacity: 0.9;\n}\n.position-card[_ngcontent-%COMP%]   .candidates-list[_ngcontent-%COMP%] {\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.candidate-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  padding: 12px 16px;\n  border-radius: var(--r);\n  border: 1px solid var(--border);\n  cursor: pointer;\n  transition: var(--t);\n  min-height: 80px;\n  background: var(--card);\n}\n.candidate-row[_ngcontent-%COMP%]:hover:not(.voted) {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  transform: translateX(2px);\n}\n.candidate-row.selected[_ngcontent-%COMP%] {\n  background: rgba(46, 125, 107, 0.1);\n  border-color: var(--accent);\n}\n.candidate-row.voted[_ngcontent-%COMP%] {\n  cursor: default;\n  opacity: 0.85;\n}\n.candidate-row[_ngcontent-%COMP%]   .candidate-avatar[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  background: var(--accent-light);\n  color: var(--accent);\n  font-weight: 800;\n  font-size: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.candidate-row[_ngcontent-%COMP%]   .candidate-avatar.sm[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  font-size: 12px;\n}\n.candidate-row[_ngcontent-%COMP%]   .candidate-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.candidate-row[_ngcontent-%COMP%]   .candidate-info[_ngcontent-%COMP%]   .candidate-name[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.candidate-row[_ngcontent-%COMP%]   .candidate-info[_ngcontent-%COMP%]   .candidate-specialty[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.candidate-row[_ngcontent-%COMP%]   .candidate-info[_ngcontent-%COMP%]   .candidate-track[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--text-muted);\n  margin-top: 2px;\n}\n.candidate-row[_ngcontent-%COMP%]   .candidate-select[_ngcontent-%COMP%]   .radio-outer[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  border: 2px solid var(--border);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n}\n.candidate-row[_ngcontent-%COMP%]   .candidate-select[_ngcontent-%COMP%]   .radio-outer.active[_ngcontent-%COMP%] {\n  border-color: var(--primary);\n}\n.candidate-row[_ngcontent-%COMP%]   .candidate-select[_ngcontent-%COMP%]   .radio-outer[_ngcontent-%COMP%]   .radio-inner[_ngcontent-%COMP%] {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: var(--primary);\n}\n.candidate-row[_ngcontent-%COMP%]   .live-result[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 140px;\n}\n.candidate-row[_ngcontent-%COMP%]   .live-result[_ngcontent-%COMP%]   .result-bar-wrap[_ngcontent-%COMP%] {\n  flex: 1;\n  background: var(--bg);\n  border-radius: 30px;\n  height: 6px;\n  overflow: hidden;\n}\n.candidate-row[_ngcontent-%COMP%]   .live-result[_ngcontent-%COMP%]   .result-bar-wrap[_ngcontent-%COMP%]   .result-bar[_ngcontent-%COMP%] {\n  height: 100%;\n  background: var(--accent);\n  border-radius: 30px;\n  transition: width 0.4s;\n}\n.candidate-row[_ngcontent-%COMP%]   .live-result[_ngcontent-%COMP%]   .result-pct[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--primary);\n  min-width: 40px;\n  text-align: right;\n}\n@media (max-width: 768px) {\n  .candidate-row[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n  }\n  .candidate-row[_ngcontent-%COMP%]   .live-result[_ngcontent-%COMP%] {\n    width: 100%;\n    justify-content: space-between;\n    margin-top: 8px;\n  }\n}\n.submit-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  margin-top: 32px;\n  padding-top: 24px;\n  border-top: 1px solid var(--border);\n}\n.submit-row[_ngcontent-%COMP%]   .btn-submit-vote[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  border: none;\n  padding: 12px 32px;\n  border-radius: 10px;\n  font-size: 15px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.submit-row[_ngcontent-%COMP%]   .btn-submit-vote[_ngcontent-%COMP%]:not(:disabled):hover {\n  background: var(--primary-hover);\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n}\n.submit-row[_ngcontent-%COMP%]   .btn-submit-vote[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}\n.submit-row[_ngcontent-%COMP%]   .btn-submit-vote[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.submit-row[_ngcontent-%COMP%]   .submit-note[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-muted);\n}\n.voted-message[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  background: #DCFCE7;\n  border-radius: var(--r-lg);\n  padding: 20px 28px;\n  margin-top: 32px;\n  border-left: 4px solid var(--success);\n}\n.voted-message[_ngcontent-%COMP%]   .voted-icon[_ngcontent-%COMP%] {\n  font-size: 32px;\n}\n.voted-message[_ngcontent-%COMP%]   .voted-title[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--success);\n  margin-bottom: 4px;\n}\n.voted-message[_ngcontent-%COMP%]   .voted-sub[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.results-turnout-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-bottom: 28px;\n  flex-wrap: wrap;\n}\n.results-turnout-bar[_ngcontent-%COMP%]   .turnout-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-medium);\n  white-space: nowrap;\n}\n.results-turnout-bar[_ngcontent-%COMP%]   .turnout-track[_ngcontent-%COMP%] {\n  flex: 1;\n  background: var(--border);\n  border-radius: 30px;\n  height: 8px;\n  overflow: hidden;\n}\n.results-turnout-bar[_ngcontent-%COMP%]   .turnout-track[_ngcontent-%COMP%]   .turnout-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      var(--accent),\n      var(--primary));\n  border-radius: 30px;\n  transition: width 0.4s;\n}\n.results-turnout-bar[_ngcontent-%COMP%]   .turnout-count[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--text-muted);\n  white-space: nowrap;\n}\n.results-positions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.results-position-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 20px 24px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.results-position-card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.results-position-card[_ngcontent-%COMP%]   .results-position-name[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 16px;\n  padding-bottom: 8px;\n  border-bottom: 1px solid var(--border);\n}\n.results-position-card[_ngcontent-%COMP%]   .results-candidates[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.result-candidate[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  flex-wrap: wrap;\n}\n.result-candidate[_ngcontent-%COMP%]   .rc-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  width: 260px;\n  min-width: 200px;\n}\n.result-candidate[_ngcontent-%COMP%]   .rc-left[_ngcontent-%COMP%]   .rc-name[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.result-candidate[_ngcontent-%COMP%]   .rc-left[_ngcontent-%COMP%]   .rc-specialty[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.result-candidate[_ngcontent-%COMP%]   .rc-left[_ngcontent-%COMP%]   .leading-badge[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 800;\n  background: #DCFCE7;\n  color: var(--success);\n  padding: 2px 8px;\n  border-radius: 20px;\n  white-space: nowrap;\n}\n.result-candidate[_ngcontent-%COMP%]   .rc-bar-wrap[_ngcontent-%COMP%] {\n  flex: 1;\n  background: var(--border);\n  border-radius: 30px;\n  height: 8px;\n  overflow: hidden;\n}\n.result-candidate[_ngcontent-%COMP%]   .rc-bar-wrap[_ngcontent-%COMP%]   .rc-bar[_ngcontent-%COMP%] {\n  height: 100%;\n  background: rgba(46, 125, 107, 0.4);\n  border-radius: 30px;\n  transition: width 0.5s;\n}\n.result-candidate[_ngcontent-%COMP%]   .rc-bar-wrap[_ngcontent-%COMP%]   .rc-bar.leading[_ngcontent-%COMP%] {\n  background: var(--accent);\n}\n.result-candidate[_ngcontent-%COMP%]   .rc-pct[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-medium);\n  min-width: 50px;\n  text-align: right;\n}\n.result-candidate[_ngcontent-%COMP%]   .rc-votes[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--text-muted);\n  min-width: 70px;\n  text-align: right;\n}\n@media (max-width: 992px) {\n  .result-candidate[_ngcontent-%COMP%]   .rc-left[_ngcontent-%COMP%] {\n    width: 100%;\n    margin-bottom: 8px;\n  }\n  .result-candidate[_ngcontent-%COMP%]   .rc-bar-wrap[_ngcontent-%COMP%] {\n    width: 100%;\n    order: 1;\n  }\n  .result-candidate[_ngcontent-%COMP%]   .rc-pct[_ngcontent-%COMP%], \n   .result-candidate[_ngcontent-%COMP%]   .rc-votes[_ngcontent-%COMP%] {\n    margin-top: 4px;\n    text-align: left;\n  }\n}\n.no-election-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 64px 24px;\n  background: var(--card);\n  border-radius: var(--r-xl);\n  border: 1px solid var(--border);\n  margin-top: 24px;\n  box-shadow: var(--shadow-sm);\n}\n.no-election-state[_ngcontent-%COMP%]   .no-election-icon[_ngcontent-%COMP%] {\n  font-size: 64px;\n  margin-bottom: 16px;\n}\n.no-election-state[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 8px;\n}\n.no-election-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--text-medium);\n  font-size: 0.95rem;\n  max-width: 420px;\n  margin: 0 auto;\n  line-height: 1.6;\n}\n@media (max-width: 768px) {\n  .results-turnout-bar[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .results-turnout-bar[_ngcontent-%COMP%]   .turnout-label[_ngcontent-%COMP%], \n   .results-turnout-bar[_ngcontent-%COMP%]   .turnout-count[_ngcontent-%COMP%] {\n    text-align: center;\n  }\n}\n/*# sourceMappingURL=voting.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VotingComponent, [{
    type: Component,
    args: [{ selector: "app-voting", standalone: true, imports: [CommonModule, SortByVotePipe, ElectionHistoryComponent], template: `<div class="voting-page">\r
  <!-- Header -->\r
  <div class="page-header">\r
    <div class="header-left">\r
      <div class="page-icon"><i class="bi bi-ballot-fill"></i></div>\r
      <div>\r
        <h1 class="page-title">Voting / Elections</h1>\r
        <p class="page-subtitle">Live voting and officer election management for PMS members</p>\r
      </div>\r
    </div>\r
    <div class="live-badge" *ngIf="hasLiveElection">\r
      <span class="pulse-dot"></span> LIVE ELECTION ACTIVE\r
    </div>\r
  </div>\r
\r
  <!-- Active Election Banner -->\r
  <div class="election-banner" *ngIf="activeElection">\r
    <div class="banner-left">\r
      <div class="banner-icon">\u{1F5F3}\uFE0F</div>\r
      <div>\r
        <div class="banner-title">{{ activeElection.title }}</div>\r
        <div class="banner-meta">\r
          Voting period: {{ activeElection.start_date | date:'mediumDate' }} \u2014 {{ activeElection.end_date | date:'mediumDate' }}\r
          &nbsp;\xB7&nbsp; {{ votersCount }} eligible voters\r
          &nbsp;\xB7&nbsp; {{ turnout }}% turnout so far\r
        </div>\r
      </div>\r
    </div>\r
    <div class="banner-timer">\r
      <div class="timer-label">Time Remaining</div>\r
      <div class="timer-value">{{ timeRemaining }}</div>\r
    </div>\r
  </div>\r
\r
  <!-- No Active Election -->\r
  <div class="no-election-state" *ngIf="!isLoading && !activeElection">\r
    <div class="no-election-icon">\u{1F5F3}\uFE0F</div>\r
    <h2>No Active Election</h2>\r
    <p>There is currently no ongoing election. When the PMS Board opens an election, you will be able to cast your vote here.</p>\r
  </div>\r
\r
  <ng-container *ngIf="!isLoading && activeElection">\r
    <!-- Voter Eligibility Check -->\r
    <div class="eligibility-card" [ngClass]="currentMember.isEligible ? 'eligible' : 'not-eligible'">\r
      <div class="eligibility-icon">{{ currentMember.isEligible ? '\u2705' : '\u274C' }}</div>\r
      <div class="eligibility-info">\r
        <div class="eligibility-title">\r
          {{ currentMember.isEligible ? 'You are eligible to vote' : 'You are NOT eligible to vote' }}\r
        </div>\r
        <div class="eligibility-sub" *ngIf="currentMember.isEligible">\r
          Active member \xB7 Dues paid \xB7 {{ currentMember.name }} ({{ currentMember.memberId }})\r
        </div>\r
        <div class="eligibility-sub" *ngIf="!currentMember.isEligible">\r
          {{ currentMember.ineligibleReason }}\r
        </div>\r
      </div>\r
      <div class="vote-status" *ngIf="currentMember.hasVoted">\r
        <span class="voted-badge">\u2713 Vote Cast</span>\r
        <span class="voted-time">{{ currentMember.votedAt }}</span>\r
      </div>\r
    </div>\r
\r
    <!-- Tabs -->\r
    <div class="tabs-row">\r
      <button *ngFor="let t of tabs" class="tab-btn" [class.active]="activeTab === t.key" (click)="activeTab = t.key">\r
        {{ t.label }}\r
      </button>\r
    </div>\r
\r
    <!-- Ballot View -->\r
    <div *ngIf="activeTab === 'ballot'">\r
      <div class="section-title">\u{1F4CB} Official Ballot \u2014 {{ activeElection.title }}</div>\r
      <div class="ballot-note">Select one candidate per position. You may not change your vote after submission.</div>\r
\r
      <div class="ballot-positions">\r
        <div class="position-card" *ngFor="let position of ballot">\r
          <div class="position-header">\r
            <div class="position-name">{{ position.name }}</div>\r
            <div class="position-note">Vote for {{ position.max_votes }}</div>\r
          </div>\r
          <div class="candidates-list">\r
            <div class="candidate-row"\r
                 *ngFor="let candidate of position.candidates"\r
                 [class.selected]="candidate.isSelected"\r
                 [class.voted]="currentMember.hasVoted"\r
                 (click)="!currentMember.hasVoted && selectCandidate(position, candidate)">\r
              <div class="candidate-avatar">{{ candidate.initials }}</div>\r
              <div class="candidate-info">\r
                <div class="candidate-name">{{ candidate.name }}</div>\r
                <div class="candidate-specialty">{{ candidate.specialty }}</div>\r
                <div class="candidate-track">{{ candidate.track }}</div>\r
              </div>\r
              <div class="candidate-select">\r
                <div class="radio-outer" [class.active]="candidate.isSelected">\r
                  <div class="radio-inner" *ngIf="candidate.isSelected"></div>\r
                </div>\r
              </div>\r
              <div class="live-result" *ngIf="currentMember.hasVoted">\r
                <div class="result-bar-wrap">\r
                  <div class="result-bar" [style.width.%]="candidate.votePercent"></div>\r
                </div>\r
                <span class="result-pct">{{ candidate.votePercent }}%</span>\r
              </div>\r
            </div>\r
          </div>\r
        </div>\r
      </div>\r
\r
      <!-- Submit Button -->\r
      <div class="submit-row" *ngIf="!currentMember.hasVoted && currentMember.isEligible">\r
        <button class="btn-submit-vote" [disabled]="!allPositionsSelected || isSubmitting" (click)="submitVote()">\r
          <i class="bi bi-arrow-repeat spin" *ngIf="isSubmitting"></i>\r
          \u{1F5F3}\uFE0F {{ isSubmitting ? 'Submitting\u2026' : 'Submit Official Vote' }}\r
        </button>\r
        <span class="submit-note">{{ selectedCount }}/{{ ballot.length }} positions selected</span>\r
      </div>\r
\r
      <!-- Already voted -->\r
      <div class="voted-message" *ngIf="currentMember.hasVoted">\r
        <span class="voted-icon">\u2705</span>\r
        <div>\r
          <div class="voted-title">Your vote has been recorded.</div>\r
          <div class="voted-sub">Voted on {{ currentMember.votedAt }}. Results will be announced at the General Assembly.</div>\r
        </div>\r
      </div>\r
    </div>\r
\r
    <!-- Results View -->\r
    <div *ngIf="activeTab === 'results'">\r
      <div class="section-title">\u{1F4CA} Live Results \u2014 {{ activeElection.title }}</div>\r
      <div class="results-note">Results are updated in real-time as votes are cast.</div>\r
      <div class="results-turnout-bar">\r
        <span class="turnout-label">Voter Turnout: {{ turnout }}%</span>\r
        <div class="turnout-track">\r
          <div class="turnout-fill" [style.width.%]="turnout"></div>\r
        </div>\r
        <span class="turnout-count">{{ votescast }} / {{ votersCount }} votes</span>\r
      </div>\r
\r
      <div class="results-positions">\r
        <div class="results-position-card" *ngFor="let position of ballot">\r
          <div class="results-position-name">{{ position.name }}</div>\r
          <div class="results-candidates">\r
            <div class="result-candidate" *ngFor="let candidate of position.candidates | sortByVote">\r
              <div class="rc-left">\r
                <div class="candidate-avatar sm">{{ candidate.initials }}</div>\r
                <div>\r
                  <div class="rc-name">{{ candidate.name }}</div>\r
                  <div class="rc-specialty">{{ candidate.specialty }}</div>\r
                </div>\r
                <span class="leading-badge" *ngIf="candidate.isLeading">Leading</span>\r
              </div>\r
              <div class="rc-bar-wrap">\r
                <div class="rc-bar" [style.width.%]="candidate.votePercent" [class.leading]="candidate.isLeading"></div>\r
              </div>\r
              <span class="rc-pct">{{ candidate.votePercent }}%</span>\r
              <span class="rc-votes">{{ candidate.votes }} votes</span>\r
            </div>\r
          </div>\r
        </div>\r
      </div>\r
    </div>\r
\r
    <!-- History View -->\r
    <div *ngIf="activeTab === 'history'">\r
      <div class="section-title">\u{1F550} Election History</div>\r
      <app-election-history></app-election-history>\r
    </div>\r
  </ng-container>\r
</div>`, styles: ['/* src/app/pages/voting/voting.component.scss */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.voting-page {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (min-width: 1600px) {\n  .voting-page {\n    padding: 32px 48px;\n  }\n}\n@media (max-width: 768px) {\n  .voting-page {\n    padding: 16px;\n  }\n}\n.page-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 28px;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n.page-header .header-left {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.page-header .header-left .page-icon {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 24px;\n  box-shadow: var(--shadow-sm);\n}\n.page-header .header-left .page-title {\n  font-size: 24px;\n  font-weight: 800;\n  margin: 0 0 2px;\n  color: var(--text-dark);\n}\n.page-header .header-left .page-subtitle {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n}\n.page-header .live-badge {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: var(--accent-light);\n  color: var(--primary);\n  font-size: 12px;\n  font-weight: 800;\n  padding: 8px 16px;\n  border-radius: 30px;\n  letter-spacing: 0.5px;\n  box-shadow: var(--shadow-sm);\n}\n.page-header .live-badge .pulse-dot {\n  width: 8px;\n  height: 8px;\n  background: var(--danger);\n  border-radius: 50%;\n  animation: pulse 1.5s ease infinite;\n}\n@keyframes pulse {\n  0%, 100% {\n    opacity: 1;\n    transform: scale(1);\n  }\n  50% {\n    opacity: 0.4;\n    transform: scale(0.8);\n  }\n}\n.election-banner {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-xl);\n  padding: 20px 24px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 24px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.election-banner:hover {\n  box-shadow: var(--shadow-md);\n  transform: translateY(-2px);\n}\n.election-banner .banner-left {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.election-banner .banner-left .banner-icon {\n  font-size: 32px;\n}\n.election-banner .banner-left .banner-title {\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 4px;\n}\n.election-banner .banner-left .banner-meta {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.election-banner .banner-timer {\n  text-align: right;\n}\n.election-banner .banner-timer .timer-label {\n  font-size: 10px;\n  font-weight: 800;\n  color: var(--text-muted);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  margin-bottom: 4px;\n}\n.election-banner .banner-timer .timer-value {\n  font-size: 26px;\n  font-weight: 800;\n  color: var(--primary);\n  font-variant-numeric: tabular-nums;\n}\n@media (max-width: 768px) {\n  .election-banner {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 12px;\n  }\n}\n.eligibility-card {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  border-radius: var(--r-lg);\n  padding: 18px 24px;\n  margin-bottom: 24px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.eligibility-card.eligible {\n  border-left: 4px solid var(--success);\n}\n.eligibility-card.eligible .eligibility-title {\n  color: var(--success);\n}\n.eligibility-card.not-eligible {\n  border-left: 4px solid var(--danger);\n}\n.eligibility-card.not-eligible .eligibility-title {\n  color: var(--danger);\n}\n.eligibility-card .eligibility-icon {\n  font-size: 32px;\n  flex-shrink: 0;\n}\n.eligibility-card .eligibility-info {\n  flex: 1;\n}\n.eligibility-card .eligibility-info .eligibility-title {\n  font-size: 15px;\n  font-weight: 800;\n  margin-bottom: 4px;\n}\n.eligibility-card .eligibility-info .eligibility-sub {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.eligibility-card .vote-status {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 4px;\n}\n.eligibility-card .vote-status .voted-badge {\n  background: #DCFCE7;\n  color: var(--success);\n  font-size: 12px;\n  font-weight: 800;\n  padding: 4px 12px;\n  border-radius: 30px;\n}\n.eligibility-card .vote-status .voted-time {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--text-muted);\n}\n@media (max-width: 768px) {\n  .eligibility-card {\n    flex-direction: column;\n    align-items: flex-start;\n    text-align: center;\n  }\n  .eligibility-card .vote-status {\n    align-items: center;\n  }\n}\n.tabs-row {\n  display: flex;\n  gap: 2px;\n  border-bottom: 2px solid var(--border);\n  margin-bottom: 24px;\n  overflow-x: auto;\n}\n.tabs-row .tab-btn {\n  padding: 10px 22px;\n  background: none;\n  border: none;\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text-muted);\n  cursor: pointer;\n  border-bottom: 2px solid transparent;\n  margin-bottom: -2px;\n  white-space: nowrap;\n  transition: var(--t);\n  border-radius: 8px 8px 0 0;\n}\n.tabs-row .tab-btn:hover {\n  color: var(--primary);\n  background: var(--accent-light);\n}\n.tabs-row .tab-btn.active {\n  color: var(--primary);\n  border-bottom-color: var(--primary);\n  font-weight: 800;\n}\n.section-title {\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 6px;\n}\n.ballot-note,\n.results-note {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-medium);\n  margin-bottom: 24px;\n}\n.ballot-positions {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.position-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.position-card:hover {\n  box-shadow: var(--shadow-md);\n}\n.position-card .position-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 14px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n}\n.position-card .position-header .position-name {\n  font-size: 16px;\n  font-weight: 800;\n}\n.position-card .position-header .position-note {\n  font-size: 11px;\n  font-weight: 700;\n  opacity: 0.9;\n}\n.position-card .candidates-list {\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.candidate-row {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  padding: 12px 16px;\n  border-radius: var(--r);\n  border: 1px solid var(--border);\n  cursor: pointer;\n  transition: var(--t);\n  min-height: 80px;\n  background: var(--card);\n}\n.candidate-row:hover:not(.voted) {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  transform: translateX(2px);\n}\n.candidate-row.selected {\n  background: rgba(46, 125, 107, 0.1);\n  border-color: var(--accent);\n}\n.candidate-row.voted {\n  cursor: default;\n  opacity: 0.85;\n}\n.candidate-row .candidate-avatar {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  background: var(--accent-light);\n  color: var(--accent);\n  font-weight: 800;\n  font-size: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.candidate-row .candidate-avatar.sm {\n  width: 36px;\n  height: 36px;\n  font-size: 12px;\n}\n.candidate-row .candidate-info {\n  flex: 1;\n}\n.candidate-row .candidate-info .candidate-name {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.candidate-row .candidate-info .candidate-specialty {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.candidate-row .candidate-info .candidate-track {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--text-muted);\n  margin-top: 2px;\n}\n.candidate-row .candidate-select .radio-outer {\n  width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  border: 2px solid var(--border);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n}\n.candidate-row .candidate-select .radio-outer.active {\n  border-color: var(--primary);\n}\n.candidate-row .candidate-select .radio-outer .radio-inner {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: var(--primary);\n}\n.candidate-row .live-result {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 140px;\n}\n.candidate-row .live-result .result-bar-wrap {\n  flex: 1;\n  background: var(--bg);\n  border-radius: 30px;\n  height: 6px;\n  overflow: hidden;\n}\n.candidate-row .live-result .result-bar-wrap .result-bar {\n  height: 100%;\n  background: var(--accent);\n  border-radius: 30px;\n  transition: width 0.4s;\n}\n.candidate-row .live-result .result-pct {\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--primary);\n  min-width: 40px;\n  text-align: right;\n}\n@media (max-width: 768px) {\n  .candidate-row {\n    flex-wrap: wrap;\n  }\n  .candidate-row .live-result {\n    width: 100%;\n    justify-content: space-between;\n    margin-top: 8px;\n  }\n}\n.submit-row {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  margin-top: 32px;\n  padding-top: 24px;\n  border-top: 1px solid var(--border);\n}\n.submit-row .btn-submit-vote {\n  background: var(--primary);\n  color: white;\n  border: none;\n  padding: 12px 32px;\n  border-radius: 10px;\n  font-size: 15px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.submit-row .btn-submit-vote:not(:disabled):hover {\n  background: var(--primary-hover);\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n}\n.submit-row .btn-submit-vote:active {\n  transform: translateY(0);\n}\n.submit-row .btn-submit-vote:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.submit-row .submit-note {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-muted);\n}\n.voted-message {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  background: #DCFCE7;\n  border-radius: var(--r-lg);\n  padding: 20px 28px;\n  margin-top: 32px;\n  border-left: 4px solid var(--success);\n}\n.voted-message .voted-icon {\n  font-size: 32px;\n}\n.voted-message .voted-title {\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--success);\n  margin-bottom: 4px;\n}\n.voted-message .voted-sub {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.results-turnout-bar {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-bottom: 28px;\n  flex-wrap: wrap;\n}\n.results-turnout-bar .turnout-label {\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-medium);\n  white-space: nowrap;\n}\n.results-turnout-bar .turnout-track {\n  flex: 1;\n  background: var(--border);\n  border-radius: 30px;\n  height: 8px;\n  overflow: hidden;\n}\n.results-turnout-bar .turnout-track .turnout-fill {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      var(--accent),\n      var(--primary));\n  border-radius: 30px;\n  transition: width 0.4s;\n}\n.results-turnout-bar .turnout-count {\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--text-muted);\n  white-space: nowrap;\n}\n.results-positions {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.results-position-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 20px 24px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.results-position-card:hover {\n  box-shadow: var(--shadow-md);\n}\n.results-position-card .results-position-name {\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 16px;\n  padding-bottom: 8px;\n  border-bottom: 1px solid var(--border);\n}\n.results-position-card .results-candidates {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.result-candidate {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  flex-wrap: wrap;\n}\n.result-candidate .rc-left {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  width: 260px;\n  min-width: 200px;\n}\n.result-candidate .rc-left .rc-name {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.result-candidate .rc-left .rc-specialty {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.result-candidate .rc-left .leading-badge {\n  font-size: 10px;\n  font-weight: 800;\n  background: #DCFCE7;\n  color: var(--success);\n  padding: 2px 8px;\n  border-radius: 20px;\n  white-space: nowrap;\n}\n.result-candidate .rc-bar-wrap {\n  flex: 1;\n  background: var(--border);\n  border-radius: 30px;\n  height: 8px;\n  overflow: hidden;\n}\n.result-candidate .rc-bar-wrap .rc-bar {\n  height: 100%;\n  background: rgba(46, 125, 107, 0.4);\n  border-radius: 30px;\n  transition: width 0.5s;\n}\n.result-candidate .rc-bar-wrap .rc-bar.leading {\n  background: var(--accent);\n}\n.result-candidate .rc-pct {\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-medium);\n  min-width: 50px;\n  text-align: right;\n}\n.result-candidate .rc-votes {\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--text-muted);\n  min-width: 70px;\n  text-align: right;\n}\n@media (max-width: 992px) {\n  .result-candidate .rc-left {\n    width: 100%;\n    margin-bottom: 8px;\n  }\n  .result-candidate .rc-bar-wrap {\n    width: 100%;\n    order: 1;\n  }\n  .result-candidate .rc-pct,\n  .result-candidate .rc-votes {\n    margin-top: 4px;\n    text-align: left;\n  }\n}\n.no-election-state {\n  text-align: center;\n  padding: 64px 24px;\n  background: var(--card);\n  border-radius: var(--r-xl);\n  border: 1px solid var(--border);\n  margin-top: 24px;\n  box-shadow: var(--shadow-sm);\n}\n.no-election-state .no-election-icon {\n  font-size: 64px;\n  margin-bottom: 16px;\n}\n.no-election-state h2 {\n  font-size: 1.5rem;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 8px;\n}\n.no-election-state p {\n  font-weight: 600;\n  color: var(--text-medium);\n  font-size: 0.95rem;\n  max-width: 420px;\n  margin: 0 auto;\n  line-height: 1.6;\n}\n@media (max-width: 768px) {\n  .results-turnout-bar {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .results-turnout-bar .turnout-label,\n  .results-turnout-bar .turnout-count {\n    text-align: center;\n  }\n}\n/*# sourceMappingURL=voting.component.css.map */\n'] }]
  }], () => [{ type: ElectionService }, { type: ToastService }, { type: TokenService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VotingComponent, { className: "VotingComponent", filePath: "app/pages/voting/voting.component.ts", lineNumber: 22 });
})();
export {
  SortByVotePipe,
  VotingComponent
};
//# sourceMappingURL=chunk-3G4YMHYQ.js.map
