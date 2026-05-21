"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.MembershipCardComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var router_1 = require("@angular/router");
var MembershipCardComponent = /** @class */ (function () {
    function MembershipCardComponent(api, profileService, tokenService, toast) {
        this.api = api;
        this.profileService = profileService;
        this.tokenService = tokenService;
        this.toast = toast;
        this.isLoading = true;
        this.profile = null;
        this.profilePictureUrl = null;
        this.digitalIdRequest = null;
        this.isLoadingDigitalId = false;
        this.isRequestingId = false;
        this.showMcBack = false;
        this.memberQrUrl = '';
        this.isLoadingQr = false;
    }
    Object.defineProperty(MembershipCardComponent.prototype, "fullName", {
        get: function () {
            if (!this.profile)
                return '—';
            return [this.profile.first_name, this.profile.middle_name, this.profile.last_name]
                .filter(Boolean).join(' ');
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(MembershipCardComponent.prototype, "initials", {
        get: function () {
            var _a, _b, _c, _d;
            if (!this.profile)
                return '??';
            return (((_b = (_a = this.profile.first_name) === null || _a === void 0 ? void 0 : _a[0]) !== null && _b !== void 0 ? _b : '') + ((_d = (_c = this.profile.last_name) === null || _c === void 0 ? void 0 : _c[0]) !== null && _d !== void 0 ? _d : '')).toUpperCase() || '??';
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(MembershipCardComponent.prototype, "specialty", {
        get: function () {
            var _a;
            return ((_a = this.profile) === null || _a === void 0 ? void 0 : _a.specialty) || 'General Practice';
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(MembershipCardComponent.prototype, "prcLicense", {
        get: function () {
            var _a;
            return ((_a = this.profile) === null || _a === void 0 ? void 0 : _a.license_number) || 'N/A';
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(MembershipCardComponent.prototype, "memberId", {
        get: function () {
            var _a, _b, _c;
            return ((_a = this.profile) === null || _a === void 0 ? void 0 : _a.license_number) ? "PRC-" + this.profile.license_number
                : "PMS-" + ((_c = (_b = this.profile) === null || _b === void 0 ? void 0 : _b.user_id) !== null && _c !== void 0 ? _c : '—');
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(MembershipCardComponent.prototype, "memberSince", {
        get: function () {
            var _a;
            if (!((_a = this.profile) === null || _a === void 0 ? void 0 : _a.created_at))
                return '—';
            return new Date(this.profile.created_at).getFullYear().toString();
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(MembershipCardComponent.prototype, "isActive", {
        get: function () {
            var _a;
            return ((_a = this.profile) === null || _a === void 0 ? void 0 : _a.status) === 'active';
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(MembershipCardComponent.prototype, "cpdProgressPercent", {
        get: function () {
            return 0;
        },
        enumerable: false,
        configurable: true
    });
    MembershipCardComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.hideGlobalFooter();
        this.profileService.avatar$.subscribe(function (url) { return (_this.profilePictureUrl = url); });
        if (this.profileService.snapshot) {
            this.profile = this.profileService.snapshot;
            this.profilePictureUrl = this.profileService.avatarSnapshot;
            this.isLoading = false;
            this.loadDigitalId();
        }
        else {
            this.profileService.load().subscribe({
                next: function (res) {
                    var _a;
                    _this.profile = (_a = res.data) !== null && _a !== void 0 ? _a : null;
                    _this.isLoading = false;
                    _this.loadDigitalId();
                },
                error: function () {
                    _this.isLoading = false;
                    _this.loadDigitalId();
                }
            });
        }
    };
    MembershipCardComponent.prototype.ngOnDestroy = function () {
        this.showGlobalFooter();
    };
    MembershipCardComponent.prototype.hideGlobalFooter = function () {
        var footer = document.querySelector('footer, .site-footer, .app-footer');
        if (footer) {
            footer.classList.add('hidden-footer');
        }
    };
    MembershipCardComponent.prototype.showGlobalFooter = function () {
        var footer = document.querySelector('footer, .site-footer, .app-footer');
        if (footer) {
            footer.classList.remove('hidden-footer');
        }
    };
    MembershipCardComponent.prototype.loadDigitalId = function () {
        var _this = this;
        this.isLoadingDigitalId = true;
        this.api.get('digital-id/my').subscribe({
            next: function (res) {
                var _a;
                _this.digitalIdRequest = res.data || null;
                _this.isLoadingDigitalId = false;
                if (((_a = _this.digitalIdRequest) === null || _a === void 0 ? void 0 : _a.status) === 'approved') {
                    _this.loadMemberQr();
                }
            },
            error: function () { _this.isLoadingDigitalId = false; }
        });
    };
    MembershipCardComponent.prototype.requestDigitalId = function () {
        var _this = this;
        if (this.isRequestingId)
            return;
        this.isRequestingId = true;
        this.api.post('digital-id/request', {}).subscribe({
            next: function () {
                _this.toast.show('Membership card request submitted!', 'success');
                _this.isRequestingId = false;
                _this.loadDigitalId();
            },
            error: function (err) {
                var _a;
                var msg = ((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Request failed. Please try again.';
                _this.toast.show(msg, 'danger');
                _this.isRequestingId = false;
            }
        });
    };
    MembershipCardComponent.prototype.loadMemberQr = function () {
        var _this = this;
        this.isLoadingQr = true;
        this.api.get('members/profile/membership-qr').subscribe({
            next: function (res) {
                var _a;
                _this.memberQrUrl = ((_a = res.data) === null || _a === void 0 ? void 0 : _a.qrCode) || _this.buildFallbackQr();
                _this.isLoadingQr = false;
            },
            error: function () {
                _this.memberQrUrl = _this.buildFallbackQr();
                _this.isLoadingQr = false;
            }
        });
    };
    MembershipCardComponent.prototype.buildFallbackQr = function () {
        var _a;
        var data = "PMS:" + ((_a = this.profile) === null || _a === void 0 ? void 0 : _a.user_id) + ":" + this.prcLicense;
        return "https://api.qrserver.com/v1/create-qr-code/?size=180x180&ecc=H&data=" + encodeURIComponent(data);
    };
    MembershipCardComponent.prototype.printCard = function () { window.print(); };
    MembershipCardComponent.prototype.downloadQr = function () {
        if (!this.memberQrUrl)
            return;
        var a = document.createElement('a');
        a.href = this.memberQrUrl;
        a.download = "PMS-Membership-QR-" + this.fullName.replace(/\s+/g, '_') + ".png";
        a.click();
    };
    MembershipCardComponent.prototype.printMemberCard = function () {
        var el = document.getElementById('printable-card');
        if (!el)
            return;
        var w = window.open('', '_blank');
        if (w) {
            w.document.write("<html><head><style>\n        body { margin: 0; display: flex; justify-content: center; align-items: center;\n               min-height: 100vh; background: #f4f4f4; font-family: sans-serif; }\n      </style></head><body>" + el.outerHTML + "</body></html>");
            w.document.close();
            w.print();
        }
    };
    MembershipCardComponent = __decorate([
        core_1.Component({
            selector: 'app-membership-card',
            standalone: true,
            imports: [common_1.CommonModule, router_1.RouterModule],
            templateUrl: './membership-card.component.html',
            styleUrls: ['./membership-card.component.scss']
        })
    ], MembershipCardComponent);
    return MembershipCardComponent;
}());
exports.MembershipCardComponent = MembershipCardComponent;
