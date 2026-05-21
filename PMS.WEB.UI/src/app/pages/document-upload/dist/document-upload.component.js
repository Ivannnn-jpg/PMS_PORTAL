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
var DocumentUploadComponent = /** @class */ (function () {
    function DocumentUploadComponent() {
        this.isDragging = false;
        this.pendingFile = null;
        this.selectedDocType = '';
        this.toastMessage = '';
        this.toastType = 'success';
        this.docTypes = [
            { key: 'prc', icon: '🪪', label: 'PRC ID' },
            { key: 'diploma', icon: '🎓', label: 'Diploma' },
            { key: 'ptr', icon: '📄', label: 'PTR' },
            { key: 'cert', icon: '🏅', label: 'Certificate' },
            { key: 'fellowship', icon: '🔬', label: 'Fellowship Cert.' },
            { key: 'other', icon: '📋', label: 'Other' }
        ];
        this.uploadSteps = [
            { num: 1, title: 'Select document type', sub: 'PRC ID / Diploma / PTR / Certificate / Other' },
            { num: 2, title: 'Take photo or upload file', sub: 'From phone camera, gallery, or desktop' },
            { num: 3, title: 'Admin reviews & verifies', sub: 'Within 2 business days · You’ll be notified' },
            { num: 4, title: 'Linked to your profile & QR cert', sub: 'Accessible in Member Spotlight' }
        ];
        this.documents = [
            { icon: '🪪', name: 'PRC ID — Lic. O-12345', date: 'Mar 1, 2025', format: 'PDF', size: '1.2MB', status: 'verified' },
            { icon: '🎓', name: 'Medical Diploma — UP Manila', date: 'Jan 5, 2025', format: 'PDF', size: '3.4MB', status: 'verified' },
            { icon: '📄', name: 'PTR 2025 — No. 7890123', date: 'Feb 3, 2025', format: 'JPG', size: '800KB', status: 'pending' },
            { icon: '🔬', name: 'Endocrinology Fellowship Cert.', date: 'Feb 20, 2025', format: 'PDF', size: '2.1MB', status: 'verified' }
        ];
    }
    Object.defineProperty(DocumentUploadComponent.prototype, "verifiedCount", {
        get: function () {
            return this.documents.filter(function (d) { return d.status === 'verified'; }).length;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(DocumentUploadComponent.prototype, "pendingCount", {
        get: function () {
            return this.documents.filter(function (d) { return d.status === 'pending'; }).length;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(DocumentUploadComponent.prototype, "rejectedCount", {
        get: function () {
            return this.documents.filter(function (d) { return d.status === 'rejected'; }).length;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(DocumentUploadComponent.prototype, "groupedDocuments", {
        get: function () {
            var groups = {};
            for (var _i = 0, _a = this.documents; _i < _a.length; _i++) {
                var doc = _a[_i];
                var key = doc.status.charAt(0).toUpperCase() + doc.status.slice(1);
                if (!groups[key])
                    groups[key] = [];
                groups[key].push(doc);
            }
            var order = { Verified: 1, Pending: 2, Rejected: 3 };
            return Object.entries(groups)
                .map(function (_a) {
                var status = _a[0], items = _a[1];
                return ({ status: status, items: items });
            })
                .sort(function (a, b) { return order[a.status] - order[b.status]; });
        },
        enumerable: false,
        configurable: true
    });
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
            this.showToast("File ready: " + file.name, 'success');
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
            this.showToast("File ready: " + file.name, 'success');
        }
        else if (file) {
            this.showToast('Invalid file. Use JPG, PNG, or PDF (max 10MB).', 'error');
        }
    };
    DocumentUploadComponent.prototype.isValidFile = function (file) {
        var allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
        var maxSize = 10 * 1024 * 1024; // 10MB
        return allowedTypes.includes(file.type) && file.size <= maxSize;
    };
    DocumentUploadComponent.prototype.openCamera = function () {
        var _this = this;
        // Create a dynamic file input with capture attribute
        var input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.capture = 'environment';
        input.onchange = function (e) {
            var _a;
            var file = (_a = e.target.files) === null || _a === void 0 ? void 0 : _a[0];
            if (file)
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
    DocumentUploadComponent.prototype.submitDocument = function () {
        var _this = this;
        if (!this.pendingFile || !this.selectedDocType)
            return;
        var typeObj = this.docTypes.find(function (t) { return t.key === _this.selectedDocType; });
        var newDoc = {
            icon: (typeObj === null || typeObj === void 0 ? void 0 : typeObj.icon) || '📄',
            name: ((typeObj === null || typeObj === void 0 ? void 0 : typeObj.label) || 'Document') + " \u2014 Uploaded",
            date: new Date().toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' }),
            format: this.pendingFile.type.includes('pdf') ? 'PDF' : 'Image',
            size: this.formatFileSize(this.pendingFile.size),
            status: 'pending'
        };
        this.documents.unshift(newDoc);
        this.cancelUpload();
        this.showToast('Document submitted for verification', 'success');
    };
    DocumentUploadComponent.prototype.formatFileSize = function (bytes) {
        if (bytes < 1024)
            return bytes + ' B';
        if (bytes < 1024 * 1024)
            return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    };
    DocumentUploadComponent.prototype.viewDocument = function (doc) {
        // In real app, open preview modal or download
        this.showToast("Preview: " + doc.name, 'success');
    };
    DocumentUploadComponent.prototype.deleteDocument = function (doc) {
        var confirmed = confirm("Delete \"" + doc.name + "\"? This action cannot be undone.");
        if (confirmed) {
            var index = this.documents.indexOf(doc);
            if (index > -1)
                this.documents.splice(index, 1);
            this.showToast('Document deleted', 'error');
        }
    };
    DocumentUploadComponent.prototype.showToast = function (message, type) {
        var _this = this;
        this.toastMessage = message;
        this.toastType = type;
        setTimeout(function () { _this.toastMessage = ''; }, 3000);
    };
    __decorate([
        core_1.ViewChild('fileInput')
    ], DocumentUploadComponent.prototype, "fileInput");
    DocumentUploadComponent = __decorate([
        core_1.Component({
            selector: 'app-document-upload',
            standalone: true,
            imports: [common_1.CommonModule],
            templateUrl: './document-upload.component.html',
            styleUrls: ['./document-upload.component.scss']
        })
    ], DocumentUploadComponent);
    return DocumentUploadComponent;
}());
exports.DocumentUploadComponent = DocumentUploadComponent;
