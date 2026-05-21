"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.AccountSettingsComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var forms_1 = require("@angular/forms");
var AccountSettingsComponent = /** @class */ (function () {
    function AccountSettingsComponent(router, profileService, authService) {
        this.router = router;
        this.profileService = profileService;
        this.authService = authService;
        this.editMode = false;
        this.showToast = false;
        this.toastMessage = '';
        this.toastType = 'success';
        this.isSaving = false;
        this.user = {
            first_name: '',
            middle_name: '',
            last_name: '',
            email: '',
            phone_number: '',
            address: '',
            license_number: '',
            specialty: ''
        };
        this.passwordData = {
            current: '',
            "new": '',
            confirm: ''
        };
        this.preferences = {
            emailNotifications: true,
            pushNotifications: false,
            smsReminders: true
        };
        this.isChangingPassword = false;
    }
    AccountSettingsComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.profileService.profile$.subscribe(function (p) {
            if (p)
                _this.populateForm(p);
        });
        if (!this.profileService.snapshot) {
            this.profileService.load().subscribe();
        }
        else {
            this.populateForm(this.profileService.snapshot);
        }
    };
    AccountSettingsComponent.prototype.populateForm = function (p) {
        var _a, _b, _c, _d, _e, _f, _g, _h;
        this.user = {
            first_name: (_a = p.first_name) !== null && _a !== void 0 ? _a : '',
            middle_name: (_b = p.middle_name) !== null && _b !== void 0 ? _b : '',
            last_name: (_c = p.last_name) !== null && _c !== void 0 ? _c : '',
            email: (_d = p.email) !== null && _d !== void 0 ? _d : '',
            phone_number: (_e = p.phone_number) !== null && _e !== void 0 ? _e : '',
            address: (_f = p.address) !== null && _f !== void 0 ? _f : '',
            license_number: (_g = p.license_number) !== null && _g !== void 0 ? _g : '',
            specialty: (_h = p.specialty) !== null && _h !== void 0 ? _h : ''
        };
    };
    Object.defineProperty(AccountSettingsComponent.prototype, "displayName", {
        get: function () {
            return [this.user.first_name, this.user.middle_name, this.user.last_name].filter(Boolean).join(' ');
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AccountSettingsComponent.prototype, "initials", {
        get: function () {
            var _a, _b, _c, _d;
            var f = (_b = (_a = this.user.first_name) === null || _a === void 0 ? void 0 : _a[0]) !== null && _b !== void 0 ? _b : '';
            var l = (_d = (_c = this.user.last_name) === null || _c === void 0 ? void 0 : _c[0]) !== null && _d !== void 0 ? _d : '';
            return (f + l).toUpperCase() || '?';
        },
        enumerable: false,
        configurable: true
    });
    AccountSettingsComponent.prototype.goBack = function () {
        this.router.navigate(['./member-profile']);
    };
    AccountSettingsComponent.prototype.saveProfile = function () {
        var _this = this;
        if (!this.editMode) {
            this.editMode = true;
            return;
        }
        this.isSaving = true;
        var payload = {
            first_name: this.user.first_name.trim(),
            middle_name: this.user.middle_name.trim() || null,
            last_name: this.user.last_name.trim(),
            phone_number: this.user.phone_number.trim() || null,
            address: this.user.address.trim() || null,
            license_number: this.user.license_number.trim() || null,
            specialty: this.user.specialty.trim() || null
        };
        this.profileService.update(payload).subscribe({
            next: function () {
                _this.isSaving = false;
                _this.editMode = false;
                _this.showMessage('Profile updated successfully', 'success');
            },
            error: function () {
                _this.isSaving = false;
                _this.showMessage('Failed to update profile. Please try again.', 'danger');
            }
        });
    };
    AccountSettingsComponent.prototype.cancelEdit = function () {
        var snapshot = this.profileService.snapshot;
        if (snapshot)
            this.populateForm(snapshot);
        this.editMode = false;
    };
    AccountSettingsComponent.prototype.changePassword = function () {
        var _this = this;
        if (!this.passwordData.current) {
            this.showMessage('Current password is required', 'danger');
            return;
        }
        if (this.passwordData["new"] !== this.passwordData.confirm) {
            this.showMessage('New passwords do not match', 'danger');
            return;
        }
        if (this.passwordData["new"].length < 8) {
            this.showMessage('Password must be at least 8 characters', 'danger');
            return;
        }
        this.isChangingPassword = true;
        this.authService.changePassword(this.passwordData.current, this.passwordData["new"]).subscribe({
            next: function () {
                _this.isChangingPassword = false;
                _this.showMessage('Password updated successfully', 'success');
                _this.passwordData = { current: '', "new": '', confirm: '' };
            },
            error: function (err) {
                var _a;
                _this.isChangingPassword = false;
                _this.showMessage(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Failed to update password', 'danger');
            }
        });
    };
    AccountSettingsComponent.prototype.savePreferences = function () {
        this.showMessage('Preferences saved', 'success');
    };
    AccountSettingsComponent.prototype.requestAccountDeletion = function () {
        var _this = this;
        if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
            this.showMessage('Account deletion requested. You will be logged out.', 'danger');
            setTimeout(function () { return _this.router.navigate(['/auth/login']); }, 2000);
        }
    };
    AccountSettingsComponent.prototype.showMessage = function (msg, type) {
        var _this = this;
        if (type === void 0) { type = 'success'; }
        this.toastMessage = msg;
        this.toastType = type;
        this.showToast = true;
        setTimeout(function () { _this.showToast = false; }, 3000);
    };
    AccountSettingsComponent = __decorate([
        core_1.Component({
            selector: 'app-account-settings',
            standalone: true,
            imports: [common_1.CommonModule, forms_1.FormsModule],
            templateUrl: './account-settings.component.html',
            styleUrls: ['./account-settings.component.scss']
        })
    ], AccountSettingsComponent);
    return AccountSettingsComponent;
}());
exports.AccountSettingsComponent = AccountSettingsComponent;
