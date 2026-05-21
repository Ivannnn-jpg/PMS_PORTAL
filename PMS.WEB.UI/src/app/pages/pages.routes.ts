import { Routes } from "@angular/router";

export const PAGES_ROUTES: Routes = [
    {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
    },

    // OVERVIEW
    { path: 'dashboard', loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent) },
    { path: 'announcement', loadComponent: () => import('./announcement/announcement.component').then(m => m.AnnouncementsComponent) },

    // MEMBER PROFILE
    { path: 'member-profile', loadComponent: () => import('./member-profile/member-profile.component').then(m => m.MemberProfileComponent) },
    { path: 'membership', loadComponent: () => import('./membership-card/membership-card.component').then(m => m.MembershipCardComponent) },
    { path: 'account-settings', loadComponent: () => import('./account-settings/account-settings.component').then(m => m.AccountSettingsComponent) },

    // PROFESSIONAL
    { path: 'track', loadComponent: () => import('./professional-track/professional-track.component').then(m => m.ProfessionalTrackComponent) },
    { path: 'specialty', loadComponent: () => import('./specialty-profile/specialty-profile.component').then(m => m.SpecialtyProfileComponent) },
    { path: 'upload', loadComponent: () => import('./document-upload/document-upload.component').then(m => m.DocumentUploadComponent) },

    // EVENTS & CPD
    { path: 'certificates', loadComponent: () => import('./event-certificates/event-certificates.component').then(m => m.EventCertificatesComponent) },
    // CPD Hub — single entry point with ?tab= query param
    { path: 'cpd', loadComponent: () => import('./cpd-hub/cpd-hub.component').then(m => m.CpdHubComponent) },
    { path: 'cpd/history/:id', loadComponent: () => import('./cpd-activity-history/cpd-activity-detail/cpd-activity-detail.component').then(m => m.CpdActivityDetailComponent) },
    { path: 'events', loadComponent: () => import('./events/events.component').then(m => m.EventsComponent) },
    { path: 'events/:id', loadComponent: () => import('./event-detail/event-detail.component').then(m => m.EventDetailComponent) },
    { path: 'checkin', loadComponent: () => import('./event-checkin/event-checkin.component').then(m => m.EventCheckInComponent) },
    { path: 'survey', loadComponent: () => import('./module-survey/module-survey.component').then(m => m.ModuleSurveyComponent) },

    // PAYMENTS
    { path: 'pay-dues', loadComponent: () => import('./pay-dues/pay-dues.component').then(m => m.PayDuesComponent) },

    // REPUTATION
    { path: 'reputation', loadComponent: () => import('./reputation/reputation.component').then(m => m.ReputationComponent) },

    // OPERATIONS
    { path: 'voting', loadComponent: () => import('./voting/voting.component').then(m => m.VotingComponent) },
    { path: 'accounting', loadComponent: () => import('./accounting/accounting.component').then(m => m.AccountingComponent) },
    // Missions Hub — single entry point with ?tab= query param
    { path: 'missions', loadComponent: () => import('./missions-hub/missions-hub.component').then(m => m.MissionsHubComponent) },

    // ABOUT PMS (static info pages — linked from footer)
    { path: 'about',          loadComponent: () => import('./about-society/about-society.component').then(m => m.AboutSocietyComponent) },
    { path: 'board',          loadComponent: () => import('./board-directors/board-directors.component').then(m => m.BoardDirectorsComponent) },
    { path: 'benefits',       loadComponent: () => import('./membership-benefits/membership-benefits.component').then(m => m.MembershipBenefitsComponent) },
    { path: 'cpd-guidelines', loadComponent: () => import('./cpd-guidelines/cpd-guidelines.component').then(m => m.CpdGuidelinesComponent) },
    { path: 'privacy',        loadComponent: () => import('./privacy-policy/privacy-policy.component').then(m => m.PrivacyPolicyComponent) },
];