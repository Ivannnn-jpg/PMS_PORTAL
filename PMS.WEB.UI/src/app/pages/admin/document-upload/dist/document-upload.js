"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.DocumentUploadComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var http_1 = require("@angular/common/http");
var DocumentUploadComponent = /** @class */ (function () {
    function DocumentUploadComponent(http, auth, tokenService) {
        this.http = http;
        this.auth = auth;
        this.tokenService = tokenService;
        this.API = 'http://localhost:3000/api/documents';
        // State
        this.isDragging = false;
        this.pendingFile = null;
        this.selectedDocType = '';
        this.uploading = false;
        this.loading = true;
        this.deletingId = null;
        // Toast
        this.toastMessage = '';
        this.toastType = 'success';
        // Data
        this.documents = [];
        this.docTypes = [
            { key: 'prc', icon: '🪪', label: 'PRC ID' },
            { key: 'diploma', icon: '🎓', label: 'Diploma' },
            { key: 'ptr', icon: '📄', label: 'PTR' },
            { key: 'cert', icon: '🏅', label: 'Certificate' },
            { key: 'fellowship', icon: '🔬', label: 'Fellowship Cert.' },
            { key: 'other', icon: '📋', label: 'Other' },
        ];
        this.uploadSteps = [
            { num: 1, title: 'Select document type', sub: 'PRC ID / Diploma / PTR / Certificate / Other' },
            { num: 2, title: 'Take photo or upload file', sub: 'From phone camera, gallery, or desktop' },
            { num: 3, title: 'Admin reviews & verifies', sub: 'Within 2 business days · You\'ll be notified' },
            { num: 4, title: 'Linked to your profile & QR cert', sub: 'Accessible in Member Spotlight' },
        ];
    }
    DocumentUploadComponent.prototype.ngOnInit = function () {
        this.fetchDocuments();
    };
    Object.defineProperty(DocumentUploadComponent.prototype, "authHeaders", {
        // ── Helpers ─────────────────────────────────────────────────
        get: function () {
            var token = this.tokenService.get(); // adjust to match your AuthService method
            return new http_1.HttpHeaders({ Authorization: "Bearer " + token });
        },
        enumerable: false,
        configurable: true
    });
    DocumentUploadComponent.prototype.getFileUrl = function (filePath) {
        // Backend serves uploads statically at /uploads/<filename>
        var filename = filePath.split(/[\\/]/).pop();
        return "http://localhost:3000/uploads/" + filename;
    };
    DocumentUploadComponent.prototype.getDocIcon = function (mimeType) {
        if (mimeType === 'application/pdf')
            return '📄';
        if (mimeType.startsWith('image/'))
            return '🖼️';
        return '📋';
    };
    DocumentUploadComponent.prototype.formatFileSize = function (bytes) {
        if (bytes < 1024)
            return bytes + ' B';
        if (bytes < 1024 * 1024)
            return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    };
    DocumentUploadComponent.prototype.isValidFile = function (file) {
        var allowed = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
        return allowed.includes(file.type) && file.size <= 10 * 1024 * 1024;
    };
    // ── Fetch ────────────────────────────────────────────────────
    DocumentUploadComponent.prototype.fetchDocuments = function () {
        var _this = this;
        this.loading = true;
        this.http
            .get(this.API + "/my", { headers: this.authHeaders })
            .subscribe({
            next: function (docs) {
                _this.documents = docs;
                _this.loading = false;
            },
            error: function () {
                _this.showToast('Failed to load documents.', 'error');
                _this.loading = false;
            }
        });
    };
    // ── Drag & Drop ──────────────────────────────────────────────
    DocumentUploadComponent.prototype.onDragOver = function (e) {
        e.preventDefault();
        this.isDragging = true;
    };
    DocumentUploadComponent.prototype.onDragLeave = function () {
        this.isDragging = false;
    };
    DocumentUploadComponent.prototype.onDrop = function (e) {
        var _a;
        e.preventDefault();
        this.isDragging = false;
        var file = (_a = e.dataTransfer) === null || _a === void 0 ? void 0 : _a.files[0];
        if (file && this.isValidFile(file)) {
            this.pendingFile = file;
        }
        else {
            this.showToast('Invalid file. Use JPG, PNG, or PDF (max 10MB).', 'error');
        }
    };
    DocumentUploadComponent.prototype.onFileSelected = function (event) {
        var _a;
        var input = event.target;
        var file = (_a = input.files) === null || _a === void 0 ? void 0 : _a[0];
        if (file && this.isValidFile(file)) {
            this.pendingFile = file;
        }
        else if (file) {
            this.showToast('Invalid file. Use JPG, PNG, or PDF (max 10MB).', 'error');
        }
        // Reset input so same file can be re-selected after cancel
        input.value = '';
    };
    DocumentUploadComponent.prototype.openCamera = function () {
        var _this = this;
        var input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.capture = 'environment';
        input.onchange = function (e) {
            var _a;
            var file = (_a = e.target.files) === null || _a === void 0 ? void 0 : _a[0];
            if (file && _this.isValidFile(file))
                _this.pendingFile = file;
        };
        input.click();
    };
    DocumentUploadComponent.prototype.chooseFile = function () {
        this.fileInput.nativeElement.click();
    };
    DocumentUploadComponent.prototype.cancelUpload = function () {
        this.pendingFile = null;
        this.selectedDocType = '';
    };
    // ── Upload ───────────────────────────────────────────────────
    DocumentUploadComponent.prototype.submitDocument = function () {
        var _this = this;
        if (!this.pendingFile || !this.selectedDocType || this.uploading)
            return;
        this.uploading = true;
        var formData = new FormData();
        formData.append('file', this.pendingFile);
        // Optionally send the doc type as a field if your backend evolves to use it
        formData.append('doc_type', this.selectedDocType);
        this.http
            .post(this.API + "/upload", formData, { headers: this.authHeaders })
            .subscribe({
            next: function () {
                _this.uploading = false;
                _this.cancelUpload();
                _this.showToast('Document submitted for verification!', 'success');
                _this.fetchDocuments(); // refresh list
            },
            error: function (err) {
                var _a, _b;
                _this.uploading = false;
                var msg = (_b = (_a = err === null || err === void 0 ? void 0 : err.error) === null || _a === void 0 ? void 0 : _a.message) !== null && _b !== void 0 ? _b : 'Upload failed. Please try again.';
                _this.showToast(msg, 'error');
            }
        });
    };
    // ── Delete ───────────────────────────────────────────────────
    DocumentUploadComponent.prototype.deleteDocument = function (doc) {
        var _this = this;
        var confirmed = confirm("Delete \"" + doc.file_name + "\"? This cannot be undone.");
        if (!confirmed)
            return;
        this.deletingId = doc.id;
        this.http["delete"](this.API + "/" + doc.id, { headers: this.authHeaders })
            .subscribe({
            next: function () {
                _this.documents = _this.documents.filter(function (d) { return d.id !== doc.id; });
                _this.deletingId = null;
                _this.showToast('Document deleted.', 'error');
            },
            error: function (err) {
                var _a, _b;
                _this.deletingId = null;
                var msg = (_b = (_a = err === null || err === void 0 ? void 0 : err.error) === null || _a === void 0 ? void 0 : _a.message) !== null && _b !== void 0 ? _b : 'Delete failed. Please try again.';
                _this.showToast(msg, 'error');
            }
        });
    };
    // ── Toast ────────────────────────────────────────────────────
    DocumentUploadComponent.prototype.showToast = function (message, type) {
        var _this = this;
        clearTimeout(this.toastTimer);
        this.toastMessage = message;
        this.toastType = type;
        this.toastTimer = setTimeout(function () { _this.toastMessage = ''; }, 3500);
    };
    __decorate([
        core_1.ViewChild('fileInput')
    ], DocumentUploadComponent.prototype, "fileInput");
    DocumentUploadComponent = __decorate([
        core_1.Component({
            selector: 'app-document-upload',
            standalone: true,
            imports: [common_1.CommonModule, common_1.DatePipe],
            templateUrl: './document-upload.html',
            styleUrls: ['./document-upload.css']
        })
    ], DocumentUploadComponent);
    return DocumentUploadComponent;
}());
exports.DocumentUploadComponent = DocumentUploadComponent;
