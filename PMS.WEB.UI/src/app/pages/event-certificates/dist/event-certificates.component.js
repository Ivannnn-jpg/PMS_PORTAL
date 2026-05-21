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
exports.EventCertificatesComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var QRCode = require("qrcode");
var certificate_service_1 = require("../../shared/services/certificate.service");
var environment_1 = require("../../../environment/environment");
var EventCertificatesComponent = /** @class */ (function () {
    function EventCertificatesComponent(certService, api, http) {
        this.certService = certService;
        this.api = api;
        this.http = http;
        this.activeFilter = 'all';
        this.previewCert = null;
        this.qrCert = null;
        this.loading = true;
        this.certQrMap = new Map();
        this.filterDefs = [
            { value: 'all', label: 'All Certificates' },
            { value: 'Membership', label: 'Membership' },
            { value: 'CPD Certificate', label: 'CPD' },
            { value: 'Attendance', label: 'Attendance' },
            { value: 'Service', label: 'Service' },
            { value: 'Specialty', label: 'Specialty' },
        ];
        this.certificates = [];
        this.eventCerts = [];
    }
    Object.defineProperty(EventCertificatesComponent.prototype, "filters", {
        get: function () {
            return this.filterDefs;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(EventCertificatesComponent.prototype, "allCerts", {
        get: function () {
            return __spreadArrays(this.eventCerts, this.certificates);
        },
        enumerable: false,
        configurable: true
    });
    EventCertificatesComponent.prototype.ngOnInit = function () {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.all([this.loadStaticCerts(), this.loadEventCerts()])];
                    case 1:
                        _a.sent();
                        this.loading = false;
                        return [2 /*return*/];
                }
            });
        });
    };
    // ── Static society certificates (membership, specialty, etc.) ───────
    EventCertificatesComponent.prototype.loadStaticCerts = function () {
        var _this = this;
        return new Promise(function (resolve) {
            _this.certService.getMy().subscribe({
                next: function (certs) { return __awaiter(_this, void 0, void 0, function () {
                    var _this = this;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                this.certificates = certs
                                    .filter(function (c) { return c.status === 'active'; })
                                    .map(function (c) { return _this.toView(c); });
                                return [4 /*yield*/, this.generateQRsFor(this.certificates)];
                            case 1:
                                _a.sent();
                                resolve();
                                return [2 /*return*/];
                        }
                    });
                }); },
                error: function () { return resolve(); }
            });
        });
    };
    // ── Event attendance certificates (from completed registrations) ─────
    EventCertificatesComponent.prototype.loadEventCerts = function () {
        var _this = this;
        return new Promise(function (resolve) {
            _this.api.get('events/user/registrations').subscribe({
                next: function (res) { return __awaiter(_this, void 0, void 0, function () {
                    var regs, completed;
                    var _this = this;
                    var _a;
                    return __generator(this, function (_b) {
                        switch (_b.label) {
                            case 0:
                                regs = (_a = res.data) !== null && _a !== void 0 ? _a : [];
                                completed = regs.filter(function (r) { return r.check_out_time; });
                                this.eventCerts = completed.map(function (r) { return _this.regToMemberCert(r); });
                                return [4 /*yield*/, this.generateQRsFor(this.eventCerts)];
                            case 1:
                                _b.sent();
                                resolve();
                                return [2 /*return*/];
                        }
                    });
                }); },
                error: function () { return resolve(); }
            });
        });
    };
    // Convert a registration row → MemberCert shape
    EventCertificatesComponent.prototype.regToMemberCert = function (r) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j;
        var eventDate = r.event_date ? new Date(r.event_date) : null;
        var year = eventDate ? eventDate.getFullYear() : new Date().getFullYear();
        var regId = (_a = r.registration_id) !== null && _a !== void 0 ? _a : r.id;
        var receiptNo = "PMS-" + year + "-" + String(regId).padStart(6, '0');
        var issuedDate = eventDate
            ? eventDate.toLocaleDateString('en-PH', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            })
            : '—';
        return {
            // Certificate base fields (use synthetic id to avoid collision with real certs)
            id: "event-" + regId,
            certificate_no: receiptNo,
            type: 'attendance',
            title: (_b = r.title) !== null && _b !== void 0 ? _b : 'Event Attendance',
            status: 'active',
            issue_date: (_c = r.event_date) !== null && _c !== void 0 ? _c : '',
            expiry_date: null,
            member_name: (_d = r.member_name) !== null && _d !== void 0 ? _d : '',
            // View-model extras
            certNo: receiptNo,
            issuedBy: 'Pampanga Medical Society',
            issuedDate: issuedDate,
            validUntil: 'No expiry',
            holder: (_e = r.member_name) !== null && _e !== void 0 ? _e : '',
            typeLabel: 'Attendance',
            colorClass: 'cert-green',
            verification_url: environment_1.environment.apiUrl + "/events/" + r.id + "/my-receipt",
            // Event-specific
            isEventCert: true,
            eventId: r.id,
            checkInTime: (_f = r.check_in_time) !== null && _f !== void 0 ? _f : null,
            checkOutTime: (_g = r.check_out_time) !== null && _g !== void 0 ? _g : null,
            eventDate: r.event_date,
            venue: (_h = r.location) !== null && _h !== void 0 ? _h : '—',
            eventTime: (_j = r.event_time) !== null && _j !== void 0 ? _j : '',
            receiptNumber: receiptNo,
            // CPD info via description field (optional)
            specialty: r.cpd_units ? r.cpd_units + " CPD Units" : undefined
        };
    };
    EventCertificatesComponent.prototype.toView = function (c) {
        var _a, _b, _c, _d;
        return __assign(__assign({}, c), { certNo: c.certificate_no, issuedBy: this.resolveIssuer(c), issuedDate: c.issue_date, validUntil: (_a = c.expiry_date) !== null && _a !== void 0 ? _a : 'No expiry', holder: (_b = c.member_name) !== null && _b !== void 0 ? _b : '', typeLabel: (_c = certificate_service_1.TYPE_LABEL[c.type]) !== null && _c !== void 0 ? _c : c.type, colorClass: (_d = certificate_service_1.TYPE_COLOR[c.type]) !== null && _d !== void 0 ? _d : 'cert-blue', verification_url: certificate_service_1.verificationUrl(c) });
    };
    EventCertificatesComponent.prototype.resolveIssuer = function (c) {
        var _a;
        var map = {
            membership: 'Pampanga Medical Society',
            cpd: 'Pampanga Medical Society',
            attendance: 'Pampanga Medical Society',
            service: 'PMS Medical Mission Committee',
            specialty: 'Philippine Medical Specialty Board',
            goodstanding: 'Pampanga Medical Society'
        };
        return (_a = map[c.type]) !== null && _a !== void 0 ? _a : 'Pampanga Medical Society';
    };
    // ── QR generation ────────────────────────────────────────────────────
    EventCertificatesComponent.prototype.generateQRsFor = function (certs) {
        return __awaiter(this, void 0, Promise, function () {
            var _i, certs_1, cert;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _i = 0, certs_1 = certs;
                        _a.label = 1;
                    case 1:
                        if (!(_i < certs_1.length)) return [3 /*break*/, 4];
                        cert = certs_1[_i];
                        if (!!this.certQrMap.has(cert.id)) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.buildQR(cert)];
                    case 2:
                        _a.sent();
                        _a.label = 3;
                    case 3:
                        _i++;
                        return [3 /*break*/, 1];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    EventCertificatesComponent.prototype.buildQR = function (cert) {
        return __awaiter(this, void 0, Promise, function () {
            var data, url;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        data = JSON.stringify({
                            id: cert.id,
                            certNo: cert.certNo,
                            holder: cert.holder,
                            title: cert.title,
                            issuedBy: cert.issuedBy,
                            issuedDate: cert.issuedDate,
                            validUntil: cert.validUntil,
                            verifyUrl: cert.verification_url
                        });
                        return [4 /*yield*/, QRCode.toDataURL(data, {
                                width: 300,
                                margin: 2,
                                color: { dark: '#14362D', light: '#FFFFFF' }
                            })];
                    case 1:
                        url = _a.sent();
                        this.certQrMap.set(cert.id, url);
                        return [2 /*return*/];
                }
            });
        });
    };
    Object.defineProperty(EventCertificatesComponent.prototype, "stats", {
        // ── Stats ─────────────────────────────────────────────────────────────
        get: function () {
            var all = this.allCerts;
            return {
                total: all.length,
                valid: all.filter(function (c) { return !c.expiry_date || new Date(c.expiry_date) > new Date(); }).length,
                cpdCerts: all.filter(function (c) { return c.typeLabel === 'CPD Certificate'; }).length,
                membershipCerts: all.filter(function (c) { return c.typeLabel === 'Membership'; }).length,
                attendanceCerts: all.filter(function (c) { return c.typeLabel === 'Attendance'; }).length
            };
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(EventCertificatesComponent.prototype, "filteredCerts", {
        get: function () {
            var _this = this;
            var src = this.allCerts;
            if (this.activeFilter === 'all')
                return src;
            return src.filter(function (c) { return c.typeLabel === _this.activeFilter; });
        },
        enumerable: false,
        configurable: true
    });
    EventCertificatesComponent.prototype.getFilterCount = function (value) {
        if (value === 'all')
            return this.allCerts.length;
        return this.allCerts.filter(function (c) { return c.typeLabel === value; }).length;
    };
    EventCertificatesComponent.prototype.setFilter = function (value) {
        this.activeFilter = value;
    };
    // ── Modal controls ────────────────────────────────────────────────────
    EventCertificatesComponent.prototype.openPreview = function (cert) {
        this.previewCert = cert;
    };
    EventCertificatesComponent.prototype.previewCertificate = function (cert) {
        this.previewCert = cert;
    };
    EventCertificatesComponent.prototype.closeModal = function () {
        this.previewCert = null;
    };
    EventCertificatesComponent.prototype.closeQRModal = function () {
        this.qrCert = null;
    };
    EventCertificatesComponent.prototype.showQR = function (cert) {
        this.qrCert = cert;
        if (!this.certQrMap.has(cert.id))
            this.buildQR(cert);
    };
    // ── Download / share ──────────────────────────────────────────────────
    EventCertificatesComponent.prototype.downloadQrCode = function () {
        if (!this.qrCert)
            return;
        var url = this.certQrMap.get(this.qrCert.id);
        if (url) {
            var a = document.createElement('a');
            a.download = "QR_" + this.qrCert.certNo + ".png";
            a.href = url;
            a.click();
        }
    };
    EventCertificatesComponent.prototype.downloadCertificate = function (cert) {
        var _this = this;
        if (cert.isEventCert) {
            // For event certs, fetch the real receipt and open a print window
            this.http
                .get(environment_1.environment.apiUrl + "/events/" + this.extractEventId(cert) + "/my-receipt")
                .subscribe({
                next: function (res) { return _this.openReceiptWindow(res.data); },
                error: function () { return alert('Receipt not available yet.'); }
            });
            return;
        }
        // Fallback for non-event certs
        var content = cert.title + "\nHolder: " + cert.holder + "\nCertificate No: " + cert.certNo +
            ("\nIssued by: " + cert.issuedBy + "\nIssued: " + cert.issuedDate + "\nValid until: " + cert.validUntil);
        var blob = new Blob([content], { type: 'text/plain' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = cert.certNo + ".txt";
        a.click();
        URL.revokeObjectURL(a.href);
    };
    EventCertificatesComponent.prototype.shareCertificate = function (cert) {
        var _a;
        if (navigator.share) {
            navigator
                .share({ title: cert.title, url: cert.verification_url })["catch"](function () { });
        }
        else {
            (_a = navigator.clipboard) === null || _a === void 0 ? void 0 : _a.writeText(cert.verification_url);
            alert("Verification link copied!\n" + cert.verification_url);
        }
    };
    // ── Receipt print window (reused from events component) ──────────────
    EventCertificatesComponent.prototype.openReceiptWindow = function (r) {
        var win = window.open('', '_blank', 'width=700,height=800');
        if (!win)
            return;
        var checkIn = r.checkInTime
            ? new Date(r.checkInTime).toLocaleString()
            : '—';
        var checkOut = r.checkOutTime
            ? new Date(r.checkOutTime).toLocaleString()
            : '—';
        var evDate = r.eventDate
            ? new Date(r.eventDate).toLocaleDateString('en-PH', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            })
            : '—';
        win.document.write("<!DOCTYPE html><html><head>\n      <title>CPD Attendance Receipt \u2013 " + r.receiptNumber + "</title>\n      <style>\n        body{font-family:'Segoe UI',sans-serif;max-width:640px;margin:40px auto;color:#222;}\n        .header{text-align:center;border-bottom:2px solid #14362D;padding-bottom:16px;margin-bottom:24px;}\n        .header h1{color:#14362D;font-size:1.4rem;margin:0;}\n        .badge{display:inline-block;background:#14362D;color:#fff;padding:4px 12px;border-radius:20px;font-size:.8rem;margin-top:8px;}\n        table{width:100%;border-collapse:collapse;margin:20px 0;}\n        td{padding:10px 12px;border-bottom:1px solid #eee;}\n        td:first-child{color:#666;width:45%;}td:last-child{font-weight:600;}\n        .cpd-box{background:#f0faf5;border:2px solid #14362D;border-radius:8px;text-align:center;padding:16px;margin:20px 0;}\n        .cpd-box .units{font-size:2.5rem;font-weight:800;color:#14362D;}\n        .footer{text-align:center;font-size:.8rem;color:#999;margin-top:32px;border-top:1px solid #eee;padding-top:16px;}\n        .print-btn{display:block;margin:24px auto;padding:10px 28px;background:#14362D;color:#fff;border:none;border-radius:6px;cursor:pointer;}\n        @media print{.print-btn{display:none;}}\n      </style></head><body>\n      <div class=\"header\"><h1>Pampanga Medical Society</h1><p>CPD Attendance Receipt</p><span class=\"badge\">" + r.receiptNumber + "</span></div>\n      <table>\n        <tr><td>Member Name</td><td>" + r.memberName + "</td></tr>\n        <tr><td>Email</td><td>" + r.email + "</td></tr>\n        <tr><td>Event</td><td>" + r.eventTitle + "</td></tr>\n        <tr><td>Date</td><td>" + evDate + "</td></tr>\n        <tr><td>Venue</td><td>" + (r.venue || '—') + "</td></tr>\n        <tr><td>Check-In</td><td>" + checkIn + "</td></tr>\n        <tr><td>Check-Out</td><td>" + checkOut + "</td></tr>\n      </table>\n      <div class=\"cpd-box\"><div class=\"units\">" + r.cpdUnits + "</div><small>CPD Units Earned</small></div>\n      <div class=\"footer\"><p>Official receipt issued by Pampanga Medical Society.</p><p>Receipt No: " + r.receiptNumber + " | Generated: " + new Date().toLocaleString() + "</p></div>\n      <button class=\"print-btn\" onclick=\"window.print()\">Print / Save as PDF</button>\n    </body></html>");
        win.document.close();
    };
    // Extract real event id from synthetic cert id ("event-42" → 42)
    EventCertificatesComponent.prototype.extractEventId = function (cert) {
        var _a;
        return (_a = cert.eventId) !== null && _a !== void 0 ? _a : Number(String(cert.id).replace('event-', ''));
    };
    EventCertificatesComponent = __decorate([
        core_1.Component({
            selector: 'app-event-certificates',
            standalone: true,
            imports: [common_1.CommonModule],
            templateUrl: './event-certificates.component.html',
            styleUrls: ['./event-certificates.component.scss']
        })
    ], EventCertificatesComponent);
    return EventCertificatesComponent;
}());
exports.EventCertificatesComponent = EventCertificatesComponent;
