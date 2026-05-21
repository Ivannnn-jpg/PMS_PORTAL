"use strict";
exports.__esModule = true;
exports.PAGES_ROUTES = void 0;
exports.PAGES_ROUTES = [
    {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
    },
    // OVERVIEW
    {
        path: 'dashboard',
        loadComponent: function () { return Promise.resolve().then(function () { return require('../../dashboard/dashboard.component'); }).then(function (m) { return m.DashboardComponent; }); }
    },
    {
        path: 'announcement',
        loadComponent: function () { return Promise.resolve().then(function () { return require('../../announcement/announcement.component'); }).then(function (m) { return m.AnnouncementsComponent; }); }
    },
    // MEMBER PROFILE
    {
        path: 'member-spotlight',
        loadComponent: function () { return Promise.resolve().then(function () { return require('../../member-spotlight/member-spotlight.component'); }).then(function (m) { return m.MemberSpotlightComponent; }); }
    },
    // (create these if not yet existing)
    {
        path: 'membershipid',
        loadComponent: function () { return Promise.resolve().then(function () { return require('../../membershipid/membershipid.component'); }).then(function (m) { return m.MembershipidComponent; }); }
    },
    // PROFESSIONAL
    {
        path: 'track',
        loadComponent: function () { return Promise.resolve().then(function () { return require('../../professional-track/professional-track.component'); }).then(function (m) { return m.ProfessionalTrackComponent; }); }
    },
    {
        path: 'specialty',
        loadComponent: function () { return Promise.resolve().then(function () { return require('../../specialty-profile/specialty-profile.component'); }).then(function (m) { return m.SpecialtyProfileComponent; }); }
    },
    {
        path: 'upload',
        loadComponent: function () { return Promise.resolve().then(function () { return require('../../document-upload/document-upload.component'); }).then(function (m) { return m.DocumentUploadComponent; }); }
    },
    // EVENTS & CPD
    {
        path: 'certificates',
        loadComponent: function () { return Promise.resolve().then(function () { return require('../../event-certificates/event-certificates.component'); }).then(function (m) { return m.EventCertificatesComponent; }); }
    },
    {
        path: 'cpd',
        loadComponent: function () { return Promise.resolve().then(function () { return require('../../cpd-tracking/cpd-tracking.component'); }).then(function (m) { return m.CpdTrackingComponent; }); }
    },
    {
        path: 'events',
        loadComponent: function () { return Promise.resolve().then(function () { return require('../../events/events.component'); }).then(function (m) { return m.EventsComponent; }); }
    },
    {
        path: 'survey',
        loadComponent: function () { return Promise.resolve().then(function () { return require('../../module-survey/module-survey.component'); }).then(function (m) { return m.ModuleSurveyComponent; }); }
    },
    // OPERATIONS
    {
        path: 'voting',
        loadComponent: function () { return Promise.resolve().then(function () { return require('../voting.component'); }).then(function (m) { return m.VotingComponent; }); }
    },
    {
        path: 'accounting',
        loadComponent: function () { return Promise.resolve().then(function () { return require('../../accounting/accounting.component'); }).then(function (m) { return m.AccountingComponent; }); }
    },
    {
        path: 'missions',
        loadComponent: function () { return Promise.resolve().then(function () { return require('../../medical-mission/medical-mission.component'); }).then(function (m) { return m.MedicalMissionComponent; }); }
    },
    {
        path: 'voluntary',
        loadComponent: function () { return Promise.resolve().then(function () { return require('../../voluntary-activities/voluntary-activities.component'); }).then(function (m) { return m.VoluntaryActivitiesComponent; }); }
    },
];
