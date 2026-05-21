import {
  ConfirmDialogComponent
} from "./chunk-ZJSOGP6C.js";
import {
  MissionService
} from "./chunk-L54A3STK.js";
import {
  Router,
  RouterModule
} from "./chunk-P42OOR57.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
  RequiredValidator,
  SelectControlValueAccessor,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-XKROC2Y7.js";
import {
  ToastService
} from "./chunk-2GDKL3VX.js";
import "./chunk-ISJUEPJY.js";
import "./chunk-OZNHZY64.js";
import {
  CUSTOM_ELEMENTS_SCHEMA,
  CommonModule,
  Component,
  DatePipe,
  DecimalPipe,
  NgForOf,
  NgIf,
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
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-NHDL425O.js";
import "./chunk-YP43Q66R.js";

// src/app/pages/admin/missions/missions.ts
var _c0 = () => [];
function MissionsComponent_div_59_tr_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 67)(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "small");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td");
    \u0275\u0275element(10, "i", 56);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td")(13, "div", 68)(14, "div", 69)(15, "span");
    \u0275\u0275element(16, "i", 58);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span");
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 70);
    \u0275\u0275element(21, "div", 71);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(22, "td");
    \u0275\u0275element(23, "i", 9);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "td")(26, "span", 72);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "td", 73)(29, "button", 74);
    \u0275\u0275listener("click", function MissionsComponent_div_59_tr_20_Template_button_click_29_listener() {
      const mission_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.viewDetails(mission_r3));
    });
    \u0275\u0275element(30, "i", 75);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "button", 76);
    \u0275\u0275listener("click", function MissionsComponent_div_59_tr_20_Template_button_click_31_listener() {
      const mission_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.openModal(mission_r3));
    });
    \u0275\u0275element(32, "i", 77);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "button", 78);
    \u0275\u0275listener("click", function MissionsComponent_div_59_tr_20_Template_button_click_33_listener() {
      const mission_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.deleteMission(mission_r3.id));
    });
    \u0275\u0275element(34, "i", 79);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const mission_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(mission_r3.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.getTypeLabel(mission_r3.type));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(8, 19, mission_r3.mission_date, "MMM d, y"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", mission_r3.location, "");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2(" ", mission_r3.enrolled_count, " / ", mission_r3.volunteers_target, "");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", mission_r3.enrolled_count >= mission_r3.volunteers_target ? "#DC2626" : "#059669");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", mission_r3.enrolled_count >= mission_r3.volunteers_target ? "Full" : mission_r3.volunteers_target - mission_r3.enrolled_count + " open", " ");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", mission_r3.volunteers_target ? mission_r3.enrolled_count / mission_r3.volunteers_target * 100 : 0, "%")("background", mission_r3.enrolled_count >= mission_r3.volunteers_target ? "linear-gradient(90deg,#DC2626,#EF4444)" : "linear-gradient(90deg,#059669,#10B981)");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", mission_r3.patients_served, "");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("upcoming", mission_r3.status === "upcoming")("completed", mission_r3.status === "completed");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", mission_r3.status === "upcoming" ? "Upcoming" : "Completed", " ");
  }
}
function MissionsComponent_div_59_tr_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 80);
    \u0275\u0275text(2, "No missions found");
    \u0275\u0275elementEnd()();
  }
}
function MissionsComponent_div_59_div_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 81)(1, "button", 82);
    \u0275\u0275listener("click", function MissionsComponent_div_59_div_22_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.changePage(ctx_r3.currentPage - 1));
    });
    \u0275\u0275text(2, "\u2190 Previous");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 82);
    \u0275\u0275listener("click", function MissionsComponent_div_59_div_22_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.changePage(ctx_r3.currentPage + 1));
    });
    \u0275\u0275text(6, "Next \u2192");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.currentPage === 1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("Page ", ctx_r3.currentPage, " of ", ctx_r3.totalPages, "");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.currentPage === ctx_r3.totalPages);
  }
}
function MissionsComponent_div_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 61)(1, "div", 62)(2, "table", 63)(3, "thead")(4, "tr")(5, "th");
    \u0275\u0275text(6, "Mission Title");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Location");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th");
    \u0275\u0275text(12, "Volunteers");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14, "Patients");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th");
    \u0275\u0275text(16, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "th");
    \u0275\u0275text(18, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(19, "tbody");
    \u0275\u0275template(20, MissionsComponent_div_59_tr_20_Template, 35, 22, "tr", 64)(21, MissionsComponent_div_59_tr_21_Template, 3, 0, "tr", 65);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(22, MissionsComponent_div_59_div_22_Template, 7, 4, "div", 66);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(20);
    \u0275\u0275property("ngForOf", ctx_r3.paginatedMissions);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.filteredMissions.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.totalPages > 1);
  }
}
function MissionsComponent_div_60_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 90);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const day_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(day_r7);
  }
}
function MissionsComponent_div_60_div_14_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 94);
  }
}
function MissionsComponent_div_60_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 91)(1, "div", 92);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, MissionsComponent_div_60_div_14_div_3_Template, 1, 0, "div", 93);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const day_r8 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("has-mission", ctx_r3.hasMissionOn(day_r8.date));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(day_r8.dayOfMonth);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.hasMissionOn(day_r8.date));
  }
}
function MissionsComponent_div_60_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 61)(1, "div", 83)(2, "h3");
    \u0275\u0275text(3, "Upcoming Missions");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 84)(5, "button", 20);
    \u0275\u0275listener("click", function MissionsComponent_div_60_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.shiftMonth(-1));
    });
    \u0275\u0275element(6, "i", 85);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 20);
    \u0275\u0275listener("click", function MissionsComponent_div_60_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.shiftMonth(1));
    });
    \u0275\u0275element(11, "i", 86);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div", 87);
    \u0275\u0275template(13, MissionsComponent_div_60_div_13_Template, 2, 1, "div", 88)(14, MissionsComponent_div_60_div_14_Template, 4, 4, "div", 89);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(9, 3, ctx_r3.calendarMonth, "MMMM y"));
    \u0275\u0275advance(5);
    \u0275\u0275property("ngForOf", ctx_r3.weekDays);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r3.calendarDays);
  }
}
function MissionsComponent_div_179_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 54)(1, "strong");
    \u0275\u0275text(2, "Services:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ((tmp_2_0 = ctx_r3.selectedMission == null ? null : ctx_r3.selectedMission.services) !== null && tmp_2_0 !== void 0 ? tmp_2_0 : \u0275\u0275pureFunction0(1, _c0)).join(", "), "");
  }
}
var MissionsComponent = class _MissionsComponent {
  missionService;
  toast;
  router;
  isLoading = false;
  isSaving = false;
  missions = [];
  searchTerm = "";
  statusFilter = "";
  viewMode = "list";
  stats = { totalMissions: 0, totalVolunteers: 0, totalPatients: 0, upcomingCount: 0 };
  currentPage = 1;
  pageSize = 6;
  calendarMonth = /* @__PURE__ */ new Date();
  weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  calendarDays = [];
  showConfirm = false;
  pendingDeleteId = null;
  modalVisible = false;
  isEdit = false;
  form = {};
  detailModalVisible = false;
  selectedMission = null;
  constructor(missionService, toast, router) {
    this.missionService = missionService;
    this.toast = toast;
    this.router = router;
  }
  ngOnInit() {
    this.loadMissions();
    this.buildCalendar();
  }
  loadMissions() {
    this.isLoading = true;
    this.missionService.getAll().subscribe({
      next: (res) => {
        this.missions = res.data;
        this.isLoading = false;
        this.updateStats();
        this.buildCalendar();
      },
      error: () => {
        this.toast.show("Failed to load missions", "danger");
        this.isLoading = false;
      }
    });
  }
  updateStats() {
    const volunteers = this.missions.reduce((s, m) => s + (m.enrolled_count || 0), 0);
    const patients = this.missions.reduce((s, m) => s + (m.patients_served || 0), 0);
    const upcoming = this.missions.filter((m) => m.status === "upcoming" || m.status === "ongoing").length;
    this.stats = { totalMissions: this.missions.length, totalVolunteers: volunteers, totalPatients: patients, upcomingCount: upcoming };
  }
  // ---------- Filters ----------
  get filteredMissions() {
    let f = [...this.missions];
    if (this.searchTerm) {
      const q = this.searchTerm.toLowerCase();
      f = f.filter((m) => m.title.toLowerCase().includes(q) || (m.location ?? "").toLowerCase().includes(q));
    }
    if (this.statusFilter)
      f = f.filter((m) => m.status === this.statusFilter);
    return f;
  }
  applyFilters() {
    this.currentPage = 1;
  }
  get totalPages() {
    return Math.max(1, Math.ceil(this.filteredMissions.length / this.pageSize));
  }
  get paginatedMissions() {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredMissions.slice(start, start + this.pageSize);
  }
  changePage(p) {
    this.currentPage = p;
  }
  // ---------- Navigate to form page (create/edit) ----------
  openModal(mission) {
    if (mission) {
      this.router.navigate(["/admin/missions", mission.id, "edit"]);
    } else {
      this.router.navigate(["/admin/missions/new"]);
    }
  }
  closeModal() {
    this.modalVisible = false;
  }
  closeModalOnBackdrop(event) {
    if (event.target === event.currentTarget)
      this.closeModal();
  }
  saveMission() {
  }
  // ---------- Delete ----------
  deleteMission(id) {
    this.pendingDeleteId = id;
    this.showConfirm = true;
  }
  confirmDelete() {
    if (!this.pendingDeleteId)
      return;
    this.missionService.delete(this.pendingDeleteId).subscribe({
      next: () => {
        this.loadMissions();
        this.toast.show("Mission removed", "success");
      },
      error: () => this.toast.show("Failed to delete", "danger")
    });
    this.pendingDeleteId = null;
    this.showConfirm = false;
  }
  cancelDelete() {
    this.pendingDeleteId = null;
    this.showConfirm = false;
  }
  // ---------- Detail modal ----------
  viewDetails(mission) {
    this.selectedMission = mission;
    this.detailModalVisible = true;
  }
  closeDetailModal() {
    this.detailModalVisible = false;
    this.selectedMission = null;
  }
  closeDetailModalOnBackdrop(event) {
    if (event.target === event.currentTarget)
      this.closeDetailModal();
  }
  // ---------- Helpers ----------
  getTypeLabel(type) {
    return {
      medical_mission: "Medical Mission",
      community_service: "Community Service",
      awareness_drive: "Awareness Drive"
    }[type] ?? type;
  }
  // ---------- Calendar ----------
  buildCalendar() {
    const year = this.calendarMonth.getFullYear();
    const month = this.calendarMonth.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    this.calendarDays = [];
    for (let i = 0; i < firstDay; i++) {
      const d = new Date(year, month, 1 - (firstDay - i));
      this.calendarDays.push({ date: d, dayOfMonth: d.getDate(), isCurrentMonth: false });
    }
    for (let i = 1; i <= daysInMonth; i++) {
      this.calendarDays.push({ date: new Date(year, month, i), dayOfMonth: i, isCurrentMonth: true });
    }
    const remaining = 42 - this.calendarDays.length;
    for (let i = 1; i <= remaining; i++) {
      this.calendarDays.push({ date: new Date(year, month + 1, i), dayOfMonth: i, isCurrentMonth: false });
    }
  }
  shiftMonth(delta) {
    this.calendarMonth = new Date(this.calendarMonth.getFullYear(), this.calendarMonth.getMonth() + delta, 1);
    this.buildCalendar();
  }
  hasMissionOn(date) {
    return this.missions.some((m) => {
      const d = new Date(m.mission_date);
      return d.toDateString() === date.toDateString();
    });
  }
  static \u0275fac = function MissionsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MissionsComponent)(\u0275\u0275directiveInject(MissionService), \u0275\u0275directiveInject(ToastService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MissionsComponent, selectors: [["app-missions"]], decls: 183, vars: 46, consts: [["missionForm", "ngForm"], ["title", "Remove Mission", "message", "This medical mission record will be permanently removed.", "confirmLabel", "Remove", "cancelLabel", "Keep", "variant", "danger", "icon", "bi bi-heartbreak-fill", 3, "confirmed", "cancelled", "visible"], [1, "missions-container"], [1, "stats-grid"], [1, "stat-card"], [1, "stat-icon"], [1, "bi", "bi-calendar-heart"], [1, "stat-info"], [1, "bi", "bi-people"], [1, "bi", "bi-heart-pulse"], [1, "bi", "bi-graph-up"], [1, "filters-bar"], [1, "filter-group"], [1, "bi", "bi-search"], ["type", "text", "placeholder", "Search by title, location...", 3, "ngModelChange", "input", "ngModel"], [3, "ngModelChange", "change", "ngModel"], ["value", ""], ["value", "upcoming"], ["value", "completed"], [1, "view-toggle"], [3, "click"], [1, "bi", "bi-table"], [1, "bi", "bi-calendar-week"], [1, "btn-primary", 3, "click"], [1, "bi", "bi-plus-lg"], ["class", "card", 4, "ngIf"], [1, "modal", 3, "click"], [1, "modal-dialog", "modal-lg"], [1, "modal-content"], [1, "modal-header"], [1, "close-btn", 3, "click"], [1, "modal-body"], [1, "form-row"], [1, "form-group", "full-width"], ["type", "text", "name", "title", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "form-group"], ["type", "date", "name", "mission_date", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel"], ["name", "status", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "location", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel"], ["rows", "2", "name", "description", 1, "form-control", 3, "ngModelChange", "ngModel"], ["rows", "3", "name", "full_description", 1, "form-control", 3, "ngModelChange", "ngModel"], ["name", "type", 1, "form-control", 3, "ngModelChange", "ngModel"], ["value", "medical_mission"], ["value", "community_service"], ["value", "awareness_drive"], ["type", "text", "name", "organizer", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "e.g., Dental, Eye checkup, Pharmacy", "name", "services_str", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "number", "name", "volunteers_target", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "number", "name", "patients_served", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "modal-footer"], [1, "btn-secondary", 3, "click"], [1, "btn-primary", 3, "click", "disabled"], [1, "modal-dialog"], [1, "modal-body", "detail-body"], [1, "detail-item"], [1, "bi", "bi-calendar"], [1, "bi", "bi-geo-alt"], [1, "bi", "bi-tag"], [1, "bi", "bi-person-badge"], [1, "detail-item", "full"], ["class", "detail-item", 4, "ngIf"], [1, "card"], [1, "table-responsive"], [1, "missions-table"], [4, "ngFor", "ngForOf"], [4, "ngIf"], ["class", "pagination", 4, "ngIf"], [1, "title-cell"], [2, "display", "flex", "flex-direction", "column", "gap", "4px", "min-width", "120px"], [2, "display", "flex", "justify-content", "space-between", "font-size", "12px", "color", "#4B5C55"], [2, "background", "#E2E8E6", "border-radius", "20px", "height", "6px", "overflow", "hidden"], [2, "height", "100%", "border-radius", "20px", "transition", "width .3s ease"], [1, "status-badge"], [1, "actions"], ["title", "View Details", 1, "icon-btn", 3, "click"], [1, "bi", "bi-eye"], ["title", "Edit", 1, "icon-btn", 3, "click"], [1, "bi", "bi-pencil"], ["title", "Delete", 1, "icon-btn", "danger", 3, "click"], [1, "bi", "bi-trash"], ["colspan", "7", 1, "empty-state"], [1, "pagination"], [3, "click", "disabled"], [1, "calendar-header"], [1, "month-nav"], [1, "bi", "bi-chevron-left"], [1, "bi", "bi-chevron-right"], [1, "calendar-grid"], ["class", "calendar-weekday", 4, "ngFor", "ngForOf"], ["class", "calendar-day", 3, "has-mission", 4, "ngFor", "ngForOf"], [1, "calendar-weekday"], [1, "calendar-day"], [1, "day-number"], ["class", "mission-dot", 4, "ngIf"], [1, "mission-dot"]], template: function MissionsComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "app-confirm-dialog", 1);
      \u0275\u0275listener("confirmed", function MissionsComponent_Template_app_confirm_dialog_confirmed_0_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.confirmDelete());
      })("cancelled", function MissionsComponent_Template_app_confirm_dialog_cancelled_0_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.cancelDelete());
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1, "div", 2)(2, "div", 3)(3, "div", 4)(4, "div", 5);
      \u0275\u0275element(5, "i", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "div", 7)(7, "span");
      \u0275\u0275text(8, "Total Missions");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "h2");
      \u0275\u0275text(10);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(11, "div", 4)(12, "div", 5);
      \u0275\u0275element(13, "i", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "div", 7)(15, "span");
      \u0275\u0275text(16, "Volunteers Engaged");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "h2");
      \u0275\u0275text(18);
      \u0275\u0275pipe(19, "number");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(20, "div", 4)(21, "div", 5);
      \u0275\u0275element(22, "i", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "div", 7)(24, "span");
      \u0275\u0275text(25, "Patients Served");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "h2");
      \u0275\u0275text(27);
      \u0275\u0275pipe(28, "number");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(29, "div", 4)(30, "div", 5);
      \u0275\u0275element(31, "i", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "div", 7)(33, "span");
      \u0275\u0275text(34, "Upcoming Missions");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "h2");
      \u0275\u0275text(36);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(37, "div", 11)(38, "div", 12);
      \u0275\u0275element(39, "i", 13);
      \u0275\u0275elementStart(40, "input", 14);
      \u0275\u0275twoWayListener("ngModelChange", function MissionsComponent_Template_input_ngModelChange_40_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.searchTerm, $event) || (ctx.searchTerm = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("input", function MissionsComponent_Template_input_input_40_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.applyFilters());
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(41, "div", 12)(42, "select", 15);
      \u0275\u0275twoWayListener("ngModelChange", function MissionsComponent_Template_select_ngModelChange_42_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.statusFilter, $event) || (ctx.statusFilter = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("change", function MissionsComponent_Template_select_change_42_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.applyFilters());
      });
      \u0275\u0275elementStart(43, "option", 16);
      \u0275\u0275text(44, "All Status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(45, "option", 17);
      \u0275\u0275text(46, "Upcoming");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(47, "option", 18);
      \u0275\u0275text(48, "Completed");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(49, "div", 19)(50, "button", 20);
      \u0275\u0275listener("click", function MissionsComponent_Template_button_click_50_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.viewMode = "list");
      });
      \u0275\u0275element(51, "i", 21);
      \u0275\u0275text(52, " List");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(53, "button", 20);
      \u0275\u0275listener("click", function MissionsComponent_Template_button_click_53_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.viewMode = "calendar");
      });
      \u0275\u0275element(54, "i", 22);
      \u0275\u0275text(55, " Calendar");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(56, "button", 23);
      \u0275\u0275listener("click", function MissionsComponent_Template_button_click_56_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.openModal());
      });
      \u0275\u0275element(57, "i", 24);
      \u0275\u0275text(58, " Create Mission");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(59, MissionsComponent_div_59_Template, 23, 3, "div", 25)(60, MissionsComponent_div_60_Template, 15, 6, "div", 25);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(61, "div", 26);
      \u0275\u0275listener("click", function MissionsComponent_Template_div_click_61_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.closeModalOnBackdrop($event));
      });
      \u0275\u0275elementStart(62, "div", 27)(63, "div", 28)(64, "div", 29)(65, "h3");
      \u0275\u0275text(66);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(67, "button", 30);
      \u0275\u0275listener("click", function MissionsComponent_Template_button_click_67_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.closeModal());
      });
      \u0275\u0275text(68, "\xD7");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(69, "div", 31)(70, "form", null, 0)(72, "div", 32)(73, "div", 33)(74, "label");
      \u0275\u0275text(75, "Title *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(76, "input", 34);
      \u0275\u0275twoWayListener("ngModelChange", function MissionsComponent_Template_input_ngModelChange_76_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.form.title, $event) || (ctx.form.title = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(77, "div", 32)(78, "div", 35)(79, "label");
      \u0275\u0275text(80, "Date *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(81, "input", 36);
      \u0275\u0275twoWayListener("ngModelChange", function MissionsComponent_Template_input_ngModelChange_81_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.form.mission_date, $event) || (ctx.form.mission_date = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(82, "div", 35)(83, "label");
      \u0275\u0275text(84, "Status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(85, "select", 37);
      \u0275\u0275twoWayListener("ngModelChange", function MissionsComponent_Template_select_ngModelChange_85_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.form.status, $event) || (ctx.form.status = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementStart(86, "option", 17);
      \u0275\u0275text(87, "Upcoming");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(88, "option", 18);
      \u0275\u0275text(89, "Completed");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(90, "div", 35)(91, "label");
      \u0275\u0275text(92, "Location *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(93, "input", 38);
      \u0275\u0275twoWayListener("ngModelChange", function MissionsComponent_Template_input_ngModelChange_93_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.form.location, $event) || (ctx.form.location = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(94, "div", 35)(95, "label");
      \u0275\u0275text(96, "Short Description");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(97, "textarea", 39);
      \u0275\u0275twoWayListener("ngModelChange", function MissionsComponent_Template_textarea_ngModelChange_97_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.form.description, $event) || (ctx.form.description = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(98, "div", 35)(99, "label");
      \u0275\u0275text(100, "Full Description");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(101, "textarea", 40);
      \u0275\u0275twoWayListener("ngModelChange", function MissionsComponent_Template_textarea_ngModelChange_101_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.form.full_description, $event) || (ctx.form.full_description = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(102, "div", 32)(103, "div", 35)(104, "label");
      \u0275\u0275text(105, "Mission Type");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(106, "select", 41);
      \u0275\u0275twoWayListener("ngModelChange", function MissionsComponent_Template_select_ngModelChange_106_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.form.type, $event) || (ctx.form.type = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementStart(107, "option", 42);
      \u0275\u0275text(108, "Medical Mission");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(109, "option", 43);
      \u0275\u0275text(110, "Community Service");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(111, "option", 44);
      \u0275\u0275text(112, "Awareness Drive");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(113, "div", 35)(114, "label");
      \u0275\u0275text(115, "Organizer");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(116, "input", 45);
      \u0275\u0275twoWayListener("ngModelChange", function MissionsComponent_Template_input_ngModelChange_116_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.form.organizer, $event) || (ctx.form.organizer = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(117, "div", 35)(118, "label");
      \u0275\u0275text(119, "Services (comma separated)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(120, "input", 46);
      \u0275\u0275twoWayListener("ngModelChange", function MissionsComponent_Template_input_ngModelChange_120_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.form.services_str, $event) || (ctx.form.services_str = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(121, "div", 32)(122, "div", 35)(123, "label");
      \u0275\u0275text(124, "Volunteers Target");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(125, "input", 47);
      \u0275\u0275twoWayListener("ngModelChange", function MissionsComponent_Template_input_ngModelChange_125_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.form.volunteers_target, $event) || (ctx.form.volunteers_target = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(126, "div", 35)(127, "label");
      \u0275\u0275text(128, "Patients Served");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(129, "input", 48);
      \u0275\u0275twoWayListener("ngModelChange", function MissionsComponent_Template_input_ngModelChange_129_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.form.patients_served, $event) || (ctx.form.patients_served = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(130, "div", 49)(131, "button", 50);
      \u0275\u0275listener("click", function MissionsComponent_Template_button_click_131_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.closeModal());
      });
      \u0275\u0275text(132, "Cancel");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(133, "button", 51);
      \u0275\u0275listener("click", function MissionsComponent_Template_button_click_133_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.saveMission());
      });
      \u0275\u0275text(134, "Save Mission");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(135, "div", 26);
      \u0275\u0275listener("click", function MissionsComponent_Template_div_click_135_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.closeDetailModalOnBackdrop($event));
      });
      \u0275\u0275elementStart(136, "div", 52)(137, "div", 28)(138, "div", 29)(139, "h3");
      \u0275\u0275text(140);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(141, "button", 30);
      \u0275\u0275listener("click", function MissionsComponent_Template_button_click_141_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.closeDetailModal());
      });
      \u0275\u0275text(142, "\xD7");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(143, "div", 53)(144, "div", 54);
      \u0275\u0275element(145, "i", 55);
      \u0275\u0275elementStart(146, "strong");
      \u0275\u0275text(147, "Date:");
      \u0275\u0275elementEnd();
      \u0275\u0275text(148);
      \u0275\u0275pipe(149, "date");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(150, "div", 54);
      \u0275\u0275element(151, "i", 56);
      \u0275\u0275elementStart(152, "strong");
      \u0275\u0275text(153, "Location:");
      \u0275\u0275elementEnd();
      \u0275\u0275text(154);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(155, "div", 54);
      \u0275\u0275element(156, "i", 8);
      \u0275\u0275elementStart(157, "strong");
      \u0275\u0275text(158, "Organizer:");
      \u0275\u0275elementEnd();
      \u0275\u0275text(159);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(160, "div", 54);
      \u0275\u0275element(161, "i", 57);
      \u0275\u0275elementStart(162, "strong");
      \u0275\u0275text(163, "Type:");
      \u0275\u0275elementEnd();
      \u0275\u0275text(164);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(165, "div", 54);
      \u0275\u0275element(166, "i", 58);
      \u0275\u0275elementStart(167, "strong");
      \u0275\u0275text(168, "Volunteers:");
      \u0275\u0275elementEnd();
      \u0275\u0275text(169);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(170, "div", 54);
      \u0275\u0275element(171, "i", 9);
      \u0275\u0275elementStart(172, "strong");
      \u0275\u0275text(173, "Patients Served:");
      \u0275\u0275elementEnd();
      \u0275\u0275text(174);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(175, "div", 59)(176, "strong");
      \u0275\u0275text(177, "Description:");
      \u0275\u0275elementEnd();
      \u0275\u0275text(178);
      \u0275\u0275elementEnd();
      \u0275\u0275template(179, MissionsComponent_div_179_Template, 4, 2, "div", 60);
      \u0275\u0275elementStart(180, "div", 49)(181, "button", 50);
      \u0275\u0275listener("click", function MissionsComponent_Template_button_click_181_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.closeDetailModal());
      });
      \u0275\u0275text(182, "Close");
      \u0275\u0275elementEnd()()()()()();
    }
    if (rf & 2) {
      let tmp_31_0;
      const missionForm_r9 = \u0275\u0275reference(71);
      \u0275\u0275property("visible", ctx.showConfirm);
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate(ctx.stats.totalMissions);
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(19, 39, ctx.stats.totalVolunteers));
      \u0275\u0275advance(9);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(28, 41, ctx.stats.totalPatients));
      \u0275\u0275advance(9);
      \u0275\u0275textInterpolate(ctx.stats.upcomingCount);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.searchTerm);
      \u0275\u0275advance(2);
      \u0275\u0275twoWayProperty("ngModel", ctx.statusFilter);
      \u0275\u0275advance(8);
      \u0275\u0275classProp("active", ctx.viewMode === "list");
      \u0275\u0275advance(3);
      \u0275\u0275classProp("active", ctx.viewMode === "calendar");
      \u0275\u0275advance(6);
      \u0275\u0275property("ngIf", ctx.viewMode === "list");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.viewMode === "calendar");
      \u0275\u0275advance();
      \u0275\u0275classProp("show", ctx.modalVisible);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.isEdit ? "Edit Mission" : "New Medical Mission");
      \u0275\u0275advance(10);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.title);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.mission_date);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.status);
      \u0275\u0275advance(8);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.location);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.description);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.full_description);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.type);
      \u0275\u0275advance(10);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.organizer);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.services_str);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.volunteers_target);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.patients_served);
      \u0275\u0275advance(4);
      \u0275\u0275property("disabled", missionForm_r9.invalid);
      \u0275\u0275advance(2);
      \u0275\u0275classProp("show", ctx.detailModalVisible);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.selectedMission == null ? null : ctx.selectedMission.title);
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(149, 43, ctx.selectedMission == null ? null : ctx.selectedMission.mission_date, "fullDate"), "");
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate1(" ", ctx.selectedMission == null ? null : ctx.selectedMission.location, "");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1(" ", (ctx.selectedMission == null ? null : ctx.selectedMission.organizer) || "N/A", "");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1(" ", ctx.getTypeLabel((tmp_31_0 = ctx.selectedMission == null ? null : ctx.selectedMission.type) !== null && tmp_31_0 !== void 0 ? tmp_31_0 : ""), "");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1(" ", (ctx.selectedMission == null ? null : ctx.selectedMission.enrolled_count) || 0, "");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1(" ", (ctx.selectedMission == null ? null : ctx.selectedMission.patients_served) || 0, "");
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1(" ", (ctx.selectedMission == null ? null : ctx.selectedMission.full_description) || (ctx.selectedMission == null ? null : ctx.selectedMission.description), "");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.selectedMission == null ? null : ctx.selectedMission.services == null ? null : ctx.selectedMission.services.length);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, DecimalPipe, DatePipe, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, NgModel, NgForm, RouterModule, ConfirmDialogComponent], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.missions-container[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (max-width: 1024px) {\n  .missions-container[_ngcontent-%COMP%] {\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 768px) {\n  .missions-container[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.hero-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 32px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: var(--r-xl);\n  padding: 24px 32px;\n  color: white;\n}\n.hero-header[_ngcontent-%COMP%]   .hero-text[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 800;\n  margin: 0 0 8px;\n  letter-spacing: -0.3px;\n}\n.hero-header[_ngcontent-%COMP%]   .hero-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  margin: 0;\n  opacity: 0.9;\n}\n.hero-header[_ngcontent-%COMP%]   .hero-icon[_ngcontent-%COMP%] {\n  font-size: 48px;\n  background: rgba(255, 255, 255, 0.15);\n  width: 72px;\n  height: 72px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 60px;\n  backdrop-filter: blur(4px);\n}\n@media (max-width: 768px) {\n  .hero-header[_ngcontent-%COMP%] {\n    flex-direction: column;\n    text-align: center;\n    gap: 16px;\n    padding: 20px 24px;\n  }\n  .hero-header[_ngcontent-%COMP%]   .hero-text[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: 24px;\n  }\n  .hero-header[_ngcontent-%COMP%]   .hero-icon[_ngcontent-%COMP%] {\n    width: 56px;\n    height: 56px;\n    font-size: 32px;\n  }\n}\n.stats-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 20px;\n  margin-bottom: 28px;\n}\n@media (max-width: 1024px) {\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 560px) {\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.stat-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 18px 20px;\n  display: flex;\n  gap: 14px;\n  align-items: center;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  cursor: pointer;\n}\n.stat-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  background: var(--accent-light);\n  border-radius: var(--r);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 24px;\n  color: var(--accent);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  color: var(--text-medium);\n}\n.stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 800;\n  margin: 4px 0 0;\n  color: var(--text-dark);\n}\n.filters-bar[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 16px 24px;\n  margin-bottom: 24px;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 20px;\n  align-items: flex-end;\n  box-shadow: var(--shadow-sm);\n}\n@media (max-width: 768px) {\n  .filters-bar[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n}\n.filters-bar[_ngcontent-%COMP%]   .filter-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.filters-bar[_ngcontent-%COMP%]   .filter-group[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  display: none;\n}\n.filters-bar[_ngcontent-%COMP%]   .filter-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.filters-bar[_ngcontent-%COMP%]   .filter-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  padding: 8px 12px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  background: var(--card);\n  font-size: 14px;\n  color: var(--text-dark);\n}\n[_ngcontent-%COMP%]:is(.filters-bar .filter-group input, .filters-bar .filter-group select):focus {\n  outline: none;\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.filters-bar[_ngcontent-%COMP%]   .view-toggle[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\n.filters-bar[_ngcontent-%COMP%]   .view-toggle[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  padding: 7px 16px;\n  border-radius: 30px;\n  font-weight: 700;\n  font-size: 13px;\n  cursor: pointer;\n  color: var(--text-dark);\n  transition: var(--t);\n}\n.filters-bar[_ngcontent-%COMP%]   .view-toggle[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 6px;\n}\n.filters-bar[_ngcontent-%COMP%]   .view-toggle[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%] {\n  background: var(--accent);\n  color: white;\n  border-color: var(--accent);\n}\n.filters-bar[_ngcontent-%COMP%]   .view-toggle[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover:not(.active) {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.filters-bar[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  border: none;\n  padding: 8px 20px;\n  border-radius: var(--r);\n  font-weight: 700;\n  font-size: 13px;\n}\n.filters-bar[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%]:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n}\n.card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.table-responsive[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.missions-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n.missions-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.missions-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 14px 18px;\n  text-align: left;\n  border-bottom: 1px solid var(--border);\n  font-size: 14px;\n}\n.missions-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: var(--bg);\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  color: var(--text-medium);\n  font-size: 12px;\n}\n.missions-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  color: var(--text-dark);\n}\n.missions-table[_ngcontent-%COMP%]   .title-cell[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--primary);\n}\n.missions-table[_ngcontent-%COMP%]   .title-cell[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-muted);\n}\n.missions-table[_ngcontent-%COMP%]   .status-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 5px 12px;\n  border-radius: 30px;\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: capitalize;\n}\n.missions-table[_ngcontent-%COMP%]   .status-badge.upcoming[_ngcontent-%COMP%] {\n  background: #DBEAFE;\n  color: #1E3A8A;\n}\n.missions-table[_ngcontent-%COMP%]   .status-badge.completed[_ngcontent-%COMP%] {\n  background: #E5E7EB;\n  color: #1F2937;\n}\n.missions-table[_ngcontent-%COMP%]   .icon-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  width: 34px;\n  height: 34px;\n  border-radius: 8px;\n  font-size: 18px;\n  cursor: pointer;\n  color: var(--text-medium);\n  transition: var(--t);\n}\n.missions-table[_ngcontent-%COMP%]   .icon-btn[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  color: var(--accent);\n}\n.missions-table[_ngcontent-%COMP%]   .icon-btn.danger[_ngcontent-%COMP%]:hover {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.missions-table[_ngcontent-%COMP%]   .empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 56px;\n  color: var(--text-muted);\n  font-size: 15px;\n}\n.pagination[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  gap: 16px;\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n}\n.pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  padding: 6px 16px;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  color: var(--text-dark);\n  transition: var(--t);\n}\n.pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.pagination[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-medium);\n}\n.calendar-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 16px 24px;\n  border-bottom: 1px solid var(--border);\n}\n.calendar-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n  margin: 0;\n  color: var(--text-dark);\n}\n.calendar-header[_ngcontent-%COMP%]   .month-nav[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n}\n.calendar-header[_ngcontent-%COMP%]   .month-nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  cursor: pointer;\n}\n.calendar-header[_ngcontent-%COMP%]   .month-nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n}\n.calendar-header[_ngcontent-%COMP%]   .month-nav[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text-dark);\n}\n.calendar-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(7, 1fr);\n  gap: 8px;\n  padding: 20px;\n}\n.calendar-weekday[_ngcontent-%COMP%] {\n  text-align: center;\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  color: var(--text-medium);\n  padding: 8px;\n}\n.calendar-day[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  aspect-ratio: 1;\n  padding: 8px;\n  position: relative;\n  transition: var(--t);\n  cursor: pointer;\n}\n.calendar-day[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n}\n.calendar-day[_ngcontent-%COMP%]   .day-number[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text-dark);\n}\n.calendar-day[_ngcontent-%COMP%]   .mission-dot[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 6px;\n  left: 50%;\n  transform: translateX(-50%);\n  width: 8px;\n  height: 8px;\n  background: var(--accent);\n  border-radius: 50%;\n}\n.modal[_ngcontent-%COMP%] {\n  display: none;\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.65);\n  backdrop-filter: blur(4px);\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n  padding: 20px;\n}\n.modal.show[_ngcontent-%COMP%] {\n  display: flex;\n}\n.modal[_ngcontent-%COMP%]   .modal-dialog[_ngcontent-%COMP%] {\n  width: 90%;\n  max-width: 700px;\n  max-height: 88vh;\n  background: var(--card);\n  border-radius: var(--r-xl);\n  overflow-y: auto;\n}\n.modal[_ngcontent-%COMP%]   .modal-dialog.modal-lg[_ngcontent-%COMP%] {\n  max-width: 800px;\n}\n.modal[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%] {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  overflow: hidden;\n}\n.modal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%] {\n  padding: 18px 24px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.modal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 800;\n}\n.modal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.2);\n  border: none;\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  font-size: 20px;\n  cursor: pointer;\n  color: white;\n  transition: var(--t);\n}\n.modal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]:hover {\n  background: var(--danger);\n  transform: rotate(90deg);\n}\n.modal[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%] {\n  padding: 24px;\n  color: var(--text-dark);\n  max-height: 60vh;\n  overflow-y: auto;\n}\n.modal[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%] {\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  background: var(--card);\n}\n.form-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  flex-wrap: wrap;\n  margin-bottom: 16px;\n}\n.form-group[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 140px;\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 12px;\n  font-weight: 800;\n  margin-bottom: 6px;\n  color: var(--text-medium);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.form-group[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 8px 12px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  font-size: 14px;\n  transition: var(--t);\n  background: var(--card);\n  color: var(--text-dark);\n}\n.form-group[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.form-group[_ngcontent-%COMP%]   textarea.form-control[_ngcontent-%COMP%] {\n  resize: vertical;\n}\n.form-group.full-width[_ngcontent-%COMP%] {\n  flex: 0 0 100%;\n}\n.btn-secondary[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-dark);\n  padding: 7px 19px;\n  border-radius: var(--r);\n  font-weight: 700;\n  font-size: 13px;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-secondary[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.detail-body[_ngcontent-%COMP%]   .detail-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  gap: 10px;\n  padding: 10px 0;\n  border-bottom: 1px solid var(--border);\n  font-size: 13px;\n  color: var(--text-medium);\n}\n.detail-body[_ngcontent-%COMP%]   .detail-item[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-weight: 800;\n  color: var(--text-dark);\n  min-width: 100px;\n}\n.detail-body[_ngcontent-%COMP%]   .detail-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  width: 20px;\n}\n.detail-body[_ngcontent-%COMP%]   .detail-item.full[_ngcontent-%COMP%] {\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 6px;\n}\n/*# sourceMappingURL=missions.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MissionsComponent, [{
    type: Component,
    args: [{ selector: "app-missions", standalone: true, imports: [CommonModule, FormsModule, RouterModule, ConfirmDialogComponent], schemas: [CUSTOM_ELEMENTS_SCHEMA], template: `<app-confirm-dialog
  [visible]="showConfirm"
  title="Remove Mission"
  message="This medical mission record will be permanently removed."
  confirmLabel="Remove"
  cancelLabel="Keep"
  variant="danger"
  icon="bi bi-heartbreak-fill"
  (confirmed)="confirmDelete()"
  (cancelled)="cancelDelete()">
</app-confirm-dialog>

<div class="missions-container">

  <!-- \u{1F4CA} STATS CARDS -->
  <div class="stats-grid">
    <div class="stat-card">
      <div class="stat-icon"><i class="bi bi-calendar-heart"></i></div>
      <div class="stat-info">
        <span>Total Missions</span>
        <h2>{{ stats.totalMissions }}</h2>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-icon"><i class="bi bi-people"></i></div>
      <div class="stat-info">
        <span>Volunteers Engaged</span>
        <h2>{{ stats.totalVolunteers | number }}</h2>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-icon"><i class="bi bi-heart-pulse"></i></div>
      <div class="stat-info">
        <span>Patients Served</span>
        <h2>{{ stats.totalPatients | number }}</h2>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-icon"><i class="bi bi-graph-up"></i></div>
      <div class="stat-info">
        <span>Upcoming Missions</span>
        <h2>{{ stats.upcomingCount }}</h2>
      </div>
    </div>
  </div>

  <!-- \u{1F50D} FILTERS & VIEW TOGGLE -->
  <div class="filters-bar">
    <div class="filter-group">
      <i class="bi bi-search"></i>
      <input type="text" placeholder="Search by title, location..." [(ngModel)]="searchTerm" (input)="applyFilters()">
    </div>
    <div class="filter-group">
      <select [(ngModel)]="statusFilter" (change)="applyFilters()">
        <option value="">All Status</option>
        <option value="upcoming">Upcoming</option>
        <option value="completed">Completed</option>
      </select>
    </div>
    <div class="view-toggle">
      <button (click)="viewMode = 'list'" [class.active]="viewMode === 'list'"><i class="bi bi-table"></i> List</button>
      <button (click)="viewMode = 'calendar'" [class.active]="viewMode === 'calendar'"><i class="bi bi-calendar-week"></i> Calendar</button>
    </div>
    <button class="btn-primary" (click)="openModal()"><i class="bi bi-plus-lg"></i> Create Mission</button>
  </div>

  <!-- LIST VIEW -->
  <div class="card" *ngIf="viewMode === 'list'">
    <div class="table-responsive">
      <table class="missions-table">
        <thead>
          <tr>
            <th>Mission Title</th>
            <th>Date</th>
            <th>Location</th>
            <th>Volunteers</th>
            <th>Patients</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let mission of paginatedMissions">
            <td class="title-cell">
              <strong>{{ mission.title }}</strong>
              <small>{{ getTypeLabel(mission.type) }}</small>
            </td>
            <td>{{ mission.mission_date | date:'MMM d, y' }}</td>
            <td><i class="bi bi-geo-alt"></i> {{ mission.location }}</td>
            <td>
              <div style="display:flex; flex-direction:column; gap:4px; min-width:120px;">
                <div style="display:flex; justify-content:space-between; font-size:12px; color:#4B5C55;">
                  <span><i class="bi bi-person-badge"></i> {{ mission.enrolled_count }} / {{ mission.volunteers_target }}</span>
                  <span [style.color]="mission.enrolled_count >= mission.volunteers_target ? '#DC2626' : '#059669'">
                    {{ mission.enrolled_count >= mission.volunteers_target ? 'Full' : (mission.volunteers_target - mission.enrolled_count) + ' open' }}
                  </span>
                </div>
                <div style="background:#E2E8E6; border-radius:20px; height:6px; overflow:hidden;">
                  <div [style.width.%]="mission.volunteers_target ? (mission.enrolled_count / mission.volunteers_target * 100) : 0"
                       [style.background]="mission.enrolled_count >= mission.volunteers_target ? 'linear-gradient(90deg,#DC2626,#EF4444)' : 'linear-gradient(90deg,#059669,#10B981)'"
                       style="height:100%; border-radius:20px; transition:width .3s ease;"></div>
                </div>
              </div>
            </td>
            <td><i class="bi bi-heart-pulse"></i> {{ mission.patients_served }}</td>
            <td>
              <span class="status-badge" [class.upcoming]="mission.status === 'upcoming'" [class.completed]="mission.status === 'completed'">
                {{ mission.status === 'upcoming' ? 'Upcoming' : 'Completed' }}
              </span>
            </td>
            <td class="actions">
              <button class="icon-btn" title="View Details" (click)="viewDetails(mission)"><i class="bi bi-eye"></i></button>
              <button class="icon-btn" title="Edit" (click)="openModal(mission)"><i class="bi bi-pencil"></i></button>
              <button class="icon-btn danger" title="Delete" (click)="deleteMission(mission.id)"><i class="bi bi-trash"></i></button>
            </td>
          </tr>
          <tr *ngIf="filteredMissions.length === 0">
            <td colspan="7" class="empty-state">No missions found</td>
          </tr>
        </tbody>
       </table>
    </div>
    <!-- Pagination -->
    <div class="pagination" *ngIf="totalPages > 1">
      <button [disabled]="currentPage === 1" (click)="changePage(currentPage-1)">\u2190 Previous</button>
      <span>Page {{ currentPage }} of {{ totalPages }}</span>
      <button [disabled]="currentPage === totalPages" (click)="changePage(currentPage+1)">Next \u2192</button>
    </div>
  </div>

  <!-- CALENDAR VIEW -->
  <div class="card" *ngIf="viewMode === 'calendar'">
    <div class="calendar-header">
      <h3>Upcoming Missions</h3>
      <div class="month-nav">
        <button (click)="shiftMonth(-1)"><i class="bi bi-chevron-left"></i></button>
        <span>{{ calendarMonth | date:'MMMM y' }}</span>
        <button (click)="shiftMonth(1)"><i class="bi bi-chevron-right"></i></button>
      </div>
    </div>
    <div class="calendar-grid">
      <div class="calendar-weekday" *ngFor="let day of weekDays">{{ day }}</div>
      <div *ngFor="let day of calendarDays" class="calendar-day" [class.has-mission]="hasMissionOn(day.date)">
        <div class="day-number">{{ day.dayOfMonth }}</div>
        <div class="mission-dot" *ngIf="hasMissionOn(day.date)"></div>
      </div>
    </div>
  </div>
</div>

<!-- MODAL: Create / Edit Mission -->
<div class="modal" [class.show]="modalVisible" (click)="closeModalOnBackdrop($event)">
  <div class="modal-dialog modal-lg">
    <div class="modal-content">
      <div class="modal-header">
        <h3>{{ isEdit ? 'Edit Mission' : 'New Medical Mission' }}</h3>
        <button class="close-btn" (click)="closeModal()">&times;</button>
      </div>
      <div class="modal-body">
        <form #missionForm="ngForm">
          <div class="form-row">
            <div class="form-group full-width">
              <label>Title *</label>
              <input type="text" class="form-control" [(ngModel)]="form.title" name="title" required>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Date *</label>
              <input type="date" class="form-control" [(ngModel)]="form.mission_date" name="mission_date" required>
            </div>
            <div class="form-group">
              <label>Status</label>
              <select class="form-control" [(ngModel)]="form.status" name="status">
                <option value="upcoming">Upcoming</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label>Location *</label>
            <input type="text" class="form-control" [(ngModel)]="form.location" name="location" required>
          </div>
          <div class="form-group">
            <label>Short Description</label>
            <textarea class="form-control" [(ngModel)]="form.description" rows="2" name="description"></textarea>
          </div>
          <div class="form-group">
            <label>Full Description</label>
            <textarea class="form-control" [(ngModel)]="form.full_description" rows="3" name="full_description"></textarea>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Mission Type</label>
              <select class="form-control" [(ngModel)]="form.type" name="type">
                <option value="medical_mission">Medical Mission</option>
                <option value="community_service">Community Service</option>
                <option value="awareness_drive">Awareness Drive</option>
              </select>
            </div>
            <div class="form-group">
              <label>Organizer</label>
              <input type="text" class="form-control" [(ngModel)]="form.organizer" name="organizer">
            </div>
          </div>
          <div class="form-group">
            <label>Services (comma separated)</label>
            <input type="text" class="form-control" [(ngModel)]="form.services_str" placeholder="e.g., Dental, Eye checkup, Pharmacy" name="services_str">
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Volunteers Target</label>
              <input type="number" class="form-control" [(ngModel)]="form.volunteers_target" name="volunteers_target">
            </div>
            <div class="form-group">
              <label>Patients Served</label>
              <input type="number" class="form-control" [(ngModel)]="form.patients_served" name="patients_served">
            </div>
          </div>
        </form>
      </div>
      <div class="modal-footer">
        <button class="btn-secondary" (click)="closeModal()">Cancel</button>
        <button class="btn-primary" (click)="saveMission()" [disabled]="missionForm.invalid">Save Mission</button>
      </div>
    </div>
  </div>
</div>

<!-- DETAIL MODAL (read-only) -->
<div class="modal" [class.show]="detailModalVisible" (click)="closeDetailModalOnBackdrop($event)">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h3>{{ selectedMission?.title }}</h3>
        <button class="close-btn" (click)="closeDetailModal()">&times;</button>
      </div>
      <div class="modal-body detail-body">
        <div class="detail-item"><i class="bi bi-calendar"></i> <strong>Date:</strong> {{ selectedMission?.mission_date | date:'fullDate' }}</div>
        <div class="detail-item"><i class="bi bi-geo-alt"></i> <strong>Location:</strong> {{ selectedMission?.location }}</div>
        <div class="detail-item"><i class="bi bi-people"></i> <strong>Organizer:</strong> {{ selectedMission?.organizer || 'N/A' }}</div>
        <div class="detail-item"><i class="bi bi-tag"></i> <strong>Type:</strong> {{ getTypeLabel(selectedMission?.type ?? '') }}</div>
        <div class="detail-item"><i class="bi bi-person-badge"></i> <strong>Volunteers:</strong> {{ selectedMission?.enrolled_count || 0 }}</div>
        <div class="detail-item"><i class="bi bi-heart-pulse"></i> <strong>Patients Served:</strong> {{ selectedMission?.patients_served || 0 }}</div>
        <div class="detail-item full"><strong>Description:</strong> {{ selectedMission?.full_description || selectedMission?.description }}</div>
        <div class="detail-item" *ngIf="selectedMission?.services?.length"><strong>Services:</strong> {{ (selectedMission?.services ?? []).join(', ') }}</div>
      <div class="modal-footer">
        <button class="btn-secondary" (click)="closeDetailModal()">Close</button>
      </div>
    </div>
  </div>
</div>`, styles: ['/* src/app/pages/admin/missions/missions.css */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --success: #16A34A;\n  --warning: #D97706;\n  --danger: #DC2626;\n  --info: #0EA5E9;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --shadow-lg: 0 12px 32px rgba(0,0,0,0.12);\n  --r: 12px;\n  --r-lg: 18px;\n  --r-xl: 24px;\n  --t: 200ms ease;\n}\n.missions-container {\n  width: 100%;\n  padding: 28px 32px;\n  background: var(--bg);\n  min-height: 100vh;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (max-width: 1024px) {\n  .missions-container {\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 768px) {\n  .missions-container {\n    padding: 16px;\n  }\n}\n.hero-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 32px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: var(--r-xl);\n  padding: 24px 32px;\n  color: white;\n}\n.hero-header .hero-text h1 {\n  font-size: 28px;\n  font-weight: 800;\n  margin: 0 0 8px;\n  letter-spacing: -0.3px;\n}\n.hero-header .hero-text p {\n  font-size: 14px;\n  font-weight: 500;\n  margin: 0;\n  opacity: 0.9;\n}\n.hero-header .hero-icon {\n  font-size: 48px;\n  background: rgba(255, 255, 255, 0.15);\n  width: 72px;\n  height: 72px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 60px;\n  backdrop-filter: blur(4px);\n}\n@media (max-width: 768px) {\n  .hero-header {\n    flex-direction: column;\n    text-align: center;\n    gap: 16px;\n    padding: 20px 24px;\n  }\n  .hero-header .hero-text h1 {\n    font-size: 24px;\n  }\n  .hero-header .hero-icon {\n    width: 56px;\n    height: 56px;\n    font-size: 32px;\n  }\n}\n.stats-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 20px;\n  margin-bottom: 28px;\n}\n@media (max-width: 1024px) {\n  .stats-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 560px) {\n  .stats-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.stat-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 18px 20px;\n  display: flex;\n  gap: 14px;\n  align-items: center;\n  transition: var(--t);\n  box-shadow: var(--shadow-sm);\n  cursor: pointer;\n}\n.stat-card:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--shadow-md);\n  border-color: var(--accent);\n}\n.stat-card .stat-icon {\n  width: 48px;\n  height: 48px;\n  background: var(--accent-light);\n  border-radius: var(--r);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 24px;\n  color: var(--accent);\n}\n.stat-card .stat-info {\n  flex: 1;\n}\n.stat-card .stat-info span {\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  color: var(--text-medium);\n}\n.stat-card .stat-info h2 {\n  font-size: 28px;\n  font-weight: 800;\n  margin: 4px 0 0;\n  color: var(--text-dark);\n}\n.filters-bar {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  padding: 16px 24px;\n  margin-bottom: 24px;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 20px;\n  align-items: flex-end;\n  box-shadow: var(--shadow-sm);\n}\n@media (max-width: 768px) {\n  .filters-bar {\n    flex-direction: column;\n    align-items: stretch;\n  }\n}\n.filters-bar .filter-group {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.filters-bar .filter-group i {\n  display: none;\n}\n.filters-bar .filter-group input,\n.filters-bar .filter-group select {\n  padding: 8px 12px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  background: var(--card);\n  font-size: 14px;\n  color: var(--text-dark);\n}\n:is(.filters-bar .filter-group input, .filters-bar .filter-group select):focus {\n  outline: none;\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.filters-bar .view-toggle {\n  display: flex;\n  gap: 8px;\n}\n.filters-bar .view-toggle button {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  padding: 7px 16px;\n  border-radius: 30px;\n  font-weight: 700;\n  font-size: 13px;\n  cursor: pointer;\n  color: var(--text-dark);\n  transition: var(--t);\n}\n.filters-bar .view-toggle button i {\n  margin-right: 6px;\n}\n.filters-bar .view-toggle button.active {\n  background: var(--accent);\n  color: white;\n  border-color: var(--accent);\n}\n.filters-bar .view-toggle button:hover:not(.active) {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.filters-bar .btn-primary {\n  background: var(--primary);\n  color: white;\n  border: none;\n  padding: 8px 20px;\n  border-radius: var(--r);\n  font-weight: 700;\n  font-size: 13px;\n}\n.filters-bar .btn-primary:hover {\n  background: var(--primary-hover);\n  transform: translateY(-1px);\n}\n.card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.card:hover {\n  box-shadow: var(--shadow-md);\n}\n.table-responsive {\n  overflow-x: auto;\n}\n.missions-table {\n  width: 100%;\n  border-collapse: collapse;\n}\n.missions-table th,\n.missions-table td {\n  padding: 14px 18px;\n  text-align: left;\n  border-bottom: 1px solid var(--border);\n  font-size: 14px;\n}\n.missions-table th {\n  background: var(--bg);\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  color: var(--text-medium);\n  font-size: 12px;\n}\n.missions-table td {\n  color: var(--text-dark);\n}\n.missions-table .title-cell strong {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--primary);\n}\n.missions-table .title-cell small {\n  font-size: 12px;\n  color: var(--text-muted);\n}\n.missions-table .status-badge {\n  display: inline-block;\n  padding: 5px 12px;\n  border-radius: 30px;\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: capitalize;\n}\n.missions-table .status-badge.upcoming {\n  background: #DBEAFE;\n  color: #1E3A8A;\n}\n.missions-table .status-badge.completed {\n  background: #E5E7EB;\n  color: #1F2937;\n}\n.missions-table .icon-btn {\n  background: none;\n  border: none;\n  width: 34px;\n  height: 34px;\n  border-radius: 8px;\n  font-size: 18px;\n  cursor: pointer;\n  color: var(--text-medium);\n  transition: var(--t);\n}\n.missions-table .icon-btn:hover {\n  background: var(--accent-light);\n  color: var(--accent);\n}\n.missions-table .icon-btn.danger:hover {\n  background: #FEE2E2;\n  color: var(--danger);\n}\n.missions-table .empty-state {\n  text-align: center;\n  padding: 56px;\n  color: var(--text-muted);\n  font-size: 15px;\n}\n.pagination {\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  gap: 16px;\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n}\n.pagination button {\n  background: var(--card);\n  border: 1px solid var(--border);\n  padding: 6px 16px;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  color: var(--text-dark);\n  transition: var(--t);\n}\n.pagination button:hover:not(:disabled) {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.pagination button:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.pagination span {\n  font-size: 13px;\n  color: var(--text-medium);\n}\n.calendar-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 16px 24px;\n  border-bottom: 1px solid var(--border);\n}\n.calendar-header h3 {\n  font-size: 16px;\n  font-weight: 800;\n  margin: 0;\n  color: var(--text-dark);\n}\n.calendar-header .month-nav {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n}\n.calendar-header .month-nav button {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  cursor: pointer;\n}\n.calendar-header .month-nav button:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n}\n.calendar-header .month-nav span {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text-dark);\n}\n.calendar-grid {\n  display: grid;\n  grid-template-columns: repeat(7, 1fr);\n  gap: 8px;\n  padding: 20px;\n}\n.calendar-weekday {\n  text-align: center;\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  color: var(--text-medium);\n  padding: 8px;\n}\n.calendar-day {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  aspect-ratio: 1;\n  padding: 8px;\n  position: relative;\n  transition: var(--t);\n  cursor: pointer;\n}\n.calendar-day:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n}\n.calendar-day .day-number {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text-dark);\n}\n.calendar-day .mission-dot {\n  position: absolute;\n  bottom: 6px;\n  left: 50%;\n  transform: translateX(-50%);\n  width: 8px;\n  height: 8px;\n  background: var(--accent);\n  border-radius: 50%;\n}\n.modal {\n  display: none;\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.65);\n  backdrop-filter: blur(4px);\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n  padding: 20px;\n}\n.modal.show {\n  display: flex;\n}\n.modal .modal-dialog {\n  width: 90%;\n  max-width: 700px;\n  max-height: 88vh;\n  background: var(--card);\n  border-radius: var(--r-xl);\n  overflow-y: auto;\n}\n.modal .modal-dialog.modal-lg {\n  max-width: 800px;\n}\n.modal .modal-content {\n  background: var(--card);\n  border-radius: var(--r-xl);\n  overflow: hidden;\n}\n.modal .modal-header {\n  padding: 18px 24px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.modal .modal-header h3 {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 800;\n}\n.modal .modal-header .close-btn {\n  background: rgba(255, 255, 255, 0.2);\n  border: none;\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  font-size: 20px;\n  cursor: pointer;\n  color: white;\n  transition: var(--t);\n}\n.modal .modal-header .close-btn:hover {\n  background: var(--danger);\n  transform: rotate(90deg);\n}\n.modal .modal-body {\n  padding: 24px;\n  color: var(--text-dark);\n  max-height: 60vh;\n  overflow-y: auto;\n}\n.modal .modal-footer {\n  padding: 16px 24px;\n  border-top: 1px solid var(--border);\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  background: var(--card);\n}\n.form-row {\n  display: flex;\n  gap: 16px;\n  flex-wrap: wrap;\n  margin-bottom: 16px;\n}\n.form-group {\n  flex: 1;\n  min-width: 140px;\n}\n.form-group label {\n  display: block;\n  font-size: 12px;\n  font-weight: 800;\n  margin-bottom: 6px;\n  color: var(--text-medium);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.form-group .form-control {\n  width: 100%;\n  padding: 8px 12px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  font-size: 14px;\n  transition: var(--t);\n  background: var(--card);\n  color: var(--text-dark);\n}\n.form-group .form-control:focus {\n  outline: none;\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(46, 125, 107, 0.1);\n}\n.form-group textarea.form-control {\n  resize: vertical;\n}\n.form-group.full-width {\n  flex: 0 0 100%;\n}\n.btn-secondary {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-dark);\n  padding: 7px 19px;\n  border-radius: var(--r);\n  font-weight: 700;\n  font-size: 13px;\n  cursor: pointer;\n  transition: var(--t);\n}\n.btn-secondary:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.detail-body .detail-item {\n  display: flex;\n  align-items: baseline;\n  gap: 10px;\n  padding: 10px 0;\n  border-bottom: 1px solid var(--border);\n  font-size: 13px;\n  color: var(--text-medium);\n}\n.detail-body .detail-item strong {\n  font-weight: 800;\n  color: var(--text-dark);\n  min-width: 100px;\n}\n.detail-body .detail-item i {\n  color: var(--accent);\n  width: 20px;\n}\n.detail-body .detail-item.full {\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 6px;\n}\n/*# sourceMappingURL=missions.css.map */\n'] }]
  }], () => [{ type: MissionService }, { type: ToastService }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MissionsComponent, { className: "MissionsComponent", filePath: "app/pages/admin/missions/missions.ts", lineNumber: 17 });
})();
export {
  MissionsComponent
};
//# sourceMappingURL=chunk-3XKTLDK7.js.map
