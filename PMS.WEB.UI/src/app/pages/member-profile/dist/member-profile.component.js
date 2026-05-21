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
exports.MemberProfileComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var forms_1 = require("@angular/forms");
var QRCode = require("qrcode");
var rxjs_1 = require("rxjs");
var change_profile_picture_component_1 = require("../../shared/components/change-profile-picture/change-profile-picture.component");
function buildMemberFromProfile(p, record, participation) {
    var _a, _b, _c, _d, _e, _f;
    var fullName = [p.first_name, p.middle_name, p.last_name]
        .filter(Boolean)
        .join(' ');
    var initials = (((_b = (_a = p.first_name) === null || _a === void 0 ? void 0 : _a[0]) !== null && _b !== void 0 ? _b : '') + ((_d = (_c = p.last_name) === null || _c === void 0 ? void 0 : _c[0]) !== null && _d !== void 0 ? _d : '')).toUpperCase() ||
        '??';
    var memberId = p.license_number
        ? "PRC-" + p.license_number
        : "PMS-" + p.user_id;
    return {
        initials: initials,
        name: fullName,
        email: p.email,
        specialty: p.specialty || 'General Practice',
        subSpecialty: '',
        memberId: memberId,
        since: new Date(p.created_at),
        licExpiry: new Date(new Date().getFullYear() + 2, 11, 31),
        prcLicense: p.license_number || 'N/A',
        address: p.address || 'N/A',
        phoneNumber: p.phone_number || 'N/A',
        bloodType: 'N/A',
        emergencyContact: 'N/A',
        isActive: p.status === 'active',
        isCpdCompliant: (record === null || record === void 0 ? void 0 : record.compliance_status) === 'compliant',
        linkedinConnected: false,
        track: 'Regular Track',
        tier: 'Regular',
        cpdUnits: (_e = record === null || record === void 0 ? void 0 : record.total_units) !== null && _e !== void 0 ? _e : 0,
        cpdRequired: 45,
        eventsAttended: (_f = participation === null || participation === void 0 ? void 0 : participation.length) !== null && _f !== void 0 ? _f : 0,
        certsEarned: 0,
        cpdActivities: (participation !== null && participation !== void 0 ? participation : []).map(function (a) { return ({
            name: a.title,
            org: a.location || '—',
            date: a.date_attended,
            units: a.cpd_units,
            type: 'Activity'
        }); }),
        paymentStatus: 'unpaid',
        paymentStatusLabel: fullName + " \u2014 " + (p.status === 'active' ? 'ACTIVE' : 'INACTIVE'),
        paymentNote: 'Annual dues status pending',
        paymentHistory: [],
        documents: [],
        certificates: []
    };
}
var MemberProfileComponent = /** @class */ (function () {
    function MemberProfileComponent(profileService, cpdService, toast) {
        this.profileService = profileService;
        this.cpdService = cpdService;
        this.toast = toast;
        this.activeTab = 'Overview';
        this.currentIndex = 0;
        this.showBack = false;
        this.tabs = [
            'Overview',
            'CPD / Training',
            'Specialty',
            'Certificates',
            'Documents',
            'Payment',
        ];
        this.showAvatarModal = false;
        this.profilePictureUrl = null;
        this.certSearch = '';
        this.certTypeFilter = 'all';
        this.selectedCert = null;
        this.qrCodeDataUrl = '';
        this.certQrDataUrls = new Map();
        this.isLoading = true;
        this.members = [];
        // ── QR state ──
        this.isGeneratingQr = false;
        this.qrAlreadySaved = false;
        // ── Specialty tab state ──
        this.specialtyEditMode = false;
        this.showInterestInput = false;
        this.newInterestInput = '';
        this.showSpecialtyToast = false;
        this.specialtyToastMsg = '';
        this.specialties = [
            'Internal Medicine',
            'Cardiology',
            'Pediatrics',
            'Surgery',
            'OB-GYN',
            'Ophthalmology',
            'Dermatology',
            'Neurology',
            'Orthopedics',
            'Psychiatry',
            'Radiology',
            'Anesthesiology',
            'Family Medicine',
            'Emergency Medicine',
            'Infectious Disease',
            'Endocrinology',
            'Nephrology',
            'Pulmonology',
            'Rheumatology',
            'Oncology',
            'Urology',
            'ENT',
            'Pathology',
        ];
        this.specialtyIcons = {
            Cardiology: '❤️',
            Neurology: '🧠',
            Pediatrics: '👶',
            Surgery: '🔪',
            'OB-GYN': '🤱',
            Ophthalmology: '👁️',
            Dermatology: '🧴',
            Orthopedics: '🦴',
            Psychiatry: '🧘',
            Radiology: '🩻',
            Anesthesiology: '💉',
            'Family Medicine': '🏠',
            'Emergency Medicine': '🚑',
            'Internal Medicine': '🫀',
            'Infectious Disease': '🦠',
            Endocrinology: '🔬',
            Nephrology: '🫘',
            Pulmonology: '🫁',
            Rheumatology: '💊',
            Oncology: '🎗️',
            Urology: '🩺',
            ENT: '👂',
            Pathology: '🔭'
        };
        this.specialtyProfile = {
            specialty: '',
            subSpecialty: '',
            specialtyIcon: '🏥',
            prcLicense: '',
            boardCertYear: '',
            boardExam: '',
            licenseExpiry: 'Dec 31, 2027',
            licenseExpiryRaw: '2027-12-31',
            trainingInstitution: '',
            isVerified: true,
            yearsInPractice: 0,
            medicalSchool: '',
            residency: '',
            hospitalAffiliations: [],
            languages: ['English', 'Filipino'],
            consultationModes: ['In-Person', 'Telehealth'],
            memberships: [],
            fellowships: [],
            clinicalInterests: [],
            licenseRenewalFeePaid: false,
            goodStanding: true
        };
        this.cpdRequired = 45;
        this.specialtyDistribution = [
            {
                name: 'Internal Medicine',
                icon: '🫀',
                count: 65,
                percentage: 65,
                isYours: false
            },
            {
                name: 'Cardiology',
                icon: '❤️',
                count: 38,
                percentage: 38,
                isYours: false
            },
            { name: 'Surgery', icon: '🔪', count: 52, percentage: 52, isYours: false },
            {
                name: 'Pediatrics',
                icon: '👶',
                count: 47,
                percentage: 47,
                isYours: false
            },
            { name: 'OB-GYN', icon: '🤱', count: 34, percentage: 34, isYours: false },
            {
                name: 'Ophthalmology',
                icon: '👁️',
                count: 22,
                percentage: 22,
                isYours: false
            },
            {
                name: 'Dermatology',
                icon: '🧴',
                count: 18,
                percentage: 18,
                isYours: false
            },
        ];
    }
    Object.defineProperty(MemberProfileComponent.prototype, "current", {
        get: function () {
            return this.members[this.currentIndex % this.members.length];
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(MemberProfileComponent.prototype, "licenseDaysLeft", {
        get: function () {
            if (!this.current)
                return 0;
            return Math.ceil((this.current.licExpiry.getTime() - new Date().getTime()) /
                (1000 * 3600 * 24));
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(MemberProfileComponent.prototype, "specialtyLicenseDaysLeft", {
        get: function () {
            return Math.ceil((new Date(this.specialtyProfile.licenseExpiryRaw).getTime() -
                Date.now()) /
                (1000 * 3600 * 24));
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(MemberProfileComponent.prototype, "remainingCpdForRenewal", {
        get: function () {
            var _a, _b;
            return Math.max(0, this.cpdRequired - ((_b = (_a = this.current) === null || _a === void 0 ? void 0 : _a.cpdUnits) !== null && _b !== void 0 ? _b : 0));
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(MemberProfileComponent.prototype, "cpdProgressPercent", {
        get: function () {
            if (!this.current)
                return 0;
            return Math.min(100, Math.round((this.current.cpdUnits / this.cpdRequired) * 100));
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(MemberProfileComponent.prototype, "isEligibleForRenewal", {
        get: function () {
            return (this.remainingCpdForRenewal === 0 &&
                this.specialtyProfile.licenseRenewalFeePaid &&
                this.specialtyProfile.goodStanding);
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(MemberProfileComponent.prototype, "filteredCertificates", {
        get: function () {
            var _this = this;
            if (!this.current)
                return [];
            var f = this.current.certificates;
            if (this.certSearch)
                f = f.filter(function (c) {
                    return c.title.toLowerCase().includes(_this.certSearch.toLowerCase());
                });
            if (this.certTypeFilter !== 'all')
                f = f.filter(function (c) { return c.type === _this.certTypeFilter; });
            return f;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(MemberProfileComponent.prototype, "currentUserId", {
        get: function () {
            var _a, _b;
            return (_b = (_a = this.profileService.snapshot) === null || _a === void 0 ? void 0 : _a.user_id) !== null && _b !== void 0 ? _b : null;
        },
        enumerable: false,
        configurable: true
    });
    MemberProfileComponent.prototype.openAvatarModal = function () {
        this.showAvatarModal = true;
    };
    MemberProfileComponent.prototype.closeAvatarModal = function () {
        this.showAvatarModal = false;
    };
    MemberProfileComponent.prototype.onAvatarSaved = function (url) {
        this.profilePictureUrl = url;
    };
    // ─────────────────────────────────────────────
    // Lifecycle
    // ─────────────────────────────────────────────
    MemberProfileComponent.prototype.ngOnInit = function () {
        return __awaiter(this, void 0, Promise, function () {
            var build;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        build = function (p) { return __awaiter(_this, void 0, void 0, function () {
                            var _this = this;
                            return __generator(this, function (_a) {
                                rxjs_1.forkJoin({
                                    record: this.cpdService.getMyRecord(),
                                    participation: this.cpdService.getMyParticipation()
                                }).subscribe({
                                    next: function (_a) {
                                        var record = _a.record, participation = _a.participation;
                                        return __awaiter(_this, void 0, void 0, function () {
                                            return __generator(this, function (_b) {
                                                switch (_b.label) {
                                                    case 0:
                                                        this.members = [
                                                            buildMemberFromProfile(p, record.data, participation.data),
                                                        ];
                                                        this.syncSpecialty(p, record.data);
                                                        this.isLoading = false;
                                                        // Load QR from DB first; only generate cert QRs (no auto member QR)
                                                        this.tryLoadExistingQr(p);
                                                        return [4 /*yield*/, this.generateCertQrCodes()];
                                                    case 1:
                                                        _b.sent();
                                                        return [2 /*return*/];
                                                }
                                            });
                                        });
                                    },
                                    error: function () { return __awaiter(_this, void 0, void 0, function () {
                                        return __generator(this, function (_a) {
                                            switch (_a.label) {
                                                case 0:
                                                    this.members = [buildMemberFromProfile(p)];
                                                    this.syncSpecialty(p);
                                                    this.isLoading = false;
                                                    this.tryLoadExistingQr(p);
                                                    return [4 /*yield*/, this.generateCertQrCodes()];
                                                case 1:
                                                    _a.sent();
                                                    return [2 /*return*/];
                                            }
                                        });
                                    }); }
                                });
                                return [2 /*return*/];
                            });
                        }); };
                        this.profileService.avatar$.subscribe(function (url) { return (_this.profilePictureUrl = url); });
                        if (!this.profileService.snapshot) return [3 /*break*/, 2];
                        this.profilePictureUrl = this.profileService.avatarSnapshot;
                        return [4 /*yield*/, build(this.profileService.snapshot)];
                    case 1:
                        _a.sent();
                        return [3 /*break*/, 3];
                    case 2:
                        this.profileService.load().subscribe(function (res) { return __awaiter(_this, void 0, void 0, function () {
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        if (!res.data) return [3 /*break*/, 2];
                                        return [4 /*yield*/, build(res.data)];
                                    case 1:
                                        _a.sent();
                                        _a.label = 2;
                                    case 2: return [2 /*return*/];
                                }
                            });
                        }); });
                        _a.label = 3;
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    // ─────────────────────────────────────────────
    // QR — load existing token from DB via profile
    // ─────────────────────────────────────────────
    MemberProfileComponent.prototype.tryLoadExistingQr = function (p) {
        var _this = this;
        var token = p.qr_token;
        if (token) {
            QRCode.toDataURL(token, { width: 90, margin: 1 }).then(function (url) {
                _this.qrCodeDataUrl = url;
                _this.qrAlreadySaved = true;
            });
        }
        // If no token: qrCodeDataUrl stays '' → template shows the "Generate QR" button
    };
    // ─────────────────────────────────────────────
    // QR — user clicks "Generate QR" button
    // ─────────────────────────────────────────────
    MemberProfileComponent.prototype.onGenerateQr = function () {
        return __awaiter(this, void 0, Promise, function () {
            var _this = this;
            return __generator(this, function (_a) {
                this.isGeneratingQr = true;
                this.profileService.generateQr().subscribe({
                    next: function (res) { return __awaiter(_this, void 0, void 0, function () {
                        var _a;
                        var _b;
                        return __generator(this, function (_c) {
                            switch (_c.label) {
                                case 0:
                                    if (!(res.success && ((_b = res.data) === null || _b === void 0 ? void 0 : _b.qr_token))) return [3 /*break*/, 2];
                                    _a = this;
                                    return [4 /*yield*/, QRCode.toDataURL(res.data.qr_token, {
                                            width: 90,
                                            margin: 1
                                        })];
                                case 1:
                                    _a.qrCodeDataUrl = _c.sent();
                                    this.qrAlreadySaved = true;
                                    this.showSpecialtyMsg('QR code generated and saved!');
                                    _c.label = 2;
                                case 2:
                                    this.isGeneratingQr = false;
                                    return [2 /*return*/];
                            }
                        });
                    }); },
                    error: function () {
                        _this.showSpecialtyMsg('Failed to generate QR. Try again.');
                        _this.isGeneratingQr = false;
                    }
                });
                return [2 /*return*/];
            });
        });
    };
    // ─────────────────────────────────────────────
    // QR — only for certificates (member QR is now DB-driven)
    // ─────────────────────────────────────────────
    MemberProfileComponent.prototype.generateCertQrCodes = function () {
        return __awaiter(this, void 0, Promise, function () {
            var _i, _a, cert, _b, _c, _d;
            return __generator(this, function (_e) {
                switch (_e.label) {
                    case 0:
                        if (!this.current)
                            return [2 /*return*/];
                        this.certQrDataUrls.clear();
                        _i = 0, _a = this.current.certificates;
                        _e.label = 1;
                    case 1:
                        if (!(_i < _a.length)) return [3 /*break*/, 4];
                        cert = _a[_i];
                        _c = (_b = this.certQrDataUrls).set;
                        _d = [cert.id];
                        return [4 /*yield*/, QRCode.toDataURL(cert.verificationUrl, { width: 80, margin: 1 })];
                    case 2:
                        _c.apply(_b, _d.concat([_e.sent()]));
                        _e.label = 3;
                    case 3:
                        _i++;
                        return [3 /*break*/, 1];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    MemberProfileComponent.prototype.onMemberChange = function () {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.generateCertQrCodes()];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    MemberProfileComponent.prototype.prevMember = function () {
        this.currentIndex =
            (this.currentIndex - 1 + this.members.length) % this.members.length;
        this.activeTab = 'Overview';
        this.showBack = false;
        this.onMemberChange();
    };
    MemberProfileComponent.prototype.nextMember = function () {
        this.currentIndex = (this.currentIndex + 1) % this.members.length;
        this.activeTab = 'Overview';
        this.showBack = false;
        this.onMemberChange();
    };
    // ─────────────────────────────────────────────
    // Specialty
    // ─────────────────────────────────────────────
    MemberProfileComponent.prototype.syncSpecialty = function (p, record) {
        var _a;
        var specialty = p.specialty || 'Internal Medicine';
        this.specialtyProfile.specialty = specialty;
        this.specialtyProfile.prcLicense = p.license_number || '';
        this.specialtyProfile.specialtyIcon = (_a = this.specialtyIcons[specialty]) !== null && _a !== void 0 ? _a : '🏥';
        this.specialtyDistribution.forEach(function (d) { return (d.isYours = d.name === specialty); });
        this.specialtyProfile.memberships = [
            {
                name: 'Pampanga Medical Society',
                role: 'Member',
                icon: '🏥',
                active: true
            },
            {
                name: 'Philippine Medical Association',
                role: 'Member',
                icon: '🩺',
                active: true
            },
        ];
        this.specialtyProfile.clinicalInterests = [
            'Patient Care',
            'Community Health',
        ];
    };
    MemberProfileComponent.prototype.toggleSpecialtyEdit = function () {
        var _this = this;
        var _a;
        if (this.specialtyEditMode) {
            this.specialtyProfile.specialtyIcon = (_a = this.specialtyIcons[this.specialtyProfile.specialty]) !== null && _a !== void 0 ? _a : '🏥';
            this.profileService
                .update({
                specialty: this.specialtyProfile.specialty,
                license_number: this.specialtyProfile.prcLicense
            })
                .subscribe({
                next: function () {
                    _this.showSpecialtyMsg('Specialty profile saved');
                    if (_this.current)
                        _this.current.specialty = _this.specialtyProfile.specialty;
                },
                error: function () { return _this.showSpecialtyMsg('Save failed — try again'); }
            });
        }
        this.specialtyEditMode = !this.specialtyEditMode;
    };
    MemberProfileComponent.prototype.requestRenewal = function () {
        if (this.isEligibleForRenewal)
            this.showSpecialtyMsg('Redirecting to PRC renewal portal…');
        else
            this.showSpecialtyMsg('Complete all requirements first.');
    };
    // ─────────────────────────────────────────────
    // Certificates / docs / license
    // ─────────────────────────────────────────────
    MemberProfileComponent.prototype.renewLicense = function () {
        if (this.remainingCpdForRenewal === 0)
            alert('Redirecting to PRC online renewal portal...');
        else
            alert("You need " + this.remainingCpdForRenewal + " more CPD units first.");
    };
    MemberProfileComponent.prototype.viewCertificate = function (cert) {
        this.selectedCert = cert;
    };
    MemberProfileComponent.prototype.closeModal = function () {
        this.selectedCert = null;
    };
    MemberProfileComponent.prototype.downloadCertificate = function (cert) {
        alert("Downloading: " + cert.title);
    };
    MemberProfileComponent.prototype.shareCertificate = function (cert) {
        var _a;
        (_a = navigator.share) === null || _a === void 0 ? void 0 : _a.call(navigator, { title: cert.title, url: cert.verificationUrl });
    };
    MemberProfileComponent.prototype.printCertificate = function (cert) {
        var w = window.open('', '_blank');
        if (w) {
            w.document.write("<html><body style=\"font-family:sans-serif;padding:40px;text-align:center\"><h1>" + cert.title + "</h1><p>" + this.current.name + ", M.D.</p><p>PRC: " + this.current.prcLicense + "</p><p>" + cert.issueDate.toDateString() + "</p></body></html>");
            w.document.close();
            w.print();
        }
    };
    MemberProfileComponent.prototype.viewDoc = function (doc) {
        alert("Viewing: " + doc.name);
    };
    MemberProfileComponent.prototype.getCertIcon = function (type) {
        var _a;
        return ((_a = {
            membership: '🆔',
            cpd: '📘',
            license: '📜',
            goodstanding: '⭐',
            attendance: '📋',
            service: '🤝'
        }[type]) !== null && _a !== void 0 ? _a : '📄');
    };
    // ─────────────────────────────────────────────
    // Memberships / fellowships / interests
    // ─────────────────────────────────────────────
    MemberProfileComponent.prototype.addMembership = function () {
        this.specialtyProfile.memberships.push({
            name: 'New Organization',
            role: 'Member',
            icon: '🏛️',
            active: true
        });
    };
    MemberProfileComponent.prototype.removeMembership = function (i) {
        this.specialtyProfile.memberships.splice(i, 1);
    };
    MemberProfileComponent.prototype.addFellowship = function () {
        this.specialtyProfile.fellowships.push({
            name: 'New Fellowship',
            organization: '',
            year: new Date().getFullYear().toString(),
            icon: '🏆',
            isActive: true
        });
    };
    MemberProfileComponent.prototype.removeFellowship = function (i) {
        this.specialtyProfile.fellowships.splice(i, 1);
    };
    MemberProfileComponent.prototype.confirmAddInterest = function () {
        var t = this.newInterestInput.trim();
        if (t)
            this.specialtyProfile.clinicalInterests.push(t);
        this.newInterestInput = '';
        this.showInterestInput = false;
    };
    MemberProfileComponent.prototype.cancelAddInterest = function () {
        this.newInterestInput = '';
        this.showInterestInput = false;
    };
    MemberProfileComponent.prototype.removeInterest = function (i) {
        this.specialtyProfile.clinicalInterests.splice(i, 1);
    };
    MemberProfileComponent.prototype.showSpecialtyMsg = function (msg) {
        var _this = this;
        this.specialtyToastMsg = msg;
        this.showSpecialtyToast = true;
        setTimeout(function () {
            _this.showSpecialtyToast = false;
        }, 3000);
    };
    MemberProfileComponent = __decorate([
        core_1.Component({
            selector: 'app-member-profile',
            standalone: true,
            imports: [common_1.CommonModule, forms_1.FormsModule, change_profile_picture_component_1.ChangeProfilePictureComponent],
            templateUrl: './member-profile.component.html',
            styleUrls: ['./member-profile.component.scss']
        })
    ], MemberProfileComponent);
    return MemberProfileComponent;
}());
exports.MemberProfileComponent = MemberProfileComponent;
