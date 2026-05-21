"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.ProfessionalTrackComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var forms_1 = require("@angular/forms");
var ProfessionalTrackComponent = /** @class */ (function () {
    function ProfessionalTrackComponent() {
        // Track selection
        this.selectedTrack = 'clinical';
        this.trackOptions = [
            { value: 'clinical', label: '👨‍⚕️ Clinical Track' },
            { value: 'research', label: '🔬 Research Track' },
            { value: 'academic', label: '📚 Academic Track' },
            { value: 'leadership', label: '🏛️ Leadership Track' }
        ];
        // Tabs (Overview, CPD, Certifications, Personal Growth)
        this.tabs = [
            { id: 'overview', label: 'Overview' },
            { id: 'cpd', label: 'CPD Activities' },
            { id: 'certifications', label: 'Certifications' },
            { id: 'personal', label: 'Personal Growth' }
        ];
        this.activeTab = 'overview';
        // Overview Data
        this.trackMilestones = [];
        this.competencies = [];
        this.upcomingDeadlines = [];
        // CPD Data
        this.cpdActivities = [];
        this.cpdSearch = '';
        this.cpdCategoryFilter = 'all';
        this.cpdCategories = ['all', 'workshop', 'conference', 'online'];
        // Certification Data
        this.certifications = [];
        // Personal Growth Data (constant across tracks)
        this.careerPath = [
            { title: 'Junior Resident', year: '2023', current: false },
            { title: 'Senior Resident', year: '2024', current: true },
            { title: 'Chief Resident', year: '2025', current: false },
            { title: 'Fellow', year: '2026', current: false },
            { title: 'Consultant', year: '2028', current: false }
        ];
        this.skillGaps = [
            { name: 'Advanced ECG Interpretation', status: 'in-progress', progress: 40, note: 'Enrolled in online course' },
            { name: 'Pediatric Emergencies', status: 'pending', progress: 0, note: 'Workshop available next month' },
            { name: 'Quality Improvement', status: 'completed', progress: 100, note: 'Completed hospital QI project' }
        ];
        this.personalRecommendations = [
            { icon: '📘', title: 'Complete ACLS Recertification', description: 'Expiring in 3 months — book now' },
            { icon: '🎤', title: 'Submit Abstract to APMC 2025', description: 'Deadline: June 30 — share your case study' },
            { icon: '🤝', title: 'Join Mentorship Program', description: 'Get paired with a senior consultant' }
        ];
        // Computed stats
        this.totalMilestones = 0;
        this.completedMilestones = 0;
        this.pendingActivities = 0;
        this.cpdEarned = 0;
        this.cpdRequired = 120;
        this.completionRate = 0;
        this.loadDataForTrack(this.selectedTrack);
    }
    ProfessionalTrackComponent.prototype.onTrackChange = function () {
        this.loadDataForTrack(this.selectedTrack);
    };
    ProfessionalTrackComponent.prototype.loadDataForTrack = function (track) {
        // Reset track-specific arrays
        if (track === 'clinical') {
            this.trackMilestones = [
                { step: 1, title: 'Internship Completion', description: 'Complete 12-month rotating internship', date: new Date(2023, 5, 30), completed: true },
                { step: 2, title: 'Residency Entry', description: 'Enroll in accredited residency program', date: new Date(2023, 8, 1), completed: true },
                { step: 3, title: 'Board Exam Eligibility', description: 'Complete required clinical hours', date: new Date(2024, 2, 15), completed: false },
                { step: 4, title: 'Specialty Certification', description: 'Pass specialty board exams', date: new Date(2024, 10, 1), completed: false }
            ];
            this.competencies = [
                { name: 'Patient Management', status: 'completed', progress: 100 },
                { name: 'Diagnostic Procedures', status: 'completed', progress: 100 },
                { name: 'Surgical Skills', status: 'in-progress', progress: 65 },
                { name: 'Emergency Response', status: 'in-progress', progress: 40 },
                { name: 'Research Methodology', status: 'pending', progress: 0 }
            ];
            this.cpdActivities = [
                { id: 1, title: 'Advanced Cardiac Life Support', organizer: 'AHA', points: 15, icon: '🫀', status: 'completed', category: 'workshop' },
                { id: 2, title: 'Annual Medical Convention 2024', organizer: 'PMA', points: 30, icon: '🏥', status: 'approved', category: 'conference' },
                { id: 3, title: 'Ethics in Clinical Practice', organizer: 'Online MedEd', points: 10, icon: '📜', status: 'pending', category: 'online' },
                { id: 4, title: 'Ultrasound Workshop', organizer: 'Sonography Society', points: 20, icon: '🩺', status: 'pending', category: 'workshop' }
            ];
            this.certifications = [
                { name: 'Basic Life Support', issuer: 'AHA', dateIssued: new Date(2023, 1, 10), expiryDate: new Date(2025, 1, 10) },
                { name: 'ACLS Provider', issuer: 'AHA', dateIssued: new Date(2023, 6, 20), expiryDate: new Date(2025, 6, 20) }
            ];
        }
        else if (track === 'research') {
            this.trackMilestones = [
                { step: 1, title: 'Good Clinical Practice', description: 'Complete GCP certification', date: new Date(2023, 10, 1), completed: true },
                { step: 2, title: 'First Author Publication', description: 'Publish in peer-reviewed journal', date: new Date(2024, 3, 15), completed: false },
                { step: 3, title: 'Grant Proposal', description: 'Submit research grant', date: new Date(2024, 8, 30), completed: false }
            ];
            this.competencies = [
                { name: 'Study Design', status: 'completed', progress: 100 },
                { name: 'Data Analysis', status: 'in-progress', progress: 70 },
                { name: 'Bioethics', status: 'completed', progress: 100 },
                { name: 'Scientific Writing', status: 'in-progress', progress: 50 }
            ];
            this.cpdActivities = [
                { id: 5, title: 'Systematic Review Methods', organizer: 'Cochrane', points: 25, icon: '📊', status: 'completed', category: 'online' },
                { id: 6, title: 'SPSS Advanced Workshop', organizer: 'IBM', points: 18, icon: '📈', status: 'pending', category: 'workshop' }
            ];
            this.certifications = [
                { name: 'GCP Certificate', issuer: 'NIDA', dateIssued: new Date(2023, 9, 5) }
            ];
        }
        else if (track === 'academic') {
            this.trackMilestones = [
                { step: 1, title: 'Teaching Certificate', description: 'Complete medical education course', date: new Date(2023, 12, 1), completed: true },
                { step: 2, title: 'Curriculum Design', description: 'Develop a module for residents', date: new Date(2024, 4, 1), completed: false },
                { step: 3, title: 'Professor Eligibility', description: 'Pass academic board interview', date: new Date(2025, 1, 1), completed: false }
            ];
            this.competencies = [
                { name: 'Lecture Delivery', status: 'completed', progress: 100 },
                { name: 'Assessment Design', status: 'in-progress', progress: 60 },
                { name: 'Mentorship', status: 'in-progress', progress: 40 }
            ];
            this.cpdActivities = [
                { id: 7, title: 'Medical Education Symposium', organizer: 'PAEMS', points: 20, icon: '🎓', status: 'completed', category: 'conference' },
                { id: 8, title: 'E-Learning Tools Workshop', organizer: 'EdTech Hub', points: 12, icon: '💻', status: 'pending', category: 'workshop' }
            ];
            this.certifications = [
                { name: 'Certificate in Health Professions Education', issuer: 'University', dateIssued: new Date(2023, 8, 15), expiryDate: new Date(2028, 8, 15) }
            ];
        }
        else if (track === 'leadership') {
            this.trackMilestones = [
                { step: 1, title: 'Leadership Essentials', description: 'Complete hospital management course', date: new Date(2024, 1, 1), completed: true },
                { step: 2, title: 'Committee Chair', description: 'Lead a departmental committee for 1 year', date: new Date(2024, 6, 1), completed: false },
                { step: 3, title: 'Executive MBA', description: 'Enroll in healthcare leadership program', date: new Date(2025, 8, 1), completed: false }
            ];
            this.competencies = [
                { name: 'Strategic Planning', status: 'completed', progress: 100 },
                { name: 'Financial Management', status: 'in-progress', progress: 55 },
                { name: 'Conflict Resolution', status: 'pending', progress: 10 }
            ];
            this.cpdActivities = [
                { id: 9, title: 'Healthcare Leadership Summit', organizer: 'ACHE', points: 28, icon: '🏆', status: 'approved', category: 'conference' },
                { id: 10, title: 'Change Management Workshop', organizer: 'Kotter', points: 15, icon: '🔄', status: 'pending', category: 'workshop' }
            ];
            this.certifications = [
                { name: 'Certified Physician Executive', issuer: 'CPE', dateIssued: new Date(2024, 2, 10), expiryDate: new Date(2029, 2, 10) }
            ];
        }
        this.updateStats();
    };
    ProfessionalTrackComponent.prototype.updateStats = function () {
        this.totalMilestones = this.trackMilestones.length;
        this.completedMilestones = this.trackMilestones.filter(function (m) { return m.completed; }).length;
        this.completionRate = this.totalMilestones ? Math.round((this.completedMilestones / this.totalMilestones) * 100) : 0;
        this.pendingActivities = this.cpdActivities.filter(function (a) { return a.status === 'pending'; }).length;
        this.cpdEarned = this.cpdActivities
            .filter(function (a) { return a.status === 'completed' || a.status === 'approved'; })
            .reduce(function (sum, a) { return sum + a.points; }, 0);
        // Generic upcoming deadlines (can be customized per track if needed)
        this.upcomingDeadlines = [
            { title: 'Board Exam Registration', description: 'Specialty board application deadline', daysLeft: 14 },
            { title: 'CPD Compliance', description: 'Submit CPD units for current cycle', daysLeft: 45 },
            { title: 'Fellowship Application', description: 'Submit documents for fellowship program', daysLeft: 60 }
        ];
    };
    Object.defineProperty(ProfessionalTrackComponent.prototype, "filteredCpdActivities", {
        get: function () {
            var _this = this;
            var filtered = this.cpdActivities;
            if (this.cpdSearch) {
                filtered = filtered.filter(function (a) { return a.title.toLowerCase().includes(_this.cpdSearch.toLowerCase()); });
            }
            if (this.cpdCategoryFilter !== 'all') {
                filtered = filtered.filter(function (a) { return a.category === _this.cpdCategoryFilter; });
            }
            return filtered;
        },
        enumerable: false,
        configurable: true
    });
    ProfessionalTrackComponent.prototype.submitActivity = function (activity) {
        // Simulate API call – mark as approved
        activity.status = 'approved';
        this.updateStats();
        alert("Activity \"" + activity.title + "\" submitted for approval.");
    };
    ProfessionalTrackComponent.prototype.takeAction = function (rec) {
        alert("Action started: " + rec.title);
    };
    ProfessionalTrackComponent = __decorate([
        core_1.Component({
            selector: 'app-professional-track',
            standalone: true,
            imports: [common_1.CommonModule, forms_1.FormsModule],
            templateUrl: './professional-track.component.html',
            styleUrls: ['./professional-track.component.scss']
        })
    ], ProfessionalTrackComponent);
    return ProfessionalTrackComponent;
}());
exports.ProfessionalTrackComponent = ProfessionalTrackComponent;
