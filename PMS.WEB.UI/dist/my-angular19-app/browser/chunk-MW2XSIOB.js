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
  Injectable,
  NgForOf,
  NgIf,
  ViewChild,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵviewQuery
} from "./chunk-NHDL425O.js";
import "./chunk-YP43Q66R.js";

// src/app/shared/services/document.service.ts
var DocumentService = class _DocumentService {
  http;
  base = `${environment.apiUrl}/documents`;
  constructor(http) {
    this.http = http;
  }
  getMyDocuments() {
    return this.http.get(`${this.base}/my`);
  }
  upload(file, docType) {
    const form = new FormData();
    form.append("file", file);
    form.append("doc_type", docType);
    return this.http.post(`${this.base}/upload`, form);
  }
  delete(id) {
    return this.http.delete(`${this.base}/${id}`);
  }
  getFileUrl(filePath) {
    const base = environment.apiUrl.replace("/api", "");
    return `${base}/${filePath}`;
  }
  static \u0275fac = function DocumentService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DocumentService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _DocumentService, factory: _DocumentService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DocumentService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpClient }], null);
})();

// src/app/pages/document-upload/document-upload.component.ts
var _c0 = ["fileInput"];
function DocumentUploadComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36)(1, "strong");
    \u0275\u0275text(2, "Drag & drop file here");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "or");
    \u0275\u0275elementEnd()();
  }
}
function DocumentUploadComponent_div_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36)(1, "strong", 37);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "small");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.pendingFile.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r1.pendingFile.type, " \xB7 ", (ctx_r1.pendingFile.size / 1024 / 1024).toFixed(2), " MB");
  }
}
function DocumentUploadComponent_button_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 38);
    \u0275\u0275listener("click", function DocumentUploadComponent_button_32_Template_button_click_0_listener() {
      const dt_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectedDocType = dt_r4.key);
    });
    \u0275\u0275elementStart(1, "span", 39);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 40);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const dt_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("selected", ctx_r1.selectedDocType === dt_r4.key);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(dt_r4.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(dt_r4.label);
  }
}
function DocumentUploadComponent_div_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 41)(1, "button", 42);
    \u0275\u0275listener("click", function DocumentUploadComponent_div_33_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitDocument());
    });
    \u0275\u0275element(2, "i", 12);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 43);
    \u0275\u0275listener("click", function DocumentUploadComponent_div_33_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelUpload());
    });
    \u0275\u0275text(5, "Cancel");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r1.selectedDocType || ctx_r1.isUploading);
    \u0275\u0275advance();
    \u0275\u0275classProp("bi-upload", !ctx_r1.isUploading)("bi-hourglass-split", ctx_r1.isUploading);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.isUploading ? "Uploading\u2026" : "Upload Document", " ");
  }
}
function DocumentUploadComponent_div_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44);
    \u0275\u0275element(1, "div", 45);
    \u0275\u0275text(2, " Loading documents\u2026 ");
    \u0275\u0275elementEnd();
  }
}
function DocumentUploadComponent_div_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46);
    \u0275\u0275element(1, "i", 47);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "No documents uploaded yet.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "small");
    \u0275\u0275text(5, "Upload your PRC ID, diploma, or certificates to get started.");
    \u0275\u0275elementEnd()();
  }
}
function DocumentUploadComponent_div_43_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 50)(1, "div", 51);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 52)(4, "div", 53);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 54)(7, "span", 55);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 56);
    \u0275\u0275element(10, "i", 57);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div", 58);
    \u0275\u0275element(13, "i", 59);
    \u0275\u0275text(14, " Pending ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 60)(16, "button", 61);
    \u0275\u0275listener("click", function DocumentUploadComponent_div_43_div_1_Template_button_click_16_listener() {
      const doc_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.viewDocument(doc_r7));
    });
    \u0275\u0275element(17, "i", 62);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "button", 63);
    \u0275\u0275listener("click", function DocumentUploadComponent_div_43_div_1_Template_button_click_18_listener() {
      const doc_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.deleteDocument(doc_r7));
    });
    \u0275\u0275element(19, "i", 64);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const doc_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.getFileIcon(doc_r7.file_type));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(doc_r7.file_name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.getFileFormat(doc_r7.file_type));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatDate(doc_r7.uploaded_at), "");
  }
}
function DocumentUploadComponent_div_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48);
    \u0275\u0275template(1, DocumentUploadComponent_div_43_div_1_Template, 20, 4, "div", 49);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.documents);
  }
}
function DocumentUploadComponent_div_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 65)(1, "div", 66);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 67)(4, "div", 68);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 69);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const step_r8 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(step_r8.num);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(step_r8.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(step_r8.sub);
  }
}
var DocumentUploadComponent = class _DocumentUploadComponent {
  documentService;
  toast;
  fileInput;
  isLoading = false;
  isDragging = false;
  isUploading = false;
  pendingFile = null;
  selectedDocType = "";
  docTypes = [
    { key: "prc", icon: "\u{1FAAA}", label: "PRC ID" },
    { key: "diploma", icon: "\u{1F393}", label: "Diploma" },
    { key: "ptr", icon: "\u{1F4C4}", label: "PTR" },
    { key: "cert", icon: "\u{1F3C5}", label: "Certificate" },
    { key: "fellowship", icon: "\u{1F52C}", label: "Fellowship Cert." },
    { key: "other", icon: "\u{1F4CB}", label: "Other" }
  ];
  uploadSteps = [
    { num: 1, title: "Select document type", sub: "PRC ID / Diploma / PTR / Certificate / Other" },
    { num: 2, title: "Take photo or upload file", sub: "From phone camera, gallery, or desktop" },
    { num: 3, title: "Admin reviews & verifies", sub: "Within 2 business days \u2014 you'll be notified" },
    { num: 4, title: "Linked to your profile & QR cert", sub: "Accessible in Member Spotlight" }
  ];
  documents = [];
  constructor(documentService, toast) {
    this.documentService = documentService;
    this.toast = toast;
  }
  ngOnInit() {
    this.loadDocuments();
  }
  loadDocuments() {
    this.isLoading = true;
    this.documentService.getMyDocuments().subscribe({
      next: (res) => {
        this.documents = res.data;
        this.isLoading = false;
      },
      error: () => {
        this.toast.show("Failed to load documents", "danger");
        this.isLoading = false;
      }
    });
  }
  getFileIcon(fileType) {
    if (fileType === "application/pdf")
      return "\u{1F4C4}";
    if (fileType?.startsWith("image/"))
      return "\u{1F5BC}\uFE0F";
    return "\u{1F4CB}";
  }
  getFileFormat(fileType) {
    if (fileType === "application/pdf")
      return "PDF";
    if (fileType === "image/jpeg" || fileType === "image/jpg")
      return "JPG";
    if (fileType === "image/png")
      return "PNG";
    return fileType?.split("/")[1]?.toUpperCase() ?? "FILE";
  }
  formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString("en-PH", { month: "short", day: "numeric", year: "numeric" });
  }
  onDragOver(e) {
    e.preventDefault();
    this.isDragging = true;
  }
  onDragLeave() {
    this.isDragging = false;
  }
  onDrop(e) {
    e.preventDefault();
    this.isDragging = false;
    const file = e.dataTransfer?.files[0];
    if (file && this.isValidFile(file)) {
      this.pendingFile = file;
    } else {
      this.toast.show("Invalid file. Use JPG, PNG, or PDF (max 10MB).", "warning");
    }
  }
  onFileSelected(event) {
    const file = event.target.files?.[0];
    if (file && this.isValidFile(file)) {
      this.pendingFile = file;
    } else if (file) {
      this.toast.show("Invalid file. Use JPG, PNG, or PDF (max 10MB).", "warning");
    }
  }
  isValidFile(file) {
    const allowed = ["image/jpeg", "image/png", "application/pdf"];
    return allowed.includes(file.type) && file.size <= 10 * 1024 * 1024;
  }
  openCamera() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.capture = "environment";
    input.onchange = (e) => {
      const file = e.target.files?.[0];
      if (file)
        this.pendingFile = file;
    };
    input.click();
  }
  chooseFile() {
    this.fileInput.nativeElement.click();
  }
  cancelUpload() {
    this.pendingFile = null;
    this.selectedDocType = "";
    if (this.fileInput)
      this.fileInput.nativeElement.value = "";
  }
  submitDocument() {
    if (!this.pendingFile || !this.selectedDocType) {
      this.toast.show("Please select a document type and file", "warning");
      return;
    }
    this.isUploading = true;
    this.documentService.upload(this.pendingFile, this.selectedDocType).subscribe({
      next: () => {
        this.isUploading = false;
        this.cancelUpload();
        this.loadDocuments();
        this.toast.show("Document uploaded \u2014 pending admin verification", "success");
      },
      error: (err) => {
        this.isUploading = false;
        this.toast.show(err.error?.message || "Upload failed", "danger");
      }
    });
  }
  viewDocument(doc) {
    window.open(this.documentService.getFileUrl(doc.file_path), "_blank");
  }
  deleteDocument(doc) {
    if (!confirm(`Delete "${doc.file_name}"? This cannot be undone.`))
      return;
    this.documentService.delete(doc.id).subscribe({
      next: () => {
        this.documents = this.documents.filter((d) => d.id !== doc.id);
        this.toast.show("Document deleted", "success");
      },
      error: () => this.toast.show("Failed to delete document", "danger")
    });
  }
  static \u0275fac = function DocumentUploadComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DocumentUploadComponent)(\u0275\u0275directiveInject(DocumentService), \u0275\u0275directiveInject(ToastService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DocumentUploadComponent, selectors: [["app-document-upload"]], viewQuery: function DocumentUploadComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuery(_c0, 5);
    }
    if (rf & 2) {
      let _t;
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.fileInput = _t.first);
    }
  }, decls: 49, vars: 16, consts: [["fileInput", ""], [1, "docupload-page"], [1, "page-header"], [1, "header-content"], [1, "header-icon"], [1, "bi", "bi-paperclip"], [1, "page-title"], [1, "page-subtitle"], [1, "upload-grid"], [1, "upload-card"], [1, "upload-zone", 3, "dragover", "dragleave", "drop"], [1, "uz-icon"], [1, "bi"], ["class", "uz-text", 4, "ngIf"], [1, "uz-actions"], [1, "btn-camera", 3, "click"], [1, "bi", "bi-camera"], [1, "btn-browse", 3, "click"], [1, "bi", "bi-folder2-open"], [1, "uz-hint"], ["type", "file", "accept", ".jpg,.jpeg,.png,.pdf", 2, "display", "none", 3, "change"], [1, "doctype-section"], [1, "doctype-label"], [1, "doctype-grid"], ["class", "doctype-btn", 3, "selected", "click", 4, "ngFor", "ngForOf"], ["class", "upload-actions", 4, "ngIf"], [1, "documents-panel"], [1, "panel-header"], [1, "doc-count"], ["class", "loading-state", 4, "ngIf"], ["class", "empty-docs", 4, "ngIf"], ["class", "doc-list", 4, "ngIf"], [1, "steps-card"], [1, "steps-title"], [1, "steps-row"], ["class", "step-item", 4, "ngFor", "ngForOf"], [1, "uz-text"], [1, "file-ready"], [1, "doctype-btn", 3, "click"], [1, "dt-icon"], [1, "dt-label"], [1, "upload-actions"], [1, "btn-submit", 3, "click", "disabled"], [1, "btn-cancel", 3, "click"], [1, "loading-state"], [1, "spinner-sm"], [1, "empty-docs"], [1, "bi", "bi-inbox"], [1, "doc-list"], ["class", "doc-row", 4, "ngFor", "ngForOf"], [1, "doc-row"], [1, "doc-icon"], [1, "doc-info"], [1, "doc-name"], [1, "doc-meta"], [1, "doc-format"], [1, "doc-date"], [1, "bi", "bi-calendar3"], [1, "doc-status-badge", "pending"], [1, "bi", "bi-hourglass-split"], [1, "doc-actions"], ["title", "View", 1, "icon-btn", 3, "click"], [1, "bi", "bi-eye"], ["title", "Delete", 1, "icon-btn", "danger", 3, "click"], [1, "bi", "bi-trash"], [1, "step-item"], [1, "step-num"], [1, "step-body"], [1, "step-title"], [1, "step-sub"]], template: function DocumentUploadComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "div", 3)(3, "span", 4);
      \u0275\u0275element(4, "i", 5);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div")(6, "h1", 6);
      \u0275\u0275text(7, "Document Upload");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p", 7);
      \u0275\u0275text(9, "Upload and manage your professional credentials for admin verification");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(10, "div", 8)(11, "div", 9)(12, "div", 10);
      \u0275\u0275listener("dragover", function DocumentUploadComponent_Template_div_dragover_12_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onDragOver($event));
      })("dragleave", function DocumentUploadComponent_Template_div_dragleave_12_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onDragLeave());
      })("drop", function DocumentUploadComponent_Template_div_drop_12_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onDrop($event));
      });
      \u0275\u0275elementStart(13, "div", 11);
      \u0275\u0275element(14, "i", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275template(15, DocumentUploadComponent_div_15_Template, 5, 0, "div", 13)(16, DocumentUploadComponent_div_16_Template, 5, 3, "div", 13);
      \u0275\u0275elementStart(17, "div", 14)(18, "button", 15);
      \u0275\u0275listener("click", function DocumentUploadComponent_Template_button_click_18_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.openCamera());
      });
      \u0275\u0275element(19, "i", 16);
      \u0275\u0275text(20, " Camera ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "button", 17);
      \u0275\u0275listener("click", function DocumentUploadComponent_Template_button_click_21_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.chooseFile());
      });
      \u0275\u0275element(22, "i", 18);
      \u0275\u0275text(23, " Browse ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(24, "div", 19);
      \u0275\u0275text(25, "JPG, PNG or PDF \u2014 max 10 MB");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "input", 20, 0);
      \u0275\u0275listener("change", function DocumentUploadComponent_Template_input_change_26_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onFileSelected($event));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(28, "div", 21)(29, "div", 22);
      \u0275\u0275text(30, "Document Type");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "div", 23);
      \u0275\u0275template(32, DocumentUploadComponent_button_32_Template, 5, 4, "button", 24);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(33, DocumentUploadComponent_div_33_Template, 6, 6, "div", 25);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "div", 26)(35, "div", 27)(36, "h3");
      \u0275\u0275element(37, "i", 18);
      \u0275\u0275text(38, " My Documents");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "span", 28);
      \u0275\u0275text(40);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(41, DocumentUploadComponent_div_41_Template, 3, 0, "div", 29)(42, DocumentUploadComponent_div_42_Template, 6, 0, "div", 30)(43, DocumentUploadComponent_div_43_Template, 2, 1, "div", 31);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(44, "div", 32)(45, "div", 33);
      \u0275\u0275text(46, "How it works");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(47, "div", 34);
      \u0275\u0275template(48, DocumentUploadComponent_div_48_Template, 8, 3, "div", 35);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(12);
      \u0275\u0275classProp("dragging", ctx.isDragging);
      \u0275\u0275advance(2);
      \u0275\u0275classProp("bi-cloud-upload", !ctx.pendingFile)("bi-file-earmark-check-fill", !!ctx.pendingFile);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.pendingFile);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.pendingFile);
      \u0275\u0275advance(16);
      \u0275\u0275property("ngForOf", ctx.docTypes);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.pendingFile);
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate2("", ctx.documents.length, " file", ctx.documents.length !== 1 ? "s" : "", "");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading && ctx.documents.length === 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading && ctx.documents.length > 0);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngForOf", ctx.uploadSteps);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --r: 12px;\n  --r-lg: 18px;\n  --t: 200ms ease;\n}\n.docupload-page[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (max-width: 1024px) {\n  .docupload-page[_ngcontent-%COMP%] {\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 768px) {\n  .docupload-page[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.page-header[_ngcontent-%COMP%] {\n  margin-bottom: 28px;\n}\n.page-header[_ngcontent-%COMP%]   .header-content[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.page-header[_ngcontent-%COMP%]   .header-icon[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: var(--shadow-sm);\n}\n.page-header[_ngcontent-%COMP%]   .header-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 26px;\n}\n.page-header[_ngcontent-%COMP%]   .page-title[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 3px;\n}\n.page-header[_ngcontent-%COMP%]   .page-subtitle[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n}\n.upload-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 24px;\n  margin-bottom: 24px;\n  align-items: start;\n}\n@media (max-width: 900px) {\n  .upload-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.upload-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 24px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.upload-card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.upload-zone[_ngcontent-%COMP%] {\n  border: 2px dashed var(--border);\n  border-radius: var(--r);\n  padding: 36px 20px;\n  text-align: center;\n  background: var(--bg);\n  transition: var(--t);\n}\n.upload-zone.dragging[_ngcontent-%COMP%] {\n  border-color: var(--accent);\n  background: var(--accent-light);\n}\n.upload-zone[_ngcontent-%COMP%]   .uz-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 48px;\n  color: var(--accent);\n  display: block;\n  margin-bottom: 12px;\n}\n.upload-zone[_ngcontent-%COMP%]   .uz-text[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n}\n.upload-zone[_ngcontent-%COMP%]   .uz-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 4px;\n}\n.upload-zone[_ngcontent-%COMP%]   .uz-text[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n}\n.upload-zone[_ngcontent-%COMP%]   .uz-text[_ngcontent-%COMP%]   .file-ready[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.upload-zone[_ngcontent-%COMP%]   .uz-text[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-muted);\n  margin-top: 4px;\n}\n.upload-zone[_ngcontent-%COMP%]   .uz-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  justify-content: center;\n  flex-wrap: wrap;\n  margin-bottom: 12px;\n}\n.upload-zone[_ngcontent-%COMP%]   .uz-hint[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-muted);\n}\n.btn-camera[_ngcontent-%COMP%], \n.btn-browse[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 8px 18px;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n  border: 1px solid var(--border);\n}\n.btn-camera[_ngcontent-%COMP%]:active, \n.btn-browse[_ngcontent-%COMP%]:active {\n  transform: scale(0.97);\n}\n.btn-camera[_ngcontent-%COMP%] {\n  background: var(--card);\n  color: var(--text-medium);\n}\n.btn-camera[_ngcontent-%COMP%]:hover {\n  border-color: var(--accent);\n  color: var(--accent);\n  background: var(--accent-light);\n}\n.btn-browse[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  border-color: var(--primary);\n  box-shadow: var(--shadow-sm);\n}\n.btn-browse[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.doctype-section[_ngcontent-%COMP%] {\n  margin-top: 20px;\n  padding-top: 16px;\n  border-top: 1px solid var(--border);\n}\n.doctype-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 12px;\n  display: block;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.doctype-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 10px;\n  margin-bottom: 16px;\n}\n.doctype-btn[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  padding: 12px 8px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  background: var(--card);\n  cursor: pointer;\n  transition: var(--t);\n}\n.doctype-btn[_ngcontent-%COMP%]:hover {\n  border-color: var(--accent);\n  background: var(--accent-light);\n  transform: translateY(-2px);\n}\n.doctype-btn.selected[_ngcontent-%COMP%] {\n  border-color: var(--accent);\n  background: rgba(46, 125, 107, 0.1);\n  box-shadow: 0 0 0 1px var(--accent);\n}\n.doctype-btn[_ngcontent-%COMP%]   .dt-icon[_ngcontent-%COMP%] {\n  font-size: 26px;\n}\n.doctype-btn[_ngcontent-%COMP%]   .dt-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--text-medium);\n  text-align: center;\n}\n.upload-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  margin-top: 8px;\n}\n.btn-submit[_ngcontent-%COMP%] {\n  flex: 1;\n  background: var(--primary);\n  color: white;\n  border: none;\n  padding: 10px 0;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.btn-submit[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.btn-submit[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n  transform: none;\n}\n.btn-cancel[_ngcontent-%COMP%] {\n  background: var(--card);\n  color: var(--text-medium);\n  border: 1px solid var(--border);\n  padding: 10px 18px;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-cancel[_ngcontent-%COMP%]:hover {\n  border-color: var(--danger);\n  color: var(--danger);\n  background: #FEF2F2;\n}\n.documents-panel[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 22px 24px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.documents-panel[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.documents-panel[_ngcontent-%COMP%]   .panel-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 16px;\n  padding-bottom: 12px;\n  border-bottom: 1px solid var(--border);\n}\n.documents-panel[_ngcontent-%COMP%]   .panel-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n}\n.documents-panel[_ngcontent-%COMP%]   .panel-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 8px;\n  color: var(--accent);\n}\n.documents-panel[_ngcontent-%COMP%]   .panel-header[_ngcontent-%COMP%]   .doc-count[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--text-medium);\n  background: var(--bg);\n  padding: 3px 10px;\n  border-radius: 30px;\n}\n.loading-state[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-muted);\n  padding: 20px 0;\n}\n.loading-state[_ngcontent-%COMP%]   .spinner-sm[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  border: 2px solid var(--border);\n  border-top-color: var(--accent);\n  animation: _ngcontent-%COMP%_spin 0.7s linear infinite;\n  flex-shrink: 0;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.empty-docs[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 40px 20px;\n  color: var(--text-muted);\n}\n.empty-docs[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 40px;\n  display: block;\n  margin-bottom: 10px;\n  opacity: 0.6;\n}\n.empty-docs[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  margin: 0 0 6px;\n}\n.empty-docs[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n}\n.doc-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.doc-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 13px 4px;\n  border-bottom: 1px solid var(--border);\n  transition: var(--t);\n}\n.doc-row[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.doc-row[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  padding-left: 8px;\n  border-radius: var(--r);\n}\n.doc-row[_ngcontent-%COMP%]   .doc-icon[_ngcontent-%COMP%] {\n  font-size: 30px;\n  flex-shrink: 0;\n}\n.doc-row[_ngcontent-%COMP%]   .doc-info[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow: hidden;\n}\n.doc-row[_ngcontent-%COMP%]   .doc-name[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.doc-row[_ngcontent-%COMP%]   .doc-meta[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  flex-wrap: wrap;\n  margin-top: 3px;\n}\n.doc-row[_ngcontent-%COMP%]   .doc-format[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--accent);\n  text-transform: uppercase;\n}\n.doc-row[_ngcontent-%COMP%]   .doc-date[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--text-muted);\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.doc-row[_ngcontent-%COMP%]   .doc-status-badge[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  padding: 3px 10px;\n  border-radius: 30px;\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.doc-row[_ngcontent-%COMP%]   .doc-status-badge.pending[_ngcontent-%COMP%] {\n  background: #FFFBEB;\n  color: var(--warning);\n}\n.doc-row[_ngcontent-%COMP%]   .doc-status-badge.verified[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.doc-row[_ngcontent-%COMP%]   .doc-status-badge.rejected[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.doc-row[_ngcontent-%COMP%]   .doc-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4px;\n  flex-shrink: 0;\n}\n.icon-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  cursor: pointer;\n  padding: 6px;\n  border-radius: 8px;\n  color: var(--text-muted);\n  transition: var(--t);\n}\n.icon-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 15px;\n}\n.icon-btn[_ngcontent-%COMP%]:hover {\n  background: var(--bg);\n  color: var(--text-dark);\n}\n.icon-btn.danger[_ngcontent-%COMP%]:hover {\n  color: var(--danger);\n  background: rgba(220, 38, 38, 0.08);\n}\n.steps-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 22px 24px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.steps-card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.steps-card[_ngcontent-%COMP%]   .steps-title[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 18px;\n  padding-bottom: 10px;\n  border-bottom: 1px solid var(--border);\n}\n.steps-card[_ngcontent-%COMP%]   .steps-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));\n  gap: 18px;\n}\n.steps-card[_ngcontent-%COMP%]   .step-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 14px;\n}\n.steps-card[_ngcontent-%COMP%]   .step-item[_ngcontent-%COMP%]   .step-num[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  flex-shrink: 0;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 14px;\n  font-weight: 800;\n  box-shadow: var(--shadow-sm);\n}\n.steps-card[_ngcontent-%COMP%]   .step-item[_ngcontent-%COMP%]   .step-body[_ngcontent-%COMP%]   .step-title[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 3px;\n}\n.steps-card[_ngcontent-%COMP%]   .step-item[_ngcontent-%COMP%]   .step-body[_ngcontent-%COMP%]   .step-sub[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-medium);\n  line-height: 1.4;\n}\n/*# sourceMappingURL=document-upload.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DocumentUploadComponent, [{
    type: Component,
    args: [{ selector: "app-document-upload", standalone: true, imports: [CommonModule], template: `<div class="docupload-page">
  <!-- Page Header -->
  <div class="page-header">
    <div class="header-content">
      <span class="header-icon"><i class="bi bi-paperclip"></i></span>
      <div>
        <h1 class="page-title">Document Upload</h1>
        <p class="page-subtitle">Upload and manage your professional credentials for admin verification</p>
      </div>
    </div>
  </div>

  <!-- Upload + Documents Grid -->
  <div class="upload-grid">

    <!-- LEFT: Upload Card -->
    <div class="upload-card">
      <div class="upload-zone"
           [class.dragging]="isDragging"
           (dragover)="onDragOver($event)"
           (dragleave)="onDragLeave()"
           (drop)="onDrop($event)">
        <div class="uz-icon">
          <i class="bi" [class.bi-cloud-upload]="!pendingFile" [class.bi-file-earmark-check-fill]="!!pendingFile"></i>
        </div>
        <div class="uz-text" *ngIf="!pendingFile">
          <strong>Drag & drop file here</strong>
          <span>or</span>
        </div>
        <div class="uz-text" *ngIf="pendingFile">
          <strong class="file-ready">{{ pendingFile.name }}</strong>
          <small>{{ pendingFile.type }} \xB7 {{ (pendingFile.size / 1024 / 1024).toFixed(2) }} MB</small>
        </div>
        <div class="uz-actions">
          <button class="btn-camera" (click)="openCamera()">
            <i class="bi bi-camera"></i> Camera
          </button>
          <button class="btn-browse" (click)="chooseFile()">
            <i class="bi bi-folder2-open"></i> Browse
          </button>
        </div>
        <div class="uz-hint">JPG, PNG or PDF \u2014 max 10 MB</div>
        <input #fileInput type="file" accept=".jpg,.jpeg,.png,.pdf" (change)="onFileSelected($event)" style="display:none">
      </div>

      <!-- Doc Type Selector -->
      <div class="doctype-section">
        <div class="doctype-label">Document Type</div>
        <div class="doctype-grid">
          <button *ngFor="let dt of docTypes"
                  class="doctype-btn"
                  [class.selected]="selectedDocType === dt.key"
                  (click)="selectedDocType = dt.key">
            <span class="dt-icon">{{ dt.icon }}</span>
            <span class="dt-label">{{ dt.label }}</span>
          </button>
        </div>
      </div>

      <!-- Submit / Cancel -->
      <div class="upload-actions" *ngIf="pendingFile">
        <button class="btn-submit"
                [disabled]="!selectedDocType || isUploading"
                (click)="submitDocument()">
          <i class="bi" [class.bi-upload]="!isUploading" [class.bi-hourglass-split]="isUploading"></i>
          {{ isUploading ? 'Uploading\u2026' : 'Upload Document' }}
        </button>
        <button class="btn-cancel" (click)="cancelUpload()">Cancel</button>
      </div>
    </div>

    <!-- RIGHT: My Documents -->
    <div class="documents-panel">
      <div class="panel-header">
        <h3><i class="bi bi-folder2-open"></i> My Documents</h3>
        <span class="doc-count">{{ documents.length }} file{{ documents.length !== 1 ? 's' : '' }}</span>
      </div>

      <!-- Loading -->
      <div class="loading-state" *ngIf="isLoading">
        <div class="spinner-sm"></div> Loading documents\u2026
      </div>

      <!-- Empty state -->
      <div class="empty-docs" *ngIf="!isLoading && documents.length === 0">
        <i class="bi bi-inbox"></i>
        <p>No documents uploaded yet.</p>
        <small>Upload your PRC ID, diploma, or certificates to get started.</small>
      </div>

      <!-- Document list -->
      <div class="doc-list" *ngIf="!isLoading && documents.length > 0">
        <div class="doc-row" *ngFor="let doc of documents">
          <div class="doc-icon">{{ getFileIcon(doc.file_type) }}</div>
          <div class="doc-info">
            <div class="doc-name">{{ doc.file_name }}</div>
            <div class="doc-meta">
              <span class="doc-format">{{ getFileFormat(doc.file_type) }}</span>
              <span class="doc-date"><i class="bi bi-calendar3"></i> {{ formatDate(doc.uploaded_at) }}</span>
            </div>
          </div>
          <div class="doc-status-badge pending">
            <i class="bi bi-hourglass-split"></i> Pending
          </div>
          <div class="doc-actions">
            <button class="icon-btn" title="View" (click)="viewDocument(doc)">
              <i class="bi bi-eye"></i>
            </button>
            <button class="icon-btn danger" title="Delete" (click)="deleteDocument(doc)">
              <i class="bi bi-trash"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Upload Steps -->
  <div class="steps-card">
    <div class="steps-title">How it works</div>
    <div class="steps-row">
      <div class="step-item" *ngFor="let step of uploadSteps">
        <div class="step-num">{{ step.num }}</div>
        <div class="step-body">
          <div class="step-title">{{ step.title }}</div>
          <div class="step-sub">{{ step.sub }}</div>
        </div>
      </div>
    </div>
  </div>
</div>
`, styles: ['/* src/app/pages/document-upload/document-upload.component.scss */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --r: 12px;\n  --r-lg: 18px;\n  --t: 200ms ease;\n}\n.docupload-page {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (max-width: 1024px) {\n  .docupload-page {\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 768px) {\n  .docupload-page {\n    padding: 16px;\n  }\n}\n.page-header {\n  margin-bottom: 28px;\n}\n.page-header .header-content {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.page-header .header-icon {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: var(--shadow-sm);\n}\n.page-header .header-icon i {\n  font-size: 26px;\n}\n.page-header .page-title {\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 3px;\n}\n.page-header .page-subtitle {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n}\n.upload-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 24px;\n  margin-bottom: 24px;\n  align-items: start;\n}\n@media (max-width: 900px) {\n  .upload-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.upload-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 24px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.upload-card:hover {\n  box-shadow: var(--shadow-md);\n}\n.upload-zone {\n  border: 2px dashed var(--border);\n  border-radius: var(--r);\n  padding: 36px 20px;\n  text-align: center;\n  background: var(--bg);\n  transition: var(--t);\n}\n.upload-zone.dragging {\n  border-color: var(--accent);\n  background: var(--accent-light);\n}\n.upload-zone .uz-icon i {\n  font-size: 48px;\n  color: var(--accent);\n  display: block;\n  margin-bottom: 12px;\n}\n.upload-zone .uz-text {\n  margin-bottom: 16px;\n}\n.upload-zone .uz-text strong {\n  display: block;\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 4px;\n}\n.upload-zone .uz-text span {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-medium);\n}\n.upload-zone .uz-text .file-ready {\n  color: var(--success);\n}\n.upload-zone .uz-text small {\n  display: block;\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-muted);\n  margin-top: 4px;\n}\n.upload-zone .uz-actions {\n  display: flex;\n  gap: 12px;\n  justify-content: center;\n  flex-wrap: wrap;\n  margin-bottom: 12px;\n}\n.upload-zone .uz-hint {\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-muted);\n}\n.btn-camera,\n.btn-browse {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 8px 18px;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n  border: 1px solid var(--border);\n}\n.btn-camera:active,\n.btn-browse:active {\n  transform: scale(0.97);\n}\n.btn-camera {\n  background: var(--card);\n  color: var(--text-medium);\n}\n.btn-camera:hover {\n  border-color: var(--accent);\n  color: var(--accent);\n  background: var(--accent-light);\n}\n.btn-browse {\n  background: var(--primary);\n  color: white;\n  border-color: var(--primary);\n  box-shadow: var(--shadow-sm);\n}\n.btn-browse:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.doctype-section {\n  margin-top: 20px;\n  padding-top: 16px;\n  border-top: 1px solid var(--border);\n}\n.doctype-label {\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 12px;\n  display: block;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.doctype-grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 10px;\n  margin-bottom: 16px;\n}\n.doctype-btn {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  padding: 12px 8px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  background: var(--card);\n  cursor: pointer;\n  transition: var(--t);\n}\n.doctype-btn:hover {\n  border-color: var(--accent);\n  background: var(--accent-light);\n  transform: translateY(-2px);\n}\n.doctype-btn.selected {\n  border-color: var(--accent);\n  background: rgba(46, 125, 107, 0.1);\n  box-shadow: 0 0 0 1px var(--accent);\n}\n.doctype-btn .dt-icon {\n  font-size: 26px;\n}\n.doctype-btn .dt-label {\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--text-medium);\n  text-align: center;\n}\n.upload-actions {\n  display: flex;\n  gap: 10px;\n  margin-top: 8px;\n}\n.btn-submit {\n  flex: 1;\n  background: var(--primary);\n  color: white;\n  border: none;\n  padding: 10px 0;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.btn-submit:hover:not(:disabled) {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.btn-submit:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n  transform: none;\n}\n.btn-cancel {\n  background: var(--card);\n  color: var(--text-medium);\n  border: 1px solid var(--border);\n  padding: 10px 18px;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-cancel:hover {\n  border-color: var(--danger);\n  color: var(--danger);\n  background: #FEF2F2;\n}\n.documents-panel {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 22px 24px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.documents-panel:hover {\n  box-shadow: var(--shadow-md);\n}\n.documents-panel .panel-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 16px;\n  padding-bottom: 12px;\n  border-bottom: 1px solid var(--border);\n}\n.documents-panel .panel-header h3 {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n}\n.documents-panel .panel-header h3 i {\n  margin-right: 8px;\n  color: var(--accent);\n}\n.documents-panel .panel-header .doc-count {\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--text-medium);\n  background: var(--bg);\n  padding: 3px 10px;\n  border-radius: 30px;\n}\n.loading-state {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-muted);\n  padding: 20px 0;\n}\n.loading-state .spinner-sm {\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  border: 2px solid var(--border);\n  border-top-color: var(--accent);\n  animation: spin 0.7s linear infinite;\n  flex-shrink: 0;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.empty-docs {\n  text-align: center;\n  padding: 40px 20px;\n  color: var(--text-muted);\n}\n.empty-docs i {\n  font-size: 40px;\n  display: block;\n  margin-bottom: 10px;\n  opacity: 0.6;\n}\n.empty-docs p {\n  font-size: 14px;\n  font-weight: 700;\n  margin: 0 0 6px;\n}\n.empty-docs small {\n  font-size: 12px;\n  font-weight: 500;\n}\n.doc-list {\n  display: flex;\n  flex-direction: column;\n}\n.doc-row {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 13px 4px;\n  border-bottom: 1px solid var(--border);\n  transition: var(--t);\n}\n.doc-row:last-child {\n  border-bottom: none;\n}\n.doc-row:hover {\n  background: var(--accent-light);\n  padding-left: 8px;\n  border-radius: var(--r);\n}\n.doc-row .doc-icon {\n  font-size: 30px;\n  flex-shrink: 0;\n}\n.doc-row .doc-info {\n  flex: 1;\n  overflow: hidden;\n}\n.doc-row .doc-name {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.doc-row .doc-meta {\n  display: flex;\n  gap: 10px;\n  flex-wrap: wrap;\n  margin-top: 3px;\n}\n.doc-row .doc-format {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--accent);\n  text-transform: uppercase;\n}\n.doc-row .doc-date {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--text-muted);\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.doc-row .doc-status-badge {\n  font-size: 11px;\n  font-weight: 800;\n  padding: 3px 10px;\n  border-radius: 30px;\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.doc-row .doc-status-badge.pending {\n  background: #FFFBEB;\n  color: var(--warning);\n}\n.doc-row .doc-status-badge.verified {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.doc-row .doc-status-badge.rejected {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.doc-row .doc-actions {\n  display: flex;\n  gap: 4px;\n  flex-shrink: 0;\n}\n.icon-btn {\n  background: none;\n  border: none;\n  cursor: pointer;\n  padding: 6px;\n  border-radius: 8px;\n  color: var(--text-muted);\n  transition: var(--t);\n}\n.icon-btn i {\n  font-size: 15px;\n}\n.icon-btn:hover {\n  background: var(--bg);\n  color: var(--text-dark);\n}\n.icon-btn.danger:hover {\n  color: var(--danger);\n  background: rgba(220, 38, 38, 0.08);\n}\n.steps-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 22px 24px;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.steps-card:hover {\n  box-shadow: var(--shadow-md);\n}\n.steps-card .steps-title {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 18px;\n  padding-bottom: 10px;\n  border-bottom: 1px solid var(--border);\n}\n.steps-card .steps-row {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));\n  gap: 18px;\n}\n.steps-card .step-item {\n  display: flex;\n  align-items: flex-start;\n  gap: 14px;\n}\n.steps-card .step-item .step-num {\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  flex-shrink: 0;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 14px;\n  font-weight: 800;\n  box-shadow: var(--shadow-sm);\n}\n.steps-card .step-item .step-body .step-title {\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 3px;\n}\n.steps-card .step-item .step-body .step-sub {\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--text-medium);\n  line-height: 1.4;\n}\n/*# sourceMappingURL=document-upload.component.css.map */\n'] }]
  }], () => [{ type: DocumentService }, { type: ToastService }], { fileInput: [{
    type: ViewChild,
    args: ["fileInput"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DocumentUploadComponent, { className: "DocumentUploadComponent", filePath: "app/pages/document-upload/document-upload.component.ts", lineNumber: 19 });
})();
export {
  DocumentUploadComponent
};
//# sourceMappingURL=chunk-MW2XSIOB.js.map
