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
exports.EventDetailComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var router_1 = require("@angular/router");
var environment_1 = require("../../../environment/environment");
var html5_qrcode_1 = require("html5-qrcode");
var EventDetailComponent = /** @class */ (function () {
    function EventDetailComponent(route, router, eventsService, api, toast, tokenService, http, zone) {
        this.route = route;
        this.router = router;
        this.eventsService = eventsService;
        this.api = api;
        this.toast = toast;
        this.tokenService = tokenService;
        this.http = http;
        this.zone = zone;
        this.event = null;
        this.isLoading = true;
        this.isActionLoading = false;
        this.notFound = false;
        this.showQr = false;
        this.attendees = [];
        this.isLoadingAttendees = false;
        // ── Scanner state ──
        this.memberScanner = null;
        this.memberScannerOpen = false;
        this.memberScannerActive = false;
        this.memberScannerStatus = '';
        this.memberScanResult = null;
        this.scanMode = 'camera';
        this.isUploadingQr = false;
        this.lastScanText = '';
        this.lastScanTime = 0;
    }
    EventDetailComponent.prototype.ngOnInit = function () {
        var id = Number(this.route.snapshot.paramMap.get('id'));
        if (!id) {
            this.notFound = true;
            this.isLoading = false;
            return;
        }
        this.loadEvent(id);
    };
    EventDetailComponent.prototype.ngOnDestroy = function () {
        this.destroyScanner();
    };
    EventDetailComponent.prototype.loadEvent = function (id) {
        var _this = this;
        this.eventsService.getById(id).subscribe({
            next: function (res) {
                var _a;
                _this.event = _this.mapEvent((_a = res.data) !== null && _a !== void 0 ? _a : res);
                _this.loadRegistration(id);
                _this.loadAttendees(id);
            },
            error: function () { _this.notFound = true; _this.isLoading = false; }
        });
    };
    EventDetailComponent.prototype.loadAttendees = function (id) {
        var _this = this;
        this.isLoadingAttendees = true;
        this.api.get("events/" + id + "/attendance").subscribe({
            next: function (res) {
                _this.attendees = res.data || [];
                _this.isLoadingAttendees = false;
            },
            error: function () { _this.isLoadingAttendees = false; }
        });
    };
    EventDetailComponent.prototype.loadRegistration = function (id) {
        var _this = this;
        this.api.get('events/user/registrations').subscribe({
            next: function (res) {
                var reg = res.data.find(function (r) { return r.id === id; });
                if (reg && _this.event) {
                    _this.event.isRegistered = true;
                    _this.event.registrationId = reg.registration_id;
                    _this.event.checkInTime = reg.check_in_time;
                    _this.event.checkOutTime = reg.check_out_time;
                    _this.event.receiptGenerated = !!reg.receipt_generated;
                }
                _this.isLoading = false;
            },
            error: function () { _this.isLoading = false; }
        });
    };
    EventDetailComponent.prototype.mapEvent = function (e) {
        var date = new Date(e.event_date);
        return {
            id: e.id,
            title: e.title,
            description: e.description || '',
            fullDescription: e.full_description || e.description || '',
            type: (e.type || 'seminar').toLowerCase(),
            typeLabel: e.type || 'Event',
            status: e.status,
            month: date.toLocaleString('en-US', { month: 'long' }),
            day: date.getDate(),
            year: date.getFullYear(),
            event_date: e.event_date,
            time: e.event_time || 'TBD',
            venue: e.location || 'TBD',
            cpdUnits: e.cpd_units || 0,
            fee: e.fee || 0,
            organizer: e.organizer || 'PMS',
            enrolled: e.enrolled || 0,
            slots: e.max_slots || 0,
            isRegistered: false,
            eventQrData: e.event_qr_data || null
        };
    };
    Object.defineProperty(EventDetailComponent.prototype, "checkInQrUrl", {
        get: function () {
            if (!this.event)
                return '';
            var token = this.event.eventQrData || "EVENT:" + this.event.id;
            var origin = window.location.origin;
            var url = origin + "/member/checkin?token=" + encodeURIComponent(token);
            return "https://api.qrserver.com/v1/create-qr-code/?size=220x220&ecc=H&data=" + encodeURIComponent(url);
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(EventDetailComponent.prototype, "qrImageUrl", {
        get: function () {
            var _a;
            if (!this.event)
                return '';
            var user = this.tokenService.getUser();
            var memberId = (_a = user === null || user === void 0 ? void 0 : user.id) !== null && _a !== void 0 ? _a : 0;
            return "https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=" + encodeURIComponent(memberId + ":" + this.event.id);
        },
        enumerable: false,
        configurable: true
    });
    // ── Attendee helpers ──
    EventDetailComponent.prototype.getAttendeeInitials = function (reg) {
        var name = (reg.user_name || reg.email || '??').trim();
        var parts = name.split(' ').filter(Boolean);
        if (parts.length >= 2)
            return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
        return name.substring(0, 2).toUpperCase();
    };
    EventDetailComponent.prototype.getAttendeeStatusLabel = function (reg) {
        if (reg.check_out_time || reg.attendance_status === 'completed')
            return 'Completed';
        if (reg.check_in_time || reg.attendance_status === 'checked_in')
            return 'Checked In';
        return 'Registered';
    };
    EventDetailComponent.prototype.getAttendeeStatusClass = function (reg) {
        if (reg.check_out_time || reg.attendance_status === 'completed')
            return 'att-done';
        if (reg.check_in_time || reg.attendance_status === 'checked_in')
            return 'att-in';
        return 'att-registered';
    };
    Object.defineProperty(EventDetailComponent.prototype, "checkedInCount", {
        get: function () { return this.attendees.filter(function (r) { return r.check_in_time && !r.check_out_time; }).length; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(EventDetailComponent.prototype, "completedCount", {
        get: function () { return this.attendees.filter(function (r) { return !!r.check_out_time; }).length; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(EventDetailComponent.prototype, "pendingCount", {
        get: function () { return this.attendees.filter(function (r) { return !r.check_in_time; }).length; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(EventDetailComponent.prototype, "enrollmentPct", {
        get: function () {
            var _a;
            if (!((_a = this.event) === null || _a === void 0 ? void 0 : _a.slots))
                return 0;
            return Math.min(100, (this.event.enrolled / this.event.slots) * 100);
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(EventDetailComponent.prototype, "slotsLeft", {
        get: function () {
            var _a;
            if (!((_a = this.event) === null || _a === void 0 ? void 0 : _a.slots))
                return 0;
            return Math.max(0, this.event.slots - this.event.enrolled);
        },
        enumerable: false,
        configurable: true
    });
    EventDetailComponent.prototype.register = function () {
        var _this = this;
        if (!this.event || this.isActionLoading)
            return;
        this.isActionLoading = true;
        this.api.post("events/" + this.event.id + "/register", {}).subscribe({
            next: function (res) {
                var _a;
                if (_this.event) {
                    _this.event.isRegistered = true;
                    _this.event.enrolled++;
                    _this.event.registrationId = (_a = res.data) === null || _a === void 0 ? void 0 : _a.id;
                }
                _this.toast.show('Successfully registered!', 'success');
                _this.isActionLoading = false;
            },
            error: function (err) {
                var _a;
                _this.toast.show(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Registration failed', 'danger');
                _this.isActionLoading = false;
            }
        });
    };
    EventDetailComponent.prototype.unregister = function () {
        var _this = this;
        if (!this.event || this.isActionLoading)
            return;
        this.isActionLoading = true;
        this.http["delete"](environment_1.environment.apiUrl + "/events/" + this.event.id + "/unregister").subscribe({
            next: function () {
                if (_this.event) {
                    _this.event.isRegistered = false;
                    _this.event.enrolled--;
                    _this.event.registrationId = undefined;
                    _this.event.checkInTime = null;
                    _this.event.checkOutTime = null;
                }
                _this.toast.show('Unregistered successfully', 'success');
                _this.isActionLoading = false;
            },
            error: function (err) {
                var _a;
                _this.toast.show(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Failed to unregister', 'danger');
                _this.isActionLoading = false;
            }
        });
    };
    EventDetailComponent.prototype.downloadReceipt = function () {
        var _this = this;
        if (!this.event)
            return;
        this.http.get(environment_1.environment.apiUrl + "/events/" + this.event.id + "/my-receipt").subscribe({
            next: function (res) { return _this.openReceiptWindow(res.data); },
            error: function (err) { var _a; return _this.toast.show(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Failed to load receipt', 'danger'); }
        });
    };
    EventDetailComponent.prototype.openReceiptWindow = function (r) {
        var win = window.open('', '_blank', 'width=700,height=800');
        if (!win)
            return;
        var checkIn = r.checkInTime ? new Date(r.checkInTime).toLocaleString() : '—';
        var checkOut = r.checkOutTime ? new Date(r.checkOutTime).toLocaleString() : '—';
        var evDate = r.eventDate ? new Date(r.eventDate).toLocaleDateString('en-PH', { year: 'numeric', month: 'long', day: 'numeric' }) : '—';
        win.document.write("<!DOCTYPE html><html><head><title>CPD Receipt</title>\n      <style>body{font-family:'Segoe UI',sans-serif;max-width:640px;margin:40px auto;color:#222;}\n      .header{text-align:center;border-bottom:2px solid #14362D;padding-bottom:16px;margin-bottom:24px;}\n      .header h1{color:#14362D;margin:0;}\n      .badge{display:inline-block;background:#14362D;color:#fff;padding:4px 12px;border-radius:20px;font-size:.8rem;margin-top:8px;}\n      table{width:100%;border-collapse:collapse;margin:20px 0;}td{padding:10px 12px;border-bottom:1px solid #eee;}\n      td:first-child{color:#666;width:45%;}td:last-child{font-weight:600;}\n      .cpd-box{background:#f0faf5;border:2px solid #14362D;border-radius:8px;text-align:center;padding:16px;margin:20px 0;}\n      .cpd-box .units{font-size:2.5rem;font-weight:800;color:#14362D;}\n      .footer{text-align:center;font-size:.8rem;color:#999;margin-top:32px;border-top:1px solid #eee;padding-top:16px;}\n      .print-btn{display:block;margin:24px auto;padding:10px 28px;background:#14362D;color:#fff;border:none;border-radius:6px;cursor:pointer;}\n      @media print{.print-btn{display:none;}}</style>\n    </head><body>\n      <div class=\"header\"><h1>Pampanga Medical Society</h1><p>CPD Attendance Receipt</p><span class=\"badge\">" + r.receiptNumber + "</span></div>\n      <table>\n        <tr><td>Member Name</td><td>" + r.memberName + "</td></tr>\n        <tr><td>Event</td><td>" + r.eventTitle + "</td></tr>\n        <tr><td>Date</td><td>" + evDate + "</td></tr>\n        <tr><td>Venue</td><td>" + (r.venue || '—') + "</td></tr>\n        <tr><td>Check-In</td><td>" + checkIn + "</td></tr>\n        <tr><td>Check-Out</td><td>" + checkOut + "</td></tr>\n      </table>\n      <div class=\"cpd-box\"><div class=\"units\">" + r.cpdUnits + "</div><small>CPD Units Earned</small></div>\n      <div class=\"footer\"><p>Receipt No: " + r.receiptNumber + " | Generated: " + new Date().toLocaleString() + "</p></div>\n      <button class=\"print-btn\" onclick=\"window.print()\">Print / Save as PDF</button>\n    </body></html>");
        win.document.close();
    };
    EventDetailComponent.prototype.goBack = function () {
        this.router.navigate(['/member/events']);
    };
    // ── QR Scanner ─────────────────────────────────────────────────────────
    EventDetailComponent.prototype.openScanner = function () {
        var _this = this;
        this.memberScannerOpen = true;
        this.memberScanResult = null;
        this.scanMode = 'camera';
        this.memberScannerStatus = '';
        setTimeout(function () { return _this.startScanner(); }, 300);
    };
    EventDetailComponent.prototype.closeScanner = function () {
        this.destroyScanner();
        this.memberScannerOpen = false;
        this.memberScanResult = null;
        this.isUploadingQr = false;
    };
    EventDetailComponent.prototype.setScanMode = function (mode) {
        var _this = this;
        if (mode === this.scanMode)
            return;
        this.scanMode = mode;
        this.destroyScanner();
        this.memberScannerStatus = '';
        if (mode === 'camera') {
            setTimeout(function () { return _this.startScanner(); }, 200);
        }
    };
    EventDetailComponent.prototype.startScanner = function () {
        return __awaiter(this, void 0, Promise, function () {
            var el, config, onScan, _a, err_1;
            var _this = this;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 6, , 7]);
                        el = document.getElementById('event-detail-qr-reader');
                        if (!el)
                            return [2 /*return*/];
                        el.innerHTML = '';
                        this.memberScanner = new html5_qrcode_1.Html5Qrcode('event-detail-qr-reader');
                        config = { fps: 15, qrbox: { width: 250, height: 250 } };
                        onScan = function (text) { return _this.zone.run(function () { return _this.onScanText(text); }); };
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 3, , 5]);
                        return [4 /*yield*/, this.memberScanner.start({ facingMode: 'environment' }, config, onScan, function () { })];
                    case 2:
                        _b.sent();
                        return [3 /*break*/, 5];
                    case 3:
                        _a = _b.sent();
                        return [4 /*yield*/, this.memberScanner.start({ facingMode: 'user' }, config, onScan, function () { })];
                    case 4:
                        _b.sent();
                        return [3 /*break*/, 5];
                    case 5:
                        this.zone.run(function () {
                            _this.memberScannerActive = true;
                            _this.memberScannerStatus = 'Camera live — point at the event QR code';
                        });
                        return [3 /*break*/, 7];
                    case 6:
                        err_1 = _b.sent();
                        this.zone.run(function () {
                            _this.memberScannerActive = false;
                            _this.memberScannerStatus = (err_1 === null || err_1 === void 0 ? void 0 : err_1.name) === 'NotAllowedError'
                                ? 'Camera permission denied — switch to Upload tab'
                                : 'No camera found — switch to Upload tab';
                        });
                        return [3 /*break*/, 7];
                    case 7: return [2 /*return*/];
                }
            });
        });
    };
    EventDetailComponent.prototype.onQrFileSelected = function (fileInput) {
        var _a, _b;
        return __awaiter(this, void 0, Promise, function () {
            var file, tmpId, tmpEl, scanner, text_1, _c;
            var _this = this;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        file = (_a = fileInput.files) === null || _a === void 0 ? void 0 : _a[0];
                        if (!file)
                            return [2 /*return*/];
                        this.isUploadingQr = true;
                        this.memberScannerStatus = 'Reading QR code…';
                        tmpId = '__pms_ed_qr_tmp__';
                        tmpEl = document.getElementById(tmpId);
                        if (!tmpEl) {
                            tmpEl = document.createElement('div');
                            tmpEl.id = tmpId;
                            tmpEl.style.display = 'none';
                            document.body.appendChild(tmpEl);
                        }
                        _d.label = 1;
                    case 1:
                        _d.trys.push([1, 3, 4, 5]);
                        scanner = new html5_qrcode_1.Html5Qrcode(tmpId);
                        return [4 /*yield*/, scanner.scanFile(file, false)];
                    case 2:
                        text_1 = _d.sent();
                        this.zone.run(function () {
                            _this.isUploadingQr = false;
                            _this.onScanText(text_1);
                        });
                        return [3 /*break*/, 5];
                    case 3:
                        _c = _d.sent();
                        this.zone.run(function () {
                            _this.isUploadingQr = false;
                            _this.memberScannerStatus = 'Could not read QR code — try a clearer image.';
                            _this.toast.show('QR code not found in image', 'danger');
                        });
                        return [3 /*break*/, 5];
                    case 4:
                        fileInput.value = '';
                        (_b = document.getElementById(tmpId)) === null || _b === void 0 ? void 0 : _b.remove();
                        return [7 /*endfinally*/];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    EventDetailComponent.prototype.onScanText = function (text) {
        var _this = this;
        var now = Date.now();
        if (text === this.lastScanText && now - this.lastScanTime < 4000)
            return;
        this.lastScanText = text;
        this.lastScanTime = now;
        this.memberScannerStatus = 'Processing…';
        this.api.post('events/scan', { qrData: text }).subscribe({
            next: function (res) {
                _this.memberScanResult = { action: res.action, cpdUnits: res.cpdUnits || 0 };
                if (_this.event) {
                    _this.event.isRegistered = true;
                    if (res.checkInTime)
                        _this.event.checkInTime = res.checkInTime;
                    if (res.checkOutTime)
                        _this.event.checkOutTime = res.checkOutTime;
                    if (res.receiptGenerated)
                        _this.event.receiptGenerated = true;
                }
                _this.destroyScanner();
                _this.memberScannerStatus = '';
                var msgs = {
                    REGISTERED_AND_CHECKED_IN: '✓ Registered & Checked In!',
                    CHECK_IN: '✓ Checked in successfully!',
                    CHECK_OUT: "\u2713 Checked out \u2014 " + res.cpdUnits + " CPD units awarded!"
                };
                _this.toast.show(msgs[res.action] || 'Attendance recorded', 'success');
            },
            error: function (err) {
                var _a;
                _this.memberScannerStatus = 'Camera live — aim at event QR code';
                _this.toast.show(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'QR scan failed', 'danger');
            }
        });
    };
    EventDetailComponent.prototype.directCheckIn = function () {
        var _this = this;
        if (!this.event)
            return;
        var qrData = this.event.eventQrData || "EVENT:" + this.event.id;
        this.api.post('events/scan', { qrData: qrData }).subscribe({
            next: function (res) {
                if (_this.event) {
                    _this.event.isRegistered = true;
                    if (res.checkInTime)
                        _this.event.checkInTime = res.checkInTime;
                    if (res.checkOutTime)
                        _this.event.checkOutTime = res.checkOutTime;
                    if (res.receiptGenerated)
                        _this.event.receiptGenerated = true;
                }
                var msgs = {
                    REGISTERED_AND_CHECKED_IN: '✓ Registered & Checked In!',
                    CHECK_IN: '✓ Checked in successfully!',
                    CHECK_OUT: "\u2713 Checked out \u2014 " + res.cpdUnits + " CPD units awarded!"
                };
                _this.toast.show(msgs[res.action] || 'Attendance recorded', 'success');
                _this.closeScanner();
            },
            error: function (err) { var _a; return _this.toast.show(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Check-in failed', 'danger'); }
        });
    };
    EventDetailComponent.prototype.saveEventQr = function () {
        var _this = this;
        if (!this.event)
            return;
        fetch(this.checkInQrUrl)
            .then(function (r) { return r.blob(); })
            .then(function (blob) {
            var link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = "Event-QR-" + _this.event.title.replace(/\s+/g, '_') + ".png";
            link.click();
            URL.revokeObjectURL(link.href);
        })["catch"](function () { return _this.toast.show('Could not download QR image', 'danger'); });
    };
    EventDetailComponent.prototype.destroyScanner = function () {
        if (this.memberScanner) {
            this.memberScanner.stop()["catch"](function () { });
            this.memberScanner = null;
        }
        this.memberScannerActive = false;
    };
    EventDetailComponent = __decorate([
        core_1.Component({
            selector: 'app-event-detail',
            standalone: true,
            imports: [common_1.CommonModule, router_1.RouterModule],
            templateUrl: './event-detail.component.html',
            styleUrls: ['./event-detail.component.scss']
        })
    ], EventDetailComponent);
    return EventDetailComponent;
}());
exports.EventDetailComponent = EventDetailComponent;
