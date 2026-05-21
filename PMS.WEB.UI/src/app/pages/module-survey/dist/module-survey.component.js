"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.ModuleSurveyComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var forms_1 = require("@angular/forms");
var ModuleSurveyComponent = /** @class */ (function () {
    function ModuleSurveyComponent() {
        this.activeTab = 'available';
        this.availableSurveys = [
            {
                id: 1,
                title: 'CPD Event Feedback: Cardiology Update 2025',
                description: 'Please rate the quality of speakers, venue, and overall learning experience.',
                type: 'CPD Feedback',
                typeClass: 'cpd',
                dueDate: '2025-03-15',
                duration: 5,
                questionsCount: 5,
                questions: [
                    { text: 'How would you rate the overall quality of the event?', type: 'rating' },
                    { text: 'Were the learning objectives clearly stated?', type: 'likert' },
                    { text: 'What topics would you like to see in future events?', type: 'text' },
                    { text: 'How likely are you to recommend this event to a colleague?', type: 'rating' },
                    { text: 'Please provide any additional comments.', type: 'text' }
                ]
            },
            {
                id: 2,
                title: 'PMS Annual Satisfaction Survey 2025',
                description: 'Help us improve society services, CPD tracking, and member benefits.',
                type: 'General Survey',
                typeClass: 'general',
                dueDate: '2025-04-30',
                duration: 10,
                questionsCount: 8,
                questions: [
                    { text: 'How satisfied are you with the PMS Portal?', type: 'rating' },
                    { text: 'What feature do you find most useful?', type: 'choice', options: ['CPD Tracker', 'Certificates', 'Event Registration', 'Membership ID'] },
                    { text: 'How responsive is the society to your inquiries?', type: 'likert' },
                    { text: 'Would you recommend PMS to other doctors?', type: 'choice', options: ['Yes', 'No', 'Maybe'] },
                    { text: 'Suggestions for improvement', type: 'text' }
                ]
            },
            {
                id: 3,
                title: 'Medical Mission Impact Survey',
                description: 'Share your experience volunteering in recent medical missions.',
                type: 'Event Feedback',
                typeClass: 'event',
                dueDate: '2025-05-10',
                duration: 7,
                questionsCount: 6,
                questions: [
                    { text: 'How well organized was the mission?', type: 'rating' },
                    { text: 'Were the facilities adequate?', type: 'likert' },
                    { text: 'What additional services would you recommend?', type: 'text' },
                    { text: 'Would you volunteer again?', type: 'choice', options: ['Definitely', 'Probably', 'Not sure', 'No'] },
                    { text: 'Any feedback for the mission committee?', type: 'text' }
                ]
            }
        ];
        this.completedSurveys = [
            { id: 101, title: 'CPD Event Feedback: ACLS Refresher', completedDate: '2024-11-20', rating: 5 },
            { id: 102, title: 'Annual Member Satisfaction 2024', completedDate: '2024-10-05', rating: 4 },
            { id: 103, title: 'Medical Mission – Floridablanca', completedDate: '2024-12-10', rating: 5 }
        ];
        this.selectedSurvey = null;
        this.answers = [];
        this.submitted = false;
        this.toastMessage = '';
        this.toastType = 'success';
    }
    Object.defineProperty(ModuleSurveyComponent.prototype, "isSurveyComplete", {
        get: function () {
            var _this = this;
            if (!this.selectedSurvey)
                return false;
            return this.selectedSurvey.questions.every(function (_, idx) { return _this.answers[idx] && _this.answers[idx].trim() !== ''; });
        },
        enumerable: false,
        configurable: true
    });
    ModuleSurveyComponent.prototype.openSurvey = function (survey) {
        this.selectedSurvey = survey;
        this.answers = new Array(survey.questions.length).fill('');
        this.submitted = false;
    };
    ModuleSurveyComponent.prototype.closeSurvey = function () {
        if (confirm('Cancel survey? Your progress will be lost.')) {
            this.selectedSurvey = null;
            this.answers = [];
        }
    };
    ModuleSurveyComponent.prototype.submitSurvey = function () {
        var _this = this;
        if (!this.isSurveyComplete) {
            this.showToast('Please answer all questions before submitting.', 'error');
            return;
        }
        // In real app, send answers to backend
        console.log('Survey answers:', this.answers);
        this.showToast('Survey submitted successfully! You will receive a CPD certificate.', 'success');
        this.selectedSurvey = null;
        this.submitted = true;
        // Remove from available, add to completed (mock)
        var completed = this.availableSurveys.findIndex(function (s) { var _a; return s.id === ((_a = _this.selectedSurvey) === null || _a === void 0 ? void 0 : _a.id); });
        if (completed !== -1) {
            var survey = this.availableSurveys[completed];
            this.completedSurveys.unshift({
                id: survey.id,
                title: survey.title,
                completedDate: new Date().toISOString().slice(0, 10),
                rating: 4 // mock
            });
            this.availableSurveys.splice(completed, 1);
        }
        this.answers = [];
    };
    ModuleSurveyComponent.prototype.viewCertificate = function (survey) {
        alert("Generating certificate for: " + survey.title);
    };
    ModuleSurveyComponent.prototype.showToast = function (msg, type) {
        var _this = this;
        this.toastMessage = msg;
        this.toastType = type;
        setTimeout(function () { _this.toastMessage = ''; }, 3000);
    };
    ModuleSurveyComponent = __decorate([
        core_1.Component({
            selector: 'app-module-survey',
            standalone: true,
            imports: [common_1.CommonModule, forms_1.FormsModule],
            templateUrl: './module-survey.component.html',
            styleUrls: ['./module-survey.component.scss']
        })
    ], ModuleSurveyComponent);
    return ModuleSurveyComponent;
}());
exports.ModuleSurveyComponent = ModuleSurveyComponent;
