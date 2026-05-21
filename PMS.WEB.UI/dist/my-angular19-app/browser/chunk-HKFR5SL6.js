import {
  Html5Qrcode
} from "./chunk-BNSU32OK.js";
import {
  ApiService
} from "./chunk-OZO52FZW.js";
import {
  RouterLink,
  RouterModule
} from "./chunk-P42OOR57.js";
import "./chunk-ISJUEPJY.js";
import "./chunk-OZNHZY64.js";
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
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-NHDL425O.js";
import {
  __async
} from "./chunk-YP43Q66R.js";

// src/app/pages/admin/member-verify/member-verify.component.ts
function MemberVerifyComponent_span_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275element(1, "i", 35);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.scanHistory.length, " verified this session ");
  }
}
function MemberVerifyComponent_div_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275element(1, "i", 37);
    \u0275\u0275text(2, " Verifying membership\u2026 ");
    \u0275\u0275elementEnd();
  }
}
function MemberVerifyComponent_button_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 38);
    \u0275\u0275listener("click", function MemberVerifyComponent_button_33_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.startScanner());
    });
    \u0275\u0275element(1, "i", 39);
    \u0275\u0275text(2, " Start Scanner ");
    \u0275\u0275elementEnd();
  }
}
function MemberVerifyComponent_button_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 40);
    \u0275\u0275listener("click", function MemberVerifyComponent_button_34_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.stopScanner());
    });
    \u0275\u0275element(1, "i", 41);
    \u0275\u0275text(2, " Stop ");
    \u0275\u0275elementEnd();
  }
}
function MemberVerifyComponent_button_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 42);
    \u0275\u0275listener("click", function MemberVerifyComponent_button_35_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.clearResult());
    });
    \u0275\u0275element(1, "i", 43);
    \u0275\u0275text(2, " Clear ");
    \u0275\u0275elementEnd();
  }
}
function MemberVerifyComponent_div_42_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50);
    \u0275\u0275element(1, "div", 51);
    \u0275\u0275elementStart(2, "div", 52)(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "small");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span", 53);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const h_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275classProp("dot-active", h_r5.status === "active")("dot-exp", h_r5.status !== "active");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(h_r5.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(7, 9, h_r5.time, "h:mm:ss a"));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("badge-active", h_r5.status === "active");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(h_r5.status);
  }
}
function MemberVerifyComponent_div_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44)(1, "div", 45)(2, "span");
    \u0275\u0275element(3, "i", 46);
    \u0275\u0275text(4, " Recent Scans");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "a", 47);
    \u0275\u0275text(6, " View All ");
    \u0275\u0275element(7, "i", 48);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, MemberVerifyComponent_div_42_div_8_Template, 10, 12, "div", 49);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275property("ngForOf", ctx_r0.scanHistory);
  }
}
function MemberVerifyComponent_div_44_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 54)(1, "div", 55);
    \u0275\u0275element(2, "i", 56);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "Verification Failed");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 57);
    \u0275\u0275listener("click", function MemberVerifyComponent_div_44_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.clearResult());
    });
    \u0275\u0275element(8, "i", 43);
    \u0275\u0275text(9, " Try Again ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.verifyError);
  }
}
function MemberVerifyComponent_div_45_img_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 82);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx_r0.verifiedMember.photo_url, \u0275\u0275sanitizeUrl)("alt", ctx_r0.verifiedMember.full_name);
  }
}
function MemberVerifyComponent_div_45_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 83);
    \u0275\u0275element(1, "i", 84);
    \u0275\u0275elementEnd();
  }
}
function MemberVerifyComponent_div_45_div_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 85)(1, "div", 86);
    \u0275\u0275element(2, "i", 87);
    \u0275\u0275text(3, " CPD Compliance (PRC 3-Year Cycle)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 88)(5, "div", 89);
    \u0275\u0275element(6, "div", 90);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 91);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 92)(10, "div", 93)(11, "span", 94);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 95);
    \u0275\u0275text(14, "Units Earned");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(15, "div", 96);
    \u0275\u0275elementStart(16, "div", 93)(17, "span", 94);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span", 95);
    \u0275\u0275text(20, "Required");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(21, "div", 96);
    \u0275\u0275elementStart(22, "div", 93)(23, "span", 94);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span", 95);
    \u0275\u0275text(26, "Remaining");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275styleProp("width", ctx_r0.cpdInfo.compliance, "%");
    \u0275\u0275property("ngClass", ctx_r0.getComplianceClass(ctx_r0.cpdInfo.compliance));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.getComplianceClass(ctx_r0.cpdInfo.compliance));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx_r0.cpdInfo.compliance, "%");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.cpdInfo.earned);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.cpdInfo.required);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("cs-warn", ctx_r0.cpdInfo.required - ctx_r0.cpdInfo.earned > 0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.cpdInfo.required - ctx_r0.cpdInfo.earned);
  }
}
function MemberVerifyComponent_div_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 58)(1, "div", 59);
    \u0275\u0275element(2, "i", 60);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 61)(5, "div", 62);
    \u0275\u0275template(6, MemberVerifyComponent_div_45_img_6_Template, 1, 2, "img", 63)(7, MemberVerifyComponent_div_45_div_7_Template, 2, 0, "div", 64);
    \u0275\u0275element(8, "div", 65);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 66)(10, "h2");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 67);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 68);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 69)(17, "span", 70);
    \u0275\u0275element(18, "i", 71);
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "titlecase");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "div", 72)(22, "div", 73);
    \u0275\u0275element(23, "i", 74);
    \u0275\u0275elementStart(24, "div")(25, "span", 75);
    \u0275\u0275text(26, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "span", 76);
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(29, "div", 73);
    \u0275\u0275element(30, "i", 77);
    \u0275\u0275elementStart(31, "div")(32, "span", 75);
    \u0275\u0275text(33, "PRC License No.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "span", 78);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(36, "div", 73);
    \u0275\u0275element(37, "i", 79);
    \u0275\u0275elementStart(38, "div")(39, "span", 75);
    \u0275\u0275text(40, "Chapter");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "span", 76);
    \u0275\u0275text(42);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(43, "div", 73);
    \u0275\u0275element(44, "i", 80);
    \u0275\u0275elementStart(45, "div")(46, "span", 75);
    \u0275\u0275text(47, "Member Since");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "span", 76);
    \u0275\u0275text(49);
    \u0275\u0275pipe(50, "date");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(51, MemberVerifyComponent_div_45_div_51_Template, 27, 10, "div", 81);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("signed", ctx_r0.isSigned)("legacy", !ctx_r0.isSigned);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.isSigned ? "bi-patch-check-fill" : "bi-check-circle");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.isSigned ? "Cryptographically Verified \u2713" : "Legacy QR \u2014 Identity Confirmed", " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r0.verifiedMember.photo_url);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.verifiedMember.photo_url);
    \u0275\u0275advance();
    \u0275\u0275classProp("dot-active", ctx_r0.verifiedMember.is_active);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.verifiedMember.full_name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.verifiedMember.specialty || "General Practitioner");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.verifiedMember.membership_type || "Regular Member");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r0.getStatusClass(ctx_r0.verifiedMember.membership_status));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(20, 20, ctx_r0.verifiedMember.membership_status), " ");
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r0.verifiedMember.email);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r0.verifiedMember.prc_number || "Not on file");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r0.verifiedMember.chapter || "Pampanga");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(50, 22, ctx_r0.verifiedMember.membership_since, "MMMM y"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r0.cpdInfo);
  }
}
function MemberVerifyComponent_div_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 97)(1, "div", 98);
    \u0275\u0275element(2, "i", 99);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "Awaiting Scan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Start the scanner and point the camera at a member's QR code on their Membership Card page.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 100)(8, "div", 101);
    \u0275\u0275element(9, "i", 102);
    \u0275\u0275text(10, " Works with the member's app QR");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 101);
    \u0275\u0275element(12, "i", 102);
    \u0275\u0275text(13, " Instantly shows CPD compliance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 101);
    \u0275\u0275element(15, "i", 102);
    \u0275\u0275text(16, " Validates PRC information");
    \u0275\u0275elementEnd()()();
  }
}
var MemberVerifyComponent = class _MemberVerifyComponent {
  api;
  zone;
  // Scanner state
  scannerActive = false;
  scannerStatus = 'Click "Start Scanner" to begin';
  scanner = null;
  lastScanned = "";
  lastScannedTime = 0;
  cooldown = 4e3;
  // Verification result
  isVerifying = false;
  verifiedMember = null;
  cpdInfo = null;
  verifyError = "";
  isSigned = false;
  // true = new signed QR, false = legacy
  // Scan history (session)
  scanHistory = [];
  constructor(api, zone) {
    this.api = api;
    this.zone = zone;
  }
  ngOnDestroy() {
    this.stopScanner();
  }
  startScanner() {
    return __async(this, null, function* () {
      try {
        if (this.scanner) {
          yield this.stopScanner();
        }
        const element = document.getElementById("mv-qr-reader");
        if (!element) {
          console.error("Scanner container not found");
          return;
        }
        element.innerHTML = "";
        this.scannerStatus = "Opening camera...";
        this.scanner = new Html5Qrcode("mv-qr-reader");
        const devices = yield Html5Qrcode.getCameras();
        if (!devices || devices.length === 0) {
          this.scannerStatus = "No camera found";
          return;
        }
        let cameraId = devices[0].id;
        const backCam = devices.find((d) => d.label.toLowerCase().includes("back") || d.label.toLowerCase().includes("rear") || d.label.toLowerCase().includes("environment"));
        if (backCam) {
          cameraId = backCam.id;
        }
        const config = {
          fps: 15,
          qrbox: (w, h) => {
            const size = Math.floor(Math.min(w, h) * 0.75);
            return {
              width: size,
              height: size
            };
          },
          aspectRatio: 1,
          disableFlip: false,
          rememberLastUsedCamera: true
        };
        yield this.scanner.start(
          cameraId,
          config,
          // SUCCESS
          (decodedText) => {
            this.zone.run(() => {
              this.onScan(decodedText);
            });
          },
          // ERROR
          () => {
          }
        );
        this.zone.run(() => {
          this.scannerActive = true;
          this.scannerStatus = "Scanner live \u2014 point at membership QR";
        });
        setTimeout(() => {
          const video = document.querySelector("#mv-qr-reader video");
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
        console.error("[Member Verify Scanner Error]", err);
        this.zone.run(() => {
          this.scannerActive = false;
          if (err?.name === "NotAllowedError" || err?.message?.includes("Permission")) {
            this.scannerStatus = "Camera permission denied";
          } else if (err?.message?.includes("Requested device not found")) {
            this.scannerStatus = "No usable camera found";
          } else {
            this.scannerStatus = "Unable to start camera";
          }
        });
      }
    });
  }
  stopScanner() {
    return __async(this, null, function* () {
      try {
        if (this.scanner) {
          yield this.scanner.stop();
          yield this.scanner.clear();
        }
      } catch (e) {
        console.warn("Scanner stop error", e);
      }
      this.scanner = null;
      this.scannerActive = false;
      this.scannerStatus = "Scanner stopped";
    });
  }
  onScan(qrData) {
    const now = Date.now();
    if (qrData === this.lastScanned && now - this.lastScannedTime < this.cooldown)
      return;
    this.lastScanned = qrData;
    this.lastScannedTime = now;
    this.isVerifying = true;
    this.verifiedMember = null;
    this.cpdInfo = null;
    this.verifyError = "";
    this.scannerStatus = "Verifying membership QR\u2026";
    this.api.post("members/verify-qr", { qrData }).subscribe({
      next: (res) => {
        this.isVerifying = false;
        this.verifiedMember = res.member;
        this.cpdInfo = res.cpd;
        this.isSigned = res.verified;
        this.scannerStatus = "Scanner live \u2014 point at membership QR";
        this.scanHistory.unshift({
          name: res.member.full_name,
          status: res.member.membership_status,
          time: /* @__PURE__ */ new Date()
        });
        if (this.scanHistory.length > 10)
          this.scanHistory.pop();
      },
      error: (err) => {
        this.isVerifying = false;
        this.verifyError = err.error?.message || "Verification failed";
        this.scannerStatus = "Scanner live \u2014 point at membership QR";
      }
    });
  }
  clearResult() {
    this.verifiedMember = null;
    this.cpdInfo = null;
    this.verifyError = "";
    this.lastScanned = "";
  }
  getStatusClass(status) {
    const s = (status || "").toLowerCase();
    if (s === "active")
      return "status-active";
    if (s === "expired")
      return "status-expired";
    return "status-pending";
  }
  getComplianceClass(pct) {
    if (pct >= 75)
      return "cpd-good";
    if (pct >= 50)
      return "cpd-warn";
    return "cpd-low";
  }
  static \u0275fac = function MemberVerifyComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MemberVerifyComponent)(\u0275\u0275directiveInject(ApiService), \u0275\u0275directiveInject(NgZone));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MemberVerifyComponent, selectors: [["app-member-verify"]], decls: 47, vars: 18, consts: [[1, "mv-container"], [1, "mv-header"], [1, "mvh-left"], [1, "mvh-icon"], [1, "bi", "bi-shield-check-fill"], [1, "mvh-right"], ["class", "scan-count-chip", 4, "ngIf"], [1, "mv-body"], [1, "scanner-panel"], [1, "sp-card"], [1, "sp-title"], [1, "bi", "bi-qr-code-scan"], [1, "sp-pulse"], ["class", "verifying-bar", 4, "ngIf"], [1, "scanner-viewport"], [1, "sv-corner", "sv-tl"], [1, "sv-corner", "sv-tr"], [1, "sv-corner", "sv-bl"], [1, "sv-corner", "sv-br"], [1, "sv-scanline"], ["id", "mv-qr-reader", 1, "mv-reader-host"], [1, "scanner-status"], [1, "ss-dot"], [1, "scanner-controls"], ["class", "sc-btn sc-start", 3, "click", 4, "ngIf"], ["class", "sc-btn sc-stop", 3, "click", 4, "ngIf"], ["class", "sc-btn sc-clear", 3, "click", 4, "ngIf"], [1, "sp-hint"], [1, "bi", "bi-info-circle"], ["class", "scan-history", 4, "ngIf"], [1, "result-panel"], ["class", "result-error", 4, "ngIf"], ["class", "result-card", 4, "ngIf"], ["class", "result-empty", 4, "ngIf"], [1, "scan-count-chip"], [1, "bi", "bi-check2-circle"], [1, "verifying-bar"], [1, "bi", "bi-arrow-repeat", "spin"], [1, "sc-btn", "sc-start", 3, "click"], [1, "bi", "bi-camera-fill"], [1, "sc-btn", "sc-stop", 3, "click"], [1, "bi", "bi-stop-fill"], [1, "sc-btn", "sc-clear", 3, "click"], [1, "bi", "bi-arrow-counterclockwise"], [1, "scan-history"], [1, "sh-title"], [1, "bi", "bi-clock-history"], ["routerLink", "/admin/member-verify/scan-history", 1, "sh-view-all"], [1, "bi", "bi-arrow-right"], ["class", "sh-item", 4, "ngFor", "ngForOf"], [1, "sh-item"], [1, "shi-dot"], [1, "shi-info"], [1, "shi-badge"], [1, "result-error"], [1, "re-icon"], [1, "bi", "bi-shield-x-fill"], [1, "btn-retry", 3, "click"], [1, "result-card"], [1, "verified-badge"], [1, "bi", 3, "ngClass"], [1, "member-card"], [1, "mc-photo"], [3, "src", "alt", 4, "ngIf"], ["class", "mc-photo-placeholder", 4, "ngIf"], [1, "mc-active-dot"], [1, "mc-info"], [1, "mc-specialty"], [1, "mc-type"], [1, "mc-status"], [1, "status-pill", 3, "ngClass"], [1, "bi", "bi-circle-fill"], [1, "detail-grid"], [1, "dg-item"], [1, "bi", "bi-envelope-fill"], [1, "dg-label"], [1, "dg-value"], [1, "bi", "bi-card-text"], [1, "dg-value", "prc"], [1, "bi", "bi-geo-alt-fill"], [1, "bi", "bi-calendar-check-fill"], ["class", "cpd-section", 4, "ngIf"], [3, "src", "alt"], [1, "mc-photo-placeholder"], [1, "bi", "bi-person-fill"], [1, "cpd-section"], [1, "cpd-title"], [1, "bi", "bi-mortarboard-fill"], [1, "cpd-bar-wrap"], [1, "cpd-bar-outer"], [1, "cpd-bar-fill", 3, "ngClass"], [1, "cpd-pct", 3, "ngClass"], [1, "cpd-stats"], [1, "cs-item"], [1, "cs-val"], [1, "cs-lbl"], [1, "cs-div"], [1, "result-empty"], [1, "re-illustration"], [1, "bi", "bi-qr-code"], [1, "re-tips"], [1, "rt-item"], [1, "bi", "bi-check-circle-fill"]], template: function MemberVerifyComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div")(6, "h1");
      \u0275\u0275text(7, "Membership Verifier");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p");
      \u0275\u0275text(9, "Scan a member's QR badge to verify their PMS membership & CPD compliance");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(10, "div", 5);
      \u0275\u0275template(11, MemberVerifyComponent_span_11_Template, 3, 1, "span", 6);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(12, "div", 7)(13, "div", 8)(14, "div", 9)(15, "div", 10);
      \u0275\u0275element(16, "i", 11);
      \u0275\u0275elementStart(17, "span");
      \u0275\u0275text(18, "Live QR Scanner");
      \u0275\u0275elementEnd();
      \u0275\u0275element(19, "div", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275template(20, MemberVerifyComponent_div_20_Template, 3, 0, "div", 13);
      \u0275\u0275elementStart(21, "div", 14);
      \u0275\u0275element(22, "div", 15)(23, "div", 16)(24, "div", 17)(25, "div", 18)(26, "div", 19)(27, "div", 20);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "div", 21);
      \u0275\u0275element(29, "div", 22);
      \u0275\u0275elementStart(30, "span");
      \u0275\u0275text(31);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(32, "div", 23);
      \u0275\u0275template(33, MemberVerifyComponent_button_33_Template, 3, 0, "button", 24)(34, MemberVerifyComponent_button_34_Template, 3, 0, "button", 25)(35, MemberVerifyComponent_button_35_Template, 3, 0, "button", 26);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "p", 27);
      \u0275\u0275element(37, "i", 28);
      \u0275\u0275text(38, " Ask the member to open their ");
      \u0275\u0275elementStart(39, "strong");
      \u0275\u0275text(40, "Membership Card");
      \u0275\u0275elementEnd();
      \u0275\u0275text(41, " page and show their QR code. ");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(42, MemberVerifyComponent_div_42_Template, 9, 1, "div", 29);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "div", 30);
      \u0275\u0275template(44, MemberVerifyComponent_div_44_Template, 10, 1, "div", 31)(45, MemberVerifyComponent_div_45_Template, 52, 25, "div", 32)(46, MemberVerifyComponent_div_46_Template, 17, 0, "div", 33);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(11);
      \u0275\u0275property("ngIf", ctx.scanHistory.length);
      \u0275\u0275advance(8);
      \u0275\u0275classProp("active", ctx.scannerActive);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isVerifying);
      \u0275\u0275advance(6);
      \u0275\u0275classProp("scanning", ctx.scannerActive);
      \u0275\u0275advance(3);
      \u0275\u0275classProp("dot-live", ctx.scannerActive)("dot-off", !ctx.scannerActive);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.scannerStatus);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", !ctx.scannerActive);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.scannerActive);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.verifiedMember || ctx.verifyError);
      \u0275\u0275advance(7);
      \u0275\u0275property("ngIf", ctx.scanHistory.length);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.verifyError && !ctx.verifiedMember);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.verifiedMember);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.verifiedMember && !ctx.verifyError && !ctx.isVerifying);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, TitleCasePipe, DatePipe, RouterModule, RouterLink], styles: ["\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.mv-container[_ngcontent-%COMP%] {\n  padding: 24px;\n  max-width: 1100px;\n  margin: 0 auto;\n}\n@media (max-width: 600px) {\n  .mv-container[_ngcontent-%COMP%] {\n    padding: 12px;\n  }\n}\n.mv-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: var(--r-lg);\n  padding: 20px 24px;\n  color: white;\n}\n@media (max-width: 600px) {\n  .mv-header[_ngcontent-%COMP%] {\n    gap: 10px;\n    margin-bottom: 16px;\n    padding: 16px;\n  }\n}\n.mvh-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.mvh-icon[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: var(--r);\n  flex-shrink: 0;\n  background: rgba(255, 255, 255, 0.15);\n  backdrop-filter: blur(4px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 24px;\n  color: white;\n}\n@media (max-width: 600px) {\n  .mvh-icon[_ngcontent-%COMP%] {\n    width: 42px;\n    height: 42px;\n    font-size: 20px;\n  }\n}\n.mvh-left[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 800;\n  margin: 0;\n  color: white;\n  letter-spacing: -0.3px;\n}\n@media (max-width: 600px) {\n  .mvh-left[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: 17px;\n  }\n}\n.mvh-left[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  margin: 2px 0 0;\n  opacity: 0.85;\n  font-weight: 500;\n  color: white;\n}\n@media (max-width: 600px) {\n  .mvh-left[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 11.5px;\n  }\n}\n.scan-count-chip[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 16px;\n  background: rgba(255, 255, 255, 0.15);\n  backdrop-filter: blur(4px);\n  border-radius: 40px;\n  font-size: 13px;\n  font-weight: 800;\n  color: white;\n  transition: var(--t);\n}\n.scan-count-chip[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.25);\n}\n.mv-body[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 380px 1fr;\n  gap: 20px;\n}\n@media (max-width: 900px) {\n  .mv-body[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n@media (max-width: 600px) {\n  .mv-body[_ngcontent-%COMP%] {\n    gap: 14px;\n  }\n}\n.scanner-panel[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.sp-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border-radius: var(--r-lg);\n  border: 1px solid var(--border);\n  box-shadow: var(--shadow-sm);\n  padding: 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  transition: var(--t);\n}\n.sp-card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n@media (max-width: 600px) {\n  .sp-card[_ngcontent-%COMP%] {\n    padding: 14px;\n    gap: 12px;\n  }\n}\n.sp-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.sp-title[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 18px;\n  color: var(--accent);\n}\n.sp-pulse[_ngcontent-%COMP%] {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: #CBD5E1;\n  margin-left: auto;\n}\n.sp-pulse.active[_ngcontent-%COMP%] {\n  background: var(--success);\n  box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.2);\n  animation: _ngcontent-%COMP%_pulse 1.5s infinite;\n}\n.verifying-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 14px;\n  background: var(--accent-light);\n  border-radius: 8px;\n  color: var(--primary);\n  font-size: 13px;\n  font-weight: 700;\n}\n.scanner-viewport[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  height: 340px;\n  overflow: hidden;\n  border-radius: var(--r-xl);\n  background: #0A1C16;\n}\n@media (max-width: 600px) {\n  .scanner-viewport[_ngcontent-%COMP%] {\n    aspect-ratio: unset;\n    height: min(80vw, 340px);\n  }\n}\n.sv-corner[_ngcontent-%COMP%] {\n  position: absolute;\n  width: 24px;\n  height: 24px;\n  z-index: 2;\n  border-color: #4ADE80;\n  border-style: solid;\n  border-width: 0;\n}\n.sv-corner.sv-tl[_ngcontent-%COMP%] {\n  top: 10px;\n  left: 10px;\n  border-top-width: 3px;\n  border-left-width: 3px;\n  border-radius: 4px 0 0 0;\n}\n.sv-corner.sv-tr[_ngcontent-%COMP%] {\n  top: 10px;\n  right: 10px;\n  border-top-width: 3px;\n  border-right-width: 3px;\n  border-radius: 0 4px 0 0;\n}\n.sv-corner.sv-bl[_ngcontent-%COMP%] {\n  bottom: 10px;\n  left: 10px;\n  border-bottom-width: 3px;\n  border-left-width: 3px;\n  border-radius: 0 0 0 4px;\n}\n.sv-corner.sv-br[_ngcontent-%COMP%] {\n  bottom: 10px;\n  right: 10px;\n  border-bottom-width: 3px;\n  border-right-width: 3px;\n  border-radius: 0 0 4px 0;\n}\n.sv-scanline[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 10px;\n  right: 10px;\n  height: 2px;\n  background:\n    linear-gradient(\n      90deg,\n      transparent,\n      #4ADE80,\n      transparent);\n  z-index: 2;\n  top: 50%;\n  display: none;\n}\n.sv-scanline.scanning[_ngcontent-%COMP%] {\n  display: block;\n  animation: _ngcontent-%COMP%_scanLine 2s ease-in-out infinite;\n}\n.mv-reader-host[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  position: relative;\n  overflow: hidden;\n  z-index: 1;\n}\n#mv-qr-reader[_ngcontent-%COMP%] {\n  border: none !important;\n}\n#mv-qr-reader[_ngcontent-%COMP%]   video[_ngcontent-%COMP%], \n#mv-qr-reader[_ngcontent-%COMP%]   canvas[_ngcontent-%COMP%] {\n  width: 100% !important;\n  height: 100% !important;\n  object-fit: cover !important;\n  border-radius: 24px;\n}\n#mv-qr-reader__dashboard[_ngcontent-%COMP%] {\n  display: none !important;\n}\n#mv-qr-reader__scan_region[_ngcontent-%COMP%] {\n  border: none !important;\n}\n.scanner-status[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-muted);\n}\n.scanner-status[_ngcontent-%COMP%]   .ss-dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: #CBD5E1;\n  flex-shrink: 0;\n}\n.scanner-status[_ngcontent-%COMP%]   .ss-dot.dot-live[_ngcontent-%COMP%] {\n  background: var(--success);\n  box-shadow: 0 0 0 2px rgba(22, 163, 74, 0.2);\n}\n.scanner-status[_ngcontent-%COMP%]   .ss-dot.dot-off[_ngcontent-%COMP%] {\n  background: #CBD5E1;\n}\n.scanner-controls[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.sc-btn[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 10px;\n  border-radius: 8px;\n  border: none;\n  cursor: pointer;\n  font-size: 13px;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  transition: var(--t);\n}\n.sc-btn.sc-start[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  box-shadow: var(--shadow-sm);\n}\n.sc-btn.sc-start[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n}\n.sc-btn.sc-stop[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.sc-btn.sc-stop[_ngcontent-%COMP%]:hover {\n  background: #FECACA;\n}\n.sc-btn.sc-clear[_ngcontent-%COMP%] {\n  background: var(--bg);\n  color: var(--text-medium);\n  border: 1px solid var(--border);\n}\n.sc-btn.sc-clear[_ngcontent-%COMP%]:hover {\n  border-color: var(--accent);\n  background: var(--accent-light);\n  color: var(--primary);\n}\n@media (max-width: 600px) {\n  .sc-btn[_ngcontent-%COMP%] {\n    padding: 12px 10px;\n    font-size: 13px;\n  }\n}\n.sp-hint[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-muted);\n  text-align: center;\n  margin: 0;\n  line-height: 1.5;\n}\n.scan-history[_ngcontent-%COMP%] {\n  background: var(--card);\n  border-radius: var(--r-lg);\n  border: 1px solid var(--border);\n  box-shadow: var(--shadow-sm);\n  padding: 16px;\n  transition: var(--t);\n}\n.scan-history[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n@media (max-width: 600px) {\n  .scan-history[_ngcontent-%COMP%] {\n    padding: 12px;\n  }\n}\n.sh-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 12px;\n}\n.sh-title[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 6px;\n  color: var(--accent);\n}\n.sh-view-all[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--accent);\n  text-decoration: none;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  transition: color 0.15s;\n}\n.sh-view-all[_ngcontent-%COMP%]:hover {\n  color: var(--primary);\n}\n.sh-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 8px 0;\n  border-bottom: 1px solid var(--border);\n}\n.sh-item[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.shi-dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  flex-shrink: 0;\n}\n.shi-dot.dot-active[_ngcontent-%COMP%] {\n  background: var(--success);\n}\n.shi-dot.dot-exp[_ngcontent-%COMP%] {\n  background: var(--warning);\n}\n.shi-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.shi-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.shi-info[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-muted);\n}\n.shi-badge[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 800;\n  padding: 2px 8px;\n  border-radius: 20px;\n  background: #F1F5F9;\n  color: var(--text-medium);\n  text-transform: uppercase;\n}\n.shi-badge.badge-active[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.result-panel[_ngcontent-%COMP%] {\n  background: var(--card);\n  border-radius: var(--r-lg);\n  border: 1px solid var(--border);\n  box-shadow: var(--shadow-sm);\n  overflow: hidden;\n  min-height: 400px;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  transition: var(--t);\n}\n.result-panel[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.result-error[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 60px 40px;\n}\n.result-error[_ngcontent-%COMP%]   .re-icon[_ngcontent-%COMP%] {\n  font-size: 64px;\n  color: var(--danger);\n  margin-bottom: 16px;\n}\n.result-error[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 8px;\n}\n.result-error[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0 0 24px;\n}\n@media (max-width: 600px) {\n  .result-error[_ngcontent-%COMP%] {\n    padding: 40px 20px;\n  }\n}\n.btn-retry[_ngcontent-%COMP%] {\n  padding: 10px 22px;\n  border-radius: 8px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  cursor: pointer;\n  font-size: 14px;\n  font-weight: 800;\n  display: inline-flex;\n  gap: 6px;\n  align-items: center;\n  transition: var(--t);\n}\n.btn-retry[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n}\n.result-card[_ngcontent-%COMP%] {\n  padding: 24px;\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n@media (max-width: 600px) {\n  .result-card[_ngcontent-%COMP%] {\n    padding: 14px;\n    gap: 14px;\n  }\n}\n.verified-badge[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 16px;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 800;\n}\n.verified-badge.signed[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #065F46;\n  border: 1px solid #BBF7D0;\n}\n.verified-badge.legacy[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: #92400E;\n  border: 1px solid #FDE68A;\n}\n.verified-badge[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.member-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 18px;\n  padding: 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: var(--r-lg);\n  color: white;\n  flex-wrap: wrap;\n  box-shadow: var(--shadow-sm);\n}\n@media (max-width: 600px) {\n  .member-card[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 12px;\n    padding: 16px;\n  }\n}\n.mc-photo[_ngcontent-%COMP%] {\n  position: relative;\n  width: 72px;\n  height: 72px;\n  border-radius: 50%;\n  border: 3px solid rgba(255, 255, 255, 0.4);\n  flex-shrink: 0;\n  overflow: hidden;\n}\n.mc-photo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.mc-photo-placeholder[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  background: rgba(255, 255, 255, 0.15);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 32px;\n}\n.mc-active-dot[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 2px;\n  right: 2px;\n  width: 14px;\n  height: 14px;\n  border-radius: 50%;\n  background: #CBD5E1;\n  border: 2px solid var(--primary);\n}\n.mc-active-dot.dot-active[_ngcontent-%COMP%] {\n  background: #4ADE80;\n}\n.mc-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.mc-info[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 800;\n  margin: 0 0 4px;\n}\n@media (max-width: 600px) {\n  .mc-info[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 17px;\n  }\n}\n.mc-info[_ngcontent-%COMP%]   .mc-specialty[_ngcontent-%COMP%] {\n  font-size: 13px;\n  opacity: 0.85;\n  margin: 0 0 8px;\n}\n.mc-info[_ngcontent-%COMP%]   .mc-type[_ngcontent-%COMP%] {\n  font-size: 11px;\n  background: rgba(255, 255, 255, 0.2);\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-weight: 700;\n  display: inline-block;\n}\n.status-pill[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  padding: 6px 14px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 800;\n  white-space: nowrap;\n}\n.status-pill[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 8px;\n}\n.status-pill.status-active[_ngcontent-%COMP%] {\n  background: rgba(74, 222, 128, 0.2);\n  color: #4ADE80;\n}\n.status-pill.status-expired[_ngcontent-%COMP%] {\n  background: rgba(252, 165, 165, 0.2);\n  color: #FCA5A5;\n}\n.status-pill.status-pending[_ngcontent-%COMP%] {\n  background: rgba(253, 211, 77, 0.2);\n  color: #FDE047;\n}\n@media (max-width: 600px) {\n  .status-pill[_ngcontent-%COMP%] {\n    align-self: flex-start;\n  }\n}\n.detail-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n}\n@media (max-width: 600px) {\n  .detail-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.dg-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 12px 14px;\n  background: var(--bg);\n  border-radius: var(--r);\n  border: 1px solid var(--border);\n  transition: var(--t);\n}\n.dg-item[_ngcontent-%COMP%]:hover {\n  border-color: var(--accent);\n  background: var(--card);\n}\n.dg-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 16px;\n  color: var(--accent);\n  margin-top: 2px;\n  flex-shrink: 0;\n}\n.dg-item[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.dg-item[_ngcontent-%COMP%]   .dg-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--text-medium);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.dg-item[_ngcontent-%COMP%]   .dg-value[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-dark);\n}\n.dg-item[_ngcontent-%COMP%]   .dg-value.prc[_ngcontent-%COMP%] {\n  font-family: monospace;\n  font-size: 14px;\n}\n@media (max-width: 600px) {\n  .dg-item[_ngcontent-%COMP%] {\n    padding: 10px 12px;\n  }\n}\n.cpd-section[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border-radius: var(--r-lg);\n  border: 1px solid var(--border);\n  padding: 18px;\n  transition: var(--t);\n}\n.cpd-section[_ngcontent-%COMP%]:hover {\n  border-color: var(--accent);\n}\n.cpd-title[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 12px;\n}\n.cpd-title[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 6px;\n  color: var(--accent);\n}\n.cpd-bar-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 16px;\n}\n.cpd-bar-outer[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 12px;\n  background: #E2E8E0;\n  border-radius: 6px;\n  overflow: hidden;\n}\n.cpd-bar-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  border-radius: 6px;\n  transition: width 0.8s ease;\n}\n.cpd-bar-fill.cpd-good[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      var(--accent),\n      var(--success));\n}\n.cpd-bar-fill.cpd-warn[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #FB923C,\n      var(--warning));\n}\n.cpd-bar-fill.cpd-low[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #F87171,\n      var(--danger));\n}\n.cpd-pct[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n  width: 48px;\n  text-align: right;\n  flex-shrink: 0;\n}\n.cpd-pct.cpd-good[_ngcontent-%COMP%] {\n  color: #065F46;\n}\n.cpd-pct.cpd-warn[_ngcontent-%COMP%] {\n  color: #92400E;\n}\n.cpd-pct.cpd-low[_ngcontent-%COMP%] {\n  color: #991B1B;\n}\n.cpd-stats[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n}\n@media (max-width: 600px) {\n  .cpd-stats[_ngcontent-%COMP%] {\n    gap: 12px;\n  }\n}\n.cs-item[_ngcontent-%COMP%] {\n  text-align: center;\n}\n.cs-item[_ngcontent-%COMP%]   .cs-val[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 24px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n@media (max-width: 600px) {\n  .cs-item[_ngcontent-%COMP%]   .cs-val[_ngcontent-%COMP%] {\n    font-size: 20px;\n  }\n}\n.cs-item[_ngcontent-%COMP%]   .cs-lbl[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--text-muted);\n  text-transform: uppercase;\n}\n.cs-item.cs-warn[_ngcontent-%COMP%]   .cs-val[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.cs-div[_ngcontent-%COMP%] {\n  width: 1px;\n  height: 36px;\n  background: var(--border);\n}\n.result-empty[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 60px 40px;\n  flex: 1;\n}\n.result-empty[_ngcontent-%COMP%]   .re-illustration[_ngcontent-%COMP%] {\n  font-size: 72px;\n  color: #CBD5E1;\n  margin-bottom: 20px;\n}\n.result-empty[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 8px;\n}\n.result-empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-medium);\n  max-width: 340px;\n  margin: 0 auto 28px;\n  line-height: 1.6;\n}\n@media (max-width: 600px) {\n  .result-empty[_ngcontent-%COMP%] {\n    padding: 40px 20px;\n  }\n}\n.re-tips[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  text-align: left;\n  display: inline-flex;\n}\n.re-tips[_ngcontent-%COMP%]   .rt-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n}\n.re-tips[_ngcontent-%COMP%]   .rt-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.spin[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n  display: inline-block;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n@keyframes _ngcontent-%COMP%_pulse {\n  0%, 100% {\n    box-shadow: 0 0 0 0 rgba(22, 163, 74, 0.4);\n  }\n  50% {\n    box-shadow: 0 0 0 6px rgba(22, 163, 74, 0);\n  }\n}\n@keyframes _ngcontent-%COMP%_scanLine {\n  0%, 100% {\n    top: 15%;\n  }\n  50% {\n    top: 85%;\n  }\n}\n/*# sourceMappingURL=member-verify.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MemberVerifyComponent, [{
    type: Component,
    args: [{ selector: "app-member-verify", standalone: true, imports: [CommonModule, RouterModule], template: `<div class="mv-container">

  <!-- Header -->
  <div class="mv-header">
    <div class="mvh-left">
      <div class="mvh-icon"><i class="bi bi-shield-check-fill"></i></div>
      <div>
        <h1>Membership Verifier</h1>
        <p>Scan a member's QR badge to verify their PMS membership & CPD compliance</p>
      </div>
    </div>
    <div class="mvh-right">
      <span class="scan-count-chip" *ngIf="scanHistory.length">
        <i class="bi bi-check2-circle"></i> {{ scanHistory.length }} verified this session
      </span>
    </div>
  </div>

  <div class="mv-body">

    <!-- LEFT: Scanner Panel -->
    <div class="scanner-panel">
      <div class="sp-card">

        <div class="sp-title">
          <i class="bi bi-qr-code-scan"></i>
          <span>Live QR Scanner</span>
          <div class="sp-pulse" [class.active]="scannerActive"></div>
        </div>

        <!-- Verifying indicator -->
        <div class="verifying-bar" *ngIf="isVerifying">
          <i class="bi bi-arrow-repeat spin"></i> Verifying membership\u2026
        </div>

        <!-- Camera viewport -->
        <div class="scanner-viewport">
          <div class="sv-corner sv-tl"></div><div class="sv-corner sv-tr"></div>
          <div class="sv-corner sv-bl"></div><div class="sv-corner sv-br"></div>
          <div class="sv-scanline" [class.scanning]="scannerActive"></div>
          <div id="mv-qr-reader" class="mv-reader-host"></div>
        </div>

        <!-- Status -->
        <div class="scanner-status">
          <div class="ss-dot" [class.dot-live]="scannerActive" [class.dot-off]="!scannerActive"></div>
          <span>{{ scannerStatus }}</span>
        </div>

        <!-- Controls -->
        <div class="scanner-controls">
          <button class="sc-btn sc-start" (click)="startScanner()" *ngIf="!scannerActive">
            <i class="bi bi-camera-fill"></i> Start Scanner
          </button>
          <button class="sc-btn sc-stop" (click)="stopScanner()" *ngIf="scannerActive">
            <i class="bi bi-stop-fill"></i> Stop
          </button>
          <button class="sc-btn sc-clear" (click)="clearResult()" *ngIf="verifiedMember || verifyError">
            <i class="bi bi-arrow-counterclockwise"></i> Clear
          </button>
        </div>

        <p class="sp-hint">
          <i class="bi bi-info-circle"></i>
          Ask the member to open their <strong>Membership Card</strong> page and show their QR code.
        </p>
      </div>

      <!-- Session History -->
      <div class="scan-history" *ngIf="scanHistory.length">
        <div class="sh-title">
          <span><i class="bi bi-clock-history"></i> Recent Scans</span>
          <a class="sh-view-all" routerLink="/admin/member-verify/scan-history">
            View All <i class="bi bi-arrow-right"></i>
          </a>
        </div>
        <div class="sh-item" *ngFor="let h of scanHistory">
          <div class="shi-dot" [class.dot-active]="h.status === 'active'" [class.dot-exp]="h.status !== 'active'"></div>
          <div class="shi-info">
            <strong>{{ h.name }}</strong>
            <small>{{ h.time | date:'h:mm:ss a' }}</small>
          </div>
          <span class="shi-badge" [class.badge-active]="h.status === 'active'">{{ h.status }}</span>
        </div>
      </div>
    </div>

    <!-- RIGHT: Verification Result -->
    <div class="result-panel">

      <!-- Error State -->
      <div class="result-error" *ngIf="verifyError && !verifiedMember">
        <div class="re-icon"><i class="bi bi-shield-x-fill"></i></div>
        <h3>Verification Failed</h3>
        <p>{{ verifyError }}</p>
        <button class="btn-retry" (click)="clearResult()">
          <i class="bi bi-arrow-counterclockwise"></i> Try Again
        </button>
      </div>

      <!-- Success State -->
      <div class="result-card" *ngIf="verifiedMember">

        <!-- Verified Badge -->
        <div class="verified-badge" [class.signed]="isSigned" [class.legacy]="!isSigned">
          <i class="bi" [ngClass]="isSigned ? 'bi-patch-check-fill' : 'bi-check-circle'"></i>
          {{ isSigned ? 'Cryptographically Verified \u2713' : 'Legacy QR \u2014 Identity Confirmed' }}
        </div>

        <!-- Member Info -->
        <div class="member-card">
          <div class="mc-photo">
            <img *ngIf="verifiedMember.photo_url" [src]="verifiedMember.photo_url" [alt]="verifiedMember.full_name">
            <div class="mc-photo-placeholder" *ngIf="!verifiedMember.photo_url">
              <i class="bi bi-person-fill"></i>
            </div>
            <div class="mc-active-dot" [class.dot-active]="verifiedMember.is_active"></div>
          </div>
          <div class="mc-info">
            <h2>{{ verifiedMember.full_name }}</h2>
            <p class="mc-specialty">{{ verifiedMember.specialty || 'General Practitioner' }}</p>
            <span class="mc-type">{{ verifiedMember.membership_type || 'Regular Member' }}</span>
          </div>
          <div class="mc-status">
            <span class="status-pill" [ngClass]="getStatusClass(verifiedMember.membership_status)">
              <i class="bi bi-circle-fill"></i>
              {{ verifiedMember.membership_status | titlecase }}
            </span>
          </div>
        </div>

        <!-- Detail Grid -->
        <div class="detail-grid">
          <div class="dg-item">
            <i class="bi bi-envelope-fill"></i>
            <div>
              <span class="dg-label">Email</span>
              <span class="dg-value">{{ verifiedMember.email }}</span>
            </div>
          </div>
          <div class="dg-item">
            <i class="bi bi-card-text"></i>
            <div>
              <span class="dg-label">PRC License No.</span>
              <span class="dg-value prc">{{ verifiedMember.prc_number || 'Not on file' }}</span>
            </div>
          </div>
          <div class="dg-item">
            <i class="bi bi-geo-alt-fill"></i>
            <div>
              <span class="dg-label">Chapter</span>
              <span class="dg-value">{{ verifiedMember.chapter || 'Pampanga' }}</span>
            </div>
          </div>
          <div class="dg-item">
            <i class="bi bi-calendar-check-fill"></i>
            <div>
              <span class="dg-label">Member Since</span>
              <span class="dg-value">{{ verifiedMember.membership_since | date:'MMMM y' }}</span>
            </div>
          </div>
        </div>

        <!-- CPD Compliance -->
        <div class="cpd-section" *ngIf="cpdInfo">
          <div class="cpd-title"><i class="bi bi-mortarboard-fill"></i> CPD Compliance (PRC 3-Year Cycle)</div>
          <div class="cpd-bar-wrap">
            <div class="cpd-bar-outer">
              <div class="cpd-bar-fill" [ngClass]="getComplianceClass(cpdInfo.compliance)"
                   [style.width.%]="cpdInfo.compliance"></div>
            </div>
            <span class="cpd-pct" [ngClass]="getComplianceClass(cpdInfo.compliance)">{{ cpdInfo.compliance }}%</span>
          </div>
          <div class="cpd-stats">
            <div class="cs-item">
              <span class="cs-val">{{ cpdInfo.earned }}</span>
              <span class="cs-lbl">Units Earned</span>
            </div>
            <div class="cs-div"></div>
            <div class="cs-item">
              <span class="cs-val">{{ cpdInfo.required }}</span>
              <span class="cs-lbl">Required</span>
            </div>
            <div class="cs-div"></div>
            <div class="cs-item" [class.cs-warn]="cpdInfo.required - cpdInfo.earned > 0">
              <span class="cs-val">{{ cpdInfo.required - cpdInfo.earned }}</span>
              <span class="cs-lbl">Remaining</span>
            </div>
          </div>
        </div>

      </div>

      <!-- Empty State -->
      <div class="result-empty" *ngIf="!verifiedMember && !verifyError && !isVerifying">
        <div class="re-illustration">
          <i class="bi bi-qr-code"></i>
        </div>
        <h3>Awaiting Scan</h3>
        <p>Start the scanner and point the camera at a member's QR code on their Membership Card page.</p>
        <div class="re-tips">
          <div class="rt-item"><i class="bi bi-check-circle-fill"></i> Works with the member's app QR</div>
          <div class="rt-item"><i class="bi bi-check-circle-fill"></i> Instantly shows CPD compliance</div>
          <div class="rt-item"><i class="bi bi-check-circle-fill"></i> Validates PRC information</div>
        </div>
      </div>
    </div>
  </div>
</div>
`, styles: ["/* src/app/pages/admin/member-verify/member-verify.component.scss */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.mv-container {\n  padding: 24px;\n  max-width: 1100px;\n  margin: 0 auto;\n}\n@media (max-width: 600px) {\n  .mv-container {\n    padding: 12px;\n  }\n}\n.mv-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: var(--r-lg);\n  padding: 20px 24px;\n  color: white;\n}\n@media (max-width: 600px) {\n  .mv-header {\n    gap: 10px;\n    margin-bottom: 16px;\n    padding: 16px;\n  }\n}\n.mvh-left {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.mvh-icon {\n  width: 52px;\n  height: 52px;\n  border-radius: var(--r);\n  flex-shrink: 0;\n  background: rgba(255, 255, 255, 0.15);\n  backdrop-filter: blur(4px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 24px;\n  color: white;\n}\n@media (max-width: 600px) {\n  .mvh-icon {\n    width: 42px;\n    height: 42px;\n    font-size: 20px;\n  }\n}\n.mvh-left h1 {\n  font-size: 22px;\n  font-weight: 800;\n  margin: 0;\n  color: white;\n  letter-spacing: -0.3px;\n}\n@media (max-width: 600px) {\n  .mvh-left h1 {\n    font-size: 17px;\n  }\n}\n.mvh-left p {\n  font-size: 13px;\n  margin: 2px 0 0;\n  opacity: 0.85;\n  font-weight: 500;\n  color: white;\n}\n@media (max-width: 600px) {\n  .mvh-left p {\n    font-size: 11.5px;\n  }\n}\n.scan-count-chip {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 16px;\n  background: rgba(255, 255, 255, 0.15);\n  backdrop-filter: blur(4px);\n  border-radius: 40px;\n  font-size: 13px;\n  font-weight: 800;\n  color: white;\n  transition: var(--t);\n}\n.scan-count-chip:hover {\n  background: rgba(255, 255, 255, 0.25);\n}\n.mv-body {\n  display: grid;\n  grid-template-columns: 380px 1fr;\n  gap: 20px;\n}\n@media (max-width: 900px) {\n  .mv-body {\n    grid-template-columns: 1fr;\n  }\n}\n@media (max-width: 600px) {\n  .mv-body {\n    gap: 14px;\n  }\n}\n.scanner-panel {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.sp-card {\n  background: var(--card);\n  border-radius: var(--r-lg);\n  border: 1px solid var(--border);\n  box-shadow: var(--shadow-sm);\n  padding: 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  transition: var(--t);\n}\n.sp-card:hover {\n  box-shadow: var(--shadow-md);\n}\n@media (max-width: 600px) {\n  .sp-card {\n    padding: 14px;\n    gap: 12px;\n  }\n}\n.sp-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.sp-title i {\n  font-size: 18px;\n  color: var(--accent);\n}\n.sp-pulse {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: #CBD5E1;\n  margin-left: auto;\n}\n.sp-pulse.active {\n  background: var(--success);\n  box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.2);\n  animation: pulse 1.5s infinite;\n}\n.verifying-bar {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 14px;\n  background: var(--accent-light);\n  border-radius: 8px;\n  color: var(--primary);\n  font-size: 13px;\n  font-weight: 700;\n}\n.scanner-viewport {\n  position: relative;\n  width: 100%;\n  height: 340px;\n  overflow: hidden;\n  border-radius: var(--r-xl);\n  background: #0A1C16;\n}\n@media (max-width: 600px) {\n  .scanner-viewport {\n    aspect-ratio: unset;\n    height: min(80vw, 340px);\n  }\n}\n.sv-corner {\n  position: absolute;\n  width: 24px;\n  height: 24px;\n  z-index: 2;\n  border-color: #4ADE80;\n  border-style: solid;\n  border-width: 0;\n}\n.sv-corner.sv-tl {\n  top: 10px;\n  left: 10px;\n  border-top-width: 3px;\n  border-left-width: 3px;\n  border-radius: 4px 0 0 0;\n}\n.sv-corner.sv-tr {\n  top: 10px;\n  right: 10px;\n  border-top-width: 3px;\n  border-right-width: 3px;\n  border-radius: 0 4px 0 0;\n}\n.sv-corner.sv-bl {\n  bottom: 10px;\n  left: 10px;\n  border-bottom-width: 3px;\n  border-left-width: 3px;\n  border-radius: 0 0 0 4px;\n}\n.sv-corner.sv-br {\n  bottom: 10px;\n  right: 10px;\n  border-bottom-width: 3px;\n  border-right-width: 3px;\n  border-radius: 0 0 4px 0;\n}\n.sv-scanline {\n  position: absolute;\n  left: 10px;\n  right: 10px;\n  height: 2px;\n  background:\n    linear-gradient(\n      90deg,\n      transparent,\n      #4ADE80,\n      transparent);\n  z-index: 2;\n  top: 50%;\n  display: none;\n}\n.sv-scanline.scanning {\n  display: block;\n  animation: scanLine 2s ease-in-out infinite;\n}\n.mv-reader-host {\n  width: 100%;\n  height: 100%;\n  position: relative;\n  overflow: hidden;\n  z-index: 1;\n}\n#mv-qr-reader {\n  border: none !important;\n}\n#mv-qr-reader video,\n#mv-qr-reader canvas {\n  width: 100% !important;\n  height: 100% !important;\n  object-fit: cover !important;\n  border-radius: 24px;\n}\n#mv-qr-reader__dashboard {\n  display: none !important;\n}\n#mv-qr-reader__scan_region {\n  border: none !important;\n}\n.scanner-status {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-muted);\n}\n.scanner-status .ss-dot {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: #CBD5E1;\n  flex-shrink: 0;\n}\n.scanner-status .ss-dot.dot-live {\n  background: var(--success);\n  box-shadow: 0 0 0 2px rgba(22, 163, 74, 0.2);\n}\n.scanner-status .ss-dot.dot-off {\n  background: #CBD5E1;\n}\n.scanner-controls {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.sc-btn {\n  flex: 1;\n  padding: 10px;\n  border-radius: 8px;\n  border: none;\n  cursor: pointer;\n  font-size: 13px;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  transition: var(--t);\n}\n.sc-btn.sc-start {\n  background: var(--primary);\n  color: white;\n  box-shadow: var(--shadow-sm);\n}\n.sc-btn.sc-start:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n}\n.sc-btn.sc-stop {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.sc-btn.sc-stop:hover {\n  background: #FECACA;\n}\n.sc-btn.sc-clear {\n  background: var(--bg);\n  color: var(--text-medium);\n  border: 1px solid var(--border);\n}\n.sc-btn.sc-clear:hover {\n  border-color: var(--accent);\n  background: var(--accent-light);\n  color: var(--primary);\n}\n@media (max-width: 600px) {\n  .sc-btn {\n    padding: 12px 10px;\n    font-size: 13px;\n  }\n}\n.sp-hint {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-muted);\n  text-align: center;\n  margin: 0;\n  line-height: 1.5;\n}\n.scan-history {\n  background: var(--card);\n  border-radius: var(--r-lg);\n  border: 1px solid var(--border);\n  box-shadow: var(--shadow-sm);\n  padding: 16px;\n  transition: var(--t);\n}\n.scan-history:hover {\n  box-shadow: var(--shadow-md);\n}\n@media (max-width: 600px) {\n  .scan-history {\n    padding: 12px;\n  }\n}\n.sh-title {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 12px;\n}\n.sh-title i {\n  margin-right: 6px;\n  color: var(--accent);\n}\n.sh-view-all {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--accent);\n  text-decoration: none;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  transition: color 0.15s;\n}\n.sh-view-all:hover {\n  color: var(--primary);\n}\n.sh-item {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 8px 0;\n  border-bottom: 1px solid var(--border);\n}\n.sh-item:last-child {\n  border-bottom: none;\n}\n.shi-dot {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  flex-shrink: 0;\n}\n.shi-dot.dot-active {\n  background: var(--success);\n}\n.shi-dot.dot-exp {\n  background: var(--warning);\n}\n.shi-info {\n  flex: 1;\n}\n.shi-info strong {\n  display: block;\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.shi-info small {\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-muted);\n}\n.shi-badge {\n  font-size: 10px;\n  font-weight: 800;\n  padding: 2px 8px;\n  border-radius: 20px;\n  background: #F1F5F9;\n  color: var(--text-medium);\n  text-transform: uppercase;\n}\n.shi-badge.badge-active {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.result-panel {\n  background: var(--card);\n  border-radius: var(--r-lg);\n  border: 1px solid var(--border);\n  box-shadow: var(--shadow-sm);\n  overflow: hidden;\n  min-height: 400px;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  transition: var(--t);\n}\n.result-panel:hover {\n  box-shadow: var(--shadow-md);\n}\n.result-error {\n  text-align: center;\n  padding: 60px 40px;\n}\n.result-error .re-icon {\n  font-size: 64px;\n  color: var(--danger);\n  margin-bottom: 16px;\n}\n.result-error h3 {\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 8px;\n}\n.result-error p {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0 0 24px;\n}\n@media (max-width: 600px) {\n  .result-error {\n    padding: 40px 20px;\n  }\n}\n.btn-retry {\n  padding: 10px 22px;\n  border-radius: 8px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  cursor: pointer;\n  font-size: 14px;\n  font-weight: 800;\n  display: inline-flex;\n  gap: 6px;\n  align-items: center;\n  transition: var(--t);\n}\n.btn-retry:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n}\n.result-card {\n  padding: 24px;\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n@media (max-width: 600px) {\n  .result-card {\n    padding: 14px;\n    gap: 14px;\n  }\n}\n.verified-badge {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 16px;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 800;\n}\n.verified-badge.signed {\n  background: #DCFCE7;\n  color: #065F46;\n  border: 1px solid #BBF7D0;\n}\n.verified-badge.legacy {\n  background: #FEF3C7;\n  color: #92400E;\n  border: 1px solid #FDE68A;\n}\n.verified-badge i {\n  font-size: 18px;\n}\n.member-card {\n  display: flex;\n  align-items: center;\n  gap: 18px;\n  padding: 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: var(--r-lg);\n  color: white;\n  flex-wrap: wrap;\n  box-shadow: var(--shadow-sm);\n}\n@media (max-width: 600px) {\n  .member-card {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 12px;\n    padding: 16px;\n  }\n}\n.mc-photo {\n  position: relative;\n  width: 72px;\n  height: 72px;\n  border-radius: 50%;\n  border: 3px solid rgba(255, 255, 255, 0.4);\n  flex-shrink: 0;\n  overflow: hidden;\n}\n.mc-photo img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.mc-photo-placeholder {\n  width: 100%;\n  height: 100%;\n  background: rgba(255, 255, 255, 0.15);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 32px;\n}\n.mc-active-dot {\n  position: absolute;\n  bottom: 2px;\n  right: 2px;\n  width: 14px;\n  height: 14px;\n  border-radius: 50%;\n  background: #CBD5E1;\n  border: 2px solid var(--primary);\n}\n.mc-active-dot.dot-active {\n  background: #4ADE80;\n}\n.mc-info {\n  flex: 1;\n}\n.mc-info h2 {\n  font-size: 20px;\n  font-weight: 800;\n  margin: 0 0 4px;\n}\n@media (max-width: 600px) {\n  .mc-info h2 {\n    font-size: 17px;\n  }\n}\n.mc-info .mc-specialty {\n  font-size: 13px;\n  opacity: 0.85;\n  margin: 0 0 8px;\n}\n.mc-info .mc-type {\n  font-size: 11px;\n  background: rgba(255, 255, 255, 0.2);\n  padding: 3px 10px;\n  border-radius: 20px;\n  font-weight: 700;\n  display: inline-block;\n}\n.status-pill {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  padding: 6px 14px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 800;\n  white-space: nowrap;\n}\n.status-pill i {\n  font-size: 8px;\n}\n.status-pill.status-active {\n  background: rgba(74, 222, 128, 0.2);\n  color: #4ADE80;\n}\n.status-pill.status-expired {\n  background: rgba(252, 165, 165, 0.2);\n  color: #FCA5A5;\n}\n.status-pill.status-pending {\n  background: rgba(253, 211, 77, 0.2);\n  color: #FDE047;\n}\n@media (max-width: 600px) {\n  .status-pill {\n    align-self: flex-start;\n  }\n}\n.detail-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n}\n@media (max-width: 600px) {\n  .detail-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.dg-item {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 12px 14px;\n  background: var(--bg);\n  border-radius: var(--r);\n  border: 1px solid var(--border);\n  transition: var(--t);\n}\n.dg-item:hover {\n  border-color: var(--accent);\n  background: var(--card);\n}\n.dg-item i {\n  font-size: 16px;\n  color: var(--accent);\n  margin-top: 2px;\n  flex-shrink: 0;\n}\n.dg-item div {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.dg-item .dg-label {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--text-medium);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.dg-item .dg-value {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-dark);\n}\n.dg-item .dg-value.prc {\n  font-family: monospace;\n  font-size: 14px;\n}\n@media (max-width: 600px) {\n  .dg-item {\n    padding: 10px 12px;\n  }\n}\n.cpd-section {\n  background: var(--bg);\n  border-radius: var(--r-lg);\n  border: 1px solid var(--border);\n  padding: 18px;\n  transition: var(--t);\n}\n.cpd-section:hover {\n  border-color: var(--accent);\n}\n.cpd-title {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 12px;\n}\n.cpd-title i {\n  margin-right: 6px;\n  color: var(--accent);\n}\n.cpd-bar-wrap {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 16px;\n}\n.cpd-bar-outer {\n  flex: 1;\n  height: 12px;\n  background: #E2E8E0;\n  border-radius: 6px;\n  overflow: hidden;\n}\n.cpd-bar-fill {\n  height: 100%;\n  border-radius: 6px;\n  transition: width 0.8s ease;\n}\n.cpd-bar-fill.cpd-good {\n  background:\n    linear-gradient(\n      90deg,\n      var(--accent),\n      var(--success));\n}\n.cpd-bar-fill.cpd-warn {\n  background:\n    linear-gradient(\n      90deg,\n      #FB923C,\n      var(--warning));\n}\n.cpd-bar-fill.cpd-low {\n  background:\n    linear-gradient(\n      90deg,\n      #F87171,\n      var(--danger));\n}\n.cpd-pct {\n  font-size: 16px;\n  font-weight: 800;\n  width: 48px;\n  text-align: right;\n  flex-shrink: 0;\n}\n.cpd-pct.cpd-good {\n  color: #065F46;\n}\n.cpd-pct.cpd-warn {\n  color: #92400E;\n}\n.cpd-pct.cpd-low {\n  color: #991B1B;\n}\n.cpd-stats {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n}\n@media (max-width: 600px) {\n  .cpd-stats {\n    gap: 12px;\n  }\n}\n.cs-item {\n  text-align: center;\n}\n.cs-item .cs-val {\n  display: block;\n  font-size: 24px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n@media (max-width: 600px) {\n  .cs-item .cs-val {\n    font-size: 20px;\n  }\n}\n.cs-item .cs-lbl {\n  display: block;\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--text-muted);\n  text-transform: uppercase;\n}\n.cs-item.cs-warn .cs-val {\n  color: var(--danger);\n}\n.cs-div {\n  width: 1px;\n  height: 36px;\n  background: var(--border);\n}\n.result-empty {\n  text-align: center;\n  padding: 60px 40px;\n  flex: 1;\n}\n.result-empty .re-illustration {\n  font-size: 72px;\n  color: #CBD5E1;\n  margin-bottom: 20px;\n}\n.result-empty h3 {\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 8px;\n}\n.result-empty p {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-medium);\n  max-width: 340px;\n  margin: 0 auto 28px;\n  line-height: 1.6;\n}\n@media (max-width: 600px) {\n  .result-empty {\n    padding: 40px 20px;\n  }\n}\n.re-tips {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  text-align: left;\n  display: inline-flex;\n}\n.re-tips .rt-item {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n}\n.re-tips .rt-item i {\n  color: var(--success);\n}\n.spin {\n  animation: spin 0.8s linear infinite;\n  display: inline-block;\n}\n@keyframes spin {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n@keyframes pulse {\n  0%, 100% {\n    box-shadow: 0 0 0 0 rgba(22, 163, 74, 0.4);\n  }\n  50% {\n    box-shadow: 0 0 0 6px rgba(22, 163, 74, 0);\n  }\n}\n@keyframes scanLine {\n  0%, 100% {\n    top: 15%;\n  }\n  50% {\n    top: 85%;\n  }\n}\n/*# sourceMappingURL=member-verify.component.css.map */\n"] }]
  }], () => [{ type: ApiService }, { type: NgZone }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MemberVerifyComponent, { className: "MemberVerifyComponent", filePath: "app/pages/admin/member-verify/member-verify.component.ts", lineNumber: 30 });
})();
export {
  MemberVerifyComponent
};
//# sourceMappingURL=chunk-HKFR5SL6.js.map
