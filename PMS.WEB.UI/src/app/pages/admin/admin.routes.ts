import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

  {
    path: 'dashboard',
    loadComponent: () => import('../admin/dashboard/dashboard').then(m => m.DashboardComponent)
  },
  {
    path: 'members',
    loadComponent: () => import('../admin/members/members').then(m => m.MembersComponent)
  },
  {
    path: 'members/:id',
    loadComponent: () => import('../admin/members/member-detail/member-detail.component').then(m => m.MemberDetailComponent)
  },

  /* ── Announcements ── */
  {
    path: 'announcements',
    loadComponent: () => import('../admin/announcements/announcements').then(m => m.AnnouncementsComponent)
  },
  {
    path: 'announcements/new',
    loadComponent: () => import('../admin/announcements/announcement-form/announcement-form.component').then(m => m.AnnouncementFormComponent)
  },
  {
    path: 'announcements/:id/edit',
    loadComponent: () => import('../admin/announcements/announcement-form/announcement-form.component').then(m => m.AnnouncementFormComponent)
  },

  /* ── Missions ── */
  {
    path: 'missions',
    loadComponent: () => import('../admin/missions/missions').then(m => m.MissionsComponent)
  },
  {
    path: 'missions/new',
    loadComponent: () => import('../admin/missions/mission-form/mission-form.component').then(m => m.MissionFormComponent)
  },
  {
    path: 'missions/:id/edit',
    loadComponent: () => import('../admin/missions/mission-form/mission-form.component').then(m => m.MissionFormComponent)
  },

  /* ── Events ── */
  {
    path: 'events',
    loadComponent: () => import('../admin/events/events').then(m => m.EventsComponent)
  },
  {
    path: 'events/new',
    loadComponent: () => import('../admin/events/event-form/event-form.component').then(m => m.EventFormComponent)
  },
  {
    path: 'events/:id/edit',
    loadComponent: () => import('../admin/events/event-form/event-form.component').then(m => m.EventFormComponent)
  },

  {
    path: 'cpd-requests',
    loadComponent: () => import('../admin/cpd-requests/cpd-requests').then(m => m.CpdRequestsComponent)
  },
  {
    path: 'cpd-requests/:id',
    loadComponent: () => import('../admin/cpd-requests/cpd-request-detail/cpd-request-detail.component').then(m => m.CpdRequestDetailComponent)
  },
  {
    path: 'certificates',
    loadComponent: () => import('../admin/certificates/certificates').then(m => m.CertificatesComponent)
  },
  {
    path: 'accounting',
    loadComponent: () => import('../admin/accounting/accounting').then(m => m.AccountingComponent)
  },
  /* ── Elections ── */
  {
    path: 'elections',
    loadComponent: () => import('../admin/elections/elections').then(m => m.ElectionsComponent)
  },
  {
    path: 'elections/new',
    loadComponent: () => import('../admin/elections/election-form/election-form.component').then(m => m.ElectionFormComponent)
  },
  {
    path: 'elections/:id/edit',
    loadComponent: () => import('../admin/elections/election-form/election-form.component').then(m => m.ElectionFormComponent)
  },
  /* ── Surveys ── */
  {
    path: 'surveys',
    loadComponent: () => import('../admin/survey/survey').then(m => m.AdminSurveyComponent)
  },
  {
    path: 'surveys/new',
    loadComponent: () => import('../admin/survey/survey-form/survey-form.component').then(m => m.SurveyFormComponent)
  },
  {
    path: 'surveys/:id',
    loadComponent: () => import('../admin/survey/survey-results/survey-results.component').then(m => m.SurveyResultsComponent)
  },
  {
    // Innovation 2: Digital Membership ID Verification
    path: 'member-verify',
    loadComponent: () => import('./member-verify/member-verify.component').then(m => m.MemberVerifyComponent)
  },
  {
    path: 'member-verify/scan-history',
    loadComponent: () => import('./scan-history/scan-history.component').then(m => m.ScanHistoryComponent)
  },
  {
    path: 'digital-id',
    loadComponent: () => import('./digital-id/digital-id.component').then(m => m.AdminDigitalIdComponent)
  }
];