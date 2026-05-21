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
exports.EventsComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var forms_1 = require("@angular/forms");
var router_1 = require("@angular/router");
var environment_1 = require("../../../environment/environment");
var html5_qrcode_1 = require("html5-qrcode");
var MISSION_SESSION_KEY = 'pms_mission_alerts_seen';
var EventsComponent = /** @class */ (function () {
    function EventsComponent(api, toast, tokenService, http, router, zone) {
        this.api = api;
        this.toast = toast;
        this.tokenService = tokenService;
        this.http = http;
        this.router = router;
        this.zone = zone;
        // View modes
        this.currentView = 'grid';
        this.calendarViewMode = 'month';
        this.weekHours = [];
        // Calendar state
        this.calendarYear = new Date().getFullYear();
        this.calendarMonth = new Date().getMonth();
        this.calendarDays = [];
        this.selectedCalDate = null;
        this.selectedCalEvents = [];
        this.weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        this.months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        // List / filter
        this.activeTab = 'all';
        this.searchQuery = '';
        this.typeFilter = 'all';
        this.filterTabs = [
            { key: 'all', label: 'All Events', icon: 'bi-calendar3' },
            { key: 'upcoming', label: 'Upcoming', icon: 'bi-clock' },
            { key: 'registered', label: 'My Registrations', icon: 'bi-bookmark-check-fill' },
            { key: 'completed', label: 'Completed', icon: 'bi-patch-check-fill' }
        ];
        this.distinctTypes = [];
        // Data
        this.events = [];
        this.isLoading = true;
        // Mission alert
        this.showMissionAlert = false;
        this.missionEvent = null;
        // Recommendations
        this.recommendations = [];
        this.recommendedBecause = '';
        // QR modal
        this.qrEvent = null;
        // Member scanner
        this.memberScanner = null;
        this.memberScannerEventId = null;
        this.memberScannerActive = false;
        this.memberScannerStatus = '';
        this.scanMode = 'camera';
        this.isUploadingQr = false;
        this.memberScanResult = null;
        // Certificate
        this.showCertificate = false;
        this.certificateData = null;
        this.isLoadingCertificate = false;
        // Time slots for manual check‑in/out
        this.timeSlots = [];
        this.lastMemberScan = '';
        this.lastMemberScanTime = 0;
        this.generateTimeSlots();
        this.generateWeekHours();
    }
    EventsComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.loadEvents();
        this.loadRecommendations();
        setInterval(function () { return _this.refreshAttendanceCounts(); }, 30000);
    };
    EventsComponent.prototype.ngOnDestroy = function () {
        this.destroyMemberScanner();
    };
    EventsComponent.prototype.generateTimeSlots = function () {
        for (var h = 6; h <= 22; h++) {
            this.timeSlots.push(String(h).padStart(2, '0') + ":00");
            if (h < 22)
                this.timeSlots.push(String(h).padStart(2, '0') + ":30");
        }
    };
    EventsComponent.prototype.generateWeekHours = function () {
        this.weekHours = [];
        for (var h = 8; h <= 18; h++) {
            this.weekHours.push(h + ":00");
        }
    };
    EventsComponent.prototype.getEventsAt = function (dayName, hour) {
        var dayIndex = this.weekDays.indexOf(dayName);
        if (!this.selectedCalDate)
            return [];
        var baseDate = new Date(this.selectedCalDate);
        var targetDate = new Date(baseDate);
        targetDate.setDate(baseDate.getDate() + (dayIndex - baseDate.getDay()));
        var dateStr = this.toDateStr(targetDate);
        return this.eventsOnDate(dateStr).filter(function (ev) { var _a; return (_a = ev.time) === null || _a === void 0 ? void 0 : _a.includes(hour); });
    };
    EventsComponent.prototype.trackByDateStr = function (index, day) {
        return day.dateStr;
    };
    EventsComponent.prototype.loadEvents = function () {
        var _this = this;
        this.isLoading = true;
        this.api.get('events').subscribe({
            next: function (res) {
                _this.events = res.data.map(function (e) { return _this.mapApiEvent(e); });
                _this.buildDistinctTypes();
                _this.loadMyRegistrations();
                _this.triggerMissionAlert();
                _this.buildCalendar();
            },
            error: function () {
                _this.toast.show('Failed to load events', 'danger');
                _this.isLoading = false;
            }
        });
    };
    EventsComponent.prototype.loadMyRegistrations = function () {
        var _this = this;
        this.api.get('events/user/registrations').subscribe({
            next: function (res) {
                var regs = res.data;
                _this.events.forEach(function (ev) {
                    var reg = regs.find(function (r) { return r.id === ev.id; });
                    if (reg) {
                        ev.isRegistered = true;
                        ev.registrationId = reg.registration_id;
                        ev.checkInTime = reg.check_in_time;
                        ev.checkOutTime = reg.check_out_time;
                        ev.receiptGenerated = !!reg.receipt_generated;
                        ev.qrCode = reg.qr_code || null;
                        ev.qrData = reg.qr_data || null;
                    }
                });
                _this.buildCalendar();
                _this.isLoading = false;
            },
            error: function () {
                _this.toast.show('Could not load your registrations', 'danger');
                _this.isLoading = false;
            }
        });
    };
    EventsComponent.prototype.refreshAttendanceCounts = function () {
        var _this = this;
        var eventIds = this.events.map(function (e) { return e.id; });
        if (!eventIds.length)
            return;
        this.api.post('events/attendance/summary', { eventIds: eventIds }).subscribe(function (res) {
            var counts = res.data;
            _this.events = _this.events.map(function (ev) {
                var _a;
                return (__assign(__assign({}, ev), { checkedInCount: ((_a = counts[ev.id]) === null || _a === void 0 ? void 0 : _a.checkedIn) || 0 }));
            });
            _this.buildCalendar();
        });
    };
    EventsComponent.prototype.mapApiEvent = function (e) {
        var date = new Date(e.event_date);
        var y = date.getFullYear();
        var m = String(date.getMonth() + 1).padStart(2, '0');
        var d = String(date.getDate()).padStart(2, '0');
        return {
            id: e.id,
            title: e.title,
            description: e.description || '',
            fullDescription: e.full_description || e.description || '',
            type: (e.type || 'seminar').toLowerCase(),
            typeLabel: e.type || 'Event',
            status: e.status,
            month: date.toLocaleString('en-US', { month: 'short' }).toUpperCase(),
            day: date.getDate(),
            year: date.getFullYear(),
            dateStr: y + "-" + m + "-" + d,
            time: e.event_time || 'TBD',
            venue: e.location || 'TBD',
            cpdUnits: e.cpd_units || 0,
            fee: e.fee || 0,
            organizer: e.organizer || 'PMS',
            enrolled: e.enrolled || 0,
            slots: e.max_slots || 0,
            isRegistered: false,
            eventQrCode: e.event_qr_code || null,
            eventQrData: e.event_qr_data || null,
            speaker: e.speaker || '',
            isMission: (e.type || '').toLowerCase().includes('mission'),
            missionSlotsLeft: e.max_slots ? Math.max(0, (e.max_slots || 0) - (e.enrolled || 0)) : undefined,
            colleaguesGoing: e.colleagues_going || Math.floor(Math.random() * 8),
            waitlistEnabled: !!e.waitlist_enabled,
            isWaitlisted: false,
            waitlistPosition: null
        };
    };
    EventsComponent.prototype.buildDistinctTypes = function () {
        this.distinctTypes = __spreadArrays(new Set(this.events.map(function (e) { return e.typeLabel; })));
    };
    EventsComponent.prototype.triggerMissionAlert = function () {
        if (sessionStorage.getItem(MISSION_SESSION_KEY))
            return;
        var mission = this.events.find(function (e) { return e.isMission && e.status === 'upcoming'; });
        if (mission) {
            this.missionEvent = mission;
            this.showMissionAlert = true;
            sessionStorage.setItem(MISSION_SESSION_KEY, '1');
        }
    };
    EventsComponent.prototype.closeMissionAlert = function () { this.showMissionAlert = false; };
    EventsComponent.prototype.registerFromMission = function () {
        if (this.missionEvent)
            this.toggleRegister(this.missionEvent);
        this.showMissionAlert = false;
    };
    EventsComponent.prototype.toggleRegister = function (event) {
        var _this = this;
        if (event.status === 'completed')
            return;
        if (!event.isRegistered) {
            if (event.slots && event.enrolled >= event.slots) {
                this.toast.show('Event is fully booked', 'danger');
                return;
            }
            this.api.post("events/" + event.id + "/register", {}).subscribe({
                next: function (res) {
                    var _a;
                    event.isRegistered = true;
                    event.enrolled++;
                    event.registrationId = (_a = res.data) === null || _a === void 0 ? void 0 : _a.id;
                    _this.toast.show('Registration successful! QR code is being generated.', 'success');
                    setTimeout(function () { return _this.loadMyRegistrations(); }, 800);
                },
                error: function (err) { var _a; return _this.toast.show(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Registration failed', 'danger'); }
            });
        }
        else {
            this.http["delete"](environment_1.environment.apiUrl + "/events/" + event.id + "/unregister").subscribe({
                next: function () {
                    event.isRegistered = false;
                    event.enrolled--;
                    event.registrationId = undefined;
                    event.checkInTime = null;
                    event.checkOutTime = null;
                    event.qrCode = null;
                    event.qrData = null;
                    _this.toast.show('Unregistered successfully', 'success');
                },
                error: function (err) { var _a; return _this.toast.show(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Unregistration failed', 'danger'); }
            });
        }
    };
    EventsComponent.prototype.viewEvent = function (event) {
        this.router.navigate(['/member/events', event.id]);
    };
    // QR Modal
    EventsComponent.prototype.openQrModal = function (event) { this.qrEvent = event; };
    EventsComponent.prototype.closeQrModal = function () { this.qrEvent = null; };
    Object.defineProperty(EventsComponent.prototype, "qrImageUrl", {
        get: function () {
            var _a, _b;
            if (!this.qrEvent)
                return '';
            if (this.qrEvent.qrCode)
                return this.qrEvent.qrCode;
            var user = this.tokenService.getUser();
            var data = this.qrEvent.qrData || ((_a = this.qrEvent.registrationId) !== null && _a !== void 0 ? _a : '?') + ":" + ((_b = user === null || user === void 0 ? void 0 : user.id) !== null && _b !== void 0 ? _b : 0) + ":" + this.qrEvent.id;
            return "https://api.qrserver.com/v1/create-qr-code/?size=260x260&data=" + encodeURIComponent(data);
        },
        enumerable: false,
        configurable: true
    });
    EventsComponent.prototype.downloadQr = function (event) {
        var src = event.qrCode;
        if (!src) {
            this.toast.show('QR not available yet', 'warning');
            return;
        }
        var link = document.createElement('a');
        link.href = src;
        link.download = "QR-" + event.title.replace(/\s+/g, '_') + ".png";
        link.click();
    };
    EventsComponent.prototype.downloadReceipt = function (event) {
        var _this = this;
        this.http.get(environment_1.environment.apiUrl + "/events/" + event.id + "/my-receipt").subscribe({
            next: function (res) { return _this.openReceiptWindow(res.data); },
            error: function (err) { var _a; return _this.toast.show(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Failed to load receipt', 'danger'); }
        });
    };
    EventsComponent.prototype.openReceiptWindow = function (r) {
        var win = window.open('', '_blank', 'width=700,height=800');
        if (!win)
            return;
        win.document.write("<!DOCTYPE html><html><head><title>CPD Attendance Receipt \u2013 " + r.receiptNumber + "</title><style>body{font-family:'Segoe UI',sans-serif;max-width:640px;margin:40px auto;} .cpd-box{background:#f0faf5;border:2px solid #14362D;border-radius:8px;padding:16px;text-align:center;} .cpd-box .units{font-size:2.5rem;font-weight:800;color:#14362D;} .print-btn{display:block;margin:24px auto;padding:10px 28px;background:#14362D;color:#fff;border:none;border-radius:6px;cursor:pointer;} @media print{.print-btn{display:none;}}</style></head><body>\n      <h2>Pampanga Medical Society \u2013 CPD Attendance Receipt</h2>\n      <p><strong>Receipt #:</strong> " + r.receiptNumber + "</p><p><strong>Member:</strong> " + r.memberName + "</p>\n      <p><strong>Event:</strong> " + r.eventTitle + "</p><p><strong>Date:</strong> " + new Date(r.eventDate).toLocaleDateString() + "</p>\n      <p><strong>Venue:</strong> " + (r.venue || '—') + "</p><p><strong>Check\u2011In:</strong> " + (r.checkInTime ? new Date(r.checkInTime).toLocaleString() : '—') + "</p>\n      <p><strong>Check\u2011Out:</strong> " + (r.checkOutTime ? new Date(r.checkOutTime).toLocaleString() : '—') + "</p>\n      <div class=\"cpd-box\"><div class=\"units\">" + r.cpdUnits + "</div><div>CPD Units Earned</div></div>\n      <button class=\"print-btn\" onclick=\"window.print()\">Save as PDF</button>\n    </body></html>");
        win.document.close();
    };
    Object.defineProperty(EventsComponent.prototype, "upcomingCount", {
        // Stats
        get: function () { return this.events.filter(function (e) { return e.status === 'upcoming'; }).length; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(EventsComponent.prototype, "registeredCount", {
        get: function () { return this.events.filter(function (e) { return e.isRegistered; }).length; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(EventsComponent.prototype, "totalCpdAvailable", {
        get: function () { return this.events.filter(function (e) { return e.status === 'upcoming'; }).reduce(function (s, e) { return s + e.cpdUnits; }, 0); },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(EventsComponent.prototype, "thisMonthCount", {
        get: function () {
            var m = new Date().toLocaleString('en-US', { month: 'short' }).toUpperCase();
            return this.events.filter(function (e) { return e.month === m && e.status === 'upcoming'; }).length;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(EventsComponent.prototype, "earnedCpdUnits", {
        get: function () {
            return this.events.filter(function (e) { return e.isRegistered && e.checkOutTime; }).reduce(function (s, e) { return s + e.cpdUnits; }, 0);
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(EventsComponent.prototype, "filteredEvents", {
        get: function () {
            var _this = this;
            var f = __spreadArrays(this.events);
            if (this.activeTab === 'upcoming')
                f = f.filter(function (e) { return e.status === 'upcoming'; });
            if (this.activeTab === 'registered')
                f = f.filter(function (e) { return e.isRegistered; });
            if (this.activeTab === 'completed')
                f = f.filter(function (e) { return e.status === 'completed' || (e.isRegistered && !!e.checkOutTime); });
            if (this.typeFilter !== 'all')
                f = f.filter(function (e) { return e.typeLabel === _this.typeFilter; });
            if (this.searchQuery.trim()) {
                var q_1 = this.searchQuery.toLowerCase();
                f = f.filter(function (e) { return e.title.toLowerCase().includes(q_1) || e.description.toLowerCase().includes(q_1) || e.venue.toLowerCase().includes(q_1); });
            }
            return f;
        },
        enumerable: false,
        configurable: true
    });
    EventsComponent.prototype.applyFilters = function () { };
    EventsComponent.prototype.setTab = function (key) { this.activeTab = key; };
    EventsComponent.prototype.resetFilters = function () { this.activeTab = 'all'; this.searchQuery = ''; this.typeFilter = 'all'; };
    EventsComponent.prototype.setView = function (v) { this.currentView = v; };
    // Calendar helpers
    EventsComponent.prototype.toDateStr = function (d) {
        return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, '0') + "-" + String(d.getDate()).padStart(2, '0');
    };
    EventsComponent.prototype.eventsOnDate = function (ds) {
        return this.events.filter(function (e) {
            var _a;
            if (e.dateStr === ds)
                return true;
            if ((_a = e.eventQrData) === null || _a === void 0 ? void 0 : _a.startsWith('EVENT:'))
                return false;
            return false;
        });
    };
    EventsComponent.prototype.buildCalendar = function () {
        var today = new Date();
        var todayStr = this.toDateStr(today);
        var firstDay = new Date(this.calendarYear, this.calendarMonth, 1);
        var lastDay = new Date(this.calendarYear, this.calendarMonth + 1, 0);
        var startPad = firstDay.getDay();
        var days = [];
        for (var i = startPad - 1; i >= 0; i--) {
            var d = new Date(this.calendarYear, this.calendarMonth, -i);
            var ds = this.toDateStr(d);
            days.push({ date: d, dateStr: ds, day: d.getDate(), isCurrentMonth: false,
                isToday: ds === todayStr, isWeekend: [0, 6].includes(d.getDay()), events: this.eventsOnDate(ds) });
        }
        for (var d = 1; d <= lastDay.getDate(); d++) {
            var date = new Date(this.calendarYear, this.calendarMonth, d);
            var ds = this.toDateStr(date);
            days.push({ date: date, dateStr: ds, day: d, isCurrentMonth: true,
                isToday: ds === todayStr, isWeekend: [0, 6].includes(date.getDay()), events: this.eventsOnDate(ds) });
        }
        var next = 1;
        while (days.length % 7 !== 0) {
            var date = new Date(this.calendarYear, this.calendarMonth + 1, next++);
            var ds = this.toDateStr(date);
            days.push({ date: date, dateStr: ds, day: date.getDate(), isCurrentMonth: false,
                isToday: ds === todayStr, isWeekend: [0, 6].includes(date.getDay()), events: this.eventsOnDate(ds) });
        }
        this.calendarDays = days;
    };
    EventsComponent.prototype.prevMonth = function () {
        if (this.calendarMonth === 0) {
            this.calendarMonth = 11;
            this.calendarYear--;
        }
        else
            this.calendarMonth--;
        this.selectedCalDate = null;
        this.selectedCalEvents = [];
        this.buildCalendar();
    };
    EventsComponent.prototype.nextMonth = function () {
        if (this.calendarMonth === 11) {
            this.calendarMonth = 0;
            this.calendarYear++;
        }
        else
            this.calendarMonth++;
        this.selectedCalDate = null;
        this.selectedCalEvents = [];
        this.buildCalendar();
    };
    EventsComponent.prototype.goToday = function () {
        this.calendarYear = new Date().getFullYear();
        this.calendarMonth = new Date().getMonth();
        this.selectCalDate(this.toDateStr(new Date()));
        this.buildCalendar();
    };
    EventsComponent.prototype.selectCalDate = function (ds) {
        this.selectedCalDate = ds;
        this.selectedCalEvents = this.eventsOnDate(ds);
        this.buildCalendar();
    };
    // Member scanner
    EventsComponent.prototype.openMemberScanner = function (event) {
        var _this = this;
        this.memberScannerEventId = event.id;
        this.memberScanResult = null;
        this.memberScannerStatus = '';
        this.memberScannerActive = false;
        this.scanMode = 'camera';
        setTimeout(function () { return _this.startMemberScanner(); }, 300);
    };
    EventsComponent.prototype.setScanMode = function (mode) {
        var _this = this;
        if (mode === this.scanMode)
            return;
        this.scanMode = mode;
        this.destroyMemberScanner();
        if (mode === 'camera')
            setTimeout(function () { return _this.startMemberScanner(); }, 200);
    };
    EventsComponent.prototype.closeMemberScanner = function () {
        this.destroyMemberScanner();
        this.memberScannerEventId = null;
        this.memberScanResult = null;
    };
    EventsComponent.prototype.onQrFileSelected = function (fileInput) {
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
                        tmpId = '__pms_qr_tmp__';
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
                            _this.onMemberScanText(text_1);
                        });
                        return [3 /*break*/, 5];
                    case 3:
                        _c = _d.sent();
                        this.zone.run(function () {
                            _this.isUploadingQr = false;
                            _this.memberScannerStatus = 'Could not read QR code – try a clearer image.';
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
    EventsComponent.prototype.directCheckIn = function (event) {
        var _this = this;
        if (!event)
            return;
        var qrData = event.eventQrData || "EVENT:" + event.id;
        this.memberScannerStatus = 'Processing…';
        this.api.post('events/scan', { qrData: qrData }).subscribe({
            next: function (res) {
                _this.memberScanResult = { action: res.action, cpdUnits: res.cpdUnits || 0 };
                var ev = _this.events.find(function (e) { return e.id === event.id; });
                if (ev) {
                    ev.isRegistered = true;
                    ev.checkInTime = res.checkInTime || ev.checkInTime;
                    ev.checkOutTime = res.checkOutTime || ev.checkOutTime;
                    ev.receiptGenerated = !!res.receiptGenerated;
                }
                _this.destroyMemberScanner();
                _this.memberScannerEventId = null;
                var msgMap = {
                    REGISTERED_AND_CHECKED_IN: '✓ Registered & Checked In!',
                    CHECK_IN: '✓ Checked in successfully!',
                    CHECK_OUT: "\u2713 Checked out \u2013 " + res.cpdUnits + " CPD units awarded!"
                };
                _this.toast.show(msgMap[res.action] || 'Attendance recorded', 'success');
                setTimeout(function () { return _this.loadMyRegistrations(); }, 500);
            },
            error: function (err) {
                var _a;
                _this.memberScannerStatus = '';
                _this.toast.show(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Check-in failed', 'danger');
            }
        });
    };
    EventsComponent.prototype.getEventById = function (id) {
        return this.events.find(function (e) { return e.id === id; });
    };
    EventsComponent.prototype.startMemberScanner = function () {
        return __awaiter(this, void 0, Promise, function () {
            var el, config, onScan, _a, err_1;
            var _this = this;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 8, , 9]);
                        if (!this.memberScanner) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.memberScanner.stop()["catch"](function () { })];
                    case 1:
                        _b.sent();
                        this.memberScanner = null;
                        _b.label = 2;
                    case 2:
                        el = document.getElementById('member-qr-reader');
                        if (!el)
                            return [2 /*return*/];
                        el.innerHTML = '';
                        this.memberScanner = new html5_qrcode_1.Html5Qrcode('member-qr-reader');
                        config = { fps: 15, qrbox: { width: 250, height: 250 } };
                        onScan = function (text) { return _this.zone.run(function () { return _this.onMemberScanText(text); }); };
                        _b.label = 3;
                    case 3:
                        _b.trys.push([3, 5, , 7]);
                        return [4 /*yield*/, this.memberScanner.start({ facingMode: 'environment' }, config, onScan, function () { })];
                    case 4:
                        _b.sent();
                        return [3 /*break*/, 7];
                    case 5:
                        _a = _b.sent();
                        return [4 /*yield*/, this.memberScanner.start({ facingMode: 'user' }, config, onScan, function () { })];
                    case 6:
                        _b.sent();
                        return [3 /*break*/, 7];
                    case 7:
                        this.zone.run(function () {
                            _this.memberScannerActive = true;
                            _this.memberScannerStatus = 'Camera live – point at event QR code';
                        });
                        return [3 /*break*/, 9];
                    case 8:
                        err_1 = _b.sent();
                        this.zone.run(function () {
                            _this.memberScannerActive = false;
                            _this.memberScannerStatus = (err_1 === null || err_1 === void 0 ? void 0 : err_1.name) === 'NotAllowedError'
                                ? 'Camera permission denied – switch to Upload tab'
                                : 'No camera found – switch to Upload tab';
                        });
                        return [3 /*break*/, 9];
                    case 9: return [2 /*return*/];
                }
            });
        });
    };
    EventsComponent.prototype.onMemberScanText = function (text) {
        var _this = this;
        var now = Date.now();
        if (text === this.lastMemberScan && now - this.lastMemberScanTime < 4000)
            return;
        this.lastMemberScan = text;
        this.lastMemberScanTime = now;
        this.memberScannerStatus = 'Processing…';
        this.api.post('events/scan', { qrData: text }).subscribe({
            next: function (res) {
                _this.memberScanResult = { action: res.action, cpdUnits: res.cpdUnits || 0 };
                var ev = _this.events.find(function (e) { return e.id === _this.memberScannerEventId; });
                if (ev) {
                    ev.isRegistered = true;
                    ev.checkInTime = res.checkInTime || ev.checkInTime;
                    ev.checkOutTime = res.checkOutTime || ev.checkOutTime;
                    ev.receiptGenerated = !!res.receiptGenerated;
                }
                _this.destroyMemberScanner();
                _this.memberScannerStatus = '';
                var msg = '';
                switch (res.action) {
                    case 'REGISTERED_AND_CHECKED_IN':
                        msg = '✓ Registered & Checked In!';
                        break;
                    case 'CHECK_IN':
                        msg = '✓ Checked in successfully!';
                        break;
                    case 'CHECK_OUT':
                        msg = "\u2713 Checked out \u2013 " + res.cpdUnits + " CPD units awarded!";
                        break;
                    default: msg = 'Attendance recorded';
                }
                _this.toast.show(msg, 'success');
                setTimeout(function () { return _this.loadMyRegistrations(); }, 500);
            },
            error: function (err) {
                var _a;
                _this.memberScannerStatus = 'Camera live – aim at event QR code';
                _this.toast.show(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'QR scan failed', 'danger');
            }
        });
    };
    EventsComponent.prototype.destroyMemberScanner = function () {
        if (this.memberScanner) {
            this.memberScanner.stop()["catch"](function () { });
            this.memberScanner = null;
        }
        this.memberScannerActive = false;
        this.memberScannerStatus = '';
    };
    EventsComponent.prototype.getEnrollmentPct = function (event) {
        if (!event.slots)
            return 0;
        return Math.min(100, (event.enrolled / event.slots) * 100);
    };
    EventsComponent.prototype.getAttStep = function (event) {
        if (event.checkOutTime || event.receiptGenerated)
            return 2;
        if (event.checkInTime)
            return 1;
        return 0;
    };
    EventsComponent.prototype.openCertificate = function (event) {
        var _this = this;
        this.isLoadingCertificate = true;
        this.showCertificate = true;
        this.api.get("events/" + event.id + "/my-receipt").subscribe({
            next: function (res) {
                _this.certificateData = res.data;
                _this.isLoadingCertificate = false;
            },
            error: function () {
                _this.isLoadingCertificate = false;
                _this.toast.show('Could not load certificate data', 'danger');
                _this.showCertificate = false;
            }
        });
    };
    EventsComponent.prototype.closeCertificate = function () {
        this.showCertificate = false;
        this.certificateData = null;
    };
    EventsComponent.prototype.printCertificate = function () { window.print(); };
    EventsComponent.prototype.loadRecommendations = function () {
        var _this = this;
        this.api.get('events/recommended').subscribe({
            next: function (res) {
                _this.recommendations = (res.events || []).map(function (e) { return _this.mapApiEvent(e); });
                _this.recommendedBecause = res.weakCategory || '';
            },
            error: function () { }
        });
    };
    EventsComponent.prototype.isEventFull = function (event) {
        return !!event.slots && event.enrolled >= event.slots;
    };
    EventsComponent.prototype.joinWaitlist = function (event) {
        var _this = this;
        this.api.post("events/" + event.id + "/waitlist", {}).subscribe({
            next: function (res) {
                var _a, _b, _c;
                event.isWaitlisted = true;
                event.waitlistPosition = (_b = (_a = res.data) === null || _a === void 0 ? void 0 : _a.position) !== null && _b !== void 0 ? _b : null;
                _this.toast.show("Added to waitlist at position #" + ((_c = res.data) === null || _c === void 0 ? void 0 : _c.position), 'success');
            },
            error: function (err) { var _a; return _this.toast.show(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Could not join waitlist', 'danger'); }
        });
    };
    EventsComponent.prototype.leaveWaitlist = function (event) {
        var _this = this;
        this.http["delete"](environment_1.environment.apiUrl + "/events/" + event.id + "/waitlist").subscribe({
            next: function () {
                event.isWaitlisted = false;
                event.waitlistPosition = null;
                _this.toast.show('Removed from waitlist', 'success');
            },
            error: function (err) { var _a; return _this.toast.show(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Could not leave waitlist', 'danger'); }
        });
    };
    EventsComponent = __decorate([
        core_1.Component({
            selector: 'app-events',
            standalone: true,
            imports: [common_1.CommonModule, forms_1.FormsModule, router_1.RouterModule],
            templateUrl: './events.component.html',
            styleUrls: ['./events.component.scss']
        })
    ], EventsComponent);
    return EventsComponent;
}());
exports.EventsComponent = EventsComponent;
