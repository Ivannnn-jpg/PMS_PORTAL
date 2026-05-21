import {
  EventsService
} from "./chunk-422OS4MA.js";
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
  ActivatedRoute,
  Router,
  RouterModule
} from "./chunk-P42OOR57.js";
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
  ɵɵpureFunction3,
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
  ɵɵtextInterpolate3
} from "./chunk-NHDL425O.js";
import {
  __async
} from "./chunk-YP43Q66R.js";

// src/app/pages/event-detail/event-detail.component.ts
var _c0 = (a0, a1, a2) => ({ "bi-clock-fill": a0, "bi-play-circle-fill": a1, "bi-patch-check-fill": a2 });
var _c1 = (a0, a1, a2) => ({ "pill-pending": a0, "pill-registered": a1, "pill-checkin": a2 });
var _c2 = (a0, a1, a2) => ({ "bi-person-plus-fill": a0, "bi-bookmark-check-fill": a1, "bi-box-arrow-in-right": a2 });
var _c3 = (a0, a1, a2) => ({ "bi-bookmark-check-fill": a0, "bi-box-arrow-in-right": a1, "bi-patch-check-fill": a2 });
function EventDetailComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "div", 13);
    \u0275\u0275element(2, "div", 14);
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Loading event\u2026");
    \u0275\u0275elementEnd()()();
  }
}
function EventDetailComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12)(1, "div", 15);
    \u0275\u0275element(2, "i", 16);
    \u0275\u0275elementStart(3, "h2");
    \u0275\u0275text(4, "Event Not Found");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "This event may have been removed or the link is invalid.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 17);
    \u0275\u0275listener("click", function EventDetailComponent_div_1_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goBack());
    });
    \u0275\u0275element(8, "i", 18);
    \u0275\u0275text(9, " Back to Events");
    \u0275\u0275elementEnd()()();
  }
}
function EventDetailComponent_div_2_div_92_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37)(1, "h3", 38);
    \u0275\u0275element(2, "i", 73);
    \u0275\u0275text(3, " Your Attendance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 74)(5, "div", 75)(6, "div", 76);
    \u0275\u0275element(7, "i", 77);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 78)(9, "strong");
    \u0275\u0275text(10, "Registered");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12, "Confirmation complete");
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(13, "div", 79);
    \u0275\u0275elementStart(14, "div", 75)(15, "div", 76);
    \u0275\u0275element(16, "i", 80);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 78)(18, "strong");
    \u0275\u0275text(19, "Check-In");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span");
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(23, "div", 79);
    \u0275\u0275elementStart(24, "div", 75)(25, "div", 76);
    \u0275\u0275element(26, "i", 81);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "div", 78)(28, "strong");
    \u0275\u0275text(29, "Check-Out + CPD");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "span");
    \u0275\u0275text(31);
    \u0275\u0275pipe(32, "date");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275classProp("done", ctx_r1.event.isRegistered)("active", ctx_r1.event.isRegistered);
    \u0275\u0275advance(8);
    \u0275\u0275classProp("done", !!ctx_r1.event.checkInTime);
    \u0275\u0275advance();
    \u0275\u0275classProp("done", !!ctx_r1.event.checkInTime)("pending", !ctx_r1.event.checkInTime);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.event.checkInTime ? \u0275\u0275pipeBind2(22, 18, ctx_r1.event.checkInTime, "h:mm a, MMM d") : "Pending \u2014 show QR to admin");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("done", !!ctx_r1.event.checkOutTime);
    \u0275\u0275advance();
    \u0275\u0275classProp("done", !!ctx_r1.event.checkOutTime)("pending", !ctx_r1.event.checkOutTime);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.event.checkOutTime ? \u0275\u0275pipeBind2(32, 21, ctx_r1.event.checkOutTime, "h:mm a, MMM d") + " \xB7 " + ctx_r1.event.cpdUnits + " units credited" : "Pending");
  }
}
function EventDetailComponent_div_2_div_93_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, "Scan to Register & Check In");
    \u0275\u0275elementContainerEnd();
  }
}
function EventDetailComponent_div_2_div_93_ng_container_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, "Scan to Check In");
    \u0275\u0275elementContainerEnd();
  }
}
function EventDetailComponent_div_2_div_93_ng_container_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, "Scan to Check Out");
    \u0275\u0275elementContainerEnd();
  }
}
function EventDetailComponent_div_2_div_93_ng_container_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, "Scan the venue QR code or use your in-app camera");
    \u0275\u0275elementContainerEnd();
  }
}
function EventDetailComponent_div_2_div_93_ng_container_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, "Scan the QR at the venue entrance");
    \u0275\u0275elementContainerEnd();
  }
}
function EventDetailComponent_div_2_div_93_ng_container_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, "Scan the QR when leaving the venue");
    \u0275\u0275elementContainerEnd();
  }
}
function EventDetailComponent_div_2_div_93_span_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Not Registered");
    \u0275\u0275elementEnd();
  }
}
function EventDetailComponent_div_2_div_93_span_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Registered");
    \u0275\u0275elementEnd();
  }
}
function EventDetailComponent_div_2_div_93_span_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Checked In");
    \u0275\u0275elementEnd();
  }
}
function EventDetailComponent_div_2_div_93_ng_container_19_button_26_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Check In Directly");
    \u0275\u0275elementEnd();
  }
}
function EventDetailComponent_div_2_div_93_ng_container_19_button_26_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Check Out Directly");
    \u0275\u0275elementEnd();
  }
}
function EventDetailComponent_div_2_div_93_ng_container_19_button_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 99);
    \u0275\u0275listener("click", function EventDetailComponent_div_2_div_93_ng_container_19_button_26_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.directCheckIn());
    });
    \u0275\u0275element(1, "i", 100);
    \u0275\u0275template(2, EventDetailComponent_div_2_div_93_ng_container_19_button_26_span_2_Template, 2, 0, "span", 88)(3, EventDetailComponent_div_2_div_93_ng_container_19_button_26_span_3_Template, 2, 0, "span", 88);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", !ctx_r1.event.checkInTime);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.event.checkInTime);
  }
}
function EventDetailComponent_div_2_div_93_ng_container_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 93)(2, "div", 94)(3, "span", 95);
    \u0275\u0275text(4, "1");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6, "Tap ");
    \u0275\u0275elementStart(7, "strong");
    \u0275\u0275text(8, "Scan QR");
    \u0275\u0275elementEnd();
    \u0275\u0275text(9, " and allow camera");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 94)(11, "span", 95);
    \u0275\u0275text(12, "2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span");
    \u0275\u0275text(14, "Point at the ");
    \u0275\u0275elementStart(15, "strong");
    \u0275\u0275text(16, "Event QR");
    \u0275\u0275elementEnd();
    \u0275\u0275text(17, " code");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 94)(19, "span", 95);
    \u0275\u0275text(20, "3");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span");
    \u0275\u0275text(22, "Attendance recorded instantly");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "button", 96);
    \u0275\u0275listener("click", function EventDetailComponent_div_2_div_93_ng_container_19_Template_button_click_23_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openScanner());
    });
    \u0275\u0275element(24, "i", 97);
    \u0275\u0275text(25, " Scan QR ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(26, EventDetailComponent_div_2_div_93_ng_container_19_button_26_Template, 4, 2, "button", 98);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(26);
    \u0275\u0275property("ngIf", ctx_r1.event.isRegistered);
  }
}
function EventDetailComponent_div_2_div_93_ng_container_20_div_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 121)(1, "label", 122)(2, "input", 123, 0);
    \u0275\u0275listener("change", function EventDetailComponent_div_2_div_93_ng_container_20_div_26_Template_input_change_2_listener() {
      \u0275\u0275restoreView(_r7);
      const iosCapture_r8 = \u0275\u0275reference(3);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onQrFileSelected(iosCapture_r8));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "i", 29);
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "p", 124);
    \u0275\u0275element(8, "i", 125);
    \u0275\u0275text(9, " Point your camera at the ");
    \u0275\u0275elementStart(10, "strong");
    \u0275\u0275text(11, "Event QR");
    \u0275\u0275elementEnd();
    \u0275\u0275text(12, " code and capture it ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275classProp("uploading", ctx_r1.isUploadingQr);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.isUploadingQr);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.isUploadingQr ? "bi-arrow-clockwise sc-spin" : "bi-camera-fill");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.isUploadingQr ? "Reading QR\u2026" : "Open Camera");
  }
}
function EventDetailComponent_div_2_div_93_ng_container_20_div_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 126)(1, "label", 127)(2, "input", 128, 1);
    \u0275\u0275listener("change", function EventDetailComponent_div_2_div_93_ng_container_20_div_27_Template_input_change_2_listener() {
      \u0275\u0275restoreView(_r9);
      const qrFile_r10 = \u0275\u0275reference(3);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onQrFileSelected(qrFile_r10));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "i", 29);
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275classProp("uploading", ctx_r1.isUploadingQr);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.isUploadingQr);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.isUploadingQr ? "bi-arrow-clockwise sc-spin" : "bi-image");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.isUploadingQr ? "Reading QR\u2026" : "Choose QR Image");
  }
}
function EventDetailComponent_div_2_div_93_ng_container_20_ng_container_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, "Aim at the ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3, "Event QR");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " shown at the venue.");
    \u0275\u0275elementContainerEnd();
  }
}
function EventDetailComponent_div_2_div_93_ng_container_20_ng_container_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, "Tap ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3, "Open Camera");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, ", point at the QR, then capture.");
    \u0275\u0275elementContainerEnd();
  }
}
function EventDetailComponent_div_2_div_93_ng_container_20_ng_container_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, "Select a saved ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3, "Event QR");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " image.");
    \u0275\u0275elementContainerEnd();
  }
}
function EventDetailComponent_div_2_div_93_ng_container_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 101)(2, "div", 102);
    \u0275\u0275element(3, "i", 85);
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "Scan Event QR");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 103);
    \u0275\u0275listener("click", function EventDetailComponent_div_2_div_93_ng_container_20_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.closeScanner());
    });
    \u0275\u0275element(7, "i", 104);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 105)(9, "button", 106);
    \u0275\u0275listener("click", function EventDetailComponent_div_2_div_93_ng_container_20_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.setScanMode("camera"));
    });
    \u0275\u0275element(10, "i", 97);
    \u0275\u0275text(11, " Camera ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 106);
    \u0275\u0275listener("click", function EventDetailComponent_div_2_div_93_ng_container_20_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.setScanMode("upload"));
    });
    \u0275\u0275element(13, "i", 107);
    \u0275\u0275text(14, " Upload ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 108);
    \u0275\u0275element(16, "div", 109);
    \u0275\u0275elementStart(17, "span");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 110);
    \u0275\u0275element(20, "div", 111);
    \u0275\u0275elementStart(21, "div", 112);
    \u0275\u0275element(22, "span", 113)(23, "span", 114)(24, "span", 115)(25, "span", 116);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(26, EventDetailComponent_div_2_div_93_ng_container_20_div_26_Template, 13, 5, "div", 117)(27, EventDetailComponent_div_2_div_93_ng_container_20_div_27_Template, 7, 5, "div", 118);
    \u0275\u0275elementStart(28, "p", 119);
    \u0275\u0275element(29, "i", 120);
    \u0275\u0275template(30, EventDetailComponent_div_2_div_93_ng_container_20_ng_container_30_Template, 5, 0, "ng-container", 88)(31, EventDetailComponent_div_2_div_93_ng_container_20_ng_container_31_Template, 5, 0, "ng-container", 88)(32, EventDetailComponent_div_2_div_93_ng_container_20_ng_container_32_Template, 5, 0, "ng-container", 88);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(9);
    \u0275\u0275classProp("active", ctx_r1.scanMode === "camera");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("active", ctx_r1.scanMode === "upload");
    \u0275\u0275advance(4);
    \u0275\u0275classProp("dot-live", ctx_r1.memberScannerActive && ctx_r1.scanMode === "camera")("dot-off", !ctx_r1.memberScannerActive || ctx_r1.scanMode === "upload");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.memberScannerStatus || "Ready");
    \u0275\u0275advance();
    \u0275\u0275property("hidden", ctx_r1.scanMode !== "camera" || ctx_r1.isIOS);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngIf", ctx_r1.isIOS && ctx_r1.scanMode === "camera");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.scanMode === "upload");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.scanMode === "camera" && !ctx_r1.isIOS);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.scanMode === "camera" && ctx_r1.isIOS);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.scanMode === "upload");
  }
}
function EventDetailComponent_div_2_div_93_div_21_strong_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1, "Registered & Checked In!");
    \u0275\u0275elementEnd();
  }
}
function EventDetailComponent_div_2_div_93_div_21_strong_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1, "Checked In!");
    \u0275\u0275elementEnd();
  }
}
function EventDetailComponent_div_2_div_93_div_21_strong_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Checked Out \u2014 ", ctx_r1.memberScanResult.cpdUnits, " CPD units!");
  }
}
function EventDetailComponent_div_2_div_93_div_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 129);
    \u0275\u0275element(1, "i", 130);
    \u0275\u0275elementStart(2, "div");
    \u0275\u0275template(3, EventDetailComponent_div_2_div_93_div_21_strong_3_Template, 2, 0, "strong", 88)(4, EventDetailComponent_div_2_div_93_div_21_strong_4_Template, 2, 0, "strong", 88)(5, EventDetailComponent_div_2_div_93_div_21_strong_5_Template, 2, 1, "strong", 88);
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7, "Attendance record updated.");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.memberScanResult.action === "REGISTERED_AND_CHECKED_IN");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.memberScanResult.action === "CHECK_IN");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.memberScanResult.action === "CHECK_OUT");
  }
}
function EventDetailComponent_div_2_div_93_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 82)(1, "div", 83)(2, "div", 84);
    \u0275\u0275element(3, "i", 85);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 86)(5, "h3", 87);
    \u0275\u0275template(6, EventDetailComponent_div_2_div_93_ng_container_6_Template, 2, 0, "ng-container", 88)(7, EventDetailComponent_div_2_div_93_ng_container_7_Template, 2, 0, "ng-container", 88)(8, EventDetailComponent_div_2_div_93_ng_container_8_Template, 2, 0, "ng-container", 88);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 89);
    \u0275\u0275template(10, EventDetailComponent_div_2_div_93_ng_container_10_Template, 2, 0, "ng-container", 88)(11, EventDetailComponent_div_2_div_93_ng_container_11_Template, 2, 0, "ng-container", 88)(12, EventDetailComponent_div_2_div_93_ng_container_12_Template, 2, 0, "ng-container", 88);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "span", 90);
    \u0275\u0275element(14, "i", 29);
    \u0275\u0275template(15, EventDetailComponent_div_2_div_93_span_15_Template, 2, 0, "span", 88)(16, EventDetailComponent_div_2_div_93_span_16_Template, 2, 0, "span", 88)(17, EventDetailComponent_div_2_div_93_span_17_Template, 2, 0, "span", 88);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 91);
    \u0275\u0275template(19, EventDetailComponent_div_2_div_93_ng_container_19_Template, 27, 1, "ng-container", 88)(20, EventDetailComponent_div_2_div_93_ng_container_20_Template, 33, 15, "ng-container", 88)(21, EventDetailComponent_div_2_div_93_div_21_Template, 8, 3, "div", 92);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", !ctx_r1.event.isRegistered);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.event.isRegistered && !ctx_r1.event.checkInTime);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.event.isRegistered && ctx_r1.event.checkInTime);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", !ctx_r1.event.isRegistered);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.event.isRegistered && !ctx_r1.event.checkInTime);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.event.isRegistered && ctx_r1.event.checkInTime);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(14, _c1, !ctx_r1.event.isRegistered, ctx_r1.event.isRegistered && !ctx_r1.event.checkInTime, ctx_r1.event.isRegistered && !!ctx_r1.event.checkInTime));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(18, _c2, !ctx_r1.event.isRegistered, ctx_r1.event.isRegistered && !ctx_r1.event.checkInTime, ctx_r1.event.isRegistered && !!ctx_r1.event.checkInTime));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.event.isRegistered);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.event.isRegistered && !ctx_r1.event.checkInTime);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.event.isRegistered && ctx_r1.event.checkInTime);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", !ctx_r1.memberScannerOpen);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.memberScannerOpen);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.memberScanResult);
  }
}
function EventDetailComponent_div_2_div_96_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 131)(1, "div", 132)(2, "span", 133);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 134);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 135);
    \u0275\u0275element(7, "div", 136);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", ctx_r1.event.enrolled, " / ", ctx_r1.event.slots, " enrolled");
    \u0275\u0275advance();
    \u0275\u0275classProp("low", ctx_r1.slotsLeft <= 5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx_r1.slotsLeft, " left");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r1.enrollmentPct, "%");
  }
}
function EventDetailComponent_div_2_div_110_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Present your QR at the venue");
    \u0275\u0275elementEnd();
  }
}
function EventDetailComponent_div_2_div_110_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Checked in \u2014 waiting for completion");
    \u0275\u0275elementEnd();
  }
}
function EventDetailComponent_div_2_div_110_span_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Completed \xB7 CPD credited");
    \u0275\u0275elementEnd();
  }
}
function EventDetailComponent_div_2_div_110_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 137)(1, "div", 138);
    \u0275\u0275element(2, "i", 139);
    \u0275\u0275elementStart(3, "div")(4, "strong");
    \u0275\u0275text(5, "You are registered");
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, EventDetailComponent_div_2_div_110_span_6_Template, 2, 0, "span", 88)(7, EventDetailComponent_div_2_div_110_span_7_Template, 2, 0, "span", 88)(8, EventDetailComponent_div_2_div_110_span_8_Template, 2, 0, "span", 88);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", !ctx_r1.event.checkInTime);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.event.checkInTime && !ctx_r1.event.checkOutTime);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.event.checkOutTime);
  }
}
function EventDetailComponent_div_2_button_112_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 140);
    \u0275\u0275listener("click", function EventDetailComponent_div_2_button_112_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.register());
    });
    \u0275\u0275element(1, "i", 29);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.isActionLoading || !!ctx_r1.event.slots && ctx_r1.event.enrolled >= ctx_r1.event.slots);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.isActionLoading ? "bi-arrow-repeat spin" : "bi-calendar-plus-fill");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.isActionLoading ? "Registering\u2026" : "Register Now", " ");
  }
}
function EventDetailComponent_div_2_button_113_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 141);
    \u0275\u0275listener("click", function EventDetailComponent_div_2_button_113_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.showQr = !ctx_r1.showQr);
    });
    \u0275\u0275element(1, "i", 142);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.showQr ? "Hide QR Code" : "Show My QR Code", " ");
  }
}
function EventDetailComponent_div_2_button_114_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 143);
    \u0275\u0275listener("click", function EventDetailComponent_div_2_button_114_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.downloadReceipt());
    });
    \u0275\u0275element(1, "i", 144);
    \u0275\u0275text(2, " Download Receipt ");
    \u0275\u0275elementEnd();
  }
}
function EventDetailComponent_div_2_button_115_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 145);
    \u0275\u0275listener("click", function EventDetailComponent_div_2_button_115_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.unregister());
    });
    \u0275\u0275element(1, "i", 146);
    \u0275\u0275text(2, " Cancel Registration ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.isActionLoading);
  }
}
function EventDetailComponent_div_2_div_116_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 147);
    \u0275\u0275element(1, "i", 148);
    \u0275\u0275text(2, " Registration Closed ");
    \u0275\u0275elementEnd();
  }
}
function EventDetailComponent_div_2_div_117_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 149)(1, "div", 150);
    \u0275\u0275element(2, "img", 151);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 152);
    \u0275\u0275element(4, "i", 120);
    \u0275\u0275text(5, " Show this to the admin at check-in and check-out");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", ctx_r1.qrImageUrl, \u0275\u0275sanitizeUrl);
  }
}
function EventDetailComponent_div_2_div_127_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 69);
    \u0275\u0275element(1, "i", 81);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", ctx_r1.event.cpdUnits, " CPD credit units");
  }
}
function EventDetailComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12)(1, "div", 19)(2, "button", 20);
    \u0275\u0275listener("click", function EventDetailComponent_div_2_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goBack());
    });
    \u0275\u0275element(3, "i", 18);
    \u0275\u0275text(4, " Events ");
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "i", 21);
    \u0275\u0275elementStart(6, "span", 22);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 23);
    \u0275\u0275element(9, "div", 24);
    \u0275\u0275elementStart(10, "div", 25)(11, "div", 26)(12, "span", 27);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 28);
    \u0275\u0275element(15, "i", 29);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "titlecase");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "h1", 30);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 31)(21, "span");
    \u0275\u0275element(22, "i", 32);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "span");
    \u0275\u0275element(25, "i", 33);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "span");
    \u0275\u0275element(28, "i", 34);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(30, "div", 35)(31, "div", 36)(32, "div", 37)(33, "h3", 38);
    \u0275\u0275element(34, "i", 39);
    \u0275\u0275text(35, " About This Event");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "p", 40);
    \u0275\u0275text(37);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "div", 37)(39, "h3", 38);
    \u0275\u0275element(40, "i", 41);
    \u0275\u0275text(41, " Event Details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "div", 42)(43, "div", 43)(44, "div", 44);
    \u0275\u0275element(45, "i", 45);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "div", 46)(47, "label");
    \u0275\u0275text(48, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "span");
    \u0275\u0275text(50);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(51, "div", 43)(52, "div", 44);
    \u0275\u0275element(53, "i", 47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "div", 46)(55, "label");
    \u0275\u0275text(56, "Time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "span");
    \u0275\u0275text(58);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(59, "div", 43)(60, "div", 44);
    \u0275\u0275element(61, "i", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(62, "div", 46)(63, "label");
    \u0275\u0275text(64, "Venue");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(65, "span");
    \u0275\u0275text(66);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(67, "div", 43)(68, "div", 44);
    \u0275\u0275element(69, "i", 48);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(70, "div", 46)(71, "label");
    \u0275\u0275text(72, "Organizer");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(73, "span");
    \u0275\u0275text(74);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(75, "div", 43)(76, "div", 44);
    \u0275\u0275element(77, "i", 49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(78, "div", 46)(79, "label");
    \u0275\u0275text(80, "CPD Units");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(81, "span");
    \u0275\u0275text(82);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(83, "div", 43)(84, "div", 44);
    \u0275\u0275element(85, "i", 50);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(86, "div", 46)(87, "label");
    \u0275\u0275text(88, "Registration Fee");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(89, "span");
    \u0275\u0275text(90);
    \u0275\u0275pipe(91, "number");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275template(92, EventDetailComponent_div_2_div_92_Template, 33, 24, "div", 51)(93, EventDetailComponent_div_2_div_93_Template, 22, 22, "div", 52);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(94, "div", 53)(95, "div", 54);
    \u0275\u0275template(96, EventDetailComponent_div_2_div_96_Template, 8, 7, "div", 55);
    \u0275\u0275elementStart(97, "div", 56)(98, "span", 57);
    \u0275\u0275text(99, "Registration Fee");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(100, "span", 58);
    \u0275\u0275text(101);
    \u0275\u0275pipe(102, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(103, "div", 59);
    \u0275\u0275element(104, "i", 49);
    \u0275\u0275elementStart(105, "span");
    \u0275\u0275text(106, "Earn ");
    \u0275\u0275elementStart(107, "strong");
    \u0275\u0275text(108);
    \u0275\u0275elementEnd();
    \u0275\u0275text(109, " upon completion");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(110, EventDetailComponent_div_2_div_110_Template, 9, 3, "div", 60);
    \u0275\u0275elementStart(111, "div", 61);
    \u0275\u0275template(112, EventDetailComponent_div_2_button_112_Template, 3, 3, "button", 62)(113, EventDetailComponent_div_2_button_113_Template, 3, 1, "button", 63)(114, EventDetailComponent_div_2_button_114_Template, 3, 0, "button", 64)(115, EventDetailComponent_div_2_button_115_Template, 3, 1, "button", 65)(116, EventDetailComponent_div_2_div_116_Template, 3, 0, "div", 66);
    \u0275\u0275elementEnd();
    \u0275\u0275template(117, EventDetailComponent_div_2_div_117_Template, 6, 1, "div", 67);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(118, "div", 68)(119, "div", 69);
    \u0275\u0275element(120, "i", 70);
    \u0275\u0275elementStart(121, "span");
    \u0275\u0275text(122);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(123, "div", 69);
    \u0275\u0275element(124, "i", 71);
    \u0275\u0275elementStart(125, "span");
    \u0275\u0275text(126);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(127, EventDetailComponent_div_2_div_127_Template, 4, 1, "div", 72);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.event.title);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-image", ctx_r1.event.imageUrl ? "url(" + ctx_r1.event.imageUrl + ")" : null);
    \u0275\u0275classProp("hero-has-image", ctx_r1.event.imageUrl);
    \u0275\u0275property("ngClass", "hero-" + ctx_r1.event.type);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.event.typeLabel);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", "sp-" + ctx_r1.event.status);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(50, _c0, ctx_r1.event.status === "upcoming", ctx_r1.event.status === "ongoing", ctx_r1.event.status === "completed"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 44, ctx_r1.event.status), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.event.title);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate3(" ", ctx_r1.event.month, " ", ctx_r1.event.day, ", ", ctx_r1.event.year, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.event.time, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.event.venue, "");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.event.fullDescription || ctx_r1.event.description || "No description provided.");
    \u0275\u0275advance(13);
    \u0275\u0275textInterpolate3("", ctx_r1.event.month, " ", ctx_r1.event.day, ", ", ctx_r1.event.year, "");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.event.time);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.event.venue);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.event.organizer);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1("", ctx_r1.event.cpdUnits, " units");
    \u0275\u0275advance(7);
    \u0275\u0275classProp("free", ctx_r1.event.fee === 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.event.fee === 0 ? "Free" : "\u20B1" + \u0275\u0275pipeBind1(91, 46, ctx_r1.event.fee));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.event.isRegistered);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.event.status !== "completed" && !ctx_r1.event.checkOutTime);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.event.slots);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("free", ctx_r1.event.fee === 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.event.fee === 0 ? "Free" : "\u20B1" + \u0275\u0275pipeBind1(102, 48, ctx_r1.event.fee), " ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("", ctx_r1.event.cpdUnits, " CPD units");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.event.isRegistered);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", !ctx_r1.event.isRegistered && ctx_r1.event.status !== "completed");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.event.isRegistered && !ctx_r1.event.checkOutTime);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.event.receiptGenerated);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.event.isRegistered && !ctx_r1.event.checkInTime);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.event.isRegistered && ctx_r1.event.status === "completed");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.showQr && ctx_r1.event.isRegistered);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.event.typeLabel);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Organized by ", ctx_r1.event.organizer, "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.event.cpdUnits > 0);
  }
}
function EventDetailComponent_span_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 153);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.attendees.length);
  }
}
function EventDetailComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 154)(1, "span", 155);
    \u0275\u0275element(2, "i", 156);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 157);
    \u0275\u0275element(5, "i", 80);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 158);
    \u0275\u0275element(8, "i", 130);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.pendingCount, " registered ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.checkedInCount, " checked in ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.completedCount, " completed ");
  }
}
function EventDetailComponent_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 159);
    \u0275\u0275element(1, "div", 160);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Loading attendees\u2026");
    \u0275\u0275elementEnd()();
  }
}
function EventDetailComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 161);
    \u0275\u0275element(1, "i", 162);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "No registrations yet. Be the first to register!");
    \u0275\u0275elementEnd()();
  }
}
function EventDetailComponent_div_12_div_1_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 172);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const reg_r15 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(reg_r15.email);
  }
}
function EventDetailComponent_div_12_div_1_div_7_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const reg_r15 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \xB7 Out: ", \u0275\u0275pipeBind2(2, 1, reg_r15.check_out_time, "h:mm a"), " ");
  }
}
function EventDetailComponent_div_12_div_1_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 173);
    \u0275\u0275element(1, "i", 33);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "date");
    \u0275\u0275template(4, EventDetailComponent_div_12_div_1_div_7_ng_container_4_Template, 3, 4, "ng-container", 88);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const reg_r15 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" In: ", \u0275\u0275pipeBind2(3, 2, reg_r15.check_in_time, "h:mm a"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", reg_r15.check_out_time);
  }
}
function EventDetailComponent_div_12_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 165)(1, "div", 166);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 167)(4, "div", 168);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, EventDetailComponent_div_12_div_1_div_6_Template, 2, 1, "div", 169)(7, EventDetailComponent_div_12_div_1_div_7_Template, 5, 5, "div", 170);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 171);
    \u0275\u0275element(9, "i", 29);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const reg_r15 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.getAttendeeInitials(reg_r15));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((reg_r15.user_name == null ? null : reg_r15.user_name.trim()) || reg_r15.email);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", reg_r15.user_name == null ? null : reg_r15.user_name.trim());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", reg_r15.check_in_time);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.getAttendeeStatusClass(reg_r15));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(7, _c3, !reg_r15.check_in_time, reg_r15.check_in_time && !reg_r15.check_out_time, !!reg_r15.check_out_time));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getAttendeeStatusLabel(reg_r15), " ");
  }
}
function EventDetailComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 163);
    \u0275\u0275template(1, EventDetailComponent_div_12_div_1_Template, 11, 11, "div", 164);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.attendees);
  }
}
var EventDetailComponent = class _EventDetailComponent {
  route;
  router;
  eventsService;
  api;
  toast;
  tokenService;
  http;
  zone;
  event = null;
  isLoading = true;
  isActionLoading = false;
  notFound = false;
  showQr = false;
  attendees = [];
  isLoadingAttendees = false;
  // ── Scanner state ──
  memberScanner = null;
  memberScannerOpen = false;
  memberScannerActive = false;
  memberScannerStatus = "";
  memberScanResult = null;
  scanMode = "camera";
  isUploadingQr = false;
  lastScanText = "";
  lastScanTime = 0;
  /** iOS Safari requires HTTPS for getUserMedia — use native capture input instead */
  isIOS = typeof navigator !== "undefined" && /iPhone|iPad|iPod/i.test(navigator.userAgent);
  constructor(route, router, eventsService, api, toast, tokenService, http, zone) {
    this.route = route;
    this.router = router;
    this.eventsService = eventsService;
    this.api = api;
    this.toast = toast;
    this.tokenService = tokenService;
    this.http = http;
    this.zone = zone;
  }
  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get("id"));
    if (!id) {
      this.notFound = true;
      this.isLoading = false;
      return;
    }
    this.loadEvent(id);
  }
  ngOnDestroy() {
    this.destroyScanner();
  }
  loadEvent(id) {
    this.eventsService.getById(id).subscribe({
      next: (res) => {
        this.event = this.mapEvent(res.data ?? res);
        this.loadRegistration(id);
        this.loadAttendees(id);
      },
      error: () => {
        this.notFound = true;
        this.isLoading = false;
      }
    });
  }
  loadAttendees(id) {
    this.isLoadingAttendees = true;
    this.api.get(`events/${id}/attendance`).subscribe({
      next: (res) => {
        this.attendees = res.data || [];
        this.isLoadingAttendees = false;
      },
      error: () => {
        this.isLoadingAttendees = false;
      }
    });
  }
  loadRegistration(id) {
    this.api.get("events/user/registrations").subscribe({
      next: (res) => {
        const reg = res.data.find((r) => Number(r.id) === id || Number(r.event_id) === id);
        if (reg && this.event) {
          this.event.isRegistered = true;
          this.event.registrationId = reg.registration_id;
          this.event.checkInTime = reg.check_in_time;
          this.event.checkOutTime = reg.check_out_time;
          this.event.receiptGenerated = !!reg.receipt_generated;
        }
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }
  /** Re-fetch registration state after a scan — does NOT touch isLoading */
  refreshRegistration() {
    if (!this.event)
      return;
    const id = this.event.id;
    this.api.get("events/user/registrations").subscribe({
      next: (res) => {
        const reg = res.data.find((r) => Number(r.id) === id || Number(r.event_id) === id);
        if (reg && this.event) {
          this.event.isRegistered = true;
          this.event.registrationId = reg.registration_id;
          this.event.checkInTime = reg.check_in_time;
          this.event.checkOutTime = reg.check_out_time;
          this.event.receiptGenerated = !!reg.receipt_generated;
        }
      },
      error: () => {
      }
    });
  }
  mapEvent(e) {
    const date = new Date(e.event_date);
    return {
      id: e.id,
      title: e.title,
      description: e.description || "",
      fullDescription: e.full_description || e.description || "",
      type: (e.type || "seminar").toLowerCase(),
      typeLabel: e.type || "Event",
      status: e.status,
      month: date.toLocaleString("en-US", { month: "long" }),
      day: date.getDate(),
      year: date.getFullYear(),
      event_date: e.event_date,
      time: e.event_time || "TBD",
      venue: e.location || "TBD",
      cpdUnits: e.cpd_units || 0,
      fee: e.fee || 0,
      organizer: e.organizer || "PMS",
      enrolled: e.enrolled || 0,
      slots: e.max_slots || 0,
      isRegistered: false,
      eventQrData: e.event_qr_data || null,
      imageUrl: e.image_url || null
    };
  }
  get checkInQrUrl() {
    if (!this.event)
      return "";
    const token = this.event.eventQrData || `EVENT:${this.event.id}`;
    const origin = window.location.origin;
    const url = `${origin}/member/checkin?token=${encodeURIComponent(token)}`;
    return `https://api.qrserver.com/v1/create-qr-code/?size=220x220&ecc=H&data=${encodeURIComponent(url)}`;
  }
  get qrImageUrl() {
    if (!this.event)
      return "";
    const user = this.tokenService.getUser();
    const memberId = user?.id ?? 0;
    return `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(`${memberId}:${this.event.id}`)}`;
  }
  // ── Attendee helpers ──
  getAttendeeInitials(reg) {
    const name = (reg.user_name || reg.email || "??").trim();
    const parts = name.split(" ").filter(Boolean);
    if (parts.length >= 2)
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    return name.substring(0, 2).toUpperCase();
  }
  getAttendeeStatusLabel(reg) {
    if (reg.check_out_time || reg.attendance_status === "completed")
      return "Completed";
    if (reg.check_in_time || reg.attendance_status === "checked_in")
      return "Checked In";
    return "Registered";
  }
  getAttendeeStatusClass(reg) {
    if (reg.check_out_time || reg.attendance_status === "completed")
      return "att-done";
    if (reg.check_in_time || reg.attendance_status === "checked_in")
      return "att-in";
    return "att-registered";
  }
  get checkedInCount() {
    return this.attendees.filter((r) => r.check_in_time && !r.check_out_time).length;
  }
  get completedCount() {
    return this.attendees.filter((r) => !!r.check_out_time).length;
  }
  get pendingCount() {
    return this.attendees.filter((r) => !r.check_in_time).length;
  }
  get enrollmentPct() {
    if (!this.event?.slots)
      return 0;
    return Math.min(100, this.event.enrolled / this.event.slots * 100);
  }
  get slotsLeft() {
    if (!this.event?.slots)
      return 0;
    return Math.max(0, this.event.slots - this.event.enrolled);
  }
  register() {
    if (!this.event || this.isActionLoading)
      return;
    this.isActionLoading = true;
    this.api.post(`events/${this.event.id}/register`, {}).subscribe({
      next: (res) => {
        if (this.event) {
          this.event.isRegistered = true;
          this.event.enrolled++;
          this.event.registrationId = res.data?.id;
        }
        this.toast.show("Successfully registered!", "success");
        this.isActionLoading = false;
      },
      error: (err) => {
        this.toast.show(err.error?.message || "Registration failed", "danger");
        this.isActionLoading = false;
      }
    });
  }
  unregister() {
    if (!this.event || this.isActionLoading)
      return;
    this.isActionLoading = true;
    this.http.delete(`${environment.apiUrl}/events/${this.event.id}/unregister`).subscribe({
      next: () => {
        if (this.event) {
          this.event.isRegistered = false;
          this.event.enrolled--;
          this.event.registrationId = void 0;
          this.event.checkInTime = null;
          this.event.checkOutTime = null;
        }
        this.toast.show("Unregistered successfully", "success");
        this.isActionLoading = false;
      },
      error: (err) => {
        this.toast.show(err.error?.message || "Failed to unregister", "danger");
        this.isActionLoading = false;
      }
    });
  }
  downloadReceipt() {
    if (!this.event)
      return;
    this.http.get(`${environment.apiUrl}/events/${this.event.id}/my-receipt`).subscribe({
      next: (res) => this.openReceiptWindow(res.data),
      error: (err) => this.toast.show(err.error?.message || "Failed to load receipt", "danger")
    });
  }
  openReceiptWindow(r) {
    const win = window.open("", "_blank", "width=700,height=800");
    if (!win)
      return;
    const checkIn = r.checkInTime ? new Date(r.checkInTime).toLocaleString() : "\u2014";
    const checkOut = r.checkOutTime ? new Date(r.checkOutTime).toLocaleString() : "\u2014";
    const evDate = r.eventDate ? new Date(r.eventDate).toLocaleDateString("en-PH", { year: "numeric", month: "long", day: "numeric" }) : "\u2014";
    win.document.write(`<!DOCTYPE html><html><head><title>CPD Receipt</title>
      <style>body{font-family:'Segoe UI',sans-serif;max-width:640px;margin:40px auto;color:#222;}
      .header{text-align:center;border-bottom:2px solid #14362D;padding-bottom:16px;margin-bottom:24px;}
      .header h1{color:#14362D;margin:0;}
      .badge{display:inline-block;background:#14362D;color:#fff;padding:4px 12px;border-radius:20px;font-size:.8rem;margin-top:8px;}
      table{width:100%;border-collapse:collapse;margin:20px 0;}td{padding:10px 12px;border-bottom:1px solid #eee;}
      td:first-child{color:#666;width:45%;}td:last-child{font-weight:600;}
      .cpd-box{background:#f0faf5;border:2px solid #14362D;border-radius:8px;text-align:center;padding:16px;margin:20px 0;}
      .cpd-box .units{font-size:2.5rem;font-weight:800;color:#14362D;}
      .footer{text-align:center;font-size:.8rem;color:#999;margin-top:32px;border-top:1px solid #eee;padding-top:16px;}
      .print-btn{display:block;margin:24px auto;padding:10px 28px;background:#14362D;color:#fff;border:none;border-radius:6px;cursor:pointer;}
      @media print{.print-btn{display:none;}}</style>
    </head><body>
      <div class="header"><h1>Pampanga Medical Society</h1><p>CPD Attendance Receipt</p><span class="badge">${r.receiptNumber}</span></div>
      <table>
        <tr><td>Member Name</td><td>${r.memberName}</td></tr>
        <tr><td>Event</td><td>${r.eventTitle}</td></tr>
        <tr><td>Date</td><td>${evDate}</td></tr>
        <tr><td>Venue</td><td>${r.venue || "\u2014"}</td></tr>
        <tr><td>Check-In</td><td>${checkIn}</td></tr>
        <tr><td>Check-Out</td><td>${checkOut}</td></tr>
      </table>
      <div class="cpd-box"><div class="units">${r.cpdUnits}</div><small>CPD Units Earned</small></div>
      <div class="footer"><p>Receipt No: ${r.receiptNumber} | Generated: ${(/* @__PURE__ */ new Date()).toLocaleString()}</p></div>
      <button class="print-btn" onclick="window.print()">Print / Save as PDF</button>
    </body></html>`);
    win.document.close();
  }
  goBack() {
    this.router.navigate(["/member/events"]);
  }
  // ── QR Scanner ─────────────────────────────────────────────────────────
  openScanner() {
    this.memberScannerOpen = true;
    this.memberScanResult = null;
    this.scanMode = "camera";
    this.memberScannerStatus = "Starting camera\u2026";
    setTimeout(() => this.startScanner(), 50);
  }
  closeScanner() {
    this.destroyScanner();
    this.memberScannerOpen = false;
    this.memberScanResult = null;
    this.isUploadingQr = false;
  }
  setScanMode(mode) {
    if (mode === this.scanMode)
      return;
    this.scanMode = mode;
    this.destroyScanner();
    this.memberScannerStatus = mode === "camera" ? "Starting camera\u2026" : "";
    if (mode === "camera") {
      setTimeout(() => this.startScanner(), 50);
    }
  }
  startScanner() {
    return __async(this, null, function* () {
      if (this.isIOS) {
        this.zone.run(() => {
          this.memberScannerActive = false;
          this.memberScannerStatus = 'Tap "Open Camera" to scan';
        });
        return;
      }
      let el = null;
      for (let i = 0; i < 20; i++) {
        el = document.getElementById("event-detail-qr-reader");
        if (el)
          break;
        yield new Promise((r) => setTimeout(r, 50));
      }
      if (!el) {
        this.zone.run(() => {
          this.memberScannerActive = false;
          this.memberScannerStatus = "Camera could not initialize \u2014 try Upload tab";
        });
        return;
      }
      try {
        el.innerHTML = "";
        this.memberScanner = new Html5Qrcode("event-detail-qr-reader");
        const config = { fps: 15, qrbox: { width: 250, height: 250 } };
        const onScan = (text) => this.zone.run(() => this.onScanText(text));
        try {
          yield this.memberScanner.start({ facingMode: "environment" }, config, onScan, () => {
          });
        } catch {
          yield this.memberScanner.start({ facingMode: "user" }, config, onScan, () => {
          });
        }
        this.zone.run(() => {
          this.memberScannerActive = true;
          this.memberScannerStatus = "Camera live \u2014 point at the event QR code";
        });
      } catch (err) {
        this.zone.run(() => {
          this.memberScannerActive = false;
          this.memberScannerStatus = err?.name === "NotAllowedError" ? "Camera permission denied \u2014 switch to Upload tab" : "No camera found \u2014 switch to Upload tab";
        });
      }
    });
  }
  onQrFileSelected(fileInput) {
    return __async(this, null, function* () {
      const file = fileInput.files?.[0];
      if (!file)
        return;
      this.isUploadingQr = true;
      this.memberScannerStatus = "Reading QR code\u2026";
      if ("BarcodeDetector" in window) {
        try {
          const bd = new window.BarcodeDetector({ formats: ["qr_code"] });
          const bitmap = yield createImageBitmap(file);
          const codes = yield bd.detect(bitmap);
          if (codes.length > 0) {
            this.zone.run(() => {
              this.isUploadingQr = false;
              this.onScanText(codes[0].rawValue);
            });
            fileInput.value = "";
            return;
          }
        } catch {
        }
      }
      const tmpId = "__pms_ed_qr_tmp__";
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
          this.onScanText(text);
        });
      } catch {
        this.zone.run(() => {
          this.isUploadingQr = false;
          this.memberScannerStatus = "Could not read QR code \u2014 try a clearer image.";
          this.toast.show("QR code not found in image", "danger");
        });
      } finally {
        fileInput.value = "";
        document.getElementById(tmpId)?.remove();
      }
    });
  }
  onScanText(text) {
    const now = Date.now();
    if (text === this.lastScanText && now - this.lastScanTime < 4e3)
      return;
    this.lastScanText = text;
    this.lastScanTime = now;
    this.memberScannerStatus = "Processing\u2026";
    this.api.post("events/scan", { qrData: text }).subscribe({
      next: (res) => {
        this.memberScanResult = { action: res.action, cpdUnits: res.cpdUnits || 0 };
        if (this.event) {
          this.event.isRegistered = true;
          if (res.checkInTime)
            this.event.checkInTime = res.checkInTime;
          if (res.checkOutTime)
            this.event.checkOutTime = res.checkOutTime;
          if (res.receiptGenerated)
            this.event.receiptGenerated = true;
        }
        this.destroyScanner();
        this.memberScannerStatus = "";
        this.refreshRegistration();
        const msgs = {
          REGISTERED_AND_CHECKED_IN: "\u2713 Registered & Checked In!",
          CHECK_IN: "\u2713 Checked in successfully!",
          CHECK_OUT: `\u2713 Checked out \u2014 ${res.cpdUnits} CPD units awarded!`
        };
        this.toast.show(msgs[res.action] || "Attendance recorded", "success");
      },
      error: (err) => {
        this.memberScannerStatus = "Camera live \u2014 aim at event QR code";
        this.toast.show(err.error?.message || "QR scan failed", "danger");
      }
    });
  }
  directCheckIn() {
    if (!this.event)
      return;
    const qrData = this.event.eventQrData || `EVENT:${this.event.id}`;
    this.api.post("events/scan", { qrData }).subscribe({
      next: (res) => {
        if (this.event) {
          this.event.isRegistered = true;
          if (res.checkInTime)
            this.event.checkInTime = res.checkInTime;
          if (res.checkOutTime)
            this.event.checkOutTime = res.checkOutTime;
          if (res.receiptGenerated)
            this.event.receiptGenerated = true;
        }
        this.refreshRegistration();
        const msgs = {
          REGISTERED_AND_CHECKED_IN: "\u2713 Registered & Checked In!",
          CHECK_IN: "\u2713 Checked in successfully!",
          CHECK_OUT: `\u2713 Checked out \u2014 ${res.cpdUnits} CPD units awarded!`
        };
        this.toast.show(msgs[res.action] || "Attendance recorded", "success");
        this.closeScanner();
      },
      error: (err) => this.toast.show(err.error?.message || "Check-in failed", "danger")
    });
  }
  saveEventQr() {
    if (!this.event)
      return;
    fetch(this.checkInQrUrl).then((r) => r.blob()).then((blob) => {
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `Event-QR-${this.event.title.replace(/\s+/g, "_")}.png`;
      link.click();
      URL.revokeObjectURL(link.href);
    }).catch(() => this.toast.show("Could not download QR image", "danger"));
  }
  destroyScanner() {
    if (this.memberScanner) {
      this.memberScanner.stop().catch(() => {
      });
      this.memberScanner = null;
    }
    this.memberScannerActive = false;
  }
  static \u0275fac = function EventDetailComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EventDetailComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(EventsService), \u0275\u0275directiveInject(ApiService), \u0275\u0275directiveInject(ToastService), \u0275\u0275directiveInject(TokenService), \u0275\u0275directiveInject(HttpClient), \u0275\u0275directiveInject(NgZone));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EventDetailComponent, selectors: [["app-event-detail"]], decls: 13, vars: 8, consts: [["iosCapture", ""], ["qrFile", ""], ["class", "detail-page", 4, "ngIf"], [1, "registered-members-section"], [1, "rms-header"], [1, "rms-title"], [1, "bi", "bi-people-fill"], ["class", "rms-count", 4, "ngIf"], ["class", "rms-stats", 4, "ngIf"], ["class", "rms-loading", 4, "ngIf"], ["class", "rms-empty", 4, "ngIf"], ["class", "rms-grid", 4, "ngIf"], [1, "detail-page"], [1, "loading-screen"], [1, "spinner"], [1, "not-found"], [1, "bi", "bi-calendar-x"], [1, "btn-back", 3, "click"], [1, "bi", "bi-arrow-left"], [1, "breadcrumb-bar"], [1, "bc-back", 3, "click"], [1, "bi", "bi-chevron-right", "bc-sep"], [1, "bc-current"], [1, "hero-section", 3, "ngClass"], [1, "hero-overlay"], [1, "hero-content"], [1, "hero-badges"], [1, "type-pill"], [1, "status-pill", 3, "ngClass"], [1, "bi", 3, "ngClass"], [1, "hero-title"], [1, "hero-meta"], [1, "bi", "bi-calendar3"], [1, "bi", "bi-clock"], [1, "bi", "bi-geo-alt-fill"], [1, "detail-body"], [1, "detail-main"], [1, "detail-section"], [1, "section-title"], [1, "bi", "bi-info-circle-fill"], [1, "event-desc-full"], [1, "bi", "bi-list-ul"], [1, "details-grid"], [1, "detail-item"], [1, "di-icon"], [1, "bi", "bi-calendar-event-fill"], [1, "di-body"], [1, "bi", "bi-clock-fill"], [1, "bi", "bi-building-fill"], [1, "bi", "bi-mortarboard-fill"], [1, "bi", "bi-cash-stack"], ["class", "detail-section", 4, "ngIf"], ["class", "scanner-card", 4, "ngIf"], [1, "detail-sidebar"], [1, "action-card"], ["class", "enrollment-section", 4, "ngIf"], [1, "fee-display"], [1, "fee-label"], [1, "fee-amount"], [1, "cpd-display"], ["class", "reg-status-chip", 4, "ngIf"], [1, "action-buttons"], ["class", "btn-register-now", 3, "disabled", "click", 4, "ngIf"], ["class", "btn-show-qr", 3, "click", 4, "ngIf"], ["class", "btn-receipt-dl", 3, "click", 4, "ngIf"], ["class", "btn-unregister", 3, "disabled", "click", 4, "ngIf"], ["class", "btn-closed", 4, "ngIf"], ["class", "qr-display", 4, "ngIf"], [1, "quick-info-card"], [1, "qi-row"], [1, "bi", "bi-tag-fill"], [1, "bi", "bi-person-fill"], ["class", "qi-row", 4, "ngIf"], [1, "bi", "bi-person-check-fill"], [1, "attendance-timeline"], [1, "att-step"], [1, "att-dot"], [1, "bi", "bi-bookmark-check-fill"], [1, "att-info"], [1, "att-connector"], [1, "bi", "bi-box-arrow-in-right"], [1, "bi", "bi-award-fill"], [1, "scanner-card"], [1, "sc-header"], [1, "sc-icon"], [1, "bi", "bi-qr-code-scan"], [1, "sc-title-group"], [1, "sc-title"], [4, "ngIf"], [1, "sc-sub"], [1, "sc-status-pill", 3, "ngClass"], [1, "sc-scanner-side"], ["class", "sc-result-banner", 4, "ngIf"], [1, "sc-instructions"], [1, "sc-step"], [1, "sc-step-num"], [1, "sc-open-btn", 3, "click"], [1, "bi", "bi-camera-fill"], ["class", "sc-direct-btn", 3, "click", 4, "ngIf"], [1, "sc-direct-btn", 3, "click"], [1, "bi", "bi-lightning-charge-fill"], [1, "sc-scanner-panel"], [1, "sc-panel-header"], [1, "sc-close-btn", 3, "click"], [1, "bi", "bi-x-lg"], [1, "sc-tabs"], [1, "sc-tab", 3, "click"], [1, "bi", "bi-upload"], [1, "sc-status-bar"], [1, "sc-dot"], [1, "sc-viewport", 3, "hidden"], ["id", "event-detail-qr-reader"], [1, "sc-corners"], [1, "sc-corner", "tl"], [1, "sc-corner", "tr"], [1, "sc-corner", "bl"], [1, "sc-corner", "br"], ["class", "sc-ios-capture", 4, "ngIf"], ["class", "sc-upload-area", 4, "ngIf"], [1, "sc-hint"], [1, "bi", "bi-info-circle"], [1, "sc-ios-capture"], [1, "sc-ios-label"], ["type", "file", "accept", "image/*", "capture", "environment", 2, "display", "none", 3, "change", "disabled"], [1, "sc-ios-hint"], [1, "bi", "bi-apple"], [1, "sc-upload-area"], [1, "sc-upload-label"], ["type", "file", "accept", "image/*", 2, "display", "none", 3, "change", "disabled"], [1, "sc-result-banner"], [1, "bi", "bi-patch-check-fill"], [1, "enrollment-section"], [1, "enroll-numbers"], [1, "enroll-label"], [1, "enroll-left"], [1, "enroll-track"], [1, "enroll-fill"], [1, "reg-status-chip"], [1, "rsc-inner"], [1, "bi", "bi-check-circle-fill"], [1, "btn-register-now", 3, "click", "disabled"], [1, "btn-show-qr", 3, "click"], [1, "bi", "bi-qr-code"], [1, "btn-receipt-dl", 3, "click"], [1, "bi", "bi-file-earmark-check-fill"], [1, "btn-unregister", 3, "click", "disabled"], [1, "bi", "bi-x-circle"], [1, "btn-closed"], [1, "bi", "bi-lock-fill"], [1, "qr-display"], [1, "qr-frame"], ["alt", "My QR Code", "width", "200", "height", "200", 3, "src"], [1, "qr-hint"], [1, "rms-count"], [1, "rms-stats"], [1, "rms-stat", "registered"], [1, "bi", "bi-bookmark-check"], [1, "rms-stat", "checked-in"], [1, "rms-stat", "completed"], [1, "rms-loading"], [1, "rms-spinner"], [1, "rms-empty"], [1, "bi", "bi-person-plus"], [1, "rms-grid"], ["class", "rms-card", 4, "ngFor", "ngForOf"], [1, "rms-card"], [1, "rms-avatar"], [1, "rms-info"], [1, "rms-name"], ["class", "rms-email", 4, "ngIf"], ["class", "rms-time", 4, "ngIf"], [1, "rms-status", 3, "ngClass"], [1, "rms-email"], [1, "rms-time"]], template: function EventDetailComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, EventDetailComponent_div_0_Template, 5, 0, "div", 2)(1, EventDetailComponent_div_1_Template, 10, 0, "div", 2)(2, EventDetailComponent_div_2_Template, 128, 54, "div", 2);
      \u0275\u0275elementStart(3, "div", 3)(4, "div", 4)(5, "h3", 5);
      \u0275\u0275element(6, "i", 6);
      \u0275\u0275text(7, " Registered Members ");
      \u0275\u0275template(8, EventDetailComponent_span_8_Template, 2, 1, "span", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275template(9, EventDetailComponent_div_9_Template, 10, 3, "div", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275template(10, EventDetailComponent_div_10_Template, 4, 0, "div", 9)(11, EventDetailComponent_div_11_Template, 4, 0, "div", 10)(12, EventDetailComponent_div_12_Template, 2, 1, "div", 11);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading && ctx.notFound);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading && !ctx.notFound && ctx.event);
      \u0275\u0275advance(6);
      \u0275\u0275property("ngIf", !ctx.isLoadingAttendees);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.attendees.length > 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isLoadingAttendees);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoadingAttendees && ctx.attendees.length === 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoadingAttendees && ctx.attendees.length > 0);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DecimalPipe, TitleCasePipe, DatePipe, RouterModule], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.10);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.14);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n@keyframes _ngcontent-%COMP%_pageFadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_heroGlow {\n  0% {\n    opacity: 0;\n    transform: scale(0.98) translateY(-10px);\n  }\n  100% {\n    opacity: 1;\n    transform: scale(1) translateY(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_slideUpLight {\n  from {\n    opacity: 0;\n    transform: translateY(30px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@keyframes _ngcontent-%COMP%_pulse {\n  0%, 100% {\n    opacity: 1;\n  }\n  50% {\n    opacity: 0.4;\n  }\n}\n.detail-page[_ngcontent-%COMP%] {\n  width: 100%;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    -apple-system,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n  animation: _ngcontent-%COMP%_pageFadeIn 0.5s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;\n}\n.detail-page[_ngcontent-%COMP%]   .breadcrumb-bar[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_slideUpLight 0.4s ease forwards;\n}\n.detail-page[_ngcontent-%COMP%]   .hero-section[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_heroGlow 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;\n}\n.detail-page[_ngcontent-%COMP%]   .detail-main[_ngcontent-%COMP%]    > *[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_slideUpLight 0.4s ease forwards;\n  animation-delay: calc(0.1s * var(--order, 0));\n}\n.detail-page[_ngcontent-%COMP%]   .detail-section[_ngcontent-%COMP%]:first-child {\n  --order: 1;\n}\n.detail-page[_ngcontent-%COMP%]   .detail-section[_ngcontent-%COMP%]:nth-child(2) {\n  --order: 2;\n}\n.detail-page[_ngcontent-%COMP%]   .detail-section[_ngcontent-%COMP%]:nth-child(3) {\n  --order: 3;\n}\n.detail-page[_ngcontent-%COMP%]   .detail-sidebar[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_slideUpLight 0.45s ease forwards;\n  animation-delay: 0.15s;\n}\n.loading-screen[_ngcontent-%COMP%], \n.not-found[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  min-height: 60vh;\n  gap: 16px;\n  color: var(--text-muted);\n  text-align: center;\n  padding: 24px;\n}\n.loading-screen[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%], \n.not-found[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border: 3px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n.loading-screen[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], \n.not-found[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  margin: 0;\n}\n.loading-screen[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], \n.not-found[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 52px;\n  color: var(--border);\n}\n.loading-screen[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], \n.not-found[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n}\n.btn-back[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  padding: 10px 20px;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-back[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n}\n.breadcrumb-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 16px 32px;\n  background: var(--card);\n  border-bottom: 1px solid var(--border);\n  flex-wrap: wrap;\n}\n@media (max-width: 768px) {\n  .breadcrumb-bar[_ngcontent-%COMP%] {\n    padding: 12px 16px;\n  }\n}\n.bc-back[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  background: none;\n  border: none;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--accent);\n  cursor: pointer;\n  padding: 0;\n  transition: var(--t);\n}\n.bc-back[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 12px;\n}\n.bc-back[_ngcontent-%COMP%]:hover {\n  color: var(--primary);\n  transform: translateX(-2px);\n}\n.bc-sep[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-muted);\n}\n.bc-current[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-medium);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  max-width: 300px;\n}\n@media (max-width: 480px) {\n  .bc-current[_ngcontent-%COMP%] {\n    max-width: 180px;\n  }\n}\n.hero-section[_ngcontent-%COMP%] {\n  position: relative;\n  padding: 56px 32px 48px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary) 0%,\n      var(--accent) 100%);\n  overflow: hidden;\n}\n.hero-section.hero-seminar[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #14362D,\n      #2E7D6B);\n}\n.hero-section.hero-convention[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #7C2D12,\n      #C2410C);\n}\n.hero-section.hero-webinar[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #14532D,\n      #15803D);\n}\n.hero-section.hero-mission[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #4C1D95,\n      #6D28D9);\n}\n.hero-section.hero-workshop[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #78350F,\n      #D97706);\n}\n.hero-section.hero-has-image[_ngcontent-%COMP%] {\n  background-size: cover;\n  background-position: center top;\n  background-repeat: no-repeat;\n}\n.hero-section.hero-has-image[_ngcontent-%COMP%]   .hero-overlay[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      to bottom,\n      rgba(0, 0, 0, 0.55) 0%,\n      rgba(0, 0, 0, 0.7) 100%);\n}\n.hero-section[_ngcontent-%COMP%]::before, \n.hero-section[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.06);\n  pointer-events: none;\n}\n.hero-section[_ngcontent-%COMP%]::before {\n  top: -60px;\n  right: -60px;\n  width: 320px;\n  height: 320px;\n}\n.hero-section[_ngcontent-%COMP%]::after {\n  bottom: -80px;\n  left: -40px;\n  width: 200px;\n  height: 200px;\n  background: rgba(255, 255, 255, 0.04);\n}\n@media (max-width: 768px) {\n  .hero-section[_ngcontent-%COMP%] {\n    padding: 36px 20px 32px;\n  }\n}\n@media (max-width: 480px) {\n  .hero-section[_ngcontent-%COMP%] {\n    padding: 28px 16px 24px;\n  }\n}\n.hero-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  z-index: 0;\n  pointer-events: none;\n}\n.hero-content[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n  max-width: 900px;\n}\n.hero-badges[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  margin-bottom: 16px;\n  flex-wrap: wrap;\n}\n.type-pill[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.2);\n  backdrop-filter: blur(4px);\n  color: white;\n  padding: 4px 12px;\n  border-radius: 30px;\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  border: 1px solid rgba(255, 255, 255, 0.25);\n}\n.status-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 4px 12px;\n  border-radius: 30px;\n  font-size: 11px;\n  font-weight: 800;\n  border: 1px solid rgba(255, 255, 255, 0.25);\n}\n.status-pill.sp-upcoming[_ngcontent-%COMP%] {\n  background: rgba(37, 99, 235, 0.3);\n  color: #BFDBFE;\n}\n.status-pill.sp-ongoing[_ngcontent-%COMP%] {\n  background: rgba(22, 163, 74, 0.3);\n  color: #BBF7D0;\n}\n.status-pill.sp-completed[_ngcontent-%COMP%] {\n  background: rgba(100, 116, 139, 0.3);\n  color: #CBD5E1;\n}\n.hero-title[_ngcontent-%COMP%] {\n  font-size: clamp(22px, 4vw, 36px);\n  font-weight: 900;\n  color: white;\n  margin: 0 0 16px;\n  line-height: 1.2;\n  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);\n}\n.hero-meta[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 20px;\n  flex-wrap: wrap;\n  font-size: 13px;\n  color: rgba(255, 255, 255, 0.85);\n}\n.hero-meta[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.hero-meta[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 13px;\n}\n@media (max-width: 480px) {\n  .hero-meta[_ngcontent-%COMP%] {\n    gap: 12px;\n    font-size: 12px;\n  }\n}\n.detail-body[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 360px;\n  gap: 24px;\n  padding: 28px 32px;\n  align-items: start;\n}\n@media (max-width: 1024px) {\n  .detail-body[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 20px;\n  }\n}\n@media (max-width: 768px) {\n  .detail-body[_ngcontent-%COMP%] {\n    padding: 20px 16px;\n  }\n}\n@media (max-width: 480px) {\n  .detail-body[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.detail-main[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.detail-section[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 24px;\n  box-shadow: var(--shadow-sm);\n  transition: transform 0.25s ease, box-shadow 0.3s ease;\n}\n.detail-section[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n}\n@media (max-width: 480px) {\n  .detail-section[_ngcontent-%COMP%] {\n    padding: 18px;\n  }\n}\n.section-title[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 16px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.section-title[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 16px;\n}\n.event-desc-full[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-medium);\n  line-height: 1.75;\n  margin: 0;\n}\n.details-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));\n  gap: 14px;\n}\n@media (max-width: 600px) {\n  .details-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.detail-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n}\n.detail-item[_ngcontent-%COMP%]   .di-icon[_ngcontent-%COMP%] {\n  width: 38px;\n  height: 38px;\n  background: var(--accent-light);\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 16px;\n  color: var(--primary);\n  flex-shrink: 0;\n  transition: transform 0.2s;\n}\n.detail-item[_ngcontent-%COMP%]   .di-body[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 10px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n  margin-bottom: 2px;\n}\n.detail-item[_ngcontent-%COMP%]   .di-body[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-dark);\n}\n.detail-item[_ngcontent-%COMP%]   .di-body[_ngcontent-%COMP%]   span.free[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.detail-item[_ngcontent-%COMP%]:hover   .di-icon[_ngcontent-%COMP%] {\n  transform: scale(1.02);\n  background: rgba(46, 125, 107, 0.15);\n}\n.attendance-timeline[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0;\n}\n@media (max-width: 600px) {\n  .attendance-timeline[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n}\n.att-step[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  min-width: 110px;\n  flex: 1;\n}\n.att-step[_ngcontent-%COMP%]   .att-dot[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border-radius: 50%;\n  background: var(--border);\n  border: 3px solid var(--border);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 18px;\n  color: var(--text-muted);\n  margin-bottom: 8px;\n  transition: var(--t);\n}\n.att-step[_ngcontent-%COMP%]   .att-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 2px;\n}\n.att-step[_ngcontent-%COMP%]   .att-info[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-medium);\n  line-height: 1.4;\n}\n.att-step.done[_ngcontent-%COMP%]   .att-dot[_ngcontent-%COMP%] {\n  background: var(--success);\n  border-color: var(--success);\n  color: white;\n}\n.att-step.active[_ngcontent-%COMP%]   .att-dot[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--accent);\n}\n.att-step.pending[_ngcontent-%COMP%]   .att-dot[_ngcontent-%COMP%] {\n  background: #FEF9C3;\n  border-color: #FDE68A;\n  color: #92400E;\n}\n.att-connector[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 3px;\n  background: var(--border);\n  margin-top: 20px;\n  border-radius: 2px;\n  transition: var(--t);\n}\n.att-connector.done[_ngcontent-%COMP%] {\n  background: var(--success);\n}\n@media (max-width: 600px) {\n  .att-connector[_ngcontent-%COMP%] {\n    width: 3px;\n    height: 20px;\n    margin: 0 0 0 20px;\n  }\n}\n.detail-sidebar[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  position: sticky;\n  top: 24px;\n}\n@media (max-width: 1024px) {\n  .detail-sidebar[_ngcontent-%COMP%] {\n    position: static;\n  }\n}\n.action-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 22px;\n  box-shadow: var(--shadow-sm);\n  transition: transform 0.25s, box-shadow 0.3s;\n}\n.action-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n}\n@media (max-width: 480px) {\n  .action-card[_ngcontent-%COMP%] {\n    padding: 18px;\n  }\n}\n.enrollment-section[_ngcontent-%COMP%]   .enroll-numbers[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  font-size: 12px;\n  margin-bottom: 6px;\n}\n.enrollment-section[_ngcontent-%COMP%]   .enroll-numbers[_ngcontent-%COMP%]   .enroll-label[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.enrollment-section[_ngcontent-%COMP%]   .enroll-numbers[_ngcontent-%COMP%]   .enroll-left[_ngcontent-%COMP%] {\n  font-weight: 800;\n  color: var(--success);\n}\n.enrollment-section[_ngcontent-%COMP%]   .enroll-numbers[_ngcontent-%COMP%]   .enroll-left.low[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.enrollment-section[_ngcontent-%COMP%]   .enroll-track[_ngcontent-%COMP%] {\n  height: 6px;\n  background: var(--border);\n  border-radius: 30px;\n  overflow: hidden;\n}\n.enrollment-section[_ngcontent-%COMP%]   .enroll-track[_ngcontent-%COMP%]   .enroll-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 30px;\n  transition: width 0.4s ease;\n}\n.fee-display[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 12px 14px;\n  background: var(--bg);\n  border-radius: var(--r);\n}\n.fee-display[_ngcontent-%COMP%]   .fee-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--text-medium);\n}\n.fee-display[_ngcontent-%COMP%]   .fee-amount[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.fee-display[_ngcontent-%COMP%]   .fee-amount.free[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.cpd-display[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.cpd-display[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 16px;\n}\n.cpd-display[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--primary);\n  font-weight: 800;\n}\n.reg-status-chip[_ngcontent-%COMP%]   .rsc-inner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  background: var(--accent-light);\n  border: 1px solid rgba(46, 125, 107, 0.2);\n  border-radius: var(--r);\n  padding: 12px 14px;\n}\n.reg-status-chip[_ngcontent-%COMP%]   .rsc-inner[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 20px;\n  color: var(--success);\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.reg-status-chip[_ngcontent-%COMP%]   .rsc-inner[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.reg-status-chip[_ngcontent-%COMP%]   .rsc-inner[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin-top: 2px;\n  display: block;\n}\n.action-buttons[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.btn-register-now[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 14px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: var(--r);\n  font-size: 14px;\n  font-weight: 800;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  transition: var(--t);\n  box-shadow: 0 4px 12px rgba(20, 54, 45, 0.25);\n}\n.btn-register-now[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: 0 6px 16px rgba(20, 54, 45, 0.3);\n}\n.btn-register-now[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.btn-register-now[_ngcontent-%COMP%]   .spin[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n.btn-show-qr[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 12px;\n  background: var(--accent-light);\n  color: var(--primary);\n  border: 1px solid rgba(46, 125, 107, 0.2);\n  border-radius: var(--r);\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  transition: var(--t);\n}\n.btn-show-qr[_ngcontent-%COMP%]:hover {\n  background: rgba(46, 125, 107, 0.15);\n  transform: scale(1.01);\n}\n.btn-receipt-dl[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 12px;\n  background: #F0FDF4;\n  color: #166534;\n  border: 1px solid #BBF7D0;\n  border-radius: var(--r);\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  transition: var(--t);\n}\n.btn-receipt-dl[_ngcontent-%COMP%]:hover {\n  background: #DCFCE7;\n  transform: translateY(-1px);\n}\n.btn-unregister[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 10px;\n  background: none;\n  color: var(--text-medium);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  font-size: 12px;\n  font-weight: 700;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  transition: var(--t);\n}\n.btn-unregister[_ngcontent-%COMP%]:hover {\n  color: var(--danger);\n  border-color: var(--danger);\n  background: #FEF2F2;\n  transform: translateY(-1px);\n}\n.btn-closed[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 12px;\n  background: #F8FAFC;\n  color: #94A3B8;\n  border-radius: var(--r);\n  font-size: 13px;\n  font-weight: 700;\n  border: 1px solid var(--border);\n}\n.qr-display[_ngcontent-%COMP%] {\n  text-align: center;\n  padding-top: 8px;\n  border-top: 1px solid var(--border);\n  animation: _ngcontent-%COMP%_slideUpLight 0.3s ease;\n}\n.qr-display[_ngcontent-%COMP%]   .qr-frame[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 10px;\n  border: 2px solid var(--border);\n  border-radius: 12px;\n  background: white;\n  margin-bottom: 8px;\n  box-shadow: var(--shadow-sm);\n}\n.qr-display[_ngcontent-%COMP%]   .qr-frame[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  display: block;\n  border-radius: 6px;\n  max-width: 100%;\n  height: auto;\n}\n.qr-display[_ngcontent-%COMP%]   .qr-hint[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n}\n.qr-display[_ngcontent-%COMP%]   .qr-hint[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  margin-right: 4px;\n}\n.quick-info-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 18px 22px;\n  box-shadow: var(--shadow-sm);\n  transition: transform 0.2s, box-shadow 0.2s;\n}\n.quick-info-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n}\n@media (max-width: 480px) {\n  .quick-info-card[_ngcontent-%COMP%] {\n    padding: 14px 18px;\n  }\n}\n.qi-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.qi-row[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 15px;\n  width: 18px;\n  text-align: center;\n  flex-shrink: 0;\n}\n.registered-members-section[_ngcontent-%COMP%] {\n  margin: 0 32px 40px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 28px;\n  box-shadow: var(--shadow-sm);\n  animation: _ngcontent-%COMP%_slideUpLight 0.5s ease forwards;\n  animation-delay: 0.2s;\n  opacity: 0;\n  animation-fill-mode: forwards;\n}\n@media (max-width: 768px) {\n  .registered-members-section[_ngcontent-%COMP%] {\n    margin: 0 16px 28px;\n    padding: 20px;\n  }\n}\n@media (max-width: 480px) {\n  .registered-members-section[_ngcontent-%COMP%] {\n    margin: 0 12px 20px;\n    padding: 16px;\n  }\n}\n.rms-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 12px;\n  margin-bottom: 20px;\n  padding-bottom: 16px;\n  border-bottom: 1px solid var(--border);\n}\n.rms-title[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--text-dark);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n}\n.rms-title[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 18px;\n}\n.rms-count[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--primary);\n  color: white;\n  font-size: 11px;\n  font-weight: 800;\n  border-radius: 20px;\n  min-width: 24px;\n  height: 24px;\n  padding: 0 7px;\n  margin-left: 4px;\n}\n.rms-stats[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.rms-stat[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 11px;\n  font-weight: 800;\n  padding: 4px 10px;\n  border-radius: 20px;\n  border: 1px solid transparent;\n}\n.rms-stat[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 11px;\n}\n.rms-stat.registered[_ngcontent-%COMP%] {\n  background: #EFF6FF;\n  color: #2563EB;\n  border-color: #BFDBFE;\n}\n.rms-stat.checked-in[_ngcontent-%COMP%] {\n  background: #FFF7ED;\n  color: #C2410C;\n  border-color: #FDBA74;\n}\n.rms-stat.completed[_ngcontent-%COMP%] {\n  background: #F0FDF4;\n  color: var(--success);\n  border-color: #BBF7D0;\n}\n.rms-loading[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n  padding: 40px 0;\n  color: var(--text-muted);\n  font-size: 13px;\n  font-weight: 500;\n}\n.rms-spinner[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  border: 2px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.7s linear infinite;\n}\n.rms-empty[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  padding: 48px 0;\n  color: var(--text-muted);\n  text-align: center;\n}\n.rms-empty[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 40px;\n  opacity: 0.5;\n}\n.rms-empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  margin: 0;\n}\n.rms-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));\n  gap: 12px;\n}\n@media (max-width: 600px) {\n  .rms-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.rms-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 16px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  transition:\n    transform 0.2s,\n    box-shadow 0.2s,\n    border-color 0.2s;\n}\n.rms-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-sm);\n  border-color: rgba(46, 125, 107, 0.2);\n}\n.rms-avatar[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  font-size: 14px;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.rms-info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.rms-name[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-dark);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.rms-email[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-muted);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  margin-top: 1px;\n}\n.rms-time[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 600;\n  color: var(--accent);\n  margin-top: 3px;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.rms-time[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 10px;\n}\n.rms-status[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 10px;\n  font-weight: 800;\n  padding: 4px 9px;\n  border-radius: 20px;\n  border: 1px solid transparent;\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.rms-status[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 10px;\n}\n.rms-status.att-registered[_ngcontent-%COMP%] {\n  background: #EFF6FF;\n  color: #2563EB;\n  border-color: #BFDBFE;\n}\n.rms-status.att-in[_ngcontent-%COMP%] {\n  background: #FFF7ED;\n  color: #C2410C;\n  border-color: #FDBA74;\n}\n.rms-status.att-done[_ngcontent-%COMP%] {\n  background: #F0FDF4;\n  color: var(--success);\n  border-color: #BBF7D0;\n}\n.scanner-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-xl);\n  box-shadow: var(--shadow-sm);\n  overflow: hidden;\n  margin-top: 1.5rem;\n  transition: box-shadow 0.3s ease;\n}\n.scanner-card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.sc-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 14px;\n  padding: 20px 24px 16px;\n  border-bottom: 1px solid var(--border);\n  flex-wrap: wrap;\n}\n@media (max-width: 600px) {\n  .sc-header[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.sc-icon[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  background: var(--accent-light);\n  border-radius: var(--r);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.3rem;\n  color: var(--accent);\n  flex-shrink: 0;\n}\n.sc-title-group[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.sc-title[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 4px;\n}\n.sc-sub[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n}\n.sc-status-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 5px 12px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 800;\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.sc-status-pill.pill-pending[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: var(--warning);\n}\n.sc-status-pill.pill-registered[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  color: var(--accent);\n}\n.sc-status-pill.pill-checkin[_ngcontent-%COMP%] {\n  background: #EFF6FF;\n  color: #2563EB;\n}\n.sc-status-pill[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 10px;\n}\n.sc-scanner-side[_ngcontent-%COMP%] {\n  padding: 24px;\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n}\n@media (max-width: 640px) {\n  .sc-scanner-side[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.sc-instructions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  margin-bottom: 4px;\n}\n.sc-step[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.sc-step-num[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  background: var(--accent-light);\n  color: var(--accent);\n  font-size: 11px;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.sc-open-btn[_ngcontent-%COMP%], \n.sc-direct-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 10px 20px;\n  border-radius: var(--r);\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  border: none;\n  width: auto;\n  align-self: flex-start;\n}\n.sc-open-btn[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);\n}\n.sc-open-btn[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n}\n.sc-direct-btn[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  color: var(--accent);\n  border: 1px solid rgba(46, 125, 107, 0.2);\n}\n.sc-direct-btn[_ngcontent-%COMP%]:hover {\n  background: #d0ede6;\n  border-color: var(--accent);\n  transform: translateY(-1px);\n}\n@media (max-width: 480px) {\n  .sc-open-btn[_ngcontent-%COMP%], \n   .sc-direct-btn[_ngcontent-%COMP%] {\n    width: 100%;\n    justify-content: center;\n  }\n}\n.sc-scanner-panel[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  animation: _ngcontent-%COMP%_slideUpLight 0.25s ease forwards;\n}\n.sc-panel-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 16px;\n  background: var(--primary);\n  color: white;\n  font-size: 13px;\n  font-weight: 800;\n}\n.sc-panel-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:first-child {\n  font-size: 16px;\n}\n.sc-panel-header[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.sc-close-btn[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.15);\n  border: none;\n  color: white;\n  width: 28px;\n  height: 28px;\n  border-radius: 6px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: background 0.2s;\n}\n.sc-close-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.25);\n}\n.sc-tabs[_ngcontent-%COMP%] {\n  display: flex;\n  border-bottom: 1px solid var(--border);\n  background: var(--card);\n}\n.sc-tab[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 9px;\n  background: none;\n  border: none;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--text-medium);\n  cursor: pointer;\n  transition: all 0.2s;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n}\n.sc-tab.active[_ngcontent-%COMP%] {\n  color: var(--accent);\n  background: var(--accent-light);\n  border-bottom: 2px solid var(--accent);\n}\n.sc-tab[_ngcontent-%COMP%]:not(.active):hover {\n  background: var(--border);\n  color: var(--text-dark);\n}\n.sc-status-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 8px 12px;\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--text-medium);\n  background: var(--card);\n  border-bottom: 1px solid var(--border);\n}\n.sc-dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: var(--border);\n  flex-shrink: 0;\n}\n.sc-dot.dot-live[_ngcontent-%COMP%] {\n  background: var(--success);\n  animation: _ngcontent-%COMP%_pulse 1.5s ease infinite;\n}\n.sc-dot.dot-off[_ngcontent-%COMP%] {\n  background: #9CA3AF;\n}\n.sc-viewport[_ngcontent-%COMP%] {\n  position: relative;\n  background: #000;\n  width: 100%;\n  height: 360px;\n  max-height: 360px;\n  overflow: hidden;\n  border-radius: 0;\n}\n.sc-viewport[hidden][_ngcontent-%COMP%] {\n  display: none !important;\n}\n.sc-viewport[_ngcontent-%COMP%]   #event-detail-qr-reader[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.sc-viewport[_ngcontent-%COMP%]   #event-detail-qr-reader[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  display: none !important;\n}\n.sc-viewport[_ngcontent-%COMP%]   #event-detail-qr-reader[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%]:first-of-type {\n  display: block !important;\n  position: absolute !important;\n  inset: 0 !important;\n  width: 100% !important;\n  height: 100% !important;\n}\n.sc-viewport[_ngcontent-%COMP%]   #event-detail-qr-reader[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%]:first-of-type    > div[_ngcontent-%COMP%] {\n  display: none !important;\n}\n.sc-viewport[_ngcontent-%COMP%]   #event-detail-qr-reader[_ngcontent-%COMP%]   video[_ngcontent-%COMP%] {\n  width: 100% !important;\n  height: 100% !important;\n  object-fit: cover !important;\n  display: block !important;\n  position: absolute;\n  inset: 0;\n}\n.sc-corners[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  z-index: 2;\n}\n.sc-corners[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  width: 220px;\n  height: 220px;\n  top: calc(50% - 110px);\n  left: calc(50% - 110px);\n  box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.45);\n  border-radius: 4px;\n  pointer-events: none;\n}\n.sc-corner[_ngcontent-%COMP%] {\n  position: absolute;\n  width: 24px;\n  height: 24px;\n  border-color: var(--accent);\n  border-style: solid;\n  border-width: 0;\n}\n.sc-corner.tl[_ngcontent-%COMP%] {\n  top: calc(50% - 110px);\n  left: calc(50% - 110px);\n  border-top-width: 3px;\n  border-left-width: 3px;\n  border-radius: 2px 0 0 0;\n}\n.sc-corner.tr[_ngcontent-%COMP%] {\n  top: calc(50% - 110px);\n  right: calc(50% - 110px);\n  border-top-width: 3px;\n  border-right-width: 3px;\n  border-radius: 0 2px 0 0;\n}\n.sc-corner.bl[_ngcontent-%COMP%] {\n  bottom: calc(50% - 110px);\n  left: calc(50% - 110px);\n  border-bottom-width: 3px;\n  border-left-width: 3px;\n  border-radius: 0 0 0 2px;\n}\n.sc-corner.br[_ngcontent-%COMP%] {\n  bottom: calc(50% - 110px);\n  right: calc(50% - 110px);\n  border-bottom-width: 3px;\n  border-right-width: 3px;\n  border-radius: 0 0 2px 0;\n}\n.sc-ios-capture[_ngcontent-%COMP%] {\n  padding: 20px 16px 12px;\n  background: var(--card);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 14px;\n}\n.sc-ios-label[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 28px 24px;\n  background: var(--accent-light);\n  border: 2px solid var(--accent);\n  border-radius: var(--r-xl);\n  cursor: pointer;\n  transition: all 0.2s;\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--primary);\n  text-align: center;\n}\n.sc-ios-label[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  color: var(--accent);\n}\n.sc-ios-label.uploading[_ngcontent-%COMP%] {\n  opacity: 0.7;\n  cursor: wait;\n}\n.sc-ios-label[_ngcontent-%COMP%]:active {\n  transform: scale(0.97);\n}\n.sc-ios-hint[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n  text-align: center;\n  margin: 0;\n}\n.sc-ios-hint[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 4px;\n}\n.sc-upload-area[_ngcontent-%COMP%] {\n  padding: 16px;\n  background: var(--card);\n}\n.sc-upload-label[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  padding: 24px;\n  border: 2px dashed var(--border);\n  border-radius: var(--r);\n  cursor: pointer;\n  transition: all 0.2s;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-medium);\n  text-align: center;\n}\n.sc-upload-label[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  color: var(--accent);\n}\n.sc-upload-label.uploading[_ngcontent-%COMP%] {\n  opacity: 0.7;\n  cursor: wait;\n}\n.sc-upload-label[_ngcontent-%COMP%]:not(.uploading):hover {\n  border-color: var(--accent);\n  background: var(--accent-light);\n}\n.sc-spin[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n  display: inline-block;\n}\n.sc-hint[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-medium);\n  background: var(--card);\n  margin: 0;\n  border-top: 1px solid var(--border);\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.sc-hint[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--accent);\n}\n.sc-result-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 16px;\n  background: #F0FDF4;\n  border: 1px solid #BBF7D0;\n  border-radius: var(--r);\n  color: var(--success);\n  margin-top: 8px;\n}\n.sc-result-banner[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  flex-shrink: 0;\n}\n.sc-result-banner[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.sc-result-banner[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 800;\n}\n.sc-result-banner[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 11px;\n  opacity: 0.85;\n}\n@media (max-width: 768px) {\n  .sc-viewport[_ngcontent-%COMP%] {\n    height: 280px;\n    max-height: 280px;\n  }\n}\n@media (max-width: 480px) {\n  .sc-viewport[_ngcontent-%COMP%] {\n    height: 200px;\n    max-height: 200px;\n  }\n  .sc-corner[_ngcontent-%COMP%] {\n    width: 14px;\n    height: 14px;\n    border-width: 2px;\n  }\n  .sc-panel-header[_ngcontent-%COMP%] {\n    padding: 10px 14px;\n  }\n  .sc-tab[_ngcontent-%COMP%] {\n    font-size: 11px;\n    padding: 8px;\n  }\n}\n/*# sourceMappingURL=event-detail.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EventDetailComponent, [{
    type: Component,
    args: [{ selector: "app-event-detail", standalone: true, imports: [CommonModule, RouterModule], template: `<!-- Loading -->
<div class="detail-page" *ngIf="isLoading">
  <div class="loading-screen">
    <div class="spinner"></div>
    <p>Loading event\u2026</p>
  </div>
</div>

<!-- Not Found -->
<div class="detail-page" *ngIf="!isLoading && notFound">
  <div class="not-found">
    <i class="bi bi-calendar-x"></i>
    <h2>Event Not Found</h2>
    <p>This event may have been removed or the link is invalid.</p>
    <button class="btn-back" (click)="goBack()"><i class="bi bi-arrow-left"></i> Back to Events</button>
  </div>
</div>

<!-- Event Detail -->
<div class="detail-page" *ngIf="!isLoading && !notFound && event">

  <!-- Breadcrumb -->
  <div class="breadcrumb-bar">
    <button class="bc-back" (click)="goBack()">
      <i class="bi bi-arrow-left"></i> Events
    </button>
    <i class="bi bi-chevron-right bc-sep"></i>
    <span class="bc-current">{{ event.title }}</span>
  </div>

  <!-- Hero Section -->
  <div class="hero-section" [ngClass]="'hero-' + event.type"
       [class.hero-has-image]="event.imageUrl"
       [style.backgroundImage]="event.imageUrl ? 'url(' + event.imageUrl + ')' : null">
    <div class="hero-overlay"></div>
    <div class="hero-content">
      <div class="hero-badges">
        <span class="type-pill">{{ event.typeLabel }}</span>
        <span class="status-pill" [ngClass]="'sp-' + event.status">
          <i class="bi" [ngClass]="{
            'bi-clock-fill': event.status === 'upcoming',
            'bi-play-circle-fill': event.status === 'ongoing',
            'bi-patch-check-fill': event.status === 'completed'
          }"></i>
          {{ event.status | titlecase }}
        </span>
      </div>
      <h1 class="hero-title">{{ event.title }}</h1>
      <div class="hero-meta">
        <span><i class="bi bi-calendar3"></i> {{ event.month }} {{ event.day }}, {{ event.year }}</span>
        <span><i class="bi bi-clock"></i> {{ event.time }}</span>
        <span><i class="bi bi-geo-alt-fill"></i> {{ event.venue }}</span>
      </div>
    </div>
  </div>

  <!-- Main Body -->
  <div class="detail-body">

    <!-- Left: Info Sections -->
    <div class="detail-main">

      <!-- About -->
      <div class="detail-section">
        <h3 class="section-title"><i class="bi bi-info-circle-fill"></i> About This Event</h3>
        <p class="event-desc-full">{{ event.fullDescription || event.description || 'No description provided.' }}</p>
      </div>

      <!-- Details Grid -->
      <div class="detail-section">
        <h3 class="section-title"><i class="bi bi-list-ul"></i> Event Details</h3>
        <div class="details-grid">
          <div class="detail-item">
            <div class="di-icon"><i class="bi bi-calendar-event-fill"></i></div>
            <div class="di-body">
              <label>Date</label>
              <span>{{ event.month }} {{ event.day }}, {{ event.year }}</span>
            </div>
          </div>
          <div class="detail-item">
            <div class="di-icon"><i class="bi bi-clock-fill"></i></div>
            <div class="di-body">
              <label>Time</label>
              <span>{{ event.time }}</span>
            </div>
          </div>
          <div class="detail-item">
            <div class="di-icon"><i class="bi bi-geo-alt-fill"></i></div>
            <div class="di-body">
              <label>Venue</label>
              <span>{{ event.venue }}</span>
            </div>
          </div>
          <div class="detail-item">
            <div class="di-icon"><i class="bi bi-building-fill"></i></div>
            <div class="di-body">
              <label>Organizer</label>
              <span>{{ event.organizer }}</span>
            </div>
          </div>
          <div class="detail-item">
            <div class="di-icon"><i class="bi bi-mortarboard-fill"></i></div>
            <div class="di-body">
              <label>CPD Units</label>
              <span>{{ event.cpdUnits }} units</span>
            </div>
          </div>
          <div class="detail-item">
            <div class="di-icon"><i class="bi bi-cash-stack"></i></div>
            <div class="di-body">
              <label>Registration Fee</label>
              <span [class.free]="event.fee === 0">{{ event.fee === 0 ? 'Free' : '\u20B1' + (event.fee | number) }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Attendance Status (if registered) -->
      <div class="detail-section" *ngIf="event.isRegistered">
        <h3 class="section-title"><i class="bi bi-person-check-fill"></i> Your Attendance</h3>
        <div class="attendance-timeline">
          <div class="att-step" [class.done]="event.isRegistered" [class.active]="event.isRegistered">
            <div class="att-dot"><i class="bi bi-bookmark-check-fill"></i></div>
            <div class="att-info">
              <strong>Registered</strong>
              <span>Confirmation complete</span>
            </div>
          </div>
          <div class="att-connector" [class.done]="!!event.checkInTime"></div>
          <div class="att-step" [class.done]="!!event.checkInTime" [class.pending]="!event.checkInTime">
            <div class="att-dot"><i class="bi bi-box-arrow-in-right"></i></div>
            <div class="att-info">
              <strong>Check-In</strong>
              <span>{{ event.checkInTime ? (event.checkInTime | date:'h:mm a, MMM d') : 'Pending \u2014 show QR to admin' }}</span>
            </div>
          </div>
          <div class="att-connector" [class.done]="!!event.checkOutTime"></div>
          <div class="att-step" [class.done]="!!event.checkOutTime" [class.pending]="!event.checkOutTime">
            <div class="att-dot"><i class="bi bi-award-fill"></i></div>
            <div class="att-info">
              <strong>Check-Out + CPD</strong>
              <span>{{ event.checkOutTime ? (event.checkOutTime | date:'h:mm a, MMM d') + ' \xB7 ' + event.cpdUnits + ' units credited' : 'Pending' }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- QR Scanner Card -->
      <div class="scanner-card" *ngIf="event.status !== 'completed' && !event.checkOutTime">
        <div class="sc-header">
          <div class="sc-icon"><i class="bi bi-qr-code-scan"></i></div>
          <div class="sc-title-group">
            <h3 class="sc-title">
              <ng-container *ngIf="!event.isRegistered">Scan to Register &amp; Check In</ng-container>
              <ng-container *ngIf="event.isRegistered && !event.checkInTime">Scan to Check In</ng-container>
              <ng-container *ngIf="event.isRegistered && event.checkInTime">Scan to Check Out</ng-container>
            </h3>
            <p class="sc-sub">
              <ng-container *ngIf="!event.isRegistered">Scan the venue QR code or use your in-app camera</ng-container>
              <ng-container *ngIf="event.isRegistered && !event.checkInTime">Scan the QR at the venue entrance</ng-container>
              <ng-container *ngIf="event.isRegistered && event.checkInTime">Scan the QR when leaving the venue</ng-container>
            </p>
          </div>
          <span class="sc-status-pill" [ngClass]="{
            'pill-pending':    !event.isRegistered,
            'pill-registered': event.isRegistered && !event.checkInTime,
            'pill-checkin':    event.isRegistered && !!event.checkInTime
          }">
            <i class="bi" [ngClass]="{
              'bi-person-plus-fill':      !event.isRegistered,
              'bi-bookmark-check-fill':   event.isRegistered && !event.checkInTime,
              'bi-box-arrow-in-right':    event.isRegistered && !!event.checkInTime
            }"></i>
            <span *ngIf="!event.isRegistered">Not Registered</span>
            <span *ngIf="event.isRegistered && !event.checkInTime">Registered</span>
            <span *ngIf="event.isRegistered && event.checkInTime">Checked In</span>
          </span>
        </div>



          <!-- Scanner side -->
          <div class="sc-scanner-side">

            <!-- Buttons (scanner not open) -->
            <ng-container *ngIf="!memberScannerOpen">
              <div class="sc-instructions">
                <div class="sc-step"><span class="sc-step-num">1</span><span>Tap <strong>Scan QR</strong> and allow camera</span></div>
                <div class="sc-step"><span class="sc-step-num">2</span><span>Point at the <strong>Event QR</strong> code</span></div>
                <div class="sc-step"><span class="sc-step-num">3</span><span>Attendance recorded instantly</span></div>
              </div>
              <button class="sc-open-btn" (click)="openScanner()">
                <i class="bi bi-camera-fill"></i> Scan QR
              </button>
              <button class="sc-direct-btn" *ngIf="event.isRegistered" (click)="directCheckIn()">
                <i class="bi bi-lightning-charge-fill"></i>
                <span *ngIf="!event.checkInTime">Check In Directly</span>
                <span *ngIf="event.checkInTime">Check Out Directly</span>
              </button>
            </ng-container>

            <!-- Scanner open -->
            <ng-container *ngIf="memberScannerOpen">
              <div class="sc-scanner-panel">
                <div class="sc-panel-header">
                  <i class="bi bi-qr-code-scan"></i>
                  <span>Scan Event QR</span>
                  <button class="sc-close-btn" (click)="closeScanner()"><i class="bi bi-x-lg"></i></button>
                </div>

                <div class="sc-tabs">
                  <button class="sc-tab" [class.active]="scanMode === 'camera'" (click)="setScanMode('camera')">
                    <i class="bi bi-camera-fill"></i> Camera
                  </button>
                  <button class="sc-tab" [class.active]="scanMode === 'upload'" (click)="setScanMode('upload')">
                    <i class="bi bi-upload"></i> Upload
                  </button>
                </div>

                <div class="sc-status-bar">
                  <div class="sc-dot" [class.dot-live]="memberScannerActive && scanMode === 'camera'"
                                      [class.dot-off]="!memberScannerActive || scanMode === 'upload'"></div>
                  <span>{{ memberScannerStatus || 'Ready' }}</span>
                </div>

                <!-- Streaming camera (non-iOS only) -->
                <div class="sc-viewport" [hidden]="scanMode !== 'camera' || isIOS">
                  <div id="event-detail-qr-reader"></div>
                  <div class="sc-corners">
                    <span class="sc-corner tl"></span><span class="sc-corner tr"></span>
                    <span class="sc-corner bl"></span><span class="sc-corner br"></span>
                  </div>
                </div>

                <!-- iOS native camera capture (no HTTPS required) -->
                <div class="sc-ios-capture" *ngIf="isIOS && scanMode === 'camera'">
                  <label class="sc-ios-label" [class.uploading]="isUploadingQr">
                    <input #iosCapture type="file" accept="image/*" capture="environment"
                           style="display:none"
                           (change)="onQrFileSelected(iosCapture)" [disabled]="isUploadingQr" />
                    <i class="bi" [ngClass]="isUploadingQr ? 'bi-arrow-clockwise sc-spin' : 'bi-camera-fill'"></i>
                    <span>{{ isUploadingQr ? 'Reading QR\u2026' : 'Open Camera' }}</span>
                  </label>
                  <p class="sc-ios-hint">
                    <i class="bi bi-apple"></i>
                    Point your camera at the <strong>Event QR</strong> code and capture it
                  </p>
                </div>

                <!-- File upload -->
                <div class="sc-upload-area" *ngIf="scanMode === 'upload'">
                  <label class="sc-upload-label" [class.uploading]="isUploadingQr">
                    <input #qrFile type="file" accept="image/*" style="display:none"
                           (change)="onQrFileSelected(qrFile)" [disabled]="isUploadingQr" />
                    <i class="bi" [ngClass]="isUploadingQr ? 'bi-arrow-clockwise sc-spin' : 'bi-image'"></i>
                    <span>{{ isUploadingQr ? 'Reading QR\u2026' : 'Choose QR Image' }}</span>
                  </label>
                </div>

                <p class="sc-hint">
                  <i class="bi bi-info-circle"></i>
                  <ng-container *ngIf="scanMode === 'camera' && !isIOS">Aim at the <strong>Event QR</strong> shown at the venue.</ng-container>
                  <ng-container *ngIf="scanMode === 'camera' && isIOS">Tap <strong>Open Camera</strong>, point at the QR, then capture.</ng-container>
                  <ng-container *ngIf="scanMode === 'upload'">Select a saved <strong>Event QR</strong> image.</ng-container>
                </p>
              </div>
            </ng-container>

            <!-- Scan result -->
            <div class="sc-result-banner" *ngIf="memberScanResult">
              <i class="bi bi-patch-check-fill"></i>
              <div>
                <strong *ngIf="memberScanResult.action === 'REGISTERED_AND_CHECKED_IN'">Registered &amp; Checked In!</strong>
                <strong *ngIf="memberScanResult.action === 'CHECK_IN'">Checked In!</strong>
                <strong *ngIf="memberScanResult.action === 'CHECK_OUT'">Checked Out \u2014 {{ memberScanResult.cpdUnits }} CPD units!</strong>
                <span>Attendance record updated.</span>
              </div>
            </div>

          </div>
        </div>
      </div>

    </div>

    <!-- Right: Action Card -->
    <div class="detail-sidebar">

      <!-- Registration Card -->
      <div class="action-card">
        <!-- Enrollment Bar -->
        <div class="enrollment-section" *ngIf="event.slots">
          <div class="enroll-numbers">
            <span class="enroll-label">{{ event.enrolled }} / {{ event.slots }} enrolled</span>
            <span class="enroll-left" [class.low]="slotsLeft <= 5">{{ slotsLeft }} left</span>
          </div>
          <div class="enroll-track">
            <div class="enroll-fill" [style.width.%]="enrollmentPct"></div>
          </div>
        </div>

        <div class="fee-display">
          <span class="fee-label">Registration Fee</span>
          <span class="fee-amount" [class.free]="event.fee === 0">
            {{ event.fee === 0 ? 'Free' : '\u20B1' + (event.fee | number) }}
          </span>
        </div>

        <div class="cpd-display">
          <i class="bi bi-mortarboard-fill"></i>
          <span>Earn <strong>{{ event.cpdUnits }} CPD units</strong> upon completion</span>
        </div>

        <!-- Status Chip if registered -->
        <div class="reg-status-chip" *ngIf="event.isRegistered">
          <div class="rsc-inner">
            <i class="bi bi-check-circle-fill"></i>
            <div>
              <strong>You are registered</strong>
              <span *ngIf="!event.checkInTime">Present your QR at the venue</span>
              <span *ngIf="event.checkInTime && !event.checkOutTime">Checked in \u2014 waiting for completion</span>
              <span *ngIf="event.checkOutTime">Completed \xB7 CPD credited</span>
            </div>
          </div>
        </div>

        <!-- CTA Buttons -->
        <div class="action-buttons">
          <!-- Not registered -->
          <button class="btn-register-now" *ngIf="!event.isRegistered && event.status !== 'completed'"
                  [disabled]="isActionLoading || (!!event.slots && event.enrolled >= event.slots)"
                  (click)="register()">
            <i class="bi" [ngClass]="isActionLoading ? 'bi-arrow-repeat spin' : 'bi-calendar-plus-fill'"></i>
            {{ isActionLoading ? 'Registering\u2026' : 'Register Now' }}
          </button>

          <!-- Registered \u2014 show QR -->
          <button class="btn-show-qr" *ngIf="event.isRegistered && !event.checkOutTime"
                  (click)="showQr = !showQr">
            <i class="bi bi-qr-code"></i>
            {{ showQr ? 'Hide QR Code' : 'Show My QR Code' }}
          </button>

          <!-- Download Receipt -->
          <button class="btn-receipt-dl" *ngIf="event.receiptGenerated"
                  (click)="downloadReceipt()">
            <i class="bi bi-file-earmark-check-fill"></i>
            Download Receipt
          </button>

          <!-- Unregister -->
          <button class="btn-unregister" *ngIf="event.isRegistered && !event.checkInTime"
                  [disabled]="isActionLoading"
                  (click)="unregister()">
            <i class="bi bi-x-circle"></i>
            Cancel Registration
          </button>

          <!-- Closed -->
          <div class="btn-closed" *ngIf="!event.isRegistered && event.status === 'completed'">
            <i class="bi bi-lock-fill"></i> Registration Closed
          </div>
        </div>

        <!-- QR Code Display -->
        <div class="qr-display" *ngIf="showQr && event.isRegistered">
          <div class="qr-frame">
            <img [src]="qrImageUrl" alt="My QR Code" width="200" height="200">
          </div>
          <p class="qr-hint"><i class="bi bi-info-circle"></i> Show this to the admin at check-in and check-out</p>
        </div>
      </div>

      <!-- Quick Info Card -->
      <div class="quick-info-card">
        <div class="qi-row">
          <i class="bi bi-tag-fill"></i>
          <span>{{ event.typeLabel }}</span>
        </div>
        <div class="qi-row">
          <i class="bi bi-person-fill"></i>
          <span>Organized by {{ event.organizer }}</span>
        </div>
        <div class="qi-row" *ngIf="event.cpdUnits > 0">
          <i class="bi bi-award-fill"></i>
          <span>{{ event.cpdUnits }} CPD credit units</span>
        </div>
      </div>
    </div>
  </div>

  <!-- \u2550\u2550 Registered Members \u2550\u2550 -->
  <div class="registered-members-section">
    <div class="rms-header">
      <h3 class="rms-title">
        <i class="bi bi-people-fill"></i> Registered Members
        <span class="rms-count" *ngIf="!isLoadingAttendees">{{ attendees.length }}</span>
      </h3>
      <div class="rms-stats" *ngIf="attendees.length > 0">
        <span class="rms-stat registered">
          <i class="bi bi-bookmark-check"></i> {{ pendingCount }} registered
        </span>
        <span class="rms-stat checked-in">
          <i class="bi bi-box-arrow-in-right"></i> {{ checkedInCount }} checked in
        </span>
        <span class="rms-stat completed">
          <i class="bi bi-patch-check-fill"></i> {{ completedCount }} completed
        </span>
      </div>
    </div>

    <!-- Loading -->
    <div class="rms-loading" *ngIf="isLoadingAttendees">
      <div class="rms-spinner"></div>
      <span>Loading attendees\u2026</span>
    </div>

    <!-- Empty -->
    <div class="rms-empty" *ngIf="!isLoadingAttendees && attendees.length === 0">
      <i class="bi bi-person-plus"></i>
      <p>No registrations yet. Be the first to register!</p>
    </div>

    <!-- Members Grid -->
    <div class="rms-grid" *ngIf="!isLoadingAttendees && attendees.length > 0">
      <div class="rms-card" *ngFor="let reg of attendees">
        <div class="rms-avatar">{{ getAttendeeInitials(reg) }}</div>
        <div class="rms-info">
          <div class="rms-name">{{ reg.user_name?.trim() || reg.email }}</div>
          <div class="rms-email" *ngIf="reg.user_name?.trim()">{{ reg.email }}</div>
          <div class="rms-time" *ngIf="reg.check_in_time">
            <i class="bi bi-clock"></i>
            In: {{ reg.check_in_time | date:'h:mm a' }}
            <ng-container *ngIf="reg.check_out_time">
              \xB7 Out: {{ reg.check_out_time | date:'h:mm a' }}
            </ng-container>
          </div>
        </div>
        <span class="rms-status" [ngClass]="getAttendeeStatusClass(reg)">
          <i class="bi" [ngClass]="{
            'bi-bookmark-check-fill': !reg.check_in_time,
            'bi-box-arrow-in-right': reg.check_in_time && !reg.check_out_time,
            'bi-patch-check-fill': !!reg.check_out_time
          }"></i>
          {{ getAttendeeStatusLabel(reg) }}
        </span>
      </div>
    </div>
  </div>
`, styles: ['/* src/app/pages/event-detail/event-detail.component.scss */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.10);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.14);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n@keyframes pageFadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes heroGlow {\n  0% {\n    opacity: 0;\n    transform: scale(0.98) translateY(-10px);\n  }\n  100% {\n    opacity: 1;\n    transform: scale(1) translateY(0);\n  }\n}\n@keyframes slideUpLight {\n  from {\n    opacity: 0;\n    transform: translateY(30px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@keyframes pulse {\n  0%, 100% {\n    opacity: 1;\n  }\n  50% {\n    opacity: 0.4;\n  }\n}\n.detail-page {\n  width: 100%;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    -apple-system,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n  animation: pageFadeIn 0.5s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;\n}\n.detail-page .breadcrumb-bar {\n  animation: slideUpLight 0.4s ease forwards;\n}\n.detail-page .hero-section {\n  animation: heroGlow 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;\n}\n.detail-page .detail-main > * {\n  animation: slideUpLight 0.4s ease forwards;\n  animation-delay: calc(0.1s * var(--order, 0));\n}\n.detail-page .detail-section:first-child {\n  --order: 1;\n}\n.detail-page .detail-section:nth-child(2) {\n  --order: 2;\n}\n.detail-page .detail-section:nth-child(3) {\n  --order: 3;\n}\n.detail-page .detail-sidebar {\n  animation: slideUpLight 0.45s ease forwards;\n  animation-delay: 0.15s;\n}\n.loading-screen,\n.not-found {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  min-height: 60vh;\n  gap: 16px;\n  color: var(--text-muted);\n  text-align: center;\n  padding: 24px;\n}\n.loading-screen .spinner,\n.not-found .spinner {\n  width: 44px;\n  height: 44px;\n  border: 3px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n}\n.loading-screen p,\n.not-found p {\n  font-size: 14px;\n  margin: 0;\n}\n.loading-screen i,\n.not-found i {\n  font-size: 52px;\n  color: var(--border);\n}\n.loading-screen h2,\n.not-found h2 {\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n}\n.btn-back {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  padding: 10px 20px;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-back:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n}\n.breadcrumb-bar {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 16px 32px;\n  background: var(--card);\n  border-bottom: 1px solid var(--border);\n  flex-wrap: wrap;\n}\n@media (max-width: 768px) {\n  .breadcrumb-bar {\n    padding: 12px 16px;\n  }\n}\n.bc-back {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  background: none;\n  border: none;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--accent);\n  cursor: pointer;\n  padding: 0;\n  transition: var(--t);\n}\n.bc-back i {\n  font-size: 12px;\n}\n.bc-back:hover {\n  color: var(--primary);\n  transform: translateX(-2px);\n}\n.bc-sep {\n  font-size: 11px;\n  color: var(--text-muted);\n}\n.bc-current {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-medium);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  max-width: 300px;\n}\n@media (max-width: 480px) {\n  .bc-current {\n    max-width: 180px;\n  }\n}\n.hero-section {\n  position: relative;\n  padding: 56px 32px 48px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary) 0%,\n      var(--accent) 100%);\n  overflow: hidden;\n}\n.hero-section.hero-seminar {\n  background:\n    linear-gradient(\n      135deg,\n      #14362D,\n      #2E7D6B);\n}\n.hero-section.hero-convention {\n  background:\n    linear-gradient(\n      135deg,\n      #7C2D12,\n      #C2410C);\n}\n.hero-section.hero-webinar {\n  background:\n    linear-gradient(\n      135deg,\n      #14532D,\n      #15803D);\n}\n.hero-section.hero-mission {\n  background:\n    linear-gradient(\n      135deg,\n      #4C1D95,\n      #6D28D9);\n}\n.hero-section.hero-workshop {\n  background:\n    linear-gradient(\n      135deg,\n      #78350F,\n      #D97706);\n}\n.hero-section.hero-has-image {\n  background-size: cover;\n  background-position: center top;\n  background-repeat: no-repeat;\n}\n.hero-section.hero-has-image .hero-overlay {\n  background:\n    linear-gradient(\n      to bottom,\n      rgba(0, 0, 0, 0.55) 0%,\n      rgba(0, 0, 0, 0.7) 100%);\n}\n.hero-section::before,\n.hero-section::after {\n  content: "";\n  position: absolute;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.06);\n  pointer-events: none;\n}\n.hero-section::before {\n  top: -60px;\n  right: -60px;\n  width: 320px;\n  height: 320px;\n}\n.hero-section::after {\n  bottom: -80px;\n  left: -40px;\n  width: 200px;\n  height: 200px;\n  background: rgba(255, 255, 255, 0.04);\n}\n@media (max-width: 768px) {\n  .hero-section {\n    padding: 36px 20px 32px;\n  }\n}\n@media (max-width: 480px) {\n  .hero-section {\n    padding: 28px 16px 24px;\n  }\n}\n.hero-overlay {\n  position: absolute;\n  inset: 0;\n  z-index: 0;\n  pointer-events: none;\n}\n.hero-content {\n  position: relative;\n  z-index: 1;\n  max-width: 900px;\n}\n.hero-badges {\n  display: flex;\n  gap: 8px;\n  margin-bottom: 16px;\n  flex-wrap: wrap;\n}\n.type-pill {\n  background: rgba(255, 255, 255, 0.2);\n  backdrop-filter: blur(4px);\n  color: white;\n  padding: 4px 12px;\n  border-radius: 30px;\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  border: 1px solid rgba(255, 255, 255, 0.25);\n}\n.status-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 4px 12px;\n  border-radius: 30px;\n  font-size: 11px;\n  font-weight: 800;\n  border: 1px solid rgba(255, 255, 255, 0.25);\n}\n.status-pill.sp-upcoming {\n  background: rgba(37, 99, 235, 0.3);\n  color: #BFDBFE;\n}\n.status-pill.sp-ongoing {\n  background: rgba(22, 163, 74, 0.3);\n  color: #BBF7D0;\n}\n.status-pill.sp-completed {\n  background: rgba(100, 116, 139, 0.3);\n  color: #CBD5E1;\n}\n.hero-title {\n  font-size: clamp(22px, 4vw, 36px);\n  font-weight: 900;\n  color: white;\n  margin: 0 0 16px;\n  line-height: 1.2;\n  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);\n}\n.hero-meta {\n  display: flex;\n  gap: 20px;\n  flex-wrap: wrap;\n  font-size: 13px;\n  color: rgba(255, 255, 255, 0.85);\n}\n.hero-meta span {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.hero-meta i {\n  font-size: 13px;\n}\n@media (max-width: 480px) {\n  .hero-meta {\n    gap: 12px;\n    font-size: 12px;\n  }\n}\n.detail-body {\n  display: grid;\n  grid-template-columns: 1fr 360px;\n  gap: 24px;\n  padding: 28px 32px;\n  align-items: start;\n}\n@media (max-width: 1024px) {\n  .detail-body {\n    grid-template-columns: 1fr;\n    gap: 20px;\n  }\n}\n@media (max-width: 768px) {\n  .detail-body {\n    padding: 20px 16px;\n  }\n}\n@media (max-width: 480px) {\n  .detail-body {\n    padding: 16px;\n  }\n}\n.detail-main {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.detail-section {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 24px;\n  box-shadow: var(--shadow-sm);\n  transition: transform 0.25s ease, box-shadow 0.3s ease;\n}\n.detail-section:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n}\n@media (max-width: 480px) {\n  .detail-section {\n    padding: 18px;\n  }\n}\n.section-title {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 16px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.section-title i {\n  color: var(--accent);\n  font-size: 16px;\n}\n.event-desc-full {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-medium);\n  line-height: 1.75;\n  margin: 0;\n}\n.details-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));\n  gap: 14px;\n}\n@media (max-width: 600px) {\n  .details-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.detail-item {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n}\n.detail-item .di-icon {\n  width: 38px;\n  height: 38px;\n  background: var(--accent-light);\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 16px;\n  color: var(--primary);\n  flex-shrink: 0;\n  transition: transform 0.2s;\n}\n.detail-item .di-body label {\n  display: block;\n  font-size: 10px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n  margin-bottom: 2px;\n}\n.detail-item .di-body span {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-dark);\n}\n.detail-item .di-body span.free {\n  color: var(--success);\n}\n.detail-item:hover .di-icon {\n  transform: scale(1.02);\n  background: rgba(46, 125, 107, 0.15);\n}\n.attendance-timeline {\n  display: flex;\n  align-items: flex-start;\n  gap: 0;\n}\n@media (max-width: 600px) {\n  .attendance-timeline {\n    flex-direction: column;\n  }\n}\n.att-step {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  min-width: 110px;\n  flex: 1;\n}\n.att-step .att-dot {\n  width: 44px;\n  height: 44px;\n  border-radius: 50%;\n  background: var(--border);\n  border: 3px solid var(--border);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 18px;\n  color: var(--text-muted);\n  margin-bottom: 8px;\n  transition: var(--t);\n}\n.att-step .att-info strong {\n  display: block;\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 2px;\n}\n.att-step .att-info span {\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-medium);\n  line-height: 1.4;\n}\n.att-step.done .att-dot {\n  background: var(--success);\n  border-color: var(--success);\n  color: white;\n}\n.att-step.active .att-dot {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--accent);\n}\n.att-step.pending .att-dot {\n  background: #FEF9C3;\n  border-color: #FDE68A;\n  color: #92400E;\n}\n.att-connector {\n  flex: 1;\n  height: 3px;\n  background: var(--border);\n  margin-top: 20px;\n  border-radius: 2px;\n  transition: var(--t);\n}\n.att-connector.done {\n  background: var(--success);\n}\n@media (max-width: 600px) {\n  .att-connector {\n    width: 3px;\n    height: 20px;\n    margin: 0 0 0 20px;\n  }\n}\n.detail-sidebar {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  position: sticky;\n  top: 24px;\n}\n@media (max-width: 1024px) {\n  .detail-sidebar {\n    position: static;\n  }\n}\n.action-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 22px;\n  box-shadow: var(--shadow-sm);\n  transition: transform 0.25s, box-shadow 0.3s;\n}\n.action-card:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n}\n@media (max-width: 480px) {\n  .action-card {\n    padding: 18px;\n  }\n}\n.enrollment-section .enroll-numbers {\n  display: flex;\n  justify-content: space-between;\n  font-size: 12px;\n  margin-bottom: 6px;\n}\n.enrollment-section .enroll-numbers .enroll-label {\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.enrollment-section .enroll-numbers .enroll-left {\n  font-weight: 800;\n  color: var(--success);\n}\n.enrollment-section .enroll-numbers .enroll-left.low {\n  color: var(--danger);\n}\n.enrollment-section .enroll-track {\n  height: 6px;\n  background: var(--border);\n  border-radius: 30px;\n  overflow: hidden;\n}\n.enrollment-section .enroll-track .enroll-fill {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 30px;\n  transition: width 0.4s ease;\n}\n.fee-display {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 12px 14px;\n  background: var(--bg);\n  border-radius: var(--r);\n}\n.fee-display .fee-label {\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--text-medium);\n}\n.fee-display .fee-amount {\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.fee-display .fee-amount.free {\n  color: var(--success);\n}\n.cpd-display {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.cpd-display i {\n  color: var(--accent);\n  font-size: 16px;\n}\n.cpd-display strong {\n  color: var(--primary);\n  font-weight: 800;\n}\n.reg-status-chip .rsc-inner {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  background: var(--accent-light);\n  border: 1px solid rgba(46, 125, 107, 0.2);\n  border-radius: var(--r);\n  padding: 12px 14px;\n}\n.reg-status-chip .rsc-inner i {\n  font-size: 20px;\n  color: var(--success);\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.reg-status-chip .rsc-inner strong {\n  display: block;\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.reg-status-chip .rsc-inner span {\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin-top: 2px;\n  display: block;\n}\n.action-buttons {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.btn-register-now {\n  width: 100%;\n  padding: 14px;\n  background: var(--primary);\n  color: white;\n  border: none;\n  border-radius: var(--r);\n  font-size: 14px;\n  font-weight: 800;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  transition: var(--t);\n  box-shadow: 0 4px 12px rgba(20, 54, 45, 0.25);\n}\n.btn-register-now:hover:not(:disabled) {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: 0 6px 16px rgba(20, 54, 45, 0.3);\n}\n.btn-register-now:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.btn-register-now .spin {\n  animation: spin 0.8s linear infinite;\n}\n.btn-show-qr {\n  width: 100%;\n  padding: 12px;\n  background: var(--accent-light);\n  color: var(--primary);\n  border: 1px solid rgba(46, 125, 107, 0.2);\n  border-radius: var(--r);\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  transition: var(--t);\n}\n.btn-show-qr:hover {\n  background: rgba(46, 125, 107, 0.15);\n  transform: scale(1.01);\n}\n.btn-receipt-dl {\n  width: 100%;\n  padding: 12px;\n  background: #F0FDF4;\n  color: #166534;\n  border: 1px solid #BBF7D0;\n  border-radius: var(--r);\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  transition: var(--t);\n}\n.btn-receipt-dl:hover {\n  background: #DCFCE7;\n  transform: translateY(-1px);\n}\n.btn-unregister {\n  width: 100%;\n  padding: 10px;\n  background: none;\n  color: var(--text-medium);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  font-size: 12px;\n  font-weight: 700;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  transition: var(--t);\n}\n.btn-unregister:hover {\n  color: var(--danger);\n  border-color: var(--danger);\n  background: #FEF2F2;\n  transform: translateY(-1px);\n}\n.btn-closed {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 12px;\n  background: #F8FAFC;\n  color: #94A3B8;\n  border-radius: var(--r);\n  font-size: 13px;\n  font-weight: 700;\n  border: 1px solid var(--border);\n}\n.qr-display {\n  text-align: center;\n  padding-top: 8px;\n  border-top: 1px solid var(--border);\n  animation: slideUpLight 0.3s ease;\n}\n.qr-display .qr-frame {\n  display: inline-block;\n  padding: 10px;\n  border: 2px solid var(--border);\n  border-radius: 12px;\n  background: white;\n  margin-bottom: 8px;\n  box-shadow: var(--shadow-sm);\n}\n.qr-display .qr-frame img {\n  display: block;\n  border-radius: 6px;\n  max-width: 100%;\n  height: auto;\n}\n.qr-display .qr-hint {\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n}\n.qr-display .qr-hint i {\n  color: var(--accent);\n  margin-right: 4px;\n}\n.quick-info-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 18px 22px;\n  box-shadow: var(--shadow-sm);\n  transition: transform 0.2s, box-shadow 0.2s;\n}\n.quick-info-card:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n}\n@media (max-width: 480px) {\n  .quick-info-card {\n    padding: 14px 18px;\n  }\n}\n.qi-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.qi-row i {\n  color: var(--accent);\n  font-size: 15px;\n  width: 18px;\n  text-align: center;\n  flex-shrink: 0;\n}\n.registered-members-section {\n  margin: 0 32px 40px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 28px;\n  box-shadow: var(--shadow-sm);\n  animation: slideUpLight 0.5s ease forwards;\n  animation-delay: 0.2s;\n  opacity: 0;\n  animation-fill-mode: forwards;\n}\n@media (max-width: 768px) {\n  .registered-members-section {\n    margin: 0 16px 28px;\n    padding: 20px;\n  }\n}\n@media (max-width: 480px) {\n  .registered-members-section {\n    margin: 0 12px 20px;\n    padding: 16px;\n  }\n}\n.rms-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 12px;\n  margin-bottom: 20px;\n  padding-bottom: 16px;\n  border-bottom: 1px solid var(--border);\n}\n.rms-title {\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--text-dark);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n}\n.rms-title i {\n  color: var(--accent);\n  font-size: 18px;\n}\n.rms-count {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--primary);\n  color: white;\n  font-size: 11px;\n  font-weight: 800;\n  border-radius: 20px;\n  min-width: 24px;\n  height: 24px;\n  padding: 0 7px;\n  margin-left: 4px;\n}\n.rms-stats {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.rms-stat {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 11px;\n  font-weight: 800;\n  padding: 4px 10px;\n  border-radius: 20px;\n  border: 1px solid transparent;\n}\n.rms-stat i {\n  font-size: 11px;\n}\n.rms-stat.registered {\n  background: #EFF6FF;\n  color: #2563EB;\n  border-color: #BFDBFE;\n}\n.rms-stat.checked-in {\n  background: #FFF7ED;\n  color: #C2410C;\n  border-color: #FDBA74;\n}\n.rms-stat.completed {\n  background: #F0FDF4;\n  color: var(--success);\n  border-color: #BBF7D0;\n}\n.rms-loading {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n  padding: 40px 0;\n  color: var(--text-muted);\n  font-size: 13px;\n  font-weight: 500;\n}\n.rms-spinner {\n  width: 28px;\n  height: 28px;\n  border: 2px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: spin 0.7s linear infinite;\n}\n.rms-empty {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  padding: 48px 0;\n  color: var(--text-muted);\n  text-align: center;\n}\n.rms-empty i {\n  font-size: 40px;\n  opacity: 0.5;\n}\n.rms-empty p {\n  font-size: 14px;\n  font-weight: 500;\n  margin: 0;\n}\n.rms-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));\n  gap: 12px;\n}\n@media (max-width: 600px) {\n  .rms-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.rms-card {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 16px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  transition:\n    transform 0.2s,\n    box-shadow 0.2s,\n    border-color 0.2s;\n}\n.rms-card:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-sm);\n  border-color: rgba(46, 125, 107, 0.2);\n}\n.rms-avatar {\n  width: 42px;\n  height: 42px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  font-size: 14px;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.rms-info {\n  flex: 1;\n  min-width: 0;\n}\n.rms-name {\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-dark);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.rms-email {\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-muted);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  margin-top: 1px;\n}\n.rms-time {\n  font-size: 10px;\n  font-weight: 600;\n  color: var(--accent);\n  margin-top: 3px;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.rms-time i {\n  font-size: 10px;\n}\n.rms-status {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 10px;\n  font-weight: 800;\n  padding: 4px 9px;\n  border-radius: 20px;\n  border: 1px solid transparent;\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.rms-status i {\n  font-size: 10px;\n}\n.rms-status.att-registered {\n  background: #EFF6FF;\n  color: #2563EB;\n  border-color: #BFDBFE;\n}\n.rms-status.att-in {\n  background: #FFF7ED;\n  color: #C2410C;\n  border-color: #FDBA74;\n}\n.rms-status.att-done {\n  background: #F0FDF4;\n  color: var(--success);\n  border-color: #BBF7D0;\n}\n.scanner-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-xl);\n  box-shadow: var(--shadow-sm);\n  overflow: hidden;\n  margin-top: 1.5rem;\n  transition: box-shadow 0.3s ease;\n}\n.scanner-card:hover {\n  box-shadow: var(--shadow-md);\n}\n.sc-header {\n  display: flex;\n  align-items: flex-start;\n  gap: 14px;\n  padding: 20px 24px 16px;\n  border-bottom: 1px solid var(--border);\n  flex-wrap: wrap;\n}\n@media (max-width: 600px) {\n  .sc-header {\n    padding: 16px;\n  }\n}\n.sc-icon {\n  width: 44px;\n  height: 44px;\n  background: var(--accent-light);\n  border-radius: var(--r);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.3rem;\n  color: var(--accent);\n  flex-shrink: 0;\n}\n.sc-title-group {\n  flex: 1;\n  min-width: 0;\n}\n.sc-title {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 4px;\n}\n.sc-sub {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n}\n.sc-status-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 5px 12px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 800;\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.sc-status-pill.pill-pending {\n  background: #FEF3C7;\n  color: var(--warning);\n}\n.sc-status-pill.pill-registered {\n  background: var(--accent-light);\n  color: var(--accent);\n}\n.sc-status-pill.pill-checkin {\n  background: #EFF6FF;\n  color: #2563EB;\n}\n.sc-status-pill i {\n  font-size: 10px;\n}\n.sc-scanner-side {\n  padding: 24px;\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n}\n@media (max-width: 640px) {\n  .sc-scanner-side {\n    padding: 16px;\n  }\n}\n.sc-instructions {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  margin-bottom: 4px;\n}\n.sc-step {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-medium);\n}\n.sc-step-num {\n  width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  background: var(--accent-light);\n  color: var(--accent);\n  font-size: 11px;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.sc-open-btn,\n.sc-direct-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 10px 20px;\n  border-radius: var(--r);\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  border: none;\n  width: auto;\n  align-self: flex-start;\n}\n.sc-open-btn {\n  background: var(--primary);\n  color: white;\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);\n}\n.sc-open-btn:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n}\n.sc-direct-btn {\n  background: var(--accent-light);\n  color: var(--accent);\n  border: 1px solid rgba(46, 125, 107, 0.2);\n}\n.sc-direct-btn:hover {\n  background: #d0ede6;\n  border-color: var(--accent);\n  transform: translateY(-1px);\n}\n@media (max-width: 480px) {\n  .sc-open-btn,\n  .sc-direct-btn {\n    width: 100%;\n    justify-content: center;\n  }\n}\n.sc-scanner-panel {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  animation: slideUpLight 0.25s ease forwards;\n}\n.sc-panel-header {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 16px;\n  background: var(--primary);\n  color: white;\n  font-size: 13px;\n  font-weight: 800;\n}\n.sc-panel-header i:first-child {\n  font-size: 16px;\n}\n.sc-panel-header span {\n  flex: 1;\n}\n.sc-close-btn {\n  background: rgba(255, 255, 255, 0.15);\n  border: none;\n  color: white;\n  width: 28px;\n  height: 28px;\n  border-radius: 6px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: background 0.2s;\n}\n.sc-close-btn:hover {\n  background: rgba(255, 255, 255, 0.25);\n}\n.sc-tabs {\n  display: flex;\n  border-bottom: 1px solid var(--border);\n  background: var(--card);\n}\n.sc-tab {\n  flex: 1;\n  padding: 9px;\n  background: none;\n  border: none;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--text-medium);\n  cursor: pointer;\n  transition: all 0.2s;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n}\n.sc-tab.active {\n  color: var(--accent);\n  background: var(--accent-light);\n  border-bottom: 2px solid var(--accent);\n}\n.sc-tab:not(.active):hover {\n  background: var(--border);\n  color: var(--text-dark);\n}\n.sc-status-bar {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 8px 12px;\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--text-medium);\n  background: var(--card);\n  border-bottom: 1px solid var(--border);\n}\n.sc-dot {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: var(--border);\n  flex-shrink: 0;\n}\n.sc-dot.dot-live {\n  background: var(--success);\n  animation: pulse 1.5s ease infinite;\n}\n.sc-dot.dot-off {\n  background: #9CA3AF;\n}\n.sc-viewport {\n  position: relative;\n  background: #000;\n  width: 100%;\n  height: 360px;\n  max-height: 360px;\n  overflow: hidden;\n  border-radius: 0;\n}\n.sc-viewport[hidden] {\n  display: none !important;\n}\n.sc-viewport #event-detail-qr-reader {\n  width: 100%;\n  height: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.sc-viewport #event-detail-qr-reader > div {\n  display: none !important;\n}\n.sc-viewport #event-detail-qr-reader > div:first-of-type {\n  display: block !important;\n  position: absolute !important;\n  inset: 0 !important;\n  width: 100% !important;\n  height: 100% !important;\n}\n.sc-viewport #event-detail-qr-reader > div:first-of-type > div {\n  display: none !important;\n}\n.sc-viewport #event-detail-qr-reader video {\n  width: 100% !important;\n  height: 100% !important;\n  object-fit: cover !important;\n  display: block !important;\n  position: absolute;\n  inset: 0;\n}\n.sc-corners {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  z-index: 2;\n}\n.sc-corners::before {\n  content: "";\n  position: absolute;\n  width: 220px;\n  height: 220px;\n  top: calc(50% - 110px);\n  left: calc(50% - 110px);\n  box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.45);\n  border-radius: 4px;\n  pointer-events: none;\n}\n.sc-corner {\n  position: absolute;\n  width: 24px;\n  height: 24px;\n  border-color: var(--accent);\n  border-style: solid;\n  border-width: 0;\n}\n.sc-corner.tl {\n  top: calc(50% - 110px);\n  left: calc(50% - 110px);\n  border-top-width: 3px;\n  border-left-width: 3px;\n  border-radius: 2px 0 0 0;\n}\n.sc-corner.tr {\n  top: calc(50% - 110px);\n  right: calc(50% - 110px);\n  border-top-width: 3px;\n  border-right-width: 3px;\n  border-radius: 0 2px 0 0;\n}\n.sc-corner.bl {\n  bottom: calc(50% - 110px);\n  left: calc(50% - 110px);\n  border-bottom-width: 3px;\n  border-left-width: 3px;\n  border-radius: 0 0 0 2px;\n}\n.sc-corner.br {\n  bottom: calc(50% - 110px);\n  right: calc(50% - 110px);\n  border-bottom-width: 3px;\n  border-right-width: 3px;\n  border-radius: 0 0 2px 0;\n}\n.sc-ios-capture {\n  padding: 20px 16px 12px;\n  background: var(--card);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 14px;\n}\n.sc-ios-label {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 28px 24px;\n  background: var(--accent-light);\n  border: 2px solid var(--accent);\n  border-radius: var(--r-xl);\n  cursor: pointer;\n  transition: all 0.2s;\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--primary);\n  text-align: center;\n}\n.sc-ios-label i {\n  font-size: 2.4rem;\n  color: var(--accent);\n}\n.sc-ios-label.uploading {\n  opacity: 0.7;\n  cursor: wait;\n}\n.sc-ios-label:active {\n  transform: scale(0.97);\n}\n.sc-ios-hint {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n  text-align: center;\n  margin: 0;\n}\n.sc-ios-hint i {\n  margin-right: 4px;\n}\n.sc-upload-area {\n  padding: 16px;\n  background: var(--card);\n}\n.sc-upload-label {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  padding: 24px;\n  border: 2px dashed var(--border);\n  border-radius: var(--r);\n  cursor: pointer;\n  transition: all 0.2s;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-medium);\n  text-align: center;\n}\n.sc-upload-label i {\n  font-size: 1.8rem;\n  color: var(--accent);\n}\n.sc-upload-label.uploading {\n  opacity: 0.7;\n  cursor: wait;\n}\n.sc-upload-label:not(.uploading):hover {\n  border-color: var(--accent);\n  background: var(--accent-light);\n}\n.sc-spin {\n  animation: spin 0.8s linear infinite;\n  display: inline-block;\n}\n.sc-hint {\n  padding: 10px 12px;\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-medium);\n  background: var(--card);\n  margin: 0;\n  border-top: 1px solid var(--border);\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.sc-hint i {\n  font-size: 12px;\n  color: var(--accent);\n}\n.sc-result-banner {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 16px;\n  background: #F0FDF4;\n  border: 1px solid #BBF7D0;\n  border-radius: var(--r);\n  color: var(--success);\n  margin-top: 8px;\n}\n.sc-result-banner i {\n  font-size: 1.4rem;\n  flex-shrink: 0;\n}\n.sc-result-banner div {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.sc-result-banner strong {\n  font-size: 13px;\n  font-weight: 800;\n}\n.sc-result-banner span {\n  font-size: 11px;\n  opacity: 0.85;\n}\n@media (max-width: 768px) {\n  .sc-viewport {\n    height: 280px;\n    max-height: 280px;\n  }\n}\n@media (max-width: 480px) {\n  .sc-viewport {\n    height: 200px;\n    max-height: 200px;\n  }\n  .sc-corner {\n    width: 14px;\n    height: 14px;\n    border-width: 2px;\n  }\n  .sc-panel-header {\n    padding: 10px 14px;\n  }\n  .sc-tab {\n    font-size: 11px;\n    padding: 8px;\n  }\n}\n/*# sourceMappingURL=event-detail.component.css.map */\n'] }]
  }], () => [{ type: ActivatedRoute }, { type: Router }, { type: EventsService }, { type: ApiService }, { type: ToastService }, { type: TokenService }, { type: HttpClient }, { type: NgZone }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EventDetailComponent, { className: "EventDetailComponent", filePath: "app/pages/event-detail/event-detail.component.ts", lineNumber: 48 });
})();
export {
  EventDetailComponent
};
//# sourceMappingURL=chunk-V5Q2EQH5.js.map
