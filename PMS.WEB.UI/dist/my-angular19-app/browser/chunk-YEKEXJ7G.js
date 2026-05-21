import "./chunk-YP43Q66R.js";

// src/app/pages/pages.routes.ts
var PAGES_ROUTES = [
  {
    path: "",
    redirectTo: "dashboard",
    pathMatch: "full"
  },
  // OVERVIEW
  { path: "dashboard", loadComponent: () => import("./chunk-ASA2QFUA.js").then((m) => m.DashboardComponent) },
  { path: "announcement", loadComponent: () => import("./chunk-2BFCAAAY.js").then((m) => m.AnnouncementsComponent) },
  // MEMBER PROFILE
  { path: "member-profile", loadComponent: () => import("./chunk-UELZCH57.js").then((m) => m.MemberProfileComponent) },
  { path: "membership", loadComponent: () => import("./chunk-LVEJDANB.js").then((m) => m.MembershipCardComponent) },
  { path: "account-settings", loadComponent: () => import("./chunk-M4NLJAYI.js").then((m) => m.AccountSettingsComponent) },
  // PROFESSIONAL
  { path: "track", loadComponent: () => import("./chunk-WUSYHYXG.js").then((m) => m.ProfessionalTrackComponent) },
  { path: "specialty", loadComponent: () => import("./chunk-25ATFWGZ.js").then((m) => m.SpecialtyProfileComponent) },
  { path: "upload", loadComponent: () => import("./chunk-MW2XSIOB.js").then((m) => m.DocumentUploadComponent) },
  // EVENTS & CPD
  { path: "certificates", loadComponent: () => import("./chunk-MFBBGGIN.js").then((m) => m.EventCertificatesComponent) },
  // CPD Hub — single entry point with ?tab= query param
  { path: "cpd", loadComponent: () => import("./chunk-JW5IKMCJ.js").then((m) => m.CpdHubComponent) },
  { path: "cpd/history/:id", loadComponent: () => import("./chunk-Z57LP5IU.js").then((m) => m.CpdActivityDetailComponent) },
  { path: "events", loadComponent: () => import("./chunk-BDJGSJYG.js").then((m) => m.EventsComponent) },
  { path: "events/:id", loadComponent: () => import("./chunk-V5Q2EQH5.js").then((m) => m.EventDetailComponent) },
  { path: "checkin", loadComponent: () => import("./chunk-MX7PNHJM.js").then((m) => m.EventCheckInComponent) },
  { path: "survey", loadComponent: () => import("./chunk-MSCYPQSH.js").then((m) => m.ModuleSurveyComponent) },
  // PAYMENTS
  { path: "pay-dues", loadComponent: () => import("./chunk-M7GUKZKD.js").then((m) => m.PayDuesComponent) },
  // REPUTATION
  { path: "reputation", loadComponent: () => import("./chunk-CR5DU72G.js").then((m) => m.ReputationComponent) },
  // OPERATIONS
  { path: "voting", loadComponent: () => import("./chunk-3G4YMHYQ.js").then((m) => m.VotingComponent) },
  { path: "accounting", loadComponent: () => import("./chunk-SXRJODBB.js").then((m) => m.AccountingComponent) },
  // Missions Hub — single entry point with ?tab= query param
  { path: "missions", loadComponent: () => import("./chunk-ZQLYO2Q6.js").then((m) => m.MissionsHubComponent) },
  // ABOUT PMS (static info pages — linked from footer)
  { path: "about", loadComponent: () => import("./chunk-55I7V5QU.js").then((m) => m.AboutSocietyComponent) },
  { path: "board", loadComponent: () => import("./chunk-ADUYY2QU.js").then((m) => m.BoardDirectorsComponent) },
  { path: "benefits", loadComponent: () => import("./chunk-43HXXVTL.js").then((m) => m.MembershipBenefitsComponent) },
  { path: "cpd-guidelines", loadComponent: () => import("./chunk-MHGRHFJM.js").then((m) => m.CpdGuidelinesComponent) },
  { path: "privacy", loadComponent: () => import("./chunk-HKRK4NME.js").then((m) => m.PrivacyPolicyComponent) }
];
export {
  PAGES_ROUTES
};
//# sourceMappingURL=chunk-YEKEXJ7G.js.map
