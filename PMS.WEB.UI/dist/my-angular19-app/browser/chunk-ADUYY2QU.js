import {
  CommonModule,
  Component,
  NgClass,
  NgForOf,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-NHDL425O.js";
import "./chunk-YP43Q66R.js";

// src/app/pages/board-directors/board-directors.component.ts
function BoardDirectorsComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "div", 13);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 14)(4, "div", 15);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 16);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 17);
    \u0275\u0275element(9, "i", 18);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "span", 19);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const m_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", m_r1.color);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r1.initials);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(m_r1.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r1.position);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", m_r1.specialty, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Since ", m_r1.since, "");
  }
}
function BoardDirectorsComponent_div_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "div", 13);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 14)(4, "div", 15);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 16);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 17);
    \u0275\u0275element(9, "i", 18);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "span", 19);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const m_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", m_r2.color);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r2.initials);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(m_r2.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r2.position);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", m_r2.specialty, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Since ", m_r2.since, "");
  }
}
var BoardDirectorsComponent = class _BoardDirectorsComponent {
  officers = [
    { name: "Dr. Jose R. Santos", position: "President", specialty: "Internal Medicine", initials: "JS", color: "green", since: 2023 },
    { name: "Dr. Maria L. Reyes", position: "Vice President", specialty: "Pediatrics", initials: "MR", color: "blue", since: 2023 },
    { name: "Dr. Antonio M. Cruz", position: "Secretary", specialty: "Surgery", initials: "AC", color: "orange", since: 2023 },
    { name: "Dr. Rosario T. Garcia", position: "Treasurer", specialty: "OB-GYN", initials: "RG", color: "purple", since: 2023 },
    { name: "Dr. Eduardo B. Dela Cruz", position: "Auditor", specialty: "Cardiology", initials: "ED", color: "green", since: 2023 },
    { name: "Dr. Luz V. Navarro", position: "PRO", specialty: "Dermatology", initials: "LN", color: "blue", since: 2023 }
  ];
  directors = [
    { name: "Dr. Felipe C. Bautista", position: "Director, CPD Affairs", specialty: "Orthopedics", initials: "FB", color: "orange", since: 2022 },
    { name: "Dr. Carla S. Mendoza", position: "Director, Membership", specialty: "Nephrology", initials: "CM", color: "purple", since: 2022 },
    { name: "Dr. Ramon P. Villanueva", position: "Director, Medical Missions", specialty: "Family Medicine", initials: "RV", color: "green", since: 2022 },
    { name: "Dr. Natividad O. Flores", position: "Director, Research", specialty: "Oncology", initials: "NF", color: "blue", since: 2021 }
  ];
  static \u0275fac = function BoardDirectorsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _BoardDirectorsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BoardDirectorsComponent, selectors: [["app-board-directors"]], decls: 20, vars: 2, consts: [[1, "static-page"], [1, "page-header"], [1, "page-icon-wrap"], [1, "bi", "bi-people-fill"], [1, "page-title"], [1, "page-subtitle"], [1, "section-label"], [1, "board-grid"], ["class", "member-card", 4, "ngFor", "ngForOf"], [1, "section-label", "mt"], [1, "info-note"], [1, "bi", "bi-info-circle-fill"], [1, "member-card"], [1, "member-avatar", 3, "ngClass"], [1, "member-info"], [1, "member-name"], [1, "member-pos"], [1, "member-spec"], [1, "bi", "bi-hospital"], [1, "since-badge"]], template: function BoardDirectorsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2);
      \u0275\u0275element(3, "i", 3);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "div")(5, "h1", 4);
      \u0275\u0275text(6, "Board of Directors");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p", 5);
      \u0275\u0275text(8, "PMS Officers & Directors \u2014 Term 2023\u20132025");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(9, "div", 6);
      \u0275\u0275text(10, "Executive Officers");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "div", 7);
      \u0275\u0275template(12, BoardDirectorsComponent_div_12_Template, 13, 6, "div", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "div", 9);
      \u0275\u0275text(14, "Directors");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "div", 7);
      \u0275\u0275template(16, BoardDirectorsComponent_div_16_Template, 13, 6, "div", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "div", 10);
      \u0275\u0275element(18, "i", 11);
      \u0275\u0275text(19, " Board composition is elected by the general membership every two years. For inquiries contact the PMS Secretariat. ");
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(12);
      \u0275\u0275property("ngForOf", ctx.officers);
      \u0275\u0275advance(4);
      \u0275\u0275property("ngForOf", ctx.directors);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf], styles: ['\n\n[_nghost-%COMP%] {\n  --primary:#14362D;\n  --accent:#2E7D6B;\n  --accent-light:#E8F5F0;\n  --bg:#F4F7F6;\n  --card:#FFFFFF;\n  --border:#E2E8E6;\n  --text:#0F2018;\n  --text-2:#4B5C55;\n  --text-3:#7B9085;\n  --shadow-sm:0 1px 3px rgba(0,0,0,.06);\n  --shadow-md:0 4px 12px rgba(0,0,0,.08);\n  --r:12px;\n  --r-lg:18px;\n  --r-xl:24px;\n  --t:200ms ease;\n}\n.static-page[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n}\n@media (max-width: 768px) {\n  .static-page[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-bottom: 28px;\n}\n.page-header[_ngcontent-%COMP%]   .page-icon-wrap[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n  background: var(--primary);\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n}\n.page-header[_ngcontent-%COMP%]   .page-title[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 700;\n  margin: 0 0 2px;\n  color: var(--text);\n}\n.page-header[_ngcontent-%COMP%]   .page-subtitle[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-3);\n  margin: 0;\n}\n.section-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  color: var(--text-3);\n  margin-bottom: 16px;\n}\n.section-label.mt[_ngcontent-%COMP%] {\n  margin-top: 32px;\n}\n.board-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));\n  gap: 16px;\n  margin-bottom: 8px;\n}\n@media (max-width: 600px) {\n  .board-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.member-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 20px 22px;\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.member-card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n  transform: translateY(-1px);\n}\n.member-avatar[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 16px;\n  font-weight: 800;\n  color: white;\n  flex-shrink: 0;\n}\n.member-avatar.green[_ngcontent-%COMP%] {\n  background: #16A34A;\n}\n.member-avatar.blue[_ngcontent-%COMP%] {\n  background: #2563EB;\n}\n.member-avatar.orange[_ngcontent-%COMP%] {\n  background: #D97706;\n}\n.member-avatar.purple[_ngcontent-%COMP%] {\n  background: #7C3AED;\n}\n.member-info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.member-info[_ngcontent-%COMP%]   .member-name[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text);\n  margin-bottom: 3px;\n}\n.member-info[_ngcontent-%COMP%]   .member-pos[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--accent);\n  font-weight: 600;\n  margin-bottom: 4px;\n}\n.member-info[_ngcontent-%COMP%]   .member-spec[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-3);\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.member-info[_ngcontent-%COMP%]   .member-spec[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 10px;\n}\n.since-badge[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  padding: 3px 10px;\n  border-radius: 20px;\n  background: var(--accent-light);\n  color: var(--accent);\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.info-note[_ngcontent-%COMP%] {\n  margin-top: 28px;\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  background: var(--accent-light);\n  border-left: 4px solid var(--accent);\n  border-radius: var(--r);\n  padding: 14px 18px;\n  font-size: 13px;\n  color: var(--primary);\n}\n.info-note[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 16px;\n  flex-shrink: 0;\n  margin-top: 1px;\n  color: var(--accent);\n}\n/*# sourceMappingURL=board-directors.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BoardDirectorsComponent, [{
    type: Component,
    args: [{ selector: "app-board-directors", standalone: true, imports: [CommonModule], template: '<div class="static-page">\n\n  <div class="page-header">\n    <div class="page-icon-wrap"><i class="bi bi-people-fill"></i></div>\n    <div>\n      <h1 class="page-title">Board of Directors</h1>\n      <p class="page-subtitle">PMS Officers &amp; Directors \u2014 Term 2023\u20132025</p>\n    </div>\n  </div>\n\n  <!-- Officers -->\n  <div class="section-label">Executive Officers</div>\n  <div class="board-grid">\n    <div class="member-card" *ngFor="let m of officers">\n      <div class="member-avatar" [ngClass]="m.color">{{ m.initials }}</div>\n      <div class="member-info">\n        <div class="member-name">{{ m.name }}</div>\n        <div class="member-pos">{{ m.position }}</div>\n        <div class="member-spec"><i class="bi bi-hospital"></i> {{ m.specialty }}</div>\n      </div>\n      <span class="since-badge">Since {{ m.since }}</span>\n    </div>\n  </div>\n\n  <!-- Directors -->\n  <div class="section-label mt">Directors</div>\n  <div class="board-grid">\n    <div class="member-card" *ngFor="let m of directors">\n      <div class="member-avatar" [ngClass]="m.color">{{ m.initials }}</div>\n      <div class="member-info">\n        <div class="member-name">{{ m.name }}</div>\n        <div class="member-pos">{{ m.position }}</div>\n        <div class="member-spec"><i class="bi bi-hospital"></i> {{ m.specialty }}</div>\n      </div>\n      <span class="since-badge">Since {{ m.since }}</span>\n    </div>\n  </div>\n\n  <!-- Note -->\n  <div class="info-note">\n    <i class="bi bi-info-circle-fill"></i>\n    Board composition is elected by the general membership every two years. For inquiries contact the PMS Secretariat.\n  </div>\n\n</div>\n', styles: ['/* src/app/pages/board-directors/board-directors.component.scss */\n:host {\n  --primary:#14362D;\n  --accent:#2E7D6B;\n  --accent-light:#E8F5F0;\n  --bg:#F4F7F6;\n  --card:#FFFFFF;\n  --border:#E2E8E6;\n  --text:#0F2018;\n  --text-2:#4B5C55;\n  --text-3:#7B9085;\n  --shadow-sm:0 1px 3px rgba(0,0,0,.06);\n  --shadow-md:0 4px 12px rgba(0,0,0,.08);\n  --r:12px;\n  --r-lg:18px;\n  --r-xl:24px;\n  --t:200ms ease;\n}\n.static-page {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n}\n@media (max-width: 768px) {\n  .static-page {\n    padding: 16px;\n  }\n}\n.page-header {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-bottom: 28px;\n}\n.page-header .page-icon-wrap {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n  background: var(--primary);\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n}\n.page-header .page-title {\n  font-size: 24px;\n  font-weight: 700;\n  margin: 0 0 2px;\n  color: var(--text);\n}\n.page-header .page-subtitle {\n  font-size: 13px;\n  color: var(--text-3);\n  margin: 0;\n}\n.section-label {\n  font-size: 12px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  color: var(--text-3);\n  margin-bottom: 16px;\n}\n.section-label.mt {\n  margin-top: 32px;\n}\n.board-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));\n  gap: 16px;\n  margin-bottom: 8px;\n}\n@media (max-width: 600px) {\n  .board-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.member-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 20px 22px;\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.member-card:hover {\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n  transform: translateY(-1px);\n}\n.member-avatar {\n  width: 52px;\n  height: 52px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 16px;\n  font-weight: 800;\n  color: white;\n  flex-shrink: 0;\n}\n.member-avatar.green {\n  background: #16A34A;\n}\n.member-avatar.blue {\n  background: #2563EB;\n}\n.member-avatar.orange {\n  background: #D97706;\n}\n.member-avatar.purple {\n  background: #7C3AED;\n}\n.member-info {\n  flex: 1;\n  min-width: 0;\n}\n.member-info .member-name {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text);\n  margin-bottom: 3px;\n}\n.member-info .member-pos {\n  font-size: 12px;\n  color: var(--accent);\n  font-weight: 600;\n  margin-bottom: 4px;\n}\n.member-info .member-spec {\n  font-size: 11px;\n  color: var(--text-3);\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.member-info .member-spec i {\n  font-size: 10px;\n}\n.since-badge {\n  font-size: 10px;\n  font-weight: 700;\n  padding: 3px 10px;\n  border-radius: 20px;\n  background: var(--accent-light);\n  color: var(--accent);\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.info-note {\n  margin-top: 28px;\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  background: var(--accent-light);\n  border-left: 4px solid var(--accent);\n  border-radius: var(--r);\n  padding: 14px 18px;\n  font-size: 13px;\n  color: var(--primary);\n}\n.info-note i {\n  font-size: 16px;\n  flex-shrink: 0;\n  margin-top: 1px;\n  color: var(--accent);\n}\n/*# sourceMappingURL=board-directors.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BoardDirectorsComponent, { className: "BoardDirectorsComponent", filePath: "app/pages/board-directors/board-directors.component.ts", lineNumber: 16 });
})();
export {
  BoardDirectorsComponent
};
//# sourceMappingURL=chunk-ADUYY2QU.js.map
