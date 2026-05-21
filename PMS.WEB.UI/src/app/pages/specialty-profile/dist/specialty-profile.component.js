"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.SpecialtyProfileComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var forms_1 = require("@angular/forms");
var SpecialtyProfileComponent = /** @class */ (function () {
    function SpecialtyProfileComponent() {
        this.editMode = false;
        this.showToast = false;
        this.toastMessage = '';
        this.specialties = [
            'Internal Medicine', 'Cardiology', 'Pediatrics', 'Surgery', 'OB-GYN',
            'Ophthalmology', 'Dermatology', 'Neurology', 'Orthopedics', 'Psychiatry',
            'Radiology', 'Anesthesiology', 'Family Medicine', 'Emergency Medicine',
            'Infectious Disease', 'Endocrinology', 'Nephrology', 'Pulmonology',
            'Rheumatology', 'Oncology', 'Urology', 'ENT', 'Pathology'
        ];
        this.profile = {
            specialty: 'Internal Medicine',
            subSpecialty: 'Endocrinology',
            specialtyIcon: '🫀',
            prcLicense: '0-12345',
            boardCertYear: '2016',
            boardExam: 'Nov 2016',
            licenseExpiry: 'Dec 31, 2025',
            licenseExpiryRaw: '2025-12-31',
            trainingInstitution: 'University of Santo Tomas Hospital',
            isVerified: true,
            cpdEarned: 45,
            licenseRenewalFeePaid: false,
            goodStanding: true,
            yearsInPractice: 8,
            medicalSchool: 'University of the Philippines College of Medicine',
            residency: 'UST Hospital - Internal Medicine',
            hospitalAffiliations: ['St. Luke’s Medical Center', 'The Medical City', 'UST Hospital'],
            languages: ['English', 'Filipino', 'Cebuano'],
            consultationModes: ['In-Person', 'Telehealth'],
            memberships: [
                { name: 'Philippine College of Physicians', role: 'Fellow', icon: '🎖️', active: true },
                { name: 'Philippine Society of Endocrinology', role: 'Member', icon: '🔬', active: true },
                { name: 'American Association of Clinical Endocrinologists', role: 'Member', icon: '🌎', active: false }
            ],
            fellowships: [
                { name: 'Fellow, Philippine College of Physicians', organization: 'PCP', year: '2018', icon: '🎖️', isActive: true },
                { name: 'Fellow, Philippine Society of Endocrinology', organization: 'PSEM', year: '2020', icon: '🔬', isActive: true },
                { name: 'ACLS Certification', organization: 'Philippine Heart Association', year: '2024', icon: '❤️', isActive: true }
            ],
            clinicalInterests: [
                'Diabetes Management', 'Thyroid Disorders', 'Metabolic Syndrome',
                'Hypertension', 'Lipid Disorders', 'Osteoporosis'
            ]
        };
        this.specialtyDistribution = [
            { name: 'Internal Medicine', icon: '🫀', count: 65, percentage: 65, isYours: true },
            { name: 'Cardiology', icon: '❤️', count: 38, percentage: 38, isYours: false },
            { name: 'Surgery', icon: '🔪', count: 52, percentage: 52, isYours: false },
            { name: 'Pediatrics', icon: '👶', count: 47, percentage: 47, isYours: false },
            { name: 'OB-GYN', icon: '🤱', count: 34, percentage: 34, isYours: false },
            { name: 'Ophthalmology', icon: '👁️', count: 22, percentage: 22, isYours: false },
            { name: 'Dermatology', icon: '🧴', count: 18, percentage: 18, isYours: false }
        ];
        this.cpdRequired = 50;
    }
    Object.defineProperty(SpecialtyProfileComponent.prototype, "licenseDaysLeft", {
        get: function () {
            var today = new Date();
            var expiry = new Date(this.profile.licenseExpiry);
            var diff = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 3600 * 24));
            return diff;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(SpecialtyProfileComponent.prototype, "remainingCpdForRenewal", {
        get: function () {
            return Math.max(0, this.cpdRequired - this.profile.cpdEarned);
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(SpecialtyProfileComponent.prototype, "cpdProgressPercent", {
        get: function () {
            return Math.min(100, (this.profile.cpdEarned / this.cpdRequired) * 100);
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(SpecialtyProfileComponent.prototype, "isEligibleForRenewal", {
        get: function () {
            return this.remainingCpdForRenewal === 0 && this.profile.licenseRenewalFeePaid && this.profile.goodStanding;
        },
        enumerable: false,
        configurable: true
    });
    SpecialtyProfileComponent.prototype.toggleEditMode = function () {
        if (this.editMode) {
            // Save changes: update licenseExpiry from raw value
            if (this.profile.licenseExpiryRaw) {
                var date = new Date(this.profile.licenseExpiryRaw);
                this.profile.licenseExpiry = date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
            }
            this.showToastMessage('Profile updated successfully');
        }
        this.editMode = !this.editMode;
    };
    SpecialtyProfileComponent.prototype.requestRenewal = function () {
        if (this.isEligibleForRenewal) {
            this.showToastMessage('Redirecting to renewal payment gateway...');
            // In real app, navigate or open modal
        }
        else {
            this.showToastMessage('Complete all requirements first (CPD, fee, good standing).');
        }
    };
    SpecialtyProfileComponent.prototype.toggleFeePaid = function () {
        this.profile.licenseRenewalFeePaid = !this.profile.licenseRenewalFeePaid;
    };
    SpecialtyProfileComponent.prototype.editExperience = function () {
        this.showToastMessage('Full experience editor coming soon.');
    };
    SpecialtyProfileComponent.prototype.addFellowship = function () {
        this.profile.fellowships.push({ name: 'New Fellowship', organization: '', year: new Date().getFullYear().toString(), icon: '🏆', isActive: true });
    };
    SpecialtyProfileComponent.prototype.removeFellowship = function (index) {
        this.profile.fellowships.splice(index, 1);
    };
    SpecialtyProfileComponent.prototype.addMembership = function () {
        this.profile.memberships.push({ name: 'New Organization', role: 'Member', icon: '🏛️', active: true });
    };
    SpecialtyProfileComponent.prototype.removeMembership = function (index) {
        this.profile.memberships.splice(index, 1);
    };
    SpecialtyProfileComponent.prototype.addInterest = function () {
        var newInterest = prompt('Enter clinical interest:');
        if (newInterest)
            this.profile.clinicalInterests.push(newInterest);
    };
    SpecialtyProfileComponent.prototype.syncLinkedIn = function () {
        this.showToastMessage('Specialty synced to LinkedIn successfully!');
    };
    SpecialtyProfileComponent.prototype.showToastMessage = function (msg) {
        var _this = this;
        this.toastMessage = msg;
        this.showToast = true;
        setTimeout(function () { _this.showToast = false; }, 3000);
    };
    SpecialtyProfileComponent = __decorate([
        core_1.Component({
            selector: 'app-specialty-profile',
            standalone: true,
            imports: [common_1.CommonModule, forms_1.FormsModule],
            templateUrl: './specialty-profile.component.html',
            styleUrls: ['./specialty-profile.component.scss']
        })
    ], SpecialtyProfileComponent);
    return SpecialtyProfileComponent;
}());
exports.SpecialtyProfileComponent = SpecialtyProfileComponent;
