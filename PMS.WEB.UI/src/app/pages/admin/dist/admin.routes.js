"use strict";
exports.__esModule = true;
exports.ADMIN_ROUTES = void 0;
exports.ADMIN_ROUTES = [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    {
        path: 'dashboard',
        loadComponent: function () { return Promise.resolve().then(function () { return require('../admin/dashboard/dashboard'); }).then(function (m) { return m.DashboardComponent; }); }
    },
    {
        path: 'members',
        loadComponent: function () { return Promise.resolve().then(function () { return require('../admin/members/members'); }).then(function (m) { return m.MembersComponent; }); }
    },
    {
        path: 'announcements',
        loadComponent: function () { return Promise.resolve().then(function () { return require('../admin/announcements/announcements'); }).then(function (m) { return m.AnnouncementsComponent; }); }
    },
    {
        path: 'missions',
        loadComponent: function () { return Promise.resolve().then(function () { return require('../admin/missions/missions'); }).then(function (m) { return m.MissionsComponent; }); }
    },
    {
        path: 'cpd-requests',
        loadComponent: function () { return Promise.resolve().then(function () { return require('../admin/cpd-requests/cpd-requests'); }).then(function (m) { return m.CpdRequestsComponent; }); }
    },
    {
        path: 'certificates',
        loadComponent: function () { return Promise.resolve().then(function () { return require('../admin/certificates/certificates'); }).then(function (m) { return m.CertificatesComponent; }); }
    },
    {
        path: 'accounting',
        loadComponent: function () { return Promise.resolve().then(function () { return require('../admin/accounting/accounting'); }).then(function (m) { return m.AccountingComponent; }); }
    },
    {
        path: 'elections',
        loadComponent: function () { return Promise.resolve().then(function () { return require('../admin/elections/elections'); }).then(function (m) { return m.ElectionsComponent; }); }
    },
    {
        path: 'events',
        loadComponent: function () { return Promise.resolve().then(function () { return require('../admin/events/events'); }).then(function (m) { return m.EventsComponent; }); }
    },
    {
        path: 'document-upload',
        loadComponent: function () { return Promise.resolve().then(function () { return require('../admin/document-upload/document-upload'); }).then(function (m) { return m.DocumentUploadComponent; }); }
    }
];
