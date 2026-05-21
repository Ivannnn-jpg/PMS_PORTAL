import {
  ProfileService,
  resolvePhotoUrl
} from "./chunk-5EU7PDWZ.js";
import {
  AuthService
} from "./chunk-RE6FPQOA.js";
import "./chunk-RLOKVC3F.js";
import {
  Router
} from "./chunk-P42OOR57.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormsModule,
  MinLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  RequiredValidator,
  ɵNgNoValidate
} from "./chunk-XKROC2Y7.js";
import "./chunk-ISJUEPJY.js";
import "./chunk-OZNHZY64.js";
import {
  CommonModule,
  Component,
  NgIf,
  ViewChild,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-NHDL425O.js";
import "./chunk-YP43Q66R.js";

// src/app/pages/account-settings/account-settings.component.ts
var _c0 = ["photoInput"];
function AccountSettingsComponent_img_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 76);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r1.avatarUrl, \u0275\u0275sanitizeUrl);
  }
}
function AccountSettingsComponent_span_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.initials);
  }
}
function AccountSettingsComponent_span_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 77);
  }
}
function AccountSettingsComponent_button_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 78);
    \u0275\u0275listener("click", function AccountSettingsComponent_button_20_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.removePhoto());
    });
    \u0275\u0275element(1, "i", 79);
    \u0275\u0275elementEnd();
  }
}
function AccountSettingsComponent_span_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 80);
    \u0275\u0275element(1, "span", 81);
    \u0275\u0275elementEnd();
  }
}
function AccountSettingsComponent_span_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \xB7 ", ctx_r1.user.specialty, "");
  }
}
function AccountSettingsComponent_button_43_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 82);
    \u0275\u0275listener("click", function AccountSettingsComponent_button_43_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelEdit());
    });
    \u0275\u0275element(1, "i", 83);
    \u0275\u0275text(2, " Cancel ");
    \u0275\u0275elementEnd();
  }
}
function AccountSettingsComponent_span_110_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 84);
    \u0275\u0275text(1, " Passwords do not match ");
    \u0275\u0275elementEnd();
  }
}
function AccountSettingsComponent_div_174_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 85);
    \u0275\u0275element(1, "i", 33);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("toast-success", ctx_r1.toastType === "success")("toast-danger", ctx_r1.toastType === "danger");
    \u0275\u0275advance();
    \u0275\u0275classProp("bi-check-circle-fill", ctx_r1.toastType === "success")("bi-x-circle-fill", ctx_r1.toastType === "danger");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.toastMessage, " ");
  }
}
var AccountSettingsComponent = class _AccountSettingsComponent {
  router;
  profileService;
  authService;
  photoInput;
  editMode = false;
  showToast = false;
  toastMessage = "";
  toastType = "success";
  isSaving = false;
  // Photo
  avatarUrl = null;
  isUploadingPhoto = false;
  isRemovingPhoto = false;
  user = {
    first_name: "",
    middle_name: "",
    last_name: "",
    email: "",
    phone_number: "",
    address: "",
    license_number: "",
    specialty: ""
  };
  passwordData = {
    current: "",
    new: "",
    confirm: ""
  };
  preferences = {
    emailNotifications: true,
    pushNotifications: false,
    smsReminders: true
  };
  isChangingPassword = false;
  constructor(router, profileService, authService) {
    this.router = router;
    this.profileService = profileService;
    this.authService = authService;
  }
  ngOnInit() {
    this.profileService.profile$.subscribe((p) => {
      if (p)
        this.populateForm(p);
    });
    this.profileService.avatar$.subscribe((url) => {
      this.avatarUrl = url;
    });
    if (!this.profileService.snapshot) {
      this.profileService.load().subscribe();
    } else {
      this.populateForm(this.profileService.snapshot);
    }
  }
  populateForm(p) {
    this.user = {
      first_name: p.first_name ?? "",
      middle_name: p.middle_name ?? "",
      last_name: p.last_name ?? "",
      email: p.email ?? "",
      phone_number: p.phone_number ?? "",
      address: p.address ?? "",
      license_number: p.license_number ?? "",
      specialty: p.specialty ?? ""
    };
  }
  get displayName() {
    return [this.user.first_name, this.user.middle_name, this.user.last_name].filter(Boolean).join(" ");
  }
  get initials() {
    const f = this.user.first_name?.[0] ?? "";
    const l = this.user.last_name?.[0] ?? "";
    return (f + l).toUpperCase() || "?";
  }
  goBack() {
    this.router.navigate(["./member-profile"]);
  }
  saveProfile() {
    if (!this.editMode) {
      this.editMode = true;
      return;
    }
    this.isSaving = true;
    const payload = {
      first_name: this.user.first_name.trim(),
      middle_name: this.user.middle_name.trim() || null,
      last_name: this.user.last_name.trim(),
      phone_number: this.user.phone_number.trim() || null,
      address: this.user.address.trim() || null,
      license_number: this.user.license_number.trim() || null,
      specialty: this.user.specialty.trim() || null
    };
    this.profileService.update(payload).subscribe({
      next: () => {
        this.isSaving = false;
        this.editMode = false;
        this.showMessage("Profile updated successfully", "success");
      },
      error: () => {
        this.isSaving = false;
        this.showMessage("Failed to update profile. Please try again.", "danger");
      }
    });
  }
  cancelEdit() {
    const snapshot = this.profileService.snapshot;
    if (snapshot)
      this.populateForm(snapshot);
    this.editMode = false;
  }
  changePassword() {
    if (!this.passwordData.current) {
      this.showMessage("Current password is required", "danger");
      return;
    }
    if (this.passwordData.new !== this.passwordData.confirm) {
      this.showMessage("New passwords do not match", "danger");
      return;
    }
    if (this.passwordData.new.length < 8) {
      this.showMessage("Password must be at least 8 characters", "danger");
      return;
    }
    this.isChangingPassword = true;
    this.authService.changePassword(this.passwordData.current, this.passwordData.new).subscribe({
      next: () => {
        this.isChangingPassword = false;
        this.showMessage("Password updated successfully", "success");
        this.passwordData = { current: "", new: "", confirm: "" };
      },
      error: (err) => {
        this.isChangingPassword = false;
        this.showMessage(err.error?.message || "Failed to update password", "danger");
      }
    });
  }
  savePreferences() {
    this.showMessage("Preferences saved", "success");
  }
  requestAccountDeletion() {
    if (confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
      this.showMessage("Account deletion requested. You will be logged out.", "danger");
      setTimeout(() => this.router.navigate(["/auth/login"]), 2e3);
    }
  }
  triggerPhotoSelect() {
    this.photoInput.nativeElement.click();
  }
  onPhotoSelected(event) {
    const file = event.target.files?.[0];
    if (!file)
      return;
    const allowed = ["image/jpeg", "image/png", "image/webp"];
    if (!allowed.includes(file.type)) {
      this.showMessage("Only JPG, PNG, or WebP images are allowed.", "danger");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      this.showMessage("Image must be under 5 MB.", "danger");
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      this.avatarUrl = e.target?.result;
    };
    reader.readAsDataURL(file);
    this.isUploadingPhoto = true;
    this.profileService.uploadAvatar(file).subscribe({
      next: (res) => {
        this.isUploadingPhoto = false;
        const url = resolvePhotoUrl(res.data.photo_url);
        if (url) {
          this.profileService.setLocalAvatar(url, res.data.user_id);
          this.avatarUrl = url;
        }
        this.showMessage("Photo updated successfully", "success");
        this.photoInput.nativeElement.value = "";
      },
      error: () => {
        this.isUploadingPhoto = false;
        this.showMessage("Failed to upload photo. Please try again.", "danger");
        this.photoInput.nativeElement.value = "";
      }
    });
  }
  removePhoto() {
    if (!this.avatarUrl)
      return;
    this.isRemovingPhoto = true;
    this.profileService.removeAvatar().subscribe({
      next: (res) => {
        this.isRemovingPhoto = false;
        this.profileService.setLocalAvatar(null, res.data.user_id);
        this.avatarUrl = null;
        this.showMessage("Photo removed", "success");
      },
      error: () => {
        this.isRemovingPhoto = false;
        this.showMessage("Failed to remove photo.", "danger");
      }
    });
  }
  showMessage(msg, type = "success") {
    this.toastMessage = msg;
    this.toastType = type;
    this.showToast = true;
    setTimeout(() => {
      this.showToast = false;
    }, 3e3);
  }
  static \u0275fac = function AccountSettingsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AccountSettingsComponent)(\u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ProfileService), \u0275\u0275directiveInject(AuthService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AccountSettingsComponent, selectors: [["app-account-settings"]], viewQuery: function AccountSettingsComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuery(_c0, 5);
    }
    if (rf & 2) {
      let _t;
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.photoInput = _t.first);
    }
  }, decls: 175, vars: 44, consts: [["photoInput", ""], ["passwordForm", "ngForm"], [1, "as-page"], [1, "page-header"], [1, "header-left"], [1, "page-icon-wrap"], [1, "bi", "bi-gear-fill"], [1, "page-title"], [1, "page-subtitle"], [1, "profile-hero"], [1, "hero-avatar-wrap"], [1, "hero-avatar"], ["alt", "Profile photo", "class", "avatar-img", 3, "src", 4, "ngIf"], [4, "ngIf"], ["class", "avatar-spinner", 4, "ngIf"], ["title", "Change photo", 1, "avatar-overlay", 3, "click"], [1, "bi", "bi-camera-fill"], ["class", "avatar-remove-btn", "title", "Remove photo", 3, "click", 4, "ngIf"], ["class", "avatar-remove-btn removing", 4, "ngIf"], ["type", "file", "accept", "image/jpeg,image/png,image/webp", 1, "photo-file-input", 3, "change"], [1, "hero-info"], [1, "hero-role"], [1, "bi", "bi-patch-check-fill"], [1, "hero-email"], [1, "bi", "bi-envelope-fill"], [1, "photo-hint"], [1, "as-grid"], [1, "card"], [1, "card-header"], [1, "bi", "bi-person-fill"], [1, "header-actions"], ["class", "btn-secondary", 3, "click", 4, "ngIf"], [1, "btn-primary", 3, "click", "disabled"], [1, "bi"], [1, "card-body"], [1, "form-row"], [1, "form-group"], ["type", "text", 1, "form-control", 3, "ngModelChange", "ngModel", "disabled"], [1, "lbl-optional"], [1, "lbl-readonly"], ["type", "email", "disabled", "", 1, "form-control", 3, "ngModel"], ["type", "tel", "placeholder", "+63 9XX XXX XXXX", 1, "form-control", 3, "ngModelChange", "ngModel", "disabled"], ["type", "text", "placeholder", "e.g. Internal Medicine", 1, "form-control", 3, "ngModelChange", "ngModel", "disabled"], ["type", "text", "placeholder", "City, Province", 1, "form-control", 3, "ngModelChange", "ngModel", "disabled"], [1, "bi", "bi-shield-lock-fill"], [1, "section-hint"], [3, "ngSubmit"], [1, "form-group", "mb-16"], ["type", "password", "name", "current", "required", "", "placeholder", "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "password", "name", "new", "required", "", "minlength", "8", "placeholder", "At least 8 characters", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "password", "name", "confirm", "required", "", "placeholder", "Repeat new password", 1, "form-control", 3, "ngModelChange", "ngModel"], ["class", "field-error", 4, "ngIf"], ["type", "submit", 1, "btn-primary", "btn-full", 3, "disabled"], [1, "bi", "bi-check2-circle"], [1, "card", "mt-24"], [1, "bi", "bi-bell-fill"], [1, "btn-primary", 3, "click"], [1, "bi", "bi-check2"], [1, "pref-item"], [1, "pref-icon", "pref-email"], [1, "pref-info"], [1, "toggle"], ["type", "checkbox", 3, "ngModelChange", "ngModel"], [1, "toggle-track"], [1, "toggle-thumb"], [1, "pref-icon", "pref-push"], [1, "pref-icon", "pref-sms"], [1, "bi", "bi-chat-dots-fill"], [1, "card", "danger-card", "mt-24"], [1, "card-header", "danger-header"], [1, "bi", "bi-exclamation-triangle-fill"], [1, "danger-row"], [1, "danger-info"], [1, "btn-danger", 3, "click"], [1, "bi", "bi-trash3"], ["class", "as-toast", 3, "toast-success", "toast-danger", 4, "ngIf"], ["alt", "Profile photo", 1, "avatar-img", 3, "src"], [1, "avatar-spinner"], ["title", "Remove photo", 1, "avatar-remove-btn", 3, "click"], [1, "bi", "bi-x"], [1, "avatar-remove-btn", "removing"], [1, "avatar-spinner", "sm"], [1, "btn-secondary", 3, "click"], [1, "bi", "bi-x-lg"], [1, "field-error"], [1, "as-toast"]], template: function AccountSettingsComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 2)(1, "div", 3)(2, "div", 4)(3, "div", 5);
      \u0275\u0275element(4, "i", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div")(6, "h1", 7);
      \u0275\u0275text(7, "Account Settings");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p", 8);
      \u0275\u0275text(9, "Manage your profile, security, and notification preferences");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(10, "div", 9)(11, "div", 10)(12, "div", 11);
      \u0275\u0275template(13, AccountSettingsComponent_img_13_Template, 1, 1, "img", 12)(14, AccountSettingsComponent_span_14_Template, 2, 1, "span", 13)(15, AccountSettingsComponent_span_15_Template, 1, 0, "span", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "div", 15);
      \u0275\u0275listener("click", function AccountSettingsComponent_Template_div_click_16_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.triggerPhotoSelect());
      });
      \u0275\u0275element(17, "i", 16);
      \u0275\u0275elementStart(18, "span");
      \u0275\u0275text(19, "Change");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(20, AccountSettingsComponent_button_20_Template, 2, 0, "button", 17)(21, AccountSettingsComponent_span_21_Template, 2, 0, "span", 18);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "input", 19, 0);
      \u0275\u0275listener("change", function AccountSettingsComponent_Template_input_change_22_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onPhotoSelected($event));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "div", 20)(25, "h2");
      \u0275\u0275text(26);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "p", 21);
      \u0275\u0275element(28, "i", 22);
      \u0275\u0275text(29, " PMS Member ");
      \u0275\u0275template(30, AccountSettingsComponent_span_30_Template, 2, 1, "span", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "p", 23);
      \u0275\u0275element(32, "i", 24);
      \u0275\u0275text(33);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "p", 25);
      \u0275\u0275text(35, "Click the photo to update \xB7 JPG, PNG, WebP \xB7 max 5 MB");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(36, "div", 26)(37, "div", 27)(38, "div", 28)(39, "h3");
      \u0275\u0275element(40, "i", 29);
      \u0275\u0275text(41, " Personal Information");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(42, "div", 30);
      \u0275\u0275template(43, AccountSettingsComponent_button_43_Template, 3, 0, "button", 31);
      \u0275\u0275elementStart(44, "button", 32);
      \u0275\u0275listener("click", function AccountSettingsComponent_Template_button_click_44_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.saveProfile());
      });
      \u0275\u0275element(45, "i", 33);
      \u0275\u0275text(46);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(47, "div", 34)(48, "div", 35)(49, "div", 36)(50, "label");
      \u0275\u0275text(51, "First Name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(52, "input", 37);
      \u0275\u0275twoWayListener("ngModelChange", function AccountSettingsComponent_Template_input_ngModelChange_52_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.user.first_name, $event) || (ctx.user.first_name = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(53, "div", 36)(54, "label");
      \u0275\u0275text(55, "Last Name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(56, "input", 37);
      \u0275\u0275twoWayListener("ngModelChange", function AccountSettingsComponent_Template_input_ngModelChange_56_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.user.last_name, $event) || (ctx.user.last_name = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(57, "div", 35)(58, "div", 36)(59, "label");
      \u0275\u0275text(60, "Middle Name ");
      \u0275\u0275elementStart(61, "span", 38);
      \u0275\u0275text(62, "optional");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(63, "input", 37);
      \u0275\u0275twoWayListener("ngModelChange", function AccountSettingsComponent_Template_input_ngModelChange_63_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.user.middle_name, $event) || (ctx.user.middle_name = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(64, "div", 36)(65, "label");
      \u0275\u0275text(66, "Email Address ");
      \u0275\u0275elementStart(67, "span", 39);
      \u0275\u0275text(68, "read-only");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(69, "input", 40);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(70, "div", 35)(71, "div", 36)(72, "label");
      \u0275\u0275text(73, "Mobile Number");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(74, "input", 41);
      \u0275\u0275twoWayListener("ngModelChange", function AccountSettingsComponent_Template_input_ngModelChange_74_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.user.phone_number, $event) || (ctx.user.phone_number = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(75, "div", 36)(76, "label");
      \u0275\u0275text(77, "PRC License No.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(78, "input", 37);
      \u0275\u0275twoWayListener("ngModelChange", function AccountSettingsComponent_Template_input_ngModelChange_78_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.user.license_number, $event) || (ctx.user.license_number = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(79, "div", 35)(80, "div", 36)(81, "label");
      \u0275\u0275text(82, "Specialty");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(83, "input", 42);
      \u0275\u0275twoWayListener("ngModelChange", function AccountSettingsComponent_Template_input_ngModelChange_83_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.user.specialty, $event) || (ctx.user.specialty = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(84, "div", 36)(85, "label");
      \u0275\u0275text(86, "Address");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(87, "input", 43);
      \u0275\u0275twoWayListener("ngModelChange", function AccountSettingsComponent_Template_input_ngModelChange_87_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.user.address, $event) || (ctx.user.address = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(88, "div", 27)(89, "div", 28)(90, "h3");
      \u0275\u0275element(91, "i", 44);
      \u0275\u0275text(92, " Security");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(93, "div", 34)(94, "p", 45);
      \u0275\u0275text(95, "Change your login password. Use at least 8 characters.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(96, "form", 46, 1);
      \u0275\u0275listener("ngSubmit", function AccountSettingsComponent_Template_form_ngSubmit_96_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.changePassword());
      });
      \u0275\u0275elementStart(98, "div", 47)(99, "label");
      \u0275\u0275text(100, "Current Password");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(101, "input", 48);
      \u0275\u0275twoWayListener("ngModelChange", function AccountSettingsComponent_Template_input_ngModelChange_101_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.passwordData.current, $event) || (ctx.passwordData.current = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(102, "div", 47)(103, "label");
      \u0275\u0275text(104, "New Password");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(105, "input", 49);
      \u0275\u0275twoWayListener("ngModelChange", function AccountSettingsComponent_Template_input_ngModelChange_105_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.passwordData.new, $event) || (ctx.passwordData.new = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(106, "div", 47)(107, "label");
      \u0275\u0275text(108, "Confirm New Password");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(109, "input", 50);
      \u0275\u0275twoWayListener("ngModelChange", function AccountSettingsComponent_Template_input_ngModelChange_109_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.passwordData.confirm, $event) || (ctx.passwordData.confirm = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275template(110, AccountSettingsComponent_span_110_Template, 2, 0, "span", 51);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(111, "button", 52);
      \u0275\u0275element(112, "i", 53);
      \u0275\u0275text(113);
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(114, "div", 54)(115, "div", 28)(116, "h3");
      \u0275\u0275element(117, "i", 55);
      \u0275\u0275text(118, " Notification Preferences");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(119, "button", 56);
      \u0275\u0275listener("click", function AccountSettingsComponent_Template_button_click_119_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.savePreferences());
      });
      \u0275\u0275element(120, "i", 57);
      \u0275\u0275text(121, " Save ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(122, "div", 34)(123, "div", 58)(124, "div", 59);
      \u0275\u0275element(125, "i", 24);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(126, "div", 60)(127, "strong");
      \u0275\u0275text(128, "Email Notifications");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(129, "span");
      \u0275\u0275text(130, "CPD reminders, event updates, and society announcements");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(131, "label", 61)(132, "input", 62);
      \u0275\u0275twoWayListener("ngModelChange", function AccountSettingsComponent_Template_input_ngModelChange_132_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.preferences.emailNotifications, $event) || (ctx.preferences.emailNotifications = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(133, "span", 63);
      \u0275\u0275element(134, "span", 64);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(135, "div", 58)(136, "div", 65);
      \u0275\u0275element(137, "i", 55);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(138, "div", 60)(139, "strong");
      \u0275\u0275text(140, "Push Notifications");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(141, "span");
      \u0275\u0275text(142, "Real-time alerts on your browser (desktop and mobile)");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(143, "label", 61)(144, "input", 62);
      \u0275\u0275twoWayListener("ngModelChange", function AccountSettingsComponent_Template_input_ngModelChange_144_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.preferences.pushNotifications, $event) || (ctx.preferences.pushNotifications = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(145, "span", 63);
      \u0275\u0275element(146, "span", 64);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(147, "div", 58)(148, "div", 66);
      \u0275\u0275element(149, "i", 67);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(150, "div", 60)(151, "strong");
      \u0275\u0275text(152, "SMS Reminders");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(153, "span");
      \u0275\u0275text(154, "Text messages for urgent deadlines (license renewal, CPD cutoff)");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(155, "label", 61)(156, "input", 62);
      \u0275\u0275twoWayListener("ngModelChange", function AccountSettingsComponent_Template_input_ngModelChange_156_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.preferences.smsReminders, $event) || (ctx.preferences.smsReminders = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(157, "span", 63);
      \u0275\u0275element(158, "span", 64);
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(159, "div", 68)(160, "div", 69)(161, "h3");
      \u0275\u0275element(162, "i", 70);
      \u0275\u0275text(163, " Danger Zone");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(164, "div", 34)(165, "div", 71)(166, "div", 72)(167, "strong");
      \u0275\u0275text(168, "Delete Account");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(169, "span");
      \u0275\u0275text(170, "Permanently remove your account and all associated data. This cannot be undone.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(171, "button", 73);
      \u0275\u0275listener("click", function AccountSettingsComponent_Template_button_click_171_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.requestAccountDeletion());
      });
      \u0275\u0275element(172, "i", 74);
      \u0275\u0275text(173, " Delete Account ");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275template(174, AccountSettingsComponent_div_174_Template, 3, 9, "div", 75);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      const passwordForm_r5 = \u0275\u0275reference(97);
      \u0275\u0275advance(12);
      \u0275\u0275classProp("uploading", ctx.isUploadingPhoto);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.avatarUrl && !ctx.isUploadingPhoto);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.avatarUrl && !ctx.isUploadingPhoto);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isUploadingPhoto);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ctx.avatarUrl && !ctx.isUploadingPhoto && !ctx.isRemovingPhoto);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isRemovingPhoto);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.displayName || "Your Name");
      \u0275\u0275advance(4);
      \u0275\u0275property("ngIf", ctx.user.specialty);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", ctx.user.email, "");
      \u0275\u0275advance(10);
      \u0275\u0275property("ngIf", ctx.editMode);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", ctx.isSaving);
      \u0275\u0275advance();
      \u0275\u0275classProp("bi-pencil-fill", !ctx.editMode)("bi-check2", ctx.editMode);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.isSaving ? "Saving\u2026" : ctx.editMode ? "Save Changes" : "Edit Profile", " ");
      \u0275\u0275advance(6);
      \u0275\u0275twoWayProperty("ngModel", ctx.user.first_name);
      \u0275\u0275property("disabled", !ctx.editMode);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.user.last_name);
      \u0275\u0275property("disabled", !ctx.editMode);
      \u0275\u0275advance(7);
      \u0275\u0275twoWayProperty("ngModel", ctx.user.middle_name);
      \u0275\u0275property("disabled", !ctx.editMode);
      \u0275\u0275advance(6);
      \u0275\u0275property("ngModel", ctx.user.email);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.user.phone_number);
      \u0275\u0275property("disabled", !ctx.editMode);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.user.license_number);
      \u0275\u0275property("disabled", !ctx.editMode);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.user.specialty);
      \u0275\u0275property("disabled", !ctx.editMode);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.user.address);
      \u0275\u0275property("disabled", !ctx.editMode);
      \u0275\u0275advance(14);
      \u0275\u0275twoWayProperty("ngModel", ctx.passwordData.current);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.passwordData.new);
      \u0275\u0275advance(4);
      \u0275\u0275classProp("input-error", ctx.passwordData.confirm && ctx.passwordData.new !== ctx.passwordData.confirm);
      \u0275\u0275twoWayProperty("ngModel", ctx.passwordData.confirm);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.passwordData.confirm && ctx.passwordData.new !== ctx.passwordData.confirm);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", !passwordForm_r5.valid || ctx.passwordData.new !== ctx.passwordData.confirm || ctx.isChangingPassword);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", ctx.isChangingPassword ? "Updating\u2026" : "Update Password", " ");
      \u0275\u0275advance(19);
      \u0275\u0275twoWayProperty("ngModel", ctx.preferences.emailNotifications);
      \u0275\u0275advance(12);
      \u0275\u0275twoWayProperty("ngModel", ctx.preferences.pushNotifications);
      \u0275\u0275advance(12);
      \u0275\u0275twoWayProperty("ngModel", ctx.preferences.smsReminders);
      \u0275\u0275advance(18);
      \u0275\u0275property("ngIf", ctx.showToast);
    }
  }, dependencies: [CommonModule, NgIf, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, CheckboxControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MinLengthValidator, NgModel, NgForm], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #E2E8E6;\n  --text: #0F2018;\n  --text-2: #4B5C55;\n  --text-3: #7B9085;\n  --danger: #DC2626;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,.06), 0 1px 2px rgba(0,0,0,.04);\n  --shadow-md: 0 4px 12px rgba(0,0,0,.08);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.as-page[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n}\n@media (max-width: 768px) {\n  .as-page[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n@media (min-width: 1600px) {\n  .as-page[_ngcontent-%COMP%] {\n    padding: 32px 48px;\n  }\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 24px;\n}\n.header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.page-icon-wrap[_ngcontent-%COMP%] {\n  width: 46px;\n  height: 46px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: var(--r);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  font-size: 20px;\n  box-shadow: var(--shadow-sm);\n  flex-shrink: 0;\n}\n.page-title[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--text);\n  margin: 0;\n  letter-spacing: -0.3px;\n}\n.page-subtitle[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-3);\n  margin: 2px 0 0;\n}\n.profile-hero[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: var(--r-xl);\n  padding: 24px 28px;\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  margin-bottom: 24px;\n  box-shadow: var(--shadow-md);\n}\n.hero-avatar-wrap[_ngcontent-%COMP%] {\n  position: relative;\n  flex-shrink: 0;\n  width: 86px;\n  height: 86px;\n}\n.hero-avatar[_ngcontent-%COMP%] {\n  width: 86px;\n  height: 86px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.18);\n  border: 3px solid rgba(255, 255, 255, 0.45);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 26px;\n  font-weight: 700;\n  color: #fff;\n  overflow: hidden;\n  transition: filter var(--t);\n  cursor: pointer;\n}\n.hero-avatar.uploading[_ngcontent-%COMP%] {\n  filter: brightness(0.55);\n}\n.avatar-img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  border-radius: 50%;\n  display: block;\n}\n.avatar-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  border-radius: 50%;\n  background: rgba(0, 0, 0, 0.52);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 3px;\n  opacity: 0;\n  transition: opacity var(--t);\n  cursor: pointer;\n  color: #fff;\n}\n.avatar-overlay[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.avatar-overlay[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 600;\n  letter-spacing: 0.5px;\n  text-transform: uppercase;\n}\n.hero-avatar-wrap[_ngcontent-%COMP%]:hover   .avatar-overlay[_ngcontent-%COMP%] {\n  opacity: 1;\n}\n.avatar-remove-btn[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 2px;\n  right: 2px;\n  width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  background: #dc2626;\n  border: 2px solid #fff;\n  color: #fff;\n  font-size: 13px;\n  font-weight: 700;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: background var(--t), transform var(--t);\n  padding: 0;\n  opacity: 0;\n}\n.avatar-remove-btn.removing[_ngcontent-%COMP%] {\n  background: rgba(0, 0, 0, 0.35);\n  cursor: default;\n  opacity: 1;\n}\n.hero-avatar-wrap[_ngcontent-%COMP%]:hover   .avatar-remove-btn[_ngcontent-%COMP%] {\n  opacity: 1;\n}\n.avatar-remove-btn[_ngcontent-%COMP%]:hover {\n  background: #b91c1c;\n  transform: scale(1.15);\n}\n.avatar-spinner[_ngcontent-%COMP%] {\n  display: inline-block;\n  width: 24px;\n  height: 24px;\n  border: 3px solid rgba(255, 255, 255, 0.3);\n  border-top-color: #fff;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.75s linear infinite;\n}\n.avatar-spinner.sm[_ngcontent-%COMP%] {\n  width: 14px;\n  height: 14px;\n  border-width: 2px;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.photo-file-input[_ngcontent-%COMP%] {\n  display: none;\n}\n.photo-hint[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.45);\n  margin: 4px 0 0;\n  letter-spacing: 0.2px;\n}\n.hero-info[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 700;\n  color: #fff;\n  margin: 0 0 4px;\n}\n.hero-role[_ngcontent-%COMP%], \n.hero-email[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: rgba(255, 255, 255, 0.75);\n  margin: 0 0 2px;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.as-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 24px;\n}\n@media (max-width: 900px) {\n  .as-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: box-shadow var(--t);\n}\n.card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.mt-24[_ngcontent-%COMP%] {\n  margin-top: 24px;\n}\n.card-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 14px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: #fff;\n}\n.card-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 700;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.card-header[_ngcontent-%COMP%]   .header-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  align-items: center;\n}\n.danger-header[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #7f1d1d,\n      #dc2626) !important;\n}\n.card-body[_ngcontent-%COMP%] {\n  padding: 20px 24px;\n}\n.section-hint[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: var(--text-3);\n  margin: 0 0 16px;\n}\n.form-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  margin-bottom: 16px;\n  flex-wrap: wrap;\n}\n.form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 140px;\n}\n.form-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-2);\n}\n.form-group[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 8px 12px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  font-size: 13px;\n  color: var(--text);\n  background: var(--card);\n  transition: var(--t);\n  box-sizing: border-box;\n}\n.form-group[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.12);\n}\n.form-group[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]:disabled {\n  background: var(--bg);\n  color: var(--text-3);\n  cursor: not-allowed;\n}\n.form-group[_ngcontent-%COMP%]   .form-control.input-error[_ngcontent-%COMP%] {\n  border-color: var(--danger);\n  box-shadow: 0 0 0 2px rgba(220, 38, 38, 0.12);\n}\n.mb-16[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n}\n.lbl-optional[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 400;\n  text-transform: none;\n  letter-spacing: 0;\n  color: var(--text-3);\n  margin-left: 4px;\n}\n.lbl-readonly[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 600;\n  background: #FEF9C3;\n  color: #854D0E;\n  border-radius: 4px;\n  padding: 1px 6px;\n  text-transform: none;\n  letter-spacing: 0;\n  margin-left: 4px;\n}\n.field-error[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--danger);\n  margin-top: 2px;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: #fff;\n  border: none;\n  padding: 7px 18px;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  box-shadow: var(--shadow-sm);\n}\n.btn-primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.btn-primary[_ngcontent-%COMP%]:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n.btn-secondary[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.18);\n  color: #fff;\n  border: 1px solid rgba(255, 255, 255, 0.3);\n  padding: 6px 14px;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n}\n.btn-secondary[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.28);\n}\n.btn-danger[_ngcontent-%COMP%] {\n  background: var(--danger);\n  color: #fff;\n  border: none;\n  padding: 7px 18px;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  white-space: nowrap;\n}\n.btn-danger[_ngcontent-%COMP%]:hover {\n  background: #b91c1c;\n  transform: translateY(-1px);\n}\n.btn-full[_ngcontent-%COMP%] {\n  width: 100%;\n  justify-content: center;\n}\n.pref-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  padding: 14px 0;\n  border-bottom: 1px solid var(--border);\n}\n.pref-item[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.pref-icon[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border-radius: var(--r);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 17px;\n  flex-shrink: 0;\n}\n.pref-icon.pref-email[_ngcontent-%COMP%] {\n  background: #DBEAFE;\n  color: #1D4ED8;\n}\n.pref-icon.pref-push[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: #D97706;\n}\n.pref-icon.pref-sms[_ngcontent-%COMP%] {\n  background: #F3E8FF;\n  color: #7C3AED;\n}\n.pref-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.pref-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text);\n  margin-bottom: 2px;\n}\n.pref-info[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-3);\n}\n.toggle[_ngcontent-%COMP%] {\n  position: relative;\n  cursor: pointer;\n  flex-shrink: 0;\n}\n.toggle[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  position: absolute;\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n.toggle-track[_ngcontent-%COMP%] {\n  display: block;\n  width: 44px;\n  height: 24px;\n  background: var(--border);\n  border-radius: 100px;\n  transition: background var(--t);\n  position: relative;\n}\n.toggle[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:checked    + .toggle-track[_ngcontent-%COMP%] {\n  background: var(--accent);\n}\n.toggle-thumb[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 3px;\n  left: 3px;\n  width: 18px;\n  height: 18px;\n  background: #fff;\n  border-radius: 50%;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);\n  transition: transform var(--t);\n}\n.toggle[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:checked    + .toggle-track[_ngcontent-%COMP%]   .toggle-thumb[_ngcontent-%COMP%] {\n  transform: translateX(20px);\n}\n.danger-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 20px;\n  flex-wrap: wrap;\n}\n.danger-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--text);\n  margin-bottom: 3px;\n}\n.danger-info[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: var(--text-3);\n}\n.as-toast[_ngcontent-%COMP%] {\n  position: fixed;\n  bottom: 28px;\n  right: 28px;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 20px;\n  border-radius: var(--r);\n  font-size: 13px;\n  font-weight: 600;\n  box-shadow: var(--shadow-md);\n  z-index: 9999;\n  animation: _ngcontent-%COMP%_slideUp 0.25s ease;\n}\n.as-toast.toast-success[_ngcontent-%COMP%] {\n  background: #16A34A;\n  color: #fff;\n}\n.as-toast.toast-danger[_ngcontent-%COMP%] {\n  background: var(--danger);\n  color: #fff;\n}\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    transform: translateY(12px);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n/*# sourceMappingURL=account-settings.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccountSettingsComponent, [{
    type: Component,
    args: [{ selector: "app-account-settings", standalone: true, imports: [CommonModule, FormsModule], template: `<div class="as-page">

  <!-- \u2500\u2500 Page Header \u2500\u2500 -->
  <div class="page-header">
    <div class="header-left">
      <div class="page-icon-wrap"><i class="bi bi-gear-fill"></i></div>
      <div>
        <h1 class="page-title">Account Settings</h1>
        <p class="page-subtitle">Manage your profile, security, and notification preferences</p>
      </div>
    </div>
  </div>

  <!-- \u2500\u2500 Profile Hero \u2500\u2500 -->
  <div class="profile-hero">

    <!-- Avatar with upload overlay -->
    <div class="hero-avatar-wrap">
      <div class="hero-avatar" [class.uploading]="isUploadingPhoto">
        <img *ngIf="avatarUrl && !isUploadingPhoto" [src]="avatarUrl" alt="Profile photo" class="avatar-img" />
        <span *ngIf="!avatarUrl && !isUploadingPhoto">{{ initials }}</span>
        <span *ngIf="isUploadingPhoto" class="avatar-spinner"></span>
      </div>

      <!-- Hover overlay -->
      <div class="avatar-overlay" (click)="triggerPhotoSelect()" title="Change photo">
        <i class="bi bi-camera-fill"></i>
        <span>Change</span>
      </div>

      <!-- Remove button (only shown when photo exists) -->
      <button class="avatar-remove-btn" *ngIf="avatarUrl && !isUploadingPhoto && !isRemovingPhoto"
              (click)="removePhoto()" title="Remove photo">
        <i class="bi bi-x"></i>
      </button>
      <span class="avatar-remove-btn removing" *ngIf="isRemovingPhoto">
        <span class="avatar-spinner sm"></span>
      </span>
    </div>

    <!-- Hidden file input -->
    <input #photoInput type="file" accept="image/jpeg,image/png,image/webp"
           class="photo-file-input" (change)="onPhotoSelected($event)" />

    <div class="hero-info">
      <h2>{{ displayName || 'Your Name' }}</h2>
      <p class="hero-role">
        <i class="bi bi-patch-check-fill"></i> PMS Member
        <span *ngIf="user.specialty"> \xB7 {{ user.specialty }}</span>
      </p>
      <p class="hero-email"><i class="bi bi-envelope-fill"></i> {{ user.email }}</p>
      <p class="photo-hint">Click the photo to update \xB7 JPG, PNG, WebP \xB7 max 5 MB</p>
    </div>

  </div>

  <!-- \u2500\u2500 Two-Column Grid \u2500\u2500 -->
  <div class="as-grid">

    <!-- Personal Information -->
    <div class="card">
      <div class="card-header">
        <h3><i class="bi bi-person-fill"></i> Personal Information</h3>
        <div class="header-actions">
          <button class="btn-secondary" *ngIf="editMode" (click)="cancelEdit()">
            <i class="bi bi-x-lg"></i> Cancel
          </button>
          <button class="btn-primary" (click)="saveProfile()" [disabled]="isSaving">
            <i class="bi" [class.bi-pencil-fill]="!editMode" [class.bi-check2]="editMode"></i>
            {{ isSaving ? 'Saving\u2026' : (editMode ? 'Save Changes' : 'Edit Profile') }}
          </button>
        </div>
      </div>
      <div class="card-body">
        <div class="form-row">
          <div class="form-group">
            <label>First Name</label>
            <input type="text" [(ngModel)]="user.first_name" [disabled]="!editMode" class="form-control">
          </div>
          <div class="form-group">
            <label>Last Name</label>
            <input type="text" [(ngModel)]="user.last_name" [disabled]="!editMode" class="form-control">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Middle Name <span class="lbl-optional">optional</span></label>
            <input type="text" [(ngModel)]="user.middle_name" [disabled]="!editMode" class="form-control">
          </div>
          <div class="form-group">
            <label>Email Address <span class="lbl-readonly">read-only</span></label>
            <input type="email" [ngModel]="user.email" disabled class="form-control">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Mobile Number</label>
            <input type="tel" [(ngModel)]="user.phone_number" [disabled]="!editMode" class="form-control" placeholder="+63 9XX XXX XXXX">
          </div>
          <div class="form-group">
            <label>PRC License No.</label>
            <input type="text" [(ngModel)]="user.license_number" [disabled]="!editMode" class="form-control">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Specialty</label>
            <input type="text" [(ngModel)]="user.specialty" [disabled]="!editMode" class="form-control" placeholder="e.g. Internal Medicine">
          </div>
          <div class="form-group">
            <label>Address</label>
            <input type="text" [(ngModel)]="user.address" [disabled]="!editMode" class="form-control" placeholder="City, Province">
          </div>
        </div>
      </div>
    </div>

    <!-- Security -->
    <div class="card">
      <div class="card-header">
        <h3><i class="bi bi-shield-lock-fill"></i> Security</h3>
      </div>
      <div class="card-body">
        <p class="section-hint">Change your login password. Use at least 8 characters.</p>
        <form (ngSubmit)="changePassword()" #passwordForm="ngForm">
          <div class="form-group mb-16">
            <label>Current Password</label>
            <input type="password" [(ngModel)]="passwordData.current" name="current" required
                   class="form-control" placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022">
          </div>
          <div class="form-group mb-16">
            <label>New Password</label>
            <input type="password" [(ngModel)]="passwordData.new" name="new" required minlength="8"
                   class="form-control" placeholder="At least 8 characters">
          </div>
          <div class="form-group mb-16">
            <label>Confirm New Password</label>
            <input type="password" [(ngModel)]="passwordData.confirm" name="confirm" required
                   class="form-control"
                   [class.input-error]="passwordData.confirm && passwordData.new !== passwordData.confirm"
                   placeholder="Repeat new password">
            <span class="field-error" *ngIf="passwordData.confirm && passwordData.new !== passwordData.confirm">
              Passwords do not match
            </span>
          </div>
          <button type="submit" class="btn-primary btn-full"
                  [disabled]="!passwordForm.valid || passwordData.new !== passwordData.confirm || isChangingPassword">
            <i class="bi bi-check2-circle"></i>
            {{ isChangingPassword ? 'Updating\u2026' : 'Update Password' }}
          </button>
        </form>
      </div>
    </div>

  </div><!-- /as-grid -->

  <!-- \u2500\u2500 Notifications \u2500\u2500 -->
  <div class="card mt-24">
    <div class="card-header">
      <h3><i class="bi bi-bell-fill"></i> Notification Preferences</h3>
      <button class="btn-primary" (click)="savePreferences()">
        <i class="bi bi-check2"></i> Save
      </button>
    </div>
    <div class="card-body">
      <div class="pref-item">
        <div class="pref-icon pref-email"><i class="bi bi-envelope-fill"></i></div>
        <div class="pref-info">
          <strong>Email Notifications</strong>
          <span>CPD reminders, event updates, and society announcements</span>
        </div>
        <label class="toggle">
          <input type="checkbox" [(ngModel)]="preferences.emailNotifications">
          <span class="toggle-track"><span class="toggle-thumb"></span></span>
        </label>
      </div>
      <div class="pref-item">
        <div class="pref-icon pref-push"><i class="bi bi-bell-fill"></i></div>
        <div class="pref-info">
          <strong>Push Notifications</strong>
          <span>Real-time alerts on your browser (desktop and mobile)</span>
        </div>
        <label class="toggle">
          <input type="checkbox" [(ngModel)]="preferences.pushNotifications">
          <span class="toggle-track"><span class="toggle-thumb"></span></span>
        </label>
      </div>
      <div class="pref-item">
        <div class="pref-icon pref-sms"><i class="bi bi-chat-dots-fill"></i></div>
        <div class="pref-info">
          <strong>SMS Reminders</strong>
          <span>Text messages for urgent deadlines (license renewal, CPD cutoff)</span>
        </div>
        <label class="toggle">
          <input type="checkbox" [(ngModel)]="preferences.smsReminders">
          <span class="toggle-track"><span class="toggle-thumb"></span></span>
        </label>
      </div>
    </div>
  </div>

  <!-- \u2500\u2500 Danger Zone \u2500\u2500 -->
  <div class="card danger-card mt-24">
    <div class="card-header danger-header">
      <h3><i class="bi bi-exclamation-triangle-fill"></i> Danger Zone</h3>
    </div>
    <div class="card-body">
      <div class="danger-row">
        <div class="danger-info">
          <strong>Delete Account</strong>
          <span>Permanently remove your account and all associated data. This cannot be undone.</span>
        </div>
        <button class="btn-danger" (click)="requestAccountDeletion()">
          <i class="bi bi-trash3"></i> Delete Account
        </button>
      </div>
    </div>
  </div>

  <!-- \u2500\u2500 Toast \u2500\u2500 -->
  <div class="as-toast" *ngIf="showToast"
       [class.toast-success]="toastType === 'success'"
       [class.toast-danger]="toastType === 'danger'">
    <i class="bi" [class.bi-check-circle-fill]="toastType === 'success'"
                  [class.bi-x-circle-fill]="toastType === 'danger'"></i>
    {{ toastMessage }}
  </div>

</div>
`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/account-settings/account-settings.component.scss */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #E2E8E6;\n  --text: #0F2018;\n  --text-2: #4B5C55;\n  --text-3: #7B9085;\n  --danger: #DC2626;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,.06), 0 1px 2px rgba(0,0,0,.04);\n  --shadow-md: 0 4px 12px rgba(0,0,0,.08);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.as-page {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n}\n@media (max-width: 768px) {\n  .as-page {\n    padding: 16px;\n  }\n}\n@media (min-width: 1600px) {\n  .as-page {\n    padding: 32px 48px;\n  }\n}\n.page-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 24px;\n}\n.header-left {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.page-icon-wrap {\n  width: 46px;\n  height: 46px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: var(--r);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  font-size: 20px;\n  box-shadow: var(--shadow-sm);\n  flex-shrink: 0;\n}\n.page-title {\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--text);\n  margin: 0;\n  letter-spacing: -0.3px;\n}\n.page-subtitle {\n  font-size: 13px;\n  color: var(--text-3);\n  margin: 2px 0 0;\n}\n.profile-hero {\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: var(--r-xl);\n  padding: 24px 28px;\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  margin-bottom: 24px;\n  box-shadow: var(--shadow-md);\n}\n.hero-avatar-wrap {\n  position: relative;\n  flex-shrink: 0;\n  width: 86px;\n  height: 86px;\n}\n.hero-avatar {\n  width: 86px;\n  height: 86px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.18);\n  border: 3px solid rgba(255, 255, 255, 0.45);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 26px;\n  font-weight: 700;\n  color: #fff;\n  overflow: hidden;\n  transition: filter var(--t);\n  cursor: pointer;\n}\n.hero-avatar.uploading {\n  filter: brightness(0.55);\n}\n.avatar-img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  border-radius: 50%;\n  display: block;\n}\n.avatar-overlay {\n  position: absolute;\n  inset: 0;\n  border-radius: 50%;\n  background: rgba(0, 0, 0, 0.52);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 3px;\n  opacity: 0;\n  transition: opacity var(--t);\n  cursor: pointer;\n  color: #fff;\n}\n.avatar-overlay i {\n  font-size: 18px;\n}\n.avatar-overlay span {\n  font-size: 10px;\n  font-weight: 600;\n  letter-spacing: 0.5px;\n  text-transform: uppercase;\n}\n.hero-avatar-wrap:hover .avatar-overlay {\n  opacity: 1;\n}\n.avatar-remove-btn {\n  position: absolute;\n  top: 2px;\n  right: 2px;\n  width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  background: #dc2626;\n  border: 2px solid #fff;\n  color: #fff;\n  font-size: 13px;\n  font-weight: 700;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: background var(--t), transform var(--t);\n  padding: 0;\n  opacity: 0;\n}\n.avatar-remove-btn.removing {\n  background: rgba(0, 0, 0, 0.35);\n  cursor: default;\n  opacity: 1;\n}\n.hero-avatar-wrap:hover .avatar-remove-btn {\n  opacity: 1;\n}\n.avatar-remove-btn:hover {\n  background: #b91c1c;\n  transform: scale(1.15);\n}\n.avatar-spinner {\n  display: inline-block;\n  width: 24px;\n  height: 24px;\n  border: 3px solid rgba(255, 255, 255, 0.3);\n  border-top-color: #fff;\n  border-radius: 50%;\n  animation: spin 0.75s linear infinite;\n}\n.avatar-spinner.sm {\n  width: 14px;\n  height: 14px;\n  border-width: 2px;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.photo-file-input {\n  display: none;\n}\n.photo-hint {\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.45);\n  margin: 4px 0 0;\n  letter-spacing: 0.2px;\n}\n.hero-info h2 {\n  font-size: 20px;\n  font-weight: 700;\n  color: #fff;\n  margin: 0 0 4px;\n}\n.hero-role,\n.hero-email {\n  font-size: 13px;\n  color: rgba(255, 255, 255, 0.75);\n  margin: 0 0 2px;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.as-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 24px;\n}\n@media (max-width: 900px) {\n  .as-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: box-shadow var(--t);\n}\n.card:hover {\n  box-shadow: var(--shadow-md);\n}\n.mt-24 {\n  margin-top: 24px;\n}\n.card-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 14px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: #fff;\n}\n.card-header h3 {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 700;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.card-header .header-actions {\n  display: flex;\n  gap: 8px;\n  align-items: center;\n}\n.danger-header {\n  background:\n    linear-gradient(\n      135deg,\n      #7f1d1d,\n      #dc2626) !important;\n}\n.card-body {\n  padding: 20px 24px;\n}\n.section-hint {\n  font-size: 12.5px;\n  color: var(--text-3);\n  margin: 0 0 16px;\n}\n.form-row {\n  display: flex;\n  gap: 16px;\n  margin-bottom: 16px;\n  flex-wrap: wrap;\n}\n.form-row .form-group {\n  flex: 1;\n  min-width: 140px;\n}\n.form-group {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n.form-group label {\n  font-size: 11px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-2);\n}\n.form-group .form-control {\n  width: 100%;\n  padding: 8px 12px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  font-size: 13px;\n  color: var(--text);\n  background: var(--card);\n  transition: var(--t);\n  box-sizing: border-box;\n}\n.form-group .form-control:focus {\n  outline: none;\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.12);\n}\n.form-group .form-control:disabled {\n  background: var(--bg);\n  color: var(--text-3);\n  cursor: not-allowed;\n}\n.form-group .form-control.input-error {\n  border-color: var(--danger);\n  box-shadow: 0 0 0 2px rgba(220, 38, 38, 0.12);\n}\n.mb-16 {\n  margin-bottom: 16px;\n}\n.lbl-optional {\n  font-size: 10px;\n  font-weight: 400;\n  text-transform: none;\n  letter-spacing: 0;\n  color: var(--text-3);\n  margin-left: 4px;\n}\n.lbl-readonly {\n  font-size: 10px;\n  font-weight: 600;\n  background: #FEF9C3;\n  color: #854D0E;\n  border-radius: 4px;\n  padding: 1px 6px;\n  text-transform: none;\n  letter-spacing: 0;\n  margin-left: 4px;\n}\n.field-error {\n  font-size: 11px;\n  color: var(--danger);\n  margin-top: 2px;\n}\n.btn-primary {\n  background: var(--primary);\n  color: #fff;\n  border: none;\n  padding: 7px 18px;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  box-shadow: var(--shadow-sm);\n}\n.btn-primary:hover:not(:disabled) {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.btn-primary:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n.btn-secondary {\n  background: rgba(255, 255, 255, 0.18);\n  color: #fff;\n  border: 1px solid rgba(255, 255, 255, 0.3);\n  padding: 6px 14px;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n}\n.btn-secondary:hover {\n  background: rgba(255, 255, 255, 0.28);\n}\n.btn-danger {\n  background: var(--danger);\n  color: #fff;\n  border: none;\n  padding: 7px 18px;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  white-space: nowrap;\n}\n.btn-danger:hover {\n  background: #b91c1c;\n  transform: translateY(-1px);\n}\n.btn-full {\n  width: 100%;\n  justify-content: center;\n}\n.pref-item {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  padding: 14px 0;\n  border-bottom: 1px solid var(--border);\n}\n.pref-item:last-child {\n  border-bottom: none;\n}\n.pref-icon {\n  width: 40px;\n  height: 40px;\n  border-radius: var(--r);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 17px;\n  flex-shrink: 0;\n}\n.pref-icon.pref-email {\n  background: #DBEAFE;\n  color: #1D4ED8;\n}\n.pref-icon.pref-push {\n  background: #FEF3C7;\n  color: #D97706;\n}\n.pref-icon.pref-sms {\n  background: #F3E8FF;\n  color: #7C3AED;\n}\n.pref-info {\n  flex: 1;\n}\n.pref-info strong {\n  display: block;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text);\n  margin-bottom: 2px;\n}\n.pref-info span {\n  font-size: 12px;\n  color: var(--text-3);\n}\n.toggle {\n  position: relative;\n  cursor: pointer;\n  flex-shrink: 0;\n}\n.toggle input {\n  position: absolute;\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n.toggle-track {\n  display: block;\n  width: 44px;\n  height: 24px;\n  background: var(--border);\n  border-radius: 100px;\n  transition: background var(--t);\n  position: relative;\n}\n.toggle input:checked + .toggle-track {\n  background: var(--accent);\n}\n.toggle-thumb {\n  position: absolute;\n  top: 3px;\n  left: 3px;\n  width: 18px;\n  height: 18px;\n  background: #fff;\n  border-radius: 50%;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);\n  transition: transform var(--t);\n}\n.toggle input:checked + .toggle-track .toggle-thumb {\n  transform: translateX(20px);\n}\n.danger-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 20px;\n  flex-wrap: wrap;\n}\n.danger-info strong {\n  display: block;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--text);\n  margin-bottom: 3px;\n}\n.danger-info span {\n  font-size: 12.5px;\n  color: var(--text-3);\n}\n.as-toast {\n  position: fixed;\n  bottom: 28px;\n  right: 28px;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 20px;\n  border-radius: var(--r);\n  font-size: 13px;\n  font-weight: 600;\n  box-shadow: var(--shadow-md);\n  z-index: 9999;\n  animation: slideUp 0.25s ease;\n}\n.as-toast.toast-success {\n  background: #16A34A;\n  color: #fff;\n}\n.as-toast.toast-danger {\n  background: var(--danger);\n  color: #fff;\n}\n@keyframes slideUp {\n  from {\n    transform: translateY(12px);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n/*# sourceMappingURL=account-settings.component.css.map */\n'] }]
  }], () => [{ type: Router }, { type: ProfileService }, { type: AuthService }], { photoInput: [{
    type: ViewChild,
    args: ["photoInput"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AccountSettingsComponent, { className: "AccountSettingsComponent", filePath: "app/pages/account-settings/account-settings.component.ts", lineNumber: 16 });
})();
export {
  AccountSettingsComponent
};
//# sourceMappingURL=chunk-M4NLJAYI.js.map
