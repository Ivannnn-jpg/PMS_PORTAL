import {
  ProfileService
} from "./chunk-5EU7PDWZ.js";
import {
  AuthService
} from "./chunk-RE6FPQOA.js";
import {
  TokenService
} from "./chunk-RLOKVC3F.js";
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterModule,
  RouterOutlet,
  bootstrapApplication,
  provideRouter
} from "./chunk-P42OOR57.js";
import {
  ToastService
} from "./chunk-2GDKL3VX.js";
import {
  environment
} from "./chunk-ISJUEPJY.js";
import {
  HttpClient,
  provideHttpClient,
  withInterceptors
} from "./chunk-OZNHZY64.js";
import {
  BehaviorSubject,
  CommonModule,
  Component,
  EventEmitter,
  HostListener,
  Injectable,
  Input,
  NgClass,
  NgForOf,
  NgIf,
  NgZone,
  Output,
  Subscription,
  catchError,
  filter,
  inject,
  provideZoneChangeDetection,
  setClassMetadata,
  switchMap,
  throwError,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵresolveWindow,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-NHDL425O.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-YP43Q66R.js";

// src/app/shared/layout/components/auth-layout.component.ts
var AuthLayoutComponent = class _AuthLayoutComponent {
  static \u0275fac = function AuthLayoutComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AuthLayoutComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AuthLayoutComponent, selectors: [["app-auth-layout"]], decls: 27, vars: 0, consts: [[1, "auth-layout"], [1, "container-fluid", "vh-100", "overflow-hidden"], [1, "row", "h-100", "g-0"], [1, "col-md-7", "d-none", "d-md-flex", "flex-column", "justify-content-between", "left-panel"], [1, "brand-section", "d-flex", "align-items-center", "gap-3"], [1, "brand-logo-wrap"], ["src", "assets/images/brand/pms.png", "alt", "Pampanga Medical Society", 1, "brand-logo-img"], [1, "org-name"], [1, "brand-divider"], [1, "portal-label"], [1, "hero-section"], [1, "hero-line"], [1, "hero-line", "hero-line--mid"], [1, "hero-line", "hero-line--dim"], [1, "hero-divider"], [1, "hero-tagline"], [1, "footer-text"], [1, "col-md-5", "d-flex", "align-items-center", "justify-content-center", "right-panel"]], template: function AuthLayoutComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5);
      \u0275\u0275element(6, "img", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div")(8, "h5", 7);
      \u0275\u0275text(9, "Pampanga Medical Society");
      \u0275\u0275elementEnd();
      \u0275\u0275element(10, "div", 8);
      \u0275\u0275elementStart(11, "p", 9);
      \u0275\u0275text(12, "Member Portal System");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(13, "div", 10)(14, "span", 11);
      \u0275\u0275text(15, "Integrated");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "span", 12);
      \u0275\u0275text(17, "Membership &");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "span", 13);
      \u0275\u0275text(19, "CPD Management");
      \u0275\u0275elementEnd();
      \u0275\u0275element(20, "hr", 14);
      \u0275\u0275elementStart(21, "p", 15);
      \u0275\u0275text(22, "Stability through innovation");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(23, "div", 16);
      \u0275\u0275text(24, "Authorized Access Only");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(25, "div", 17);
      \u0275\u0275element(26, "router-outlet");
      \u0275\u0275elementEnd()()()();
    }
  }, dependencies: [RouterOutlet], styles: ['@charset "UTF-8";\n\n\n\n.left-panel[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      148deg,\n      #001a12 0%,\n      #002d1e 30%,\n      #004d35 65%,\n      #006b4a 100%);\n  padding: 2.5rem;\n  position: relative;\n  overflow: hidden;\n}\n.left-panel[_ngcontent-%COMP%]::before, \n.left-panel[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  border-radius: 50%;\n  pointer-events: none;\n}\n.left-panel[_ngcontent-%COMP%]::before {\n  width: 520px;\n  height: 520px;\n  background:\n    radial-gradient(\n      circle,\n      rgba(0, 167, 111, 0.22) 0%,\n      transparent 70%);\n  top: -15%;\n  right: -18%;\n}\n.left-panel[_ngcontent-%COMP%]::after {\n  width: 380px;\n  height: 380px;\n  background:\n    radial-gradient(\n      circle,\n      rgba(0, 120, 103, 0.18) 0%,\n      transparent 70%);\n  bottom: -12%;\n  left: -10%;\n}\n.brand-section[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n}\n.brand-logo-wrap[_ngcontent-%COMP%] {\n  width: 10rem;\n  height: 10rem;\n  border-radius: 50%;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  animation: _ngcontent-%COMP%_logoRing 5s ease-in-out infinite alternate;\n}\n@keyframes _ngcontent-%COMP%_logoRing {\n  from {\n    filter: drop-shadow(0 0 6px rgba(0, 200, 140, 0.4));\n  }\n  to {\n    filter: drop-shadow(0 0 16px rgba(0, 200, 140, 0.75));\n  }\n}\n.brand-logo-img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  display: block;\n  mix-blend-mode: screen;\n}\n.org-name[_ngcontent-%COMP%] {\n  font-family: "Playfair Display SC", serif;\n  font-size: 1.75rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.03em;\n  line-height: 1.2;\n  color: white;\n  margin: 0;\n}\n.brand-divider[_ngcontent-%COMP%] {\n  height: 1.5px;\n  width: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      rgba(255, 255, 255, 0.35),\n      transparent);\n  margin: 0.35rem 0;\n}\n.portal-label[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  font-weight: 700;\n  letter-spacing: 0.14em;\n  text-transform: uppercase;\n  color: rgba(0, 200, 140, 0.85);\n  margin: 0;\n}\n.hero-section[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n  padding: 0 1.5rem;\n  margin-top: -5rem;\n}\n.hero-line[_ngcontent-%COMP%] {\n  display: block;\n  font-size: clamp(2rem, 4.5vw, 3.25rem);\n  font-weight: 800;\n  color: white;\n  line-height: 1.1;\n  letter-spacing: -0.035em;\n}\n.hero-line--mid[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.82);\n}\n.hero-line--dim[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.6);\n}\n.hero-divider[_ngcontent-%COMP%] {\n  width: 3rem;\n  height: 3px;\n  background:\n    linear-gradient(\n      90deg,\n      rgba(0, 200, 130, 0.7),\n      transparent);\n  border: none;\n  border-radius: 100px;\n  margin: 1.5rem 0 1rem;\n}\n.hero-tagline[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 700;\n  letter-spacing: 0.18em;\n  text-transform: uppercase;\n  color: rgba(255, 255, 255, 0.38);\n  margin: 0;\n}\n.footer-text[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n  font-size: 0.7rem;\n  font-weight: 600;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n  color: rgba(255, 255, 255, 0.28);\n}\n.right-panel[_ngcontent-%COMP%] {\n  background-color: #f8fafb;\n  position: relative;\n  overflow-y: auto;\n}\n.right-panel[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  height: 3px;\n  background:\n    linear-gradient(\n      90deg,\n      #00a76f,\n      #007867,\n      #004b50);\n  z-index: 10;\n}\n[_nghost-%COMP%]     .container, \n[_nghost-%COMP%]     .container-fluid {\n  --ds-gutter-x: 0 !important;\n}\n/*# sourceMappingURL=auth-layout.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthLayoutComponent, [{
    type: Component,
    args: [{ selector: "app-auth-layout", imports: [RouterOutlet], template: `
    <div class="auth-layout">
      <div class="container-fluid vh-100 overflow-hidden">
        <div class="row h-100 g-0">

          <!-- \u2500\u2500 Left Panel \u2500\u2500 -->
          <div class="col-md-7 d-none d-md-flex flex-column justify-content-between left-panel">

            <!-- Brand -->
            <div class="brand-section d-flex align-items-center gap-3">
              <div class="brand-logo-wrap">
                <img src="assets/images/brand/pms.png" alt="Pampanga Medical Society" class="brand-logo-img" />
              </div>
              <div>
                <h5 class="org-name">Pampanga Medical Society</h5>
                <div class="brand-divider"></div>
                <p class="portal-label">Member Portal System</p>
              </div>
            </div>

            <!-- Hero text -->
            <div class="hero-section">
              <span class="hero-line">Integrated</span>
              <span class="hero-line hero-line--mid">Membership &amp;</span>
              <span class="hero-line hero-line--dim">CPD Management</span>
              <hr class="hero-divider" />
              <p class="hero-tagline">Stability through innovation</p>
            </div>

            <!-- Footer -->
            <div class="footer-text">Authorized Access Only</div>
          </div>

          <!-- \u2500\u2500 Right Panel \u2500\u2500 -->
          <div class="col-md-5 d-flex align-items-center justify-content-center right-panel">
            <router-outlet></router-outlet>
          </div>

        </div>
      </div>
    </div>
  `, styles: ['@charset "UTF-8";\n\n/* angular:styles/component:scss;870d66dd4b05d6f4ad59fb701afcb019e68f07a163365bc4b6ea3d80135316bd;C:/Users/Ivan Pineda/OneDrive/Documents/PMS/PMS_CAPSTONE/PMS.WEB.UI/src/app/shared/layout/components/auth-layout.component.ts */\n.left-panel {\n  background:\n    linear-gradient(\n      148deg,\n      #001a12 0%,\n      #002d1e 30%,\n      #004d35 65%,\n      #006b4a 100%);\n  padding: 2.5rem;\n  position: relative;\n  overflow: hidden;\n}\n.left-panel::before,\n.left-panel::after {\n  content: "";\n  position: absolute;\n  border-radius: 50%;\n  pointer-events: none;\n}\n.left-panel::before {\n  width: 520px;\n  height: 520px;\n  background:\n    radial-gradient(\n      circle,\n      rgba(0, 167, 111, 0.22) 0%,\n      transparent 70%);\n  top: -15%;\n  right: -18%;\n}\n.left-panel::after {\n  width: 380px;\n  height: 380px;\n  background:\n    radial-gradient(\n      circle,\n      rgba(0, 120, 103, 0.18) 0%,\n      transparent 70%);\n  bottom: -12%;\n  left: -10%;\n}\n.brand-section {\n  position: relative;\n  z-index: 1;\n}\n.brand-logo-wrap {\n  width: 10rem;\n  height: 10rem;\n  border-radius: 50%;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  animation: logoRing 5s ease-in-out infinite alternate;\n}\n@keyframes logoRing {\n  from {\n    filter: drop-shadow(0 0 6px rgba(0, 200, 140, 0.4));\n  }\n  to {\n    filter: drop-shadow(0 0 16px rgba(0, 200, 140, 0.75));\n  }\n}\n.brand-logo-img {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  display: block;\n  mix-blend-mode: screen;\n}\n.org-name {\n  font-family: "Playfair Display SC", serif;\n  font-size: 1.75rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.03em;\n  line-height: 1.2;\n  color: white;\n  margin: 0;\n}\n.brand-divider {\n  height: 1.5px;\n  width: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      rgba(255, 255, 255, 0.35),\n      transparent);\n  margin: 0.35rem 0;\n}\n.portal-label {\n  font-size: 0.85rem;\n  font-weight: 700;\n  letter-spacing: 0.14em;\n  text-transform: uppercase;\n  color: rgba(0, 200, 140, 0.85);\n  margin: 0;\n}\n.hero-section {\n  position: relative;\n  z-index: 1;\n  padding: 0 1.5rem;\n  margin-top: -5rem;\n}\n.hero-line {\n  display: block;\n  font-size: clamp(2rem, 4.5vw, 3.25rem);\n  font-weight: 800;\n  color: white;\n  line-height: 1.1;\n  letter-spacing: -0.035em;\n}\n.hero-line--mid {\n  color: rgba(255, 255, 255, 0.82);\n}\n.hero-line--dim {\n  color: rgba(255, 255, 255, 0.6);\n}\n.hero-divider {\n  width: 3rem;\n  height: 3px;\n  background:\n    linear-gradient(\n      90deg,\n      rgba(0, 200, 130, 0.7),\n      transparent);\n  border: none;\n  border-radius: 100px;\n  margin: 1.5rem 0 1rem;\n}\n.hero-tagline {\n  font-size: 0.7rem;\n  font-weight: 700;\n  letter-spacing: 0.18em;\n  text-transform: uppercase;\n  color: rgba(255, 255, 255, 0.38);\n  margin: 0;\n}\n.footer-text {\n  position: relative;\n  z-index: 1;\n  font-size: 0.7rem;\n  font-weight: 600;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n  color: rgba(255, 255, 255, 0.28);\n}\n.right-panel {\n  background-color: #f8fafb;\n  position: relative;\n  overflow-y: auto;\n}\n.right-panel::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  height: 3px;\n  background:\n    linear-gradient(\n      90deg,\n      #00a76f,\n      #007867,\n      #004b50);\n  z-index: 10;\n}\n:host ::ng-deep .container,\n:host ::ng-deep .container-fluid {\n  --ds-gutter-x: 0 !important;\n}\n/*# sourceMappingURL=auth-layout.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AuthLayoutComponent, { className: "AuthLayoutComponent", filePath: "app/shared/layout/components/auth-layout.component.ts", lineNumber: 212 });
})();

// src/app/core/layout/sidebar/sidebar.component.ts
function SidebarComponent_span_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1, "PMS Portal");
    \u0275\u0275elementEnd();
  }
}
function SidebarComponent_span_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 23);
    \u0275\u0275text(1, "Overview");
    \u0275\u0275elementEnd();
  }
}
function SidebarComponent_i_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 24);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r0.isOpen.overview ? "bi-chevron-up" : "bi-chevron-down");
  }
}
function SidebarComponent_ul_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "ul", 25)(1, "li")(2, "a", 26);
    \u0275\u0275listener("click", function SidebarComponent_ul_14_Template_a_click_2_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onSubLinkClick());
    });
    \u0275\u0275element(3, "i", 27);
    \u0275\u0275text(4, " Dashboard");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "li")(6, "a", 28);
    \u0275\u0275listener("click", function SidebarComponent_ul_14_Template_a_click_6_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onSubLinkClick());
    });
    \u0275\u0275element(7, "i", 29);
    \u0275\u0275text(8, " Announcements");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("open", ctx_r0.isOpen.overview);
  }
}
function SidebarComponent_span_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 23);
    \u0275\u0275text(1, "Member Profile");
    \u0275\u0275elementEnd();
  }
}
function SidebarComponent_i_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 24);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r0.isOpen.member ? "bi-chevron-up" : "bi-chevron-down");
  }
}
function SidebarComponent_ul_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "ul", 25)(1, "li")(2, "a", 30);
    \u0275\u0275listener("click", function SidebarComponent_ul_21_Template_a_click_2_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onSubLinkClick());
    });
    \u0275\u0275element(3, "i", 31);
    \u0275\u0275text(4, " My Profile");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "li")(6, "a", 32);
    \u0275\u0275listener("click", function SidebarComponent_ul_21_Template_a_click_6_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onSubLinkClick());
    });
    \u0275\u0275element(7, "i", 33);
    \u0275\u0275text(8, " Membership Card");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "li")(10, "a", 34);
    \u0275\u0275listener("click", function SidebarComponent_ul_21_Template_a_click_10_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onSubLinkClick());
    });
    \u0275\u0275element(11, "i", 35);
    \u0275\u0275text(12, " Documents");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("open", ctx_r0.isOpen.member);
  }
}
function SidebarComponent_span_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 23);
    \u0275\u0275text(1, "Events & CPD");
    \u0275\u0275elementEnd();
  }
}
function SidebarComponent_i_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 24);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r0.isOpen.events ? "bi-chevron-up" : "bi-chevron-down");
  }
}
function SidebarComponent_ul_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "ul", 25)(1, "li")(2, "a", 36);
    \u0275\u0275listener("click", function SidebarComponent_ul_28_Template_a_click_2_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onSubLinkClick());
    });
    \u0275\u0275element(3, "i", 37);
    \u0275\u0275text(4, " Events");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "li")(6, "a", 38);
    \u0275\u0275listener("click", function SidebarComponent_ul_28_Template_a_click_6_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onSubLinkClick());
    });
    \u0275\u0275element(7, "i", 39);
    \u0275\u0275text(8, " CPD Tracking");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "li")(10, "a", 40);
    \u0275\u0275listener("click", function SidebarComponent_ul_28_Template_a_click_10_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onSubLinkClick());
    });
    \u0275\u0275element(11, "i", 41);
    \u0275\u0275text(12, " Certificates");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "li")(14, "a", 42);
    \u0275\u0275listener("click", function SidebarComponent_ul_28_Template_a_click_14_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onSubLinkClick());
    });
    \u0275\u0275element(15, "i", 43);
    \u0275\u0275text(16, " Surveys");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("open", ctx_r0.isOpen.events);
  }
}
function SidebarComponent_span_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 23);
    \u0275\u0275text(1, "Community");
    \u0275\u0275elementEnd();
  }
}
function SidebarComponent_i_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 24);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r0.isOpen.operations ? "bi-chevron-up" : "bi-chevron-down");
  }
}
function SidebarComponent_ul_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "ul", 25)(1, "li")(2, "a", 44);
    \u0275\u0275listener("click", function SidebarComponent_ul_35_Template_a_click_2_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onSubLinkClick());
    });
    \u0275\u0275element(3, "i", 45);
    \u0275\u0275text(4, " Voting");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "li")(6, "a", 46);
    \u0275\u0275listener("click", function SidebarComponent_ul_35_Template_a_click_6_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onSubLinkClick());
    });
    \u0275\u0275element(7, "i", 47);
    \u0275\u0275text(8, " Missions & Volunteering");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "li")(10, "a", 48);
    \u0275\u0275listener("click", function SidebarComponent_ul_35_Template_a_click_10_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onSubLinkClick());
    });
    \u0275\u0275element(11, "i", 49);
    \u0275\u0275text(12, " Reputation");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("open", ctx_r0.isOpen.operations);
  }
}
function SidebarComponent_div_36_img_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 57);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx_r0.avatarUrl, \u0275\u0275sanitizeUrl);
  }
}
function SidebarComponent_div_36_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 58);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.initials);
  }
}
function SidebarComponent_div_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50)(1, "div", 51);
    \u0275\u0275template(2, SidebarComponent_div_36_img_2_Template, 1, 1, "img", 52)(3, SidebarComponent_div_36_div_3_Template, 2, 1, "div", 53);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 54)(5, "div", 55);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 56);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r0.avatarUrl);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.avatarUrl);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.displayName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.displayRole);
  }
}
var SidebarComponent = class _SidebarComponent {
  profileService;
  collapsed = false;
  mobileOpen = false;
  closeMobile = new EventEmitter();
  displayName = "PMS Member";
  displayRole = "Member";
  initials = "PM";
  avatarUrl = null;
  isOpen = {
    overview: false,
    member: false,
    events: false,
    operations: false
  };
  constructor(profileService) {
    this.profileService = profileService;
  }
  ngOnInit() {
    this.applyProfile();
    this.profileService.profile$.subscribe(() => this.applyProfile());
    this.profileService.avatar$.subscribe((url) => this.avatarUrl = url);
  }
  applyProfile() {
    const p = this.profileService.snapshot;
    if (!p)
      return;
    const first = p.first_name ?? "";
    const last = p.last_name ?? "";
    this.displayName = [first, last].filter(Boolean).join(" ") || "PMS Member";
    this.displayRole = p.specialty || "Member";
    this.initials = ((first[0] ?? "") + (last[0] ?? "")).toUpperCase() || "PM";
    this.avatarUrl = this.profileService.avatarSnapshot;
  }
  toggleMenu(menu) {
    this.isOpen[menu] = !this.isOpen[menu];
  }
  onSubLinkClick() {
    if (this.mobileOpen)
      this.closeMobile.emit();
  }
  static \u0275fac = function SidebarComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SidebarComponent)(\u0275\u0275directiveInject(ProfileService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SidebarComponent, selectors: [["app-sidebar"]], inputs: { collapsed: "collapsed", mobileOpen: "mobileOpen" }, outputs: { closeMobile: "closeMobile" }, decls: 37, vars: 16, consts: [[1, "sidebar-wrapper"], [1, "sidebar-inner"], [1, "brand-area"], [1, "logo-icon"], ["src", "assets/images/brand/pms.png", "alt", "PMS", 1, "brand-logo-img"], ["class", "brand-text", 4, "ngIf"], [1, "sidebar-nav"], [1, "nav-list"], [1, "nav-item"], ["title", "Overview", 1, "nav-link", 3, "click"], [1, "nav-icon"], [1, "bi", "bi-grid-fill"], ["class", "nav-label", 4, "ngIf"], ["class", "bi", 3, "ngClass", 4, "ngIf"], ["class", "submenu", 3, "open", 4, "ngIf"], ["title", "Member Profile", 1, "nav-link", 3, "click"], [1, "bi", "bi-person-badge-fill"], ["title", "Events & CPD", 1, "nav-link", 3, "click"], [1, "bi", "bi-calendar-event-fill"], ["title", "Community", 1, "nav-link", 3, "click"], [1, "bi", "bi-people-fill"], ["class", "user-profile", 4, "ngIf"], [1, "brand-text"], [1, "nav-label"], [1, "bi", 3, "ngClass"], [1, "submenu"], ["routerLink", "/member/dashboard", "routerLinkActive", "active", 1, "sub-link", 3, "click"], [1, "bi", "bi-speedometer2"], ["routerLink", "/member/announcement", "routerLinkActive", "active", 1, "sub-link", 3, "click"], [1, "bi", "bi-megaphone"], ["routerLink", "/member/member-profile", "routerLinkActive", "active", 1, "sub-link", 3, "click"], [1, "bi", "bi-person-badge"], ["routerLink", "/member/membership", "routerLinkActive", "active", 1, "sub-link", 3, "click"], [1, "bi", "bi-credit-card-2-front-fill"], ["routerLink", "/member/upload", "routerLinkActive", "active", 1, "sub-link", 3, "click"], [1, "bi", "bi-folder-fill"], ["routerLink", "/member/events", "routerLinkActive", "active", 1, "sub-link", 3, "click"], [1, "bi", "bi-calendar-check"], ["routerLink", "/member/cpd", "routerLinkActive", "active", 1, "sub-link", 3, "click"], [1, "bi", "bi-graph-up-arrow"], ["routerLink", "/member/certificates", "routerLinkActive", "active", 1, "sub-link", 3, "click"], [1, "bi", "bi-award"], ["routerLink", "/member/survey", "routerLinkActive", "active", 1, "sub-link", 3, "click"], [1, "bi", "bi-clipboard-data"], ["routerLink", "/member/voting", "routerLinkActive", "active", 1, "sub-link", 3, "click"], [1, "bi", "bi-check2-square"], ["routerLink", "/member/missions", "routerLinkActive", "active", 1, "sub-link", 3, "click"], [1, "bi", "bi-hospital"], ["routerLink", "/member/reputation", "routerLinkActive", "active", 1, "sub-link", 3, "click"], [1, "bi", "bi-trophy-fill"], [1, "user-profile"], [1, "user-avatar-ring"], ["alt", "User", "class", "avatar", 3, "src", 4, "ngIf"], ["class", "avatar avatar-initials", 4, "ngIf"], [1, "user-info"], [1, "user-name"], [1, "user-specialty"], ["alt", "User", 1, "avatar", 3, "src"], [1, "avatar", "avatar-initials"]], template: function SidebarComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
      \u0275\u0275element(4, "img", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275template(5, SidebarComponent_span_5_Template, 2, 0, "span", 5);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "nav", 6)(7, "ul", 7)(8, "li", 8)(9, "a", 9);
      \u0275\u0275listener("click", function SidebarComponent_Template_a_click_9_listener() {
        return ctx.toggleMenu("overview");
      });
      \u0275\u0275elementStart(10, "span", 10);
      \u0275\u0275element(11, "i", 11);
      \u0275\u0275elementEnd();
      \u0275\u0275template(12, SidebarComponent_span_12_Template, 2, 0, "span", 12)(13, SidebarComponent_i_13_Template, 1, 1, "i", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275template(14, SidebarComponent_ul_14_Template, 9, 2, "ul", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "li", 8)(16, "a", 15);
      \u0275\u0275listener("click", function SidebarComponent_Template_a_click_16_listener() {
        return ctx.toggleMenu("member");
      });
      \u0275\u0275elementStart(17, "span", 10);
      \u0275\u0275element(18, "i", 16);
      \u0275\u0275elementEnd();
      \u0275\u0275template(19, SidebarComponent_span_19_Template, 2, 0, "span", 12)(20, SidebarComponent_i_20_Template, 1, 1, "i", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275template(21, SidebarComponent_ul_21_Template, 13, 2, "ul", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "li", 8)(23, "a", 17);
      \u0275\u0275listener("click", function SidebarComponent_Template_a_click_23_listener() {
        return ctx.toggleMenu("events");
      });
      \u0275\u0275elementStart(24, "span", 10);
      \u0275\u0275element(25, "i", 18);
      \u0275\u0275elementEnd();
      \u0275\u0275template(26, SidebarComponent_span_26_Template, 2, 0, "span", 12)(27, SidebarComponent_i_27_Template, 1, 1, "i", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275template(28, SidebarComponent_ul_28_Template, 17, 2, "ul", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "li", 8)(30, "a", 19);
      \u0275\u0275listener("click", function SidebarComponent_Template_a_click_30_listener() {
        return ctx.toggleMenu("operations");
      });
      \u0275\u0275elementStart(31, "span", 10);
      \u0275\u0275element(32, "i", 20);
      \u0275\u0275elementEnd();
      \u0275\u0275template(33, SidebarComponent_span_33_Template, 2, 0, "span", 12)(34, SidebarComponent_i_34_Template, 1, 1, "i", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275template(35, SidebarComponent_ul_35_Template, 13, 2, "ul", 14);
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(36, SidebarComponent_div_36_Template, 9, 4, "div", 21);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275classProp("collapsed", ctx.collapsed);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", !ctx.collapsed);
      \u0275\u0275advance(7);
      \u0275\u0275property("ngIf", !ctx.collapsed);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.collapsed);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.collapsed);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", !ctx.collapsed);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.collapsed);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.collapsed);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", !ctx.collapsed);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.collapsed);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.collapsed);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", !ctx.collapsed);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.collapsed);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.collapsed);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.collapsed);
    }
  }, dependencies: [CommonModule, NgClass, NgIf, RouterModule, RouterLink, RouterLinkActive], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-light: #1F5C4F;\n  --accent: #2E7D6B;\n  --active-bg: #E8F5F0;\n  --active-text: #14362D;\n  --active-border: #2E7D6B;\n  --hover-bg: rgba(255,255,255,0.09);\n  --text: #FFFFFF;\n  --text-muted: rgba(255,255,255,0.65);\n  --border: rgba(255,255,255,0.1);\n  --sidebar-w: 280px;\n  --sidebar-w-col: 80px;\n  --t: 220ms cubic-bezier(0.4, 0, 0.2, 1);\n}\n.sidebar-wrapper[_ngcontent-%COMP%] {\n  width: var(--sidebar-w);\n  background: var(--primary);\n  display: flex;\n  flex-direction: column;\n  height: 100vh;\n  position: fixed;\n  top: 0;\n  left: 0;\n  z-index: 1050;\n  transition: width var(--t);\n  overflow: hidden;\n  box-shadow: 2px 0 12px rgba(0, 0, 0, 0.1);\n}\n.sidebar-wrapper[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 4px;\n}\n.sidebar-wrapper[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: transparent;\n}\n.sidebar-wrapper[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: var(--border);\n  border-radius: 4px;\n}\n.sidebar-wrapper.collapsed[_ngcontent-%COMP%] {\n  width: var(--sidebar-w-col);\n}\n@media (max-width: 767px) {\n  [_nghost-%COMP%] {\n    position: fixed;\n    top: 0;\n    left: 0;\n    z-index: 1050;\n    transform: translateX(-100%);\n    transition: transform var(--t);\n    height: 100vh;\n    display: block;\n  }\n  .mobile-open[_nghost-%COMP%] {\n    transform: translateX(0);\n    box-shadow: 4px 0 24px rgba(0, 0, 0, 0.22);\n  }\n  .sidebar-wrapper[_ngcontent-%COMP%] {\n    width: var(--sidebar-w) !important;\n    position: relative;\n    height: 100vh;\n  }\n}\n.brand-area[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 20px 18px;\n  border-bottom: 1px solid var(--border);\n  min-height: 64px;\n  flex-shrink: 0;\n}\n.logo-icon[_ngcontent-%COMP%] {\n  width: 38px;\n  height: 38px;\n  min-width: 38px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: transform 0.2s, filter 0.2s;\n}\n.sidebar-wrapper[_ngcontent-%COMP%]:hover   .logo-icon[_ngcontent-%COMP%] {\n  transform: scale(1.06);\n}\n.brand-logo-img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  display: block;\n  mix-blend-mode: screen;\n  filter: drop-shadow(0 0 5px rgba(0, 200, 140, 0.35));\n}\n.brand-text[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 700;\n  color: var(--text);\n  white-space: nowrap;\n  overflow: hidden;\n}\n.sidebar-nav[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 10px 0;\n  overflow-y: auto;\n  overflow-x: hidden;\n}\n.nav-list[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}\n.nav-item[_ngcontent-%COMP%] {\n  margin-bottom: 2px;\n}\n.nav-link[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 18px;\n  margin: 0 8px;\n  border-radius: 10px;\n  color: var(--text-muted);\n  text-decoration: none;\n  font-size: 0.88rem;\n  font-weight: 500;\n  min-height: 48px;\n  cursor: pointer;\n  transition:\n    background var(--t),\n    color var(--t),\n    transform 80ms ease;\n  white-space: nowrap;\n}\n.nav-link[_ngcontent-%COMP%]:hover {\n  background: var(--hover-bg);\n  color: var(--text);\n  transform: translateX(2px);\n}\n.nav-link[_ngcontent-%COMP%]:active {\n  transform: scale(0.97);\n}\n.nav-link.active[_ngcontent-%COMP%] {\n  background: var(--active-bg);\n  color: var(--active-text);\n  font-weight: 700;\n}\n.nav-icon[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  width: 22px;\n  min-width: 22px;\n  text-align: center;\n  transition: transform 0.15s;\n}\n.nav-link[_ngcontent-%COMP%]:hover   .nav-icon[_ngcontent-%COMP%] {\n  transform: scale(1.12);\n}\n.nav-label[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.bi-chevron-down[_ngcontent-%COMP%], \n.bi-chevron-up[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  transition: transform 0.2s;\n  flex-shrink: 0;\n}\n.submenu[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 0 8px 0 46px;\n  max-height: 0;\n  overflow: hidden;\n  transition: max-height 0.35s cubic-bezier(0.33, 1, 0.68, 1);\n}\n.submenu.open[_ngcontent-%COMP%] {\n  max-height: 280px;\n}\n.sub-link[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 9px 12px;\n  color: var(--text-muted);\n  text-decoration: none;\n  font-size: 0.82rem;\n  border-radius: 8px;\n  margin: 2px 0;\n  min-height: 36px;\n  transition: all var(--t);\n}\n.sub-link[_ngcontent-%COMP%]:hover {\n  background: var(--hover-bg);\n  color: var(--text);\n  padding-left: 16px;\n}\n.sub-link.active[_ngcontent-%COMP%] {\n  background: var(--active-bg);\n  color: var(--active-text);\n  font-weight: 600;\n  border-left: 3px solid var(--active-border);\n  padding-left: 9px;\n}\n.user-profile[_ngcontent-%COMP%] {\n  margin: 10px 10px 16px;\n  padding: 12px 14px;\n  background: rgba(255, 255, 255, 0.08);\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-shrink: 0;\n  transition: background 0.2s;\n}\n.user-profile[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.13);\n}\n.avatar[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border-radius: 50%;\n  object-fit: cover;\n  border: 2px solid rgba(255, 255, 255, 0.3);\n  flex-shrink: 0;\n}\n.avatar-initials[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(255, 255, 255, 0.15);\n  color: white;\n  font-size: 14px;\n  font-weight: 700;\n  letter-spacing: 0.5px;\n}\n.user-info[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow: hidden;\n}\n.user-name[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  font-weight: 600;\n  margin: 0;\n  color: var(--text);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.user-specialty[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  color: var(--text-muted);\n}\n.nav-link.direct-link.active[_ngcontent-%COMP%] {\n  background: var(--active-bg);\n  color: var(--active-text);\n  font-weight: 700;\n  border-left: 3px solid var(--active-border);\n  padding-left: 15px;\n}\n.nav-divider[_ngcontent-%COMP%] {\n  padding: 14px 20px 4px;\n  list-style: none;\n}\n.nav-divider[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.8px;\n  color: rgba(255, 255, 255, 0.35);\n}\n.nav-divider-collapsed[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 8px 12px;\n  border-top: 1px solid var(--border);\n}\n.sidebar-wrapper.collapsed[_ngcontent-%COMP%]   .brand-text[_ngcontent-%COMP%], \n.sidebar-wrapper.collapsed[_ngcontent-%COMP%]   .nav-label[_ngcontent-%COMP%], \n.sidebar-wrapper.collapsed[_ngcontent-%COMP%]   .bi-chevron-down[_ngcontent-%COMP%], \n.sidebar-wrapper.collapsed[_ngcontent-%COMP%]   .bi-chevron-up[_ngcontent-%COMP%], \n.sidebar-wrapper.collapsed[_ngcontent-%COMP%]   .user-profile[_ngcontent-%COMP%], \n.sidebar-wrapper.collapsed[_ngcontent-%COMP%]   .submenu[_ngcontent-%COMP%] {\n  display: none;\n}\n.sidebar-wrapper.collapsed[_ngcontent-%COMP%]   .brand-area[_ngcontent-%COMP%] {\n  justify-content: center;\n  padding: 20px 0;\n}\n.sidebar-wrapper.collapsed[_ngcontent-%COMP%]   .logo-icon[_ngcontent-%COMP%] {\n  margin: 0 auto;\n}\n.sidebar-wrapper.collapsed[_ngcontent-%COMP%]   .nav-link[_ngcontent-%COMP%] {\n  justify-content: center;\n  padding: 12px 0;\n  margin: 2px 4px;\n}\n.sidebar-wrapper.collapsed[_ngcontent-%COMP%]   .nav-link[title][_ngcontent-%COMP%]::after {\n  content: attr(title);\n  position: absolute;\n  left: calc(100% + 10px);\n  top: 50%;\n  transform: translateY(-50%);\n  background: var(--primary-light);\n  color: #fff;\n  padding: 5px 12px;\n  border-radius: 8px;\n  font-size: 0.78rem;\n  white-space: nowrap;\n  pointer-events: none;\n  opacity: 0;\n  transition: opacity 0.15s;\n  z-index: 1200;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);\n}\n.sidebar-wrapper.collapsed[_ngcontent-%COMP%]   .nav-link[_ngcontent-%COMP%]:hover::after {\n  opacity: 1;\n}\n.sidebar-wrapper.collapsed[_ngcontent-%COMP%]   .nav-icon[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n  margin: 0;\n}\n/*# sourceMappingURL=sidebar.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SidebarComponent, [{
    type: Component,
    args: [{ selector: "app-sidebar", standalone: true, imports: [CommonModule, RouterModule], template: `<div class="sidebar-wrapper" [class.collapsed]="collapsed">
  <div class="sidebar-inner">

    <!-- Brand -->
    <div class="brand-area">
      <div class="logo-icon">
        <img src="assets/images/brand/pms.png" alt="PMS" class="brand-logo-img" />
      </div>
      <span class="brand-text" *ngIf="!collapsed">PMS Portal</span>
    </div>

    <!-- Navigation -->
    <nav class="sidebar-nav">
      <ul class="nav-list">

        <!-- Overview -->
        <li class="nav-item">
          <a class="nav-link" (click)="toggleMenu('overview')" title="Overview">
            <span class="nav-icon"><i class="bi bi-grid-fill"></i></span>
            <span class="nav-label" *ngIf="!collapsed">Overview</span>
            <i class="bi" *ngIf="!collapsed" [ngClass]="isOpen.overview ? 'bi-chevron-up' : 'bi-chevron-down'"></i>
          </a>
          <ul class="submenu" [class.open]="isOpen.overview" *ngIf="!collapsed">
            <li><a class="sub-link" routerLink="/member/dashboard"    routerLinkActive="active" (click)="onSubLinkClick()"><i class="bi bi-speedometer2"></i> Dashboard</a></li>
            <li><a class="sub-link" routerLink="/member/announcement" routerLinkActive="active" (click)="onSubLinkClick()"><i class="bi bi-megaphone"></i> Announcements</a></li>
          </ul>
        </li>

        <!-- Member Profile -->
        <li class="nav-item">
          <a class="nav-link" (click)="toggleMenu('member')" title="Member Profile">
            <span class="nav-icon"><i class="bi bi-person-badge-fill"></i></span>
            <span class="nav-label" *ngIf="!collapsed">Member Profile</span>
            <i class="bi" *ngIf="!collapsed" [ngClass]="isOpen.member ? 'bi-chevron-up' : 'bi-chevron-down'"></i>
          </a>
          <ul class="submenu" [class.open]="isOpen.member" *ngIf="!collapsed">
            <li><a class="sub-link" routerLink="/member/member-profile" routerLinkActive="active" (click)="onSubLinkClick()"><i class="bi bi-person-badge"></i> My Profile</a></li>
            <li><a class="sub-link" routerLink="/member/membership"    routerLinkActive="active" (click)="onSubLinkClick()"><i class="bi bi-credit-card-2-front-fill"></i> Membership Card</a></li>
<li><a class="sub-link" routerLink="/member/upload"         routerLinkActive="active" (click)="onSubLinkClick()"><i class="bi bi-folder-fill"></i> Documents</a></li>
          </ul>
        </li>

        <!-- Events & CPD -->
        <li class="nav-item">
          <a class="nav-link" (click)="toggleMenu('events')" title="Events & CPD">
            <span class="nav-icon"><i class="bi bi-calendar-event-fill"></i></span>
            <span class="nav-label" *ngIf="!collapsed">Events & CPD</span>
            <i class="bi" *ngIf="!collapsed" [ngClass]="isOpen.events ? 'bi-chevron-up' : 'bi-chevron-down'"></i>
          </a>
          <ul class="submenu" [class.open]="isOpen.events" *ngIf="!collapsed">
            <li><a class="sub-link" routerLink="/member/events"               routerLinkActive="active" (click)="onSubLinkClick()"><i class="bi bi-calendar-check"></i> Events</a></li>
            <li><a class="sub-link" routerLink="/member/cpd"                  routerLinkActive="active" (click)="onSubLinkClick()"><i class="bi bi-graph-up-arrow"></i> CPD Tracking</a></li>
            <li><a class="sub-link" routerLink="/member/certificates"         routerLinkActive="active" (click)="onSubLinkClick()"><i class="bi bi-award"></i> Certificates</a></li>
            <li><a class="sub-link" routerLink="/member/survey"               routerLinkActive="active" (click)="onSubLinkClick()"><i class="bi bi-clipboard-data"></i> Surveys</a></li>
          </ul>
        </li>

        <!-- Community -->
        <li class="nav-item">
          <a class="nav-link" (click)="toggleMenu('operations')" title="Community">
            <span class="nav-icon"><i class="bi bi-people-fill"></i></span>
            <span class="nav-label" *ngIf="!collapsed">Community</span>
            <i class="bi" *ngIf="!collapsed" [ngClass]="isOpen.operations ? 'bi-chevron-up' : 'bi-chevron-down'"></i>
          </a>
          <ul class="submenu" [class.open]="isOpen.operations" *ngIf="!collapsed">
            <li><a class="sub-link" routerLink="/member/voting"      routerLinkActive="active" (click)="onSubLinkClick()"><i class="bi bi-check2-square"></i> Voting</a></li>
            <li><a class="sub-link" routerLink="/member/missions"    routerLinkActive="active" (click)="onSubLinkClick()"><i class="bi bi-hospital"></i> Missions & Volunteering</a></li>
            <li><a class="sub-link" routerLink="/member/reputation"  routerLinkActive="active" (click)="onSubLinkClick()"><i class="bi bi-trophy-fill"></i> Reputation</a></li>
          </ul>
        </li>

      </ul>
    </nav>

    <!-- User card (bottom) -->
    <div class="user-profile" *ngIf="!collapsed">
      <div class="user-avatar-ring">
        <img *ngIf="avatarUrl" [src]="avatarUrl" alt="User" class="avatar">
        <div *ngIf="!avatarUrl" class="avatar avatar-initials">{{ initials }}</div>
      </div>
      <div class="user-info">
        <div class="user-name">{{ displayName }}</div>
        <div class="user-specialty">{{ displayRole }}</div>
      </div>
    </div>

  </div>
</div>
`, styles: ['@charset "UTF-8";\n\n/* src/app/core/layout/sidebar/sidebar.component.scss */\n:host {\n  --primary: #14362D;\n  --primary-light: #1F5C4F;\n  --accent: #2E7D6B;\n  --active-bg: #E8F5F0;\n  --active-text: #14362D;\n  --active-border: #2E7D6B;\n  --hover-bg: rgba(255,255,255,0.09);\n  --text: #FFFFFF;\n  --text-muted: rgba(255,255,255,0.65);\n  --border: rgba(255,255,255,0.1);\n  --sidebar-w: 280px;\n  --sidebar-w-col: 80px;\n  --t: 220ms cubic-bezier(0.4, 0, 0.2, 1);\n}\n.sidebar-wrapper {\n  width: var(--sidebar-w);\n  background: var(--primary);\n  display: flex;\n  flex-direction: column;\n  height: 100vh;\n  position: fixed;\n  top: 0;\n  left: 0;\n  z-index: 1050;\n  transition: width var(--t);\n  overflow: hidden;\n  box-shadow: 2px 0 12px rgba(0, 0, 0, 0.1);\n}\n.sidebar-wrapper::-webkit-scrollbar {\n  width: 4px;\n}\n.sidebar-wrapper::-webkit-scrollbar-track {\n  background: transparent;\n}\n.sidebar-wrapper::-webkit-scrollbar-thumb {\n  background: var(--border);\n  border-radius: 4px;\n}\n.sidebar-wrapper.collapsed {\n  width: var(--sidebar-w-col);\n}\n@media (max-width: 767px) {\n  :host {\n    position: fixed;\n    top: 0;\n    left: 0;\n    z-index: 1050;\n    transform: translateX(-100%);\n    transition: transform var(--t);\n    height: 100vh;\n    display: block;\n  }\n  :host(.mobile-open) {\n    transform: translateX(0);\n    box-shadow: 4px 0 24px rgba(0, 0, 0, 0.22);\n  }\n  .sidebar-wrapper {\n    width: var(--sidebar-w) !important;\n    position: relative;\n    height: 100vh;\n  }\n}\n.brand-area {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 20px 18px;\n  border-bottom: 1px solid var(--border);\n  min-height: 64px;\n  flex-shrink: 0;\n}\n.logo-icon {\n  width: 38px;\n  height: 38px;\n  min-width: 38px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: transform 0.2s, filter 0.2s;\n}\n.sidebar-wrapper:hover .logo-icon {\n  transform: scale(1.06);\n}\n.brand-logo-img {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  display: block;\n  mix-blend-mode: screen;\n  filter: drop-shadow(0 0 5px rgba(0, 200, 140, 0.35));\n}\n.brand-text {\n  font-size: 1rem;\n  font-weight: 700;\n  color: var(--text);\n  white-space: nowrap;\n  overflow: hidden;\n}\n.sidebar-nav {\n  flex: 1;\n  padding: 10px 0;\n  overflow-y: auto;\n  overflow-x: hidden;\n}\n.nav-list {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}\n.nav-item {\n  margin-bottom: 2px;\n}\n.nav-link {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 18px;\n  margin: 0 8px;\n  border-radius: 10px;\n  color: var(--text-muted);\n  text-decoration: none;\n  font-size: 0.88rem;\n  font-weight: 500;\n  min-height: 48px;\n  cursor: pointer;\n  transition:\n    background var(--t),\n    color var(--t),\n    transform 80ms ease;\n  white-space: nowrap;\n}\n.nav-link:hover {\n  background: var(--hover-bg);\n  color: var(--text);\n  transform: translateX(2px);\n}\n.nav-link:active {\n  transform: scale(0.97);\n}\n.nav-link.active {\n  background: var(--active-bg);\n  color: var(--active-text);\n  font-weight: 700;\n}\n.nav-icon {\n  font-size: 1.1rem;\n  width: 22px;\n  min-width: 22px;\n  text-align: center;\n  transition: transform 0.15s;\n}\n.nav-link:hover .nav-icon {\n  transform: scale(1.12);\n}\n.nav-label {\n  flex: 1;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.bi-chevron-down,\n.bi-chevron-up {\n  font-size: 0.75rem;\n  transition: transform 0.2s;\n  flex-shrink: 0;\n}\n.submenu {\n  list-style: none;\n  padding: 0 8px 0 46px;\n  max-height: 0;\n  overflow: hidden;\n  transition: max-height 0.35s cubic-bezier(0.33, 1, 0.68, 1);\n}\n.submenu.open {\n  max-height: 280px;\n}\n.sub-link {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 9px 12px;\n  color: var(--text-muted);\n  text-decoration: none;\n  font-size: 0.82rem;\n  border-radius: 8px;\n  margin: 2px 0;\n  min-height: 36px;\n  transition: all var(--t);\n}\n.sub-link:hover {\n  background: var(--hover-bg);\n  color: var(--text);\n  padding-left: 16px;\n}\n.sub-link.active {\n  background: var(--active-bg);\n  color: var(--active-text);\n  font-weight: 600;\n  border-left: 3px solid var(--active-border);\n  padding-left: 9px;\n}\n.user-profile {\n  margin: 10px 10px 16px;\n  padding: 12px 14px;\n  background: rgba(255, 255, 255, 0.08);\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-shrink: 0;\n  transition: background 0.2s;\n}\n.user-profile:hover {\n  background: rgba(255, 255, 255, 0.13);\n}\n.avatar {\n  width: 40px;\n  height: 40px;\n  border-radius: 50%;\n  object-fit: cover;\n  border: 2px solid rgba(255, 255, 255, 0.3);\n  flex-shrink: 0;\n}\n.avatar-initials {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(255, 255, 255, 0.15);\n  color: white;\n  font-size: 14px;\n  font-weight: 700;\n  letter-spacing: 0.5px;\n}\n.user-info {\n  flex: 1;\n  overflow: hidden;\n}\n.user-name {\n  font-size: 0.85rem;\n  font-weight: 600;\n  margin: 0;\n  color: var(--text);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.user-specialty {\n  font-size: 0.7rem;\n  color: var(--text-muted);\n}\n.nav-link.direct-link.active {\n  background: var(--active-bg);\n  color: var(--active-text);\n  font-weight: 700;\n  border-left: 3px solid var(--active-border);\n  padding-left: 15px;\n}\n.nav-divider {\n  padding: 14px 20px 4px;\n  list-style: none;\n}\n.nav-divider span {\n  font-size: 0.68rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.8px;\n  color: rgba(255, 255, 255, 0.35);\n}\n.nav-divider-collapsed {\n  list-style: none;\n  margin: 8px 12px;\n  border-top: 1px solid var(--border);\n}\n.sidebar-wrapper.collapsed .brand-text,\n.sidebar-wrapper.collapsed .nav-label,\n.sidebar-wrapper.collapsed .bi-chevron-down,\n.sidebar-wrapper.collapsed .bi-chevron-up,\n.sidebar-wrapper.collapsed .user-profile,\n.sidebar-wrapper.collapsed .submenu {\n  display: none;\n}\n.sidebar-wrapper.collapsed .brand-area {\n  justify-content: center;\n  padding: 20px 0;\n}\n.sidebar-wrapper.collapsed .logo-icon {\n  margin: 0 auto;\n}\n.sidebar-wrapper.collapsed .nav-link {\n  justify-content: center;\n  padding: 12px 0;\n  margin: 2px 4px;\n}\n.sidebar-wrapper.collapsed .nav-link[title]::after {\n  content: attr(title);\n  position: absolute;\n  left: calc(100% + 10px);\n  top: 50%;\n  transform: translateY(-50%);\n  background: var(--primary-light);\n  color: #fff;\n  padding: 5px 12px;\n  border-radius: 8px;\n  font-size: 0.78rem;\n  white-space: nowrap;\n  pointer-events: none;\n  opacity: 0;\n  transition: opacity 0.15s;\n  z-index: 1200;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);\n}\n.sidebar-wrapper.collapsed .nav-link:hover::after {\n  opacity: 1;\n}\n.sidebar-wrapper.collapsed .nav-icon {\n  font-size: 1.3rem;\n  margin: 0;\n}\n/*# sourceMappingURL=sidebar.component.css.map */\n'] }]
  }], () => [{ type: ProfileService }], { collapsed: [{
    type: Input
  }], mobileOpen: [{
    type: Input
  }], closeMobile: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SidebarComponent, { className: "SidebarComponent", filePath: "app/core/layout/sidebar/sidebar.component.ts", lineNumber: 13 });
})();

// src/app/shared/services/notification.service.ts
var NotificationService = class _NotificationService {
  http;
  zone;
  base = `${environment.apiUrl}/notifications`;
  // ── Reactive state ─────────────────────────────────────────────────────────
  _notifications$ = new BehaviorSubject([]);
  notifications$ = this._notifications$.asObservable();
  _loading$ = new BehaviorSubject(false);
  loading$ = this._loading$.asObservable();
  // ── SSE ────────────────────────────────────────────────────────────────────
  eventSource = null;
  reconnectTimer = null;
  reconnectDelay = 3e3;
  // start at 3 s, backs off to 30 s
  constructor(http, zone) {
    this.http = http;
    this.zone = zone;
  }
  // ── Public API ─────────────────────────────────────────────────────────────
  get notifications() {
    return this._notifications$.value;
  }
  get unreadCount() {
    return this.notifications.filter((n) => !n.is_read).length;
  }
  /**
   * Connect to the SSE stream.
   * Call this once after the user logs in (from the header component).
   */
  connect(token) {
    if (this.eventSource)
      return;
    this.openSSE(token);
  }
  /** Disconnect and clean up. Called on logout. */
  disconnect() {
    this.closeSSE();
    clearTimeout(this.reconnectTimer);
    this._notifications$.next([]);
  }
  /** REST fallback — manually refresh the list (e.g. on first load before SSE connects). */
  refresh() {
    this._loading$.next(true);
    this.http.get(this.base).subscribe({
      next: (res) => {
        this._notifications$.next(res.data || []);
        this._loading$.next(false);
      },
      error: () => {
        this._loading$.next(false);
      }
    });
  }
  /** Mark a single notification as read */
  markRead(notifId) {
    this._notifications$.next(this.notifications.map((n) => n.notifId === notifId ? __spreadProps(__spreadValues({}, n), { is_read: true }) : n));
    return this.http.patch(`${this.base}/${encodeURIComponent(notifId)}/read`, {});
  }
  /** Mark all notifications as read */
  markAllRead() {
    this._notifications$.next(this.notifications.map((n) => __spreadProps(__spreadValues({}, n), { is_read: true })));
    return this.http.patch(`${this.base}/read-all`, {});
  }
  ngOnDestroy() {
    this.disconnect();
  }
  // ── SSE internals ──────────────────────────────────────────────────────────
  openSSE(token) {
    const url = `${this.base}/stream?token=${encodeURIComponent(token)}`;
    this.eventSource = new EventSource(url);
    this.eventSource.onmessage = (e) => {
      this.zone.run(() => this.handleMessage(e.data));
    };
    this.eventSource.onerror = () => {
      this.zone.run(() => {
        this.closeSSE();
        this.reconnectTimer = setTimeout(() => {
          this.reconnectDelay = Math.min(this.reconnectDelay * 2, 3e4);
          this.openSSE(token);
        }, this.reconnectDelay);
      });
    };
    this.eventSource.onopen = () => {
      this.zone.run(() => {
        this.reconnectDelay = 3e3;
      });
    };
  }
  closeSSE() {
    this.eventSource?.close();
    this.eventSource = null;
  }
  handleMessage(raw) {
    try {
      const payload = JSON.parse(raw);
      if (payload.type === "init" || payload.type === "update") {
        this._notifications$.next(payload.notifications || []);
      } else if (payload.type === "reload") {
        this.refresh();
      }
    } catch (_) {
    }
  }
  static \u0275fac = function NotificationService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NotificationService)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(NgZone));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _NotificationService, factory: _NotificationService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NotificationService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpClient }, { type: NgZone }], null);
})();

// src/app/core/layout/header/header.component.ts
function HeaderComponent_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.unreadCount, " ");
  }
}
function HeaderComponent_div_11_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 41);
    \u0275\u0275listener("click", function HeaderComponent_div_11_button_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.markAllRead());
    });
    \u0275\u0275text(1, " Mark all read ");
    \u0275\u0275elementEnd();
  }
}
function HeaderComponent_div_11_div_6_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(n_r4.message);
  }
}
function HeaderComponent_div_11_div_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275listener("click", function HeaderComponent_div_11_div_6_Template_div_click_0_listener() {
      const n_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.markRead(n_r4.notifId));
    });
    \u0275\u0275element(1, "i", 43);
    \u0275\u0275elementStart(2, "div", 44)(3, "div", 45);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, HeaderComponent_div_11_div_6_div_5_Template, 2, 1, "div", 46);
    \u0275\u0275elementStart(6, "div", 47);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const n_r4 = ctx.$implicit;
    \u0275\u0275classProp("notif-unread", !n_r4.is_read);
    \u0275\u0275advance();
    \u0275\u0275classProp("bi-bell-fill", n_r4.type === "activity")("bi-megaphone-fill", n_r4.type === "announcement")("text-success", n_r4.type === "activity")("text-primary", n_r4.type === "announcement");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(n_r4.title);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", n_r4.message);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(n_r4.time);
  }
}
function HeaderComponent_div_11_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49);
    \u0275\u0275text(1, "No notifications");
    \u0275\u0275elementEnd();
  }
}
function HeaderComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35)(1, "div", 36)(2, "strong", 37);
    \u0275\u0275text(3, "Notifications");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, HeaderComponent_div_11_button_4_Template, 2, 0, "button", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerStart(5);
    \u0275\u0275template(6, HeaderComponent_div_11_div_6_Template, 8, 13, "div", 39)(7, HeaderComponent_div_11_div_7_Template, 2, 0, "div", 40);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r0.unreadCount > 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r0.notifications);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.notifications.length === 0);
  }
}
function HeaderComponent_img_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 50);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r0.avatarUrl, \u0275\u0275sanitizeUrl);
  }
}
function HeaderComponent_span_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.initials);
  }
}
function HeaderComponent_img_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 50);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r0.avatarUrl, \u0275\u0275sanitizeUrl);
  }
}
function HeaderComponent_span_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.initials);
  }
}
var HeaderComponent = class _HeaderComponent {
  authService;
  profileService;
  notifService;
  tokenService;
  router;
  toggleSidebar = new EventEmitter();
  profile = null;
  avatarUrl = null;
  notifications = [];
  showNotifDropdown = false;
  subs = new Subscription();
  constructor(authService, profileService, notifService, tokenService, router) {
    this.authService = authService;
    this.profileService = profileService;
    this.notifService = notifService;
    this.tokenService = tokenService;
    this.router = router;
  }
  ngOnInit() {
    this.profileService.profile$.subscribe((p) => this.profile = p);
    this.profileService.avatar$.subscribe((url) => this.avatarUrl = url);
    this.profileService.load().subscribe();
    this.subs.add(this.notifService.notifications$.subscribe((n) => this.notifications = n));
    const token = this.tokenService.get();
    if (token)
      this.notifService.connect(token);
  }
  ngOnDestroy() {
    this.subs.unsubscribe();
  }
  get unreadCount() {
    return this.notifService.unreadCount;
  }
  get isLoadingNotifs() {
    return false;
  }
  // kept for template compat
  get displayName() {
    return this.profileService.fullName(this.profile) || this.profile?.email || "Member";
  }
  get initials() {
    return this.profileService.initials(this.profile);
  }
  get specialty() {
    return this.profile?.specialty || "Member";
  }
  get memberStatus() {
    return this.profile?.status === "active" ? "Active Member" : "Inactive Member";
  }
  toggleNotifDropdown() {
    this.showNotifDropdown = !this.showNotifDropdown;
  }
  markAllRead() {
    this.notifService.markAllRead().subscribe();
  }
  markRead(notifId) {
    this.notifService.markRead(notifId).subscribe();
  }
  onDocumentClick(e) {
    if (!e.target.closest(".notif-wrapper")) {
      this.showNotifDropdown = false;
    }
  }
  logout() {
    this.notifService.disconnect();
    this.authService.logout();
    this.router.navigate(["/auth/login"]);
  }
  static \u0275fac = function HeaderComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HeaderComponent)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(ProfileService), \u0275\u0275directiveInject(NotificationService), \u0275\u0275directiveInject(TokenService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HeaderComponent, selectors: [["app-header"]], hostBindings: function HeaderComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("click", function HeaderComponent_click_HostBindingHandler($event) {
        return ctx.onDocumentClick($event);
      }, false, \u0275\u0275resolveDocument);
    }
  }, outputs: { toggleSidebar: "toggleSidebar" }, decls: 44, vars: 10, consts: [["id", "content"], [1, "navbar", "navbar-expand-lg", "px-0", "px-lg-4", "header-clean"], [1, "container-fluid", "px-lg-0"], [1, "d-flex", "align-items-center", "gap-4"], ["aria-label", "Toggle sidebar navigation", "title", "Toggle sidebar", 1, "menu-toggle-btn", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-list", "fs-4"], ["role", "list", 1, "list-unstyled", "d-flex", "align-items-center", "mb-0", "gap-2"], ["role", "listitem", 1, "notif-wrapper", "position-relative"], ["aria-label", "Notifications", "title", "View notifications", 1, "btn", "btn-outline-secondary", "rounded-circle", "p-2", "position-relative", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-bell", "fs-5"], ["class", "position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger mt-2 ms-n2", 4, "ngIf"], ["class", "notif-dropdown shadow-lg border rounded-3 bg-white", "style", "position:absolute;top:48px;right:0;width:320px;z-index:1000;max-height:400px;overflow-y:auto;", 4, "ngIf"], ["role", "listitem", 1, "ms-3", "dropdown"], ["href", "#", "data-bs-toggle", "dropdown", "aria-expanded", "false", "aria-label", "Doctor profile menu", 3, "title"], [1, "avatar", "avatar-sm", "rounded-circle", "border", "border-2", "border-primary", "d-flex", "align-items-center", "justify-content-center", "bg-primary", "text-white", "fw-bold", "overflow-hidden", 2, "width", "36px", "height", "36px", "font-size", ".8rem"], ["alt", "Profile", "style", "width:100%;height:100%;object-fit:cover;border-radius:50%;", 3, "src", 4, "ngIf"], [4, "ngIf"], [1, "dropdown-menu", "dropdown-menu-end", "p-0", "shadow-lg", 2, "min-width", "260px"], [1, "d-flex", "gap-3", "align-items-center", "border-bottom", "px-4", "py-3"], [1, "avatar", "avatar-md", "rounded-circle", "d-flex", "align-items-center", "justify-content-center", "bg-primary", "text-white", "fw-bold", "flex-shrink-0", "overflow-hidden", 2, "width", "44px", "height", "44px", "font-size", "1rem"], [1, "mb-0", "fs-6"], [1, "text-muted"], [1, "p-2"], ["routerLink", "/member/dashboard", 1, "dropdown-item"], [1, "bi", "bi-house-door", "me-2"], ["routerLink", "/member/account-settings", 1, "dropdown-item"], [1, "bi", "bi-gear", "me-2"], ["routerLink", "/member/certificates", 1, "dropdown-item"], [1, "bi", "bi-file-text", "me-2"], ["routerLink", "/member/cpd", 1, "dropdown-item"], [1, "bi", "bi-graph-up", "me-2"], [1, "border-top", "p-3"], [1, "dropdown-item", "text-danger", 3, "click"], [1, "bi", "bi-box-arrow-right", "me-2"], [1, "position-absolute", "top-0", "start-100", "translate-middle", "badge", "rounded-pill", "bg-danger", "mt-2", "ms-n2"], [1, "notif-dropdown", "shadow-lg", "border", "rounded-3", "bg-white", 2, "position", "absolute", "top", "48px", "right", "0", "width", "320px", "z-index", "1000", "max-height", "400px", "overflow-y", "auto"], [1, "d-flex", "align-items-center", "justify-content-between", "px-3", "py-2", "border-bottom"], [2, "font-size", ".88rem"], ["class", "btn btn-sm btn-link p-0 text-success text-decoration-none", "style", "font-size:.75rem;", 3, "click", 4, "ngIf"], ["class", "d-flex gap-2 px-3 py-2 border-bottom notif-item", 3, "notif-unread", "click", 4, "ngFor", "ngForOf"], ["class", "text-center text-muted py-3", "style", "font-size:.85rem;", 4, "ngIf"], [1, "btn", "btn-sm", "btn-link", "p-0", "text-success", "text-decoration-none", 2, "font-size", ".75rem", 3, "click"], [1, "d-flex", "gap-2", "px-3", "py-2", "border-bottom", "notif-item", 3, "click"], [1, "bi", "mt-1", "flex-shrink-0", 2, "font-size", ".8rem"], [2, "min-width", "0"], [2, "font-size", ".82rem", "font-weight", "600", "color", "#111827"], ["style", "font-size:.78rem;color:#6B7280;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;", 4, "ngIf"], [2, "font-size", ".72rem", "color", "#9CA3AF"], [2, "font-size", ".78rem", "color", "#6B7280", "white-space", "nowrap", "overflow", "hidden", "text-overflow", "ellipsis"], [1, "text-center", "text-muted", "py-3", 2, "font-size", ".85rem"], ["alt", "Profile", 2, "width", "100%", "height", "100%", "object-fit", "cover", "border-radius", "50%", 3, "src"]], template: function HeaderComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "header", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "button", 4);
      \u0275\u0275listener("click", function HeaderComponent_Template_button_click_4_listener() {
        return ctx.toggleSidebar.emit();
      });
      \u0275\u0275element(5, "i", 5);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(6, "ul", 6)(7, "li", 7)(8, "button", 8);
      \u0275\u0275listener("click", function HeaderComponent_Template_button_click_8_listener() {
        return ctx.toggleNotifDropdown();
      });
      \u0275\u0275element(9, "i", 9);
      \u0275\u0275template(10, HeaderComponent_span_10_Template, 2, 1, "span", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275template(11, HeaderComponent_div_11_Template, 8, 3, "div", 11);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "li", 12)(13, "a", 13)(14, "div", 14);
      \u0275\u0275template(15, HeaderComponent_img_15_Template, 1, 1, "img", 15)(16, HeaderComponent_span_16_Template, 2, 1, "span", 16);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(17, "div", 17)(18, "div", 18)(19, "div", 19);
      \u0275\u0275template(20, HeaderComponent_img_20_Template, 1, 1, "img", 15)(21, HeaderComponent_span_21_Template, 2, 1, "span", 16);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "div")(23, "h5", 20);
      \u0275\u0275text(24);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "small", 21);
      \u0275\u0275text(26);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(27, "div", 22)(28, "a", 23);
      \u0275\u0275element(29, "i", 24);
      \u0275\u0275text(30, "Dashboard");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "a", 25);
      \u0275\u0275element(32, "i", 26);
      \u0275\u0275text(33, "Account Settings");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "a", 27);
      \u0275\u0275element(35, "i", 28);
      \u0275\u0275text(36, "My Certificates");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "a", 29);
      \u0275\u0275element(38, "i", 30);
      \u0275\u0275text(39, "CPD Tracker");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(40, "div", 31)(41, "a", 32);
      \u0275\u0275listener("click", function HeaderComponent_Template_a_click_41_listener() {
        return ctx.logout();
      });
      \u0275\u0275element(42, "i", 33);
      \u0275\u0275text(43, "Logout");
      \u0275\u0275elementEnd()()()()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(10);
      \u0275\u0275property("ngIf", ctx.unreadCount > 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showNotifDropdown);
      \u0275\u0275advance(2);
      \u0275\u0275property("title", ctx.displayName);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.avatarUrl);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.avatarUrl);
      \u0275\u0275advance(4);
      \u0275\u0275property("ngIf", ctx.avatarUrl);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.avatarUrl);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.displayName);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate2("", ctx.specialty, " \xB7 ", ctx.memberStatus, "");
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, RouterLink], styles: ["\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #E2E8E6;\n  --text: #0F2018;\n  --text-2: #4B5C55;\n  --text-3: #7B9085;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --t: 200ms ease;\n}\n.header-clean[_ngcontent-%COMP%] {\n  background: var(--card);\n  border-bottom: 1px solid var(--border);\n  padding: 0.75rem 1rem;\n  box-shadow: var(--shadow-sm);\n  position: sticky;\n  top: 0;\n  z-index: 1030;\n  background-color: var(--card);\n  transition: box-shadow var(--t);\n}\n@media (min-width: 992px) {\n  .header-clean[_ngcontent-%COMP%] {\n    padding-left: 1.5rem;\n    padding-right: 1.5rem;\n  }\n}\n.navbar[_ngcontent-%COMP%] {\n  background: transparent;\n}\n.menu-toggle-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: var(--primary);\n  font-size: 1.5rem;\n  cursor: pointer;\n  transition: var(--t);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 40px;\n  height: 40px;\n  border-radius: 50%;\n}\n.menu-toggle-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n}\n.menu-toggle-btn[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  transform: scale(1.02);\n  color: var(--accent);\n}\n.menu-toggle-btn[_ngcontent-%COMP%]:active {\n  transform: scale(0.96);\n}\n.btn-outline-secondary[_ngcontent-%COMP%] {\n  border: 1px solid var(--border);\n  background: var(--card);\n  color: var(--text-2);\n  transition: var(--t);\n  width: 40px;\n  height: 40px;\n  padding: 0;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n}\n.btn-outline-secondary[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.btn-outline-secondary[_ngcontent-%COMP%]:hover   i[_ngcontent-%COMP%] {\n  color: var(--primary);\n}\n.avatar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  flex-shrink: 0;\n}\n.avatar.avatar-sm[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  font-size: 0.9rem;\n  font-weight: 600;\n}\n.avatar.avatar-md[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  font-size: 1.1rem;\n  font-weight: 700;\n}\n.avatar[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.dropdown-menu[_ngcontent-%COMP%] {\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  background: var(--card);\n  box-shadow: var(--shadow-lg);\n  margin-top: 0.75rem;\n  min-width: 260px;\n  animation: _ngcontent-%COMP%_fadeInDown 0.2s ease;\n}\n.dropdown-menu[_ngcontent-%COMP%]   .dropdown-item[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  padding: 0.6rem 1rem;\n  color: var(--text-2);\n  transition: var(--t);\n  border-radius: var(--r);\n  margin: 0 0.25rem;\n  width: calc(100% - 0.5rem);\n}\n.dropdown-menu[_ngcontent-%COMP%]   .dropdown-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  width: 1.25rem;\n  text-align: center;\n  color: var(--text-3);\n  transition: var(--t);\n}\n.dropdown-menu[_ngcontent-%COMP%]   .dropdown-item[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  color: var(--primary-hover) !important;\n  font-weight: 600;\n  transform: translateX(2px);\n}\n.dropdown-menu[_ngcontent-%COMP%]   .dropdown-item[_ngcontent-%COMP%]:hover   i[_ngcontent-%COMP%] {\n  color: var(--primary-hover);\n}\n.dropdown-menu[_ngcontent-%COMP%]   .dropdown-item.text-danger[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.dropdown-menu[_ngcontent-%COMP%]   .dropdown-item.text-danger[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.dropdown-menu[_ngcontent-%COMP%]   .dropdown-item.text-danger[_ngcontent-%COMP%]:hover {\n  background: #FEF2F2;\n  color: var(--danger) !important;\n  font-weight: 600;\n}\n.dropdown-menu[_ngcontent-%COMP%]   .border-bottom[_ngcontent-%COMP%] {\n  border-bottom-color: var(--border) !important;\n}\n.dropdown-menu[_ngcontent-%COMP%]   .border-top[_ngcontent-%COMP%] {\n  border-top-color: var(--border) !important;\n}\n.dropdown-menu[_ngcontent-%COMP%]   .d-flex[_ngcontent-%COMP%]   .avatar-md[_ngcontent-%COMP%] {\n  border: 2px solid rgba(46, 125, 107, 0.2);\n}\n.dropdown-menu[_ngcontent-%COMP%]   .d-flex[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  font-weight: 700;\n  color: var(--text);\n}\n.dropdown-menu[_ngcontent-%COMP%]   .d-flex[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  color: var(--text-3);\n}\n.notif-wrapper[_ngcontent-%COMP%]   .notif-dropdown[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 48px;\n  right: 0;\n  width: 320px;\n  max-height: 400px;\n  overflow-y: auto;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  box-shadow: var(--shadow-lg);\n  z-index: 1050;\n  animation: _ngcontent-%COMP%_fadeInDown 0.2s ease;\n}\n.notif-wrapper[_ngcontent-%COMP%]   .notif-dropdown[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 4px;\n}\n.notif-wrapper[_ngcontent-%COMP%]   .notif-dropdown[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: var(--bg);\n}\n.notif-wrapper[_ngcontent-%COMP%]   .notif-dropdown[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: var(--border);\n  border-radius: 4px;\n}\n.notif-wrapper[_ngcontent-%COMP%]   .notif-dropdown[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%]:first-child {\n  background: var(--bg);\n  border-bottom: 1px solid var(--border);\n  padding: 0.75rem 1rem;\n}\n.notif-wrapper[_ngcontent-%COMP%]   .notif-dropdown[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%]:first-child   strong[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  font-weight: 700;\n  color: var(--text);\n}\n.notif-wrapper[_ngcontent-%COMP%]   .notif-dropdown[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%]:first-child   .btn-link[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: var(--accent);\n}\n.notif-wrapper[_ngcontent-%COMP%]   .notif-dropdown[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%]:first-child   .btn-link[_ngcontent-%COMP%]:hover {\n  color: var(--primary);\n  text-decoration: none;\n}\n.notif-wrapper[_ngcontent-%COMP%]   .notif-dropdown[_ngcontent-%COMP%]   .d-flex.gap-2[_ngcontent-%COMP%] {\n  padding: 0.75rem 1rem;\n  border-bottom: 1px solid var(--border);\n  transition: var(--t);\n  cursor: pointer;\n}\n.notif-wrapper[_ngcontent-%COMP%]   .notif-dropdown[_ngcontent-%COMP%]   .d-flex.gap-2[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light) !important;\n}\n.notif-wrapper[_ngcontent-%COMP%]   .notif-dropdown[_ngcontent-%COMP%]   .d-flex.gap-2[_ngcontent-%COMP%]:hover   .fw-semibold[_ngcontent-%COMP%], \n.notif-wrapper[_ngcontent-%COMP%]   .notif-dropdown[_ngcontent-%COMP%]   .d-flex.gap-2[_ngcontent-%COMP%]:hover   div[_ngcontent-%COMP%], \n.notif-wrapper[_ngcontent-%COMP%]   .notif-dropdown[_ngcontent-%COMP%]   .d-flex.gap-2[_ngcontent-%COMP%]:hover   span[_ngcontent-%COMP%], \n.notif-wrapper[_ngcontent-%COMP%]   .notif-dropdown[_ngcontent-%COMP%]   .d-flex.gap-2[_ngcontent-%COMP%]:hover   small[_ngcontent-%COMP%] {\n  color: var(--primary) !important;\n}\n.notif-wrapper[_ngcontent-%COMP%]   .notif-dropdown[_ngcontent-%COMP%]   .d-flex.gap-2[_ngcontent-%COMP%]:hover   i[_ngcontent-%COMP%] {\n  color: var(--primary) !important;\n}\n.notif-wrapper[_ngcontent-%COMP%]   .notif-dropdown[_ngcontent-%COMP%]   .d-flex.gap-2[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: var(--success);\n  margin-top: 2px;\n}\n.notif-wrapper[_ngcontent-%COMP%]   .notif-dropdown[_ngcontent-%COMP%]   .d-flex.gap-2[_ngcontent-%COMP%]   .fw-semibold[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: var(--text);\n}\n.notif-wrapper[_ngcontent-%COMP%]   .notif-dropdown[_ngcontent-%COMP%]   .d-flex.gap-2[_ngcontent-%COMP%]   .text-muted[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  color: var(--text-3);\n}\n.notif-wrapper[_ngcontent-%COMP%]   .notif-dropdown[_ngcontent-%COMP%]   .d-flex.gap-2[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 0.65rem;\n  color: var(--text-3);\n}\n.notif-wrapper[_ngcontent-%COMP%]   .notif-dropdown[_ngcontent-%COMP%]   .text-center[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: var(--text-3);\n  padding: 1rem;\n}\n.badge.bg-danger[_ngcontent-%COMP%] {\n  background-color: var(--danger) !important;\n  font-size: 0.6rem;\n  padding: 0.2rem 0.45rem;\n  border-radius: 30px;\n  font-weight: 600;\n}\n@keyframes _ngcontent-%COMP%_fadeInDown {\n  from {\n    opacity: 0;\n    transform: translateY(-10px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@media (max-width: 768px) {\n  .header-clean[_ngcontent-%COMP%] {\n    padding: 0.5rem 1rem;\n  }\n  .menu-toggle-btn[_ngcontent-%COMP%] {\n    width: 36px;\n    height: 36px;\n  }\n  .avatar.avatar-sm[_ngcontent-%COMP%] {\n    width: 36px;\n    height: 36px;\n  }\n  .notif-dropdown[_ngcontent-%COMP%] {\n    width: 280px;\n    right: -10px;\n  }\n}\n.notif-item[_ngcontent-%COMP%] {\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.notif-item[_ngcontent-%COMP%]:hover {\n  background: #f8fafb !important;\n}\n.notif-unread[_ngcontent-%COMP%] {\n  background: #f0fdf4 !important;\n  border-left: 3px solid #14362D;\n}\n/*# sourceMappingURL=header.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HeaderComponent, [{
    type: Component,
    args: [{ selector: "app-header", standalone: true, imports: [CommonModule, RouterLink], template: `<header id="content">\r
  <div class="navbar navbar-expand-lg px-0 px-lg-4 header-clean">\r
    <div class="container-fluid px-lg-0">\r
      <div class="d-flex align-items-center gap-4">\r
        <!-- Menu button -->\r
        <button class="menu-toggle-btn"\r
                (click)="toggleSidebar.emit()"\r
                aria-label="Toggle sidebar navigation"\r
                title="Toggle sidebar">\r
          <i class="bi bi-list fs-4" aria-hidden="true"></i>\r
        </button>\r
      </div>\r
\r
      <ul class="list-unstyled d-flex align-items-center mb-0 gap-2" role="list">\r
\r
        <!-- Notification bell -->\r
        <li role="listitem" class="notif-wrapper position-relative">\r
          <button class="btn btn-outline-secondary rounded-circle p-2 position-relative"\r
                  (click)="toggleNotifDropdown()"\r
                  aria-label="Notifications"\r
                  title="View notifications">\r
            <i class="bi bi-bell fs-5" aria-hidden="true"></i>\r
            <span *ngIf="unreadCount > 0"\r
                  class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger mt-2 ms-n2">\r
              {{ unreadCount }}\r
            </span>\r
          </button>\r
          <!-- Inline dropdown (real data) -->\r
          <div *ngIf="showNotifDropdown"\r
               class="notif-dropdown shadow-lg border rounded-3 bg-white"\r
               style="position:absolute;top:48px;right:0;width:320px;z-index:1000;max-height:400px;overflow-y:auto;">\r
            <div class="d-flex align-items-center justify-content-between px-3 py-2 border-bottom">\r
              <strong style="font-size:.88rem;">Notifications</strong>\r
              <button *ngIf="unreadCount > 0"\r
                      class="btn btn-sm btn-link p-0 text-success text-decoration-none"\r
                      style="font-size:.75rem;"\r
                      (click)="markAllRead()">\r
                Mark all read\r
              </button>\r
            </div>\r
            <ng-container>\r
              <div *ngFor="let n of notifications"\r
                   class="d-flex gap-2 px-3 py-2 border-bottom notif-item"\r
                   [class.notif-unread]="!n.is_read"\r
                   (click)="markRead(n.notifId)">\r
                <i class="bi mt-1 flex-shrink-0"\r
                   [class.bi-bell-fill]="n.type === 'activity'"\r
                   [class.bi-megaphone-fill]="n.type === 'announcement'"\r
                   [class.text-success]="n.type === 'activity'"\r
                   [class.text-primary]="n.type === 'announcement'"\r
                   style="font-size:.8rem;"></i>\r
                <div style="min-width:0;">\r
                  <div style="font-size:.82rem;font-weight:600;color:#111827;">{{ n.title }}</div>\r
                  <div *ngIf="n.message" style="font-size:.78rem;color:#6B7280;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">{{ n.message }}</div>\r
                  <div style="font-size:.72rem;color:#9CA3AF;">{{ n.time }}</div>\r
                </div>\r
              </div>\r
              <div *ngIf="notifications.length === 0" class="text-center text-muted py-3" style="font-size:.85rem;">No notifications</div>\r
            </ng-container>\r
          </div>\r
        </li>\r
\r
        <!-- Profile dropdown -->\r
        <li class="ms-3 dropdown" role="listitem">\r
          <a href="#" data-bs-toggle="dropdown"\r
             aria-expanded="false"\r
             aria-label="Doctor profile menu"\r
             [title]="displayName">\r
            <div class="avatar avatar-sm rounded-circle border border-2 border-primary\r
                        d-flex align-items-center justify-content-center\r
                        bg-primary text-white fw-bold overflow-hidden"\r
                 style="width:36px;height:36px;font-size:.8rem;">\r
              <img *ngIf="avatarUrl" [src]="avatarUrl" alt="Profile"\r
                   style="width:100%;height:100%;object-fit:cover;border-radius:50%;" />\r
              <span *ngIf="!avatarUrl">{{ initials }}</span>\r
            </div>\r
          </a>\r
          <div class="dropdown-menu dropdown-menu-end p-0 shadow-lg" style="min-width: 260px;">\r
            <div class="d-flex gap-3 align-items-center border-bottom px-4 py-3">\r
              <div class="avatar avatar-md rounded-circle\r
                          d-flex align-items-center justify-content-center\r
                          bg-primary text-white fw-bold flex-shrink-0 overflow-hidden"\r
                   style="width:44px;height:44px;font-size:1rem;">\r
                <img *ngIf="avatarUrl" [src]="avatarUrl" alt="Profile"\r
                     style="width:100%;height:100%;object-fit:cover;border-radius:50%;" />\r
                <span *ngIf="!avatarUrl">{{ initials }}</span>\r
              </div>\r
              <div>\r
                <h5 class="mb-0 fs-6">{{ displayName }}</h5>\r
                <small class="text-muted">{{ specialty }} \xB7 {{ memberStatus }}</small>\r
              </div>\r
            </div>\r
            <div class="p-2">\r
              <a class="dropdown-item" routerLink="/member/dashboard"><i class="bi bi-house-door me-2"></i>Dashboard</a>\r
              <a class="dropdown-item" routerLink="/member/account-settings"><i class="bi bi-gear me-2"></i>Account Settings</a>\r
              <a class="dropdown-item" routerLink="/member/certificates"><i class="bi bi-file-text me-2"></i>My Certificates</a>\r
              <a class="dropdown-item" routerLink="/member/cpd"><i class="bi bi-graph-up me-2"></i>CPD Tracker</a>\r
            </div>\r
            <div class="border-top p-3">\r
              <a class="dropdown-item text-danger" (click)="logout()"><i class="bi bi-box-arrow-right me-2"></i>Logout</a>\r
            </div>\r
          </div>\r
        </li>\r
      </ul>\r
    </div>\r
  </div>\r
\r
</header>`, styles: ["/* src/app/core/layout/header/header.component.scss */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #E2E8E6;\n  --text: #0F2018;\n  --text-2: #4B5C55;\n  --text-3: #7B9085;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --t: 200ms ease;\n}\n.header-clean {\n  background: var(--card);\n  border-bottom: 1px solid var(--border);\n  padding: 0.75rem 1rem;\n  box-shadow: var(--shadow-sm);\n  position: sticky;\n  top: 0;\n  z-index: 1030;\n  background-color: var(--card);\n  transition: box-shadow var(--t);\n}\n@media (min-width: 992px) {\n  .header-clean {\n    padding-left: 1.5rem;\n    padding-right: 1.5rem;\n  }\n}\n.navbar {\n  background: transparent;\n}\n.menu-toggle-btn {\n  background: none;\n  border: none;\n  color: var(--primary);\n  font-size: 1.5rem;\n  cursor: pointer;\n  transition: var(--t);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 40px;\n  height: 40px;\n  border-radius: 50%;\n}\n.menu-toggle-btn i {\n  font-size: 1.5rem;\n}\n.menu-toggle-btn:hover {\n  background: var(--accent-light);\n  transform: scale(1.02);\n  color: var(--accent);\n}\n.menu-toggle-btn:active {\n  transform: scale(0.96);\n}\n.btn-outline-secondary {\n  border: 1px solid var(--border);\n  background: var(--card);\n  color: var(--text-2);\n  transition: var(--t);\n  width: 40px;\n  height: 40px;\n  padding: 0;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n}\n.btn-outline-secondary:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.btn-outline-secondary:hover i {\n  color: var(--primary);\n}\n.avatar {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  flex-shrink: 0;\n}\n.avatar.avatar-sm {\n  width: 40px;\n  height: 40px;\n  font-size: 0.9rem;\n  font-weight: 600;\n}\n.avatar.avatar-md {\n  width: 48px;\n  height: 48px;\n  font-size: 1.1rem;\n  font-weight: 700;\n}\n.avatar img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.dropdown-menu {\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  background: var(--card);\n  box-shadow: var(--shadow-lg);\n  margin-top: 0.75rem;\n  min-width: 260px;\n  animation: fadeInDown 0.2s ease;\n}\n.dropdown-menu .dropdown-item {\n  font-size: 0.85rem;\n  padding: 0.6rem 1rem;\n  color: var(--text-2);\n  transition: var(--t);\n  border-radius: var(--r);\n  margin: 0 0.25rem;\n  width: calc(100% - 0.5rem);\n}\n.dropdown-menu .dropdown-item i {\n  width: 1.25rem;\n  text-align: center;\n  color: var(--text-3);\n  transition: var(--t);\n}\n.dropdown-menu .dropdown-item:hover {\n  background: var(--accent-light);\n  color: var(--primary-hover) !important;\n  font-weight: 600;\n  transform: translateX(2px);\n}\n.dropdown-menu .dropdown-item:hover i {\n  color: var(--primary-hover);\n}\n.dropdown-menu .dropdown-item.text-danger {\n  color: var(--danger);\n}\n.dropdown-menu .dropdown-item.text-danger i {\n  color: var(--danger);\n}\n.dropdown-menu .dropdown-item.text-danger:hover {\n  background: #FEF2F2;\n  color: var(--danger) !important;\n  font-weight: 600;\n}\n.dropdown-menu .border-bottom {\n  border-bottom-color: var(--border) !important;\n}\n.dropdown-menu .border-top {\n  border-top-color: var(--border) !important;\n}\n.dropdown-menu .d-flex .avatar-md {\n  border: 2px solid rgba(46, 125, 107, 0.2);\n}\n.dropdown-menu .d-flex h5 {\n  font-size: 0.9rem;\n  font-weight: 700;\n  color: var(--text);\n}\n.dropdown-menu .d-flex small {\n  font-size: 0.7rem;\n  color: var(--text-3);\n}\n.notif-wrapper .notif-dropdown {\n  position: absolute;\n  top: 48px;\n  right: 0;\n  width: 320px;\n  max-height: 400px;\n  overflow-y: auto;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  box-shadow: var(--shadow-lg);\n  z-index: 1050;\n  animation: fadeInDown 0.2s ease;\n}\n.notif-wrapper .notif-dropdown::-webkit-scrollbar {\n  width: 4px;\n}\n.notif-wrapper .notif-dropdown::-webkit-scrollbar-track {\n  background: var(--bg);\n}\n.notif-wrapper .notif-dropdown::-webkit-scrollbar-thumb {\n  background: var(--border);\n  border-radius: 4px;\n}\n.notif-wrapper .notif-dropdown > div:first-child {\n  background: var(--bg);\n  border-bottom: 1px solid var(--border);\n  padding: 0.75rem 1rem;\n}\n.notif-wrapper .notif-dropdown > div:first-child strong {\n  font-size: 0.85rem;\n  font-weight: 700;\n  color: var(--text);\n}\n.notif-wrapper .notif-dropdown > div:first-child .btn-link {\n  font-size: 0.75rem;\n  color: var(--accent);\n}\n.notif-wrapper .notif-dropdown > div:first-child .btn-link:hover {\n  color: var(--primary);\n  text-decoration: none;\n}\n.notif-wrapper .notif-dropdown .d-flex.gap-2 {\n  padding: 0.75rem 1rem;\n  border-bottom: 1px solid var(--border);\n  transition: var(--t);\n  cursor: pointer;\n}\n.notif-wrapper .notif-dropdown .d-flex.gap-2:hover {\n  background: var(--accent-light) !important;\n}\n.notif-wrapper .notif-dropdown .d-flex.gap-2:hover .fw-semibold,\n.notif-wrapper .notif-dropdown .d-flex.gap-2:hover div,\n.notif-wrapper .notif-dropdown .d-flex.gap-2:hover span,\n.notif-wrapper .notif-dropdown .d-flex.gap-2:hover small {\n  color: var(--primary) !important;\n}\n.notif-wrapper .notif-dropdown .d-flex.gap-2:hover i {\n  color: var(--primary) !important;\n}\n.notif-wrapper .notif-dropdown .d-flex.gap-2 i {\n  font-size: 0.85rem;\n  color: var(--success);\n  margin-top: 2px;\n}\n.notif-wrapper .notif-dropdown .d-flex.gap-2 .fw-semibold {\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: var(--text);\n}\n.notif-wrapper .notif-dropdown .d-flex.gap-2 .text-muted {\n  font-size: 0.7rem;\n  color: var(--text-3);\n}\n.notif-wrapper .notif-dropdown .d-flex.gap-2 small {\n  font-size: 0.65rem;\n  color: var(--text-3);\n}\n.notif-wrapper .notif-dropdown .text-center {\n  font-size: 0.8rem;\n  color: var(--text-3);\n  padding: 1rem;\n}\n.badge.bg-danger {\n  background-color: var(--danger) !important;\n  font-size: 0.6rem;\n  padding: 0.2rem 0.45rem;\n  border-radius: 30px;\n  font-weight: 600;\n}\n@keyframes fadeInDown {\n  from {\n    opacity: 0;\n    transform: translateY(-10px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@media (max-width: 768px) {\n  .header-clean {\n    padding: 0.5rem 1rem;\n  }\n  .menu-toggle-btn {\n    width: 36px;\n    height: 36px;\n  }\n  .avatar.avatar-sm {\n    width: 36px;\n    height: 36px;\n  }\n  .notif-dropdown {\n    width: 280px;\n    right: -10px;\n  }\n}\n.notif-item {\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.notif-item:hover {\n  background: #f8fafb !important;\n}\n.notif-unread {\n  background: #f0fdf4 !important;\n  border-left: 3px solid #14362D;\n}\n/*# sourceMappingURL=header.component.css.map */\n"] }]
  }], () => [{ type: AuthService }, { type: ProfileService }, { type: NotificationService }, { type: TokenService }, { type: Router }], { toggleSidebar: [{
    type: Output
  }], onDocumentClick: [{
    type: HostListener,
    args: ["document:click", ["$event"]]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HeaderComponent, { className: "HeaderComponent", filePath: "app/core/layout/header/header.component.ts", lineNumber: 19 });
})();

// src/app/core/layout/footer/footer.component.ts
function FooterComponent_a_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const link_r1 = ctx.$implicit;
    \u0275\u0275property("routerLink", link_r1.route);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(link_r1.label);
  }
}
var FooterComponent = class _FooterComponent {
  year = (/* @__PURE__ */ new Date()).getFullYear();
  aboutLinks = [
    { label: "About the Society", route: "/member/about" },
    { label: "Board of Directors", route: "/member/board" },
    { label: "Membership Benefits", route: "/member/benefits" },
    { label: "CPD Guidelines", route: "/member/cpd-guidelines" },
    { label: "Privacy Policy", route: "/member/privacy" }
  ];
  static \u0275fac = function FooterComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FooterComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FooterComponent, selectors: [["app-footer"]], decls: 33, vars: 2, consts: [[1, "site-footer"], [1, "footer-panel"], [1, "footer-panel-inner"], [1, "fp-brand"], [1, "bi", "bi-shield-heart-fill"], [1, "fp-links"], ["class", "fp-link", 3, "routerLink", 4, "ngFor", "ngForOf"], [1, "fp-contact"], [1, "bi", "bi-geo-alt-fill"], [1, "bi", "bi-envelope-fill"], [1, "bi", "bi-telephone-fill"], [1, "footer-bar"], [1, "bar-left"], [1, "bar-right"], [1, "accred-badge"], [1, "bar-ver"], [1, "fp-link", 3, "routerLink"]], template: function FooterComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "footer", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275elementStart(5, "span");
      \u0275\u0275text(6, "PMS Portal \u2014 Pampanga Medical Society");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "div", 5);
      \u0275\u0275template(8, FooterComponent_a_8_Template, 2, 2, "a", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "div", 7)(10, "span");
      \u0275\u0275element(11, "i", 8);
      \u0275\u0275text(12, " City of San Fernando, Pampanga");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "span");
      \u0275\u0275element(14, "i", 9);
      \u0275\u0275text(15, " info@pampangamedical.org");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "span");
      \u0275\u0275element(17, "i", 10);
      \u0275\u0275text(18, " (045) 800-1234");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(19, "div", 11)(20, "div", 12);
      \u0275\u0275element(21, "i", 4);
      \u0275\u0275elementStart(22, "span");
      \u0275\u0275text(23);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(24, "div", 13)(25, "span", 14);
      \u0275\u0275text(26, "PRC");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "span", 14);
      \u0275\u0275text(28, "PMA");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "span", 14);
      \u0275\u0275text(30, "DOH");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "span", 15);
      \u0275\u0275text(32, "v1.0.0");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(8);
      \u0275\u0275property("ngForOf", ctx.aboutLinks);
      \u0275\u0275advance(15);
      \u0275\u0275textInterpolate1("\xA9 ", ctx.year, " Pampanga Medical Society");
    }
  }, dependencies: [CommonModule, NgForOf, RouterModule, RouterLink], styles: ['@charset "UTF-8";\n\n\n\n.site-footer[_ngcontent-%COMP%] {\n  position: relative;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  overflow: hidden;\n}\n.footer-panel[_ngcontent-%COMP%] {\n  background: #14362D;\n  color: rgba(255, 255, 255, 0.75);\n  max-height: 0;\n  overflow: hidden;\n  transition: max-height 320ms cubic-bezier(0.4, 0, 0.2, 1);\n}\n.site-footer[_ngcontent-%COMP%]:hover   .footer-panel[_ngcontent-%COMP%] {\n  max-height: 160px;\n}\n.footer-panel-inner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 16px;\n  padding: 20px 32px 16px;\n  font-size: 12px;\n}\n@media (max-width: 768px) {\n  .footer-panel-inner[_ngcontent-%COMP%] {\n    padding: 16px 16px 12px;\n  }\n}\n.fp-brand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-weight: 700;\n  color: white;\n  font-size: 13px;\n}\n.fp-brand[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #4ade80;\n  font-size: 15px;\n}\n.fp-links[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px 16px;\n}\n.fp-link[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.6);\n  text-decoration: none;\n  font-size: 12px;\n  transition: color 150ms;\n}\n.fp-link[_ngcontent-%COMP%]:hover {\n  color: white;\n}\n.fp-contact[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.5);\n}\n.fp-contact[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.fp-contact[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #2E7D6B;\n  font-size: 11px;\n}\n.footer-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 10px 32px;\n  background: #0E2A23;\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.4);\n  gap: 12px;\n  flex-wrap: wrap;\n}\n@media (max-width: 600px) {\n  .footer-bar[_ngcontent-%COMP%] {\n    padding: 8px 16px;\n    flex-direction: column;\n    gap: 6px;\n  }\n}\n.bar-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n}\n.bar-left[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #2E7D6B;\n  font-size: 12px;\n}\n.bar-right[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.accred-badge[_ngcontent-%COMP%] {\n  padding: 2px 8px;\n  border: 1px solid rgba(255, 255, 255, 0.15);\n  border-radius: 20px;\n  font-size: 9px;\n  font-weight: 700;\n  color: rgba(255, 255, 255, 0.45);\n  letter-spacing: 0.4px;\n  transition: 150ms;\n}\n.accred-badge[_ngcontent-%COMP%]:hover {\n  border-color: #2E7D6B;\n  color: rgba(255, 255, 255, 0.8);\n}\n.bar-ver[_ngcontent-%COMP%] {\n  font-size: 10px;\n  opacity: 0.35;\n  padding-left: 4px;\n  border-left: 1px solid rgba(255, 255, 255, 0.15);\n}\n/*# sourceMappingURL=footer.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FooterComponent, [{
    type: Component,
    args: [{ selector: "app-footer", standalone: true, imports: [CommonModule, RouterModule], template: '<footer class="site-footer">\n\n  <!-- Hover panel (slides up on hover) -->\n  <div class="footer-panel">\n    <div class="footer-panel-inner">\n      <div class="fp-brand">\n        <i class="bi bi-shield-heart-fill"></i>\n        <span>PMS Portal \u2014 Pampanga Medical Society</span>\n      </div>\n      <div class="fp-links">\n        <a *ngFor="let link of aboutLinks" [routerLink]="link.route" class="fp-link">{{ link.label }}</a>\n      </div>\n      <div class="fp-contact">\n        <span><i class="bi bi-geo-alt-fill"></i> City of San Fernando, Pampanga</span>\n        <span><i class="bi bi-envelope-fill"></i> info&#64;pampangamedical.org</span>\n        <span><i class="bi bi-telephone-fill"></i> (045) 800-1234</span>\n      </div>\n    </div>\n  </div>\n\n  <!-- Always-visible slim bar -->\n  <div class="footer-bar">\n    <div class="bar-left">\n      <i class="bi bi-shield-heart-fill"></i>\n      <span>&copy; {{ year }} Pampanga Medical Society</span>\n    </div>\n    <div class="bar-right">\n      <span class="accred-badge">PRC</span>\n      <span class="accred-badge">PMA</span>\n      <span class="accred-badge">DOH</span>\n      <span class="bar-ver">v1.0.0</span>\n    </div>\n  </div>\n\n</footer>\n', styles: ['@charset "UTF-8";\n\n/* src/app/core/layout/footer/footer.component.scss */\n.site-footer {\n  position: relative;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  overflow: hidden;\n}\n.footer-panel {\n  background: #14362D;\n  color: rgba(255, 255, 255, 0.75);\n  max-height: 0;\n  overflow: hidden;\n  transition: max-height 320ms cubic-bezier(0.4, 0, 0.2, 1);\n}\n.site-footer:hover .footer-panel {\n  max-height: 160px;\n}\n.footer-panel-inner {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 16px;\n  padding: 20px 32px 16px;\n  font-size: 12px;\n}\n@media (max-width: 768px) {\n  .footer-panel-inner {\n    padding: 16px 16px 12px;\n  }\n}\n.fp-brand {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-weight: 700;\n  color: white;\n  font-size: 13px;\n}\n.fp-brand i {\n  color: #4ade80;\n  font-size: 15px;\n}\n.fp-links {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px 16px;\n}\n.fp-link {\n  color: rgba(255, 255, 255, 0.6);\n  text-decoration: none;\n  font-size: 12px;\n  transition: color 150ms;\n}\n.fp-link:hover {\n  color: white;\n}\n.fp-contact {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.5);\n}\n.fp-contact span {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.fp-contact i {\n  color: #2E7D6B;\n  font-size: 11px;\n}\n.footer-bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 10px 32px;\n  background: #0E2A23;\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.4);\n  gap: 12px;\n  flex-wrap: wrap;\n}\n@media (max-width: 600px) {\n  .footer-bar {\n    padding: 8px 16px;\n    flex-direction: column;\n    gap: 6px;\n  }\n}\n.bar-left {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n}\n.bar-left i {\n  color: #2E7D6B;\n  font-size: 12px;\n}\n.bar-right {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.accred-badge {\n  padding: 2px 8px;\n  border: 1px solid rgba(255, 255, 255, 0.15);\n  border-radius: 20px;\n  font-size: 9px;\n  font-weight: 700;\n  color: rgba(255, 255, 255, 0.45);\n  letter-spacing: 0.4px;\n  transition: 150ms;\n}\n.accred-badge:hover {\n  border-color: #2E7D6B;\n  color: rgba(255, 255, 255, 0.8);\n}\n.bar-ver {\n  font-size: 10px;\n  opacity: 0.35;\n  padding-left: 4px;\n  border-left: 1px solid rgba(255, 255, 255, 0.15);\n}\n/*# sourceMappingURL=footer.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FooterComponent, { className: "FooterComponent", filePath: "app/core/layout/footer/footer.component.ts", lineNumber: 12 });
})();

// src/app/core/layout/member-layout/member-layout.ts
function MemberLayoutComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275listener("click", function MemberLayoutComponent_div_1_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeOverlay());
    });
    \u0275\u0275elementEnd();
  }
}
var PAGE_SEQUENCE = [
  { route: "/member/dashboard", label: "Dashboard" },
  { route: "/member/announcement", label: "Announcements" },
  { route: "/member/member-profile", label: "My Profile" },
  { route: "/member/upload", label: "Documents" },
  { route: "/member/events", label: "Events" },
  { route: "/member/cpd", label: "CPD Tracking" },
  { route: "/member/certificates", label: "Certificates" },
  { route: "/member/survey", label: "Survey" },
  { route: "/member/voting", label: "Voting" },
  { route: "/member/missions", label: "Missions & Volunteering" },
  { route: "/member/track", label: "Professional Track" },
  { route: "/member/specialty", label: "Specialty Profile" },
  { route: "/member/account-settings", label: "Account Settings" }
];
var MemberLayoutComponent = class _MemberLayoutComponent {
  router;
  isSidebarCollapsed = false;
  isMobileOpen = false;
  isMobile = window.innerWidth < 768;
  currentIndex = -1;
  currentLabel = "";
  constructor(router) {
    this.router = router;
  }
  ngOnInit() {
    this.updateIndex(this.router.url);
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe((e) => this.updateIndex(e.urlAfterRedirects));
  }
  updateIndex(url) {
    const clean = url.split("?")[0].split("#")[0];
    this.currentIndex = PAGE_SEQUENCE.findIndex((p) => clean.startsWith(p.route));
    this.currentLabel = this.currentIndex >= 0 ? PAGE_SEQUENCE[this.currentIndex].label : "";
  }
  get hasPrev() {
    return this.currentIndex > 0;
  }
  get hasNext() {
    return this.currentIndex >= 0 && this.currentIndex < PAGE_SEQUENCE.length - 1;
  }
  get prevLabel() {
    return this.hasPrev ? PAGE_SEQUENCE[this.currentIndex - 1].label : "";
  }
  get nextLabel() {
    return this.hasNext ? PAGE_SEQUENCE[this.currentIndex + 1].label : "";
  }
  goBack() {
    if (this.hasPrev)
      this.router.navigate([PAGE_SEQUENCE[this.currentIndex - 1].route]);
  }
  goNext() {
    if (this.hasNext)
      this.router.navigate([PAGE_SEQUENCE[this.currentIndex + 1].route]);
  }
  onResize() {
    this.isMobile = window.innerWidth < 768;
    if (!this.isMobile)
      this.isMobileOpen = false;
  }
  toggleSidebar() {
    if (this.isMobile)
      this.isMobileOpen = !this.isMobileOpen;
    else
      this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }
  closeOverlay() {
    this.isMobileOpen = false;
  }
  static \u0275fac = function MemberLayoutComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MemberLayoutComponent)(\u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MemberLayoutComponent, selectors: [["app-member-layout"]], hostBindings: function MemberLayoutComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("resize", function MemberLayoutComponent_resize_HostBindingHandler() {
        return ctx.onResize();
      }, false, \u0275\u0275resolveWindow);
    }
  }, decls: 8, vars: 7, consts: [[1, "member-layout"], ["class", "mobile-overlay", 3, "click", 4, "ngIf"], [3, "closeMobile", "collapsed", "mobileOpen"], [1, "main-content"], [3, "toggleSidebar"], [1, "content-area"], [1, "mobile-overlay", 3, "click"]], template: function MemberLayoutComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275template(1, MemberLayoutComponent_div_1_Template, 1, 0, "div", 1);
      \u0275\u0275elementStart(2, "app-sidebar", 2);
      \u0275\u0275listener("closeMobile", function MemberLayoutComponent_Template_app_sidebar_closeMobile_2_listener() {
        return ctx.closeOverlay();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "div", 3)(4, "app-header", 4);
      \u0275\u0275listener("toggleSidebar", function MemberLayoutComponent_Template_app_header_toggleSidebar_4_listener() {
        return ctx.toggleSidebar();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div", 5);
      \u0275\u0275element(6, "router-outlet");
      \u0275\u0275elementEnd();
      \u0275\u0275element(7, "app-footer");
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isMobileOpen);
      \u0275\u0275advance();
      \u0275\u0275classProp("mobile-open", ctx.isMobileOpen);
      \u0275\u0275property("collapsed", ctx.isSidebarCollapsed)("mobileOpen", ctx.isMobileOpen);
      \u0275\u0275advance();
      \u0275\u0275classProp("sidebar-collapsed", ctx.isSidebarCollapsed);
    }
  }, dependencies: [CommonModule, NgIf, RouterOutlet, SidebarComponent, HeaderComponent, FooterComponent], styles: ['@charset "UTF-8";\n\n\n\n.member-layout[_ngcontent-%COMP%] {\n  display: flex;\n  min-height: 100vh;\n  background: #F4F7F6;\n}\n.main-content[_ngcontent-%COMP%] {\n  flex: 1;\n  margin-left: 280px;\n  transition: margin-left 220ms cubic-bezier(0.4, 0, 0.2, 1);\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 100vh;\n}\n.main-content.sidebar-collapsed[_ngcontent-%COMP%] {\n  margin-left: 80px;\n}\n.content-area[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.mobile-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 1040;\n  animation: _ngcontent-%COMP%_fadeIn 0.2s ease;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n.page-nav-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 8px 28px;\n  background: #ffffff;\n  border-bottom: 1px solid #E2E8E6;\n  gap: 12px;\n  min-height: 44px;\n}\n.pnb-current[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  color: #14362D;\n  letter-spacing: 0.2px;\n  flex: 1;\n  text-align: center;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.pnb-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 6px 14px;\n  border: 1px solid #E2E8E6;\n  border-radius: 8px;\n  background: #F4F7F6;\n  color: #4B5C55;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 180ms ease;\n  white-space: nowrap;\n  min-width: 100px;\n}\n.pnb-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 11px;\n}\n.pnb-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #E8F5F0;\n  border-color: #2E7D6B;\n  color: #14362D;\n}\n.pnb-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.35;\n  cursor: not-allowed;\n}\n.pnb-next[_ngcontent-%COMP%] {\n  justify-content: flex-end;\n}\n.pnb-prev[_ngcontent-%COMP%] {\n  justify-content: flex-start;\n}\n@media (max-width: 500px) {\n  .page-nav-bar[_ngcontent-%COMP%] {\n    padding: 6px 12px;\n  }\n  .pnb-btn[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .pnb-btn[_ngcontent-%COMP%] {\n    min-width: unset;\n    padding: 6px 10px;\n  }\n}\n@media (max-width: 767px) {\n  .main-content[_ngcontent-%COMP%], \n   .main-content.sidebar-collapsed[_ngcontent-%COMP%] {\n    margin-left: 0;\n  }\n}\n/*# sourceMappingURL=member-layout.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MemberLayoutComponent, [{
    type: Component,
    args: [{ selector: "app-member-layout", standalone: true, imports: [CommonModule, RouterOutlet, SidebarComponent, HeaderComponent, FooterComponent], template: '<div class="member-layout">\n  <!-- Mobile overlay -->\n  <div class="mobile-overlay" *ngIf="isMobileOpen" (click)="closeOverlay()"></div>\n\n  <!-- Sidebar -->\n  <app-sidebar\n    [collapsed]="isSidebarCollapsed"\n    [mobileOpen]="isMobileOpen"\n    [class.mobile-open]="isMobileOpen"\n    (closeMobile)="closeOverlay()">\n  </app-sidebar>\n\n  <!-- Main content -->\n  <div class="main-content" [class.sidebar-collapsed]="isSidebarCollapsed">\n    <app-header (toggleSidebar)="toggleSidebar()"></app-header>\n\n    <div class="content-area">\n      <router-outlet></router-outlet>\n    </div>\n    <app-footer></app-footer>\n  </div>\n</div>\n', styles: ['@charset "UTF-8";\n\n/* src/app/core/layout/member-layout/member-layout.scss */\n.member-layout {\n  display: flex;\n  min-height: 100vh;\n  background: #F4F7F6;\n}\n.main-content {\n  flex: 1;\n  margin-left: 280px;\n  transition: margin-left 220ms cubic-bezier(0.4, 0, 0.2, 1);\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 100vh;\n}\n.main-content.sidebar-collapsed {\n  margin-left: 80px;\n}\n.content-area {\n  flex: 1;\n}\n.mobile-overlay {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 1040;\n  animation: fadeIn 0.2s ease;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n.page-nav-bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 8px 28px;\n  background: #ffffff;\n  border-bottom: 1px solid #E2E8E6;\n  gap: 12px;\n  min-height: 44px;\n}\n.pnb-current {\n  font-size: 13px;\n  font-weight: 700;\n  color: #14362D;\n  letter-spacing: 0.2px;\n  flex: 1;\n  text-align: center;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.pnb-btn {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 6px 14px;\n  border: 1px solid #E2E8E6;\n  border-radius: 8px;\n  background: #F4F7F6;\n  color: #4B5C55;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 180ms ease;\n  white-space: nowrap;\n  min-width: 100px;\n}\n.pnb-btn i {\n  font-size: 11px;\n}\n.pnb-btn:hover:not(:disabled) {\n  background: #E8F5F0;\n  border-color: #2E7D6B;\n  color: #14362D;\n}\n.pnb-btn:disabled {\n  opacity: 0.35;\n  cursor: not-allowed;\n}\n.pnb-next {\n  justify-content: flex-end;\n}\n.pnb-prev {\n  justify-content: flex-start;\n}\n@media (max-width: 500px) {\n  .page-nav-bar {\n    padding: 6px 12px;\n  }\n  .pnb-btn span {\n    display: none;\n  }\n  .pnb-btn {\n    min-width: unset;\n    padding: 6px 10px;\n  }\n}\n@media (max-width: 767px) {\n  .main-content,\n  .main-content.sidebar-collapsed {\n    margin-left: 0;\n  }\n}\n/*# sourceMappingURL=member-layout.css.map */\n'] }]
  }], () => [{ type: Router }], { onResize: [{
    type: HostListener,
    args: ["window:resize"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MemberLayoutComponent, { className: "MemberLayoutComponent", filePath: "app/core/layout/member-layout/member-layout.ts", lineNumber: 32 });
})();

// src/app/shared/guards/auth.guard.ts
var authGuard = () => {
  const tokenService = inject(TokenService);
  const router = inject(Router);
  if (tokenService.isValid()) {
    return true;
  }
  tokenService.remove();
  return router.createUrlTree(["/auth/login"]);
};

// src/app/shared/guards/guest.guard.ts
var guestGuard = () => {
  const tokenService = inject(TokenService);
  const router = inject(Router);
  if (!tokenService.isValid()) {
    return true;
  }
  const user = tokenService.getUser();
  if (user?.role === "admin") {
    return router.createUrlTree(["/admin/dashboard"]);
  }
  return router.createUrlTree(["/member/dashboard"]);
};

// src/app/core/guards/admin.guard.ts
var adminGuard = () => {
  const tokenSvc = inject(TokenService);
  const router = inject(Router);
  if (!tokenSvc.isValid()) {
    router.navigate(["/admin/login"]);
    return false;
  }
  const user = tokenSvc.getUser();
  if (!user || user.role !== "admin") {
    tokenSvc.clearAll();
    router.navigate(["/admin/login"]);
    return false;
  }
  return true;
};

// src/app/pages/admin/admin.routes.ts
var ADMIN_ROUTES = [
  { path: "", redirectTo: "dashboard", pathMatch: "full" },
  {
    path: "dashboard",
    loadComponent: () => import("./chunk-5ZFGVB4H.js").then((m) => m.DashboardComponent)
  },
  {
    path: "members",
    loadComponent: () => import("./chunk-353Y7NHT.js").then((m) => m.MembersComponent)
  },
  {
    path: "members/:id",
    loadComponent: () => import("./chunk-C6YVBQKY.js").then((m) => m.MemberDetailComponent)
  },
  /* ── Announcements ── */
  {
    path: "announcements",
    loadComponent: () => import("./chunk-PANAHVSJ.js").then((m) => m.AnnouncementsComponent)
  },
  {
    path: "announcements/new",
    loadComponent: () => import("./chunk-INFA3XTW.js").then((m) => m.AnnouncementFormComponent)
  },
  {
    path: "announcements/:id/edit",
    loadComponent: () => import("./chunk-INFA3XTW.js").then((m) => m.AnnouncementFormComponent)
  },
  /* ── Missions ── */
  {
    path: "missions",
    loadComponent: () => import("./chunk-3XKTLDK7.js").then((m) => m.MissionsComponent)
  },
  {
    path: "missions/new",
    loadComponent: () => import("./chunk-LBJSGE7W.js").then((m) => m.MissionFormComponent)
  },
  {
    path: "missions/:id/edit",
    loadComponent: () => import("./chunk-LBJSGE7W.js").then((m) => m.MissionFormComponent)
  },
  /* ── Events ── */
  {
    path: "events",
    loadComponent: () => import("./chunk-7YNVUFVA.js").then((m) => m.EventsComponent)
  },
  {
    path: "events/new",
    loadComponent: () => import("./chunk-K4EO2MW6.js").then((m) => m.EventFormComponent)
  },
  {
    path: "events/:id/edit",
    loadComponent: () => import("./chunk-K4EO2MW6.js").then((m) => m.EventFormComponent)
  },
  {
    path: "cpd-requests",
    loadComponent: () => import("./chunk-ZVPQWITV.js").then((m) => m.CpdRequestsComponent)
  },
  {
    path: "cpd-requests/:id",
    loadComponent: () => import("./chunk-GYRHHKHJ.js").then((m) => m.CpdRequestDetailComponent)
  },
  {
    path: "certificates",
    loadComponent: () => import("./chunk-XSDN4NN7.js").then((m) => m.CertificatesComponent)
  },
  {
    path: "accounting",
    loadComponent: () => import("./chunk-GF4EIVAV.js").then((m) => m.AccountingComponent)
  },
  /* ── Elections ── */
  {
    path: "elections",
    loadComponent: () => import("./chunk-3M2GIUM6.js").then((m) => m.ElectionsComponent)
  },
  {
    path: "elections/new",
    loadComponent: () => import("./chunk-VKKO4URQ.js").then((m) => m.ElectionFormComponent)
  },
  {
    path: "elections/:id/edit",
    loadComponent: () => import("./chunk-VKKO4URQ.js").then((m) => m.ElectionFormComponent)
  },
  /* ── Surveys ── */
  {
    path: "surveys",
    loadComponent: () => import("./chunk-TFILFKOS.js").then((m) => m.AdminSurveyComponent)
  },
  {
    path: "surveys/new",
    loadComponent: () => import("./chunk-BT52UGRL.js").then((m) => m.SurveyFormComponent)
  },
  {
    path: "surveys/:id",
    loadComponent: () => import("./chunk-MDMHCXHI.js").then((m) => m.SurveyResultsComponent)
  },
  {
    // Innovation 2: Digital Membership ID Verification
    path: "member-verify",
    loadComponent: () => import("./chunk-HKFR5SL6.js").then((m) => m.MemberVerifyComponent)
  },
  {
    path: "member-verify/scan-history",
    loadComponent: () => import("./chunk-XF2PWK2D.js").then((m) => m.ScanHistoryComponent)
  },
  {
    path: "digital-id",
    loadComponent: () => import("./chunk-NIUZDQ7V.js").then((m) => m.AdminDigitalIdComponent)
  }
];

// src/app/core/layout/admin-layout/admin-sidebar/admin-sidebar.ts
var _c0 = () => ({ exact: false });
function AdminSidebarComponent_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 33);
    \u0275\u0275text(1, "PMS Admin");
    \u0275\u0275elementEnd();
  }
}
function AdminSidebarComponent_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1, "Dashboard");
    \u0275\u0275elementEnd();
  }
}
function AdminSidebarComponent_span_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1, "Members");
    \u0275\u0275elementEnd();
  }
}
function AdminSidebarComponent_span_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1, "QR Verify");
    \u0275\u0275elementEnd();
  }
}
function AdminSidebarComponent_span_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1, "Digital IDs");
    \u0275\u0275elementEnd();
  }
}
function AdminSidebarComponent_span_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1, "Announcements");
    \u0275\u0275elementEnd();
  }
}
function AdminSidebarComponent_span_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1, "Events");
    \u0275\u0275elementEnd();
  }
}
function AdminSidebarComponent_span_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1, "Missions");
    \u0275\u0275elementEnd();
  }
}
function AdminSidebarComponent_span_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1, "CPD Requests");
    \u0275\u0275elementEnd();
  }
}
function AdminSidebarComponent_span_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1, "Certificates");
    \u0275\u0275elementEnd();
  }
}
function AdminSidebarComponent_span_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1, "Accounting");
    \u0275\u0275elementEnd();
  }
}
function AdminSidebarComponent_span_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1, "Elections");
    \u0275\u0275elementEnd();
  }
}
function AdminSidebarComponent_span_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1, "Surveys");
    \u0275\u0275elementEnd();
  }
}
function AdminSidebarComponent_span_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1, "Logout");
    \u0275\u0275elementEnd();
  }
}
var AdminSidebarComponent = class _AdminSidebarComponent {
  auth;
  router;
  collapsed = false;
  mobileOpen = false;
  /** Emit close request when a nav link is clicked on mobile */
  closeMobile = new EventEmitter();
  constructor(auth, router) {
    this.auth = auth;
    this.router = router;
  }
  onNavClick() {
    if (this.mobileOpen)
      this.closeMobile.emit();
  }
  logout() {
    this.auth.logout();
    this.router.navigate(["/admin/login"]);
  }
  static \u0275fac = function AdminSidebarComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminSidebarComponent)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminSidebarComponent, selectors: [["app-admin-sidebar"]], inputs: { collapsed: "collapsed", mobileOpen: "mobileOpen" }, outputs: { closeMobile: "closeMobile" }, decls: 57, vars: 20, consts: [[1, "sidebar-wrapper"], [1, "brand-area"], [1, "logo-icon"], ["src", "assets/images/brand/pms.png", "alt", "PMS", 1, "brand-logo-img"], ["class", "brand-text", 4, "ngIf"], ["routerLink", "/admin/dashboard", "routerLinkActive", "active", 3, "click"], [1, "nav-icon"], [1, "bi", "bi-speedometer2"], ["class", "nav-label", 4, "ngIf"], ["routerLink", "/admin/members", "routerLinkActive", "active", 3, "click", "routerLinkActiveOptions"], [1, "bi", "bi-people-fill"], ["routerLink", "/admin/member-verify", "routerLinkActive", "active", 3, "click"], [1, "bi", "bi-qr-code-scan"], ["routerLink", "/admin/digital-id", "routerLinkActive", "active", 3, "click"], [1, "bi", "bi-credit-card-2-front-fill"], ["routerLink", "/admin/announcements", "routerLinkActive", "active", 3, "click"], [1, "bi", "bi-megaphone-fill"], ["routerLink", "/admin/events", "routerLinkActive", "active", 3, "click"], [1, "bi", "bi-calendar-event-fill"], ["routerLink", "/admin/missions", "routerLinkActive", "active", 3, "click"], [1, "bi", "bi-heart-pulse-fill"], ["routerLink", "/admin/cpd-requests", "routerLinkActive", "active", 3, "click"], [1, "bi", "bi-journal-check"], ["routerLink", "/admin/certificates", "routerLinkActive", "active", 3, "click"], [1, "bi", "bi-award-fill"], ["routerLink", "/admin/accounting", "routerLinkActive", "active", 3, "click"], [1, "bi", "bi-cash-coin"], ["routerLink", "/admin/elections", "routerLinkActive", "active", 3, "click"], [1, "bi", "bi-person-check-fill"], ["routerLink", "/admin/surveys", "routerLinkActive", "active", 3, "click"], [1, "bi", "bi-bar-chart-fill"], [1, "logout", 3, "click"], [1, "bi", "bi-box-arrow-left"], [1, "brand-text"], [1, "nav-label"]], template: function AdminSidebarComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2);
      \u0275\u0275element(3, "img", 3);
      \u0275\u0275elementEnd();
      \u0275\u0275template(4, AdminSidebarComponent_span_4_Template, 2, 0, "span", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "nav")(6, "a", 5);
      \u0275\u0275listener("click", function AdminSidebarComponent_Template_a_click_6_listener() {
        return ctx.onNavClick();
      });
      \u0275\u0275elementStart(7, "span", 6);
      \u0275\u0275element(8, "i", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275template(9, AdminSidebarComponent_span_9_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "a", 9);
      \u0275\u0275listener("click", function AdminSidebarComponent_Template_a_click_10_listener() {
        return ctx.onNavClick();
      });
      \u0275\u0275elementStart(11, "span", 6);
      \u0275\u0275element(12, "i", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275template(13, AdminSidebarComponent_span_13_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "a", 11);
      \u0275\u0275listener("click", function AdminSidebarComponent_Template_a_click_14_listener() {
        return ctx.onNavClick();
      });
      \u0275\u0275elementStart(15, "span", 6);
      \u0275\u0275element(16, "i", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275template(17, AdminSidebarComponent_span_17_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "a", 13);
      \u0275\u0275listener("click", function AdminSidebarComponent_Template_a_click_18_listener() {
        return ctx.onNavClick();
      });
      \u0275\u0275elementStart(19, "span", 6);
      \u0275\u0275element(20, "i", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275template(21, AdminSidebarComponent_span_21_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "a", 15);
      \u0275\u0275listener("click", function AdminSidebarComponent_Template_a_click_22_listener() {
        return ctx.onNavClick();
      });
      \u0275\u0275elementStart(23, "span", 6);
      \u0275\u0275element(24, "i", 16);
      \u0275\u0275elementEnd();
      \u0275\u0275template(25, AdminSidebarComponent_span_25_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "a", 17);
      \u0275\u0275listener("click", function AdminSidebarComponent_Template_a_click_26_listener() {
        return ctx.onNavClick();
      });
      \u0275\u0275elementStart(27, "span", 6);
      \u0275\u0275element(28, "i", 18);
      \u0275\u0275elementEnd();
      \u0275\u0275template(29, AdminSidebarComponent_span_29_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "a", 19);
      \u0275\u0275listener("click", function AdminSidebarComponent_Template_a_click_30_listener() {
        return ctx.onNavClick();
      });
      \u0275\u0275elementStart(31, "span", 6);
      \u0275\u0275element(32, "i", 20);
      \u0275\u0275elementEnd();
      \u0275\u0275template(33, AdminSidebarComponent_span_33_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "a", 21);
      \u0275\u0275listener("click", function AdminSidebarComponent_Template_a_click_34_listener() {
        return ctx.onNavClick();
      });
      \u0275\u0275elementStart(35, "span", 6);
      \u0275\u0275element(36, "i", 22);
      \u0275\u0275elementEnd();
      \u0275\u0275template(37, AdminSidebarComponent_span_37_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "a", 23);
      \u0275\u0275listener("click", function AdminSidebarComponent_Template_a_click_38_listener() {
        return ctx.onNavClick();
      });
      \u0275\u0275elementStart(39, "span", 6);
      \u0275\u0275element(40, "i", 24);
      \u0275\u0275elementEnd();
      \u0275\u0275template(41, AdminSidebarComponent_span_41_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(42, "a", 25);
      \u0275\u0275listener("click", function AdminSidebarComponent_Template_a_click_42_listener() {
        return ctx.onNavClick();
      });
      \u0275\u0275elementStart(43, "span", 6);
      \u0275\u0275element(44, "i", 26);
      \u0275\u0275elementEnd();
      \u0275\u0275template(45, AdminSidebarComponent_span_45_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(46, "a", 27);
      \u0275\u0275listener("click", function AdminSidebarComponent_Template_a_click_46_listener() {
        return ctx.onNavClick();
      });
      \u0275\u0275elementStart(47, "span", 6);
      \u0275\u0275element(48, "i", 28);
      \u0275\u0275elementEnd();
      \u0275\u0275template(49, AdminSidebarComponent_span_49_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(50, "a", 29);
      \u0275\u0275listener("click", function AdminSidebarComponent_Template_a_click_50_listener() {
        return ctx.onNavClick();
      });
      \u0275\u0275elementStart(51, "span", 6);
      \u0275\u0275element(52, "i", 30);
      \u0275\u0275elementEnd();
      \u0275\u0275template(53, AdminSidebarComponent_span_53_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(54, "div", 31);
      \u0275\u0275listener("click", function AdminSidebarComponent_Template_div_click_54_listener() {
        return ctx.logout();
      });
      \u0275\u0275element(55, "i", 32);
      \u0275\u0275template(56, AdminSidebarComponent_span_56_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275classProp("collapsed", ctx.collapsed)("mobile-open", ctx.mobileOpen);
      \u0275\u0275advance(4);
      \u0275\u0275property("ngIf", !ctx.collapsed);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", !ctx.collapsed);
      \u0275\u0275advance();
      \u0275\u0275property("routerLinkActiveOptions", \u0275\u0275pureFunction0(19, _c0));
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", !ctx.collapsed);
      \u0275\u0275advance(4);
      \u0275\u0275property("ngIf", !ctx.collapsed);
      \u0275\u0275advance(4);
      \u0275\u0275property("ngIf", !ctx.collapsed);
      \u0275\u0275advance(4);
      \u0275\u0275property("ngIf", !ctx.collapsed);
      \u0275\u0275advance(4);
      \u0275\u0275property("ngIf", !ctx.collapsed);
      \u0275\u0275advance(4);
      \u0275\u0275property("ngIf", !ctx.collapsed);
      \u0275\u0275advance(4);
      \u0275\u0275property("ngIf", !ctx.collapsed);
      \u0275\u0275advance(4);
      \u0275\u0275property("ngIf", !ctx.collapsed);
      \u0275\u0275advance(4);
      \u0275\u0275property("ngIf", !ctx.collapsed);
      \u0275\u0275advance(4);
      \u0275\u0275property("ngIf", !ctx.collapsed);
      \u0275\u0275advance(4);
      \u0275\u0275property("ngIf", !ctx.collapsed);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", !ctx.collapsed);
    }
  }, dependencies: [CommonModule, NgIf, RouterModule, RouterLink, RouterLinkActive], styles: ["\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-light: #1F5C4F;\n  --accent: #2E7D6B;\n  --active-bg: #E8F5F0;\n  --active-text: #14362D;\n  --hover-bg: rgba(255,255,255,0.09);\n  --text: #FFFFFF;\n  --text-muted: rgba(255,255,255,0.65);\n  --border: rgba(255,255,255,0.1);\n  --sidebar-w: 260px;\n  --sidebar-w-col: 68px;\n  --t: 220ms cubic-bezier(0.4, 0, 0.2, 1);\n}\n.sidebar-wrapper[_ngcontent-%COMP%] {\n  width: var(--sidebar-w);\n  background: var(--primary);\n  color: var(--text);\n  display: flex;\n  flex-direction: column;\n  height: 100vh;\n  position: fixed;\n  top: 0;\n  left: 0;\n  z-index: 200;\n  transition: width var(--t), transform var(--t);\n  overflow: hidden;\n  box-shadow: 2px 0 12px rgba(0, 0, 0, 0.12);\n}\n.sidebar-wrapper.collapsed[_ngcontent-%COMP%] {\n  width: var(--sidebar-w-col);\n}\n@media (max-width: 767px) {\n  .sidebar-wrapper[_ngcontent-%COMP%] {\n    transform: translateX(-100%);\n    width: var(--sidebar-w) !important;\n    box-shadow: none;\n  }\n  .sidebar-wrapper.mobile-open[_ngcontent-%COMP%] {\n    transform: translateX(0);\n    box-shadow: 4px 0 24px rgba(0, 0, 0, 0.22);\n  }\n}\n.brand-area[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 20px 18px;\n  border-bottom: 1px solid var(--border);\n  min-height: 64px;\n  flex-shrink: 0;\n}\n.logo-icon[_ngcontent-%COMP%] {\n  width: 38px;\n  height: 38px;\n  min-width: 38px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: transform 0.2s, filter 0.2s;\n}\n.sidebar-wrapper[_ngcontent-%COMP%]:hover   .logo-icon[_ngcontent-%COMP%] {\n  transform: scale(1.06);\n}\n.brand-logo-img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  display: block;\n  mix-blend-mode: screen;\n  filter: drop-shadow(0 0 5px rgba(0, 200, 140, 0.35));\n}\n.brand-text[_ngcontent-%COMP%] {\n  font-size: 1.05rem;\n  font-weight: 700;\n  letter-spacing: 0.02em;\n  color: var(--text);\n  white-space: nowrap;\n  overflow: hidden;\n}\nnav[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  padding: 12px 0;\n  overflow-y: auto;\n  overflow-x: hidden;\n}\nnav[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 4px;\n}\nnav[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: transparent;\n}\nnav[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: var(--border);\n  border-radius: 4px;\n}\nnav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 18px;\n  margin: 2px 8px;\n  border-radius: 10px;\n  color: var(--text-muted);\n  text-decoration: none;\n  font-size: 0.88rem;\n  font-weight: 500;\n  min-height: 48px;\n  white-space: nowrap;\n  transition:\n    background var(--t),\n    color var(--t),\n    transform 80ms ease;\n  cursor: pointer;\n  position: relative;\n}\nnav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  background: var(--hover-bg);\n  color: var(--text);\n  transform: translateX(2px);\n}\nnav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:active {\n  transform: scale(0.97);\n}\nnav[_ngcontent-%COMP%]   a.active[_ngcontent-%COMP%] {\n  background: var(--active-bg);\n  color: var(--active-text);\n  font-weight: 700;\n}\nnav[_ngcontent-%COMP%]   a.active[_ngcontent-%COMP%]   .nav-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--active-text);\n}\n.nav-icon[_ngcontent-%COMP%] {\n  font-size: 1.15rem;\n  width: 22px;\n  min-width: 22px;\n  text-align: center;\n  transition: transform 0.15s;\n}\nnav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover   .nav-icon[_ngcontent-%COMP%] {\n  transform: scale(1.12);\n}\n.nav-label[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.sidebar-wrapper.collapsed[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  justify-content: center;\n  padding: 12px 0;\n  margin: 2px 6px;\n}\n.sidebar-wrapper.collapsed[_ngcontent-%COMP%]   .nav-label[_ngcontent-%COMP%], \n.sidebar-wrapper.collapsed[_ngcontent-%COMP%]   .brand-text[_ngcontent-%COMP%] {\n  display: none;\n}\n.sidebar-wrapper.collapsed[_ngcontent-%COMP%]   .brand-area[_ngcontent-%COMP%] {\n  justify-content: center;\n  padding: 20px 0;\n}\n.sidebar-wrapper.collapsed[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]::after {\n  content: attr(title);\n  position: absolute;\n  left: calc(100% + 12px);\n  top: 50%;\n  transform: translateY(-50%);\n  background: var(--primary-light);\n  color: #fff;\n  padding: 5px 12px;\n  border-radius: 8px;\n  font-size: 0.78rem;\n  white-space: nowrap;\n  pointer-events: none;\n  opacity: 0;\n  transition: opacity 0.15s;\n  z-index: 300;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);\n}\n.sidebar-wrapper.collapsed[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover::after {\n  opacity: 1;\n}\n.logout[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 18px;\n  margin: 8px;\n  border-radius: 10px;\n  color: var(--text-muted);\n  cursor: pointer;\n  font-size: 0.88rem;\n  font-weight: 500;\n  min-height: 48px;\n  transition: background var(--t), color var(--t);\n  flex-shrink: 0;\n  border-top: 1px solid var(--border);\n  margin-top: auto;\n}\n.logout[_ngcontent-%COMP%]:hover {\n  background: rgba(220, 38, 38, 0.15);\n  color: #FCA5A5;\n}\n.sidebar-wrapper.collapsed[_ngcontent-%COMP%]   .logout[_ngcontent-%COMP%] {\n  justify-content: center;\n  padding: 14px 0;\n}\n/*# sourceMappingURL=admin-sidebar.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminSidebarComponent, [{
    type: Component,
    args: [{ selector: "app-admin-sidebar", standalone: true, imports: [CommonModule, RouterModule], template: '<div class="sidebar-wrapper" [class.collapsed]="collapsed" [class.mobile-open]="mobileOpen">\n  <div class="brand-area">\n    <div class="logo-icon">\n      <img src="assets/images/brand/pms.png" alt="PMS" class="brand-logo-img" />\n    </div>\n    <span class="brand-text" *ngIf="!collapsed">PMS Admin</span>\n  </div>\n\n  <nav>\n    <a routerLink="/admin/dashboard"     routerLinkActive="active" (click)="onNavClick()">\n      <span class="nav-icon"><i class="bi bi-speedometer2"></i></span>\n      <span class="nav-label" *ngIf="!collapsed">Dashboard</span>\n    </a>\n\n    <!-- Members & Verification merged -->\n    <a routerLink="/admin/members"       routerLinkActive="active" [routerLinkActiveOptions]="{exact:false}" (click)="onNavClick()">\n      <span class="nav-icon"><i class="bi bi-people-fill"></i></span>\n      <span class="nav-label" *ngIf="!collapsed">Members</span>\n    </a>\n    <a routerLink="/admin/member-verify" routerLinkActive="active" (click)="onNavClick()">\n      <span class="nav-icon"><i class="bi bi-qr-code-scan"></i></span>\n      <span class="nav-label" *ngIf="!collapsed">QR Verify</span>\n    </a>\n    <a routerLink="/admin/digital-id" routerLinkActive="active" (click)="onNavClick()">\n      <span class="nav-icon"><i class="bi bi-credit-card-2-front-fill"></i></span>\n      <span class="nav-label" *ngIf="!collapsed">Digital IDs</span>\n    </a>\n\n    <a routerLink="/admin/announcements" routerLinkActive="active" (click)="onNavClick()">\n      <span class="nav-icon"><i class="bi bi-megaphone-fill"></i></span>\n      <span class="nav-label" *ngIf="!collapsed">Announcements</span>\n    </a>\n    <a routerLink="/admin/events"        routerLinkActive="active" (click)="onNavClick()">\n      <span class="nav-icon"><i class="bi bi-calendar-event-fill"></i></span>\n      <span class="nav-label" *ngIf="!collapsed">Events</span>\n    </a>\n    <a routerLink="/admin/missions"      routerLinkActive="active" (click)="onNavClick()">\n      <span class="nav-icon"><i class="bi bi-heart-pulse-fill"></i></span>\n      <span class="nav-label" *ngIf="!collapsed">Missions</span>\n    </a>\n    <a routerLink="/admin/cpd-requests"  routerLinkActive="active" (click)="onNavClick()">\n      <span class="nav-icon"><i class="bi bi-journal-check"></i></span>\n      <span class="nav-label" *ngIf="!collapsed">CPD Requests</span>\n    </a>\n    <a routerLink="/admin/certificates"  routerLinkActive="active" (click)="onNavClick()">\n      <span class="nav-icon"><i class="bi bi-award-fill"></i></span>\n      <span class="nav-label" *ngIf="!collapsed">Certificates</span>\n    </a>\n    <a routerLink="/admin/accounting"    routerLinkActive="active" (click)="onNavClick()">\n      <span class="nav-icon"><i class="bi bi-cash-coin"></i></span>\n      <span class="nav-label" *ngIf="!collapsed">Accounting</span>\n    </a>\n    <a routerLink="/admin/elections"     routerLinkActive="active" (click)="onNavClick()">\n      <span class="nav-icon"><i class="bi bi-person-check-fill"></i></span>\n      <span class="nav-label" *ngIf="!collapsed">Elections</span>\n    </a>\n    <a routerLink="/admin/surveys"       routerLinkActive="active" (click)="onNavClick()">\n      <span class="nav-icon"><i class="bi bi-bar-chart-fill"></i></span>\n      <span class="nav-label" *ngIf="!collapsed">Surveys</span>\n    </a>\n  </nav>\n\n  <div class="logout" (click)="logout()">\n    <i class="bi bi-box-arrow-left"></i>\n    <span class="nav-label" *ngIf="!collapsed">Logout</span>\n  </div>\n</div>\n', styles: ["/* src/app/core/layout/admin-layout/admin-sidebar/admin-sidebar.css */\n:host {\n  --primary: #14362D;\n  --primary-light: #1F5C4F;\n  --accent: #2E7D6B;\n  --active-bg: #E8F5F0;\n  --active-text: #14362D;\n  --hover-bg: rgba(255,255,255,0.09);\n  --text: #FFFFFF;\n  --text-muted: rgba(255,255,255,0.65);\n  --border: rgba(255,255,255,0.1);\n  --sidebar-w: 260px;\n  --sidebar-w-col: 68px;\n  --t: 220ms cubic-bezier(0.4, 0, 0.2, 1);\n}\n.sidebar-wrapper {\n  width: var(--sidebar-w);\n  background: var(--primary);\n  color: var(--text);\n  display: flex;\n  flex-direction: column;\n  height: 100vh;\n  position: fixed;\n  top: 0;\n  left: 0;\n  z-index: 200;\n  transition: width var(--t), transform var(--t);\n  overflow: hidden;\n  box-shadow: 2px 0 12px rgba(0, 0, 0, 0.12);\n}\n.sidebar-wrapper.collapsed {\n  width: var(--sidebar-w-col);\n}\n@media (max-width: 767px) {\n  .sidebar-wrapper {\n    transform: translateX(-100%);\n    width: var(--sidebar-w) !important;\n    box-shadow: none;\n  }\n  .sidebar-wrapper.mobile-open {\n    transform: translateX(0);\n    box-shadow: 4px 0 24px rgba(0, 0, 0, 0.22);\n  }\n}\n.brand-area {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 20px 18px;\n  border-bottom: 1px solid var(--border);\n  min-height: 64px;\n  flex-shrink: 0;\n}\n.logo-icon {\n  width: 38px;\n  height: 38px;\n  min-width: 38px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: transform 0.2s, filter 0.2s;\n}\n.sidebar-wrapper:hover .logo-icon {\n  transform: scale(1.06);\n}\n.brand-logo-img {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  display: block;\n  mix-blend-mode: screen;\n  filter: drop-shadow(0 0 5px rgba(0, 200, 140, 0.35));\n}\n.brand-text {\n  font-size: 1.05rem;\n  font-weight: 700;\n  letter-spacing: 0.02em;\n  color: var(--text);\n  white-space: nowrap;\n  overflow: hidden;\n}\nnav {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  padding: 12px 0;\n  overflow-y: auto;\n  overflow-x: hidden;\n}\nnav::-webkit-scrollbar {\n  width: 4px;\n}\nnav::-webkit-scrollbar-track {\n  background: transparent;\n}\nnav::-webkit-scrollbar-thumb {\n  background: var(--border);\n  border-radius: 4px;\n}\nnav a {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 18px;\n  margin: 2px 8px;\n  border-radius: 10px;\n  color: var(--text-muted);\n  text-decoration: none;\n  font-size: 0.88rem;\n  font-weight: 500;\n  min-height: 48px;\n  white-space: nowrap;\n  transition:\n    background var(--t),\n    color var(--t),\n    transform 80ms ease;\n  cursor: pointer;\n  position: relative;\n}\nnav a:hover {\n  background: var(--hover-bg);\n  color: var(--text);\n  transform: translateX(2px);\n}\nnav a:active {\n  transform: scale(0.97);\n}\nnav a.active {\n  background: var(--active-bg);\n  color: var(--active-text);\n  font-weight: 700;\n}\nnav a.active .nav-icon i {\n  color: var(--active-text);\n}\n.nav-icon {\n  font-size: 1.15rem;\n  width: 22px;\n  min-width: 22px;\n  text-align: center;\n  transition: transform 0.15s;\n}\nnav a:hover .nav-icon {\n  transform: scale(1.12);\n}\n.nav-label {\n  flex: 1;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.sidebar-wrapper.collapsed nav a {\n  justify-content: center;\n  padding: 12px 0;\n  margin: 2px 6px;\n}\n.sidebar-wrapper.collapsed .nav-label,\n.sidebar-wrapper.collapsed .brand-text {\n  display: none;\n}\n.sidebar-wrapper.collapsed .brand-area {\n  justify-content: center;\n  padding: 20px 0;\n}\n.sidebar-wrapper.collapsed nav a::after {\n  content: attr(title);\n  position: absolute;\n  left: calc(100% + 12px);\n  top: 50%;\n  transform: translateY(-50%);\n  background: var(--primary-light);\n  color: #fff;\n  padding: 5px 12px;\n  border-radius: 8px;\n  font-size: 0.78rem;\n  white-space: nowrap;\n  pointer-events: none;\n  opacity: 0;\n  transition: opacity 0.15s;\n  z-index: 300;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);\n}\n.sidebar-wrapper.collapsed nav a:hover::after {\n  opacity: 1;\n}\n.logout {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 18px;\n  margin: 8px;\n  border-radius: 10px;\n  color: var(--text-muted);\n  cursor: pointer;\n  font-size: 0.88rem;\n  font-weight: 500;\n  min-height: 48px;\n  transition: background var(--t), color var(--t);\n  flex-shrink: 0;\n  border-top: 1px solid var(--border);\n  margin-top: auto;\n}\n.logout:hover {\n  background: rgba(220, 38, 38, 0.15);\n  color: #FCA5A5;\n}\n.sidebar-wrapper.collapsed .logout {\n  justify-content: center;\n  padding: 14px 0;\n}\n/*# sourceMappingURL=admin-sidebar.css.map */\n"] }]
  }], () => [{ type: AuthService }, { type: Router }], { collapsed: [{
    type: Input
  }], mobileOpen: [{
    type: Input
  }], closeMobile: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminSidebarComponent, { className: "AdminSidebarComponent", filePath: "app/core/layout/admin-layout/admin-sidebar/admin-sidebar.ts", lineNumber: 13 });
})();

// src/app/core/layout/admin-layout/admin-header/admin-header.ts
function AdminHeaderComponent_span_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.unreadCount);
  }
}
function AdminHeaderComponent_div_12_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 24);
    \u0275\u0275listener("click", function AdminHeaderComponent_div_12_button_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.markAllRead());
    });
    \u0275\u0275text(1, " Mark all read ");
    \u0275\u0275elementEnd();
  }
}
function AdminHeaderComponent_div_12_div_6_p_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(n_r5.message);
  }
}
function AdminHeaderComponent_div_12_div_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275listener("click", function AdminHeaderComponent_div_12_div_6_Template_div_click_0_listener() {
      const n_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.markRead(n_r5.notifId));
    });
    \u0275\u0275elementStart(1, "div", 26);
    \u0275\u0275element(2, "i", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 28)(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, AdminHeaderComponent_div_12_div_6_p_6_Template, 2, 1, "p", 29);
    \u0275\u0275elementStart(7, "small");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const n_r5 = ctx.$implicit;
    \u0275\u0275classProp("unread", !n_r5.is_read);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("bi-bell-fill", n_r5.type === "activity")("bi-megaphone-fill", n_r5.type === "announcement");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(n_r5.title);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", n_r5.message);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(n_r5.time);
  }
}
function AdminHeaderComponent_div_12_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30);
    \u0275\u0275text(1, "No notifications");
    \u0275\u0275elementEnd();
  }
}
function AdminHeaderComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275listener("click", function AdminHeaderComponent_div_12_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r2);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(1, "div", 20)(2, "h6");
    \u0275\u0275text(3, "Notifications");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, AdminHeaderComponent_div_12_button_4_Template, 2, 0, "button", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerStart(5);
    \u0275\u0275template(6, AdminHeaderComponent_div_12_div_6_Template, 9, 9, "div", 22)(7, AdminHeaderComponent_div_12_div_7_Template, 2, 0, "div", 23);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r0.unreadCount > 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r0.notifications);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.notifications.length === 0);
  }
}
function AdminHeaderComponent_div_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275listener("click", function AdminHeaderComponent_div_20_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r6);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(1, "div", 32)(2, "div", 33);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "small");
    \u0275\u0275text(8, "Administrator");
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(9, "hr");
    \u0275\u0275elementStart(10, "a", 34);
    \u0275\u0275listener("click", function AdminHeaderComponent_div_20_Template_a_click_10_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.logout());
    });
    \u0275\u0275element(11, "i", 35);
    \u0275\u0275text(12, " Logout");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.adminName.charAt(0).toUpperCase());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.adminName);
  }
}
var AdminHeaderComponent = class _AdminHeaderComponent {
  authService;
  notifService;
  tokenService;
  router;
  toggleSidebar = new EventEmitter();
  showNotifications = false;
  showProfile = false;
  notifications = [];
  adminName = "Admin";
  subs = new Subscription();
  constructor(authService, notifService, tokenService, router) {
    this.authService = authService;
    this.notifService = notifService;
    this.tokenService = tokenService;
    this.router = router;
  }
  ngOnInit() {
    const user = this.tokenService.getUser();
    this.adminName = user?.name || user?.email?.split("@")[0] || "Admin";
    this.subs.add(this.notifService.notifications$.subscribe((n) => this.notifications = n));
    const token = this.tokenService.get();
    if (token)
      this.notifService.connect(token);
  }
  ngOnDestroy() {
    this.subs.unsubscribe();
  }
  get unreadCount() {
    return this.notifService.unreadCount;
  }
  get isLoadingNotifs() {
    return false;
  }
  toggleNotifications() {
    this.showNotifications = !this.showNotifications;
    this.showProfile = false;
  }
  toggleProfile() {
    this.showProfile = !this.showProfile;
    this.showNotifications = false;
  }
  markAllRead() {
    this.notifService.markAllRead().subscribe();
  }
  markRead(notifId) {
    this.notifService.markRead(notifId).subscribe();
  }
  onDocumentClick(event) {
    const target = event.target;
    if (!target.closest(".dropdown")) {
      this.showNotifications = false;
      this.showProfile = false;
    }
  }
  logout() {
    this.notifService.disconnect();
    this.authService.logout();
    this.router.navigate(["/admin/login"]);
  }
  static \u0275fac = function AdminHeaderComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminHeaderComponent)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(NotificationService), \u0275\u0275directiveInject(TokenService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminHeaderComponent, selectors: [["app-admin-header"]], hostBindings: function AdminHeaderComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("click", function AdminHeaderComponent_click_HostBindingHandler($event) {
        return ctx.onDocumentClick($event);
      }, false, \u0275\u0275resolveDocument);
    }
  }, outputs: { toggleSidebar: "toggleSidebar" }, decls: 21, vars: 5, consts: [[1, "header"], [1, "left"], [1, "menu-btn", 3, "click"], [1, "bi", "bi-list"], [1, "search-box"], [1, "bi", "bi-search"], ["type", "text", "placeholder", "Search members, events..."], [1, "right"], [1, "dropdown", 3, "click"], [1, "icon"], [1, "bi", "bi-bell"], ["class", "badge", 4, "ngIf"], ["class", "dropdown-menu notif-menu", 3, "click", 4, "ngIf"], [1, "profile"], [1, "avatar-initials"], [1, "profile-name"], [1, "bi", "bi-chevron-down", "small-chevron"], ["class", "dropdown-menu profile-menu", 3, "click", 4, "ngIf"], [1, "badge"], [1, "dropdown-menu", "notif-menu", 3, "click"], [1, "menu-header"], ["class", "refresh-btn mark-read-btn", 3, "click", 4, "ngIf"], ["class", "dropdown-item", 3, "unread", "click", 4, "ngFor", "ngForOf"], ["class", "empty", 4, "ngIf"], [1, "refresh-btn", "mark-read-btn", 3, "click"], [1, "dropdown-item", 3, "click"], [1, "notif-icon"], [1, "bi"], [1, "notif-body"], [4, "ngIf"], [1, "empty"], [1, "dropdown-menu", "profile-menu", 3, "click"], [1, "profile-info"], [1, "avatar-initials", "lg"], [3, "click"], [1, "bi", "bi-box-arrow-right"]], template: function AdminHeaderComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "header", 0)(1, "div", 1)(2, "button", 2);
      \u0275\u0275listener("click", function AdminHeaderComponent_Template_button_click_2_listener() {
        return ctx.toggleSidebar.emit();
      });
      \u0275\u0275element(3, "i", 3);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "div", 4);
      \u0275\u0275element(5, "i", 5)(6, "input", 6);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "div", 7)(8, "div", 8);
      \u0275\u0275listener("click", function AdminHeaderComponent_Template_div_click_8_listener($event) {
        ctx.toggleNotifications();
        return $event.stopPropagation();
      });
      \u0275\u0275elementStart(9, "div", 9);
      \u0275\u0275element(10, "i", 10);
      \u0275\u0275template(11, AdminHeaderComponent_span_11_Template, 2, 1, "span", 11);
      \u0275\u0275elementEnd();
      \u0275\u0275template(12, AdminHeaderComponent_div_12_Template, 8, 3, "div", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "div", 8);
      \u0275\u0275listener("click", function AdminHeaderComponent_Template_div_click_13_listener($event) {
        ctx.toggleProfile();
        return $event.stopPropagation();
      });
      \u0275\u0275elementStart(14, "div", 13)(15, "div", 14);
      \u0275\u0275text(16);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "span", 15);
      \u0275\u0275text(18);
      \u0275\u0275elementEnd();
      \u0275\u0275element(19, "i", 16);
      \u0275\u0275elementEnd();
      \u0275\u0275template(20, AdminHeaderComponent_div_20_Template, 13, 2, "div", 17);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(11);
      \u0275\u0275property("ngIf", ctx.unreadCount > 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showNotifications);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(ctx.adminName.charAt(0).toUpperCase());
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.adminName);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.showProfile);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf], styles: ["\n\n.header[_ngcontent-%COMP%] {\n  background: #FFFFFF;\n  padding: 0 24px;\n  height: 70px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  border-bottom: 1px solid #F3F4F6;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03);\n  position: sticky;\n  top: 0;\n  z-index: 100;\n}\n.left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n}\n.menu-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 1.5rem;\n  cursor: pointer;\n  color: #14362D;\n  padding: 8px;\n  border-radius: 8px;\n  transition: background 0.2s;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.menu-btn[_ngcontent-%COMP%]:hover {\n  background: #E8ECEB;\n}\n.search-box[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  background: #F3F4F6;\n  padding: 8px 16px;\n  border-radius: 40px;\n  gap: 8px;\n  width: 260px;\n}\n.search-box[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #6B7280;\n}\n.search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  border: none;\n  background: transparent;\n  outline: none;\n  font-size: 0.9rem;\n  width: 100%;\n}\n.right[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.dropdown[_ngcontent-%COMP%] {\n  position: relative;\n  cursor: pointer;\n}\n.icon[_ngcontent-%COMP%] {\n  position: relative;\n  font-size: 1.3rem;\n  padding: 8px;\n  border-radius: 8px;\n  transition: background 0.2s;\n}\n.icon[_ngcontent-%COMP%]:hover {\n  background: #E8ECEB;\n}\n.badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: -2px;\n  right: -4px;\n  background: #DC2626;\n  color: white;\n  font-size: 0.65rem;\n  padding: 2px 5px;\n  border-radius: 20px;\n  font-weight: 700;\n  min-width: 18px;\n  text-align: center;\n}\n.profile[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 6px 12px;\n  border-radius: 40px;\n  transition: background 0.2s;\n}\n.profile[_ngcontent-%COMP%]:hover {\n  background: #E8ECEB;\n}\n.avatar-initials[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  background: #14362D;\n  color: #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 700;\n  font-size: 0.95rem;\n}\n.avatar-initials.lg[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  font-size: 1.1rem;\n}\n.profile-name[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: #1F2937;\n  font-size: 0.9rem;\n}\n.small-chevron[_ngcontent-%COMP%] {\n  color: #6B7280;\n  font-size: 0.75rem;\n}\n.dropdown-menu[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 52px;\n  right: 0;\n  background: #FFFFFF;\n  border-radius: 16px;\n  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);\n  z-index: 200;\n  animation: _ngcontent-%COMP%_fadeDown 0.15s ease;\n}\n.notif-menu[_ngcontent-%COMP%] {\n  width: 320px;\n  padding-bottom: 8px;\n}\n.profile-menu[_ngcontent-%COMP%] {\n  width: 220px;\n  padding: 8px 0;\n}\n@keyframes _ngcontent-%COMP%_fadeDown {\n  from {\n    opacity: 0;\n    transform: translateY(-8px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.menu-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 12px 16px 8px;\n  border-bottom: 1px solid #F3F4F6;\n}\n.menu-header[_ngcontent-%COMP%]   h6[_ngcontent-%COMP%] {\n  margin: 0;\n  font-weight: 700;\n  font-size: 0.9rem;\n}\n.refresh-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  cursor: pointer;\n  color: #6B7280;\n  font-size: 0.85rem;\n  padding: 4px;\n  border-radius: 6px;\n  transition: all 0.2s;\n}\n.refresh-btn[_ngcontent-%COMP%]:hover {\n  color: #14362D;\n  background: #E8ECEB;\n}\n.dropdown-item[_ngcontent-%COMP%] {\n  padding: 10px 16px;\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  transition: background 0.15s;\n  border: none;\n}\n.dropdown-item[_ngcontent-%COMP%]:hover {\n  background: #F9FAFB;\n}\n.dropdown-item.unread[_ngcontent-%COMP%] {\n  background: #F0FDF4;\n}\n.dropdown-item.unread[_ngcontent-%COMP%]:hover {\n  background: #DCFCE7;\n}\n.notif-icon[_ngcontent-%COMP%] {\n  color: #14362D;\n  font-size: 0.85rem;\n  margin-top: 2px;\n  flex-shrink: 0;\n}\n.notif-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n.notif-body[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  color: #111827;\n}\n.notif-body[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  color: #6B7280;\n  margin: 0;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.notif-body[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: #9CA3AF;\n}\n.profile-info[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 16px 8px;\n}\n.profile-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.88rem;\n  color: #111827;\n}\n.profile-info[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #6B7280;\n  font-size: 0.75rem;\n}\n.profile-menu[_ngcontent-%COMP%]   hr[_ngcontent-%COMP%] {\n  margin: 4px 0;\n  border-color: #F3F4F6;\n}\n.profile-menu[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 16px;\n  text-decoration: none;\n  color: #374151;\n  font-size: 0.88rem;\n  transition: background 0.15s;\n}\n.profile-menu[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  background: #F3F4F6;\n  color: #DC2626;\n  cursor: pointer;\n}\n.empty[_ngcontent-%COMP%] {\n  padding: 20px;\n  text-align: center;\n  color: #9CA3AF;\n  font-size: 0.85rem;\n}\n.mark-read-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: #10B981;\n  font-size: 0.75rem;\n  font-weight: 600;\n  cursor: pointer;\n  padding: 0;\n}\n.mark-read-btn[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.dropdown-item[_ngcontent-%COMP%] {\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.dropdown-item.unread[_ngcontent-%COMP%] {\n  background: #f0fdf4;\n  border-left: 3px solid #14362D;\n}\n@media (max-width: 768px) {\n  .search-box[_ngcontent-%COMP%] {\n    width: 180px;\n    padding: 6px 12px;\n  }\n  .profile-name[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .small-chevron[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n@media (max-width: 640px) {\n  .header[_ngcontent-%COMP%] {\n    padding: 0 12px;\n  }\n  .search-box[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .right[_ngcontent-%COMP%] {\n    gap: 8px;\n  }\n  .notif-menu[_ngcontent-%COMP%] {\n    width: 280px;\n    right: -60px;\n  }\n}\n/*# sourceMappingURL=admin-header.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminHeaderComponent, [{
    type: Component,
    args: [{ selector: "app-admin-header", standalone: true, imports: [CommonModule], template: `<header class="header">
  <div class="left">
    <button class="menu-btn" (click)="toggleSidebar.emit()">
      <i class="bi bi-list"></i>
    </button>
    <div class="search-box">
      <i class="bi bi-search"></i>
      <input type="text" placeholder="Search members, events..." />
    </div>
  </div>

  <div class="right">
    <!-- Notifications -->
    <div class="dropdown" (click)="toggleNotifications(); $event.stopPropagation()">
      <div class="icon">
        <i class="bi bi-bell"></i>
        <span class="badge" *ngIf="unreadCount > 0">{{ unreadCount }}</span>
      </div>
      <div class="dropdown-menu notif-menu" *ngIf="showNotifications" (click)="$event.stopPropagation()">
        <div class="menu-header">
          <h6>Notifications</h6>
          <button *ngIf="unreadCount > 0" class="refresh-btn mark-read-btn" (click)="markAllRead()">
            Mark all read
          </button>
        </div>
        <ng-container>
          <div *ngFor="let n of notifications"
               class="dropdown-item"
               [class.unread]="!n.is_read"
               (click)="markRead(n.notifId)">
            <div class="notif-icon">
              <i class="bi"
                 [class.bi-bell-fill]="n.type === 'activity'"
                 [class.bi-megaphone-fill]="n.type === 'announcement'"></i>
            </div>
            <div class="notif-body">
              <strong>{{ n.title }}</strong>
              <p *ngIf="n.message">{{ n.message }}</p>
              <small>{{ n.time }}</small>
            </div>
          </div>
          <div *ngIf="notifications.length === 0" class="empty">No notifications</div>
        </ng-container>
      </div>
    </div>

    <!-- Profile -->
    <div class="dropdown" (click)="toggleProfile(); $event.stopPropagation()">
      <div class="profile">
        <div class="avatar-initials">{{ adminName.charAt(0).toUpperCase() }}</div>
        <span class="profile-name">{{ adminName }}</span>
        <i class="bi bi-chevron-down small-chevron"></i>
      </div>
      <div class="dropdown-menu profile-menu" *ngIf="showProfile" (click)="$event.stopPropagation()">
        <div class="profile-info">
          <div class="avatar-initials lg">{{ adminName.charAt(0).toUpperCase() }}</div>
          <div>
            <strong>{{ adminName }}</strong>
            <small>Administrator</small>
          </div>
        </div>
        <hr />
        <a (click)="logout()"><i class="bi bi-box-arrow-right"></i> Logout</a>
      </div>
    </div>
  </div>
</header>
`, styles: ["/* src/app/core/layout/admin-layout/admin-header/admin-header.css */\n.header {\n  background: #FFFFFF;\n  padding: 0 24px;\n  height: 70px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  border-bottom: 1px solid #F3F4F6;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03);\n  position: sticky;\n  top: 0;\n  z-index: 100;\n}\n.left {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n}\n.menu-btn {\n  background: none;\n  border: none;\n  font-size: 1.5rem;\n  cursor: pointer;\n  color: #14362D;\n  padding: 8px;\n  border-radius: 8px;\n  transition: background 0.2s;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.menu-btn:hover {\n  background: #E8ECEB;\n}\n.search-box {\n  display: flex;\n  align-items: center;\n  background: #F3F4F6;\n  padding: 8px 16px;\n  border-radius: 40px;\n  gap: 8px;\n  width: 260px;\n}\n.search-box i {\n  color: #6B7280;\n}\n.search-box input {\n  border: none;\n  background: transparent;\n  outline: none;\n  font-size: 0.9rem;\n  width: 100%;\n}\n.right {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.dropdown {\n  position: relative;\n  cursor: pointer;\n}\n.icon {\n  position: relative;\n  font-size: 1.3rem;\n  padding: 8px;\n  border-radius: 8px;\n  transition: background 0.2s;\n}\n.icon:hover {\n  background: #E8ECEB;\n}\n.badge {\n  position: absolute;\n  top: -2px;\n  right: -4px;\n  background: #DC2626;\n  color: white;\n  font-size: 0.65rem;\n  padding: 2px 5px;\n  border-radius: 20px;\n  font-weight: 700;\n  min-width: 18px;\n  text-align: center;\n}\n.profile {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 6px 12px;\n  border-radius: 40px;\n  transition: background 0.2s;\n}\n.profile:hover {\n  background: #E8ECEB;\n}\n.avatar-initials {\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  background: #14362D;\n  color: #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 700;\n  font-size: 0.95rem;\n}\n.avatar-initials.lg {\n  width: 44px;\n  height: 44px;\n  font-size: 1.1rem;\n}\n.profile-name {\n  font-weight: 500;\n  color: #1F2937;\n  font-size: 0.9rem;\n}\n.small-chevron {\n  color: #6B7280;\n  font-size: 0.75rem;\n}\n.dropdown-menu {\n  position: absolute;\n  top: 52px;\n  right: 0;\n  background: #FFFFFF;\n  border-radius: 16px;\n  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);\n  z-index: 200;\n  animation: fadeDown 0.15s ease;\n}\n.notif-menu {\n  width: 320px;\n  padding-bottom: 8px;\n}\n.profile-menu {\n  width: 220px;\n  padding: 8px 0;\n}\n@keyframes fadeDown {\n  from {\n    opacity: 0;\n    transform: translateY(-8px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.menu-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 12px 16px 8px;\n  border-bottom: 1px solid #F3F4F6;\n}\n.menu-header h6 {\n  margin: 0;\n  font-weight: 700;\n  font-size: 0.9rem;\n}\n.refresh-btn {\n  background: none;\n  border: none;\n  cursor: pointer;\n  color: #6B7280;\n  font-size: 0.85rem;\n  padding: 4px;\n  border-radius: 6px;\n  transition: all 0.2s;\n}\n.refresh-btn:hover {\n  color: #14362D;\n  background: #E8ECEB;\n}\n.dropdown-item {\n  padding: 10px 16px;\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  transition: background 0.15s;\n  border: none;\n}\n.dropdown-item:hover {\n  background: #F9FAFB;\n}\n.dropdown-item.unread {\n  background: #F0FDF4;\n}\n.dropdown-item.unread:hover {\n  background: #DCFCE7;\n}\n.notif-icon {\n  color: #14362D;\n  font-size: 0.85rem;\n  margin-top: 2px;\n  flex-shrink: 0;\n}\n.notif-body {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n.notif-body strong {\n  font-size: 0.82rem;\n  color: #111827;\n}\n.notif-body p {\n  font-size: 0.78rem;\n  color: #6B7280;\n  margin: 0;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.notif-body small {\n  font-size: 0.72rem;\n  color: #9CA3AF;\n}\n.profile-info {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 16px 8px;\n}\n.profile-info strong {\n  display: block;\n  font-size: 0.88rem;\n  color: #111827;\n}\n.profile-info small {\n  color: #6B7280;\n  font-size: 0.75rem;\n}\n.profile-menu hr {\n  margin: 4px 0;\n  border-color: #F3F4F6;\n}\n.profile-menu a {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 16px;\n  text-decoration: none;\n  color: #374151;\n  font-size: 0.88rem;\n  transition: background 0.15s;\n}\n.profile-menu a:hover {\n  background: #F3F4F6;\n  color: #DC2626;\n  cursor: pointer;\n}\n.empty {\n  padding: 20px;\n  text-align: center;\n  color: #9CA3AF;\n  font-size: 0.85rem;\n}\n.mark-read-btn {\n  background: none;\n  border: none;\n  color: #10B981;\n  font-size: 0.75rem;\n  font-weight: 600;\n  cursor: pointer;\n  padding: 0;\n}\n.mark-read-btn:hover {\n  text-decoration: underline;\n}\n.dropdown-item {\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.dropdown-item.unread {\n  background: #f0fdf4;\n  border-left: 3px solid #14362D;\n}\n@media (max-width: 768px) {\n  .search-box {\n    width: 180px;\n    padding: 6px 12px;\n  }\n  .profile-name {\n    display: none;\n  }\n  .small-chevron {\n    display: none;\n  }\n}\n@media (max-width: 640px) {\n  .header {\n    padding: 0 12px;\n  }\n  .search-box {\n    display: none;\n  }\n  .right {\n    gap: 8px;\n  }\n  .notif-menu {\n    width: 280px;\n    right: -60px;\n  }\n}\n/*# sourceMappingURL=admin-header.css.map */\n"] }]
  }], () => [{ type: AuthService }, { type: NotificationService }, { type: TokenService }, { type: Router }], { toggleSidebar: [{
    type: Output
  }], onDocumentClick: [{
    type: HostListener,
    args: ["document:click", ["$event"]]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminHeaderComponent, { className: "AdminHeaderComponent", filePath: "app/core/layout/admin-layout/admin-header/admin-header.ts", lineNumber: 16 });
})();

// src/app/core/layout/admin-footer/admin-footer.component.ts
var AdminFooterComponent = class _AdminFooterComponent {
  year = (/* @__PURE__ */ new Date()).getFullYear();
  systemInfo = [
    { label: "System", value: "PMS Admin Portal", icon: "bi-pc-display" },
    { label: "Version", value: "v1.0.0", icon: "bi-tag-fill" },
    { label: "Stack", value: "Angular 18 \xB7 Node.js \xB7 MySQL", icon: "bi-layers-fill" },
    { label: "Support", value: "admin&#64;pampangamedical.org", icon: "bi-envelope-fill" }
  ];
  contactInfo = [
    { icon: "bi-geo-alt-fill", value: "PMA Building, City of San Fernando, Pampanga" },
    { icon: "bi-telephone-fill", value: "(045) 800-1234" },
    { icon: "bi-clock-fill", value: "Mon \u2013 Fri \xB7 8:00 AM \u2013 5:00 PM" },
    { icon: "bi-envelope-fill", value: "secretariat&#64;pampangamedical.org" }
  ];
  accreditations = [
    { code: "PRC", label: "Professional Regulation Commission", cls: "prc" },
    { code: "PMA", label: "Philippine Medical Association", cls: "pma" },
    { code: "DOH", label: "Department of Health", cls: "doh" }
  ];
  static \u0275fac = function AdminFooterComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminFooterComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminFooterComponent, selectors: [["app-admin-footer"]], decls: 13, vars: 1, consts: [[1, "admin-footer"], [1, "af-bar"], [1, "af-bar-left"], [1, "bi", "bi-c-circle"], [1, "af-bar-right"], [1, "af-uptime-dot"], [1, "af-sep"]], template: function AdminFooterComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "footer", 0)(1, "div", 1)(2, "div", 2);
      \u0275\u0275element(3, "i", 3);
      \u0275\u0275text(4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div", 4);
      \u0275\u0275element(6, "span", 5);
      \u0275\u0275elementStart(7, "span");
      \u0275\u0275text(8, "System Operational");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "span", 6);
      \u0275\u0275text(10, "\xB7");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "span");
      \u0275\u0275text(12, "PMS Capstone v1.0.0");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1(" ", ctx.year, " Pampanga Medical Society \xB7 All rights reserved. ");
    }
  }, dependencies: [CommonModule], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  --primary-dark: #0D2820;\n  --accent: #2E7D6B;\n  --accent-light: #3D9E88;\n  --text-inv: rgba(255,255,255,0.9);\n  --text-inv-2: rgba(255,255,255,0.6);\n  --text-inv-3: rgba(255,255,255,0.32);\n  --border-inv: rgba(255,255,255,0.08);\n  --r: 10px;\n  --t: 180ms ease;\n}\n.admin-footer[_ngcontent-%COMP%] {\n  background: var(--primary-dark);\n  border-top: 1px solid var(--border-inv);\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  width: 100%;\n}\n.af-body[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 40px;\n  padding: 40px 32px 36px;\n}\n@media (max-width: 960px) {\n  .af-body[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n@media (max-width: 600px) {\n  .af-body[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 28px;\n    padding: 28px 20px 24px;\n  }\n}\n.af-col[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.af-col-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 16px;\n}\n.af-col-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--accent-light);\n}\n.af-col-header[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.7px;\n  color: var(--text-inv-3);\n}\n.af-info-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 13px;\n}\n.af-info-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n}\n.af-info-row[_ngcontent-%COMP%]    > i[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--accent-light);\n  margin-top: 1px;\n  flex-shrink: 0;\n}\n.af-info-row[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.af-info-label[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-inv-3);\n}\n.af-info-val[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: var(--text-inv-2);\n  line-height: 1.4;\n}\n.af-contact-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.af-contact-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  font-size: 12.5px;\n  color: var(--text-inv-2);\n  line-height: 1.5;\n}\n.af-contact-row[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--accent-light);\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.af-status-card[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.04);\n  border: 1px solid var(--border-inv);\n  border-radius: var(--r);\n  padding: 14px 16px;\n}\n.af-status-indicator[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 12px;\n}\n.af-status-dot[_ngcontent-%COMP%] {\n  width: 9px;\n  height: 9px;\n  border-radius: 50%;\n  background: #22C55E;\n  box-shadow: 0 0 8px rgba(34, 197, 94, 0.7);\n  flex-shrink: 0;\n  animation: _ngcontent-%COMP%_pulse 2s infinite;\n}\n@keyframes _ngcontent-%COMP%_pulse {\n  0%, 100% {\n    box-shadow: 0 0 8px rgba(34, 197, 94, 0.7);\n  }\n  50% {\n    box-shadow: 0 0 14px rgb(34, 197, 94);\n  }\n}\n.af-status-text[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  font-weight: 600;\n  color: #4ADE80;\n}\n.af-status-rows[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.af-status-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  font-size: 12px;\n  color: var(--text-inv-2);\n}\n.af-chip[_ngcontent-%COMP%] {\n  font-size: 10.5px;\n  font-weight: 700;\n  padding: 2px 9px;\n  border-radius: 20px;\n}\n.af-chip.green[_ngcontent-%COMP%] {\n  background: rgba(34, 197, 94, 0.15);\n  color: #4ADE80;\n  border: 1px solid rgba(34, 197, 94, 0.3);\n}\n.af-accred-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 9px;\n}\n.af-accred-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.af-accred-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-inv-2);\n}\n.af-badge[_ngcontent-%COMP%] {\n  font-size: 10.5px;\n  font-weight: 700;\n  padding: 3px 10px;\n  border-radius: 20px;\n  border: 1px solid;\n  flex-shrink: 0;\n  min-width: 42px;\n  text-align: center;\n}\n.af-badge.prc[_ngcontent-%COMP%] {\n  background: rgba(46, 125, 107, 0.2);\n  border-color: rgba(46, 125, 107, 0.5);\n  color: #6DD9C0;\n}\n.af-badge.pma[_ngcontent-%COMP%] {\n  background: rgba(59, 130, 246, 0.15);\n  border-color: rgba(59, 130, 246, 0.4);\n  color: #93C5FD;\n}\n.af-badge.doh[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.15);\n  border-color: rgba(245, 158, 11, 0.4);\n  color: #FCD34D;\n}\n.af-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 14px 32px;\n  border-top: 1px solid var(--border-inv);\n  font-size: 12px;\n  color: var(--text-inv-3);\n  flex-wrap: wrap;\n  gap: 8px;\n}\n@media (max-width: 600px) {\n  .af-bar[_ngcontent-%COMP%] {\n    padding: 12px 20px;\n    flex-direction: column;\n    align-items: flex-start;\n  }\n}\n.af-bar-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.af-bar-right[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.af-sep[_ngcontent-%COMP%] {\n  opacity: 0.4;\n}\n.af-uptime-dot[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: #22C55E;\n  box-shadow: 0 0 6px rgba(34, 197, 94, 0.6);\n  flex-shrink: 0;\n}\n/*# sourceMappingURL=admin-footer.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminFooterComponent, [{
    type: Component,
    args: [{ selector: "app-admin-footer", standalone: true, imports: [CommonModule], template: '<footer class="admin-footer">\n\n  <!-- \u2500\u2500 3-Column Body \u2500\u2500 -->\n  <!-- <div class="af-body">\n\n    <div class="af-col">\n      <div class="af-col-header">\n        <i class="bi bi-cpu-fill"></i>\n        <h4>System Info</h4>\n      </div>\n      <div class="af-info-list">\n        <div class="af-info-row" *ngFor="let item of systemInfo">\n          <i class="bi {{ item.icon }}"></i>\n          <div>\n            <span class="af-info-label">{{ item.label }}</span>\n            <span class="af-info-val" [innerHTML]="item.value"></span>\n          </div>\n        </div>\n      </div>\n    </div>\n\n    <div class="af-col">\n      <div class="af-col-header">\n        <i class="bi bi-building-fill"></i>\n        <h4>Secretariat Contact</h4>\n      </div>\n      <div class="af-contact-list">\n        <div class="af-contact-row" *ngFor="let item of contactInfo">\n          <i class="bi {{ item.icon }}"></i>\n          <span [innerHTML]="item.value"></span>\n        </div>\n      </div>\n    </div>\n\n    <div class="af-col">\n      <div class="af-col-header">\n        <i class="bi bi-activity"></i>\n        <h4>System Status</h4>\n      </div>\n      <div class="af-status-card">\n        <div class="af-status-indicator">\n          <span class="af-status-dot"></span>\n          <span class="af-status-text">All Systems Operational</span>\n        </div>\n        <div class="af-status-rows">\n          <div class="af-status-row">\n            <span>API Server</span>\n            <span class="af-chip green">Online</span>\n          </div>\n          <div class="af-status-row">\n            <span>Database</span>\n            <span class="af-chip green">Online</span>\n          </div>\n          <div class="af-status-row">\n            <span>Auth Service</span>\n            <span class="af-chip green">Online</span>\n          </div>\n        </div>\n      </div>\n\n      <div class="af-accred-block">\n        <div class="af-col-header" style="margin-top:20px;">\n          <i class="bi bi-patch-check-fill"></i>\n          <h4>Accreditation</h4>\n        </div>\n        <div class="af-accred-list">\n          <div class="af-accred-row" *ngFor="let a of accreditations">\n            <span class="af-badge {{ a.cls }}">{{ a.code }}</span>\n            <span class="af-accred-label">{{ a.label }}</span>\n          </div>\n        </div>\n      </div>\n    </div>\n\n  </div> -->\n\n  <!-- \u2500\u2500 Copyright Bar \u2500\u2500 -->\n  <div class="af-bar">\n    <div class="af-bar-left">\n      <i class="bi bi-c-circle"></i>\n      {{ year }} Pampanga Medical Society \xB7 All rights reserved.\n    </div>\n    <div class="af-bar-right">\n      <span class="af-uptime-dot"></span>\n      <span>System Operational</span>\n      <span class="af-sep">\xB7</span>\n      <span>PMS Capstone v1.0.0</span>\n    </div>\n  </div>\n\n</footer>\n', styles: ['@charset "UTF-8";\n\n/* src/app/core/layout/admin-footer/admin-footer.component.scss */\n:host {\n  --primary-dark: #0D2820;\n  --accent: #2E7D6B;\n  --accent-light: #3D9E88;\n  --text-inv: rgba(255,255,255,0.9);\n  --text-inv-2: rgba(255,255,255,0.6);\n  --text-inv-3: rgba(255,255,255,0.32);\n  --border-inv: rgba(255,255,255,0.08);\n  --r: 10px;\n  --t: 180ms ease;\n}\n.admin-footer {\n  background: var(--primary-dark);\n  border-top: 1px solid var(--border-inv);\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  width: 100%;\n}\n.af-body {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 40px;\n  padding: 40px 32px 36px;\n}\n@media (max-width: 960px) {\n  .af-body {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n@media (max-width: 600px) {\n  .af-body {\n    grid-template-columns: 1fr;\n    gap: 28px;\n    padding: 28px 20px 24px;\n  }\n}\n.af-col {\n  display: flex;\n  flex-direction: column;\n}\n.af-col-header {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 16px;\n}\n.af-col-header i {\n  font-size: 14px;\n  color: var(--accent-light);\n}\n.af-col-header h4 {\n  margin: 0;\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.7px;\n  color: var(--text-inv-3);\n}\n.af-info-list {\n  display: flex;\n  flex-direction: column;\n  gap: 13px;\n}\n.af-info-row {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n}\n.af-info-row > i {\n  font-size: 14px;\n  color: var(--accent-light);\n  margin-top: 1px;\n  flex-shrink: 0;\n}\n.af-info-row > div {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.af-info-label {\n  font-size: 10px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-inv-3);\n}\n.af-info-val {\n  font-size: 12.5px;\n  color: var(--text-inv-2);\n  line-height: 1.4;\n}\n.af-contact-list {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.af-contact-row {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  font-size: 12.5px;\n  color: var(--text-inv-2);\n  line-height: 1.5;\n}\n.af-contact-row i {\n  font-size: 13px;\n  color: var(--accent-light);\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.af-status-card {\n  background: rgba(255, 255, 255, 0.04);\n  border: 1px solid var(--border-inv);\n  border-radius: var(--r);\n  padding: 14px 16px;\n}\n.af-status-indicator {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 12px;\n}\n.af-status-dot {\n  width: 9px;\n  height: 9px;\n  border-radius: 50%;\n  background: #22C55E;\n  box-shadow: 0 0 8px rgba(34, 197, 94, 0.7);\n  flex-shrink: 0;\n  animation: pulse 2s infinite;\n}\n@keyframes pulse {\n  0%, 100% {\n    box-shadow: 0 0 8px rgba(34, 197, 94, 0.7);\n  }\n  50% {\n    box-shadow: 0 0 14px rgb(34, 197, 94);\n  }\n}\n.af-status-text {\n  font-size: 12.5px;\n  font-weight: 600;\n  color: #4ADE80;\n}\n.af-status-rows {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.af-status-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  font-size: 12px;\n  color: var(--text-inv-2);\n}\n.af-chip {\n  font-size: 10.5px;\n  font-weight: 700;\n  padding: 2px 9px;\n  border-radius: 20px;\n}\n.af-chip.green {\n  background: rgba(34, 197, 94, 0.15);\n  color: #4ADE80;\n  border: 1px solid rgba(34, 197, 94, 0.3);\n}\n.af-accred-list {\n  display: flex;\n  flex-direction: column;\n  gap: 9px;\n}\n.af-accred-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.af-accred-label {\n  font-size: 12px;\n  color: var(--text-inv-2);\n}\n.af-badge {\n  font-size: 10.5px;\n  font-weight: 700;\n  padding: 3px 10px;\n  border-radius: 20px;\n  border: 1px solid;\n  flex-shrink: 0;\n  min-width: 42px;\n  text-align: center;\n}\n.af-badge.prc {\n  background: rgba(46, 125, 107, 0.2);\n  border-color: rgba(46, 125, 107, 0.5);\n  color: #6DD9C0;\n}\n.af-badge.pma {\n  background: rgba(59, 130, 246, 0.15);\n  border-color: rgba(59, 130, 246, 0.4);\n  color: #93C5FD;\n}\n.af-badge.doh {\n  background: rgba(245, 158, 11, 0.15);\n  border-color: rgba(245, 158, 11, 0.4);\n  color: #FCD34D;\n}\n.af-bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 14px 32px;\n  border-top: 1px solid var(--border-inv);\n  font-size: 12px;\n  color: var(--text-inv-3);\n  flex-wrap: wrap;\n  gap: 8px;\n}\n@media (max-width: 600px) {\n  .af-bar {\n    padding: 12px 20px;\n    flex-direction: column;\n    align-items: flex-start;\n  }\n}\n.af-bar-left {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.af-bar-right {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.af-sep {\n  opacity: 0.4;\n}\n.af-uptime-dot {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: #22C55E;\n  box-shadow: 0 0 6px rgba(34, 197, 94, 0.6);\n  flex-shrink: 0;\n}\n/*# sourceMappingURL=admin-footer.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminFooterComponent, { className: "AdminFooterComponent", filePath: "app/core/layout/admin-footer/admin-footer.component.ts", lineNumber: 11 });
})();

// src/app/core/layout/admin-layout/admin-layout.ts
function AdminLayoutComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275listener("click", function AdminLayoutComponent_div_1_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeOverlay());
    });
    \u0275\u0275elementEnd();
  }
}
function AdminLayoutComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 10)(2, "strong");
    \u0275\u0275text(3, "Notification");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 11);
    \u0275\u0275listener("click", function AdminLayoutComponent_div_9_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toastMessage = null);
    });
    \u0275\u0275text(5, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 12);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r1.toastType);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.toastMessage);
  }
}
var AdminLayoutComponent = class _AdminLayoutComponent {
  toast;
  isSidebarCollapsed = false;
  isMobileOpen = false;
  isMobile = window.innerWidth < 768;
  toastMessage = null;
  toastType = "success";
  subscription;
  constructor(toast) {
    this.toast = toast;
    this.subscription = this.toast.toast$.subscribe((msg) => {
      if (msg?.message) {
        this.toastMessage = msg.message;
        this.toastType = msg.type;
        setTimeout(() => this.toastMessage = null, 3e3);
      }
    });
  }
  onResize() {
    this.isMobile = window.innerWidth < 768;
    if (!this.isMobile)
      this.isMobileOpen = false;
  }
  toggleSidebar() {
    if (this.isMobile) {
      this.isMobileOpen = !this.isMobileOpen;
    } else {
      this.isSidebarCollapsed = !this.isSidebarCollapsed;
    }
  }
  closeOverlay() {
    this.isMobileOpen = false;
  }
  ngOnDestroy() {
    if (this.subscription)
      this.subscription.unsubscribe();
  }
  static \u0275fac = function AdminLayoutComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminLayoutComponent)(\u0275\u0275directiveInject(ToastService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminLayoutComponent, selectors: [["app-admin-layout"]], hostBindings: function AdminLayoutComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("resize", function AdminLayoutComponent_resize_HostBindingHandler() {
        return ctx.onResize();
      }, false, \u0275\u0275resolveWindow);
    }
  }, decls: 10, vars: 6, consts: [[1, "layout"], ["class", "mobile-overlay", 3, "click", 4, "ngIf"], [3, "closeMobile", "collapsed", "mobileOpen"], [1, "main"], [3, "toggleSidebar"], [1, "content"], [1, "toast-container"], ["class", "toast-custom", 3, "ngClass", 4, "ngIf"], [1, "mobile-overlay", 3, "click"], [1, "toast-custom", 3, "ngClass"], [1, "toast-header"], [3, "click"], [1, "toast-body"]], template: function AdminLayoutComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275template(1, AdminLayoutComponent_div_1_Template, 1, 0, "div", 1);
      \u0275\u0275elementStart(2, "app-admin-sidebar", 2);
      \u0275\u0275listener("closeMobile", function AdminLayoutComponent_Template_app_admin_sidebar_closeMobile_2_listener() {
        return ctx.closeOverlay();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "div", 3)(4, "app-admin-header", 4);
      \u0275\u0275listener("toggleSidebar", function AdminLayoutComponent_Template_app_admin_header_toggleSidebar_4_listener() {
        return ctx.toggleSidebar();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div", 5);
      \u0275\u0275element(6, "router-outlet");
      \u0275\u0275elementEnd();
      \u0275\u0275element(7, "app-admin-footer");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "div", 6);
      \u0275\u0275template(9, AdminLayoutComponent_div_9_Template, 8, 2, "div", 7);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isMobileOpen);
      \u0275\u0275advance();
      \u0275\u0275property("collapsed", ctx.isSidebarCollapsed)("mobileOpen", ctx.isMobileOpen);
      \u0275\u0275advance();
      \u0275\u0275classProp("sidebar-collapsed", ctx.isSidebarCollapsed);
      \u0275\u0275advance(6);
      \u0275\u0275property("ngIf", ctx.toastMessage);
    }
  }, dependencies: [CommonModule, NgClass, NgIf, RouterOutlet, AdminSidebarComponent, AdminHeaderComponent, AdminFooterComponent], styles: ["\n\n.layout[_ngcontent-%COMP%] {\n  display: flex;\n  min-height: 100vh;\n  background: #F4F7F6;\n}\n.main[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 100vh;\n  margin-left: 260px;\n  transition: margin-left 220ms cubic-bezier(0.4, 0, 0.2, 1);\n  overflow-x: hidden;\n}\n.main.sidebar-collapsed[_ngcontent-%COMP%] {\n  margin-left: 68px;\n}\n.content[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 24px;\n}\n.mobile-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 190;\n  animation: _ngcontent-%COMP%_fadeIn 0.2s ease;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@media (max-width: 767px) {\n  .main[_ngcontent-%COMP%], \n   .main.sidebar-collapsed[_ngcontent-%COMP%] {\n    margin-left: 0;\n  }\n  .content[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.toast-container[_ngcontent-%COMP%] {\n  position: fixed;\n  bottom: 24px;\n  right: 24px;\n  z-index: 9999;\n}\n.toast-custom[_ngcontent-%COMP%] {\n  background: #FFFFFF;\n  border-left: 5px solid #14362D;\n  border-radius: 12px;\n  padding: 14px 18px;\n  min-width: 280px;\n  max-width: 340px;\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.13);\n  animation: _ngcontent-%COMP%_slideUp 0.25s ease;\n}\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(12px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.toast-custom.danger[_ngcontent-%COMP%] {\n  border-left-color: #DC2626;\n}\n.toast-custom.warning[_ngcontent-%COMP%] {\n  border-left-color: #F59E0B;\n}\n.toast-custom.info[_ngcontent-%COMP%] {\n  border-left-color: #3B82F6;\n}\n.toast-custom.success[_ngcontent-%COMP%] {\n  border-left-color: #16A34A;\n}\n.toast-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  font-weight: 700;\n  font-size: 0.85rem;\n  color: #111827;\n  margin-bottom: 4px;\n}\n.toast-header[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  cursor: pointer;\n  font-size: 1.1rem;\n  line-height: 1;\n  color: #9CA3AF;\n  padding: 0;\n}\n.toast-header[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\n  color: #374151;\n}\n.toast-body[_ngcontent-%COMP%] {\n  font-size: 0.83rem;\n  color: #374151;\n  line-height: 1.4;\n}\n/*# sourceMappingURL=admin-layout.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminLayoutComponent, [{
    type: Component,
    args: [{ selector: "app-admin-layout", standalone: true, imports: [CommonModule, RouterOutlet, AdminSidebarComponent, AdminHeaderComponent, AdminFooterComponent], template: '<div class="layout">\n  <!-- Mobile overlay \u2014 tap to close -->\n  <div class="mobile-overlay" *ngIf="isMobileOpen" (click)="closeOverlay()"></div>\n\n  <!-- Sidebar -->\n  <app-admin-sidebar\n    [collapsed]="isSidebarCollapsed"\n    [mobileOpen]="isMobileOpen"\n    (closeMobile)="closeOverlay()">\n  </app-admin-sidebar>\n\n  <!-- Main -->\n  <div class="main" [class.sidebar-collapsed]="isSidebarCollapsed">\n    <app-admin-header (toggleSidebar)="toggleSidebar()"></app-admin-header>\n    <div class="content">\n      <router-outlet></router-outlet>\n    </div>\n    <app-admin-footer></app-admin-footer>\n  </div>\n</div>\n\n<!-- Toast (driven by ToastService) -->\n<div class="toast-container">\n  <div *ngIf="toastMessage" class="toast-custom" [ngClass]="toastType">\n    <div class="toast-header">\n      <strong>Notification</strong>\n      <button (click)="toastMessage = null">\xD7</button>\n    </div>\n    <div class="toast-body">{{ toastMessage }}</div>\n  </div>\n</div>\n', styles: ["/* src/app/core/layout/admin-layout/admin-layout.css */\n.layout {\n  display: flex;\n  min-height: 100vh;\n  background: #F4F7F6;\n}\n.main {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 100vh;\n  margin-left: 260px;\n  transition: margin-left 220ms cubic-bezier(0.4, 0, 0.2, 1);\n  overflow-x: hidden;\n}\n.main.sidebar-collapsed {\n  margin-left: 68px;\n}\n.content {\n  flex: 1;\n  padding: 24px;\n}\n.mobile-overlay {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 190;\n  animation: fadeIn 0.2s ease;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@media (max-width: 767px) {\n  .main,\n  .main.sidebar-collapsed {\n    margin-left: 0;\n  }\n  .content {\n    padding: 16px;\n  }\n}\n.toast-container {\n  position: fixed;\n  bottom: 24px;\n  right: 24px;\n  z-index: 9999;\n}\n.toast-custom {\n  background: #FFFFFF;\n  border-left: 5px solid #14362D;\n  border-radius: 12px;\n  padding: 14px 18px;\n  min-width: 280px;\n  max-width: 340px;\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.13);\n  animation: slideUp 0.25s ease;\n}\n@keyframes slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(12px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.toast-custom.danger {\n  border-left-color: #DC2626;\n}\n.toast-custom.warning {\n  border-left-color: #F59E0B;\n}\n.toast-custom.info {\n  border-left-color: #3B82F6;\n}\n.toast-custom.success {\n  border-left-color: #16A34A;\n}\n.toast-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  font-weight: 700;\n  font-size: 0.85rem;\n  color: #111827;\n  margin-bottom: 4px;\n}\n.toast-header button {\n  background: none;\n  border: none;\n  cursor: pointer;\n  font-size: 1.1rem;\n  line-height: 1;\n  color: #9CA3AF;\n  padding: 0;\n}\n.toast-header button:hover {\n  color: #374151;\n}\n.toast-body {\n  font-size: 0.83rem;\n  color: #374151;\n  line-height: 1.4;\n}\n/*# sourceMappingURL=admin-layout.css.map */\n"] }]
  }], () => [{ type: ToastService }], { onResize: [{
    type: HostListener,
    args: ["window:resize"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminLayoutComponent, { className: "AdminLayoutComponent", filePath: "app/core/layout/admin-layout/admin-layout.ts", lineNumber: 16 });
})();

// src/app/app.routes.ts
var routes = [
  // ── Root → admin login ──
  { path: "", redirectTo: "admin/login", pathMatch: "full" },
  // ── /login shortcut → member login (so /login doesn't 404 after logout) ──
  { path: "login", redirectTo: "auth/login", pathMatch: "full" },
  // ── Admin standalone auth (no guard — public) ──
  {
    path: "admin/login",
    loadComponent: () => import("./chunk-37A3ZABF.js").then((m) => m.LoginComponent)
  },
  {
    path: "admin/forgot-password",
    loadComponent: () => import("./chunk-OQHOJHUP.js").then((m) => m.ForgotPasswordComponent)
  },
  {
    path: "admin/reset-password",
    loadComponent: () => import("./chunk-SN3GYEGA.js").then((m) => m.ResetPasswordComponent)
  },
  // ── Admin area (protected) ──
  {
    path: "admin",
    component: AdminLayoutComponent,
    canActivate: [adminGuard],
    children: ADMIN_ROUTES
  },
  // ── Member auth (login / register) ──
  {
    path: "auth",
    component: AuthLayoutComponent,
    canActivate: [guestGuard],
    children: [
      {
        path: "",
        loadChildren: () => import("./chunk-RKEP2FW4.js").then((m) => m.AUTH_ROUTES)
      }
    ]
  },
  // ── Member dashboard ──
  {
    path: "member",
    component: MemberLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: "",
        loadChildren: () => import("./chunk-YEKEXJ7G.js").then((m) => m.PAGES_ROUTES)
      }
    ]
  },
  // ── Public certificate verification (no auth required) ──
  {
    path: "cert/verify/:certNo",
    loadComponent: () => import("./chunk-O53GUCHE.js").then((m) => m.CertVerifyComponent)
  },
  // ── 404 fallback ──
  { path: "**", redirectTo: "admin/login" }
];

// src/app/shared/interceptors/auth.interceptor.ts
var authInterceptor = (req, next) => {
  const tokenSvc = inject(TokenService);
  const authSvc = inject(AuthService);
  const router = inject(Router);
  const token = tokenSvc.get();
  const authed = token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;
  return next(authed).pipe(catchError((err) => {
    if (err.status === 401 && !req.url.includes("/auth/")) {
      const refresh = tokenSvc.getRefresh();
      if (refresh) {
        return authSvc.refresh().pipe(switchMap((res) => {
          const retried = req.clone({ setHeaders: { Authorization: `Bearer ${res.token}` } });
          return next(retried);
        }), catchError(() => {
          authSvc.logout();
          return throwError(() => err);
        }));
      }
      authSvc.logout();
    }
    return throwError(() => err);
  }));
};

// src/app/app.config.ts
var appConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor]))
  ]
};

// src/app/app.component.ts
var AppComponent = class _AppComponent {
  title = "my-angular19-app";
  static \u0275fac = function AppComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AppComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], decls: 1, vars: 0, template: function AppComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "router-outlet");
    }
  }, dependencies: [RouterOutlet], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppComponent, [{
    type: Component,
    args: [{ selector: "app-root", imports: [RouterOutlet], template: "<router-outlet></router-outlet>\r\n" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "app/app.component.ts", lineNumber: 10 });
})();

// src/main.ts
bootstrapApplication(AppComponent, appConfig).catch((err) => console.error(err));
//# sourceMappingURL=main.js.map
