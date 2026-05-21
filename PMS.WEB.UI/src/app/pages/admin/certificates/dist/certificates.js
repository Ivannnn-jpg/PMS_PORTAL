"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __spreadArrays = (this && this.__spreadArrays) || function () {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
        for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
            r[k] = a[j];
    return r;
};
exports.__esModule = true;
exports.CertificatesComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var forms_1 = require("@angular/forms");
var QRCode = require("qrcode");
var certificate_service_1 = require("../../../shared/services/certificate.service");
var CertificatesComponent = /** @class */ (function () {
    function CertificatesComponent(certService, membersService, toast) {
        this.certService = certService;
        this.membersService = membersService;
        this.toast = toast;
        this.certificates = [];
        this.filteredCertificates = [];
        this.membersList = [];
        this.membersLoading = false;
        this.loading = false;
        this.filters = { search: '', type: 'all', status: 'all' };
        this.currentPage = 1;
        this.pageSize = 8;
        this.totalPages = 1;
        this.statsCards = [
            { label: 'Total Certificates', value: 0, icon: 'bi bi-award', bgColor: '#14362D' },
            { label: 'Active', value: 0, icon: 'bi bi-check-circle', bgColor: '#10B981' },
            { label: 'Expiring Soon', value: 0, icon: 'bi bi-hourglass', bgColor: '#F59E0B' },
            { label: 'Revoked', value: 0, icon: 'bi bi-slash-circle', bgColor: '#DC2626' },
        ];
        this.showIssueModal = false;
        this.showQRModal = false;
        this.showDetailsModal = false;
        this.showConfirm = false;
        this.pendingDeleteId = null;
        this.form = {};
        this.currentCertificate = null;
        this.selectedCertificate = null;
        this.qrCodeDataUrl = null;
        this.isSubmitting = false;
    }
    CertificatesComponent.prototype.ngOnInit = function () {
        this.loadCertificates();
        this.loadMembers();
    };
    // ── Data loading ──────────────────────────────────────────────────
    CertificatesComponent.prototype.loadCertificates = function () {
        var _this = this;
        this.loading = true;
        this.certService.getAll().subscribe({
            next: function (res) {
                _this.certificates = (res.data || []).map(function (c) { return _this.enrich(c); });
                _this.applyFilters();
                _this.updateStats();
                _this.loading = false;
            },
            error: function () {
                _this.toast.show('Failed to load certificates', 'danger');
                _this.loading = false;
            }
        });
    };
    CertificatesComponent.prototype.enrich = function (c) {
        var _a, _b, _c;
        return __assign(__assign({}, c), { typeLabel: (_a = certificate_service_1.TYPE_LABEL[c.type]) !== null && _a !== void 0 ? _a : c.type, colorClass: (_b = certificate_service_1.TYPE_COLOR[c.type]) !== null && _b !== void 0 ? _b : 'cert-blue', verification_url: certificate_service_1.verificationUrl(c), membership_id: (_c = c.membership_id) !== null && _c !== void 0 ? _c : "PMS-" + String(c.user_id).padStart(4, '0') });
    };
    CertificatesComponent.prototype.loadMembers = function () {
        var _this = this;
        this.membersLoading = true;
        this.membersService.getMembers().subscribe({
            next: function (res) {
                var raw = res.data || [];
                _this.membersList = raw
                    .filter(function (m) { return m.status === 'active'; })
                    .map(function (m) { return ({
                    id: m.user_id,
                    full_name: [m.first_name, m.middle_name, m.last_name].filter(Boolean).join(' '),
                    membership_id: "PMS-" + String(m.user_id).padStart(4, '0'),
                    email: m.email
                }); });
                _this.membersLoading = false;
            },
            error: function () {
                _this.toast.show('Could not load members list', 'warning');
                _this.membersLoading = false;
            }
        });
    };
    // ── Stats ──────────────────────────────────────────────────────────
    CertificatesComponent.prototype.updateStats = function () {
        var now = new Date();
        var expiringSoon = this.certificates.filter(function (c) {
            if (!c.expiry_date || c.status !== 'active')
                return false;
            var diff = (new Date(c.expiry_date).getTime() - now.getTime()) / 86400000;
            return diff <= 30 && diff > 0;
        }).length;
        this.statsCards[0].value = this.certificates.length;
        this.statsCards[1].value = this.certificates.filter(function (c) { return c.status === 'active'; }).length;
        this.statsCards[2].value = expiringSoon;
        this.statsCards[3].value = this.certificates.filter(function (c) { return c.status === 'revoked'; }).length;
    };
    // ✅ Helper for preview (used in template)
    CertificatesComponent.prototype.getMemberName = function (memberId) {
        var member = this.membersList.find(function (m) { return m.id === memberId; });
        return member ? member.full_name : '';
    };
    // ── Filtering / Pagination ────────────────────────────────────────
    CertificatesComponent.prototype.applyFilters = function () {
        var _this = this;
        var list = __spreadArrays(this.certificates);
        var q = this.filters.search.toLowerCase();
        if (q)
            list = list.filter(function (c) {
                var _a;
                return ((_a = c.member_name) !== null && _a !== void 0 ? _a : '').toLowerCase().includes(q) ||
                    c.title.toLowerCase().includes(q) ||
                    c.certificate_no.toLowerCase().includes(q);
            });
        if (this.filters.type !== 'all')
            list = list.filter(function (c) { return c.type === _this.filters.type; });
        if (this.filters.status !== 'all')
            list = list.filter(function (c) { return c.status === _this.filters.status; });
        this.filteredCertificates = list.sort(function (a, b) { return new Date(b.issue_date).getTime() - new Date(a.issue_date).getTime(); });
        this.totalPages = Math.max(1, Math.ceil(this.filteredCertificates.length / this.pageSize));
        this.currentPage = 1;
    };
    Object.defineProperty(CertificatesComponent.prototype, "paginatedCertificates", {
        get: function () {
            var start = (this.currentPage - 1) * this.pageSize;
            return this.filteredCertificates.slice(start, start + this.pageSize);
        },
        enumerable: false,
        configurable: true
    });
    CertificatesComponent.prototype.changePage = function (page) { this.currentPage = page; };
    CertificatesComponent.prototype.resetFilters = function () {
        this.filters = { search: '', type: 'all', status: 'all' };
        this.applyFilters();
    };
    // ── Issue Modal ───────────────────────────────────────────────────
    CertificatesComponent.prototype.openIssueModal = function () {
        this.form = {
            member_id: null,
            title: '',
            type: 'cpd',
            issue_date: new Date().toISOString().slice(0, 10),
            expiry_date: '',
            description: ''
        };
        this.showIssueModal = true;
    };
    CertificatesComponent.prototype.closeIssueModal = function () { this.showIssueModal = false; };
    CertificatesComponent.prototype.closeIssueModalOnBackdrop = function (e) {
        if (e.target.classList.contains('modal'))
            this.closeIssueModal();
    };
    CertificatesComponent.prototype.issueCertificate = function () {
        var _this = this;
        if (!this.form.member_id || !this.form.title || !this.form.issue_date) {
            this.toast.show('Please fill all required fields', 'danger');
            return;
        }
        this.isSubmitting = true;
        this.certService.issue({
            user_id: +this.form.member_id,
            title: this.form.title,
            type: this.form.type,
            issue_date: this.form.issue_date,
            expiry_date: this.form.expiry_date || null,
            description: this.form.description || undefined
        }).subscribe({
            next: function () {
                _this.isSubmitting = false;
                _this.toast.show("Certificate \"" + _this.form.title + "\" issued", 'success');
                _this.closeIssueModal();
                _this.loadCertificates();
            },
            error: function (err) {
                var _a;
                _this.isSubmitting = false;
                _this.toast.show(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Failed to issue certificate', 'danger');
            }
        });
    };
    // ── Revoke / Delete ───────────────────────────────────────────────
    CertificatesComponent.prototype.revokeCertificate = function (id) {
        var _this = this;
        this.certService.revoke(id).subscribe({
            next: function () {
                _this.toast.show('Certificate revoked', 'warning');
                _this.loadCertificates();
            },
            error: function () { return _this.toast.show('Failed to revoke certificate', 'danger'); }
        });
    };
    CertificatesComponent.prototype.deleteCertificate = function (id) {
        this.pendingDeleteId = id;
        this.showConfirm = true;
    };
    CertificatesComponent.prototype.confirmDelete = function () {
        var _this = this;
        if (this.pendingDeleteId == null)
            return;
        this.certService["delete"](this.pendingDeleteId).subscribe({
            next: function () {
                _this.toast.show('Certificate deleted', 'danger');
                _this.loadCertificates();
            },
            error: function () { return _this.toast.show('Failed to delete certificate', 'danger'); }
        });
        this.pendingDeleteId = null;
        this.showConfirm = false;
    };
    CertificatesComponent.prototype.cancelDelete = function () { this.pendingDeleteId = null; this.showConfirm = false; };
    // ── QR Code ───────────────────────────────────────────────────────
    CertificatesComponent.prototype.showQRCode = function (cert) {
        return __awaiter(this, void 0, Promise, function () {
            var _a, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        this.currentCertificate = cert;
                        _c.label = 1;
                    case 1:
                        _c.trys.push([1, 3, , 4]);
                        _a = this;
                        return [4 /*yield*/, QRCode.toDataURL(JSON.stringify({
                                cert_no: cert.certificate_no,
                                member: cert.member_name,
                                title: cert.title,
                                issue_date: cert.issue_date,
                                verify_url: cert.verification_url
                            }), { width: 300, margin: 2 })];
                    case 2:
                        _a.qrCodeDataUrl = _c.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        _b = _c.sent();
                        this.qrCodeDataUrl = null;
                        this.toast.show('Failed to generate QR code', 'danger');
                        return [3 /*break*/, 4];
                    case 4:
                        this.showQRModal = true;
                        return [2 /*return*/];
                }
            });
        });
    };
    CertificatesComponent.prototype.closeQRModal = function () { this.showQRModal = false; this.qrCodeDataUrl = null; this.currentCertificate = null; };
    CertificatesComponent.prototype.closeQRModalOnBackdrop = function (e) {
        if (e.target.classList.contains('modal'))
            this.closeQRModal();
    };
    CertificatesComponent.prototype.downloadQR = function () {
        var _a, _b;
        if (!this.qrCodeDataUrl)
            return;
        var a = document.createElement('a');
        a.download = "qr_" + ((_b = (_a = this.currentCertificate) === null || _a === void 0 ? void 0 : _a.certificate_no) !== null && _b !== void 0 ? _b : 'cert') + ".png";
        a.href = this.qrCodeDataUrl;
        a.click();
        this.toast.show('QR code downloaded', 'success');
    };
    // ── Details Modal ─────────────────────────────────────────────────
    CertificatesComponent.prototype.openDetailsModal = function (cert) { this.selectedCertificate = cert; this.showDetailsModal = true; };
    CertificatesComponent.prototype.closeDetailsModal = function () { this.showDetailsModal = false; this.selectedCertificate = null; };
    CertificatesComponent.prototype.closeDetailsModalOnBackdrop = function (e) {
        if (e.target.classList.contains('modal'))
            this.closeDetailsModal();
    };
    // ── Download PDF ──────────────────────────────────────────────────
    CertificatesComponent.prototype.downloadPDF = function (cert) {
        var blob = new Blob(["Certificate: " + cert.title + "\nMember: " + cert.member_name + "\nCert No: " + cert.certificate_no + "\nIssued: " + cert.issue_date], { type: 'application/pdf' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = cert.certificate_no + ".pdf";
        a.click();
        URL.revokeObjectURL(a.href);
        this.toast.show("Downloading " + cert.certificate_no, 'info');
    };
    __decorate([
        core_1.ViewChild('qrImage')
    ], CertificatesComponent.prototype, "qrImageElement");
    CertificatesComponent = __decorate([
        core_1.Component({
            selector: 'app-certificates',
            standalone: true,
            imports: [common_1.CommonModule, forms_1.FormsModule],
            templateUrl: './certificates.html',
            styleUrls: ['./certificates.css']
        })
    ], CertificatesComponent);
    return CertificatesComponent;
}());
exports.CertificatesComponent = CertificatesComponent;
