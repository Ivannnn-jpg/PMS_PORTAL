import {
  ApiService
} from "./chunk-OZO52FZW.js";
import {
  CertificateService,
  TYPE_COLOR,
  TYPE_LABEL,
  verificationUrl
} from "./chunk-TDWUS6AA.js";
import {
  require_browser
} from "./chunk-NIOCZ3PW.js";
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
  NgForOf,
  NgIf,
  UpperCasePipe,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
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
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-NHDL425O.js";
import {
  __async,
  __spreadProps,
  __spreadValues,
  __toESM
} from "./chunk-YP43Q66R.js";

// src/app/pages/event-certificates/event-certificates.component.ts
var QRCode = __toESM(require_browser());
function EventCertificatesComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275element(1, "div", 4);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Loading your certificates\u2026");
    \u0275\u0275elementEnd()();
  }
}
function EventCertificatesComponent_ng_container_2_button_49_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const filter_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.getFilterCount(filter_r2.value));
  }
}
function EventCertificatesComponent_ng_container_2_button_49_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 21);
    \u0275\u0275listener("click", function EventCertificatesComponent_ng_container_2_button_49_Template_button_click_0_listener() {
      const filter_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setFilter(filter_r2.value));
    });
    \u0275\u0275text(1);
    \u0275\u0275template(2, EventCertificatesComponent_ng_container_2_button_49_span_2_Template, 2, 1, "span", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const filter_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", ctx_r2.activeFilter === filter_r2.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", filter_r2.label, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.getFilterCount(filter_r2.value) > 0);
  }
}
function EventCertificatesComponent_ng_container_2_div_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275element(1, "i", 25);
    \u0275\u0275elementStart(2, "h3");
    \u0275\u0275text(3, "Event Attendance Certificates");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 26);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.eventCerts.length);
  }
}
function EventCertificatesComponent_ng_container_2_div_52_span_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 45);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cert_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\xB7 ", cert_r5.specialty, "");
  }
}
function EventCertificatesComponent_ng_container_2_div_52_ng_container_34_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38)(1, "span", 39);
    \u0275\u0275text(2, "Venue");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 40);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const cert_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("\u{1F4CD} ", cert_r5.venue, "");
  }
}
function EventCertificatesComponent_ng_container_2_div_52_ng_container_34_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38)(1, "span", 39);
    \u0275\u0275text(2, "Check-in");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 40);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const cert_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("\u2705 ", \u0275\u0275pipeBind2(5, 1, cert_r5.checkInTime, "h:mm a"), "");
  }
}
function EventCertificatesComponent_ng_container_2_div_52_ng_container_34_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38)(1, "span", 39);
    \u0275\u0275text(2, "Check-out");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 40);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const cert_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("\u{1F6AA} ", \u0275\u0275pipeBind2(5, 1, cert_r5.checkOutTime, "h:mm a"), "");
  }
}
function EventCertificatesComponent_ng_container_2_div_52_ng_container_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, EventCertificatesComponent_ng_container_2_div_52_ng_container_34_div_1_Template, 5, 1, "div", 46)(2, EventCertificatesComponent_ng_container_2_div_52_ng_container_34_div_2_Template, 6, 4, "div", 46)(3, EventCertificatesComponent_ng_container_2_div_52_ng_container_34_div_3_Template, 6, 4, "div", 46);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const cert_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", cert_r5.venue);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", cert_r5.checkInTime);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", cert_r5.checkOutTime);
  }
}
function EventCertificatesComponent_ng_container_2_div_52_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275listener("click", function EventCertificatesComponent_ng_container_2_div_52_Template_div_click_0_listener() {
      const cert_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openPreview(cert_r5));
    });
    \u0275\u0275elementStart(1, "div", 28)(2, "div", 29);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 30);
    \u0275\u0275listener("click", function EventCertificatesComponent_ng_container_2_div_52_Template_button_click_4_listener($event) {
      const cert_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      $event.stopPropagation();
      return \u0275\u0275resetView(ctx_r2.showQR(cert_r5));
    });
    \u0275\u0275element(5, "i", 31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 32)(7, "h3", 33);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 34)(10, "span", 35);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, EventCertificatesComponent_ng_container_2_div_52_span_12_Template, 2, 1, "span", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 37)(14, "div", 38)(15, "span", 39);
    \u0275\u0275text(16, "Issued by");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span", 40);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 38)(20, "span", 39);
    \u0275\u0275text(21, "Issued date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span", 40);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 38)(25, "span", 39);
    \u0275\u0275text(26, "Certificate #");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "span", 40);
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div", 38)(30, "span", 39);
    \u0275\u0275text(31, "Valid until");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "span", 40);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(34, EventCertificatesComponent_ng_container_2_div_52_ng_container_34_Template, 4, 3, "ng-container", 2);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "div", 41)(36, "button", 42);
    \u0275\u0275listener("click", function EventCertificatesComponent_ng_container_2_div_52_Template_button_click_36_listener($event) {
      const cert_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      $event.stopPropagation();
      return \u0275\u0275resetView(ctx_r2.previewCertificate(cert_r5));
    });
    \u0275\u0275text(37, " \u{1F441} Preview ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "button", 43);
    \u0275\u0275listener("click", function EventCertificatesComponent_ng_container_2_div_52_Template_button_click_38_listener($event) {
      const cert_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      $event.stopPropagation();
      return \u0275\u0275resetView(ctx_r2.downloadCertificate(cert_r5));
    });
    \u0275\u0275text(39);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "button", 44);
    \u0275\u0275listener("click", function EventCertificatesComponent_ng_container_2_div_52_Template_button_click_40_listener($event) {
      const cert_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      $event.stopPropagation();
      return \u0275\u0275resetView(ctx_r2.showQR(cert_r5));
    });
    \u0275\u0275element(41, "i", 31);
    \u0275\u0275text(42, " QR ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const cert_r5 = ctx.$implicit;
    \u0275\u0275classMap("cert-card " + cert_r5.colorClass);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(cert_r5.typeLabel);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(cert_r5.title);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(cert_r5.holder);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", cert_r5.specialty);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("\u{1F3DB} ", cert_r5.issuedBy, "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("\u{1F4C5} ", cert_r5.issuedDate, "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("\u229B ", cert_r5.certNo, "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("\u23F0 ", cert_r5.validUntil, "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", cert_r5.isEventCert);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" \u2B07 ", cert_r5.isEventCert ? "Receipt" : "Download", " ");
  }
}
function EventCertificatesComponent_ng_container_2_div_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 47)(1, "div", 48);
    \u0275\u0275text(2, "\u{1F4ED}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "No certificates found");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Try adjusting your filter or attend events to earn credentials.");
    \u0275\u0275elementEnd()();
  }
}
function EventCertificatesComponent_ng_container_2_div_54_p_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 69);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.previewCert.specialty);
  }
}
function EventCertificatesComponent_ng_container_2_div_54_img_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 70);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("src", ctx_r2.certQrMap.get(ctx_r2.previewCert.id), \u0275\u0275sanitizeUrl);
  }
}
function EventCertificatesComponent_ng_container_2_div_54_div_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 71);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("[ QR Code: ", ctx_r2.previewCert.certNo, " ]");
  }
}
function EventCertificatesComponent_ng_container_2_div_54_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 49);
    \u0275\u0275listener("click", function EventCertificatesComponent_ng_container_2_div_54_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.closeModal());
    });
    \u0275\u0275elementStart(1, "div", 50);
    \u0275\u0275listener("click", function EventCertificatesComponent_ng_container_2_div_54_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r6);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 51)(3, "div", 52)(4, "span", 53);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "h2");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 54);
    \u0275\u0275listener("click", function EventCertificatesComponent_ng_container_2_div_54_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.closeModal());
    });
    \u0275\u0275text(9, "\u2715");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 55)(11, "div", 56)(12, "div", 57)(13, "div", 58);
    \u0275\u0275text(14, "\u{1F3E5} PMS");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 59);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "uppercase");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 60)(19, "p");
    \u0275\u0275text(20, "This certifies that");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "h3");
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275template(23, EventCertificatesComponent_ng_container_2_div_54_p_23_Template, 2, 1, "p", 61);
    \u0275\u0275elementStart(24, "p");
    \u0275\u0275text(25, "has successfully completed");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "h4");
    \u0275\u0275text(27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "p");
    \u0275\u0275text(29, "Issued by ");
    \u0275\u0275elementStart(30, "strong");
    \u0275\u0275text(31);
    \u0275\u0275elementEnd();
    \u0275\u0275text(32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "div", 62);
    \u0275\u0275template(34, EventCertificatesComponent_ng_container_2_div_54_img_34_Template, 1, 1, "img", 63)(35, EventCertificatesComponent_ng_container_2_div_54_div_35_Template, 2, 1, "div", 64);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "div", 65)(37, "span");
    \u0275\u0275text(38, "Dr. Manuel L. Reyes, MD");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "span");
    \u0275\u0275text(40, "PMS President 2025");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(41, "div", 66)(42, "button", 67);
    \u0275\u0275listener("click", function EventCertificatesComponent_ng_container_2_div_54_Template_button_click_42_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.closeModal());
    });
    \u0275\u0275text(43, "Close");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "button", 68);
    \u0275\u0275listener("click", function EventCertificatesComponent_ng_container_2_div_54_Template_button_click_44_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.downloadCertificate(ctx_r2.previewCert));
    });
    \u0275\u0275text(45, "Download PDF");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "button", 42);
    \u0275\u0275listener("click", function EventCertificatesComponent_ng_container_2_div_54_Template_button_click_46_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.shareCertificate(ctx_r2.previewCert));
    });
    \u0275\u0275text(47, "Share");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.previewCert.typeLabel);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.previewCert.title);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1("CERTIFICATE OF ", \u0275\u0275pipeBind1(17, 10, ctx_r2.previewCert.typeLabel), "");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r2.previewCert.holder);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.previewCert.specialty);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.previewCert.title);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.previewCert.issuedBy);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" on ", ctx_r2.previewCert.issuedDate, "");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.certQrMap.get(ctx_r2.previewCert.id));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.certQrMap.get(ctx_r2.previewCert.id));
  }
}
function EventCertificatesComponent_ng_container_2_div_55_img_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 88);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("src", ctx_r2.certQrMap.get(ctx_r2.qrCert.id), \u0275\u0275sanitizeUrl);
  }
}
function EventCertificatesComponent_ng_container_2_div_55_div_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 89);
    \u0275\u0275text(1, "Generating QR...");
    \u0275\u0275elementEnd();
  }
}
function EventCertificatesComponent_ng_container_2_div_55_button_44_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 68);
    \u0275\u0275listener("click", function EventCertificatesComponent_ng_container_2_div_55_button_44_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.downloadQrCode());
    });
    \u0275\u0275element(1, "i", 90);
    \u0275\u0275text(2, " Save QR ");
    \u0275\u0275elementEnd();
  }
}
function EventCertificatesComponent_ng_container_2_div_55_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 49);
    \u0275\u0275listener("click", function EventCertificatesComponent_ng_container_2_div_55_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.closeQRModal());
    });
    \u0275\u0275elementStart(1, "div", 72);
    \u0275\u0275listener("click", function EventCertificatesComponent_ng_container_2_div_55_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r7);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 51)(3, "h3");
    \u0275\u0275element(4, "i", 31);
    \u0275\u0275text(5, " Verify Certificate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 54);
    \u0275\u0275listener("click", function EventCertificatesComponent_ng_container_2_div_55_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.closeQRModal());
    });
    \u0275\u0275text(7, "\u2715");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 73)(9, "div", 74)(10, "strong");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "br");
    \u0275\u0275elementStart(13, "span");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 75);
    \u0275\u0275template(16, EventCertificatesComponent_ng_container_2_div_55_img_16_Template, 1, 1, "img", 76)(17, EventCertificatesComponent_ng_container_2_div_55_div_17_Template, 2, 0, "div", 77);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 78)(19, "div", 79)(20, "span", 80);
    \u0275\u0275text(21, "Certificate No.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span", 81);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 79)(25, "span", 80);
    \u0275\u0275text(26, "Issued to");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "span", 81);
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div", 79)(30, "span", 80);
    \u0275\u0275text(31, "Issue Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "span", 81);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(34, "div", 82);
    \u0275\u0275element(35, "i", 83);
    \u0275\u0275elementStart(36, "a", 84);
    \u0275\u0275text(37);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "p", 85);
    \u0275\u0275element(39, "i", 86);
    \u0275\u0275text(40, " Scan to open the verification page \u2014 a PIN is required to view full details. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "div", 66)(42, "button", 67);
    \u0275\u0275listener("click", function EventCertificatesComponent_ng_container_2_div_55_Template_button_click_42_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.closeQRModal());
    });
    \u0275\u0275text(43, "Close");
    \u0275\u0275elementEnd();
    \u0275\u0275template(44, EventCertificatesComponent_ng_container_2_div_55_button_44_Template, 3, 0, "button", 87);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate(ctx_r2.qrCert.title);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.qrCert.holder);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.certQrMap.get(ctx_r2.qrCert.id));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.certQrMap.get(ctx_r2.qrCert.id));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r2.qrCert.certNo);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.qrCert.holder);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.qrCert.issuedDate);
    \u0275\u0275advance(3);
    \u0275\u0275property("href", ctx_r2.qrCert.verification_url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.qrCert.verification_url);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngIf", ctx_r2.certQrMap.get(ctx_r2.qrCert.id));
  }
}
function EventCertificatesComponent_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 5)(2, "div", 6)(3, "div", 7)(4, "span", 8);
    \u0275\u0275text(5, "\u{1F3C5}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 9);
    \u0275\u0275text(7, "+2 this year");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 10);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 11);
    \u0275\u0275text(11, "Total Certificates");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 12);
    \u0275\u0275text(13, "All credentials earned");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 6)(15, "div", 7)(16, "span", 8);
    \u0275\u0275text(17, "\u2705");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 9);
    \u0275\u0275text(19, "All current");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 10);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 11);
    \u0275\u0275text(23, "Valid Certificates");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 12);
    \u0275\u0275text(25, "within validity period");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 6)(27, "div", 7)(28, "span", 8);
    \u0275\u0275text(29, "\u{1F4D6}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "span", 13);
    \u0275\u0275text(31, "CPD units");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 10);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "div", 11);
    \u0275\u0275text(35, "CPD Certificates");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "div", 12);
    \u0275\u0275text(37, "PRC accredited");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "div", 6)(39, "div", 7)(40, "span", 8);
    \u0275\u0275text(41, "\u{1F465}");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "div", 10);
    \u0275\u0275text(43);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "div", 11);
    \u0275\u0275text(45, "Membership Credentials");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "div", 12);
    \u0275\u0275text(47, "Society & specialty orgs");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(48, "div", 14);
    \u0275\u0275template(49, EventCertificatesComponent_ng_container_2_button_49_Template, 3, 4, "button", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275template(50, EventCertificatesComponent_ng_container_2_div_50_Template, 6, 1, "div", 16);
    \u0275\u0275elementStart(51, "div", 17);
    \u0275\u0275template(52, EventCertificatesComponent_ng_container_2_div_52_Template, 43, 12, "div", 18)(53, EventCertificatesComponent_ng_container_2_div_53_Template, 7, 0, "div", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275template(54, EventCertificatesComponent_ng_container_2_div_54_Template, 48, 12, "div", 20)(55, EventCertificatesComponent_ng_container_2_div_55_Template, 45, 10, "div", 20);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r2.stats.total);
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate(ctx_r2.stats.valid);
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate(ctx_r2.stats.cpdCerts);
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(ctx_r2.stats.membershipCerts);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngForOf", ctx_r2.filters);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.eventCerts.length > 0 && (ctx_r2.activeFilter === "all" || ctx_r2.activeFilter === "Attendance"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.filteredCerts);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.filteredCerts.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.previewCert);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.qrCert);
  }
}
var EventCertificatesComponent = class _EventCertificatesComponent {
  certService;
  api;
  http;
  activeFilter = "all";
  previewCert = null;
  qrCert = null;
  loading = true;
  certQrMap = /* @__PURE__ */ new Map();
  filterDefs = [
    { value: "all", label: "All Certificates" },
    { value: "Membership", label: "Membership" },
    { value: "CPD Certificate", label: "CPD" },
    { value: "Attendance", label: "Attendance" },
    { value: "Service", label: "Service" },
    { value: "Specialty", label: "Specialty" }
  ];
  get filters() {
    return this.filterDefs;
  }
  certificates = [];
  eventCerts = [];
  get allCerts() {
    return [...this.eventCerts, ...this.certificates];
  }
  constructor(certService, api, http) {
    this.certService = certService;
    this.api = api;
    this.http = http;
  }
  ngOnInit() {
    return __async(this, null, function* () {
      yield Promise.all([this.loadStaticCerts(), this.loadEventCerts()]);
      this.loading = false;
    });
  }
  // ── Static society certificates (membership, specialty, etc.) ───────
  loadStaticCerts() {
    return new Promise((resolve) => {
      this.certService.getMy().subscribe({
        next: (certs) => __async(this, null, function* () {
          this.certificates = certs.filter((c) => c.status === "active").map((c) => this.toView(c));
          yield this.generateQRsFor(this.certificates);
          resolve();
        }),
        error: () => resolve()
      });
    });
  }
  // ── Event attendance certificates (from completed registrations) ─────
  loadEventCerts() {
    return new Promise((resolve) => {
      this.api.get("events/user/registrations").subscribe({
        next: (res) => __async(this, null, function* () {
          const regs = res.data ?? [];
          const completed = regs.filter((r) => r.check_out_time);
          this.eventCerts = completed.map((r) => this.regToMemberCert(r));
          yield this.generateQRsFor(this.eventCerts);
          resolve();
        }),
        error: () => resolve()
      });
    });
  }
  // Convert a registration row → MemberCert shape
  regToMemberCert(r) {
    const eventDate = r.event_date ? new Date(r.event_date) : null;
    const year = eventDate ? eventDate.getFullYear() : (/* @__PURE__ */ new Date()).getFullYear();
    const regId = r.registration_id ?? r.id;
    const receiptNo = `PMS-${year}-${String(regId).padStart(6, "0")}`;
    const issuedDate = eventDate ? eventDate.toLocaleDateString("en-PH", {
      year: "numeric",
      month: "long",
      day: "numeric"
    }) : "\u2014";
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    return {
      // Certificate base fields (use synthetic id to avoid collision with real certs)
      id: `event-${regId}`,
      certificate_no: receiptNo,
      type: "attendance",
      title: r.title ?? "Event Attendance",
      status: "active",
      issue_date: r.event_date ?? "",
      expiry_date: null,
      member_name: r.member_name ?? "",
      // View-model extras
      certNo: receiptNo,
      issuedBy: "Pampanga Medical Society",
      issuedDate,
      validUntil: "No expiry",
      holder: r.member_name ?? "",
      typeLabel: "Attendance",
      colorClass: "cert-green",
      // Public verify URL using certificate_no so QR code is a clickable link
      verification_url: `${origin}/cert/verify/${receiptNo}`,
      // Event-specific
      isEventCert: true,
      eventId: r.id,
      checkInTime: r.check_in_time ?? null,
      checkOutTime: r.check_out_time ?? null,
      eventDate: r.event_date,
      venue: r.location ?? "\u2014",
      eventTime: r.event_time ?? "",
      receiptNumber: receiptNo,
      // CPD info via description field (optional)
      specialty: r.cpd_units ? `${r.cpd_units} CPD Units` : void 0
    };
  }
  toView(c) {
    return __spreadProps(__spreadValues({}, c), {
      certNo: c.certificate_no,
      issuedBy: this.resolveIssuer(c),
      issuedDate: c.issue_date,
      validUntil: c.expiry_date ?? "No expiry",
      holder: c.member_name ?? "",
      typeLabel: TYPE_LABEL[c.type] ?? c.type,
      colorClass: TYPE_COLOR[c.type] ?? "cert-blue",
      verification_url: verificationUrl(c)
    });
  }
  resolveIssuer(c) {
    const map = {
      membership: "Pampanga Medical Society",
      cpd: "Pampanga Medical Society",
      attendance: "Pampanga Medical Society",
      service: "PMS Medical Mission Committee",
      specialty: "Philippine Medical Specialty Board",
      goodstanding: "Pampanga Medical Society"
    };
    return map[c.type] ?? "Pampanga Medical Society";
  }
  // ── QR generation ────────────────────────────────────────────────────
  generateQRsFor(certs) {
    return __async(this, null, function* () {
      for (const cert of certs) {
        if (!this.certQrMap.has(cert.id))
          yield this.buildQR(cert);
      }
    });
  }
  buildQR(cert) {
    return __async(this, null, function* () {
      const url = yield QRCode.toDataURL(cert.verification_url, {
        width: 300,
        margin: 2,
        color: { dark: "#14362D", light: "#FFFFFF" }
      });
      this.certQrMap.set(cert.id, url);
    });
  }
  // ── Stats ─────────────────────────────────────────────────────────────
  get stats() {
    const all = this.allCerts;
    return {
      total: all.length,
      valid: all.filter((c) => !c.expiry_date || new Date(c.expiry_date) > /* @__PURE__ */ new Date()).length,
      cpdCerts: all.filter((c) => c.typeLabel === "CPD Certificate").length,
      membershipCerts: all.filter((c) => c.typeLabel === "Membership").length,
      attendanceCerts: all.filter((c) => c.typeLabel === "Attendance").length
    };
  }
  get filteredCerts() {
    const src = this.allCerts;
    if (this.activeFilter === "all")
      return src;
    return src.filter((c) => c.typeLabel === this.activeFilter);
  }
  getFilterCount(value) {
    if (value === "all")
      return this.allCerts.length;
    return this.allCerts.filter((c) => c.typeLabel === value).length;
  }
  setFilter(value) {
    this.activeFilter = value;
  }
  // ── Modal controls ────────────────────────────────────────────────────
  openPreview(cert) {
    this.previewCert = cert;
  }
  previewCertificate(cert) {
    this.previewCert = cert;
  }
  closeModal() {
    this.previewCert = null;
  }
  closeQRModal() {
    this.qrCert = null;
  }
  showQR(cert) {
    this.qrCert = cert;
    if (!this.certQrMap.has(cert.id))
      this.buildQR(cert);
  }
  // ── Download / share ──────────────────────────────────────────────────
  downloadQrCode() {
    if (!this.qrCert)
      return;
    const url = this.certQrMap.get(this.qrCert.id);
    if (url) {
      const a = document.createElement("a");
      a.download = `QR_${this.qrCert.certNo}.png`;
      a.href = url;
      a.click();
    }
  }
  downloadCertificate(cert) {
    if (cert.isEventCert) {
      this.http.get(`${environment.apiUrl}/events/${this.extractEventId(cert)}/my-receipt`).subscribe({
        next: (res) => this.openReceiptWindow(res.data),
        error: () => alert("Receipt not available yet.")
      });
      return;
    }
    const content = `${cert.title}
Holder: ${cert.holder}
Certificate No: ${cert.certNo}
Issued by: ${cert.issuedBy}
Issued: ${cert.issuedDate}
Valid until: ${cert.validUntil}`;
    const blob = new Blob([content], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${cert.certNo}.txt`;
    a.click();
    URL.revokeObjectURL(a.href);
  }
  shareCertificate(cert) {
    if (navigator.share) {
      navigator.share({ title: cert.title, url: cert.verification_url }).catch(() => {
      });
    } else {
      navigator.clipboard?.writeText(cert.verification_url);
      alert(`Verification link copied!
${cert.verification_url}`);
    }
  }
  // ── Receipt print window (reused from events component) ──────────────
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
      <style>
        body{font-family:'Segoe UI',sans-serif;max-width:640px;margin:40px auto;color:#222;}
        .header{text-align:center;border-bottom:2px solid #14362D;padding-bottom:16px;margin-bottom:24px;}
        .header h1{color:#14362D;font-size:1.4rem;margin:0;}
        .badge{display:inline-block;background:#14362D;color:#fff;padding:4px 12px;border-radius:20px;font-size:.8rem;margin-top:8px;}
        table{width:100%;border-collapse:collapse;margin:20px 0;}
        td{padding:10px 12px;border-bottom:1px solid #eee;}
        td:first-child{color:#666;width:45%;}td:last-child{font-weight:600;}
        .cpd-box{background:#f0faf5;border:2px solid #14362D;border-radius:8px;text-align:center;padding:16px;margin:20px 0;}
        .cpd-box .units{font-size:2.5rem;font-weight:800;color:#14362D;}
        .footer{text-align:center;font-size:.8rem;color:#999;margin-top:32px;border-top:1px solid #eee;padding-top:16px;}
        .print-btn{display:block;margin:24px auto;padding:10px 28px;background:#14362D;color:#fff;border:none;border-radius:6px;cursor:pointer;}
        @media print{.print-btn{display:none;}}
      </style></head><body>
      <div class="header"><h1>Pampanga Medical Society</h1><p>CPD Attendance Receipt</p><span class="badge">${r.receiptNumber}</span></div>
      <table>
        <tr><td>Member Name</td><td>${r.memberName}</td></tr>
        <tr><td>Email</td><td>${r.email}</td></tr>
        <tr><td>Event</td><td>${r.eventTitle}</td></tr>
        <tr><td>Date</td><td>${evDate}</td></tr>
        <tr><td>Venue</td><td>${r.venue || "\u2014"}</td></tr>
        <tr><td>Check-In</td><td>${checkIn}</td></tr>
        <tr><td>Check-Out</td><td>${checkOut}</td></tr>
      </table>
      <div class="cpd-box"><div class="units">${r.cpdUnits}</div><small>CPD Units Earned</small></div>
      <div class="footer"><p>Official receipt issued by Pampanga Medical Society.</p><p>Receipt No: ${r.receiptNumber} | Generated: ${(/* @__PURE__ */ new Date()).toLocaleString()}</p></div>
      <button class="print-btn" onclick="window.print()">Print / Save as PDF</button>
    </body></html>`);
    win.document.close();
  }
  // Extract real event id from synthetic cert id ("event-42" → 42)
  extractEventId(cert) {
    return cert.eventId ?? Number(String(cert.id).replace("event-", ""));
  }
  static \u0275fac = function EventCertificatesComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EventCertificatesComponent)(\u0275\u0275directiveInject(CertificateService), \u0275\u0275directiveInject(ApiService), \u0275\u0275directiveInject(HttpClient));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EventCertificatesComponent, selectors: [["app-event-certificates"]], decls: 3, vars: 2, consts: [[1, "certs-container"], ["class", "loading-state", 4, "ngIf"], [4, "ngIf"], [1, "loading-state"], [1, "loading-spinner"], [1, "stats-grid"], [1, "stat-card"], [1, "stat-header"], [1, "stat-icon"], [1, "stat-trend", "positive"], [1, "stat-value"], [1, "stat-label"], [1, "stat-sub"], [1, "stat-trend", "upcoming"], [1, "filter-tabs"], ["class", "tab-btn", 3, "active", "click", 4, "ngFor", "ngForOf"], ["class", "section-heading", 4, "ngIf"], [1, "certs-grid"], ["class", "cert-card", 3, "class", "click", 4, "ngFor", "ngForOf"], ["class", "empty-state", 4, "ngIf"], ["class", "modal-overlay", 3, "click", 4, "ngIf"], [1, "tab-btn", 3, "click"], ["class", "tab-badge", 4, "ngIf"], [1, "tab-badge"], [1, "section-heading"], [1, "bi", "bi-patch-check-fill"], [1, "section-count"], [1, "cert-card", 3, "click"], [1, "cert-card-header"], [1, "cert-type-badge"], ["title", "Verify with QR", 1, "qr-icon-btn", 3, "click"], [1, "bi", "bi-qr-code"], [1, "cert-body"], [1, "cert-title"], [1, "cert-holder"], [1, "holder-name"], ["class", "holder-specialty", 4, "ngIf"], [1, "cert-details"], [1, "detail-row"], [1, "detail-label"], [1, "detail-value"], [1, "cert-card-footer"], [1, "btn-outline", 3, "click"], [1, "btn-primary-small", 3, "click"], [1, "btn-qr", 3, "click"], [1, "holder-specialty"], ["class", "detail-row", 4, "ngIf"], [1, "empty-state"], [1, "empty-icon"], [1, "modal-overlay", 3, "click"], [1, "modal-card", "certificate-modal", 3, "click"], [1, "modal-header"], [1, "cert-preview-title"], [1, "cert-type-badge", "large"], [1, "modal-close", 3, "click"], [1, "modal-body", "preview-body"], [1, "certificate-preview"], [1, "preview-header"], [1, "society-logo"], [1, "preview-title"], [1, "preview-content"], ["class", "specialty-line", 4, "ngIf"], [1, "qr-placeholder"], ["width", "100", "height", "100", "alt", "QR Code", 3, "src", 4, "ngIf"], ["class", "qr-code-sim", 4, "ngIf"], [1, "cert-footer"], [1, "modal-footer"], [1, "btn-secondary", 3, "click"], [1, "btn-primary", 3, "click"], [1, "specialty-line"], ["width", "100", "height", "100", "alt", "QR Code", 3, "src"], [1, "qr-code-sim"], [1, "modal-card", "qr-modal", 3, "click"], [1, "qr-body"], [1, "certificate-info"], [1, "qr-frame"], ["alt", "QR Code", "width", "200", "height", "200", 3, "src", 4, "ngIf"], ["class", "qr-loading", 4, "ngIf"], [1, "qr-details"], [1, "qr-row"], [1, "qr-label"], [1, "qr-value"], [1, "qr-verify-link"], [1, "bi", "bi-link-45deg"], ["target", "_blank", 3, "href"], [1, "qr-hint"], [1, "bi", "bi-info-circle"], ["class", "btn-primary", 3, "click", 4, "ngIf"], ["alt", "QR Code", "width", "200", "height", "200", 3, "src"], [1, "qr-loading"], [1, "bi", "bi-download"]], template: function EventCertificatesComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275template(1, EventCertificatesComponent_div_1_Template, 4, 0, "div", 1)(2, EventCertificatesComponent_ng_container_2_Template, 56, 10, "ng-container", 2);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.loading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.loading);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, UpperCasePipe, DatePipe], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover:#0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --mission: #7C3AED;\n  --gold: #D4AF37;\n  --gold-light: #FEF9E6;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.10);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.14);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  box-sizing: border-box;\n}\n.certs-container[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (max-width: 1024px) {\n  .certs-container[_ngcontent-%COMP%] {\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 768px) {\n  .certs-container[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.loading-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 60px 20px;\n  color: var(--text-muted);\n}\n.loading-state[_ngcontent-%COMP%]   .loading-spinner[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border: 3px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n  margin: 0 auto 16px;\n}\n.loading-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n}\n.stats-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 14px;\n  margin-bottom: 24px;\n}\n@media (max-width: 1024px) {\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 640px) {\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.stat-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.stat-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-header[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  font-size: 28px;\n  color: var(--accent);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-header[_ngcontent-%COMP%]   .stat-trend[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  padding: 4px 10px;\n  border-radius: 30px;\n  background: #DCFCE7;\n  color: var(--success);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-header[_ngcontent-%COMP%]   .stat-trend.positive[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-header[_ngcontent-%COMP%]   .stat-trend.upcoming[_ngcontent-%COMP%] {\n  background: #FFFBEB;\n  color: var(--warning);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-value[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 800;\n  color: var(--text-dark);\n  line-height: 1;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--text-medium);\n  margin-top: 2px;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-sub[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 600;\n  color: var(--text-muted);\n}\n.filter-tabs[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n  border-bottom: 2px solid var(--border);\n  padding-bottom: 0;\n}\n.filter-tabs[_ngcontent-%COMP%]   .tab-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  padding: 8px 20px;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-muted);\n  cursor: pointer;\n  border-bottom: 2px solid transparent;\n  margin-bottom: -2px;\n  transition: var(--t);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  border-radius: 8px 8px 0 0;\n}\n.filter-tabs[_ngcontent-%COMP%]   .tab-btn[_ngcontent-%COMP%]:hover {\n  color: var(--primary);\n  background: var(--accent-light);\n}\n.filter-tabs[_ngcontent-%COMP%]   .tab-btn.active[_ngcontent-%COMP%] {\n  color: var(--primary);\n  border-bottom-color: var(--primary);\n  font-weight: 800;\n}\n.filter-tabs[_ngcontent-%COMP%]   .tab-btn[_ngcontent-%COMP%]   .tab-badge[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  color: var(--accent);\n  border-radius: 30px;\n  padding: 2px 8px;\n  font-size: 11px;\n  font-weight: 800;\n}\n.section-heading[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin: 20px 0 16px;\n}\n.section-heading[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 18px;\n  color: var(--accent);\n}\n.section-heading[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n}\n.section-heading[_ngcontent-%COMP%]   .section-count[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  color: var(--accent);\n  padding: 2px 10px;\n  border-radius: 30px;\n  font-size: 11px;\n  font-weight: 800;\n}\n.certs-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));\n  gap: 20px;\n}\n@media (max-width: 768px) {\n  .certs-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.cert-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 18px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  cursor: pointer;\n  position: relative;\n  overflow: hidden;\n}\n.cert-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  box-shadow: var(--shadow-md);\n  border-color: rgba(46, 125, 107, 0.3);\n}\n.cert-card.cert-blue[_ngcontent-%COMP%]   .cert-type-badge[_ngcontent-%COMP%] {\n  background: #EFF6FF;\n  color: #1E40AF;\n}\n.cert-card.cert-green[_ngcontent-%COMP%]   .cert-type-badge[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #166534;\n}\n.cert-card.cert-purple[_ngcontent-%COMP%]   .cert-type-badge[_ngcontent-%COMP%] {\n  background: #F3E8FF;\n  color: #6D28D9;\n}\n.cert-card.cert-orange[_ngcontent-%COMP%]   .cert-type-badge[_ngcontent-%COMP%] {\n  background: #FFF7ED;\n  color: #9A3412;\n}\n.cert-card.cert-teal[_ngcontent-%COMP%]   .cert-type-badge[_ngcontent-%COMP%] {\n  background: #CCFBF1;\n  color: #115E59;\n}\n.cert-card[_ngcontent-%COMP%]   .cert-card-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.cert-card[_ngcontent-%COMP%]   .cert-card-header[_ngcontent-%COMP%]   .cert-type-badge[_ngcontent-%COMP%] {\n  padding: 4px 12px;\n  border-radius: 30px;\n  font-size: 10px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.cert-card[_ngcontent-%COMP%]   .cert-card-header[_ngcontent-%COMP%]   .qr-icon-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: 1px solid var(--border);\n  padding: 5px 10px;\n  border-radius: 8px;\n  font-size: 14px;\n  color: var(--text-medium);\n  cursor: pointer;\n  transition: var(--t);\n}\n.cert-card[_ngcontent-%COMP%]   .cert-card-header[_ngcontent-%COMP%]   .qr-icon-btn[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.cert-card[_ngcontent-%COMP%]   .cert-body[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.cert-card[_ngcontent-%COMP%]   .cert-body[_ngcontent-%COMP%]   .cert-title[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 8px;\n  line-height: 1.3;\n}\n.cert-card[_ngcontent-%COMP%]   .cert-body[_ngcontent-%COMP%]   .cert-holder[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-medium);\n  margin-bottom: 14px;\n}\n.cert-card[_ngcontent-%COMP%]   .cert-body[_ngcontent-%COMP%]   .cert-holder[_ngcontent-%COMP%]   .holder-name[_ngcontent-%COMP%] {\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.cert-card[_ngcontent-%COMP%]   .cert-body[_ngcontent-%COMP%]   .cert-holder[_ngcontent-%COMP%]   .holder-specialty[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-weight: 700;\n}\n.cert-card[_ngcontent-%COMP%]   .cert-body[_ngcontent-%COMP%]   .cert-details[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.cert-card[_ngcontent-%COMP%]   .cert-body[_ngcontent-%COMP%]   .cert-details[_ngcontent-%COMP%]   .detail-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  font-size: 11px;\n}\n.cert-card[_ngcontent-%COMP%]   .cert-body[_ngcontent-%COMP%]   .cert-details[_ngcontent-%COMP%]   .detail-row[_ngcontent-%COMP%]   .detail-label[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: var(--text-muted);\n}\n.cert-card[_ngcontent-%COMP%]   .cert-body[_ngcontent-%COMP%]   .cert-details[_ngcontent-%COMP%]   .detail-row[_ngcontent-%COMP%]   .detail-value[_ngcontent-%COMP%] {\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.cert-card[_ngcontent-%COMP%]   .cert-card-footer[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  margin-top: auto;\n  padding-top: 12px;\n  border-top: 1px solid var(--border);\n}\n.cert-card[_ngcontent-%COMP%]   .cert-card-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 6px 0;\n  border-radius: 8px;\n  font-size: 11px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n}\n.cert-card[_ngcontent-%COMP%]   .cert-card-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:active {\n  transform: scale(0.97);\n}\n.cert-card[_ngcontent-%COMP%]   .cert-card-footer[_ngcontent-%COMP%]   .btn-outline[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-medium);\n}\n.cert-card[_ngcontent-%COMP%]   .cert-card-footer[_ngcontent-%COMP%]   .btn-outline[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.cert-card[_ngcontent-%COMP%]   .cert-card-footer[_ngcontent-%COMP%]   .btn-primary-small[_ngcontent-%COMP%] {\n  background: var(--primary);\n  border: none;\n  color: white;\n  box-shadow: var(--shadow-sm);\n}\n.cert-card[_ngcontent-%COMP%]   .cert-card-footer[_ngcontent-%COMP%]   .btn-primary-small[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n}\n.cert-card[_ngcontent-%COMP%]   .cert-card-footer[_ngcontent-%COMP%]   .btn-qr[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  border: none;\n  color: var(--primary);\n  font-weight: 800;\n}\n.cert-card[_ngcontent-%COMP%]   .cert-card-footer[_ngcontent-%COMP%]   .btn-qr[_ngcontent-%COMP%]:hover {\n  background: #C7E9DF;\n}\n.empty-state[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n  text-align: center;\n  padding: 60px 20px;\n  color: var(--text-muted);\n  background: var(--card);\n  border-radius: var(--r-lg);\n  border: 1px solid var(--border);\n  box-shadow: var(--shadow-sm);\n}\n.empty-state[_ngcontent-%COMP%]   .empty-icon[_ngcontent-%COMP%] {\n  font-size: 48px;\n  margin-bottom: 12px;\n  opacity: 0.6;\n}\n.empty-state[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n  margin: 0 0 8px;\n  color: var(--text-dark);\n}\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  margin: 0;\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.65);\n  backdrop-filter: blur(4px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1500;\n  animation: _ngcontent-%COMP%_fadeIn 0.2s ease;\n  padding: 20px;\n}\n.modal-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  width: 100%;\n  max-width: 680px;\n  max-height: 85vh;\n  overflow-y: auto;\n  box-shadow: var(--shadow-lg);\n  animation: _ngcontent-%COMP%_slideUp 0.25s ease;\n}\n.modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 18px 24px;\n  border-bottom: 1px solid var(--border);\n  background:\n    linear-gradient(\n      90deg,\n      var(--bg) 0%,\n      var(--card) 100%);\n}\n.modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], \n.modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .modal-close[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 20px;\n  color: var(--text-muted);\n  cursor: pointer;\n  padding: 4px;\n  border-radius: 6px;\n  transition: var(--t);\n}\n.modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .modal-close[_ngcontent-%COMP%]:hover {\n  color: var(--danger);\n  background: #FEE2E2;\n}\n.modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%] {\n  padding: 24px;\n  color: var(--text-dark);\n}\n.modal-card[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%] {\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  background: var(--bg);\n  border-radius: 0 0 var(--r-xl) var(--r-xl);\n}\n.certificate-preview[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      145deg,\n      #FFFDF7,\n      #FFF9EF);\n  border: 1px solid var(--gold);\n  border-radius: 20px;\n  padding: 28px;\n  text-align: center;\n  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);\n  position: relative;\n}\n.certificate-preview[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  top: 16px;\n  left: 16px;\n  right: 16px;\n  bottom: 16px;\n  border: 1px dashed var(--gold);\n  border-radius: 16px;\n  pointer-events: none;\n  opacity: 0.4;\n}\n.certificate-preview[_ngcontent-%COMP%]   .preview-header[_ngcontent-%COMP%] {\n  border-bottom: 2px solid var(--gold);\n  padding-bottom: 12px;\n  margin-bottom: 24px;\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-end;\n}\n.certificate-preview[_ngcontent-%COMP%]   .preview-header[_ngcontent-%COMP%]   .society-logo[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 800;\n  color: var(--primary);\n  letter-spacing: 1px;\n}\n.certificate-preview[_ngcontent-%COMP%]   .preview-header[_ngcontent-%COMP%]   .preview-title[_ngcontent-%COMP%] {\n  font-size: 10px;\n  letter-spacing: 2px;\n  color: var(--primary);\n  font-weight: 800;\n  text-transform: uppercase;\n}\n.certificate-preview[_ngcontent-%COMP%]   .preview-content[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 24px;\n  margin: 20px 0 8px;\n  color: var(--primary);\n  font-weight: 800;\n}\n.certificate-preview[_ngcontent-%COMP%]   .preview-content[_ngcontent-%COMP%]   .specialty-line[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--accent);\n  font-weight: 800;\n  margin: 0 0 16px;\n}\n.certificate-preview[_ngcontent-%COMP%]   .preview-content[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 16px 0 12px;\n}\n.certificate-preview[_ngcontent-%COMP%]   .preview-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 8px 0;\n}\n.certificate-preview[_ngcontent-%COMP%]   .preview-content[_ngcontent-%COMP%]   .qr-placeholder[_ngcontent-%COMP%] {\n  background: white;\n  border: 1px solid var(--border);\n  border-radius: 12px;\n  padding: 16px;\n  margin: 24px auto;\n  display: inline-block;\n  box-shadow: var(--shadow-sm);\n}\n.certificate-preview[_ngcontent-%COMP%]   .preview-content[_ngcontent-%COMP%]   .qr-placeholder[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  display: block;\n  width: 100px;\n  height: 100px;\n}\n.certificate-preview[_ngcontent-%COMP%]   .preview-content[_ngcontent-%COMP%]   .qr-placeholder[_ngcontent-%COMP%]   .qr-code-sim[_ngcontent-%COMP%] {\n  font-family: monospace;\n  font-size: 10px;\n  padding: 20px;\n  color: var(--text-muted);\n}\n.certificate-preview[_ngcontent-%COMP%]   .preview-content[_ngcontent-%COMP%]   .cert-footer[_ngcontent-%COMP%] {\n  margin-top: 28px;\n  display: flex;\n  justify-content: space-between;\n  font-size: 11px;\n  font-weight: 700;\n  border-top: 1px solid var(--border);\n  padding-top: 16px;\n  color: var(--text-medium);\n}\n.certificate-preview[_ngcontent-%COMP%]   .preview-content[_ngcontent-%COMP%]   .cert-footer[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--primary);\n}\n.qr-modal[_ngcontent-%COMP%] {\n  max-width: 480px;\n}\n.qr-body[_ngcontent-%COMP%] {\n  padding: 16px 24px;\n  color: var(--text-dark);\n}\n.qr-body[_ngcontent-%COMP%]   .certificate-info[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 20px;\n}\n.qr-body[_ngcontent-%COMP%]   .certificate-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--primary);\n  display: block;\n}\n.qr-body[_ngcontent-%COMP%]   .certificate-info[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.qr-body[_ngcontent-%COMP%]   .qr-frame[_ngcontent-%COMP%] {\n  background: white;\n  padding: 16px;\n  border-radius: var(--r);\n  box-shadow: var(--shadow-sm);\n  display: flex;\n  justify-content: center;\n  margin-bottom: 20px;\n  border: 1px solid var(--border);\n}\n.qr-body[_ngcontent-%COMP%]   .qr-frame[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  border-radius: var(--r);\n  width: 180px;\n  height: 180px;\n  object-fit: contain;\n}\n.qr-body[_ngcontent-%COMP%]   .qr-frame[_ngcontent-%COMP%]   .qr-loading[_ngcontent-%COMP%] {\n  padding: 40px;\n  text-align: center;\n  color: var(--text-muted);\n  font-size: 12px;\n  font-weight: 500;\n}\n.qr-body[_ngcontent-%COMP%]   .qr-details[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border-radius: var(--r);\n  padding: 12px 16px;\n  margin-bottom: 16px;\n}\n.qr-body[_ngcontent-%COMP%]   .qr-details[_ngcontent-%COMP%]   .qr-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  padding: 8px 0;\n  font-size: 12px;\n  border-bottom: 1px solid var(--border);\n}\n.qr-body[_ngcontent-%COMP%]   .qr-details[_ngcontent-%COMP%]   .qr-row[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.qr-body[_ngcontent-%COMP%]   .qr-details[_ngcontent-%COMP%]   .qr-row[_ngcontent-%COMP%]   .qr-label[_ngcontent-%COMP%] {\n  font-weight: 800;\n  color: var(--text-muted);\n}\n.qr-body[_ngcontent-%COMP%]   .qr-details[_ngcontent-%COMP%]   .qr-row[_ngcontent-%COMP%]   .qr-value[_ngcontent-%COMP%] {\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.qr-body[_ngcontent-%COMP%]   .qr-status[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 14px;\n  border-radius: var(--r);\n  font-size: 12px;\n  font-weight: 800;\n  margin-bottom: 12px;\n}\n.qr-body[_ngcontent-%COMP%]   .qr-status.verified[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.qr-body[_ngcontent-%COMP%]   .qr-status.verified[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n.qr-body[_ngcontent-%COMP%]   .qr-hint[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 600;\n  color: var(--text-muted);\n  text-align: center;\n  margin-top: 8px;\n}\n.qr-body[_ngcontent-%COMP%]   .qr-hint[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 4px;\n  color: var(--info);\n}\n.btn-secondary[_ngcontent-%COMP%] {\n  padding: 8px 16px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--text-medium);\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-secondary[_ngcontent-%COMP%]:hover {\n  border-color: var(--accent);\n  color: var(--primary);\n  background: var(--accent-light);\n}\n.btn-primary[_ngcontent-%COMP%] {\n  padding: 8px 18px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n.btn-primary[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n}\n.btn-outline[_ngcontent-%COMP%] {\n  padding: 8px 16px;\n  background: transparent;\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--text-medium);\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-outline[_ngcontent-%COMP%]:hover {\n  border-color: var(--accent);\n  color: var(--primary);\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=event-certificates.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EventCertificatesComponent, [{
    type: Component,
    args: [{ selector: "app-event-certificates", standalone: true, imports: [CommonModule], template: `<div class="certs-container">\r
\r
  <!-- Loading -->\r
  <div class="loading-state" *ngIf="loading">\r
    <div class="loading-spinner"></div>\r
    <p>Loading your certificates\u2026</p>\r
  </div>\r
\r
  <ng-container *ngIf="!loading">\r
\r
  <!-- Stats Cards -->\r
  <div class="stats-grid">\r
    <div class="stat-card">\r
      <div class="stat-header">\r
        <span class="stat-icon">\u{1F3C5}</span>\r
        <span class="stat-trend positive">+2 this year</span>\r
      </div>\r
      <div class="stat-value">{{ stats.total }}</div>\r
      <div class="stat-label">Total Certificates</div>\r
      <div class="stat-sub">All credentials earned</div>\r
    </div>\r
    <div class="stat-card">\r
      <div class="stat-header">\r
        <span class="stat-icon">\u2705</span>\r
        <span class="stat-trend positive">All current</span>\r
      </div>\r
      <div class="stat-value">{{ stats.valid }}</div>\r
      <div class="stat-label">Valid Certificates</div>\r
      <div class="stat-sub">within validity period</div>\r
    </div>\r
    <div class="stat-card">\r
      <div class="stat-header">\r
        <span class="stat-icon">\u{1F4D6}</span>\r
        <span class="stat-trend upcoming">CPD units</span>\r
      </div>\r
      <div class="stat-value">{{ stats.cpdCerts }}</div>\r
      <div class="stat-label">CPD Certificates</div>\r
      <div class="stat-sub">PRC accredited</div>\r
    </div>\r
    <div class="stat-card">\r
      <div class="stat-header">\r
        <span class="stat-icon">\u{1F465}</span>\r
      </div>\r
      <div class="stat-value">{{ stats.membershipCerts }}</div>\r
      <div class="stat-label">Membership Credentials</div>\r
      <div class="stat-sub">Society & specialty orgs</div>\r
    </div>\r
  </div>\r
\r
  <!-- Filter Tabs -->\r
  <div class="filter-tabs">\r
    <button *ngFor="let filter of filters" class="tab-btn" [class.active]="activeFilter === filter.value" (click)="setFilter(filter.value)">\r
      {{ filter.label }}\r
      <span class="tab-badge" *ngIf="getFilterCount(filter.value) > 0">{{ getFilterCount(filter.value) }}</span>\r
    </button>\r
  </div>\r
\r
 <!-- \u2500\u2500 Attendance / Event Certificates Section \u2500\u2500 -->\r
<div class="section-heading" *ngIf="eventCerts.length > 0 && (activeFilter === 'all' || activeFilter === 'Attendance')">\r
  <i class="bi bi-patch-check-fill"></i>\r
  <h3>Event Attendance Certificates</h3>\r
  <span class="section-count">{{ eventCerts.length }}</span>\r
</div>\r
\r
<!-- Certificates Grid (unified \u2014 event certs + static certs) -->\r
<div class="certs-grid">\r
  <div class="cert-card" *ngFor="let cert of filteredCerts"\r
       [class]="'cert-card ' + cert.colorClass"\r
       (click)="openPreview(cert)">\r
\r
    <div class="cert-card-header">\r
      <div class="cert-type-badge">{{ cert.typeLabel }}</div>\r
      <button class="qr-icon-btn" (click)="$event.stopPropagation(); showQR(cert)" title="Verify with QR">\r
        <i class="bi bi-qr-code"></i>\r
      </button>\r
    </div>\r
\r
    <div class="cert-body">\r
      <h3 class="cert-title">{{ cert.title }}</h3>\r
      <div class="cert-holder">\r
        <span class="holder-name">{{ cert.holder }}</span>\r
        <span class="holder-specialty" *ngIf="cert.specialty">\xB7 {{ cert.specialty }}</span>\r
      </div>\r
      <div class="cert-details">\r
        <div class="detail-row">\r
          <span class="detail-label">Issued by</span>\r
          <span class="detail-value">\u{1F3DB} {{ cert.issuedBy }}</span>\r
        </div>\r
        <div class="detail-row">\r
          <span class="detail-label">Issued date</span>\r
          <span class="detail-value">\u{1F4C5} {{ cert.issuedDate }}</span>\r
        </div>\r
        <div class="detail-row">\r
          <span class="detail-label">Certificate #</span>\r
          <span class="detail-value">\u229B {{ cert.certNo }}</span>\r
        </div>\r
        <div class="detail-row">\r
          <span class="detail-label">Valid until</span>\r
          <span class="detail-value">\u23F0 {{ cert.validUntil }}</span>\r
        </div>\r
        <!-- Extra rows for event attendance certs -->\r
        <ng-container *ngIf="cert.isEventCert">\r
          <div class="detail-row" *ngIf="cert.venue">\r
            <span class="detail-label">Venue</span>\r
            <span class="detail-value">\u{1F4CD} {{ cert.venue }}</span>\r
          </div>\r
          <div class="detail-row" *ngIf="cert.checkInTime">\r
            <span class="detail-label">Check-in</span>\r
            <span class="detail-value">\u2705 {{ cert.checkInTime | date:'h:mm a' }}</span>\r
          </div>\r
          <div class="detail-row" *ngIf="cert.checkOutTime">\r
            <span class="detail-label">Check-out</span>\r
            <span class="detail-value">\u{1F6AA} {{ cert.checkOutTime | date:'h:mm a' }}</span>\r
          </div>\r
        </ng-container>\r
      </div>\r
    </div>\r
\r
    <div class="cert-card-footer">\r
      <button class="btn-outline" (click)="$event.stopPropagation(); previewCertificate(cert)">\r
        \u{1F441} Preview\r
      </button>\r
      <button class="btn-primary-small" (click)="$event.stopPropagation(); downloadCertificate(cert)">\r
        \u2B07 {{ cert.isEventCert ? 'Receipt' : 'Download' }}\r
      </button>\r
      <button class="btn-qr" (click)="$event.stopPropagation(); showQR(cert)">\r
        <i class="bi bi-qr-code"></i> QR\r
      </button>\r
    </div>\r
  </div>\r
\r
  <div class="empty-state" *ngIf="filteredCerts.length === 0">\r
    <div class="empty-icon">\u{1F4ED}</div>\r
    <h3>No certificates found</h3>\r
    <p>Try adjusting your filter or attend events to earn credentials.</p>\r
  </div>\r
</div>\r
\r
  <!-- Preview Modal (with real QR) -->\r
  <div class="modal-overlay" *ngIf="previewCert" (click)="closeModal()">\r
    <div class="modal-card certificate-modal" (click)="$event.stopPropagation()">\r
      <div class="modal-header">\r
        <div class="cert-preview-title">\r
          <span class="cert-type-badge large">{{ previewCert.typeLabel }}</span>\r
          <h2>{{ previewCert.title }}</h2>\r
        </div>\r
        <button class="modal-close" (click)="closeModal()">\u2715</button>\r
      </div>\r
      <div class="modal-body preview-body">\r
        <div class="certificate-preview">\r
          <div class="preview-header">\r
            <div class="society-logo">\u{1F3E5} PMS</div>\r
            <div class="preview-title">CERTIFICATE OF {{ previewCert.typeLabel | uppercase }}</div>\r
          </div>\r
          <div class="preview-content">\r
            <p>This certifies that</p>\r
            <h3>{{ previewCert.holder }}</h3>\r
            <p class="specialty-line" *ngIf="previewCert.specialty">{{ previewCert.specialty }}</p>\r
            <p>has successfully completed</p>\r
            <h4>{{ previewCert.title }}</h4>\r
            <p>Issued by <strong>{{ previewCert.issuedBy }}</strong> on {{ previewCert.issuedDate }}</p>\r
            <div class="qr-placeholder">\r
              <img *ngIf="certQrMap.get(previewCert.id)" [src]="certQrMap.get(previewCert.id)" width="100" height="100" alt="QR Code">\r
              <div class="qr-code-sim" *ngIf="!certQrMap.get(previewCert.id)">[ QR Code: {{ previewCert.certNo }} ]</div>\r
            </div>\r
            <div class="cert-footer">\r
              <span>Dr. Manuel L. Reyes, MD</span>\r
              <span>PMS President 2025</span>\r
            </div>\r
          </div>\r
        </div>\r
      </div>\r
      <div class="modal-footer">\r
        <button class="btn-secondary" (click)="closeModal()">Close</button>\r
        <button class="btn-primary" (click)="downloadCertificate(previewCert)">Download PDF</button>\r
        <button class="btn-outline" (click)="shareCertificate(previewCert)">Share</button>\r
      </div>\r
    </div>\r
  </div>\r
\r
  <!-- QR Modal (improved \u2013 real QR code, member\u2011profile style) -->\r
  <div class="modal-overlay" *ngIf="qrCert" (click)="closeQRModal()">\r
    <div class="modal-card qr-modal" (click)="$event.stopPropagation()">\r
      <div class="modal-header">\r
        <h3><i class="bi bi-qr-code"></i> Verify Certificate</h3>\r
        <button class="modal-close" (click)="closeQRModal()">\u2715</button>\r
      </div>\r
      <div class="qr-body">\r
        <div class="certificate-info">\r
          <strong>{{ qrCert.title }}</strong><br>\r
          <span>{{ qrCert.holder }}</span>\r
        </div>\r
        <div class="qr-frame">\r
          <img *ngIf="certQrMap.get(qrCert.id)" [src]="certQrMap.get(qrCert.id)" alt="QR Code" width="200" height="200">\r
          <div class="qr-loading" *ngIf="!certQrMap.get(qrCert.id)">Generating QR...</div>\r
        </div>\r
        <div class="qr-details">\r
          <div class="qr-row">\r
            <span class="qr-label">Certificate No.</span>\r
            <span class="qr-value">{{ qrCert.certNo }}</span>\r
          </div>\r
          <div class="qr-row">\r
            <span class="qr-label">Issued to</span>\r
            <span class="qr-value">{{ qrCert.holder }}</span>\r
          </div>\r
          <div class="qr-row">\r
            <span class="qr-label">Issue Date</span>\r
            <span class="qr-value">{{ qrCert.issuedDate }}</span>\r
          </div>\r
        </div>\r
        <div class="qr-verify-link">\r
          <i class="bi bi-link-45deg"></i>\r
          <a [href]="qrCert.verification_url" target="_blank">{{ qrCert.verification_url }}</a>\r
        </div>\r
        <p class="qr-hint">\r
          <i class="bi bi-info-circle"></i> Scan to open the verification page \u2014 a PIN is required to view full details.\r
        </p>\r
      </div>\r
      <div class="modal-footer">\r
        <button class="btn-secondary" (click)="closeQRModal()">Close</button>\r
        <button class="btn-primary" (click)="downloadQrCode()" *ngIf="certQrMap.get(qrCert.id)">\r
          <i class="bi bi-download"></i> Save QR\r
        </button>\r
      </div>\r
    </div>\r
  </div>\r
\r
  </ng-container><!-- /ng-container *ngIf="!loading" -->\r
</div>`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/event-certificates/event-certificates.component.scss */\n:host {\n  --primary: #14362D;\n  --primary-hover:#0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --mission: #7C3AED;\n  --gold: #D4AF37;\n  --gold-light: #FEF9E6;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.10);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.14);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  box-sizing: border-box;\n}\n.certs-container {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (max-width: 1024px) {\n  .certs-container {\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 768px) {\n  .certs-container {\n    padding: 16px;\n  }\n}\n.loading-state {\n  text-align: center;\n  padding: 60px 20px;\n  color: var(--text-muted);\n}\n.loading-state .loading-spinner {\n  width: 40px;\n  height: 40px;\n  border: 3px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n  margin: 0 auto 16px;\n}\n.loading-state p {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n}\n.stats-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 14px;\n  margin-bottom: 24px;\n}\n@media (max-width: 1024px) {\n  .stats-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 640px) {\n  .stats-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.stat-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.stat-card:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.stat-card .stat-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.stat-card .stat-header .stat-icon {\n  font-size: 28px;\n  color: var(--accent);\n}\n.stat-card .stat-header .stat-trend {\n  font-size: 11px;\n  font-weight: 800;\n  padding: 4px 10px;\n  border-radius: 30px;\n  background: #DCFCE7;\n  color: var(--success);\n}\n.stat-card .stat-header .stat-trend.positive {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.stat-card .stat-header .stat-trend.upcoming {\n  background: #FFFBEB;\n  color: var(--warning);\n}\n.stat-card .stat-value {\n  font-size: 28px;\n  font-weight: 800;\n  color: var(--text-dark);\n  line-height: 1;\n}\n.stat-card .stat-label {\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--text-medium);\n  margin-top: 2px;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.stat-card .stat-sub {\n  font-size: 10px;\n  font-weight: 600;\n  color: var(--text-muted);\n}\n.filter-tabs {\n  display: flex;\n  gap: 8px;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n  border-bottom: 2px solid var(--border);\n  padding-bottom: 0;\n}\n.filter-tabs .tab-btn {\n  background: none;\n  border: none;\n  padding: 8px 20px;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-muted);\n  cursor: pointer;\n  border-bottom: 2px solid transparent;\n  margin-bottom: -2px;\n  transition: var(--t);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  border-radius: 8px 8px 0 0;\n}\n.filter-tabs .tab-btn:hover {\n  color: var(--primary);\n  background: var(--accent-light);\n}\n.filter-tabs .tab-btn.active {\n  color: var(--primary);\n  border-bottom-color: var(--primary);\n  font-weight: 800;\n}\n.filter-tabs .tab-btn .tab-badge {\n  background: var(--accent-light);\n  color: var(--accent);\n  border-radius: 30px;\n  padding: 2px 8px;\n  font-size: 11px;\n  font-weight: 800;\n}\n.section-heading {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin: 20px 0 16px;\n}\n.section-heading i {\n  font-size: 18px;\n  color: var(--accent);\n}\n.section-heading h3 {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n}\n.section-heading .section-count {\n  background: var(--accent-light);\n  color: var(--accent);\n  padding: 2px 10px;\n  border-radius: 30px;\n  font-size: 11px;\n  font-weight: 800;\n}\n.certs-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));\n  gap: 20px;\n}\n@media (max-width: 768px) {\n  .certs-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.cert-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 18px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  cursor: pointer;\n  position: relative;\n  overflow: hidden;\n}\n.cert-card:hover {\n  transform: translateY(-4px);\n  box-shadow: var(--shadow-md);\n  border-color: rgba(46, 125, 107, 0.3);\n}\n.cert-card.cert-blue .cert-type-badge {\n  background: #EFF6FF;\n  color: #1E40AF;\n}\n.cert-card.cert-green .cert-type-badge {\n  background: #DCFCE7;\n  color: #166534;\n}\n.cert-card.cert-purple .cert-type-badge {\n  background: #F3E8FF;\n  color: #6D28D9;\n}\n.cert-card.cert-orange .cert-type-badge {\n  background: #FFF7ED;\n  color: #9A3412;\n}\n.cert-card.cert-teal .cert-type-badge {\n  background: #CCFBF1;\n  color: #115E59;\n}\n.cert-card .cert-card-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.cert-card .cert-card-header .cert-type-badge {\n  padding: 4px 12px;\n  border-radius: 30px;\n  font-size: 10px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.cert-card .cert-card-header .qr-icon-btn {\n  background: none;\n  border: 1px solid var(--border);\n  padding: 5px 10px;\n  border-radius: 8px;\n  font-size: 14px;\n  color: var(--text-medium);\n  cursor: pointer;\n  transition: var(--t);\n}\n.cert-card .cert-card-header .qr-icon-btn:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.cert-card .cert-body {\n  flex: 1;\n}\n.cert-card .cert-body .cert-title {\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 8px;\n  line-height: 1.3;\n}\n.cert-card .cert-body .cert-holder {\n  display: flex;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-medium);\n  margin-bottom: 14px;\n}\n.cert-card .cert-body .cert-holder .holder-name {\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.cert-card .cert-body .cert-holder .holder-specialty {\n  color: var(--accent);\n  font-weight: 700;\n}\n.cert-card .cert-body .cert-details {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.cert-card .cert-body .cert-details .detail-row {\n  display: flex;\n  justify-content: space-between;\n  font-size: 11px;\n}\n.cert-card .cert-body .cert-details .detail-row .detail-label {\n  font-weight: 700;\n  color: var(--text-muted);\n}\n.cert-card .cert-body .cert-details .detail-row .detail-value {\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.cert-card .cert-card-footer {\n  display: flex;\n  gap: 8px;\n  margin-top: auto;\n  padding-top: 12px;\n  border-top: 1px solid var(--border);\n}\n.cert-card .cert-card-footer button {\n  flex: 1;\n  padding: 6px 0;\n  border-radius: 8px;\n  font-size: 11px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n}\n.cert-card .cert-card-footer button:active {\n  transform: scale(0.97);\n}\n.cert-card .cert-card-footer .btn-outline {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-medium);\n}\n.cert-card .cert-card-footer .btn-outline:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.cert-card .cert-card-footer .btn-primary-small {\n  background: var(--primary);\n  border: none;\n  color: white;\n  box-shadow: var(--shadow-sm);\n}\n.cert-card .cert-card-footer .btn-primary-small:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n}\n.cert-card .cert-card-footer .btn-qr {\n  background: var(--accent-light);\n  border: none;\n  color: var(--primary);\n  font-weight: 800;\n}\n.cert-card .cert-card-footer .btn-qr:hover {\n  background: #C7E9DF;\n}\n.empty-state {\n  grid-column: 1/-1;\n  text-align: center;\n  padding: 60px 20px;\n  color: var(--text-muted);\n  background: var(--card);\n  border-radius: var(--r-lg);\n  border: 1px solid var(--border);\n  box-shadow: var(--shadow-sm);\n}\n.empty-state .empty-icon {\n  font-size: 48px;\n  margin-bottom: 12px;\n  opacity: 0.6;\n}\n.empty-state h3 {\n  font-size: 16px;\n  font-weight: 800;\n  margin: 0 0 8px;\n  color: var(--text-dark);\n}\n.empty-state p {\n  font-size: 13px;\n  font-weight: 500;\n  margin: 0;\n}\n.modal-overlay {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.65);\n  backdrop-filter: blur(4px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1500;\n  animation: fadeIn 0.2s ease;\n  padding: 20px;\n}\n.modal-card {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  width: 100%;\n  max-width: 680px;\n  max-height: 85vh;\n  overflow-y: auto;\n  box-shadow: var(--shadow-lg);\n  animation: slideUp 0.25s ease;\n}\n.modal-card .modal-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 18px 24px;\n  border-bottom: 1px solid var(--border);\n  background:\n    linear-gradient(\n      90deg,\n      var(--bg) 0%,\n      var(--card) 100%);\n}\n.modal-card .modal-header h2,\n.modal-card .modal-header h3 {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.modal-card .modal-header .modal-close {\n  background: none;\n  border: none;\n  font-size: 20px;\n  color: var(--text-muted);\n  cursor: pointer;\n  padding: 4px;\n  border-radius: 6px;\n  transition: var(--t);\n}\n.modal-card .modal-header .modal-close:hover {\n  color: var(--danger);\n  background: #FEE2E2;\n}\n.modal-card .modal-body {\n  padding: 24px;\n  color: var(--text-dark);\n}\n.modal-card .modal-footer {\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  background: var(--bg);\n  border-radius: 0 0 var(--r-xl) var(--r-xl);\n}\n.certificate-preview {\n  background:\n    linear-gradient(\n      145deg,\n      #FFFDF7,\n      #FFF9EF);\n  border: 1px solid var(--gold);\n  border-radius: 20px;\n  padding: 28px;\n  text-align: center;\n  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);\n  position: relative;\n}\n.certificate-preview::before {\n  content: "";\n  position: absolute;\n  top: 16px;\n  left: 16px;\n  right: 16px;\n  bottom: 16px;\n  border: 1px dashed var(--gold);\n  border-radius: 16px;\n  pointer-events: none;\n  opacity: 0.4;\n}\n.certificate-preview .preview-header {\n  border-bottom: 2px solid var(--gold);\n  padding-bottom: 12px;\n  margin-bottom: 24px;\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-end;\n}\n.certificate-preview .preview-header .society-logo {\n  font-size: 24px;\n  font-weight: 800;\n  color: var(--primary);\n  letter-spacing: 1px;\n}\n.certificate-preview .preview-header .preview-title {\n  font-size: 10px;\n  letter-spacing: 2px;\n  color: var(--primary);\n  font-weight: 800;\n  text-transform: uppercase;\n}\n.certificate-preview .preview-content h3 {\n  font-size: 24px;\n  margin: 20px 0 8px;\n  color: var(--primary);\n  font-weight: 800;\n}\n.certificate-preview .preview-content .specialty-line {\n  font-size: 13px;\n  color: var(--accent);\n  font-weight: 800;\n  margin: 0 0 16px;\n}\n.certificate-preview .preview-content h4 {\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 16px 0 12px;\n}\n.certificate-preview .preview-content p {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 8px 0;\n}\n.certificate-preview .preview-content .qr-placeholder {\n  background: white;\n  border: 1px solid var(--border);\n  border-radius: 12px;\n  padding: 16px;\n  margin: 24px auto;\n  display: inline-block;\n  box-shadow: var(--shadow-sm);\n}\n.certificate-preview .preview-content .qr-placeholder img {\n  display: block;\n  width: 100px;\n  height: 100px;\n}\n.certificate-preview .preview-content .qr-placeholder .qr-code-sim {\n  font-family: monospace;\n  font-size: 10px;\n  padding: 20px;\n  color: var(--text-muted);\n}\n.certificate-preview .preview-content .cert-footer {\n  margin-top: 28px;\n  display: flex;\n  justify-content: space-between;\n  font-size: 11px;\n  font-weight: 700;\n  border-top: 1px solid var(--border);\n  padding-top: 16px;\n  color: var(--text-medium);\n}\n.certificate-preview .preview-content .cert-footer strong {\n  color: var(--primary);\n}\n.qr-modal {\n  max-width: 480px;\n}\n.qr-body {\n  padding: 16px 24px;\n  color: var(--text-dark);\n}\n.qr-body .certificate-info {\n  text-align: center;\n  margin-bottom: 20px;\n}\n.qr-body .certificate-info strong {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--primary);\n  display: block;\n}\n.qr-body .certificate-info span {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.qr-body .qr-frame {\n  background: white;\n  padding: 16px;\n  border-radius: var(--r);\n  box-shadow: var(--shadow-sm);\n  display: flex;\n  justify-content: center;\n  margin-bottom: 20px;\n  border: 1px solid var(--border);\n}\n.qr-body .qr-frame img {\n  border-radius: var(--r);\n  width: 180px;\n  height: 180px;\n  object-fit: contain;\n}\n.qr-body .qr-frame .qr-loading {\n  padding: 40px;\n  text-align: center;\n  color: var(--text-muted);\n  font-size: 12px;\n  font-weight: 500;\n}\n.qr-body .qr-details {\n  background: var(--bg);\n  border-radius: var(--r);\n  padding: 12px 16px;\n  margin-bottom: 16px;\n}\n.qr-body .qr-details .qr-row {\n  display: flex;\n  justify-content: space-between;\n  padding: 8px 0;\n  font-size: 12px;\n  border-bottom: 1px solid var(--border);\n}\n.qr-body .qr-details .qr-row:last-child {\n  border-bottom: none;\n}\n.qr-body .qr-details .qr-row .qr-label {\n  font-weight: 800;\n  color: var(--text-muted);\n}\n.qr-body .qr-details .qr-row .qr-value {\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.qr-body .qr-status {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 14px;\n  border-radius: var(--r);\n  font-size: 12px;\n  font-weight: 800;\n  margin-bottom: 12px;\n}\n.qr-body .qr-status.verified {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.qr-body .qr-status.verified i {\n  font-size: 14px;\n}\n.qr-body .qr-hint {\n  font-size: 10px;\n  font-weight: 600;\n  color: var(--text-muted);\n  text-align: center;\n  margin-top: 8px;\n}\n.qr-body .qr-hint i {\n  margin-right: 4px;\n  color: var(--info);\n}\n.btn-secondary {\n  padding: 8px 16px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--text-medium);\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-secondary:hover {\n  border-color: var(--accent);\n  color: var(--primary);\n  background: var(--accent-light);\n}\n.btn-primary {\n  padding: 8px 18px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n.btn-primary:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n}\n.btn-outline {\n  padding: 8px 16px;\n  background: transparent;\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--text-medium);\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-outline:hover {\n  border-color: var(--accent);\n  color: var(--primary);\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=event-certificates.component.css.map */\n'] }]
  }], () => [{ type: CertificateService }, { type: ApiService }, { type: HttpClient }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EventCertificatesComponent, { className: "EventCertificatesComponent", filePath: "app/pages/event-certificates/event-certificates.component.ts", lineNumber: 42 });
})();
export {
  EventCertificatesComponent
};
//# sourceMappingURL=chunk-MFBBGGIN.js.map
