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
  MembersService
} from "./chunk-QDLNBDC6.js";
import "./chunk-RE6FPQOA.js";
import "./chunk-RLOKVC3F.js";
import "./chunk-P42OOR57.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  RequiredValidator,
  SelectControlValueAccessor,
  ɵNgNoValidate,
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
  NgClass,
  NgForOf,
  NgIf,
  TitleCasePipe,
  ViewChild,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵqueryRefresh,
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
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-NHDL425O.js";
import {
  __async,
  __spreadProps,
  __spreadValues,
  __toESM
} from "./chunk-YP43Q66R.js";

// src/app/pages/admin/certificates/certificates.ts
var QRCode = __toESM(require_browser());
var _c0 = ["qrImage"];
function CertificatesComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27)(1, "div", 28);
    \u0275\u0275element(2, "i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 29)(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "h2");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const stat_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", stat_r1.bgColor);
    \u0275\u0275advance();
    \u0275\u0275classMap(stat_r1.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(stat_r1.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(stat_r1.value);
  }
}
function CertificatesComponent_div_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30);
    \u0275\u0275element(1, "i", 31);
    \u0275\u0275text(2, " Loading certificates\u2026 ");
    \u0275\u0275elementEnd();
  }
}
function CertificatesComponent_div_38_tr_24_button_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 55);
    \u0275\u0275listener("click", function CertificatesComponent_div_38_tr_24_button_33_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const cert_r3 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.revokeCertificate(cert_r3.id));
    });
    \u0275\u0275element(1, "i", 56);
    \u0275\u0275elementEnd();
  }
}
function CertificatesComponent_div_38_tr_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 38)(2, "button", 39);
    \u0275\u0275listener("click", function CertificatesComponent_div_38_tr_24_Template_button_click_2_listener() {
      const cert_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.showQRCode(cert_r3));
    });
    \u0275\u0275element(3, "i", 40);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "td", 41);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td")(7, "div", 42)(8, "strong");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "small");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "td");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "td")(15, "span", 43);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "td");
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "td");
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "td")(24, "span", 44);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "td", 45)(27, "button", 46);
    \u0275\u0275listener("click", function CertificatesComponent_div_38_tr_24_Template_button_click_27_listener() {
      const cert_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.openDetailsModal(cert_r3));
    });
    \u0275\u0275element(28, "i", 47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "button", 48);
    \u0275\u0275listener("click", function CertificatesComponent_div_38_tr_24_Template_button_click_29_listener() {
      const cert_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.downloadPDF(cert_r3));
    });
    \u0275\u0275element(30, "i", 49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "button", 50);
    \u0275\u0275listener("click", function CertificatesComponent_div_38_tr_24_Template_button_click_31_listener() {
      const cert_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.regeneratePin(cert_r3));
    });
    \u0275\u0275element(32, "i", 51);
    \u0275\u0275elementEnd();
    \u0275\u0275template(33, CertificatesComponent_div_38_tr_24_button_33_Template, 2, 0, "button", 52);
    \u0275\u0275elementStart(34, "button", 53);
    \u0275\u0275listener("click", function CertificatesComponent_div_38_tr_24_Template_button_click_34_listener() {
      const cert_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.deleteCertificate(cert_r3.id));
    });
    \u0275\u0275element(35, "i", 54);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const cert_r3 = ctx.$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(cert_r3.certificate_no);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(cert_r3.member_name || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(cert_r3.membership_id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(cert_r3.title);
    \u0275\u0275advance(2);
    \u0275\u0275classMap(cert_r3.type);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(cert_r3.typeLabel || cert_r3.type);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(19, 13, cert_r3.issue_date));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(cert_r3.expiry_date ? \u0275\u0275pipeBind1(22, 15, cert_r3.expiry_date) : "Never");
    \u0275\u0275advance(3);
    \u0275\u0275classMap(cert_r3.status);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(cert_r3.status);
    \u0275\u0275advance(8);
    \u0275\u0275property("ngIf", cert_r3.status === "active");
  }
}
function CertificatesComponent_div_38_tr_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 57);
    \u0275\u0275text(2, "No certificates found");
    \u0275\u0275elementEnd()();
  }
}
function CertificatesComponent_div_38_div_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 58)(1, "button", 59);
    \u0275\u0275listener("click", function CertificatesComponent_div_38_div_26_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.changePage(ctx_r3.currentPage - 1));
    });
    \u0275\u0275text(2, "\u2190 Previous");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 59);
    \u0275\u0275listener("click", function CertificatesComponent_div_38_div_26_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.changePage(ctx_r3.currentPage + 1));
    });
    \u0275\u0275text(6, "Next \u2192");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.currentPage === 1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("Page ", ctx_r3.currentPage, " of ", ctx_r3.totalPages, "");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.currentPage === ctx_r3.totalPages);
  }
}
function CertificatesComponent_div_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32)(1, "div", 33)(2, "table", 34)(3, "thead")(4, "tr")(5, "th");
    \u0275\u0275text(6, "QR");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "Certificate No.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Member");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th");
    \u0275\u0275text(12, "Title");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14, "Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th");
    \u0275\u0275text(16, "Issue Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "th");
    \u0275\u0275text(18, "Expiry Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "th");
    \u0275\u0275text(20, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "th");
    \u0275\u0275text(22, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "tbody");
    \u0275\u0275template(24, CertificatesComponent_div_38_tr_24_Template, 36, 17, "tr", 35)(25, CertificatesComponent_div_38_tr_25_Template, 3, 0, "tr", 36);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(26, CertificatesComponent_div_38_div_26_Template, 7, 4, "div", 37);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(24);
    \u0275\u0275property("ngForOf", ctx_r3.paginatedCertificates);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.filteredCertificates.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.totalPages > 1);
  }
}
function CertificatesComponent_div_39_option_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 96);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r8 = ctx.$implicit;
    \u0275\u0275property("value", m_r8.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", m_r8.full_name, " (", m_r8.membership_id, ") ");
  }
}
function CertificatesComponent_div_39_small_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 87);
    \u0275\u0275text(1, "Loading members\u2026");
    \u0275\u0275elementEnd();
  }
}
function CertificatesComponent_div_39_small_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 87);
    \u0275\u0275element(1, "i", 97);
    \u0275\u0275text(2, " No members found ");
    \u0275\u0275elementEnd();
  }
}
function CertificatesComponent_div_39_div_81_span_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 84);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" Expires: ", \u0275\u0275pipeBind2(3, 1, ctx_r3.form.expiry_date, "MMM d, y"), "");
  }
}
function CertificatesComponent_div_39_div_81_span_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 107);
    \u0275\u0275text(2, " Never expires");
    \u0275\u0275elementEnd();
  }
}
function CertificatesComponent_div_39_div_81_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 98)(1, "div", 99);
    \u0275\u0275element(2, "i", 47);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Certificate Preview");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 100)(6, "div", 101);
    \u0275\u0275element(7, "i", 102);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 103)(9, "h4");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 104);
    \u0275\u0275element(12, "i", 105);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 106)(15, "span");
    \u0275\u0275element(16, "i", 80);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span");
    \u0275\u0275element(20, "i", 82);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275template(23, CertificatesComponent_div_39_div_81_span_23_Template, 4, 4, "span", 36)(24, CertificatesComponent_div_39_div_81_span_24_Template, 3, 0, "span", 36);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(ctx_r3.form.title || "Certificate Title");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r3.getMemberName(ctx_r3.form.member_id) || "Select a member", " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r3.form.type ? \u0275\u0275pipeBind1(18, 6, ctx_r3.form.type) : "Type", "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" Issued: ", \u0275\u0275pipeBind2(22, 8, ctx_r3.form.issue_date, "MMM d, y") || "\u2014", "");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r3.form.expiry_date);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r3.form.expiry_date);
  }
}
function CertificatesComponent_div_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 60);
    \u0275\u0275listener("click", function CertificatesComponent_div_39_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeIssueModalOnBackdrop($event));
    });
    \u0275\u0275elementStart(1, "div", 61)(2, "div", 62)(3, "div", 63)(4, "h3");
    \u0275\u0275element(5, "i", 64);
    \u0275\u0275text(6, " Issue New Certificate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 65);
    \u0275\u0275listener("click", function CertificatesComponent_div_39_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeIssueModal());
    });
    \u0275\u0275text(8, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 66)(10, "form", 67, 0)(12, "div", 68)(13, "div", 69)(14, "label");
    \u0275\u0275element(15, "i", 70);
    \u0275\u0275text(16, " Member ");
    \u0275\u0275elementStart(17, "span", 71);
    \u0275\u0275text(18, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 72)(20, "select", 73);
    \u0275\u0275twoWayListener("ngModelChange", function CertificatesComponent_div_39_Template_select_ngModelChange_20_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.form.member_id, $event) || (ctx_r3.form.member_id = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(21, "option", 74);
    \u0275\u0275text(22, "\u2014 Select a member \u2014");
    \u0275\u0275elementEnd();
    \u0275\u0275template(23, CertificatesComponent_div_39_option_23_Template, 2, 3, "option", 75);
    \u0275\u0275elementEnd();
    \u0275\u0275element(24, "i", 76);
    \u0275\u0275elementEnd();
    \u0275\u0275template(25, CertificatesComponent_div_39_small_25_Template, 2, 0, "small", 77)(26, CertificatesComponent_div_39_small_26_Template, 3, 0, "small", 77);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "div", 69)(28, "label");
    \u0275\u0275element(29, "i", 78);
    \u0275\u0275text(30, " Certificate Title ");
    \u0275\u0275elementStart(31, "span", 71);
    \u0275\u0275text(32, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "input", 79);
    \u0275\u0275twoWayListener("ngModelChange", function CertificatesComponent_div_39_Template_input_ngModelChange_33_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.form.title, $event) || (ctx_r3.form.title = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(34, "div", 68)(35, "div", 69)(36, "label");
    \u0275\u0275element(37, "i", 80);
    \u0275\u0275text(38, " Type ");
    \u0275\u0275elementStart(39, "span", 71);
    \u0275\u0275text(40, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "div", 72)(42, "select", 81);
    \u0275\u0275twoWayListener("ngModelChange", function CertificatesComponent_div_39_Template_select_ngModelChange_42_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.form.type, $event) || (ctx_r3.form.type = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(43, "option", 12);
    \u0275\u0275text(44, "Membership");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "option", 13);
    \u0275\u0275text(46, "CPD");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "option", 14);
    \u0275\u0275text(48, "Specialty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "option", 15);
    \u0275\u0275text(50, "Good Standing");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "option", 16);
    \u0275\u0275text(52, "Attendance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "option", 17);
    \u0275\u0275text(54, "Service");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(55, "i", 76);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(56, "div", 69)(57, "label");
    \u0275\u0275element(58, "i", 82);
    \u0275\u0275text(59, " Issue Date ");
    \u0275\u0275elementStart(60, "span", 71);
    \u0275\u0275text(61, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(62, "input", 83);
    \u0275\u0275twoWayListener("ngModelChange", function CertificatesComponent_div_39_Template_input_ngModelChange_62_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.form.issue_date, $event) || (ctx_r3.form.issue_date = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(63, "div", 68)(64, "div", 69)(65, "label");
    \u0275\u0275element(66, "i", 84);
    \u0275\u0275text(67, " Expiry Date ");
    \u0275\u0275elementStart(68, "span", 85);
    \u0275\u0275text(69, "(optional)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(70, "input", 86);
    \u0275\u0275twoWayListener("ngModelChange", function CertificatesComponent_div_39_Template_input_ngModelChange_70_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.form.expiry_date, $event) || (ctx_r3.form.expiry_date = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(71, "small", 87);
    \u0275\u0275text(72, "Leave blank for no expiry (e.g., lifetime certificates).");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(73, "div", 69);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(74, "div", 88)(75, "label");
    \u0275\u0275element(76, "i", 89);
    \u0275\u0275text(77, " Description ");
    \u0275\u0275elementStart(78, "span", 85);
    \u0275\u0275text(79, "(optional)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(80, "textarea", 90);
    \u0275\u0275twoWayListener("ngModelChange", function CertificatesComponent_div_39_Template_textarea_ngModelChange_80_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.form.description, $event) || (ctx_r3.form.description = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(81, CertificatesComponent_div_39_div_81_Template, 25, 11, "div", 91);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(82, "div", 92)(83, "button", 21);
    \u0275\u0275listener("click", function CertificatesComponent_div_39_Template_button_click_83_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeIssueModal());
    });
    \u0275\u0275element(84, "i", 93);
    \u0275\u0275text(85, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(86, "button", 94);
    \u0275\u0275listener("click", function CertificatesComponent_div_39_Template_button_click_86_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.issueCertificate());
    });
    \u0275\u0275element(87, "i", 95);
    \u0275\u0275text(88);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const issueForm_r9 = \u0275\u0275reference(11);
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(20);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.form.member_id);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r3.membersList);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r3.membersLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r3.membersLoading && ctx_r3.membersList.length === 0);
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.form.title);
    \u0275\u0275advance(9);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.form.type);
    \u0275\u0275advance(20);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.form.issue_date);
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.form.expiry_date);
    \u0275\u0275advance(10);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.form.description);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.form.title || ctx_r3.form.member_id);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r3.isSubmitting || !issueForm_r9.form.valid);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r3.isSubmitting ? "bi-arrow-repeat spin" : "bi-send-fill");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.isSubmitting ? "Issuing\u2026" : "Issue Certificate", " ");
  }
}
function CertificatesComponent_div_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 60);
    \u0275\u0275listener("click", function CertificatesComponent_div_40_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.cancelDelete());
    });
    \u0275\u0275elementStart(1, "div", 108);
    \u0275\u0275listener("click", function CertificatesComponent_div_40_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r10);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 62)(3, "div", 63)(4, "h3");
    \u0275\u0275text(5, "Confirm Delete");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 65);
    \u0275\u0275listener("click", function CertificatesComponent_div_40_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.cancelDelete());
    });
    \u0275\u0275text(7, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 66)(9, "p");
    \u0275\u0275text(10, "Are you sure you want to permanently delete this certificate? This action cannot be undone.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 92)(12, "button", 21);
    \u0275\u0275listener("click", function CertificatesComponent_div_40_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.cancelDelete());
    });
    \u0275\u0275text(13, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 109);
    \u0275\u0275listener("click", function CertificatesComponent_div_40_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.confirmDelete());
    });
    \u0275\u0275text(15, "Delete");
    \u0275\u0275elementEnd()()()()();
  }
}
function CertificatesComponent_div_41_img_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 116, 1);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx_r3.qrCodeDataUrl, \u0275\u0275sanitizeUrl);
  }
}
function CertificatesComponent_div_41_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 117);
    \u0275\u0275text(1, "Generating\u2026");
    \u0275\u0275elementEnd();
  }
}
function CertificatesComponent_div_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 60);
    \u0275\u0275listener("click", function CertificatesComponent_div_41_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeQRModalOnBackdrop($event));
    });
    \u0275\u0275elementStart(1, "div", 110)(2, "div", 62)(3, "div", 63)(4, "h3");
    \u0275\u0275text(5, "Certificate QR Code");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 65);
    \u0275\u0275listener("click", function CertificatesComponent_div_41_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeQRModal());
    });
    \u0275\u0275text(7, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 111)(9, "div", 112);
    \u0275\u0275template(10, CertificatesComponent_div_41_img_10_Template, 2, 1, "img", 113)(11, CertificatesComponent_div_41_div_11_Template, 2, 0, "div", 114);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 115)(13, "p")(14, "strong");
    \u0275\u0275text(15, "Certificate No:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "p")(18, "strong");
    \u0275\u0275text(19, "Verification URL:");
    \u0275\u0275elementEnd();
    \u0275\u0275element(20, "br");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "button", 22);
    \u0275\u0275listener("click", function CertificatesComponent_div_41_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.downloadQR());
    });
    \u0275\u0275text(23, "Download QR Code");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275property("ngIf", ctx_r3.qrCodeDataUrl);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r3.qrCodeDataUrl);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r3.currentCertificate == null ? null : ctx_r3.currentCertificate.certificate_no, "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r3.currentCertificate == null ? null : ctx_r3.currentCertificate.verification_url);
  }
}
function CertificatesComponent_div_42_div_8_div_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "strong");
    \u0275\u0275text(2, "Description:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r3.selectedCertificate.description, "");
  }
}
function CertificatesComponent_div_42_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 119)(1, "div", 120)(2, "div", 121);
    \u0275\u0275listener("click", function CertificatesComponent_div_42_div_8_Template_div_click_2_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.showQRCode(ctx_r3.selectedCertificate));
    });
    \u0275\u0275element(3, "i", 122);
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "Tap to view QR");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 123)(7, "span", 44);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 43);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 124)(12, "div")(13, "strong");
    \u0275\u0275text(14, "Certificate No:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div")(17, "strong");
    \u0275\u0275text(18, "Member:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div")(21, "strong");
    \u0275\u0275text(22, "Membership ID:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div")(25, "strong");
    \u0275\u0275text(26, "Title:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "div")(29, "strong");
    \u0275\u0275text(30, "Issue Date:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(31);
    \u0275\u0275pipe(32, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "div")(34, "strong");
    \u0275\u0275text(35, "Expiry Date:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(36);
    \u0275\u0275pipe(37, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "div")(39, "strong");
    \u0275\u0275text(40, "Verification URL:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "a", 125);
    \u0275\u0275text(42);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(43, CertificatesComponent_div_42_div_8_div_43_Template, 4, 1, "div", 36);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275classMap(ctx_r3.selectedCertificate.status);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.selectedCertificate.status);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r3.selectedCertificate.type);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.selectedCertificate.typeLabel || ctx_r3.selectedCertificate.type);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r3.selectedCertificate.certificate_no, "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r3.selectedCertificate.member_name || "\u2014", "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r3.selectedCertificate.membership_id, "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r3.selectedCertificate.title, "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(32, 15, ctx_r3.selectedCertificate.issue_date), "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r3.selectedCertificate.expiry_date ? \u0275\u0275pipeBind1(37, 17, ctx_r3.selectedCertificate.expiry_date) : "No expiry", "");
    \u0275\u0275advance(5);
    \u0275\u0275property("href", ctx_r3.selectedCertificate.verification_url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.selectedCertificate.verification_url);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.selectedCertificate.description);
  }
}
function CertificatesComponent_div_42_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 60);
    \u0275\u0275listener("click", function CertificatesComponent_div_42_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeDetailsModalOnBackdrop($event));
    });
    \u0275\u0275elementStart(1, "div", 61)(2, "div", 62)(3, "div", 63)(4, "h3");
    \u0275\u0275text(5, "Certificate Details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 65);
    \u0275\u0275listener("click", function CertificatesComponent_div_42_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeDetailsModal());
    });
    \u0275\u0275text(7, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, CertificatesComponent_div_42_div_8_Template, 44, 19, "div", 118);
    \u0275\u0275elementStart(9, "div", 92)(10, "button", 21);
    \u0275\u0275listener("click", function CertificatesComponent_div_42_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeDetailsModal());
    });
    \u0275\u0275text(11, "Close");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 22);
    \u0275\u0275listener("click", function CertificatesComponent_div_42_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.downloadPDF(ctx_r3.selectedCertificate));
    });
    \u0275\u0275text(13, "Download PDF");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275property("ngIf", ctx_r3.selectedCertificate);
  }
}
var CertificatesComponent = class _CertificatesComponent {
  certService;
  membersService;
  toast;
  qrImageElement;
  certificates = [];
  filteredCertificates = [];
  membersList = [];
  membersLoading = false;
  loading = false;
  filters = { search: "", type: "all", status: "all" };
  currentPage = 1;
  pageSize = 8;
  totalPages = 1;
  statsCards = [
    { label: "Total Certificates", value: 0, icon: "bi bi-award", bgColor: "#14362D" },
    { label: "Active", value: 0, icon: "bi bi-check-circle", bgColor: "#10B981" },
    { label: "Expiring Soon", value: 0, icon: "bi bi-hourglass", bgColor: "#F59E0B" },
    { label: "Revoked", value: 0, icon: "bi bi-slash-circle", bgColor: "#DC2626" }
  ];
  showIssueModal = false;
  showQRModal = false;
  showDetailsModal = false;
  showConfirm = false;
  pendingDeleteId = null;
  form = {};
  currentCertificate = null;
  selectedCertificate = null;
  qrCodeDataUrl = null;
  isSubmitting = false;
  constructor(certService, membersService, toast) {
    this.certService = certService;
    this.membersService = membersService;
    this.toast = toast;
  }
  ngOnInit() {
    this.loadCertificates();
    this.loadMembers();
  }
  // ── Data loading ──────────────────────────────────────────────────
  loadCertificates() {
    this.loading = true;
    this.certService.getAll().subscribe({
      next: (res) => {
        this.certificates = (res.data || []).map((c) => this.enrich(c));
        this.applyFilters();
        this.updateStats();
        this.loading = false;
      },
      error: () => {
        this.toast.show("Failed to load certificates", "danger");
        this.loading = false;
      }
    });
  }
  enrich(c) {
    return __spreadProps(__spreadValues({}, c), {
      typeLabel: TYPE_LABEL[c.type] ?? c.type,
      colorClass: TYPE_COLOR[c.type] ?? "cert-blue",
      verification_url: verificationUrl(c),
      membership_id: c.membership_id ?? `PMS-${String(c.user_id).padStart(4, "0")}`
    });
  }
  loadMembers() {
    this.membersLoading = true;
    this.membersService.getMembers().subscribe({
      next: (res) => {
        const raw = res.data || [];
        this.membersList = raw.filter((m) => m.status === "active").map((m) => ({
          id: m.user_id,
          full_name: [m.first_name, m.middle_name, m.last_name].filter(Boolean).join(" "),
          membership_id: `PMS-${String(m.user_id).padStart(4, "0")}`,
          email: m.email
        }));
        this.membersLoading = false;
      },
      error: () => {
        this.toast.show("Could not load members list", "warning");
        this.membersLoading = false;
      }
    });
  }
  // ── Stats ──────────────────────────────────────────────────────────
  updateStats() {
    const now = /* @__PURE__ */ new Date();
    const expiringSoon = this.certificates.filter((c) => {
      if (!c.expiry_date || c.status !== "active")
        return false;
      const diff = (new Date(c.expiry_date).getTime() - now.getTime()) / 864e5;
      return diff <= 30 && diff > 0;
    }).length;
    this.statsCards[0].value = this.certificates.length;
    this.statsCards[1].value = this.certificates.filter((c) => c.status === "active").length;
    this.statsCards[2].value = expiringSoon;
    this.statsCards[3].value = this.certificates.filter((c) => c.status === "revoked").length;
  }
  // ✅ Helper for preview (used in template)
  getMemberName(memberId) {
    const member = this.membersList.find((m) => m.id === memberId);
    return member ? member.full_name : "";
  }
  // ── Filtering / Pagination ────────────────────────────────────────
  applyFilters() {
    let list = [...this.certificates];
    const q = this.filters.search.toLowerCase();
    if (q)
      list = list.filter((c) => (c.member_name ?? "").toLowerCase().includes(q) || c.title.toLowerCase().includes(q) || c.certificate_no.toLowerCase().includes(q));
    if (this.filters.type !== "all")
      list = list.filter((c) => c.type === this.filters.type);
    if (this.filters.status !== "all")
      list = list.filter((c) => c.status === this.filters.status);
    this.filteredCertificates = list.sort((a, b) => new Date(b.issue_date).getTime() - new Date(a.issue_date).getTime());
    this.totalPages = Math.max(1, Math.ceil(this.filteredCertificates.length / this.pageSize));
    this.currentPage = 1;
  }
  get paginatedCertificates() {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredCertificates.slice(start, start + this.pageSize);
  }
  changePage(page) {
    this.currentPage = page;
  }
  resetFilters() {
    this.filters = { search: "", type: "all", status: "all" };
    this.applyFilters();
  }
  // ── Issue Modal ───────────────────────────────────────────────────
  openIssueModal() {
    this.form = {
      member_id: null,
      title: "",
      type: "cpd",
      issue_date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
      expiry_date: "",
      description: ""
    };
    this.showIssueModal = true;
  }
  closeIssueModal() {
    this.showIssueModal = false;
  }
  closeIssueModalOnBackdrop(e) {
    if (e.target.classList.contains("modal"))
      this.closeIssueModal();
  }
  issueCertificate() {
    if (!this.form.member_id || !this.form.title || !this.form.issue_date) {
      this.toast.show("Please fill all required fields", "danger");
      return;
    }
    this.isSubmitting = true;
    this.certService.issue({
      user_id: +this.form.member_id,
      title: this.form.title,
      type: this.form.type,
      issue_date: this.form.issue_date,
      expiry_date: this.form.expiry_date || null,
      description: this.form.description || void 0
    }).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.toast.show(`Certificate "${this.form.title}" issued`, "success");
        this.closeIssueModal();
        this.loadCertificates();
      },
      error: (err) => {
        this.isSubmitting = false;
        this.toast.show(err.error?.message || "Failed to issue certificate", "danger");
      }
    });
  }
  // ── Revoke / Delete ───────────────────────────────────────────────
  revokeCertificate(id) {
    this.certService.revoke(id).subscribe({
      next: () => {
        this.toast.show("Certificate revoked", "warning");
        this.loadCertificates();
      },
      error: () => this.toast.show("Failed to revoke certificate", "danger")
    });
  }
  deleteCertificate(id) {
    this.pendingDeleteId = id;
    this.showConfirm = true;
  }
  confirmDelete() {
    if (this.pendingDeleteId == null)
      return;
    this.certService.delete(this.pendingDeleteId).subscribe({
      next: () => {
        this.toast.show("Certificate deleted", "danger");
        this.loadCertificates();
      },
      error: () => this.toast.show("Failed to delete certificate", "danger")
    });
    this.pendingDeleteId = null;
    this.showConfirm = false;
  }
  cancelDelete() {
    this.pendingDeleteId = null;
    this.showConfirm = false;
  }
  // ── QR Code ───────────────────────────────────────────────────────
  showQRCode(cert) {
    return __async(this, null, function* () {
      this.currentCertificate = cert;
      try {
        this.qrCodeDataUrl = yield QRCode.toDataURL(JSON.stringify({
          cert_no: cert.certificate_no,
          member: cert.member_name,
          title: cert.title,
          issue_date: cert.issue_date,
          verify_url: cert.verification_url
        }), { width: 300, margin: 2 });
      } catch {
        this.qrCodeDataUrl = null;
        this.toast.show("Failed to generate QR code", "danger");
      }
      this.showQRModal = true;
    });
  }
  closeQRModal() {
    this.showQRModal = false;
    this.qrCodeDataUrl = null;
    this.currentCertificate = null;
  }
  closeQRModalOnBackdrop(e) {
    if (e.target.classList.contains("modal"))
      this.closeQRModal();
  }
  downloadQR() {
    if (!this.qrCodeDataUrl)
      return;
    const a = document.createElement("a");
    a.download = `qr_${this.currentCertificate?.certificate_no ?? "cert"}.png`;
    a.href = this.qrCodeDataUrl;
    a.click();
    this.toast.show("QR code downloaded", "success");
  }
  // ── Details Modal ─────────────────────────────────────────────────
  openDetailsModal(cert) {
    this.selectedCertificate = cert;
    this.showDetailsModal = true;
  }
  closeDetailsModal() {
    this.showDetailsModal = false;
    this.selectedCertificate = null;
  }
  closeDetailsModalOnBackdrop(e) {
    if (e.target.classList.contains("modal"))
      this.closeDetailsModal();
  }
  // ── PIN Management ────────────────────────────────────────────────
  regeneratePin(cert) {
    if (!confirm(`Regenerate PIN for certificate "${cert.title}"?
The new PIN will be derived from the member's current PRC license number.`))
      return;
    this.certService.regeneratePin(cert.id).subscribe({
      next: (res) => this.toast.show(res.message ?? "PIN regenerated successfully", "success"),
      error: (err) => this.toast.show(err.error?.message ?? "Failed to regenerate PIN", "danger")
    });
  }
  // ── Download PDF ──────────────────────────────────────────────────
  downloadPDF(cert) {
    const blob = new Blob([`Certificate: ${cert.title}
Member: ${cert.member_name}
Cert No: ${cert.certificate_no}
Issued: ${cert.issue_date}`], { type: "application/pdf" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${cert.certificate_no}.pdf`;
    a.click();
    URL.revokeObjectURL(a.href);
    this.toast.show(`Downloading ${cert.certificate_no}`, "info");
  }
  static \u0275fac = function CertificatesComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CertificatesComponent)(\u0275\u0275directiveInject(CertificateService), \u0275\u0275directiveInject(MembersService), \u0275\u0275directiveInject(ToastService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CertificatesComponent, selectors: [["app-certificates"]], viewQuery: function CertificatesComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuery(_c0, 5);
    }
    if (rf & 2) {
      let _t;
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.qrImageElement = _t.first);
    }
  }, decls: 43, vars: 10, consts: [["issueForm", "ngForm"], ["qrImage", ""], [1, "certificates-dashboard"], [1, "stats-grid"], ["class", "stat-card", 4, "ngFor", "ngForOf"], [1, "action-bar"], [1, "filters-group"], [1, "search-wrapper"], [1, "bi", "bi-search"], ["type", "text", "placeholder", "Search by member, title, cert no\u2026", 3, "ngModelChange", "input", "ngModel"], [1, "filter-select", 3, "ngModelChange", "change", "ngModel"], ["value", "all"], ["value", "membership"], ["value", "cpd"], ["value", "specialty"], ["value", "goodstanding"], ["value", "attendance"], ["value", "service"], ["value", "active"], ["value", "revoked"], ["value", "expired"], [1, "btn-secondary", 3, "click"], [1, "btn-primary", 3, "click"], [1, "bi", "bi-plus-lg"], ["class", "loading-row", 4, "ngIf"], ["class", "card", 4, "ngIf"], ["class", "modal", 3, "click", 4, "ngIf"], [1, "stat-card"], [1, "stat-icon"], [1, "stat-info"], [1, "loading-row"], [1, "bi", "bi-arrow-repeat", "spin"], [1, "card"], [1, "table-responsive"], [1, "certificates-table"], [4, "ngFor", "ngForOf"], [4, "ngIf"], ["class", "pagination", 4, "ngIf"], [1, "qr-cell"], [1, "qr-icon-btn", 3, "click"], [1, "bi", "bi-qr-code"], [1, "cert-id"], [1, "member-info"], [1, "type-badge"], [1, "status-badge"], [1, "actions"], ["title", "View Details", 1, "icon-btn", 3, "click"], [1, "bi", "bi-eye"], ["title", "Download PDF", 1, "icon-btn", 3, "click"], [1, "bi", "bi-file-pdf"], ["title", "Regenerate PIN", 1, "icon-btn", 3, "click"], [1, "bi", "bi-key-fill"], ["class", "icon-btn warning", "title", "Revoke", 3, "click", 4, "ngIf"], ["title", "Delete", 1, "icon-btn", "danger", 3, "click"], [1, "bi", "bi-trash"], ["title", "Revoke", 1, "icon-btn", "warning", 3, "click"], [1, "bi", "bi-slash-circle"], ["colspan", "9", 1, "empty-row"], [1, "pagination"], [3, "click", "disabled"], [1, "modal", 3, "click"], [1, "modal-dialog", "modal-lg"], [1, "modal-content"], [1, "modal-header"], [1, "bi", "bi-award-fill"], [1, "close-btn", 3, "click"], [1, "modal-body"], [1, "issue-cert-form"], [1, "form-row-2"], [1, "form-group"], [1, "bi", "bi-person-badge"], [1, "req"], [1, "select-wrapper"], ["name", "member_id", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel"], ["value", "", "disabled", ""], [3, "value", 4, "ngFor", "ngForOf"], [1, "bi", "bi-chevron-down", "select-icon"], ["class", "form-hint", 4, "ngIf"], [1, "bi", "bi-card-heading"], ["type", "text", "name", "title", "placeholder", "e.g., Board Certification in Cardiology", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "bi", "bi-tag"], ["name", "type", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "bi", "bi-calendar-check"], ["type", "date", "name", "issue_date", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "bi", "bi-calendar-x"], [1, "optional"], ["type", "date", "name", "expiry_date", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "form-hint"], [1, "form-group", "full-width"], [1, "bi", "bi-chat-text"], ["name", "description", "rows", "3", "placeholder", "Additional notes, achievements, or remarks\u2026", 1, "form-control", 3, "ngModelChange", "ngModel"], ["class", "preview-card", 4, "ngIf"], [1, "modal-footer"], [1, "bi", "bi-x-lg"], [1, "btn-primary", 3, "click", "disabled"], [1, "bi", 3, "ngClass"], [3, "value"], [1, "bi", "bi-info-circle"], [1, "preview-card"], [1, "preview-header"], [1, "preview-content"], [1, "preview-icon"], [1, "bi", "bi-patch-check-fill"], [1, "preview-details"], [1, "member-name"], [1, "bi", "bi-person-circle"], [1, "preview-meta"], [1, "bi", "bi-infinity"], [1, "modal-dialog", "modal-sm", 3, "click"], [1, "btn-danger", 3, "click"], [1, "modal-dialog", "modal-sm"], [1, "modal-body", "qr-body"], [1, "qr-container"], ["alt", "QR Code", 3, "src", 4, "ngIf"], ["class", "qr-placeholder", 4, "ngIf"], [1, "qr-info"], ["alt", "QR Code", 3, "src"], [1, "qr-placeholder"], ["class", "modal-body details-body", 4, "ngIf"], [1, "modal-body", "details-body"], [1, "detail-header"], [1, "qr-thumb", 3, "click"], [1, "bi", "bi-qr-code-scan"], [1, "cert-badge"], [1, "detail-grid"], ["target", "_blank", 3, "href"]], template: function CertificatesComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 2)(1, "div", 3);
      \u0275\u0275template(2, CertificatesComponent_div_2_Template, 8, 6, "div", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "div", 5)(4, "div", 6)(5, "div", 7);
      \u0275\u0275element(6, "i", 8);
      \u0275\u0275elementStart(7, "input", 9);
      \u0275\u0275twoWayListener("ngModelChange", function CertificatesComponent_Template_input_ngModelChange_7_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.filters.search, $event) || (ctx.filters.search = $event);
        return $event;
      });
      \u0275\u0275listener("input", function CertificatesComponent_Template_input_input_7_listener() {
        return ctx.applyFilters();
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "select", 10);
      \u0275\u0275twoWayListener("ngModelChange", function CertificatesComponent_Template_select_ngModelChange_8_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.filters.type, $event) || (ctx.filters.type = $event);
        return $event;
      });
      \u0275\u0275listener("change", function CertificatesComponent_Template_select_change_8_listener() {
        return ctx.applyFilters();
      });
      \u0275\u0275elementStart(9, "option", 11);
      \u0275\u0275text(10, "All Types");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "option", 12);
      \u0275\u0275text(12, "Membership");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "option", 13);
      \u0275\u0275text(14, "CPD");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "option", 14);
      \u0275\u0275text(16, "Specialty");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "option", 15);
      \u0275\u0275text(18, "Good Standing");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "option", 16);
      \u0275\u0275text(20, "Attendance");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "option", 17);
      \u0275\u0275text(22, "Service");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(23, "select", 10);
      \u0275\u0275twoWayListener("ngModelChange", function CertificatesComponent_Template_select_ngModelChange_23_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.filters.status, $event) || (ctx.filters.status = $event);
        return $event;
      });
      \u0275\u0275listener("change", function CertificatesComponent_Template_select_change_23_listener() {
        return ctx.applyFilters();
      });
      \u0275\u0275elementStart(24, "option", 11);
      \u0275\u0275text(25, "All Status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "option", 18);
      \u0275\u0275text(27, "Active");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "option", 19);
      \u0275\u0275text(29, "Revoked");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "option", 20);
      \u0275\u0275text(31, "Expired");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(32, "button", 21);
      \u0275\u0275listener("click", function CertificatesComponent_Template_button_click_32_listener() {
        return ctx.resetFilters();
      });
      \u0275\u0275text(33, "Reset");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(34, "button", 22);
      \u0275\u0275listener("click", function CertificatesComponent_Template_button_click_34_listener() {
        return ctx.openIssueModal();
      });
      \u0275\u0275element(35, "i", 23);
      \u0275\u0275text(36, " Issue Certificate ");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(37, CertificatesComponent_div_37_Template, 3, 0, "div", 24)(38, CertificatesComponent_div_38_Template, 27, 3, "div", 25);
      \u0275\u0275elementEnd();
      \u0275\u0275template(39, CertificatesComponent_div_39_Template, 89, 13, "div", 26)(40, CertificatesComponent_div_40_Template, 16, 0, "div", 26)(41, CertificatesComponent_div_41_Template, 24, 4, "div", 26)(42, CertificatesComponent_div_42_Template, 14, 1, "div", 26);
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.statsCards);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.filters.search);
      \u0275\u0275advance();
      \u0275\u0275twoWayProperty("ngModel", ctx.filters.type);
      \u0275\u0275advance(15);
      \u0275\u0275twoWayProperty("ngModel", ctx.filters.status);
      \u0275\u0275advance(14);
      \u0275\u0275property("ngIf", ctx.loading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.loading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showIssueModal);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showConfirm);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showQRModal);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showDetailsModal);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, TitleCasePipe, DatePipe, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, NgModel, NgForm], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.certificates-dashboard[_ngcontent-%COMP%] {\n  background: var(--bg);\n  padding: 28px 32px;\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (max-width: 768px) {\n  .certificates-dashboard[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.stats-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 20px;\n  margin-bottom: 28px;\n}\n.stat-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 18px 20px;\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  cursor: pointer;\n}\n.stat-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border-radius: var(--r);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: white;\n  flex-shrink: 0;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  color: var(--text-medium);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 4px 0 0;\n  font-size: 28px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.action-bar[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 12px 20px;\n  margin-bottom: 24px;\n  display: flex;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 12px;\n  align-items: center;\n  box-shadow: var(--shadow-sm);\n}\n.filters-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n  align-items: center;\n}\n.search-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 40px;\n  padding: 0 14px;\n  gap: 8px;\n  height: 44px;\n  transition: var(--t);\n}\n.search-wrapper[_ngcontent-%COMP%]:focus-within {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.search-wrapper[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--text-muted);\n  font-size: 14px;\n}\n.search-wrapper[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  border: none;\n  background: transparent;\n  outline: none;\n  font-size: 14px;\n  font-weight: 500;\n  width: 200px;\n  color: var(--text-dark);\n}\n.search-wrapper[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  color: var(--text-muted);\n}\n.filter-select[_ngcontent-%COMP%] {\n  height: 44px;\n  padding: 0 12px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  background: var(--bg);\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n  outline: none;\n  cursor: pointer;\n  transition: var(--t);\n}\n.filter-select[_ngcontent-%COMP%]:focus {\n  border-color: var(--accent);\n}\n.btn-primary[_ngcontent-%COMP%], \n.btn-secondary[_ngcontent-%COMP%] {\n  height: 44px;\n  padding: 0 18px;\n  border-radius: var(--r);\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  border: none;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n}\n.btn-primary[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.btn-secondary[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-dark);\n}\n.btn-secondary[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  box-shadow: var(--shadow-sm);\n  overflow: hidden;\n  transition: var(--t);\n}\n.card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.table-responsive[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.certificates-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n.certificates-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.certificates-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 14px 16px;\n  text-align: left;\n  border-bottom: 1px solid var(--border);\n  font-size: 14px;\n}\n.certificates-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: var(--bg);\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  color: var(--text-medium);\n  font-size: 12px;\n}\n.certificates-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  color: var(--text-dark);\n}\n.certificates-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover   td[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n}\n.certificates-table[_ngcontent-%COMP%]   .qr-cell[_ngcontent-%COMP%] {\n  width: 60px;\n  text-align: center;\n}\n.certificates-table[_ngcontent-%COMP%]   .qr-icon-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  width: 44px;\n  height: 44px;\n  border-radius: var(--r);\n  cursor: pointer;\n  font-size: 20px;\n  color: var(--primary);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n}\n.certificates-table[_ngcontent-%COMP%]   .qr-icon-btn[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n}\n.certificates-table[_ngcontent-%COMP%]   .cert-id[_ngcontent-%COMP%] {\n  font-family: monospace;\n  font-size: 12px;\n  color: var(--text-muted);\n}\n.certificates-table[_ngcontent-%COMP%]   .member-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text-dark);\n}\n.certificates-table[_ngcontent-%COMP%]   .member-info[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-medium);\n}\n.certificates-table[_ngcontent-%COMP%]   .type-badge[_ngcontent-%COMP%], \n.certificates-table[_ngcontent-%COMP%]   .status-badge[_ngcontent-%COMP%] {\n  padding: 5px 12px;\n  border-radius: 30px;\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: capitalize;\n  white-space: nowrap;\n}\n.certificates-table[_ngcontent-%COMP%]   .type-badge.membership[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.certificates-table[_ngcontent-%COMP%]   .type-badge.cpd[_ngcontent-%COMP%] {\n  background: #E0E7FF;\n  color: #3730A3;\n}\n.certificates-table[_ngcontent-%COMP%]   .type-badge.specialty[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.certificates-table[_ngcontent-%COMP%]   .type-badge.goodstanding[_ngcontent-%COMP%] {\n  background: #E0F2FE;\n  color: #075985;\n}\n.certificates-table[_ngcontent-%COMP%]   .type-badge.attendance[_ngcontent-%COMP%], \n.certificates-table[_ngcontent-%COMP%]   .type-badge.service[_ngcontent-%COMP%] {\n  background: #F3E8FF;\n  color: #6B21A5;\n}\n.certificates-table[_ngcontent-%COMP%]   .status-badge.active[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.certificates-table[_ngcontent-%COMP%]   .status-badge.revoked[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: #991B1B;\n}\n.certificates-table[_ngcontent-%COMP%]   .status-badge.expired[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.certificates-table[_ngcontent-%COMP%]   .actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4px;\n  align-items: center;\n}\n.certificates-table[_ngcontent-%COMP%]   .icon-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  width: 44px;\n  height: 44px;\n  border-radius: var(--r);\n  cursor: pointer;\n  font-size: 18px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n  color: var(--text-medium);\n}\n.certificates-table[_ngcontent-%COMP%]   .icon-btn[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  color: var(--accent);\n}\n.certificates-table[_ngcontent-%COMP%]   .icon-btn.warning[_ngcontent-%COMP%]:hover {\n  background: #FEF3C7;\n  color: var(--warning);\n}\n.certificates-table[_ngcontent-%COMP%]   .icon-btn.danger[_ngcontent-%COMP%]:hover {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.certificates-table[_ngcontent-%COMP%]   .empty-row[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 56px;\n  color: var(--text-muted);\n  font-size: 15px;\n}\n.pagination[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 10px;\n  padding: 14px 20px;\n  border-top: 1px solid var(--border);\n}\n.pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  height: 44px;\n  padding: 0 16px;\n  border-radius: var(--r);\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n  color: var(--text-dark);\n}\n.pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: var(--accent);\n  background: var(--accent-light);\n  color: var(--primary);\n}\n.pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.pagination[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--text-medium);\n  display: inline-flex;\n  align-items: center;\n}\n.modal[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.55);\n  backdrop-filter: blur(4px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n  padding: 20px;\n  animation: _ngcontent-%COMP%_fadeIn 200ms ease;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n.modal-dialog[_ngcontent-%COMP%] {\n  width: 90%;\n  max-width: 650px;\n  max-height: 90vh;\n  overflow-y: auto;\n  background: var(--card);\n  border-radius: var(--r-xl);\n  box-shadow: var(--shadow-lg);\n  animation: _ngcontent-%COMP%_slideUp 250ms cubic-bezier(0.2, 0.9, 0.4, 1.1);\n}\n.modal-dialog.modal-sm[_ngcontent-%COMP%] {\n  max-width: 500px;\n}\n.modal-dialog.modal-lg[_ngcontent-%COMP%] {\n  max-width: 800px;\n}\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 16px 24px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n}\n.modal-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], \n.modal-header[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 800;\n}\n.modal-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.15);\n  border: none;\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  font-size: 20px;\n  cursor: pointer;\n  color: white;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n}\n.modal-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]:hover {\n  background: var(--danger);\n  transform: rotate(90deg);\n}\n.modal-body[_ngcontent-%COMP%] {\n  padding: 24px;\n  color: var(--text-dark);\n}\n.modal-footer[_ngcontent-%COMP%] {\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  background: var(--card);\n}\n.issue-cert-form[_ngcontent-%COMP%]   .form-row-2[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n  margin-bottom: 16px;\n}\n@media (max-width: 640px) {\n  .issue-cert-form[_ngcontent-%COMP%]   .form-row-2[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 12px;\n  }\n}\n.issue-cert-form[_ngcontent-%COMP%]   .full-width[_ngcontent-%COMP%] {\n  grid-column: span 2;\n}\n@media (max-width: 640px) {\n  .issue-cert-form[_ngcontent-%COMP%]   .full-width[_ngcontent-%COMP%] {\n    grid-column: span 1;\n  }\n}\n.issue-cert-form[_ngcontent-%COMP%]   .optional[_ngcontent-%COMP%] {\n  font-weight: 400;\n  font-size: 10px;\n  color: var(--text-muted);\n  margin-left: 6px;\n}\n.issue-cert-form[_ngcontent-%COMP%]   .req[_ngcontent-%COMP%] {\n  color: var(--danger);\n  margin-left: 4px;\n}\n.select-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n}\n.select-wrapper[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%] {\n  appearance: none;\n  padding-right: 36px;\n  cursor: pointer;\n}\n.select-wrapper[_ngcontent-%COMP%]   .select-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 14px;\n  top: 50%;\n  transform: translateY(-50%);\n  pointer-events: none;\n  color: var(--text-muted);\n  font-size: 14px;\n}\n.form-hint[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 11px;\n  color: var(--text-muted);\n  margin-top: 6px;\n}\n.form-hint[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 11px;\n  margin-right: 2px;\n}\n.preview-card[_ngcontent-%COMP%] {\n  margin-top: 24px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n}\n.preview-card[_ngcontent-%COMP%]   .preview-header[_ngcontent-%COMP%] {\n  padding: 10px 16px;\n  background:\n    linear-gradient(\n      90deg,\n      var(--accent-light),\n      var(--card));\n  border-bottom: 1px solid var(--border);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.preview-card[_ngcontent-%COMP%]   .preview-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 14px;\n}\n.preview-card[_ngcontent-%COMP%]   .preview-header[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n}\n.preview-card[_ngcontent-%COMP%]   .preview-content[_ngcontent-%COMP%] {\n  padding: 16px;\n  display: flex;\n  gap: 16px;\n  align-items: flex-start;\n}\n@media (max-width: 480px) {\n  .preview-card[_ngcontent-%COMP%]   .preview-content[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n}\n.preview-card[_ngcontent-%COMP%]   .preview-content[_ngcontent-%COMP%]   .preview-icon[_ngcontent-%COMP%] {\n  width: 56px;\n  height: 56px;\n  background: var(--primary);\n  border-radius: 30px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.preview-card[_ngcontent-%COMP%]   .preview-content[_ngcontent-%COMP%]   .preview-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 28px;\n  color: white;\n}\n.preview-card[_ngcontent-%COMP%]   .preview-content[_ngcontent-%COMP%]   .preview-details[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.preview-card[_ngcontent-%COMP%]   .preview-content[_ngcontent-%COMP%]   .preview-details[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 4px;\n}\n.preview-card[_ngcontent-%COMP%]   .preview-content[_ngcontent-%COMP%]   .preview-details[_ngcontent-%COMP%]   .member-name[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0 0 8px;\n}\n.preview-card[_ngcontent-%COMP%]   .preview-content[_ngcontent-%COMP%]   .preview-details[_ngcontent-%COMP%]   .member-name[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 4px;\n  color: var(--accent);\n}\n.preview-card[_ngcontent-%COMP%]   .preview-content[_ngcontent-%COMP%]   .preview-details[_ngcontent-%COMP%]   .preview-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n  font-size: 11px;\n  color: var(--text-muted);\n}\n.preview-card[_ngcontent-%COMP%]   .preview-content[_ngcontent-%COMP%]   .preview-details[_ngcontent-%COMP%]   .preview-meta[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  background: var(--card);\n  padding: 3px 8px;\n  border-radius: 20px;\n  border: 1px solid var(--border);\n}\n.preview-card[_ngcontent-%COMP%]   .preview-content[_ngcontent-%COMP%]   .preview-details[_ngcontent-%COMP%]   .preview-meta[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 10px;\n}\n.form-group[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n  margin-bottom: 6px;\n}\n.form-group[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 44px;\n  padding: 10px 14px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  font-size: 14px;\n  font-weight: 500;\n  background: var(--bg);\n  color: var(--text-dark);\n  transition: var(--t);\n}\n.form-group[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.form-group[_ngcontent-%COMP%]   textarea.form-control[_ngcontent-%COMP%] {\n  min-height: 80px;\n  resize: vertical;\n}\n.btn-danger[_ngcontent-%COMP%] {\n  background: var(--danger);\n  color: white;\n  border: none;\n  padding: 10px 20px;\n  border-radius: var(--r);\n  font-weight: 700;\n  font-size: 14px;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-danger[_ngcontent-%COMP%]:hover {\n  background: #B91C1C;\n  transform: translateY(-1px);\n}\n.qr-body[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 20px 24px;\n}\n.qr-container[_ngcontent-%COMP%] {\n  background: white;\n  padding: 14px;\n  display: inline-block;\n  border-radius: var(--r-lg);\n  margin-bottom: 12px;\n  border: 1px solid var(--border);\n  box-shadow: var(--shadow-sm);\n}\n.qr-container[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 200px;\n  height: 200px;\n  display: block;\n}\n.qr-info[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-medium);\n  word-break: break-all;\n  margin: 10px 0;\n  text-align: left;\n}\n.detail-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 20px;\n}\n.detail-header[_ngcontent-%COMP%]   .qr-thumb[_ngcontent-%COMP%] {\n  background: var(--bg);\n  padding: 6px 14px;\n  border-radius: 20px;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--text-medium);\n  border: 1px solid var(--border);\n  transition: var(--t);\n}\n.detail-header[_ngcontent-%COMP%]   .qr-thumb[_ngcontent-%COMP%]:hover {\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.detail-header[_ngcontent-%COMP%]   .cert-badge[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\n.detail-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 14px;\n}\n@media (max-width: 600px) {\n  .detail-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.detail-grid[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--text-dark);\n}\n.detail-grid[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  color: var(--text-medium);\n  margin-bottom: 2px;\n}\n.detail-grid[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: var(--accent);\n  text-decoration: none;\n  word-break: break-all;\n}\n.detail-grid[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.loading-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 32px;\n  color: var(--text-muted);\n  font-size: 14px;\n}\n.spin[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.toast-notification[_ngcontent-%COMP%] {\n  position: fixed;\n  bottom: 24px;\n  right: 24px;\n  background: var(--success);\n  color: white;\n  padding: 12px 20px;\n  border-radius: var(--r-lg);\n  display: flex;\n  gap: 12px;\n  align-items: center;\n  z-index: 1100;\n  box-shadow: var(--shadow-lg);\n  font-size: 13px;\n  font-weight: 700;\n}\n.toast-notification.danger[_ngcontent-%COMP%] {\n  background: var(--danger);\n}\n.toast-notification[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: white;\n  font-size: 18px;\n  cursor: pointer;\n  padding: 0;\n  line-height: 1;\n}\n@media (max-width: 768px) {\n  .certificates-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n   .certificates-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n    padding: 10px 10px;\n    font-size: 12px;\n  }\n  .action-bar[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .filters-group[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .search-wrapper[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n    width: auto;\n  }\n  .detail-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=certificates.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CertificatesComponent, [{
    type: Component,
    args: [{ selector: "app-certificates", standalone: true, imports: [CommonModule, FormsModule], template: `<div class="certificates-dashboard">

  <!-- Stats Cards -->
  <div class="stats-grid">
    <div class="stat-card" *ngFor="let stat of statsCards">
      <div class="stat-icon" [style.backgroundColor]="stat.bgColor">
        <i [class]="stat.icon"></i>
      </div>
      <div class="stat-info">
        <span>{{ stat.label }}</span>
        <h2>{{ stat.value }}</h2>
      </div>
    </div>
  </div>

  <!-- Filters & Actions -->
  <div class="action-bar">
    <div class="filters-group">
      <div class="search-wrapper">
        <i class="bi bi-search"></i>
        <input type="text" [(ngModel)]="filters.search" placeholder="Search by member, title, cert no\u2026" (input)="applyFilters()">
      </div>
      <select [(ngModel)]="filters.type" (change)="applyFilters()" class="filter-select">
        <option value="all">All Types</option>
        <option value="membership">Membership</option>
        <option value="cpd">CPD</option>
        <option value="specialty">Specialty</option>
        <option value="goodstanding">Good Standing</option>
        <option value="attendance">Attendance</option>
        <option value="service">Service</option>
      </select>
      <select [(ngModel)]="filters.status" (change)="applyFilters()" class="filter-select">
        <option value="all">All Status</option>
        <option value="active">Active</option>
        <option value="revoked">Revoked</option>
        <option value="expired">Expired</option>
      </select>
      <button class="btn-secondary" (click)="resetFilters()">Reset</button>
    </div>
    <button class="btn-primary" (click)="openIssueModal()">
      <i class="bi bi-plus-lg"></i> Issue Certificate
    </button>
  </div>

  <!-- Loading state -->
  <div class="loading-row" *ngIf="loading">
    <i class="bi bi-arrow-repeat spin"></i> Loading certificates\u2026
  </div>

  <!-- Certificates Table -->
  <div class="card" *ngIf="!loading">
    <div class="table-responsive">
      <table class="certificates-table">
        <thead>
          <tr>
            <th>QR</th>
            <th>Certificate No.</th>
            <th>Member</th>
            <th>Title</th>
            <th>Type</th>
            <th>Issue Date</th>
            <th>Expiry Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let cert of paginatedCertificates">
            <td class="qr-cell">
              <button class="qr-icon-btn" (click)="showQRCode(cert)">
                <i class="bi bi-qr-code"></i>
              </button>
            </td>
            <td class="cert-id">{{ cert.certificate_no }}</td>
            <td>
              <div class="member-info">
                <strong>{{ cert.member_name || '\u2014' }}</strong>
                <small>{{ cert.membership_id }}</small>
              </div>
            </td>
            <td>{{ cert.title }}</td>
            <td><span class="type-badge" [class]="cert.type">{{ $any(cert).typeLabel || cert.type }}</span></td>
            <td>{{ cert.issue_date | date }}</td>
            <td>{{ cert.expiry_date ? (cert.expiry_date | date) : 'Never' }}</td>
            <td>
              <span class="status-badge" [class]="cert.status">{{ cert.status }}</span>
            </td>
            <td class="actions">
              <button class="icon-btn" title="View Details" (click)="openDetailsModal(cert)"><i class="bi bi-eye"></i></button>
              <button class="icon-btn" title="Download PDF" (click)="downloadPDF(cert)"><i class="bi bi-file-pdf"></i></button>
              <button class="icon-btn" title="Regenerate PIN" (click)="regeneratePin(cert)"><i class="bi bi-key-fill"></i></button>
              <button *ngIf="cert.status === 'active'" class="icon-btn warning" title="Revoke" (click)="revokeCertificate(cert.id)"><i class="bi bi-slash-circle"></i></button>
              <button class="icon-btn danger" title="Delete" (click)="deleteCertificate(cert.id)"><i class="bi bi-trash"></i></button>
            </td>
          </tr>
          <tr *ngIf="filteredCertificates.length === 0">
            <td colspan="9" class="empty-row">No certificates found</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="pagination" *ngIf="totalPages > 1">
      <button [disabled]="currentPage === 1" (click)="changePage(currentPage-1)">\u2190 Previous</button>
      <span>Page {{ currentPage }} of {{ totalPages }}</span>
      <button [disabled]="currentPage === totalPages" (click)="changePage(currentPage+1)">Next \u2192</button>
    </div>
  </div>
</div>

<!-- Issue Certificate Modal (Enhanced) -->
<div class="modal" *ngIf="showIssueModal" (click)="closeIssueModalOnBackdrop($event)">
  <div class="modal-dialog modal-lg">
    <div class="modal-content">
      <div class="modal-header">
        <h3><i class="bi bi-award-fill"></i> Issue New Certificate</h3>
        <button class="close-btn" (click)="closeIssueModal()">&times;</button>
      </div>
      <div class="modal-body">
        <form #issueForm="ngForm" class="issue-cert-form">
          <!-- Two\u2011column layout -->
          <div class="form-row-2">
            <div class="form-group">
              <label><i class="bi bi-person-badge"></i> Member <span class="req">*</span></label>
              <div class="select-wrapper">
                <select [(ngModel)]="form.member_id" name="member_id" class="form-control" required>
                  <option value="" disabled>\u2014 Select a member \u2014</option>
                  <option *ngFor="let m of membersList" [value]="m.id">
                    {{ m.full_name }} ({{ m.membership_id }})
                  </option>
                </select>
                <i class="bi bi-chevron-down select-icon"></i>
              </div>
              <small class="form-hint" *ngIf="membersLoading">Loading members\u2026</small>
              <small class="form-hint" *ngIf="!membersLoading && membersList.length === 0">
                <i class="bi bi-info-circle"></i> No members found
              </small>
            </div>

            <div class="form-group">
              <label><i class="bi bi-card-heading"></i> Certificate Title <span class="req">*</span></label>
              <input type="text" [(ngModel)]="form.title" name="title" class="form-control"
                     placeholder="e.g., Board Certification in Cardiology" required>
            </div>
          </div>

          <div class="form-row-2">
            <div class="form-group">
              <label><i class="bi bi-tag"></i> Type <span class="req">*</span></label>
              <div class="select-wrapper">
                <select [(ngModel)]="form.type" name="type" class="form-control" required>
                  <option value="membership">Membership</option>
                  <option value="cpd">CPD</option>
                  <option value="specialty">Specialty</option>
                  <option value="goodstanding">Good Standing</option>
                  <option value="attendance">Attendance</option>
                  <option value="service">Service</option>
                </select>
                <i class="bi bi-chevron-down select-icon"></i>
              </div>
            </div>

            <div class="form-group">
              <label><i class="bi bi-calendar-check"></i> Issue Date <span class="req">*</span></label>
              <input type="date" [(ngModel)]="form.issue_date" name="issue_date" class="form-control" required>
            </div>
          </div>

          <div class="form-row-2">
            <div class="form-group">
              <label><i class="bi bi-calendar-x"></i> Expiry Date <span class="optional">(optional)</span></label>
              <input type="date" [(ngModel)]="form.expiry_date" name="expiry_date" class="form-control">
              <small class="form-hint">Leave blank for no expiry (e.g., lifetime certificates).</small>
            </div>
            <div class="form-group"></div>
          </div>

          <div class="form-group full-width">
            <label><i class="bi bi-chat-text"></i> Description <span class="optional">(optional)</span></label>
            <textarea [(ngModel)]="form.description" name="description" rows="3" class="form-control"
                      placeholder="Additional notes, achievements, or remarks\u2026"></textarea>
          </div>
        </form>

        <!-- Live Preview Card -->
        <div class="preview-card" *ngIf="form.title || form.member_id">
          <div class="preview-header">
            <i class="bi bi-eye"></i>
            <span>Certificate Preview</span>
          </div>
          <div class="preview-content">
            <div class="preview-icon">
              <i class="bi bi-patch-check-fill"></i>
            </div>
            <div class="preview-details">
              <h4>{{ form.title || 'Certificate Title' }}</h4>
              <p class="member-name">
                <i class="bi bi-person-circle"></i>
                {{ getMemberName(form.member_id) || 'Select a member' }}
              </p>
              <div class="preview-meta">
                <span><i class="bi bi-tag"></i> {{ form.type ? (form.type | titlecase) : 'Type' }}</span>
                <!-- \u2705 FIXED DATE PIPE SYNTAX -->
                <span><i class="bi bi-calendar-check"></i> Issued: {{ (form.issue_date | date:'MMM d, y') || '\u2014' }}</span>
                <span *ngIf="form.expiry_date"><i class="bi bi-calendar-x"></i> Expires: {{ form.expiry_date | date:'MMM d, y' }}</span>
                <span *ngIf="!form.expiry_date"><i class="bi bi-infinity"></i> Never expires</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="modal-footer">
        <button class="btn-secondary" (click)="closeIssueModal()">
          <i class="bi bi-x-lg"></i> Cancel
        </button>
        <button class="btn-primary" (click)="issueCertificate()" [disabled]="isSubmitting || !issueForm.form.valid">
          <i class="bi" [ngClass]="isSubmitting ? 'bi-arrow-repeat spin' : 'bi-send-fill'"></i>
          {{ isSubmitting ? 'Issuing\u2026' : 'Issue Certificate' }}
        </button>
      </div>
    </div>
  </div>
</div>

<!-- Confirm Delete Modal -->
<div class="modal" *ngIf="showConfirm" (click)="cancelDelete()">
  <div class="modal-dialog modal-sm" (click)="$event.stopPropagation()">
    <div class="modal-content">
      <div class="modal-header">
        <h3>Confirm Delete</h3>
        <button class="close-btn" (click)="cancelDelete()">&times;</button>
      </div>
      <div class="modal-body">
        <p>Are you sure you want to permanently delete this certificate? This action cannot be undone.</p>
      </div>
      <div class="modal-footer">
        <button class="btn-secondary" (click)="cancelDelete()">Cancel</button>
        <button class="btn-danger" (click)="confirmDelete()">Delete</button>
      </div>
    </div>
  </div>
</div>

<!-- QR Code Modal -->
<div class="modal" *ngIf="showQRModal" (click)="closeQRModalOnBackdrop($event)">
  <div class="modal-dialog modal-sm">
    <div class="modal-content">
      <div class="modal-header">
        <h3>Certificate QR Code</h3>
        <button class="close-btn" (click)="closeQRModal()">&times;</button>
      </div>
      <div class="modal-body qr-body">
        <div class="qr-container">
          <img #qrImage [src]="qrCodeDataUrl" alt="QR Code" *ngIf="qrCodeDataUrl">
          <div *ngIf="!qrCodeDataUrl" class="qr-placeholder">Generating\u2026</div>
        </div>
        <div class="qr-info">
          <p><strong>Certificate No:</strong> {{ $any(currentCertificate)?.certificate_no }}</p>
          <p><strong>Verification URL:</strong><br>{{ $any(currentCertificate)?.verification_url }}</p>
        </div>
        <button class="btn-primary" (click)="downloadQR()">Download QR Code</button>
      </div>
    </div>
  </div>
</div>

<!-- Details Modal -->
<div class="modal" *ngIf="showDetailsModal" (click)="closeDetailsModalOnBackdrop($event)">
  <div class="modal-dialog modal-lg">
    <div class="modal-content">
      <div class="modal-header">
        <h3>Certificate Details</h3>
        <button class="close-btn" (click)="closeDetailsModal()">&times;</button>
      </div>
      <div class="modal-body details-body" *ngIf="selectedCertificate">
        <div class="detail-header">
          <div class="qr-thumb" (click)="showQRCode(selectedCertificate)">
            <i class="bi bi-qr-code-scan"></i>
            <span>Tap to view QR</span>
          </div>
          <div class="cert-badge">
            <span class="status-badge" [class]="selectedCertificate.status">{{ selectedCertificate.status }}</span>
            <span class="type-badge" [class]="selectedCertificate.type">{{ $any(selectedCertificate).typeLabel || selectedCertificate.type }}</span>
          </div>
        </div>
        <div class="detail-grid">
          <div><strong>Certificate No:</strong> {{ selectedCertificate.certificate_no }}</div>
          <div><strong>Member:</strong> {{ selectedCertificate.member_name || '\u2014' }}</div>
          <div><strong>Membership ID:</strong> {{ selectedCertificate.membership_id }}</div>
          <div><strong>Title:</strong> {{ selectedCertificate.title }}</div>
          <div><strong>Issue Date:</strong> {{ selectedCertificate.issue_date | date }}</div>
          <div><strong>Expiry Date:</strong> {{ selectedCertificate.expiry_date ? (selectedCertificate.expiry_date | date) : 'No expiry' }}</div>
          <div><strong>Verification URL:</strong>
            <a [href]="$any(selectedCertificate).verification_url" target="_blank">{{ $any(selectedCertificate).verification_url }}</a>
          </div>
          <div *ngIf="selectedCertificate.description"><strong>Description:</strong> {{ selectedCertificate.description }}</div>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn-secondary" (click)="closeDetailsModal()">Close</button>
        <button class="btn-primary" (click)="downloadPDF(selectedCertificate!)">Download PDF</button>
      </div>
    </div>
  </div>
</div>`, styles: ['/* src/app/pages/admin/certificates/certificates.css */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.certificates-dashboard {\n  background: var(--bg);\n  padding: 28px 32px;\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (max-width: 768px) {\n  .certificates-dashboard {\n    padding: 16px;\n  }\n}\n.stats-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 20px;\n  margin-bottom: 28px;\n}\n.stat-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 18px 20px;\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  cursor: pointer;\n}\n.stat-card:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.stat-card .stat-icon {\n  width: 48px;\n  height: 48px;\n  border-radius: var(--r);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: white;\n  flex-shrink: 0;\n}\n.stat-card .stat-info {\n  flex: 1;\n}\n.stat-card .stat-info span {\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  color: var(--text-medium);\n}\n.stat-card .stat-info h2 {\n  margin: 4px 0 0;\n  font-size: 28px;\n  font-weight: 800;\n  color: var(--text-dark);\n}\n.action-bar {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 12px 20px;\n  margin-bottom: 24px;\n  display: flex;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 12px;\n  align-items: center;\n  box-shadow: var(--shadow-sm);\n}\n.filters-group {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n  align-items: center;\n}\n.search-wrapper {\n  display: flex;\n  align-items: center;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 40px;\n  padding: 0 14px;\n  gap: 8px;\n  height: 44px;\n  transition: var(--t);\n}\n.search-wrapper:focus-within {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.search-wrapper i {\n  color: var(--text-muted);\n  font-size: 14px;\n}\n.search-wrapper input {\n  border: none;\n  background: transparent;\n  outline: none;\n  font-size: 14px;\n  font-weight: 500;\n  width: 200px;\n  color: var(--text-dark);\n}\n.search-wrapper input::placeholder {\n  color: var(--text-muted);\n}\n.filter-select {\n  height: 44px;\n  padding: 0 12px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  background: var(--bg);\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n  outline: none;\n  cursor: pointer;\n  transition: var(--t);\n}\n.filter-select:focus {\n  border-color: var(--accent);\n}\n.btn-primary,\n.btn-secondary {\n  height: 44px;\n  padding: 0 18px;\n  border-radius: var(--r);\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  border: none;\n}\n.btn-primary {\n  background: var(--primary);\n  color: white;\n}\n.btn-primary:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.btn-secondary {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-dark);\n}\n.btn-secondary:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  box-shadow: var(--shadow-sm);\n  overflow: hidden;\n  transition: var(--t);\n}\n.card:hover {\n  box-shadow: var(--shadow-md);\n}\n.table-responsive {\n  overflow-x: auto;\n}\n.certificates-table {\n  width: 100%;\n  border-collapse: collapse;\n}\n.certificates-table th,\n.certificates-table td {\n  padding: 14px 16px;\n  text-align: left;\n  border-bottom: 1px solid var(--border);\n  font-size: 14px;\n}\n.certificates-table th {\n  background: var(--bg);\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  color: var(--text-medium);\n  font-size: 12px;\n}\n.certificates-table td {\n  color: var(--text-dark);\n}\n.certificates-table tr:hover td {\n  background: var(--accent-light);\n}\n.certificates-table .qr-cell {\n  width: 60px;\n  text-align: center;\n}\n.certificates-table .qr-icon-btn {\n  background: none;\n  border: none;\n  width: 44px;\n  height: 44px;\n  border-radius: var(--r);\n  cursor: pointer;\n  font-size: 20px;\n  color: var(--primary);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n}\n.certificates-table .qr-icon-btn:hover {\n  background: var(--accent-light);\n}\n.certificates-table .cert-id {\n  font-family: monospace;\n  font-size: 12px;\n  color: var(--text-muted);\n}\n.certificates-table .member-info strong {\n  display: block;\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text-dark);\n}\n.certificates-table .member-info small {\n  font-size: 12px;\n  color: var(--text-medium);\n}\n.certificates-table .type-badge,\n.certificates-table .status-badge {\n  padding: 5px 12px;\n  border-radius: 30px;\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: capitalize;\n  white-space: nowrap;\n}\n.certificates-table .type-badge.membership {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.certificates-table .type-badge.cpd {\n  background: #E0E7FF;\n  color: #3730A3;\n}\n.certificates-table .type-badge.specialty {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.certificates-table .type-badge.goodstanding {\n  background: #E0F2FE;\n  color: #075985;\n}\n.certificates-table .type-badge.attendance,\n.certificates-table .type-badge.service {\n  background: #F3E8FF;\n  color: #6B21A5;\n}\n.certificates-table .status-badge.active {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.certificates-table .status-badge.revoked {\n  background: #FEE2E2;\n  color: #991B1B;\n}\n.certificates-table .status-badge.expired {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.certificates-table .actions {\n  display: flex;\n  gap: 4px;\n  align-items: center;\n}\n.certificates-table .icon-btn {\n  background: none;\n  border: none;\n  width: 44px;\n  height: 44px;\n  border-radius: var(--r);\n  cursor: pointer;\n  font-size: 18px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n  color: var(--text-medium);\n}\n.certificates-table .icon-btn:hover {\n  background: var(--accent-light);\n  color: var(--accent);\n}\n.certificates-table .icon-btn.warning:hover {\n  background: #FEF3C7;\n  color: var(--warning);\n}\n.certificates-table .icon-btn.danger:hover {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.certificates-table .empty-row td {\n  text-align: center;\n  padding: 56px;\n  color: var(--text-muted);\n  font-size: 15px;\n}\n.pagination {\n  display: flex;\n  justify-content: flex-end;\n  gap: 10px;\n  padding: 14px 20px;\n  border-top: 1px solid var(--border);\n}\n.pagination button {\n  background: var(--card);\n  border: 1px solid var(--border);\n  height: 44px;\n  padding: 0 16px;\n  border-radius: var(--r);\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n  color: var(--text-dark);\n}\n.pagination button:hover:not(:disabled) {\n  border-color: var(--accent);\n  background: var(--accent-light);\n  color: var(--primary);\n}\n.pagination button:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.pagination span {\n  font-size: 14px;\n  color: var(--text-medium);\n  display: inline-flex;\n  align-items: center;\n}\n.modal {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.55);\n  backdrop-filter: blur(4px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n  padding: 20px;\n  animation: fadeIn 200ms ease;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n.modal-dialog {\n  width: 90%;\n  max-width: 650px;\n  max-height: 90vh;\n  overflow-y: auto;\n  background: var(--card);\n  border-radius: var(--r-xl);\n  box-shadow: var(--shadow-lg);\n  animation: slideUp 250ms cubic-bezier(0.2, 0.9, 0.4, 1.1);\n}\n.modal-dialog.modal-sm {\n  max-width: 500px;\n}\n.modal-dialog.modal-lg {\n  max-width: 800px;\n}\n@keyframes slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.modal-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 16px 24px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n}\n.modal-header h3,\n.modal-header h5 {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 800;\n}\n.modal-header .close-btn {\n  background: rgba(255, 255, 255, 0.15);\n  border: none;\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  font-size: 20px;\n  cursor: pointer;\n  color: white;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  transition: var(--t);\n}\n.modal-header .close-btn:hover {\n  background: var(--danger);\n  transform: rotate(90deg);\n}\n.modal-body {\n  padding: 24px;\n  color: var(--text-dark);\n}\n.modal-footer {\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  background: var(--card);\n}\n.issue-cert-form .form-row-2 {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n  margin-bottom: 16px;\n}\n@media (max-width: 640px) {\n  .issue-cert-form .form-row-2 {\n    grid-template-columns: 1fr;\n    gap: 12px;\n  }\n}\n.issue-cert-form .full-width {\n  grid-column: span 2;\n}\n@media (max-width: 640px) {\n  .issue-cert-form .full-width {\n    grid-column: span 1;\n  }\n}\n.issue-cert-form .optional {\n  font-weight: 400;\n  font-size: 10px;\n  color: var(--text-muted);\n  margin-left: 6px;\n}\n.issue-cert-form .req {\n  color: var(--danger);\n  margin-left: 4px;\n}\n.select-wrapper {\n  position: relative;\n}\n.select-wrapper .form-control {\n  appearance: none;\n  padding-right: 36px;\n  cursor: pointer;\n}\n.select-wrapper .select-icon {\n  position: absolute;\n  right: 14px;\n  top: 50%;\n  transform: translateY(-50%);\n  pointer-events: none;\n  color: var(--text-muted);\n  font-size: 14px;\n}\n.form-hint {\n  display: block;\n  font-size: 11px;\n  color: var(--text-muted);\n  margin-top: 6px;\n}\n.form-hint i {\n  font-size: 11px;\n  margin-right: 2px;\n}\n.preview-card {\n  margin-top: 24px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n}\n.preview-card .preview-header {\n  padding: 10px 16px;\n  background:\n    linear-gradient(\n      90deg,\n      var(--accent-light),\n      var(--card));\n  border-bottom: 1px solid var(--border);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.preview-card .preview-header i {\n  color: var(--accent);\n  font-size: 14px;\n}\n.preview-card .preview-header span {\n  font-size: 12px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n}\n.preview-card .preview-content {\n  padding: 16px;\n  display: flex;\n  gap: 16px;\n  align-items: flex-start;\n}\n@media (max-width: 480px) {\n  .preview-card .preview-content {\n    flex-direction: column;\n  }\n}\n.preview-card .preview-content .preview-icon {\n  width: 56px;\n  height: 56px;\n  background: var(--primary);\n  border-radius: 30px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.preview-card .preview-content .preview-icon i {\n  font-size: 28px;\n  color: white;\n}\n.preview-card .preview-content .preview-details {\n  flex: 1;\n}\n.preview-card .preview-content .preview-details h4 {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 4px;\n}\n.preview-card .preview-content .preview-details .member-name {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0 0 8px;\n}\n.preview-card .preview-content .preview-details .member-name i {\n  margin-right: 4px;\n  color: var(--accent);\n}\n.preview-card .preview-content .preview-details .preview-meta {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n  font-size: 11px;\n  color: var(--text-muted);\n}\n.preview-card .preview-content .preview-details .preview-meta span {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  background: var(--card);\n  padding: 3px 8px;\n  border-radius: 20px;\n  border: 1px solid var(--border);\n}\n.preview-card .preview-content .preview-details .preview-meta i {\n  font-size: 10px;\n}\n.form-group {\n  margin-bottom: 16px;\n}\n.form-group label {\n  display: block;\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n  margin-bottom: 6px;\n}\n.form-group .form-control {\n  width: 100%;\n  min-height: 44px;\n  padding: 10px 14px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  font-size: 14px;\n  font-weight: 500;\n  background: var(--bg);\n  color: var(--text-dark);\n  transition: var(--t);\n}\n.form-group .form-control:focus {\n  outline: none;\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.form-group textarea.form-control {\n  min-height: 80px;\n  resize: vertical;\n}\n.btn-danger {\n  background: var(--danger);\n  color: white;\n  border: none;\n  padding: 10px 20px;\n  border-radius: var(--r);\n  font-weight: 700;\n  font-size: 14px;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-danger:hover {\n  background: #B91C1C;\n  transform: translateY(-1px);\n}\n.qr-body {\n  text-align: center;\n  padding: 20px 24px;\n}\n.qr-container {\n  background: white;\n  padding: 14px;\n  display: inline-block;\n  border-radius: var(--r-lg);\n  margin-bottom: 12px;\n  border: 1px solid var(--border);\n  box-shadow: var(--shadow-sm);\n}\n.qr-container img {\n  width: 200px;\n  height: 200px;\n  display: block;\n}\n.qr-info {\n  font-size: 12px;\n  color: var(--text-medium);\n  word-break: break-all;\n  margin: 10px 0;\n  text-align: left;\n}\n.detail-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 20px;\n}\n.detail-header .qr-thumb {\n  background: var(--bg);\n  padding: 6px 14px;\n  border-radius: 20px;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--text-medium);\n  border: 1px solid var(--border);\n  transition: var(--t);\n}\n.detail-header .qr-thumb:hover {\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.detail-header .cert-badge {\n  display: flex;\n  gap: 8px;\n}\n.detail-grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 14px;\n}\n@media (max-width: 600px) {\n  .detail-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.detail-grid div {\n  font-size: 14px;\n  color: var(--text-dark);\n}\n.detail-grid div strong {\n  display: block;\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  color: var(--text-medium);\n  margin-bottom: 2px;\n}\n.detail-grid div a {\n  color: var(--accent);\n  text-decoration: none;\n  word-break: break-all;\n}\n.detail-grid div a:hover {\n  text-decoration: underline;\n}\n.loading-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 32px;\n  color: var(--text-muted);\n  font-size: 14px;\n}\n.spin {\n  animation: spin 0.8s linear infinite;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.toast-notification {\n  position: fixed;\n  bottom: 24px;\n  right: 24px;\n  background: var(--success);\n  color: white;\n  padding: 12px 20px;\n  border-radius: var(--r-lg);\n  display: flex;\n  gap: 12px;\n  align-items: center;\n  z-index: 1100;\n  box-shadow: var(--shadow-lg);\n  font-size: 13px;\n  font-weight: 700;\n}\n.toast-notification.danger {\n  background: var(--danger);\n}\n.toast-notification button {\n  background: none;\n  border: none;\n  color: white;\n  font-size: 18px;\n  cursor: pointer;\n  padding: 0;\n  line-height: 1;\n}\n@media (max-width: 768px) {\n  .certificates-table th,\n  .certificates-table td {\n    padding: 10px 10px;\n    font-size: 12px;\n  }\n  .action-bar {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .filters-group {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .search-wrapper input {\n    width: auto;\n  }\n  .detail-grid {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=certificates.css.map */\n'] }]
  }], () => [{ type: CertificateService }, { type: MembersService }, { type: ToastService }], { qrImageElement: [{
    type: ViewChild,
    args: ["qrImage"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CertificatesComponent, { className: "CertificatesComponent", filePath: "app/pages/admin/certificates/certificates.ts", lineNumber: 24 });
})();
export {
  CertificatesComponent
};
//# sourceMappingURL=chunk-XSDN4NN7.js.map
