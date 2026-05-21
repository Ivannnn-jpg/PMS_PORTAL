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
var html5_qrcode_1 = require("html5-qrcode");
var EventsComponent = /** @class */ (function () {
    function EventsComponent(api, toast, http, zone, router) {
        this.api = api;
        this.toast = toast;
        this.http = http;
        this.zone = zone;
        this.router = router;
        // ── View ──
        this.currentView = 'calendar';
        // ── Calendar State ──
        this.calendarYear = new Date().getFullYear();
        this.calendarMonth = new Date().getMonth();
        this.calendarDays = [];
        this.selectedDate = null;
        this.selectedDateEvents = [];
        this.weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        this.months = [
            'January',
            'February',
            'March',
            'April',
            'May',
            'June',
            'July',
            'August',
            'September',
            'October',
            'November',
            'December',
        ];
        // ── Events List ──
        this.events = [];
        this.filteredEvents = [];
        this.paginatedEvents = [];
        this.searchTerm = '';
        this.statusFilter = 'all';
        this.typeFilter = 'all';
        this.monthFilter = 'all';
        this.currentPage = 1;
        this.pageSize = 10;
        this.totalPages = 1;
        this.distinctTypes = [];
        this.monthNames = [
            'Jan',
            'Feb',
            'Mar',
            'Apr',
            'May',
            'Jun',
            'Jul',
            'Aug',
            'Sep',
            'Oct',
            'Nov',
            'Dec',
        ];
        // ── Attendance Modal ──
        this.showAttendanceModal = false;
        this.selectedEvent = null;
        this.registrations = [];
        this.scannerActive = false;
        this.isGeneratingQr = {};
        // ── Scan Banner ──
        this.scanBanner = null;
        this.scannerStatus = 'Starting camera…';
        this.bannerTimer = null;
        this.attendancePollTimer = null;
        // ── QR Expand ──
        this.expandedQrUrl = null;
        this.expandedQrName = '';
        // ── Member Preview ──
        this.previewReg = null;
        // ── Scanner ──
        this.liveScanner = null;
        this.fileScanner = null;
        this.lastScanned = '';
        this.lastScannedTime = 0;
        this.scanCooldown = 3000;
    }
    Object.defineProperty(EventsComponent.prototype, "currentMonthLabel", {
        get: function () {
            return this.months[this.calendarMonth] + " " + this.calendarYear;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(EventsComponent.prototype, "calendarStats", {
        get: function () {
            var evs = this.eventsInCurrentMonth();
            return {
                total: evs.length,
                upcoming: evs.filter(function (e) { return e.status === 'upcoming'; }).length,
                ongoing: evs.filter(function (e) { return e.status === 'ongoing'; }).length,
                cpd: evs.reduce(function (s, e) { return s + (e.cpd_units || 0); }, 0)
            };
        },
        enumerable: false,
        configurable: true
    });
    EventsComponent.prototype.ngOnInit = function () {
        this.loadEvents();
    };
    EventsComponent.prototype.ngOnDestroy = function () {
        this.destroyScanner();
        if (this.attendancePollTimer)
            clearInterval(this.attendancePollTimer);
    };
    // ── Calendar ──────────────────────────────────────────────────────
    EventsComponent.prototype.buildCalendar = function () {
        var today = new Date();
        var todayStr = this.toDateStr(today);
        var firstDay = new Date(this.calendarYear, this.calendarMonth, 1);
        var lastDay = new Date(this.calendarYear, this.calendarMonth + 1, 0);
        var startPad = firstDay.getDay();
        var days = [];
        // Previous month padding
        for (var i = startPad - 1; i >= 0; i--) {
            var d = new Date(this.calendarYear, this.calendarMonth, -i);
            var ds = this.toDateStr(d);
            days.push({
                date: d,
                dateStr: ds,
                day: d.getDate(),
                isCurrentMonth: false,
                isToday: ds === todayStr,
                isWeekend: [0, 6].includes(d.getDay()),
                events: this.eventsOnDate(ds)
            });
        }
        // Current month
        for (var d = 1; d <= lastDay.getDate(); d++) {
            var date = new Date(this.calendarYear, this.calendarMonth, d);
            var ds = this.toDateStr(date);
            days.push({
                date: date,
                dateStr: ds,
                day: d,
                isCurrentMonth: true,
                isToday: ds === todayStr,
                isWeekend: [0, 6].includes(date.getDay()),
                events: this.eventsOnDate(ds)
            });
        }
        // Next month padding to fill 6 rows
        var next = 1;
        while (days.length % 7 !== 0) {
            var date = new Date(this.calendarYear, this.calendarMonth + 1, next++);
            var ds = this.toDateStr(date);
            days.push({
                date: date,
                dateStr: ds,
                day: date.getDate(),
                isCurrentMonth: false,
                isToday: ds === todayStr,
                isWeekend: [0, 6].includes(date.getDay()),
                events: this.eventsOnDate(ds)
            });
        }
        this.calendarDays = days;
    };
    EventsComponent.prototype.toDateStr = function (d) {
        return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, '0') + "-" + String(d.getDate()).padStart(2, '0');
    };
    EventsComponent.prototype.eventsOnDate = function (ds) {
        return this.events.filter(function (e) {
            if (!e.event_date)
                return false;
            return e.event_date.slice(0, 10) === ds;
        });
    };
    EventsComponent.prototype.eventsInCurrentMonth = function () {
        var prefix = this.calendarYear + "-" + String(this.calendarMonth + 1).padStart(2, '0');
        return this.events.filter(function (e) { var _a; return (_a = e.event_date) === null || _a === void 0 ? void 0 : _a.startsWith(prefix); });
    };
    EventsComponent.prototype.prevMonth = function () {
        if (this.calendarMonth === 0) {
            this.calendarMonth = 11;
            this.calendarYear--;
        }
        else
            this.calendarMonth--;
        this.selectedDate = null;
        this.selectedDateEvents = [];
        this.buildCalendar();
    };
    EventsComponent.prototype.nextMonth = function () {
        if (this.calendarMonth === 11) {
            this.calendarMonth = 0;
            this.calendarYear++;
        }
        else
            this.calendarMonth++;
        this.selectedDate = null;
        this.selectedDateEvents = [];
        this.buildCalendar();
    };
    EventsComponent.prototype.goToday = function () {
        this.calendarYear = new Date().getFullYear();
        this.calendarMonth = new Date().getMonth();
        this.selectDate(this.toDateStr(new Date()));
        this.buildCalendar();
    };
    EventsComponent.prototype.selectDate = function (ds) {
        this.selectedDate = ds;
        this.selectedDateEvents = this.eventsOnDate(ds);
        this.buildCalendar();
    };
    EventsComponent.prototype.createOnDate = function (ds) {
        this.router.navigate(['/admin/events/new'], { queryParams: { date: ds } });
    };
    EventsComponent.prototype.getEventPillClass = function (status) {
        if (status === 'upcoming')
            return 'pill-upcoming';
        if (status === 'ongoing')
            return 'pill-ongoing';
        return 'pill-completed';
    };
    EventsComponent.prototype.getStatusBadgeClass = function (status) {
        if (status === 'upcoming')
            return 'badge-upcoming';
        if (status === 'ongoing')
            return 'badge-ongoing';
        return 'badge-completed';
    };
    EventsComponent.prototype.getStatusDotClass = function (status) {
        return "dot-" + status;
    };
    EventsComponent.prototype.getSelectedDateLabel = function () {
        if (!this.selectedDate)
            return '';
        var d = new Date(this.selectedDate + 'T12:00:00');
        return d.toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
            year: 'numeric'
        });
    };
    // ── Navigation ──
    EventsComponent.prototype.setView = function (v) {
        this.currentView = v;
    };
    EventsComponent.prototype.goToCreate = function () {
        this.router.navigate(['/admin/events/new']);
    };
    EventsComponent.prototype.goToEdit = function (event) {
        this.router.navigate(['/admin/events', event.id, 'edit']);
    };
    EventsComponent.prototype.goToList = function () {
        this.router.navigate(['/admin/events']);
    };
    EventsComponent.prototype.getEventDotClass = function (status) {
        if (status === 'upcoming')
            return 'dot-upcoming';
        if (status === 'ongoing')
            return 'dot-ongoing';
        return 'dot-completed';
    };
    // ── Events ──
    EventsComponent.prototype.loadEvents = function () {
        var _this = this;
        this.api.get('events').subscribe({
            next: function (res) {
                _this.events = res.data;
                _this.applyFilters();
                _this.buildCalendar();
                _this.distinctTypes = __spreadArrays(new Set(_this.events.map(function (e) { return e.type; }).filter(Boolean))).sort();
            },
            error: function () { return _this.toast.show('Failed to load events', 'danger'); }
        });
    };
    EventsComponent.prototype.applyFilters = function () {
        var _this = this;
        var f = __spreadArrays(this.events);
        if (this.searchTerm) {
            var t_1 = this.searchTerm.toLowerCase();
            f = f.filter(function (e) {
                var _a, _b;
                return ((_a = e.title) === null || _a === void 0 ? void 0 : _a.toLowerCase().includes(t_1)) || ((_b = e.location) === null || _b === void 0 ? void 0 : _b.toLowerCase().includes(t_1));
            });
        }
        if (this.statusFilter !== 'all')
            f = f.filter(function (e) { return e.status === _this.statusFilter; });
        if (this.typeFilter !== 'all')
            f = f.filter(function (e) { return e.type === _this.typeFilter; });
        if (this.monthFilter !== 'all') {
            f = f.filter(function (e) {
                return new Date(e.event_date).toLocaleString('en-US', { month: 'short' }) ===
                    _this.monthFilter;
            });
        }
        this.filteredEvents = f;
        this.totalPages = Math.ceil(f.length / this.pageSize) || 1;
        this.currentPage = 1;
        this.updatePaginated();
    };
    EventsComponent.prototype.updatePaginated = function () {
        var start = (this.currentPage - 1) * this.pageSize;
        this.paginatedEvents = this.filteredEvents.slice(start, start + this.pageSize);
    };
    EventsComponent.prototype.changePage = function (page) {
        this.currentPage = page;
        this.updatePaginated();
    };
    EventsComponent.prototype.getEnrollmentPct = function (event) {
        return event.max_slots
            ? Math.min((event.enrolled / event.max_slots) * 100, 100)
            : 0;
    };
    EventsComponent.prototype.deleteEvent = function (id) {
        var _this = this;
        if (!confirm('Delete this event permanently?'))
            return;
        this.api["delete"]("events/" + id).subscribe({
            next: function () {
                _this.loadEvents();
                _this.toast.show('Event deleted', 'danger');
            },
            error: function () { return _this.toast.show('Delete failed', 'danger'); }
        });
    };
    // ── Attendance Modal ──
    EventsComponent.prototype.openAttendanceModal = function (event) {
        var _this = this;
        this.selectedEvent = event;
        this.showAttendanceModal = true;
        this.registrations = [];
        this.lastScanned = '';
        this.lastScannedTime = 0;
        this.scanBanner = null;
        this.scannerStatus = 'Starting camera…';
        this.expandedQrUrl = null;
        this.isGeneratingQr = {};
        this.loadRegistrations(event.id);
        setTimeout(function () { return _this.startLiveScanner(); }, 800);
        this.attendancePollTimer = setInterval(function () {
            if (_this.selectedEvent)
                _this.loadRegistrations(_this.selectedEvent.id);
        }, 30000);
    };
    EventsComponent.prototype.closeAttendanceModal = function () {
        this.destroyScanner();
        this.scanBanner = null;
        this.expandedQrUrl = null;
        this.showAttendanceModal = false;
        this.selectedEvent = null;
        this.registrations = [];
        if (this.bannerTimer)
            clearTimeout(this.bannerTimer);
        if (this.attendancePollTimer)
            clearInterval(this.attendancePollTimer);
        this.attendancePollTimer = null;
    };
    EventsComponent.prototype.loadRegistrations = function (eventId) {
        var _this = this;
        this.api.get("events/" + eventId + "/attendance").subscribe({
            next: function (res) { return (_this.registrations = res.data); },
            error: function () { return _this.toast.show('Failed to load attendees', 'danger'); }
        });
    };
    EventsComponent.prototype.startLiveScanner = function () {
        return __awaiter(this, void 0, Promise, function () {
            var element, devices, cameraId, backCam, config, err_1;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 5, , 6]);
                        if (!this.liveScanner) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.stopLiveScanner()];
                    case 1:
                        _a.sent();
                        _a.label = 2;
                    case 2:
                        element = document.getElementById('qr-live-reader');
                        if (!element)
                            return [2 /*return*/];
                        element.innerHTML = '';
                        this.scannerStatus = 'Opening camera...';
                        this.liveScanner = new html5_qrcode_1.Html5Qrcode('qr-live-reader');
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
                        if (backCam)
                            cameraId = backCam.id;
                        config = {
                            fps: 15,
                            qrbox: function (w, h) {
                                var s = Math.floor(Math.min(w, h) * 0.75);
                                return { width: s, height: s };
                            },
                            aspectRatio: 1,
                            disableFlip: false,
                            rememberLastUsedCamera: true
                        };
                        return [4 /*yield*/, this.liveScanner.start(cameraId, config, function (text) {
                                _this.zone.run(function () { return _this.onScanSuccess(text); });
                            }, function () { })];
                    case 4:
                        _a.sent();
                        this.zone.run(function () {
                            _this.scannerActive = true;
                            _this.scannerStatus = 'Camera live — scan QR';
                        });
                        setTimeout(function () {
                            var video = document.querySelector('#qr-live-reader video');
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
                        this.zone.run(function () {
                            var _a, _b;
                            _this.scannerActive = false;
                            if ((err_1 === null || err_1 === void 0 ? void 0 : err_1.name) === 'NotAllowedError' || ((_a = err_1 === null || err_1 === void 0 ? void 0 : err_1.message) === null || _a === void 0 ? void 0 : _a.includes('Permission')))
                                _this.scannerStatus = 'Camera permission denied';
                            else if ((_b = err_1 === null || err_1 === void 0 ? void 0 : err_1.message) === null || _b === void 0 ? void 0 : _b.includes('Requested device not found'))
                                _this.scannerStatus = 'No usable camera found';
                            else
                                _this.scannerStatus = 'Unable to start camera';
                        });
                        return [3 /*break*/, 6];
                    case 6: return [2 /*return*/];
                }
            });
        });
    };
    EventsComponent.prototype.stopLiveScanner = function () {
        return __awaiter(this, void 0, Promise, function () {
            var e_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 4, , 5]);
                        if (!this.liveScanner) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.liveScanner.stop()];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, this.liveScanner.clear()];
                    case 2:
                        _a.sent();
                        _a.label = 3;
                    case 3: return [3 /*break*/, 5];
                    case 4:
                        e_1 = _a.sent();
                        return [3 /*break*/, 5];
                    case 5:
                        this.liveScanner = null;
                        this.scannerActive = false;
                        return [2 /*return*/];
                }
            });
        });
    };
    EventsComponent.prototype.destroyScanner = function () {
        if (this.liveScanner) {
            this.liveScanner.stop()["catch"](function () { });
            this.liveScanner = null;
        }
        if (this.fileScanner) {
            try {
                this.fileScanner.clear();
            }
            catch (_) { }
            this.fileScanner = null;
        }
        this.scannerActive = false;
    };
    EventsComponent.prototype.onScanSuccess = function (decodedText) {
        var _this = this;
        var now = Date.now();
        if (decodedText === this.lastScanned &&
            now - this.lastScannedTime < this.scanCooldown)
            return;
        this.lastScanned = decodedText;
        this.lastScannedTime = now;
        this.scannerStatus = 'Processing QR…';
        this.api
            .post("events/" + this.selectedEvent.id + "/attendance/scan", {
            qrData: decodedText
        })
            .subscribe({
            next: function (res) {
                var _a, _b, _c;
                _this.scannerStatus = 'Camera live — scan QR';
                var member = res.member || {};
                var actionLabel = '', bannerTitle = '';
                switch (res.action) {
                    case 'CHECK_IN':
                        bannerTitle = 'Checked In ✓';
                        actionLabel = "Checked in at " + new Date().toLocaleTimeString();
                        break;
                    case 'CHECK_OUT':
                        bannerTitle = 'Checked Out ✓';
                        actionLabel = "Checked out \u2014 " + ((_c = (_a = member.cpd_units) !== null && _a !== void 0 ? _a : (_b = _this.selectedEvent) === null || _b === void 0 ? void 0 : _b.cpd_units) !== null && _c !== void 0 ? _c : 0) + " CPD unit(s) awarded";
                        break;
                    case 'COMPLETED':
                        bannerTitle = 'Already Completed';
                        actionLabel = 'Attendance already fully recorded';
                        break;
                    default:
                        bannerTitle = 'Scan Processed ✓';
                        actionLabel = '';
                }
                _this.showScanBanner({
                    type: 'success',
                    title: bannerTitle,
                    name: member.user_name || 'Member',
                    email: member.email || '',
                    attendanceNote: actionLabel
                });
                _this.loadRegistrations(_this.selectedEvent.id);
            },
            error: function (err) {
                var _a;
                _this.scannerStatus = 'Camera live — scan QR';
                var msg = ((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Invalid or unrecognized QR';
                if (msg === 'Route not found' ||
                    msg === 'Not Found' ||
                    err.status === 0)
                    msg = 'Server unreachable — check backend';
                _this.showScanBanner({
                    type: 'error',
                    title: 'Scan Failed ✗',
                    name: msg,
                    email: ''
                });
            }
        });
    };
    EventsComponent.prototype.showScanBanner = function (banner) {
        var _this = this;
        if (this.bannerTimer)
            clearTimeout(this.bannerTimer);
        this.scanBanner = banner;
        this.bannerTimer = setTimeout(function () {
            _this.scanBanner = null;
        }, 4500);
    };
    EventsComponent.prototype.onQrFileUpload = function (event) {
        var _this = this;
        var _a, _b;
        var file = (_a = event.target.files) === null || _a === void 0 ? void 0 : _a[0];
        if (!file)
            return;
        this.scannerStatus = 'Reading QR from image…';
        if (!this.fileScanner) {
            var div = document.getElementById('qr-file-reader');
            if (div)
                this.fileScanner = new html5_qrcode_1.Html5Qrcode('qr-file-reader');
        }
        (_b = this.fileScanner) === null || _b === void 0 ? void 0 : _b.scanFile(file, true).then(function (text) {
            _this.onScanSuccess(text);
            event.target.value = '';
            _this.scannerStatus = 'Camera live — scan QR';
        })["catch"](function () {
            _this.scannerStatus = 'Camera live — scan QR';
            _this.toast.show('Could not read QR. Try a clearer image.', 'danger');
            event.target.value = '';
        });
    };
    EventsComponent.prototype.generateMissingQr = function (reg) {
        var _this = this;
        this.isGeneratingQr[reg.id] = true;
        this.api
            .post("events/" + this.selectedEvent.id + "/attendance/" + reg.id + "/generate-qr", {})
            .subscribe({
            next: function (res) {
                reg.qr_code = res.qrCode;
                reg.qr_data = res.qrData;
                delete _this.isGeneratingQr[reg.id];
                _this.toast.show('QR generated successfully', 'success');
            },
            error: function (err) {
                var _a;
                delete _this.isGeneratingQr[reg.id];
                _this.toast.show(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'QR generation failed', 'danger');
            }
        });
    };
    EventsComponent.prototype.expandQr = function (reg) {
        this.expandedQrUrl = reg.qr_code || null;
        this.expandedQrName = reg.user_name || 'Member';
    };
    EventsComponent.prototype.closeExpandQr = function () {
        this.expandedQrUrl = null;
    };
    EventsComponent.prototype.openMemberPreview = function (reg) {
        this.previewReg = reg;
    };
    EventsComponent.prototype.closeMemberPreview = function () {
        this.previewReg = null;
    };
    /** Generate / regenerate the event-level QR for the currently open event */
    EventsComponent.prototype.regenerateEventQR = function () {
        var _this = this;
        if (!this.selectedEvent)
            return;
        this.api
            .post("events/" + this.selectedEvent.id + "/generate-event-qr", {})
            .subscribe({
            next: function (res) {
                if (_this.selectedEvent) {
                    _this.selectedEvent.event_qr_code = res.qrCode;
                    _this.selectedEvent.event_qr_data = res.qrData;
                }
                _this.toast.show('Event QR generated successfully', 'success');
            },
            error: function (err) {
                var _a;
                return _this.toast.show(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Failed to generate event QR', 'danger');
            }
        });
    };
    EventsComponent.prototype.downloadQr = function (reg) {
        var _a;
        if (!reg.qr_code) {
            this.toast.show('No QR available for this member', 'warning');
            return;
        }
        var link = document.createElement('a');
        link.href = reg.qr_code;
        link.download = "QR-" + (reg.user_name || 'member').replace(/\s+/g, '_') + "-event" + (((_a = this.selectedEvent) === null || _a === void 0 ? void 0 : _a.id) || '') + ".png";
        link.click();
    };
    Object.defineProperty(EventsComponent.prototype, "checkedOutCount", {
        get: function () {
            return this.registrations.filter(function (r) { return r.check_out_time; }).length;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(EventsComponent.prototype, "checkedInCount", {
        get: function () {
            return this.registrations.filter(function (r) { return r.check_in_time && !r.check_out_time; }).length;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(EventsComponent.prototype, "pendingCount", {
        get: function () {
            return this.registrations.filter(function (r) { return !r.check_in_time; }).length;
        },
        enumerable: false,
        configurable: true
    });
    EventsComponent.prototype.getAttendanceStatus = function (reg) {
        if (reg.check_out_time)
            return 'Completed';
        if (reg.check_in_time)
            return 'Checked In';
        return 'Pending';
    };
    EventsComponent.prototype.getStatusClass = function (reg) {
        if (reg.check_out_time)
            return 'badge-done';
        if (reg.check_in_time)
            return 'badge-in';
        return 'badge-pending';
    };
    EventsComponent.prototype.downloadReceipt = function (reg) {
        var _this = this;
        this.api
            .post("events/" + this.selectedEvent.id + "/attendance/receipt", {
            registrationId: reg.id
        })
            .subscribe({
            next: function (res) { return _this.openReceiptWindow(res.data); },
            error: function (err) {
                var _a;
                return _this.toast.show(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Failed to generate receipt', 'danger');
            }
        });
    };
    EventsComponent.prototype.openReceiptWindow = function (r) {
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
        win.document.write("<!DOCTYPE html><html><head>\n      <title>CPD Attendance Receipt \u2013 " + r.receiptNumber + "</title>\n      <style>body{font-family:'Segoe UI',sans-serif;max-width:640px;margin:40px auto;color:#222;}.header{text-align:center;border-bottom:2px solid #14362D;padding-bottom:16px;margin-bottom:24px;}.header h1{color:#14362D;font-size:1.4rem;margin:0;}.header p{margin:4px 0;color:#555;}.badge{display:inline-block;background:#14362D;color:#fff;padding:4px 12px;border-radius:20px;font-size:.8rem;margin-top:8px;}table{width:100%;border-collapse:collapse;margin:20px 0;}td{padding:10px 12px;border-bottom:1px solid #eee;}td:first-child{color:#666;width:45%;}td:last-child{font-weight:600;}.cpd-box{background:#f0faf5;border:2px solid #14362D;border-radius:8px;text-align:center;padding:16px;margin:20px 0;}.cpd-box .units{font-size:2.5rem;font-weight:800;color:#14362D;}.footer{text-align:center;font-size:.8rem;color:#999;margin-top:32px;border-top:1px solid #eee;padding-top:16px;}.print-btn{display:block;margin:24px auto;padding:10px 28px;background:#14362D;color:#fff;border:none;border-radius:6px;cursor:pointer;}@media print{.print-btn{display:none;}}</style>\n      </head><body>\n      <div class=\"header\"><h1>Pampanga Medical Society</h1><p>CPD Attendance Receipt</p><span class=\"badge\">" + r.receiptNumber + "</span></div>\n      <table><tr><td>Member Name</td><td>" + r.memberName + "</td></tr><tr><td>Email</td><td>" + r.email + "</td></tr><tr><td>Event</td><td>" + r.eventTitle + "</td></tr><tr><td>Date</td><td>" + evDate + "</td></tr><tr><td>Venue</td><td>" + (r.venue || '—') + "</td></tr><tr><td>Check-In</td><td>" + checkIn + "</td></tr><tr><td>Check-Out</td><td>" + checkOut + "</td></tr></table>\n      <div class=\"cpd-box\"><div class=\"units\">" + r.cpdUnits + "</div><small>CPD Units Earned</small></div>\n      <div class=\"footer\"><p>Official receipt issued by Pampanga Medical Society.</p><p>Receipt No: " + r.receiptNumber + " | Generated: " + new Date().toLocaleString() + "</p></div>\n      <button class=\"print-btn\" onclick=\"window.print()\">Print / Save as PDF</button>\n    </body></html>");
        win.document.close();
    };
    EventsComponent = __decorate([
        core_1.Component({
            selector: 'app-admin-events',
            standalone: true,
            imports: [common_1.CommonModule, forms_1.FormsModule, router_1.RouterModule],
            templateUrl: './events.html',
            styleUrls: ['./events.css']
        })
    ], EventsComponent);
    return EventsComponent;
}());
exports.EventsComponent = EventsComponent;
