"use strict";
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
exports.__esModule = true;
exports.MemberVerifyComponent = void 0;
// admin/member-verify/member-verify.component.ts
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var router_1 = require("@angular/router");
var html5_qrcode_1 = require("html5-qrcode");
var MemberVerifyComponent = /** @class */ (function () {
    function MemberVerifyComponent(api, zone) {
        this.api = api;
        this.zone = zone;
        // Scanner state
        this.scannerActive = false;
        this.scannerStatus = 'Click "Start Scanner" to begin';
        this.scanner = null;
        this.lastScanned = '';
        this.lastScannedTime = 0;
        this.cooldown = 4000;
        // Verification result
        this.isVerifying = false;
        this.verifiedMember = null;
        this.cpdInfo = null;
        this.verifyError = '';
        this.isSigned = false; // true = new signed QR, false = legacy
        // Scan history (session)
        this.scanHistory = [];
    }
    MemberVerifyComponent.prototype.ngOnDestroy = function () { this.stopScanner(); };
    MemberVerifyComponent.prototype.startScanner = function () {
        return __awaiter(this, void 0, Promise, function () {
            var element, devices, cameraId, backCam, config, err_1;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 5, , 6]);
                        if (!this.scanner) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.stopScanner()];
                    case 1:
                        _a.sent();
                        _a.label = 2;
                    case 2:
                        element = document.getElementById('mv-qr-reader');
                        if (!element) {
                            console.error('Scanner container not found');
                            return [2 /*return*/];
                        }
                        // clear old injected html
                        element.innerHTML = '';
                        this.scannerStatus = 'Opening camera...';
                        // create scanner
                        this.scanner = new html5_qrcode_1.Html5Qrcode('mv-qr-reader');
                        return [4 /*yield*/, html5_qrcode_1.Html5Qrcode.getCameras()];
                    case 3:
                        devices = _a.sent();
                        if (!devices || devices.length === 0) {
                            this.scannerStatus = 'No camera found';
                            return [2 /*return*/];
                        }
                        cameraId = devices[0].id;
                        backCam = devices.find(function (d) {
                            return d.label.toLowerCase().includes('back') ||
                                d.label.toLowerCase().includes('rear') ||
                                d.label.toLowerCase().includes('environment');
                        });
                        if (backCam) {
                            cameraId = backCam.id;
                        }
                        config = {
                            fps: 15,
                            qrbox: function (w, h) {
                                var size = Math.floor(Math.min(w, h) * 0.75);
                                return {
                                    width: size,
                                    height: size
                                };
                            },
                            aspectRatio: 1,
                            disableFlip: false,
                            rememberLastUsedCamera: true
                        };
                        // START SCANNER
                        return [4 /*yield*/, this.scanner.start(cameraId, config, 
                            // SUCCESS
                            function (decodedText) {
                                _this.zone.run(function () {
                                    _this.onScan(decodedText);
                                });
                            }, 
                            // ERROR
                            function () { })];
                    case 4:
                        // START SCANNER
                        _a.sent();
                        // scanner started
                        this.zone.run(function () {
                            _this.scannerActive = true;
                            _this.scannerStatus =
                                'Scanner live — point at membership QR';
                        });
                        // mobile video fixes
                        setTimeout(function () {
                            var video = document.querySelector('#mv-qr-reader video');
                            if (video) {
                                video.setAttribute('playsinline', 'true');
                                video.setAttribute('muted', 'true');
                                video.autoplay = true;
                                video.muted = true;
                                video.style.width = '100%';
                                video.style.height = '100%';
                                video.style.objectFit = 'cover';
                            }
                        }, 500);
                        return [3 /*break*/, 6];
                    case 5:
                        err_1 = _a.sent();
                        console.error('[Member Verify Scanner Error]', err_1);
                        this.zone.run(function () {
                            var _a, _b;
                            _this.scannerActive = false;
                            if ((err_1 === null || err_1 === void 0 ? void 0 : err_1.name) === 'NotAllowedError' || ((_a = err_1 === null || err_1 === void 0 ? void 0 : err_1.message) === null || _a === void 0 ? void 0 : _a.includes('Permission'))) {
                                _this.scannerStatus =
                                    'Camera permission denied';
                            }
                            else if ((_b = err_1 === null || err_1 === void 0 ? void 0 : err_1.message) === null || _b === void 0 ? void 0 : _b.includes('Requested device not found')) {
                                _this.scannerStatus =
                                    'No usable camera found';
                            }
                            else {
                                _this.scannerStatus =
                                    'Unable to start camera';
                            }
                        });
                        return [3 /*break*/, 6];
                    case 6: return [2 /*return*/];
                }
            });
        });
    };
    MemberVerifyComponent.prototype.stopScanner = function () {
        return __awaiter(this, void 0, Promise, function () {
            var e_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 4, , 5]);
                        if (!this.scanner) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.scanner.stop()];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, this.scanner.clear()];
                    case 2:
                        _a.sent();
                        _a.label = 3;
                    case 3: return [3 /*break*/, 5];
                    case 4:
                        e_1 = _a.sent();
                        console.warn('Scanner stop error', e_1);
                        return [3 /*break*/, 5];
                    case 5:
                        this.scanner = null;
                        this.scannerActive = false;
                        this.scannerStatus =
                            'Scanner stopped';
                        return [2 /*return*/];
                }
            });
        });
    };
    MemberVerifyComponent.prototype.onScan = function (qrData) {
        var _this = this;
        var now = Date.now();
        if (qrData === this.lastScanned && now - this.lastScannedTime < this.cooldown)
            return;
        this.lastScanned = qrData;
        this.lastScannedTime = now;
        this.isVerifying = true;
        this.verifiedMember = null;
        this.cpdInfo = null;
        this.verifyError = '';
        this.scannerStatus = 'Verifying membership QR…';
        this.api.post('members/verify-qr', { qrData: qrData }).subscribe({
            next: function (res) {
                _this.isVerifying = false;
                _this.verifiedMember = res.member;
                _this.cpdInfo = res.cpd;
                _this.isSigned = res.verified;
                _this.scannerStatus = 'Scanner live — point at membership QR';
                _this.scanHistory.unshift({
                    name: res.member.full_name,
                    status: res.member.membership_status,
                    time: new Date()
                });
                if (_this.scanHistory.length > 10)
                    _this.scanHistory.pop();
            },
            error: function (err) {
                var _a;
                _this.isVerifying = false;
                _this.verifyError = ((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Verification failed';
                _this.scannerStatus = 'Scanner live — point at membership QR';
            }
        });
    };
    MemberVerifyComponent.prototype.clearResult = function () {
        this.verifiedMember = null;
        this.cpdInfo = null;
        this.verifyError = '';
        this.lastScanned = '';
    };
    MemberVerifyComponent.prototype.getStatusClass = function (status) {
        var s = (status || '').toLowerCase();
        if (s === 'active')
            return 'status-active';
        if (s === 'expired')
            return 'status-expired';
        return 'status-pending';
    };
    MemberVerifyComponent.prototype.getComplianceClass = function (pct) {
        if (pct >= 75)
            return 'cpd-good';
        if (pct >= 50)
            return 'cpd-warn';
        return 'cpd-low';
    };
    MemberVerifyComponent = __decorate([
        core_1.Component({
            selector: 'app-member-verify',
            standalone: true,
            imports: [common_1.CommonModule, router_1.RouterModule],
            templateUrl: './member-verify.component.html',
            styleUrls: ['./member-verify.component.scss']
        })
    ], MemberVerifyComponent);
    return MemberVerifyComponent;
}());
exports.MemberVerifyComponent = MemberVerifyComponent;
