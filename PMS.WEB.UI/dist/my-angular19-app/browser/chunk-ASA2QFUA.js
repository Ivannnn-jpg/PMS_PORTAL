import {
  EventsService
} from "./chunk-422OS4MA.js";
import {
  CpdService
} from "./chunk-Z2OVFSE7.js";
import {
  ElectionService
} from "./chunk-BPOXTTNP.js";
import {
  ProfileService
} from "./chunk-5EU7PDWZ.js";
import "./chunk-RLOKVC3F.js";
import {
  AnnouncementService
} from "./chunk-ALJKJEPI.js";
import {
  RouterLink,
  RouterModule
} from "./chunk-P42OOR57.js";
import {
  ToastService
} from "./chunk-2GDKL3VX.js";
import "./chunk-ISJUEPJY.js";
import "./chunk-OZNHZY64.js";
import {
  CommonModule,
  Component,
  DatePipe,
  NgForOf,
  NgIf,
  catchError,
  forkJoin,
  of,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-NHDL425O.js";
import "./chunk-YP43Q66R.js";

// src/app/pages/dashboard/dashboard.component.ts
function DashboardComponent_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 89);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.profile.license_number);
  }
}
function DashboardComponent_div_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 90)(1, "div", 91);
    \u0275\u0275element(2, "i", 92);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 93)(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 94);
    \u0275\u0275text(10, "Vote Now ");
    \u0275\u0275element(11, "i", 95);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("Active Election: ", ctx_r0.activeElection.title, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Cast your vote now \u2014 ends ", \u0275\u0275pipeBind2(8, 2, ctx_r0.activeElection.end_date, "MMM d, y"), "");
  }
}
function DashboardComponent_div_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 96);
    \u0275\u0275element(1, "i", 97);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "You have voted in ");
    \u0275\u0275elementStart(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, ". Results will be announced after the election closes.");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.activeElection.title);
  }
}
function DashboardComponent_div_115_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 98);
    \u0275\u0275text(1, "Loading activities\u2026");
    \u0275\u0275elementEnd();
  }
}
function DashboardComponent_div_116_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 99);
    \u0275\u0275text(1, " No CPD activities recorded yet. ");
    \u0275\u0275elementEnd();
  }
}
function DashboardComponent_div_118_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 100)(1, "div", 101)(2, "h4");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 102);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const activity_r2 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(activity_r2.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", activity_r2.location, " \xB7 ", \u0275\u0275pipeBind2(6, 4, activity_r2.date_attended, "mediumDate"), "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("+", activity_r2.cpd_units, " units");
  }
}
function DashboardComponent_div_128_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 98);
    \u0275\u0275text(1, "Loading events\u2026");
    \u0275\u0275elementEnd();
  }
}
function DashboardComponent_div_129_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 99);
    \u0275\u0275text(1, " No upcoming events at this time. ");
    \u0275\u0275elementEnd();
  }
}
function DashboardComponent_div_131_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 103)(1, "div", 104)(2, "span", 105);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 106);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 107)(7, "h4");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const event_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.formatEventDate(event_r3.event_date).month);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.formatEventDate(event_r3.event_date).day);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(event_r3.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(event_r3.location);
  }
}
function DashboardComponent_p_151_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 108);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.cpdRemaining, " more units needed for compliance. ");
  }
}
function DashboardComponent_p_152_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 109);
    \u0275\u0275text(1, " \u2705 Requirement met! ");
    \u0275\u0275elementEnd();
  }
}
function DashboardComponent_div_204_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 110)(1, "span", 111);
    \u0275\u0275text(2, "\u{1F4C4}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 112)(4, "h4");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 113);
    \u0275\u0275listener("click", function DashboardComponent_div_204_Template_button_click_8_listener() {
      const cert_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.downloadCert(cert_r5));
    });
    \u0275\u0275text(9, "\u2B07\uFE0F");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const cert_r5 = ctx.$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(cert_r5.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Issued: ", cert_r5.date, "");
  }
}
function DashboardComponent_div_214_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 98);
    \u0275\u0275text(1, "Loading\u2026");
    \u0275\u0275elementEnd();
  }
}
function DashboardComponent_div_215_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 99);
    \u0275\u0275text(1, " No announcements right now. ");
    \u0275\u0275elementEnd();
  }
}
function DashboardComponent_div_217_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 114)(1, "div", 115);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 116)(4, "h4");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 117)(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ann_r6 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classMap(ann_r6.priority);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.getAnnouncementIcon(ann_r6.priority), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ann_r6.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ann_r6.preview);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ann_r6.date);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ann_r6.author);
  }
}
var DashboardComponent = class _DashboardComponent {
  profileService;
  announcementService;
  eventsService;
  cpdService;
  electionService;
  toast;
  profile = null;
  recentActivities = [];
  upcomingEvents = [];
  announcements = [];
  cpdRecord = null;
  required = 45;
  activeElection = null;
  isLoadingElection = true;
  // Static member enrichment data
  memberSince = 2017;
  membershipId = "PMS-2017-0047";
  specialty = "Internal Medicine";
  surveysCompleted = 3;
  missionsJoined = 5;
  recentCertificates = [
    { name: "Certificate of Membership 2025", date: "2025-01-15" },
    { name: "CPD Compliance 2024", date: "2024-12-10" },
    { name: "ACLS Completion Certificate", date: "2024-11-05" }
  ];
  isLoadingCpd = true;
  isLoadingEvents = true;
  isLoadingAnnouncements = true;
  daysLeft;
  renewalDueDate;
  renewalDays;
  constructor(profileService, announcementService, eventsService, cpdService, electionService, toast) {
    this.profileService = profileService;
    this.announcementService = announcementService;
    this.eventsService = eventsService;
    this.cpdService = cpdService;
    this.electionService = electionService;
    this.toast = toast;
    const expiry = new Date(2026, 11, 31);
    const today = /* @__PURE__ */ new Date();
    this.daysLeft = Math.ceil((expiry.getTime() - today.getTime()) / (1e3 * 3600 * 24));
    const due = new Date(2026, 5, 30);
    this.renewalDueDate = due.toDateString();
    this.renewalDays = Math.ceil((due.getTime() - today.getTime()) / (1e3 * 3600 * 24));
  }
  ngOnInit() {
    this.profileService.profile$.subscribe((p) => this.profile = p);
    if (!this.profileService.snapshot) {
      this.profileService.load().subscribe();
    }
    this.electionService.getActive().pipe(catchError(() => of({ success: false, data: null }))).subscribe({
      next: (res) => {
        this.activeElection = res.data;
        this.isLoadingElection = false;
      },
      error: () => {
        this.isLoadingElection = false;
      }
    });
    this.announcementService.getActive().subscribe({
      next: (res) => {
        this.announcements = res.data.slice(0, 5);
        this.isLoadingAnnouncements = false;
      },
      error: () => {
        this.isLoadingAnnouncements = false;
      }
    });
    this.eventsService.getAll({ status: "upcoming", limit: 5 }).subscribe({
      next: (res) => {
        this.upcomingEvents = (res.data ?? res).slice(0, 5);
        this.isLoadingEvents = false;
      },
      error: () => {
        this.isLoadingEvents = false;
      }
    });
    forkJoin({
      record: this.cpdService.getMyRecord(),
      participation: this.cpdService.getMyParticipation(),
      requirements: this.cpdService.getRequirements()
    }).subscribe({
      next: ({ record, participation, requirements }) => {
        this.cpdRecord = record.data;
        this.recentActivities = participation.data.slice(0, 4);
        const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
        const req = requirements.data.find((r) => r.year === currentYear);
        if (req)
          this.required = req.required_units;
        this.isLoadingCpd = false;
      },
      error: () => {
        this.isLoadingCpd = false;
      }
    });
  }
  get totalEarned() {
    return this.cpdRecord?.total_units ?? 0;
  }
  get cpdCompliance() {
    return Math.min(100, Math.round(this.totalEarned / this.required * 100));
  }
  get cpdRemaining() {
    return Math.max(0, this.required - this.totalEarned);
  }
  get isCompliant() {
    return this.cpdRecord?.compliance_status === "compliant";
  }
  get displayName() {
    return this.profileService.fullName(this.profile) || this.profile?.email || "Doctor";
  }
  get initials() {
    return this.profileService.initials(this.profile);
  }
  get memberStatus() {
    return this.profile?.status === "active" ? "Active Member" : "Inactive Member";
  }
  get yearsAsMember() {
    return (/* @__PURE__ */ new Date()).getFullYear() - this.memberSince;
  }
  get hasActiveElection() {
    return !!this.activeElection && !this.isLoadingElection;
  }
  getAnnouncementIcon(priority) {
    switch (priority) {
      case "urgent":
        return "\u{1F6A8}";
      case "high":
        return "\u{1F4E2}";
      case "normal":
        return "\u{1F4CC}";
      default:
        return "\u{1F4A1}";
    }
  }
  formatEventDate(dateStr) {
    const d = new Date(dateStr);
    return {
      month: d.toLocaleString("en-US", { month: "short" }).toUpperCase(),
      day: d.getDate()
    };
  }
  // ---------- Missing Methods ----------
  payDues() {
    this.toast.show("Redirecting to payment gateway...", "info");
  }
  downloadCert(cert) {
    this.toast.show(`Downloading ${cert.name}...`, "success");
  }
  static \u0275fac = function DashboardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DashboardComponent)(\u0275\u0275directiveInject(ProfileService), \u0275\u0275directiveInject(AnnouncementService), \u0275\u0275directiveInject(EventsService), \u0275\u0275directiveInject(CpdService), \u0275\u0275directiveInject(ElectionService), \u0275\u0275directiveInject(ToastService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DashboardComponent, selectors: [["app-dashboard"]], decls: 218, vars: 51, consts: [[1, "dashboard-container"], [1, "dashboard-header"], [1, "header-search"], [1, "search-icon"], ["type", "text", "placeholder", "Search members, CPD, activities...", 1, "search-input"], [1, "header-status"], [1, "status-badge", "active"], [1, "dot"], ["class", "member-id", 4, "ngIf"], [1, "avatar"], [1, "avatar-initials"], [1, "welcome-section"], [1, "welcome-content"], [1, "welcome-text"], [1, "welcome-actions"], ["routerLink", "/member/cpd", 1, "btn-primary"], ["routerLink", "/member/certificates", 1, "btn-secondary"], [1, "member-id-card"], [1, "mid-label"], [1, "mid-value"], [1, "mid-row"], [1, "mid-specialty"], [1, "mid-year"], [1, "mid-badge"], ["class", "election-banner", "routerLink", "/member/voting", 4, "ngIf"], ["class", "election-voted-banner", 4, "ngIf"], [1, "stats-grid"], [1, "stat-card"], [1, "stat-header"], [1, "stat-icon-wrap", "green"], [1, "bi", "bi-bar-chart-fill"], [1, "stat-trend"], [1, "stat-value"], [1, "stat-denom"], [1, "stat-label"], [1, "stat-progress"], [1, "progress-bar"], [1, "stat-sub"], [1, "stat-icon-wrap", "blue"], [1, "bi", "bi-award-fill"], [1, "stat-icon-wrap", "orange"], [1, "bi", "bi-calendar-check-fill"], [1, "bi", "bi-shield-check-fill"], [1, "stat-trend", "positive"], [1, "stat-value", "prc"], [1, "stat-label", "valid"], [1, "countdown"], [1, "bi", "bi-clock"], [1, "stat-card", "tenure-card"], [1, "stat-icon-wrap", "purple"], [1, "bi", "bi-person-badge-fill"], [1, "tenure-bar"], [1, "tenure-fill"], [1, "main-grid"], [1, "left-column"], [1, "card"], [1, "card-header"], [1, "header-icon"], ["routerLink", "/member/cpd-tracking", 1, "view-all"], [1, "card-body"], ["class", "loading-hint", 4, "ngIf"], ["class", "empty-hint", 4, "ngIf"], [1, "activity-list"], ["class", "activity-item", 4, "ngFor", "ngForOf"], ["routerLink", "/member/events", 1, "view-all"], [1, "upcoming-list"], ["class", "upcoming-item", 4, "ngFor", "ngForOf"], [1, "goal-tracker"], [1, "goal-info"], [1, "goal-progress"], [1, "goal-fill"], ["class", "goal-remaining", 4, "ngIf"], ["class", "goal-remaining compliant", 4, "ngIf"], [1, "right-column"], [1, "quick-actions"], ["routerLink", "/member/member-profile", 1, "action-btn"], [1, "action-btn", 3, "click"], ["routerLink", "/member/account-settings", 1, "action-btn"], [1, "renewal-status"], [1, "renewal-label"], [1, "renewal-value"], [1, "renewal-date"], [1, "btn-primary-small", 3, "click"], ["routerLink", "/member/member-profile", 1, "view-all"], [1, "certificate-list"], ["class", "cert-item", 4, "ngFor", "ngForOf"], ["routerLink", "/member/announcement", 1, "view-all"], [1, "announcements-list"], ["class", "announcement-item", 4, "ngFor", "ngForOf"], [1, "member-id"], ["routerLink", "/member/voting", 1, "election-banner"], [1, "elec-icon"], [1, "bi", "bi-ballot-fill"], [1, "elec-content"], [1, "elec-vote-btn"], [1, "bi", "bi-arrow-right"], [1, "election-voted-banner"], [1, "bi", "bi-check-circle-fill"], [1, "loading-hint"], [1, "empty-hint"], [1, "activity-item"], [1, "activity-info"], [1, "activity-units"], [1, "upcoming-item"], [1, "upcoming-date"], [1, "month"], [1, "day"], [1, "upcoming-info"], [1, "goal-remaining"], [1, "goal-remaining", "compliant"], [1, "cert-item"], [1, "cert-icon"], [1, "cert-info"], [1, "download-btn", 3, "click"], [1, "announcement-item"], [1, "announcement-badge"], [1, "announcement-content"], [1, "announcement-meta"]], template: function DashboardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
      \u0275\u0275text(4, "\u{1F50D}");
      \u0275\u0275elementEnd();
      \u0275\u0275element(5, "input", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "div", 5)(7, "span", 6);
      \u0275\u0275element(8, "span", 7);
      \u0275\u0275text(9);
      \u0275\u0275elementEnd();
      \u0275\u0275template(10, DashboardComponent_span_10_Template, 2, 1, "span", 8);
      \u0275\u0275elementStart(11, "div", 9)(12, "span", 10);
      \u0275\u0275text(13);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(14, "div", 11)(15, "div", 12)(16, "div", 13)(17, "h2");
      \u0275\u0275text(18);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "p");
      \u0275\u0275text(20, "Welcome to your PMS member dashboard. Stay up to date with your CPD, events, and membership status.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "div", 14)(22, "button", 15);
      \u0275\u0275text(23, "\u{1F4CA} View CPD Records");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "button", 16);
      \u0275\u0275text(25, "\u{1F4DC} My Certificates");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(26, "div", 17)(27, "div", 18);
      \u0275\u0275text(28, "PMS Member ID");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "div", 19);
      \u0275\u0275text(30);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "div", 20)(32, "span", 21);
      \u0275\u0275text(33);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "span", 22);
      \u0275\u0275text(35);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(36, "div", 23);
      \u0275\u0275text(37);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275template(38, DashboardComponent_div_38_Template, 12, 5, "div", 24)(39, DashboardComponent_div_39_Template, 7, 1, "div", 25);
      \u0275\u0275elementStart(40, "div", 26)(41, "div", 27)(42, "div", 28)(43, "div", 29);
      \u0275\u0275element(44, "i", 30);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(45, "span", 31);
      \u0275\u0275text(46);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(47, "div", 32);
      \u0275\u0275text(48);
      \u0275\u0275elementStart(49, "span", 33);
      \u0275\u0275text(50);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(51, "div", 34);
      \u0275\u0275text(52, "CPD Units Earned");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(53, "div", 35);
      \u0275\u0275element(54, "div", 36);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(55, "div", 37);
      \u0275\u0275text(56);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(57, "div", 27)(58, "div", 28)(59, "div", 38);
      \u0275\u0275element(60, "i", 39);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(61, "div", 32);
      \u0275\u0275text(62);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(63, "div", 34);
      \u0275\u0275text(64, "Certificates Issued");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(65, "div", 37);
      \u0275\u0275text(66, "CPD & Membership");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(67, "div", 27)(68, "div", 28)(69, "div", 40);
      \u0275\u0275element(70, "i", 41);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(71, "div", 32);
      \u0275\u0275text(72);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(73, "div", 34);
      \u0275\u0275text(74, "Missions Joined");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(75, "div", 37);
      \u0275\u0275text(76);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(77, "div", 27)(78, "div", 28)(79, "div", 29);
      \u0275\u0275element(80, "i", 42);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(81, "span", 43);
      \u0275\u0275text(82, "Valid");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(83, "div", 44);
      \u0275\u0275text(84, "PRC");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(85, "div", 45);
      \u0275\u0275text(86, "License valid until Dec 2026");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(87, "div", 46);
      \u0275\u0275element(88, "i", 47);
      \u0275\u0275text(89);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(90, "div", 48)(91, "div", 28)(92, "div", 49);
      \u0275\u0275element(93, "i", 50);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(94, "div", 32);
      \u0275\u0275text(95);
      \u0275\u0275elementStart(96, "span", 33);
      \u0275\u0275text(97, " yrs");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(98, "div", 34);
      \u0275\u0275text(99, "PMS Member");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(100, "div", 37);
      \u0275\u0275text(101);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(102, "div", 51);
      \u0275\u0275element(103, "div", 52);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(104, "div", 53)(105, "div", 54)(106, "div", 55)(107, "div", 56)(108, "h3")(109, "span", 57);
      \u0275\u0275text(110, "\u{1F4CB}");
      \u0275\u0275elementEnd();
      \u0275\u0275text(111, " CPD Activity Log");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(112, "a", 58);
      \u0275\u0275text(113, "View All \u2192");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(114, "div", 59);
      \u0275\u0275template(115, DashboardComponent_div_115_Template, 2, 0, "div", 60)(116, DashboardComponent_div_116_Template, 2, 0, "div", 61);
      \u0275\u0275elementStart(117, "div", 62);
      \u0275\u0275template(118, DashboardComponent_div_118_Template, 9, 7, "div", 63);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(119, "div", 55)(120, "div", 56)(121, "h3")(122, "span", 57);
      \u0275\u0275text(123, "\u{1F4C5}");
      \u0275\u0275elementEnd();
      \u0275\u0275text(124, " Upcoming Activities");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(125, "a", 64);
      \u0275\u0275text(126, "View All \u2192");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(127, "div", 59);
      \u0275\u0275template(128, DashboardComponent_div_128_Template, 2, 0, "div", 60)(129, DashboardComponent_div_129_Template, 2, 0, "div", 61);
      \u0275\u0275elementStart(130, "div", 65);
      \u0275\u0275template(131, DashboardComponent_div_131_Template, 11, 4, "div", 66);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(132, "div", 55)(133, "div", 56)(134, "h3")(135, "span", 57);
      \u0275\u0275text(136, "\u{1F3AF}");
      \u0275\u0275elementEnd();
      \u0275\u0275text(137, " CPD Goal Tracker");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(138, "div", 59)(139, "div", 67)(140, "div", 68)(141, "span");
      \u0275\u0275text(142, "Annual target: ");
      \u0275\u0275elementStart(143, "strong");
      \u0275\u0275text(144);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(145, "span");
      \u0275\u0275text(146, "Current: ");
      \u0275\u0275elementStart(147, "strong");
      \u0275\u0275text(148);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(149, "div", 69);
      \u0275\u0275element(150, "div", 70);
      \u0275\u0275elementEnd();
      \u0275\u0275template(151, DashboardComponent_p_151_Template, 2, 1, "p", 71)(152, DashboardComponent_p_152_Template, 2, 0, "p", 72);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(153, "div", 73)(154, "div", 55)(155, "div", 56)(156, "h3")(157, "span", 57);
      \u0275\u0275text(158, "\u26A1");
      \u0275\u0275elementEnd();
      \u0275\u0275text(159, " Quick Actions");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(160, "div", 59)(161, "div", 74)(162, "button", 75);
      \u0275\u0275text(163, "\u{1F194}");
      \u0275\u0275elementStart(164, "span");
      \u0275\u0275text(165, "Membership ID");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(166, "button", 75);
      \u0275\u0275text(167, "\u{1F4DC}");
      \u0275\u0275elementStart(168, "span");
      \u0275\u0275text(169, "My Certs");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(170, "button", 76);
      \u0275\u0275listener("click", function DashboardComponent_Template_button_click_170_listener() {
        return ctx.payDues();
      });
      \u0275\u0275text(171, "\u{1F4B0}");
      \u0275\u0275elementStart(172, "span");
      \u0275\u0275text(173, "Pay Dues");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(174, "button", 77);
      \u0275\u0275text(175, "\u2699\uFE0F");
      \u0275\u0275elementStart(176, "span");
      \u0275\u0275text(177, "Settings");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(178, "div", 55)(179, "div", 56)(180, "h3")(181, "span", 57);
      \u0275\u0275text(182, "\u{1F4C5}");
      \u0275\u0275elementEnd();
      \u0275\u0275text(183, " Membership Renewal");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(184, "div", 59)(185, "div", 78)(186, "div", 79);
      \u0275\u0275text(187, "Annual Dues");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(188, "div", 80);
      \u0275\u0275text(189, "\u20B1 2,500.00");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(190, "div", 81);
      \u0275\u0275text(191);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(192, "button", 82);
      \u0275\u0275listener("click", function DashboardComponent_Template_button_click_192_listener() {
        return ctx.payDues();
      });
      \u0275\u0275text(193, "Pay Now");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(194, "div", 55)(195, "div", 56)(196, "h3")(197, "span", 57);
      \u0275\u0275text(198, "\u{1F3C6}");
      \u0275\u0275elementEnd();
      \u0275\u0275text(199, " Recent Certificates");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(200, "a", 83);
      \u0275\u0275text(201, "All \u2192");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(202, "div", 59)(203, "div", 84);
      \u0275\u0275template(204, DashboardComponent_div_204_Template, 10, 2, "div", 85);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(205, "div", 55)(206, "div", 56)(207, "h3")(208, "span", 57);
      \u0275\u0275text(209, "\u{1F4E2}");
      \u0275\u0275elementEnd();
      \u0275\u0275text(210, " Latest Announcements");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(211, "a", 86);
      \u0275\u0275text(212, "View All \u2192");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(213, "div", 59);
      \u0275\u0275template(214, DashboardComponent_div_214_Template, 2, 0, "div", 60)(215, DashboardComponent_div_215_Template, 2, 0, "div", 61);
      \u0275\u0275elementStart(216, "div", 87);
      \u0275\u0275template(217, DashboardComponent_div_217_Template, 13, 7, "div", 88);
      \u0275\u0275elementEnd()()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(9);
      \u0275\u0275textInterpolate1(" ", ctx.memberStatus, " ");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.profile == null ? null : ctx.profile.license_number);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.initials);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1("Good day, Dr. ", ctx.displayName, "! \u{1F389}");
      \u0275\u0275advance(12);
      \u0275\u0275textInterpolate(ctx.membershipId);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.specialty);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1("Member since ", ctx.memberSince, "");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1("", ctx.yearsAsMember, "-Year Member");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.hasActiveElection && !ctx.activeElection.has_voted);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.hasActiveElection && ctx.activeElection.has_voted);
      \u0275\u0275advance(6);
      \u0275\u0275classProp("positive", ctx.isCompliant)("warn", !ctx.isCompliant);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.isCompliant ? "Compliant" : "Needs units", " ");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.totalEarned);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" / ", ctx.required, "");
      \u0275\u0275advance(4);
      \u0275\u0275styleProp("width", ctx.cpdCompliance, "%");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1("", ctx.cpdCompliance, "% of annual target");
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(ctx.recentCertificates.length);
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate(ctx.missionsJoined);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1("", ctx.surveysCompleted, " surveys completed");
      \u0275\u0275advance(11);
      \u0275\u0275classProp("warning", ctx.daysLeft <= 60);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", ctx.daysLeft, " days remaining ");
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(ctx.yearsAsMember);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate1("Since ", ctx.memberSince, "");
      \u0275\u0275advance(2);
      \u0275\u0275styleProp("width", ctx.yearsAsMember / 20 * 100, "%");
      \u0275\u0275advance(12);
      \u0275\u0275property("ngIf", ctx.isLoadingCpd);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoadingCpd && ctx.recentActivities.length === 0);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.recentActivities);
      \u0275\u0275advance(10);
      \u0275\u0275property("ngIf", ctx.isLoadingEvents);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoadingEvents && ctx.upcomingEvents.length === 0);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.upcomingEvents);
      \u0275\u0275advance(13);
      \u0275\u0275textInterpolate1("", ctx.required, " units");
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1("", ctx.totalEarned, " units");
      \u0275\u0275advance(2);
      \u0275\u0275styleProp("width", ctx.cpdCompliance, "%");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.cpdRemaining > 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.cpdRemaining === 0);
      \u0275\u0275advance(33);
      \u0275\u0275classProp("due-soon", ctx.renewalDays <= 30)("overdue", ctx.renewalDays < 0);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate1("Due: ", ctx.renewalDueDate, "");
      \u0275\u0275advance(13);
      \u0275\u0275property("ngForOf", ctx.recentCertificates);
      \u0275\u0275advance(10);
      \u0275\u0275property("ngIf", ctx.isLoadingAnnouncements);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoadingAnnouncements && ctx.announcements.length === 0);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.announcements.slice(0, 3));
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, DatePipe, RouterModule, RouterLink], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #E2E8E6;\n  --text: #0F2018;\n  --text-2: #4B5C55;\n  --text-3: #7B9085;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.dashboard-container[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n}\n@media (min-width: 1600px) {\n  .dashboard-container[_ngcontent-%COMP%] {\n    padding: 32px 48px;\n  }\n}\n@media (max-width: 1024px) {\n  .dashboard-container[_ngcontent-%COMP%] {\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 768px) {\n  .dashboard-container[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.dashboard-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 28px;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n.dashboard-header[_ngcontent-%COMP%]   .header-search[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 40px;\n  padding: 8px 16px;\n  gap: 10px;\n  width: 320px;\n  transition: var(--t);\n}\n.dashboard-header[_ngcontent-%COMP%]   .header-search[_ngcontent-%COMP%]:focus-within {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.dashboard-header[_ngcontent-%COMP%]   .header-search[_ngcontent-%COMP%]   .search-icon[_ngcontent-%COMP%] {\n  color: var(--text-3);\n  font-size: 14px;\n}\n.dashboard-header[_ngcontent-%COMP%]   .header-search[_ngcontent-%COMP%]   .search-input[_ngcontent-%COMP%] {\n  border: none;\n  background: none;\n  width: 100%;\n  outline: none;\n  font-size: 14px;\n  color: var(--text);\n}\n.dashboard-header[_ngcontent-%COMP%]   .header-search[_ngcontent-%COMP%]   .search-input[_ngcontent-%COMP%]::placeholder {\n  color: var(--text-3);\n}\n.dashboard-header[_ngcontent-%COMP%]   .header-status[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n}\n.dashboard-header[_ngcontent-%COMP%]   .header-status[_ngcontent-%COMP%]   .status-badge[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  background: var(--accent-light);\n  color: var(--primary);\n  padding: 6px 14px;\n  border-radius: 40px;\n  font-size: 13px;\n  font-weight: 500;\n}\n.dashboard-header[_ngcontent-%COMP%]   .header-status[_ngcontent-%COMP%]   .status-badge[_ngcontent-%COMP%]   .dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  background: var(--success);\n  border-radius: 50%;\n}\n.dashboard-header[_ngcontent-%COMP%]   .header-status[_ngcontent-%COMP%]   .member-id[_ngcontent-%COMP%] {\n  color: var(--text-3);\n  font-size: 13px;\n}\n.dashboard-header[_ngcontent-%COMP%]   .header-status[_ngcontent-%COMP%]   .avatar[_ngcontent-%COMP%]   .avatar-initials[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  background: var(--primary);\n  color: white;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 600;\n}\n.welcome-section[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary) 0%,\n      var(--accent) 100%);\n  border-radius: var(--r-xl);\n  padding: 28px 32px;\n  margin-bottom: 20px;\n  box-shadow: var(--shadow-md);\n  color: white;\n}\n.welcome-section[_ngcontent-%COMP%]   .welcome-content[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 24px;\n  flex-wrap: wrap;\n}\n.welcome-section[_ngcontent-%COMP%]   .welcome-text[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.welcome-section[_ngcontent-%COMP%]   .welcome-text[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 700;\n  margin: 0 0 8px;\n  color: white;\n}\n.welcome-section[_ngcontent-%COMP%]   .welcome-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.8);\n  margin: 0 0 20px;\n  font-size: 14px;\n}\n.welcome-section[_ngcontent-%COMP%]   .welcome-text[_ngcontent-%COMP%]   .welcome-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.member-id-card[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.12);\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  border-radius: var(--r-lg);\n  padding: 16px 20px;\n  min-width: 220px;\n  backdrop-filter: blur(4px);\n}\n.member-id-card[_ngcontent-%COMP%]   .mid-label[_ngcontent-%COMP%] {\n  font-size: 10px;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: rgba(255, 255, 255, 0.65);\n  margin-bottom: 6px;\n}\n.member-id-card[_ngcontent-%COMP%]   .mid-value[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 700;\n  color: white;\n  font-family: "Courier New", monospace;\n  letter-spacing: 1px;\n  margin-bottom: 10px;\n}\n.member-id-card[_ngcontent-%COMP%]   .mid-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  gap: 8px;\n  margin-bottom: 10px;\n}\n.member-id-card[_ngcontent-%COMP%]   .mid-row[_ngcontent-%COMP%]   .mid-specialty[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.8);\n  font-weight: 500;\n}\n.member-id-card[_ngcontent-%COMP%]   .mid-row[_ngcontent-%COMP%]   .mid-year[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.6);\n}\n.member-id-card[_ngcontent-%COMP%]   .mid-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  background: rgba(255, 255, 255, 0.2);\n  color: white;\n  font-size: 10px;\n  font-weight: 700;\n  padding: 3px 10px;\n  border-radius: 20px;\n  letter-spacing: 0.3px;\n}\n.election-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  background:\n    linear-gradient(\n      135deg,\n      #1e3a5f 0%,\n      #2563eb 100%);\n  border-radius: var(--r-lg);\n  padding: 16px 24px;\n  margin-bottom: 20px;\n  cursor: pointer;\n  box-shadow: var(--shadow-md);\n  transition: var(--t);\n}\n.election-banner[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-lg);\n}\n.election-banner[_ngcontent-%COMP%]   .elec-icon[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  background: rgba(255, 255, 255, 0.15);\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: white;\n  flex-shrink: 0;\n}\n.election-banner[_ngcontent-%COMP%]   .elec-content[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n}\n.election-banner[_ngcontent-%COMP%]   .elec-content[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 700;\n  color: white;\n  margin-bottom: 2px;\n}\n.election-banner[_ngcontent-%COMP%]   .elec-content[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: rgba(255, 255, 255, 0.75);\n}\n.election-banner[_ngcontent-%COMP%]   .elec-vote-btn[_ngcontent-%COMP%] {\n  background: white;\n  color: #2563eb;\n  border: none;\n  padding: 10px 20px;\n  border-radius: 10px;\n  font-weight: 700;\n  font-size: 13px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-shrink: 0;\n  transition: var(--t);\n}\n.election-banner[_ngcontent-%COMP%]   .elec-vote-btn[_ngcontent-%COMP%]:hover {\n  background: #eff6ff;\n}\n.election-voted-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  background: #f0fdf4;\n  border: 1px solid #bbf7d0;\n  border-radius: var(--r-lg);\n  padding: 14px 20px;\n  margin-bottom: 20px;\n  font-size: 14px;\n  color: #166534;\n}\n.election-voted-banner[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 20px;\n  color: var(--success);\n  flex-shrink: 0;\n}\n.stats-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(5, 1fr);\n  gap: 16px;\n  margin-bottom: 28px;\n}\n@media (max-width: 1400px) {\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, 1fr);\n  }\n}\n@media (max-width: 900px) {\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 560px) {\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.stat-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 18px 20px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.stat-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 14px;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-icon-wrap[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  border-radius: 11px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 18px;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-icon-wrap.green[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #16A34A;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-icon-wrap.blue[_ngcontent-%COMP%] {\n  background: #DBEAFE;\n  color: #2563EB;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-icon-wrap.orange[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: #D97706;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-icon-wrap.purple[_ngcontent-%COMP%] {\n  background: #EDE9FE;\n  color: #7C3AED;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-icon-wrap.red[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: #DC2626;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-trend[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 600;\n  padding: 4px 10px;\n  border-radius: 30px;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-trend.positive[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-trend.warn[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: var(--warning);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-value[_ngcontent-%COMP%] {\n  font-size: 30px;\n  font-weight: 800;\n  color: var(--text);\n  line-height: 1.2;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-value.prc[_ngcontent-%COMP%] {\n  font-size: 22px;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-value[_ngcontent-%COMP%]   .stat-denom[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 500;\n  color: var(--text-3);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-2);\n  margin: 6px 0 4px;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-label.valid[_ngcontent-%COMP%] {\n  color: var(--success);\n  font-weight: 600;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-progress[_ngcontent-%COMP%] {\n  background: var(--border);\n  border-radius: 30px;\n  height: 5px;\n  margin: 10px 0 5px;\n  overflow: hidden;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-progress[_ngcontent-%COMP%]   .progress-bar[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      var(--primary),\n      var(--accent));\n  height: 100%;\n  border-radius: 30px;\n  transition: width 0.6s ease;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-sub[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-3);\n}\n.stat-card[_ngcontent-%COMP%]   .countdown[_ngcontent-%COMP%] {\n  font-size: 12px;\n  margin-top: 10px;\n  color: var(--text-3);\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.stat-card[_ngcontent-%COMP%]   .countdown.warning[_ngcontent-%COMP%] {\n  color: var(--warning);\n  font-weight: 500;\n}\n.stat-card.tenure-card[_ngcontent-%COMP%]   .tenure-bar[_ngcontent-%COMP%] {\n  background: #EDE9FE;\n  border-radius: 30px;\n  height: 5px;\n  margin-top: 10px;\n  overflow: hidden;\n}\n.stat-card.tenure-card[_ngcontent-%COMP%]   .tenure-bar[_ngcontent-%COMP%]   .tenure-fill[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #7C3AED,\n      #A78BFA);\n  height: 100%;\n  border-radius: 30px;\n  transition: width 0.6s ease;\n}\n.main-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 380px;\n  gap: 24px;\n}\n@media (max-width: 992px) {\n  .main-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  margin-bottom: 24px;\n  overflow: hidden;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 14px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  margin: 0;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]   .header-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .view-all[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.9);\n  font-size: 12px;\n  text-decoration: none;\n  font-weight: 500;\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .view-all[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n  color: white;\n}\n.card[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%] {\n  padding: 20px;\n}\n.activity-list[_ngcontent-%COMP%]   .activity-item[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 12px 0;\n  border-bottom: 1px solid var(--border);\n}\n.activity-list[_ngcontent-%COMP%]   .activity-item[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.activity-list[_ngcontent-%COMP%]   .activity-item[_ngcontent-%COMP%]   .activity-info[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  margin: 0 0 4px;\n  color: var(--text);\n}\n.activity-list[_ngcontent-%COMP%]   .activity-item[_ngcontent-%COMP%]   .activity-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-3);\n  margin: 0;\n}\n.activity-list[_ngcontent-%COMP%]   .activity-item[_ngcontent-%COMP%]   .activity-units[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  color: var(--accent);\n  padding: 4px 10px;\n  border-radius: 30px;\n  font-size: 12px;\n  font-weight: 700;\n}\n.upcoming-list[_ngcontent-%COMP%]   .upcoming-item[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  align-items: center;\n  padding: 12px 0;\n  border-bottom: 1px solid var(--border);\n}\n.upcoming-list[_ngcontent-%COMP%]   .upcoming-item[_ngcontent-%COMP%]   .upcoming-date[_ngcontent-%COMP%] {\n  text-align: center;\n  min-width: 60px;\n  background: var(--bg);\n  border-radius: var(--r);\n  padding: 8px;\n}\n.upcoming-list[_ngcontent-%COMP%]   .upcoming-item[_ngcontent-%COMP%]   .upcoming-date[_ngcontent-%COMP%]   .month[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--primary);\n  text-transform: uppercase;\n}\n.upcoming-list[_ngcontent-%COMP%]   .upcoming-item[_ngcontent-%COMP%]   .upcoming-date[_ngcontent-%COMP%]   .day[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--text);\n}\n.upcoming-list[_ngcontent-%COMP%]   .upcoming-item[_ngcontent-%COMP%]   .upcoming-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.upcoming-list[_ngcontent-%COMP%]   .upcoming-item[_ngcontent-%COMP%]   .upcoming-info[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  margin: 0 0 4px;\n  color: var(--text);\n}\n.upcoming-list[_ngcontent-%COMP%]   .upcoming-item[_ngcontent-%COMP%]   .upcoming-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-3);\n  margin: 0;\n}\n.upcoming-list[_ngcontent-%COMP%]   .upcoming-item[_ngcontent-%COMP%]   .register-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: 1px solid var(--primary);\n  color: var(--primary);\n  padding: 6px 14px;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: var(--t);\n}\n.upcoming-list[_ngcontent-%COMP%]   .upcoming-item[_ngcontent-%COMP%]   .register-btn[_ngcontent-%COMP%]:hover {\n  background: var(--primary);\n  color: white;\n  transform: translateY(-1px);\n}\n.category-list[_ngcontent-%COMP%]   .category-item[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n}\n.category-list[_ngcontent-%COMP%]   .category-item[_ngcontent-%COMP%]   .category-info[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  font-size: 13px;\n  margin-bottom: 6px;\n}\n.category-list[_ngcontent-%COMP%]   .category-item[_ngcontent-%COMP%]   .category-info[_ngcontent-%COMP%]   .category-name[_ngcontent-%COMP%] {\n  color: var(--text-2);\n}\n.category-list[_ngcontent-%COMP%]   .category-item[_ngcontent-%COMP%]   .category-info[_ngcontent-%COMP%]   .category-units[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--primary);\n}\n.category-list[_ngcontent-%COMP%]   .category-item[_ngcontent-%COMP%]   .category-progress[_ngcontent-%COMP%] {\n  background: var(--border);\n  border-radius: 30px;\n  height: 6px;\n  overflow: hidden;\n}\n.category-list[_ngcontent-%COMP%]   .category-item[_ngcontent-%COMP%]   .category-progress[_ngcontent-%COMP%]   .progress-bar-cat[_ngcontent-%COMP%] {\n  background: var(--accent);\n  height: 100%;\n  border-radius: 30px;\n}\n.goal-tracker[_ngcontent-%COMP%]   .goal-info[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  font-size: 13px;\n  margin-bottom: 10px;\n  color: var(--text-2);\n}\n.goal-tracker[_ngcontent-%COMP%]   .goal-progress[_ngcontent-%COMP%] {\n  background: var(--border);\n  border-radius: 30px;\n  height: 8px;\n  margin-bottom: 20px;\n  overflow: hidden;\n}\n.goal-tracker[_ngcontent-%COMP%]   .goal-progress[_ngcontent-%COMP%]   .goal-fill[_ngcontent-%COMP%] {\n  background: var(--accent);\n  height: 100%;\n  border-radius: 30px;\n  transition: width 0.5s ease;\n}\n.goal-tracker[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%] {\n  margin-top: 16px;\n}\n.goal-tracker[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  margin-bottom: 16px;\n}\n.goal-tracker[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]   .timeline-dot[_ngcontent-%COMP%] {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: var(--border);\n  margin-top: 4px;\n}\n.goal-tracker[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]   .timeline-dot.completed[_ngcontent-%COMP%] {\n  background: var(--success);\n}\n.goal-tracker[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]   .timeline-content[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-3);\n  display: block;\n}\n.goal-tracker[_ngcontent-%COMP%]   .timeline[_ngcontent-%COMP%]   .timeline-item[_ngcontent-%COMP%]   .timeline-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  margin: 0;\n  font-weight: 500;\n  color: var(--text);\n}\n.quick-actions[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 12px;\n}\n.quick-actions[_ngcontent-%COMP%]   .action-btn[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  padding: 14px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  cursor: pointer;\n  transition: var(--t);\n  font-size: 20px;\n  color: var(--accent);\n}\n.quick-actions[_ngcontent-%COMP%]   .action-btn[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-2);\n}\n.quick-actions[_ngcontent-%COMP%]   .action-btn[_ngcontent-%COMP%]:hover {\n  background: var(--card);\n  border-color: var(--accent);\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-sm);\n}\n.renewal-status[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 8px;\n}\n.renewal-status.due-soon[_ngcontent-%COMP%] {\n  border-left: 3px solid var(--warning);\n}\n.renewal-status.overdue[_ngcontent-%COMP%] {\n  border-left: 3px solid var(--danger);\n}\n.renewal-status[_ngcontent-%COMP%]   .renewal-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-3);\n}\n.renewal-status[_ngcontent-%COMP%]   .renewal-value[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 800;\n  color: var(--primary);\n  margin: 8px 0;\n}\n.renewal-status[_ngcontent-%COMP%]   .renewal-date[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-2);\n  margin-bottom: 16px;\n}\n.certificate-list[_ngcontent-%COMP%]   .cert-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 0;\n  border-bottom: 1px solid var(--border);\n}\n.certificate-list[_ngcontent-%COMP%]   .cert-item[_ngcontent-%COMP%]   .cert-icon[_ngcontent-%COMP%] {\n  font-size: 28px;\n  color: var(--accent);\n}\n.certificate-list[_ngcontent-%COMP%]   .cert-item[_ngcontent-%COMP%]   .cert-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.certificate-list[_ngcontent-%COMP%]   .cert-item[_ngcontent-%COMP%]   .cert-info[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  margin: 0;\n  color: var(--text);\n}\n.certificate-list[_ngcontent-%COMP%]   .cert-item[_ngcontent-%COMP%]   .cert-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-3);\n  margin: 0;\n}\n.certificate-list[_ngcontent-%COMP%]   .cert-item[_ngcontent-%COMP%]   .download-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 18px;\n  cursor: pointer;\n  color: var(--primary);\n  transition: var(--t);\n}\n.certificate-list[_ngcontent-%COMP%]   .cert-item[_ngcontent-%COMP%]   .download-btn[_ngcontent-%COMP%]:hover {\n  transform: scale(1.1);\n}\n.announcements-list[_ngcontent-%COMP%]   .announcement-item[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  padding: 12px 0;\n  border-bottom: 1px solid var(--border);\n}\n.announcements-list[_ngcontent-%COMP%]   .announcement-item[_ngcontent-%COMP%]   .announcement-badge[_ngcontent-%COMP%] {\n  font-size: 20px;\n}\n.announcements-list[_ngcontent-%COMP%]   .announcement-item[_ngcontent-%COMP%]   .announcement-badge.high[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.announcements-list[_ngcontent-%COMP%]   .announcement-item[_ngcontent-%COMP%]   .announcement-badge.medium[_ngcontent-%COMP%] {\n  color: var(--warning);\n}\n.announcements-list[_ngcontent-%COMP%]   .announcement-item[_ngcontent-%COMP%]   .announcement-badge.low[_ngcontent-%COMP%] {\n  color: var(--info);\n}\n.announcements-list[_ngcontent-%COMP%]   .announcement-item[_ngcontent-%COMP%]   .announcement-content[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.announcements-list[_ngcontent-%COMP%]   .announcement-item[_ngcontent-%COMP%]   .announcement-content[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  margin: 0 0 4px;\n  color: var(--text);\n}\n.announcements-list[_ngcontent-%COMP%]   .announcement-item[_ngcontent-%COMP%]   .announcement-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-2);\n  margin: 0 0 6px;\n  line-height: 1.4;\n}\n.announcements-list[_ngcontent-%COMP%]   .announcement-item[_ngcontent-%COMP%]   .announcement-content[_ngcontent-%COMP%]   .announcement-meta[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  font-size: 11px;\n  color: var(--text-3);\n}\n.announcements-list[_ngcontent-%COMP%]   .announcement-item[_ngcontent-%COMP%]   .announcement-content[_ngcontent-%COMP%]   .announcement-meta[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:first-child {\n  color: var(--primary);\n}\n.recommendations-list[_ngcontent-%COMP%]   .rec-item[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n  padding: 12px 0;\n  border-bottom: 1px solid var(--border);\n}\n.recommendations-list[_ngcontent-%COMP%]   .rec-item[_ngcontent-%COMP%]   .rec-icon[_ngcontent-%COMP%] {\n  font-size: 24px;\n  color: var(--accent);\n}\n.recommendations-list[_ngcontent-%COMP%]   .rec-item[_ngcontent-%COMP%]   .rec-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.recommendations-list[_ngcontent-%COMP%]   .rec-item[_ngcontent-%COMP%]   .rec-info[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  margin: 0 0 4px;\n  color: var(--text);\n}\n.recommendations-list[_ngcontent-%COMP%]   .rec-item[_ngcontent-%COMP%]   .rec-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-3);\n  margin: 0;\n}\n.recommendations-list[_ngcontent-%COMP%]   .rec-item[_ngcontent-%COMP%]   .rec-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: 1px solid var(--primary);\n  border-radius: 20px;\n  padding: 4px 12px;\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--primary);\n  cursor: pointer;\n  transition: var(--t);\n}\n.recommendations-list[_ngcontent-%COMP%]   .rec-item[_ngcontent-%COMP%]   .rec-btn[_ngcontent-%COMP%]:hover {\n  background: var(--primary);\n  color: white;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background: white;\n  color: var(--primary);\n  border: none;\n  padding: 10px 20px;\n  border-radius: 10px;\n  font-weight: 700;\n  font-size: 13px;\n  cursor: pointer;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  box-shadow: var(--shadow-sm);\n}\n.btn-primary[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.btn-primary[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}\n.btn-primary-small[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  border: none;\n  padding: 9px 18px;\n  border-radius: 10px;\n  font-weight: 600;\n  font-size: 13px;\n  cursor: pointer;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n}\n.btn-primary-small[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.btn-primary-small[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}\n.btn-secondary[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.15);\n  border: 1px solid rgba(255, 255, 255, 0.3);\n  color: white;\n  padding: 9px 19px;\n  border-radius: 10px;\n  font-weight: 500;\n  font-size: 13px;\n  cursor: pointer;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n}\n.btn-secondary[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.25);\n}\n/*# sourceMappingURL=dashboard.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DashboardComponent, [{
    type: Component,
    args: [{ selector: "app-dashboard", standalone: true, imports: [CommonModule, RouterModule], template: `<div class="dashboard-container">
  <!-- Header -->
  <div class="dashboard-header">
    <div class="header-search">
      <span class="search-icon">\u{1F50D}</span>
      <input type="text" placeholder="Search members, CPD, activities..." class="search-input">
    </div>
    <div class="header-status">
      <span class="status-badge active">
        <span class="dot"></span> {{ memberStatus }}
      </span>
      <span class="member-id" *ngIf="profile?.license_number">{{ profile!.license_number }}</span>
      <div class="avatar">
        <span class="avatar-initials">{{ initials }}</span>
      </div>
    </div>
  </div>

  <!-- Welcome Banner -->
  <div class="welcome-section">
    <div class="welcome-content">
      <div class="welcome-text">
        <h2>Good day, Dr. {{ displayName }}! \u{1F389}</h2>
        <p>Welcome to your PMS member dashboard. Stay up to date with your CPD, events, and membership status.</p>
        <div class="welcome-actions">
          <button class="btn-primary" routerLink="/member/cpd">\u{1F4CA} View CPD Records</button>
          <button class="btn-secondary" routerLink="/member/certificates">\u{1F4DC} My Certificates</button>
        </div>
      </div>
      <div class="member-id-card">
        <div class="mid-label">PMS Member ID</div>
        <div class="mid-value">{{ membershipId }}</div>
        <div class="mid-row">
          <span class="mid-specialty">{{ specialty }}</span>
          <span class="mid-year">Member since {{ memberSince }}</span>
        </div>
        <div class="mid-badge">{{ yearsAsMember }}-Year Member</div>
      </div>
    </div>
  </div>

  <!-- Active Election Banner -->
  <div class="election-banner" *ngIf="hasActiveElection && !activeElection!.has_voted" routerLink="/member/voting">
    <div class="elec-icon"><i class="bi bi-ballot-fill"></i></div>
    <div class="elec-content">
      <strong>Active Election: {{ activeElection!.title }}</strong>
      <span>Cast your vote now \u2014 ends {{ activeElection!.end_date | date:'MMM d, y' }}</span>
    </div>
    <button class="elec-vote-btn">Vote Now <i class="bi bi-arrow-right"></i></button>
  </div>
  <div class="election-voted-banner" *ngIf="hasActiveElection && activeElection!.has_voted">
    <i class="bi bi-check-circle-fill"></i>
    <span>You have voted in <strong>{{ activeElection!.title }}</strong>. Results will be announced after the election closes.</span>
  </div>

  <!-- Stats Grid (5 cards) -->
  <div class="stats-grid">

    <!-- CPD Units -->
    <div class="stat-card">
      <div class="stat-header">
        <div class="stat-icon-wrap green"><i class="bi bi-bar-chart-fill"></i></div>
        <span class="stat-trend" [class.positive]="isCompliant" [class.warn]="!isCompliant">
          {{ isCompliant ? 'Compliant' : 'Needs units' }}
        </span>
      </div>
      <div class="stat-value">{{ totalEarned }}<span class="stat-denom"> / {{ required }}</span></div>
      <div class="stat-label">CPD Units Earned</div>
      <div class="stat-progress">
        <div class="progress-bar" [style.width.%]="cpdCompliance"></div>
      </div>
      <div class="stat-sub">{{ cpdCompliance }}% of annual target</div>
    </div>

    <!-- Certificates -->
    <div class="stat-card">
      <div class="stat-header">
        <div class="stat-icon-wrap blue"><i class="bi bi-award-fill"></i></div>
      </div>
      <div class="stat-value">{{ recentCertificates.length }}</div>
      <div class="stat-label">Certificates Issued</div>
      <div class="stat-sub">CPD &amp; Membership</div>
    </div>

    <!-- Activities -->
    <div class="stat-card">
      <div class="stat-header">
        <div class="stat-icon-wrap orange"><i class="bi bi-calendar-check-fill"></i></div>
      </div>
      <div class="stat-value">{{ missionsJoined }}</div>
      <div class="stat-label">Missions Joined</div>
      <div class="stat-sub">{{ surveysCompleted }} surveys completed</div>
    </div>

    <!-- PRC License -->
    <div class="stat-card">
      <div class="stat-header">
        <div class="stat-icon-wrap green"><i class="bi bi-shield-check-fill"></i></div>
        <span class="stat-trend positive">Valid</span>
      </div>
      <div class="stat-value prc">PRC</div>
      <div class="stat-label valid">License valid until Dec 2026</div>
      <div class="countdown" [class.warning]="daysLeft <= 60">
        <i class="bi bi-clock"></i> {{ daysLeft }} days remaining
      </div>
    </div>

    <!-- Membership Tenure -->
    <div class="stat-card tenure-card">
      <div class="stat-header">
        <div class="stat-icon-wrap purple"><i class="bi bi-person-badge-fill"></i></div>
      </div>
      <div class="stat-value">{{ yearsAsMember }}<span class="stat-denom"> yrs</span></div>
      <div class="stat-label">PMS Member</div>
      <div class="stat-sub">Since {{ memberSince }}</div>
      <div class="tenure-bar">
        <div class="tenure-fill" [style.width.%]="(yearsAsMember / 20) * 100"></div>
      </div>
    </div>

  </div>

  <!-- Main Content Grid (2 columns) -->
  <div class="main-grid">
    <!-- Left Column -->
    <div class="left-column">
      <!-- CPD Activity Log -->
      <div class="card">
        <div class="card-header">
          <h3><span class="header-icon">\u{1F4CB}</span> CPD Activity Log</h3>
          <a class="view-all" routerLink="/member/cpd-tracking">View All \u2192</a>
        </div>
        <div class="card-body">
          <div *ngIf="isLoadingCpd" class="loading-hint">Loading activities\u2026</div>
          <div *ngIf="!isLoadingCpd && recentActivities.length === 0" class="empty-hint">
            No CPD activities recorded yet.
          </div>
          <div class="activity-list">
            <div class="activity-item" *ngFor="let activity of recentActivities">
              <div class="activity-info">
                <h4>{{ activity.title }}</h4>
                <p>{{ activity.location }} \xB7 {{ activity.date_attended | date:'mediumDate' }}</p>
              </div>
              <div class="activity-units">+{{ activity.cpd_units }} units</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Upcoming Activities -->
      <div class="card">
        <div class="card-header">
          <h3><span class="header-icon">\u{1F4C5}</span> Upcoming Activities</h3>
          <a class="view-all" routerLink="/member/events">View All \u2192</a>
        </div>
        <div class="card-body">
          <div *ngIf="isLoadingEvents" class="loading-hint">Loading events\u2026</div>
          <div *ngIf="!isLoadingEvents && upcomingEvents.length === 0" class="empty-hint">
            No upcoming events at this time.
          </div>
          <div class="upcoming-list">
            <div class="upcoming-item" *ngFor="let event of upcomingEvents">
              <div class="upcoming-date">
                <span class="month">{{ formatEventDate(event.event_date).month }}</span>
                <span class="day">{{ formatEventDate(event.event_date).day }}</span>
              </div>
              <div class="upcoming-info">
                <h4>{{ event.title }}</h4>
                <p>{{ event.location }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- CPD Goal Tracker -->
      <div class="card">
        <div class="card-header">
          <h3><span class="header-icon">\u{1F3AF}</span> CPD Goal Tracker</h3>
        </div>
        <div class="card-body">
          <div class="goal-tracker">
            <div class="goal-info">
              <span>Annual target: <strong>{{ required }} units</strong></span>
              <span>Current: <strong>{{ totalEarned }} units</strong></span>
            </div>
            <div class="goal-progress">
              <div class="goal-fill" [style.width.%]="cpdCompliance"></div>
            </div>
            <p class="goal-remaining" *ngIf="cpdRemaining > 0">
              {{ cpdRemaining }} more units needed for compliance.
            </p>
            <p class="goal-remaining compliant" *ngIf="cpdRemaining === 0">
              \u2705 Requirement met!
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Right Column -->
    <div class="right-column">
      <!-- Quick Actions -->
      <div class="card">
        <div class="card-header">
          <h3><span class="header-icon">\u26A1</span> Quick Actions</h3>
        </div>
        <div class="card-body">
          <div class="quick-actions">
            <button class="action-btn" routerLink="/member/member-profile">\u{1F194}<span>Membership ID</span></button>
            <button class="action-btn" routerLink="/member/member-profile">\u{1F4DC}<span>My Certs</span></button>
            <button class="action-btn" (click)="payDues()">\u{1F4B0}<span>Pay Dues</span></button>
            <button class="action-btn" routerLink="/member/account-settings">\u2699\uFE0F<span>Settings</span></button>
          </div>
        </div>
      </div>

      <!-- Membership Renewal Status -->
      <div class="card">
        <div class="card-header">
          <h3><span class="header-icon">\u{1F4C5}</span> Membership Renewal</h3>
        </div>
        <div class="card-body">
          <div class="renewal-status" [class.due-soon]="renewalDays <= 30" [class.overdue]="renewalDays < 0">
            <div class="renewal-label">Annual Dues</div>
            <div class="renewal-value">\u20B1 2,500.00</div>
            <div class="renewal-date">Due: {{ renewalDueDate }}</div>
            <button class="btn-primary-small" (click)="payDues()">Pay Now</button>
          </div>
        </div>
      </div>

      <!-- Recent Certificates -->
      <div class="card">
        <div class="card-header">
          <h3><span class="header-icon">\u{1F3C6}</span> Recent Certificates</h3>
          <a class="view-all" routerLink="/member/member-profile">All \u2192</a>
        </div>
        <div class="card-body">
          <div class="certificate-list">
            <div class="cert-item" *ngFor="let cert of recentCertificates">
              <span class="cert-icon">\u{1F4C4}</span>
              <div class="cert-info">
                <h4>{{ cert.name }}</h4>
                <p>Issued: {{ cert.date }}</p>
              </div>
              <button class="download-btn" (click)="downloadCert(cert)">\u2B07\uFE0F</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Latest Announcements -->
      <div class="card">
        <div class="card-header">
          <h3><span class="header-icon">\u{1F4E2}</span> Latest Announcements</h3>
          <a class="view-all" routerLink="/member/announcement">View All \u2192</a>
        </div>
        <div class="card-body">
          <div *ngIf="isLoadingAnnouncements" class="loading-hint">Loading\u2026</div>
          <div *ngIf="!isLoadingAnnouncements && announcements.length === 0" class="empty-hint">
            No announcements right now.
          </div>
          <div class="announcements-list">
            <div class="announcement-item" *ngFor="let ann of announcements.slice(0,3)">
              <div class="announcement-badge" [class]="ann.priority">
                {{ getAnnouncementIcon(ann.priority) }}
              </div>
              <div class="announcement-content">
                <h4>{{ ann.title }}</h4>
                <p>{{ ann.preview }}</p>
                <div class="announcement-meta">
                  <span>{{ ann.date }}</span>
                  <span>{{ ann.author }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
`, styles: ['/* src/app/pages/dashboard/dashboard.component.scss */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #E2E8E6;\n  --text: #0F2018;\n  --text-2: #4B5C55;\n  --text-3: #7B9085;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.dashboard-container {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n}\n@media (min-width: 1600px) {\n  .dashboard-container {\n    padding: 32px 48px;\n  }\n}\n@media (max-width: 1024px) {\n  .dashboard-container {\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 768px) {\n  .dashboard-container {\n    padding: 16px;\n  }\n}\n.dashboard-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 28px;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n.dashboard-header .header-search {\n  display: flex;\n  align-items: center;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 40px;\n  padding: 8px 16px;\n  gap: 10px;\n  width: 320px;\n  transition: var(--t);\n}\n.dashboard-header .header-search:focus-within {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.dashboard-header .header-search .search-icon {\n  color: var(--text-3);\n  font-size: 14px;\n}\n.dashboard-header .header-search .search-input {\n  border: none;\n  background: none;\n  width: 100%;\n  outline: none;\n  font-size: 14px;\n  color: var(--text);\n}\n.dashboard-header .header-search .search-input::placeholder {\n  color: var(--text-3);\n}\n.dashboard-header .header-status {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n}\n.dashboard-header .header-status .status-badge {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  background: var(--accent-light);\n  color: var(--primary);\n  padding: 6px 14px;\n  border-radius: 40px;\n  font-size: 13px;\n  font-weight: 500;\n}\n.dashboard-header .header-status .status-badge .dot {\n  width: 8px;\n  height: 8px;\n  background: var(--success);\n  border-radius: 50%;\n}\n.dashboard-header .header-status .member-id {\n  color: var(--text-3);\n  font-size: 13px;\n}\n.dashboard-header .header-status .avatar .avatar-initials {\n  width: 40px;\n  height: 40px;\n  background: var(--primary);\n  color: white;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 600;\n}\n.welcome-section {\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary) 0%,\n      var(--accent) 100%);\n  border-radius: var(--r-xl);\n  padding: 28px 32px;\n  margin-bottom: 20px;\n  box-shadow: var(--shadow-md);\n  color: white;\n}\n.welcome-section .welcome-content {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 24px;\n  flex-wrap: wrap;\n}\n.welcome-section .welcome-text {\n  flex: 1;\n}\n.welcome-section .welcome-text h2 {\n  font-size: 24px;\n  font-weight: 700;\n  margin: 0 0 8px;\n  color: white;\n}\n.welcome-section .welcome-text p {\n  color: rgba(255, 255, 255, 0.8);\n  margin: 0 0 20px;\n  font-size: 14px;\n}\n.welcome-section .welcome-text .welcome-actions {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.member-id-card {\n  background: rgba(255, 255, 255, 0.12);\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  border-radius: var(--r-lg);\n  padding: 16px 20px;\n  min-width: 220px;\n  backdrop-filter: blur(4px);\n}\n.member-id-card .mid-label {\n  font-size: 10px;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: rgba(255, 255, 255, 0.65);\n  margin-bottom: 6px;\n}\n.member-id-card .mid-value {\n  font-size: 18px;\n  font-weight: 700;\n  color: white;\n  font-family: "Courier New", monospace;\n  letter-spacing: 1px;\n  margin-bottom: 10px;\n}\n.member-id-card .mid-row {\n  display: flex;\n  justify-content: space-between;\n  gap: 8px;\n  margin-bottom: 10px;\n}\n.member-id-card .mid-row .mid-specialty {\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.8);\n  font-weight: 500;\n}\n.member-id-card .mid-row .mid-year {\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.6);\n}\n.member-id-card .mid-badge {\n  display: inline-block;\n  background: rgba(255, 255, 255, 0.2);\n  color: white;\n  font-size: 10px;\n  font-weight: 700;\n  padding: 3px 10px;\n  border-radius: 20px;\n  letter-spacing: 0.3px;\n}\n.election-banner {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  background:\n    linear-gradient(\n      135deg,\n      #1e3a5f 0%,\n      #2563eb 100%);\n  border-radius: var(--r-lg);\n  padding: 16px 24px;\n  margin-bottom: 20px;\n  cursor: pointer;\n  box-shadow: var(--shadow-md);\n  transition: var(--t);\n}\n.election-banner:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-lg);\n}\n.election-banner .elec-icon {\n  width: 48px;\n  height: 48px;\n  background: rgba(255, 255, 255, 0.15);\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: white;\n  flex-shrink: 0;\n}\n.election-banner .elec-content {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n}\n.election-banner .elec-content strong {\n  font-size: 15px;\n  font-weight: 700;\n  color: white;\n  margin-bottom: 2px;\n}\n.election-banner .elec-content span {\n  font-size: 12px;\n  color: rgba(255, 255, 255, 0.75);\n}\n.election-banner .elec-vote-btn {\n  background: white;\n  color: #2563eb;\n  border: none;\n  padding: 10px 20px;\n  border-radius: 10px;\n  font-weight: 700;\n  font-size: 13px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-shrink: 0;\n  transition: var(--t);\n}\n.election-banner .elec-vote-btn:hover {\n  background: #eff6ff;\n}\n.election-voted-banner {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  background: #f0fdf4;\n  border: 1px solid #bbf7d0;\n  border-radius: var(--r-lg);\n  padding: 14px 20px;\n  margin-bottom: 20px;\n  font-size: 14px;\n  color: #166534;\n}\n.election-voted-banner i {\n  font-size: 20px;\n  color: var(--success);\n  flex-shrink: 0;\n}\n.stats-grid {\n  display: grid;\n  grid-template-columns: repeat(5, 1fr);\n  gap: 16px;\n  margin-bottom: 28px;\n}\n@media (max-width: 1400px) {\n  .stats-grid {\n    grid-template-columns: repeat(3, 1fr);\n  }\n}\n@media (max-width: 900px) {\n  .stats-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 560px) {\n  .stats-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.stat-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 18px 20px;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.stat-card:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.stat-card .stat-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 14px;\n}\n.stat-card .stat-icon-wrap {\n  width: 42px;\n  height: 42px;\n  border-radius: 11px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 18px;\n}\n.stat-card .stat-icon-wrap.green {\n  background: #DCFCE7;\n  color: #16A34A;\n}\n.stat-card .stat-icon-wrap.blue {\n  background: #DBEAFE;\n  color: #2563EB;\n}\n.stat-card .stat-icon-wrap.orange {\n  background: #FEF3C7;\n  color: #D97706;\n}\n.stat-card .stat-icon-wrap.purple {\n  background: #EDE9FE;\n  color: #7C3AED;\n}\n.stat-card .stat-icon-wrap.red {\n  background: #FEE2E2;\n  color: #DC2626;\n}\n.stat-card .stat-trend {\n  font-size: 11px;\n  font-weight: 600;\n  padding: 4px 10px;\n  border-radius: 30px;\n}\n.stat-card .stat-trend.positive {\n  background: #DCFCE7;\n  color: var(--success);\n}\n.stat-card .stat-trend.warn {\n  background: #FEF3C7;\n  color: var(--warning);\n}\n.stat-card .stat-value {\n  font-size: 30px;\n  font-weight: 800;\n  color: var(--text);\n  line-height: 1.2;\n}\n.stat-card .stat-value.prc {\n  font-size: 22px;\n}\n.stat-card .stat-value .stat-denom {\n  font-size: 15px;\n  font-weight: 500;\n  color: var(--text-3);\n}\n.stat-card .stat-label {\n  font-size: 13px;\n  color: var(--text-2);\n  margin: 6px 0 4px;\n}\n.stat-card .stat-label.valid {\n  color: var(--success);\n  font-weight: 600;\n}\n.stat-card .stat-progress {\n  background: var(--border);\n  border-radius: 30px;\n  height: 5px;\n  margin: 10px 0 5px;\n  overflow: hidden;\n}\n.stat-card .stat-progress .progress-bar {\n  background:\n    linear-gradient(\n      90deg,\n      var(--primary),\n      var(--accent));\n  height: 100%;\n  border-radius: 30px;\n  transition: width 0.6s ease;\n}\n.stat-card .stat-sub {\n  font-size: 11px;\n  color: var(--text-3);\n}\n.stat-card .countdown {\n  font-size: 12px;\n  margin-top: 10px;\n  color: var(--text-3);\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.stat-card .countdown.warning {\n  color: var(--warning);\n  font-weight: 500;\n}\n.stat-card.tenure-card .tenure-bar {\n  background: #EDE9FE;\n  border-radius: 30px;\n  height: 5px;\n  margin-top: 10px;\n  overflow: hidden;\n}\n.stat-card.tenure-card .tenure-bar .tenure-fill {\n  background:\n    linear-gradient(\n      90deg,\n      #7C3AED,\n      #A78BFA);\n  height: 100%;\n  border-radius: 30px;\n  transition: width 0.6s ease;\n}\n.main-grid {\n  display: grid;\n  grid-template-columns: 1fr 380px;\n  gap: 24px;\n}\n@media (max-width: 992px) {\n  .main-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  margin-bottom: 24px;\n  overflow: hidden;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n}\n.card:hover {\n  box-shadow: var(--shadow-md);\n}\n.card .card-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 14px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n}\n.card .card-header h3 {\n  font-size: 16px;\n  font-weight: 700;\n  margin: 0;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.card .card-header h3 .header-icon {\n  font-size: 18px;\n}\n.card .card-header .view-all {\n  color: rgba(255, 255, 255, 0.9);\n  font-size: 12px;\n  text-decoration: none;\n  font-weight: 500;\n}\n.card .card-header .view-all:hover {\n  text-decoration: underline;\n  color: white;\n}\n.card .card-body {\n  padding: 20px;\n}\n.activity-list .activity-item {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 12px 0;\n  border-bottom: 1px solid var(--border);\n}\n.activity-list .activity-item:last-child {\n  border-bottom: none;\n}\n.activity-list .activity-item .activity-info h4 {\n  font-size: 14px;\n  font-weight: 600;\n  margin: 0 0 4px;\n  color: var(--text);\n}\n.activity-list .activity-item .activity-info p {\n  font-size: 12px;\n  color: var(--text-3);\n  margin: 0;\n}\n.activity-list .activity-item .activity-units {\n  background: var(--accent-light);\n  color: var(--accent);\n  padding: 4px 10px;\n  border-radius: 30px;\n  font-size: 12px;\n  font-weight: 700;\n}\n.upcoming-list .upcoming-item {\n  display: flex;\n  gap: 16px;\n  align-items: center;\n  padding: 12px 0;\n  border-bottom: 1px solid var(--border);\n}\n.upcoming-list .upcoming-item .upcoming-date {\n  text-align: center;\n  min-width: 60px;\n  background: var(--bg);\n  border-radius: var(--r);\n  padding: 8px;\n}\n.upcoming-list .upcoming-item .upcoming-date .month {\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--primary);\n  text-transform: uppercase;\n}\n.upcoming-list .upcoming-item .upcoming-date .day {\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--text);\n}\n.upcoming-list .upcoming-item .upcoming-info {\n  flex: 1;\n}\n.upcoming-list .upcoming-item .upcoming-info h4 {\n  font-size: 14px;\n  font-weight: 600;\n  margin: 0 0 4px;\n  color: var(--text);\n}\n.upcoming-list .upcoming-item .upcoming-info p {\n  font-size: 12px;\n  color: var(--text-3);\n  margin: 0;\n}\n.upcoming-list .upcoming-item .register-btn {\n  background: none;\n  border: 1px solid var(--primary);\n  color: var(--primary);\n  padding: 6px 14px;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: var(--t);\n}\n.upcoming-list .upcoming-item .register-btn:hover {\n  background: var(--primary);\n  color: white;\n  transform: translateY(-1px);\n}\n.category-list .category-item {\n  margin-bottom: 16px;\n}\n.category-list .category-item .category-info {\n  display: flex;\n  justify-content: space-between;\n  font-size: 13px;\n  margin-bottom: 6px;\n}\n.category-list .category-item .category-info .category-name {\n  color: var(--text-2);\n}\n.category-list .category-item .category-info .category-units {\n  font-weight: 600;\n  color: var(--primary);\n}\n.category-list .category-item .category-progress {\n  background: var(--border);\n  border-radius: 30px;\n  height: 6px;\n  overflow: hidden;\n}\n.category-list .category-item .category-progress .progress-bar-cat {\n  background: var(--accent);\n  height: 100%;\n  border-radius: 30px;\n}\n.goal-tracker .goal-info {\n  display: flex;\n  justify-content: space-between;\n  font-size: 13px;\n  margin-bottom: 10px;\n  color: var(--text-2);\n}\n.goal-tracker .goal-progress {\n  background: var(--border);\n  border-radius: 30px;\n  height: 8px;\n  margin-bottom: 20px;\n  overflow: hidden;\n}\n.goal-tracker .goal-progress .goal-fill {\n  background: var(--accent);\n  height: 100%;\n  border-radius: 30px;\n  transition: width 0.5s ease;\n}\n.goal-tracker .timeline {\n  margin-top: 16px;\n}\n.goal-tracker .timeline .timeline-item {\n  display: flex;\n  gap: 12px;\n  margin-bottom: 16px;\n}\n.goal-tracker .timeline .timeline-item .timeline-dot {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: var(--border);\n  margin-top: 4px;\n}\n.goal-tracker .timeline .timeline-item .timeline-dot.completed {\n  background: var(--success);\n}\n.goal-tracker .timeline .timeline-item .timeline-content span {\n  font-size: 11px;\n  color: var(--text-3);\n  display: block;\n}\n.goal-tracker .timeline .timeline-item .timeline-content p {\n  font-size: 13px;\n  margin: 0;\n  font-weight: 500;\n  color: var(--text);\n}\n.quick-actions {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 12px;\n}\n.quick-actions .action-btn {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  padding: 14px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  cursor: pointer;\n  transition: var(--t);\n  font-size: 20px;\n  color: var(--accent);\n}\n.quick-actions .action-btn span {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-2);\n}\n.quick-actions .action-btn:hover {\n  background: var(--card);\n  border-color: var(--accent);\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-sm);\n}\n.renewal-status {\n  text-align: center;\n  padding: 8px;\n}\n.renewal-status.due-soon {\n  border-left: 3px solid var(--warning);\n}\n.renewal-status.overdue {\n  border-left: 3px solid var(--danger);\n}\n.renewal-status .renewal-label {\n  font-size: 13px;\n  color: var(--text-3);\n}\n.renewal-status .renewal-value {\n  font-size: 28px;\n  font-weight: 800;\n  color: var(--primary);\n  margin: 8px 0;\n}\n.renewal-status .renewal-date {\n  font-size: 12px;\n  color: var(--text-2);\n  margin-bottom: 16px;\n}\n.certificate-list .cert-item {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 0;\n  border-bottom: 1px solid var(--border);\n}\n.certificate-list .cert-item .cert-icon {\n  font-size: 28px;\n  color: var(--accent);\n}\n.certificate-list .cert-item .cert-info {\n  flex: 1;\n}\n.certificate-list .cert-item .cert-info h4 {\n  font-size: 14px;\n  font-weight: 600;\n  margin: 0;\n  color: var(--text);\n}\n.certificate-list .cert-item .cert-info p {\n  font-size: 11px;\n  color: var(--text-3);\n  margin: 0;\n}\n.certificate-list .cert-item .download-btn {\n  background: none;\n  border: none;\n  font-size: 18px;\n  cursor: pointer;\n  color: var(--primary);\n  transition: var(--t);\n}\n.certificate-list .cert-item .download-btn:hover {\n  transform: scale(1.1);\n}\n.announcements-list .announcement-item {\n  display: flex;\n  gap: 12px;\n  padding: 12px 0;\n  border-bottom: 1px solid var(--border);\n}\n.announcements-list .announcement-item .announcement-badge {\n  font-size: 20px;\n}\n.announcements-list .announcement-item .announcement-badge.high {\n  color: var(--danger);\n}\n.announcements-list .announcement-item .announcement-badge.medium {\n  color: var(--warning);\n}\n.announcements-list .announcement-item .announcement-badge.low {\n  color: var(--info);\n}\n.announcements-list .announcement-item .announcement-content {\n  flex: 1;\n}\n.announcements-list .announcement-item .announcement-content h4 {\n  font-size: 14px;\n  font-weight: 600;\n  margin: 0 0 4px;\n  color: var(--text);\n}\n.announcements-list .announcement-item .announcement-content p {\n  font-size: 12px;\n  color: var(--text-2);\n  margin: 0 0 6px;\n  line-height: 1.4;\n}\n.announcements-list .announcement-item .announcement-content .announcement-meta {\n  display: flex;\n  gap: 12px;\n  font-size: 11px;\n  color: var(--text-3);\n}\n.announcements-list .announcement-item .announcement-content .announcement-meta span:first-child {\n  color: var(--primary);\n}\n.recommendations-list .rec-item {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n  padding: 12px 0;\n  border-bottom: 1px solid var(--border);\n}\n.recommendations-list .rec-item .rec-icon {\n  font-size: 24px;\n  color: var(--accent);\n}\n.recommendations-list .rec-item .rec-info {\n  flex: 1;\n}\n.recommendations-list .rec-item .rec-info h4 {\n  font-size: 14px;\n  font-weight: 600;\n  margin: 0 0 4px;\n  color: var(--text);\n}\n.recommendations-list .rec-item .rec-info p {\n  font-size: 11px;\n  color: var(--text-3);\n  margin: 0;\n}\n.recommendations-list .rec-item .rec-btn {\n  background: none;\n  border: 1px solid var(--primary);\n  border-radius: 20px;\n  padding: 4px 12px;\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--primary);\n  cursor: pointer;\n  transition: var(--t);\n}\n.recommendations-list .rec-item .rec-btn:hover {\n  background: var(--primary);\n  color: white;\n}\n.btn-primary {\n  background: white;\n  color: var(--primary);\n  border: none;\n  padding: 10px 20px;\n  border-radius: 10px;\n  font-weight: 700;\n  font-size: 13px;\n  cursor: pointer;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  box-shadow: var(--shadow-sm);\n}\n.btn-primary:hover {\n  background: var(--accent-light);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.btn-primary:active {\n  transform: translateY(0);\n}\n.btn-primary-small {\n  background: var(--primary);\n  color: white;\n  border: none;\n  padding: 9px 18px;\n  border-radius: 10px;\n  font-weight: 600;\n  font-size: 13px;\n  cursor: pointer;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n}\n.btn-primary-small:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n  box-shadow: var(--shadow-md);\n}\n.btn-primary-small:active {\n  transform: translateY(0);\n}\n.btn-secondary {\n  background: rgba(255, 255, 255, 0.15);\n  border: 1px solid rgba(255, 255, 255, 0.3);\n  color: white;\n  padding: 9px 19px;\n  border-radius: 10px;\n  font-weight: 500;\n  font-size: 13px;\n  cursor: pointer;\n  transition: var(--t);\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n}\n.btn-secondary:hover {\n  background: rgba(255, 255, 255, 0.25);\n}\n/*# sourceMappingURL=dashboard.component.css.map */\n'] }]
  }], () => [{ type: ProfileService }, { type: AnnouncementService }, { type: EventsService }, { type: CpdService }, { type: ElectionService }, { type: ToastService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DashboardComponent, { className: "DashboardComponent", filePath: "app/pages/dashboard/dashboard.component.ts", lineNumber: 26 });
})();
export {
  DashboardComponent
};
//# sourceMappingURL=chunk-ASA2QFUA.js.map
