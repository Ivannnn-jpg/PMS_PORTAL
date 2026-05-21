"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.CertificateService = exports.verificationUrl = exports.TYPE_COLOR = exports.TYPE_LABEL = void 0;
var core_1 = require("@angular/core");
var http_1 = require("@angular/common/http");
var operators_1 = require("rxjs/operators");
var environment_1 = require("../../../environment/environment");
// ── Type helpers ──────────────────────────────────────────────────────────────
exports.TYPE_LABEL = {
    membership: 'Membership',
    cpd: 'CPD Certificate',
    specialty: 'Specialty',
    goodstanding: 'Good Standing',
    attendance: 'Attendance',
    service: 'Service'
};
exports.TYPE_COLOR = {
    membership: 'cert-blue',
    cpd: 'cert-green',
    specialty: 'cert-purple',
    goodstanding: 'cert-teal',
    attendance: 'cert-orange',
    service: 'cert-teal'
};
/** Build a public verification URL pointing to the Angular verify page */
function verificationUrl(cert) {
    var origin = typeof window !== 'undefined' ? window.location.origin : '';
    return origin + "/cert/verify/" + cert.certificate_no;
}
exports.verificationUrl = verificationUrl;
// ── Service ───────────────────────────────────────────────────────────────────
var CertificateService = /** @class */ (function () {
    function CertificateService(http) {
        this.http = http;
        this.base = environment_1.environment.apiUrl + "/certificates";
    }
    /** Admin: list all certificates (with optional server-side filters) */
    CertificateService.prototype.getAll = function (params) {
        var p = new http_1.HttpParams();
        if (params === null || params === void 0 ? void 0 : params.search)
            p = p.set('search', params.search);
        if ((params === null || params === void 0 ? void 0 : params.type) && params.type !== 'all')
            p = p.set('type', params.type);
        if ((params === null || params === void 0 ? void 0 : params.status) && params.status !== 'all')
            p = p.set('status', params.status);
        if (params === null || params === void 0 ? void 0 : params.page)
            p = p.set('page', String(params.page));
        if (params === null || params === void 0 ? void 0 : params.limit)
            p = p.set('limit', String(params.limit));
        return this.http.get(this.base, { params: p });
    };
    /** Member: own certificates */
    CertificateService.prototype.getMy = function () {
        return this.http.get(this.base + "/my")
            .pipe(operators_1.map(function (r) { return r.data; }));
    };
    /** Admin: issue a new certificate */
    CertificateService.prototype.issue = function (data) {
        return this.http.post(this.base + "/issue", data);
    };
    /** Admin: revoke */
    CertificateService.prototype.revoke = function (id) {
        return this.http.patch(this.base + "/" + id + "/revoke", {});
    };
    /** Admin: delete */
    CertificateService.prototype["delete"] = function (id) {
        return this.http["delete"](this.base + "/" + id);
    };
    // ── PIN Security ──────────────────────────────────────────────────────────────
    /** Public: get masked certificate preview before PIN entry */
    CertificateService.prototype.getCertPreview = function (certNo) {
        return this.http.get(this.base + "/verify/" + certNo + "/preview")
            .pipe(operators_1.map(function (r) { return r.data; }));
    };
    /** Public: submit PIN to receive a session token */
    CertificateService.prototype.verifyPin = function (certNo, pin) {
        return this.http.post(this.base + "/verify/" + certNo + "/pin", { pin: pin }).pipe(operators_1.map(function (r) { return ({ token: r.token, expires_in: r.expires_in }); }));
    };
    /** Public: get full certificate details using session token */
    CertificateService.prototype.getFullCertificate = function (certNo, token) {
        return this.http.get(this.base + "/verify/" + certNo + "/full", { params: { token: token } }).pipe(operators_1.map(function (r) { return r.data; }));
    };
    /** Public: authorize a download (logs audit, returns cert data) */
    CertificateService.prototype.authorizeDownload = function (certNo, token) {
        return this.http.get(this.base + "/verify/" + certNo + "/download", { params: { token: token } }).pipe(operators_1.map(function (r) { return r.data; }));
    };
    /** Admin: regenerate PIN for a certificate */
    CertificateService.prototype.regeneratePin = function (id) {
        return this.http.post(this.base + "/" + id + "/regenerate-pin", {});
    };
    CertificateService = __decorate([
        core_1.Injectable({ providedIn: 'root' })
    ], CertificateService);
    return CertificateService;
}());
exports.CertificateService = CertificateService;
