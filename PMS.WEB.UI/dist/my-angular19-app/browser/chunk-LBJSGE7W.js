import {
  MissionService
} from "./chunk-L54A3STK.js";
import {
  ActivatedRoute,
  Router,
  RouterLink,
  RouterModule
} from "./chunk-P42OOR57.js";
import {
  DefaultValueAccessor,
  FormsModule,
  MaxLengthValidator,
  MinValidator,
  NgControlStatus,
  NgModel,
  NumberValueAccessor
} from "./chunk-XKROC2Y7.js";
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
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-NHDL425O.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-YP43Q66R.js";

// src/app/pages/admin/missions/mission-form/mission-form.component.ts
function MissionFormComponent_div_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275element(1, "div", 16);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Loading mission\u2026");
    \u0275\u0275elementEnd()();
  }
}
function MissionFormComponent_div_20_button_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 48);
    \u0275\u0275listener("click", function MissionFormComponent_div_20_button_41_Template_button_click_0_listener() {
      const s_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.addPresetService(s_r4));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r4);
  }
}
function MissionFormComponent_div_20_button_52_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 49);
    \u0275\u0275listener("click", function MissionFormComponent_div_20_button_52_Template_button_click_0_listener() {
      const t_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.form.type = t_r6.value);
    });
    \u0275\u0275element(1, "i", 50);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", ctx_r1.form.type === t_r6.value);
    \u0275\u0275advance();
    \u0275\u0275classMap(t_r6.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r6.label);
  }
}
function MissionFormComponent_div_20_button_57_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 51);
    \u0275\u0275listener("click", function MissionFormComponent_div_20_button_57_Template_button_click_0_listener() {
      const s_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.form.status = s_r8.value);
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("--status-color", s_r8.color);
    \u0275\u0275classProp("active", ctx_r1.form.status === s_r8.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", s_r8.label, " ");
  }
}
function MissionFormComponent_div_20_div_80_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 52)(1, "div", 20);
    \u0275\u0275element(2, "i", 53);
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "Preview");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 54)(6, "div", 55);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "h4", 56);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 57);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 58)(13, "span");
    \u0275\u0275element(14, "i", 59);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span");
    \u0275\u0275element(18, "i", 60);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span");
    \u0275\u0275element(21, "i", 61);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275classMap("type-" + ctx_r1.form.type);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.form.type === "medical_mission" ? "Medical Mission" : ctx_r1.form.type === "community_service" ? "Community Service" : "Awareness Drive", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.form.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.form.description || "(description preview)");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(16, 8, ctx_r1.form.mission_date, "MMM d, y"), "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.form.location || "Location TBD", "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.form.volunteers_target, " volunteers needed");
  }
}
function MissionFormComponent_div_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 17)(1, "div", 18)(2, "div", 19)(3, "div", 20);
    \u0275\u0275element(4, "i", 21);
    \u0275\u0275elementStart(5, "h3");
    \u0275\u0275text(6, "Mission Details");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 22)(8, "label", 23);
    \u0275\u0275text(9, "Title ");
    \u0275\u0275elementStart(10, "span", 24);
    \u0275\u0275text(11, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "input", 25);
    \u0275\u0275twoWayListener("ngModelChange", function MissionFormComponent_div_20_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.title, $event) || (ctx_r1.form.title = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 26);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 22)(16, "label", 23);
    \u0275\u0275text(17, "Short Description");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "textarea", 27);
    \u0275\u0275twoWayListener("ngModelChange", function MissionFormComponent_div_20_Template_textarea_ngModelChange_18_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.description, $event) || (ctx_r1.form.description = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span", 26);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 22)(22, "label", 23);
    \u0275\u0275text(23, "Full Description ");
    \u0275\u0275elementStart(24, "span", 28);
    \u0275\u0275text(25, "Detailed info shown when members open the mission");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "textarea", 29);
    \u0275\u0275twoWayListener("ngModelChange", function MissionFormComponent_div_20_Template_textarea_ngModelChange_26_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.full_description, $event) || (ctx_r1.form.full_description = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "div", 19)(28, "div", 20);
    \u0275\u0275element(29, "i", 30);
    \u0275\u0275elementStart(30, "h3");
    \u0275\u0275text(31, "Services Offered");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 22)(33, "label", 23);
    \u0275\u0275text(34, "Services");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "input", 31);
    \u0275\u0275twoWayListener("ngModelChange", function MissionFormComponent_div_20_Template_input_ngModelChange_35_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.servicesString, $event) || (ctx_r1.servicesString = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "p", 32);
    \u0275\u0275text(37, "Separate multiple services with commas.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "div", 33)(39, "span", 34);
    \u0275\u0275text(40, "Quick add:");
    \u0275\u0275elementEnd();
    \u0275\u0275template(41, MissionFormComponent_div_20_button_41_Template, 2, 1, "button", 35);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(42, "div", 36)(43, "div", 19)(44, "div", 20);
    \u0275\u0275element(45, "i", 37);
    \u0275\u0275elementStart(46, "h3");
    \u0275\u0275text(47, "Mission Settings");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(48, "div", 22)(49, "label", 23);
    \u0275\u0275text(50, "Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "div", 38);
    \u0275\u0275template(52, MissionFormComponent_div_20_button_52_Template, 4, 5, "button", 39);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(53, "div", 22)(54, "label", 23);
    \u0275\u0275text(55, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "div", 40);
    \u0275\u0275template(57, MissionFormComponent_div_20_button_57_Template, 2, 5, "button", 41);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(58, "div", 22)(59, "label", 23);
    \u0275\u0275text(60, "Mission Date ");
    \u0275\u0275elementStart(61, "span", 24);
    \u0275\u0275text(62, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(63, "input", 42);
    \u0275\u0275twoWayListener("ngModelChange", function MissionFormComponent_div_20_Template_input_ngModelChange_63_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.mission_date, $event) || (ctx_r1.form.mission_date = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(64, "div", 22)(65, "label", 23);
    \u0275\u0275text(66, "Location ");
    \u0275\u0275elementStart(67, "span", 24);
    \u0275\u0275text(68, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(69, "input", 43);
    \u0275\u0275twoWayListener("ngModelChange", function MissionFormComponent_div_20_Template_input_ngModelChange_69_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.location, $event) || (ctx_r1.form.location = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(70, "div", 22)(71, "label", 23);
    \u0275\u0275text(72, "Organizer");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(73, "input", 44);
    \u0275\u0275twoWayListener("ngModelChange", function MissionFormComponent_div_20_Template_input_ngModelChange_73_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.organizer, $event) || (ctx_r1.form.organizer = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(74, "div", 45)(75, "label", 23);
    \u0275\u0275text(76, "Volunteer Target");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(77, "input", 46);
    \u0275\u0275twoWayListener("ngModelChange", function MissionFormComponent_div_20_Template_input_ngModelChange_77_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.volunteers_target, $event) || (ctx_r1.form.volunteers_target = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(78, "p", 32);
    \u0275\u0275text(79, "How many volunteers are needed for this mission.");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(80, MissionFormComponent_div_20_div_80_Template, 23, 11, "div", 47);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", (ctx_r1.form.title || "").length, "/150");
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.description);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", (ctx_r1.form.description || "").length, "/300");
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.full_description);
    \u0275\u0275advance(9);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.servicesString);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngForOf", ctx_r1.presetServices);
    \u0275\u0275advance(11);
    \u0275\u0275property("ngForOf", ctx_r1.missionTypes);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngForOf", ctx_r1.statusOptions);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.mission_date);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.location);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.organizer);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.volunteers_target);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.form.title);
  }
}
function MissionFormComponent_div_21_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 71);
    \u0275\u0275element(1, "i", 21);
    \u0275\u0275text(2, " Title, date and location are required. ");
    \u0275\u0275elementEnd();
  }
}
function MissionFormComponent_div_21_span_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 72);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.isEdit ? "Update Mission" : "Create Mission", " ");
  }
}
function MissionFormComponent_div_21_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 73);
    \u0275\u0275element(1, "i", 74);
    \u0275\u0275text(2, " Saving\u2026 ");
    \u0275\u0275elementEnd();
  }
}
function MissionFormComponent_div_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 62)(1, "div", 63);
    \u0275\u0275template(2, MissionFormComponent_div_21_div_2_Template, 3, 0, "div", 64);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 65)(4, "button", 66);
    \u0275\u0275listener("click", function MissionFormComponent_div_21_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancel());
    });
    \u0275\u0275element(5, "i", 67);
    \u0275\u0275text(6, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 68);
    \u0275\u0275listener("click", function MissionFormComponent_div_21_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.save());
    });
    \u0275\u0275template(8, MissionFormComponent_div_21_span_8_Template, 3, 1, "span", 69)(9, MissionFormComponent_div_21_span_9_Template, 3, 0, "span", 70);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", !ctx_r1.isValid);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.isSaving);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", !ctx_r1.isValid || ctx_r1.isSaving);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isSaving);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isSaving);
  }
}
var MissionFormComponent = class _MissionFormComponent {
  route;
  router;
  svc;
  toast;
  isEdit = false;
  editId = null;
  isSaving = false;
  isLoading = false;
  servicesString = "";
  form = this.blank();
  missionTypes = [
    { value: "medical_mission", label: "Medical Mission", icon: "bi-heart-pulse" },
    { value: "community_service", label: "Community Service", icon: "bi-people" },
    { value: "awareness_drive", label: "Awareness Drive", icon: "bi-megaphone" }
  ];
  statusOptions = [
    { value: "upcoming", label: "Upcoming", color: "#3B82F6" },
    { value: "ongoing", label: "Ongoing", color: "#10B981" },
    { value: "completed", label: "Completed", color: "#6B7280" },
    { value: "cancelled", label: "Cancelled", color: "#DC2626" }
  ];
  presetServices = ["General Check-up", "Dental", "Optical", "Medicines", "Blood Pressure", "Blood Sugar", "Counseling", "Nutrition"];
  constructor(route, router, svc, toast) {
    this.route = route;
    this.router = router;
    this.svc = svc;
    this.toast = toast;
  }
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get("id");
    if (id && id !== "new") {
      this.isEdit = true;
      this.editId = +id;
      this.isLoading = true;
      this.svc.getById(this.editId).subscribe({
        next: (res) => {
          this.form = __spreadValues({}, res.data);
          this.servicesString = (res.data.services ?? []).join(", ");
          this.isLoading = false;
        },
        error: () => {
          this.toast.show("Failed to load mission", "danger");
          this.isLoading = false;
          this.router.navigate(["/admin/missions"]);
        }
      });
    }
  }
  blank() {
    return {
      title: "",
      type: "medical_mission",
      mission_date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
      location: "",
      description: "",
      full_description: "",
      organizer: "PMS Admin",
      volunteers_target: 10,
      status: "upcoming",
      services: []
    };
  }
  get isValid() {
    return !!(this.form.title?.trim() && this.form.mission_date && this.form.location?.trim());
  }
  addPresetService(s) {
    const current = this.servicesString ? this.servicesString + ", " + s : s;
    this.servicesString = current;
  }
  save() {
    if (!this.isValid) {
      this.toast.show("Title, date and location are required", "danger");
      return;
    }
    this.isSaving = true;
    const payload = __spreadProps(__spreadValues({}, this.form), {
      services: this.servicesString.split(",").map((s) => s.trim()).filter(Boolean)
    });
    const obs$ = this.isEdit && this.editId ? this.svc.update(this.editId, payload) : this.svc.create(payload);
    obs$.subscribe({
      next: () => {
        this.toast.show(this.isEdit ? "Mission updated" : "Mission created", "success");
        this.router.navigate(["/admin/missions"]);
      },
      error: (err) => {
        this.toast.show(err.error?.message || "Failed to save mission", "danger");
        this.isSaving = false;
      }
    });
  }
  cancel() {
    this.router.navigate(["/admin/missions"]);
  }
  static \u0275fac = function MissionFormComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MissionFormComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(MissionService), \u0275\u0275directiveInject(ToastService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MissionFormComponent, selectors: [["app-mission-form"]], decls: 22, vars: 6, consts: [[1, "form-page"], [1, "page-header"], [1, "breadcrumb"], [1, "back-btn", 3, "click"], [1, "bi", "bi-arrow-left"], [1, "breadcrumb-trail"], ["routerLink", "/admin/missions", 1, "crumb-link"], [1, "bi", "bi-chevron-right", "crumb-sep"], [1, "crumb-current"], [1, "page-title-row"], [1, "page-icon-wrap"], [1, "bi", "bi-heart-pulse-fill"], ["class", "loading-overlay", 4, "ngIf"], ["class", "form-layout", 4, "ngIf"], ["class", "action-bar", 4, "ngIf"], [1, "loading-overlay"], [1, "spinner-ring"], [1, "form-layout"], [1, "form-main"], [1, "form-card"], [1, "card-section-header"], [1, "bi", "bi-info-circle"], [1, "form-group"], [1, "form-label"], [1, "req"], ["type", "text", "placeholder", "e.g. Community Medical Mission \u2013 Barangay Sta. Cruz", "maxlength", "150", 1, "form-input", 3, "ngModelChange", "ngModel"], [1, "char-hint"], ["rows", "2", "placeholder", "Brief summary shown in the mission list\u2026", "maxlength", "300", 1, "form-textarea", 3, "ngModelChange", "ngModel"], [1, "label-hint"], ["rows", "8", "placeholder", "Complete mission details, schedule, what to bring, etc.\u2026", 1, "form-textarea", "content-area", 3, "ngModelChange", "ngModel"], [1, "bi", "bi-clipboard-heart"], ["type", "text", "placeholder", "e.g. General Check-up, Dental, Optical \u2014 comma separated", 1, "form-input", 3, "ngModelChange", "ngModel"], [1, "form-hint"], [1, "tag-presets"], [1, "preset-label"], ["class", "preset-tag", "type", "button", 3, "click", 4, "ngFor", "ngForOf"], [1, "form-sidebar"], [1, "bi", "bi-gear-fill"], [1, "type-grid"], ["class", "type-btn", "type", "button", 3, "active", "click", 4, "ngFor", "ngForOf"], [1, "status-grid"], ["class", "status-btn", "type", "button", 3, "active", "--status-color", "click", 4, "ngFor", "ngForOf"], ["type", "date", 1, "form-input", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "Barangay, Municipality, Province", 1, "form-input", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "Organizing team or person", 1, "form-input", 3, "ngModelChange", "ngModel"], [1, "form-group", 2, "padding-bottom", "20px"], ["type", "number", "min", "1", "placeholder", "10", 1, "form-input", 3, "ngModelChange", "ngModel"], ["class", "form-card preview-card", 4, "ngIf"], ["type", "button", 1, "preset-tag", 3, "click"], ["type", "button", 1, "type-btn", 3, "click"], [1, "bi"], ["type", "button", 1, "status-btn", 3, "click"], [1, "form-card", "preview-card"], [1, "bi", "bi-eye"], [1, "preview-mission"], [1, "preview-type-badge"], [1, "preview-title"], [1, "preview-desc"], [1, "preview-meta"], [1, "bi", "bi-calendar3"], [1, "bi", "bi-geo-alt"], [1, "bi", "bi-people"], [1, "action-bar"], [1, "action-bar-left"], ["class", "validity-status", 4, "ngIf"], [1, "action-bar-right"], [1, "btn-cancel", 3, "click", "disabled"], [1, "bi", "bi-x"], [1, "btn-save", 3, "click", "disabled"], [4, "ngIf"], ["class", "saving-spinner", 4, "ngIf"], [1, "validity-status"], [1, "bi", "bi-check-lg"], [1, "saving-spinner"], [1, "bi", "bi-arrow-repeat", "spin"]], template: function MissionFormComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "button", 3);
      \u0275\u0275listener("click", function MissionFormComponent_Template_button_click_3_listener() {
        return ctx.cancel();
      });
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "span", 5)(6, "a", 6);
      \u0275\u0275text(7, "Missions");
      \u0275\u0275elementEnd();
      \u0275\u0275element(8, "i", 7);
      \u0275\u0275elementStart(9, "span", 8);
      \u0275\u0275text(10);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(11, "div", 9)(12, "div", 10);
      \u0275\u0275element(13, "i", 11);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "div")(15, "h1");
      \u0275\u0275text(16);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "p");
      \u0275\u0275text(18);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275template(19, MissionFormComponent_div_19_Template, 4, 0, "div", 12)(20, MissionFormComponent_div_20_Template, 81, 14, "div", 13)(21, MissionFormComponent_div_21_Template, 10, 5, "div", 14);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate(ctx.isEdit ? "Edit Mission" : "New Mission");
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(ctx.isEdit ? "Edit Mission" : "Create New Mission");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.isEdit ? "Update mission details below" : "Fill in the details to schedule a new mission or community activity");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, DatePipe, FormsModule, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, MaxLengthValidator, MinValidator, NgModel, RouterModule, RouterLink], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --danger: #DC2626;\n  --warning: #D97706;\n  --success: #16A34A;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --r: 12px;\n  --r-lg: 18px;\n  --t: 200ms ease;\n}\n.form-page[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 100vh;\n  background: var(--bg);\n  padding: 28px 32px 120px;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (max-width: 768px) {\n  .form-page[_ngcontent-%COMP%] {\n    padding: 16px 16px 100px;\n  }\n}\n.page-header[_ngcontent-%COMP%] {\n  margin-bottom: 28px;\n}\n.breadcrumb[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 16px;\n}\n.back-btn[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  cursor: pointer;\n  color: var(--text-medium);\n  transition: var(--t);\n  font-size: 16px;\n}\n.back-btn[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.breadcrumb-trail[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 13px;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-link[_ngcontent-%COMP%] {\n  color: var(--accent);\n  text-decoration: none;\n  font-weight: 600;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-link[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-sep[_ngcontent-%COMP%] {\n  color: var(--text-muted);\n  font-size: 11px;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-current[_ngcontent-%COMP%] {\n  color: var(--text-medium);\n  font-weight: 700;\n}\n.page-title-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 16px;\n}\n.page-title-row[_ngcontent-%COMP%]   .page-icon-wrap[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: white;\n  flex-shrink: 0;\n  box-shadow: var(--shadow-sm);\n}\n.page-title-row[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 4px;\n}\n.page-title-row[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-medium);\n  margin: 0;\n}\n.loading-overlay[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 80px;\n  gap: 16px;\n  color: var(--text-muted);\n}\n.loading-overlay[_ngcontent-%COMP%]   .spinner-ring[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border: 3px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n.loading-overlay[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n.form-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 340px;\n  gap: 24px;\n  align-items: start;\n}\n@media (max-width: 1100px) {\n  .form-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.form-main[_ngcontent-%COMP%], \n.form-sidebar[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.form-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.form-card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.card-section-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 14px 20px;\n  border-bottom: 1px solid var(--border);\n  background:\n    linear-gradient(\n      90deg,\n      var(--bg) 0%,\n      var(--card) 100%);\n}\n.card-section-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 18px;\n}\n.card-section-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n}\n.form-group[_ngcontent-%COMP%] {\n  padding: 16px 20px 0;\n}\n.form-group[_ngcontent-%COMP%]:last-of-type {\n  padding-bottom: 20px;\n}\n.form-label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n  margin-bottom: 8px;\n}\n.form-label[_ngcontent-%COMP%]   .req[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.form-label[_ngcontent-%COMP%]   .label-hint[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 400;\n  text-transform: none;\n  letter-spacing: 0;\n  color: var(--text-muted);\n}\n.form-input[_ngcontent-%COMP%], \n.form-textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 10px 14px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  background: var(--bg);\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n  font-family: inherit;\n  transition: var(--t);\n  box-sizing: border-box;\n  resize: vertical;\n}\n.form-input[_ngcontent-%COMP%]:focus, \n.form-textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--accent);\n  background: var(--card);\n  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.1);\n}\n.form-input[_ngcontent-%COMP%]::placeholder, \n.form-textarea[_ngcontent-%COMP%]::placeholder {\n  color: var(--text-muted);\n  font-weight: 400;\n}\n.form-textarea[_ngcontent-%COMP%] {\n  line-height: 1.6;\n}\n.content-area[_ngcontent-%COMP%] {\n  min-height: 180px;\n}\n.char-hint[_ngcontent-%COMP%] {\n  display: block;\n  text-align: right;\n  font-size: 11px;\n  color: var(--text-muted);\n  margin-top: 4px;\n}\n.form-hint[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-muted);\n  margin: 4px 0 0;\n}\n.tag-presets[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 20px 20px;\n}\n.tag-presets[_ngcontent-%COMP%]   .preset-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n}\n.tag-presets[_ngcontent-%COMP%]   .preset-tag[_ngcontent-%COMP%] {\n  padding: 4px 12px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--text-medium);\n  cursor: pointer;\n  transition: var(--t);\n}\n.tag-presets[_ngcontent-%COMP%]   .preset-tag[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.type-grid[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  margin-bottom: 4px;\n}\n.type-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 14px;\n  border: 2px solid var(--border);\n  border-radius: var(--r);\n  background: var(--bg);\n  color: var(--text-medium);\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n  text-align: left;\n}\n.type-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 16px;\n  color: var(--text-muted);\n}\n.type-btn.active[_ngcontent-%COMP%] {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.type-btn.active[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--primary);\n}\n.type-btn[_ngcontent-%COMP%]:hover:not(.active) {\n  border-color: var(--accent);\n  background: rgba(46, 125, 107, 0.04);\n}\n.status-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 6px;\n  margin-bottom: 4px;\n}\n.status-btn[_ngcontent-%COMP%] {\n  padding: 8px 6px;\n  border: 2px solid var(--border);\n  border-radius: var(--r);\n  background: var(--bg);\n  color: var(--text-medium);\n  font-size: 12px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n}\n.status-btn.active[_ngcontent-%COMP%] {\n  border-color: var(--status-color, var(--accent));\n  background: color-mix(in srgb, var(--status-color, var(--accent)) 12%, white);\n  color: var(--status-color, var(--accent));\n}\n.status-btn[_ngcontent-%COMP%]:hover:not(.active) {\n  background: var(--accent-light);\n  border-color: var(--accent);\n}\n.preview-card[_ngcontent-%COMP%]   .card-section-header[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #FFFBEB,\n      var(--card));\n}\n.preview-mission[_ngcontent-%COMP%] {\n  padding: 16px 20px;\n}\n.preview-type-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  font-size: 10px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  margin-bottom: 8px;\n}\n.preview-type-badge.type-medical_mission[_ngcontent-%COMP%] {\n  background: #DBEAFE;\n  color: #1D4ED8;\n}\n.preview-type-badge.type-community_service[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.preview-type-badge.type-awareness_drive[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.preview-title[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 6px;\n  line-height: 1.4;\n}\n.preview-desc[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0 0 10px;\n  line-height: 1.5;\n  font-style: italic;\n}\n.preview-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  font-size: 11px;\n  color: var(--text-muted);\n}\n.preview-meta[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 4px;\n  color: var(--accent);\n}\n.action-bar[_ngcontent-%COMP%] {\n  position: fixed;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  z-index: 100;\n  background: var(--card);\n  border-top: 1px solid var(--border);\n  padding: 16px 32px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.07);\n}\n@media (max-width: 768px) {\n  .action-bar[_ngcontent-%COMP%] {\n    flex-direction: column;\n    gap: 12px;\n    padding: 12px 16px;\n  }\n}\n.action-bar-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n.action-bar-right[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n}\n.validity-status[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  color: var(--text-muted);\n}\n.validity-status[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--warning);\n  font-size: 14px;\n}\n.btn-cancel[_ngcontent-%COMP%], \n.btn-save[_ngcontent-%COMP%] {\n  padding: 11px 24px;\n  border-radius: 10px;\n  font-size: 14px;\n  font-weight: 800;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  transition: var(--t);\n  border: none;\n}\n.btn-cancel[_ngcontent-%COMP%]:disabled, \n.btn-save[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n  transform: none !important;\n}\n.btn-cancel[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-medium);\n}\n.btn-cancel[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: var(--danger);\n  color: var(--danger);\n  background: #FFF5F5;\n}\n.btn-save[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  box-shadow: 0 2px 8px rgba(20, 54, 45, 0.3);\n}\n.btn-save[_ngcontent-%COMP%]:hover:not(:disabled) {\n  transform: translateY(-1px);\n  box-shadow: 0 4px 16px rgba(20, 54, 45, 0.35);\n}\n.saving-spinner[_ngcontent-%COMP%]   .spin[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n  display: inline-block;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=mission-form.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MissionFormComponent, [{
    type: Component,
    args: [{ selector: "app-mission-form", standalone: true, imports: [CommonModule, FormsModule, RouterModule], template: `<div class="form-page">

  <!-- Page Header -->
  <div class="page-header">
    <div class="breadcrumb">
      <button class="back-btn" (click)="cancel()">
        <i class="bi bi-arrow-left"></i>
      </button>
      <span class="breadcrumb-trail">
        <a routerLink="/admin/missions" class="crumb-link">Missions</a>
        <i class="bi bi-chevron-right crumb-sep"></i>
        <span class="crumb-current">{{ isEdit ? 'Edit Mission' : 'New Mission' }}</span>
      </span>
    </div>
    <div class="page-title-row">
      <div class="page-icon-wrap">
        <i class="bi bi-heart-pulse-fill"></i>
      </div>
      <div>
        <h1>{{ isEdit ? 'Edit Mission' : 'Create New Mission' }}</h1>
        <p>{{ isEdit ? 'Update mission details below' : 'Fill in the details to schedule a new mission or community activity' }}</p>
      </div>
    </div>
  </div>

  <!-- Loading -->
  <div class="loading-overlay" *ngIf="isLoading">
    <div class="spinner-ring"></div>
    <p>Loading mission\u2026</p>
  </div>

  <!-- Form Layout -->
  <div class="form-layout" *ngIf="!isLoading">

    <!-- LEFT: Main -->
    <div class="form-main">

      <!-- Basic Info -->
      <div class="form-card">
        <div class="card-section-header">
          <i class="bi bi-info-circle"></i>
          <h3>Mission Details</h3>
        </div>

        <div class="form-group">
          <label class="form-label">Title <span class="req">*</span></label>
          <input type="text" class="form-input" [(ngModel)]="form.title"
                 placeholder="e.g. Community Medical Mission \u2013 Barangay Sta. Cruz"
                 maxlength="150" />
          <span class="char-hint">{{ (form.title || '').length }}/150</span>
        </div>

        <div class="form-group">
          <label class="form-label">Short Description</label>
          <textarea class="form-textarea" [(ngModel)]="form.description" rows="2"
                    placeholder="Brief summary shown in the mission list\u2026"
                    maxlength="300"></textarea>
          <span class="char-hint">{{ (form.description || '').length }}/300</span>
        </div>

        <div class="form-group">
          <label class="form-label">Full Description
            <span class="label-hint">Detailed info shown when members open the mission</span>
          </label>
          <textarea class="form-textarea content-area" [(ngModel)]="form.full_description" rows="8"
                    placeholder="Complete mission details, schedule, what to bring, etc.\u2026"></textarea>
        </div>
      </div>

      <!-- Services -->
      <div class="form-card">
        <div class="card-section-header">
          <i class="bi bi-clipboard-heart"></i>
          <h3>Services Offered</h3>
        </div>

        <div class="form-group">
          <label class="form-label">Services</label>
          <input type="text" class="form-input" [(ngModel)]="servicesString"
                 placeholder="e.g. General Check-up, Dental, Optical \u2014 comma separated" />
          <p class="form-hint">Separate multiple services with commas.</p>
        </div>

        <div class="tag-presets">
          <span class="preset-label">Quick add:</span>
          <button *ngFor="let s of presetServices"
                  class="preset-tag" type="button"
                  (click)="addPresetService(s)">{{ s }}</button>
        </div>
      </div>

    </div>

    <!-- RIGHT: Settings Sidebar -->
    <div class="form-sidebar">

      <!-- Mission Settings -->
      <div class="form-card">
        <div class="card-section-header">
          <i class="bi bi-gear-fill"></i>
          <h3>Mission Settings</h3>
        </div>

        <!-- Type -->
        <div class="form-group">
          <label class="form-label">Type</label>
          <div class="type-grid">
            <button *ngFor="let t of missionTypes"
                    class="type-btn"
                    [class.active]="form.type === t.value"
                    (click)="form.type = $any(t.value)"
                    type="button">
              <i class="bi" [class]="t.icon"></i>
              <span>{{ t.label }}</span>
            </button>
          </div>
        </div>

        <!-- Status -->
        <div class="form-group">
          <label class="form-label">Status</label>
          <div class="status-grid">
            <button *ngFor="let s of statusOptions"
                    class="status-btn"
                    [class.active]="form.status === s.value"
                    [style.--status-color]="s.color"
                    (click)="form.status = $any(s.value)"
                    type="button">
              {{ s.label }}
            </button>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Mission Date <span class="req">*</span></label>
          <input type="date" class="form-input" [(ngModel)]="form.mission_date" />
        </div>

        <div class="form-group">
          <label class="form-label">Location <span class="req">*</span></label>
          <input type="text" class="form-input" [(ngModel)]="form.location"
                 placeholder="Barangay, Municipality, Province" />
        </div>

        <div class="form-group">
          <label class="form-label">Organizer</label>
          <input type="text" class="form-input" [(ngModel)]="form.organizer"
                 placeholder="Organizing team or person" />
        </div>

        <div class="form-group" style="padding-bottom: 20px;">
          <label class="form-label">Volunteer Target</label>
          <input type="number" class="form-input" [(ngModel)]="form.volunteers_target"
                 min="1" placeholder="10" />
          <p class="form-hint">How many volunteers are needed for this mission.</p>
        </div>
      </div>

      <!-- Live Preview -->
      <div class="form-card preview-card" *ngIf="form.title">
        <div class="card-section-header">
          <i class="bi bi-eye"></i>
          <h3>Preview</h3>
        </div>
        <div class="preview-mission">
          <div class="preview-type-badge" [class]="'type-' + form.type">
            {{ form.type === 'medical_mission' ? 'Medical Mission' :
               form.type === 'community_service' ? 'Community Service' : 'Awareness Drive' }}
          </div>
          <h4 class="preview-title">{{ form.title }}</h4>
          <p class="preview-desc">{{ form.description || '(description preview)' }}</p>
          <div class="preview-meta">
            <span><i class="bi bi-calendar3"></i> {{ form.mission_date | date:'MMM d, y' }}</span>
            <span><i class="bi bi-geo-alt"></i> {{ form.location || 'Location TBD' }}</span>
            <span><i class="bi bi-people"></i> {{ form.volunteers_target }} volunteers needed</span>
          </div>
        </div>
      </div>

    </div>
  </div>

  <!-- Bottom Action Bar -->
  <div class="action-bar" *ngIf="!isLoading">
    <div class="action-bar-left">
      <div class="validity-status" *ngIf="!isValid">
        <i class="bi bi-info-circle"></i>
        Title, date and location are required.
      </div>
    </div>
    <div class="action-bar-right">
      <button class="btn-cancel" (click)="cancel()" [disabled]="isSaving">
        <i class="bi bi-x"></i> Cancel
      </button>
      <button class="btn-save" (click)="save()" [disabled]="!isValid || isSaving">
        <span *ngIf="!isSaving">
          <i class="bi bi-check-lg"></i>
          {{ isEdit ? 'Update Mission' : 'Create Mission' }}
        </span>
        <span *ngIf="isSaving" class="saving-spinner">
          <i class="bi bi-arrow-repeat spin"></i> Saving\u2026
        </span>
      </button>
    </div>
  </div>

</div>
`, styles: ['/* src/app/pages/admin/missions/mission-form/mission-form.component.scss */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --danger: #DC2626;\n  --warning: #D97706;\n  --success: #16A34A;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --r: 12px;\n  --r-lg: 18px;\n  --t: 200ms ease;\n}\n.form-page {\n  width: 100%;\n  min-height: 100vh;\n  background: var(--bg);\n  padding: 28px 32px 120px;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (max-width: 768px) {\n  .form-page {\n    padding: 16px 16px 100px;\n  }\n}\n.page-header {\n  margin-bottom: 28px;\n}\n.breadcrumb {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 16px;\n}\n.back-btn {\n  width: 36px;\n  height: 36px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  cursor: pointer;\n  color: var(--text-medium);\n  transition: var(--t);\n  font-size: 16px;\n}\n.back-btn:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.breadcrumb-trail {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 13px;\n}\n.breadcrumb-trail .crumb-link {\n  color: var(--accent);\n  text-decoration: none;\n  font-weight: 600;\n}\n.breadcrumb-trail .crumb-link:hover {\n  text-decoration: underline;\n}\n.breadcrumb-trail .crumb-sep {\n  color: var(--text-muted);\n  font-size: 11px;\n}\n.breadcrumb-trail .crumb-current {\n  color: var(--text-medium);\n  font-weight: 700;\n}\n.page-title-row {\n  display: flex;\n  align-items: flex-start;\n  gap: 16px;\n}\n.page-title-row .page-icon-wrap {\n  width: 52px;\n  height: 52px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: white;\n  flex-shrink: 0;\n  box-shadow: var(--shadow-sm);\n}\n.page-title-row h1 {\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 4px;\n}\n.page-title-row p {\n  font-size: 13px;\n  color: var(--text-medium);\n  margin: 0;\n}\n.loading-overlay {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 80px;\n  gap: 16px;\n  color: var(--text-muted);\n}\n.loading-overlay .spinner-ring {\n  width: 40px;\n  height: 40px;\n  border: 3px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n}\n.loading-overlay p {\n  font-size: 14px;\n}\n.form-layout {\n  display: grid;\n  grid-template-columns: 1fr 340px;\n  gap: 24px;\n  align-items: start;\n}\n@media (max-width: 1100px) {\n  .form-layout {\n    grid-template-columns: 1fr;\n  }\n}\n.form-main,\n.form-sidebar {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.form-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.form-card:hover {\n  box-shadow: var(--shadow-md);\n}\n.card-section-header {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 14px 20px;\n  border-bottom: 1px solid var(--border);\n  background:\n    linear-gradient(\n      90deg,\n      var(--bg) 0%,\n      var(--card) 100%);\n}\n.card-section-header i {\n  color: var(--accent);\n  font-size: 18px;\n}\n.card-section-header h3 {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n}\n.form-group {\n  padding: 16px 20px 0;\n}\n.form-group:last-of-type {\n  padding-bottom: 20px;\n}\n.form-label {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n  margin-bottom: 8px;\n}\n.form-label .req {\n  color: var(--danger);\n}\n.form-label .label-hint {\n  font-size: 11px;\n  font-weight: 400;\n  text-transform: none;\n  letter-spacing: 0;\n  color: var(--text-muted);\n}\n.form-input,\n.form-textarea {\n  width: 100%;\n  padding: 10px 14px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  background: var(--bg);\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n  font-family: inherit;\n  transition: var(--t);\n  box-sizing: border-box;\n  resize: vertical;\n}\n.form-input:focus,\n.form-textarea:focus {\n  outline: none;\n  border-color: var(--accent);\n  background: var(--card);\n  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.1);\n}\n.form-input::placeholder,\n.form-textarea::placeholder {\n  color: var(--text-muted);\n  font-weight: 400;\n}\n.form-textarea {\n  line-height: 1.6;\n}\n.content-area {\n  min-height: 180px;\n}\n.char-hint {\n  display: block;\n  text-align: right;\n  font-size: 11px;\n  color: var(--text-muted);\n  margin-top: 4px;\n}\n.form-hint {\n  font-size: 11px;\n  color: var(--text-muted);\n  margin: 4px 0 0;\n}\n.tag-presets {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 20px 20px;\n}\n.tag-presets .preset-label {\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n}\n.tag-presets .preset-tag {\n  padding: 4px 12px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--text-medium);\n  cursor: pointer;\n  transition: var(--t);\n}\n.tag-presets .preset-tag:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.type-grid {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  margin-bottom: 4px;\n}\n.type-btn {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 14px;\n  border: 2px solid var(--border);\n  border-radius: var(--r);\n  background: var(--bg);\n  color: var(--text-medium);\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--t);\n  text-align: left;\n}\n.type-btn i {\n  font-size: 16px;\n  color: var(--text-muted);\n}\n.type-btn.active {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.type-btn.active i {\n  color: var(--primary);\n}\n.type-btn:hover:not(.active) {\n  border-color: var(--accent);\n  background: rgba(46, 125, 107, 0.04);\n}\n.status-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 6px;\n  margin-bottom: 4px;\n}\n.status-btn {\n  padding: 8px 6px;\n  border: 2px solid var(--border);\n  border-radius: var(--r);\n  background: var(--bg);\n  color: var(--text-medium);\n  font-size: 12px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n}\n.status-btn.active {\n  border-color: var(--status-color, var(--accent));\n  background: color-mix(in srgb, var(--status-color, var(--accent)) 12%, white);\n  color: var(--status-color, var(--accent));\n}\n.status-btn:hover:not(.active) {\n  background: var(--accent-light);\n  border-color: var(--accent);\n}\n.preview-card .card-section-header {\n  background:\n    linear-gradient(\n      90deg,\n      #FFFBEB,\n      var(--card));\n}\n.preview-mission {\n  padding: 16px 20px;\n}\n.preview-type-badge {\n  display: inline-block;\n  font-size: 10px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  margin-bottom: 8px;\n}\n.preview-type-badge.type-medical_mission {\n  background: #DBEAFE;\n  color: #1D4ED8;\n}\n.preview-type-badge.type-community_service {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.preview-type-badge.type-awareness_drive {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.preview-title {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 6px;\n  line-height: 1.4;\n}\n.preview-desc {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0 0 10px;\n  line-height: 1.5;\n  font-style: italic;\n}\n.preview-meta {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  font-size: 11px;\n  color: var(--text-muted);\n}\n.preview-meta i {\n  margin-right: 4px;\n  color: var(--accent);\n}\n.action-bar {\n  position: fixed;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  z-index: 100;\n  background: var(--card);\n  border-top: 1px solid var(--border);\n  padding: 16px 32px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.07);\n}\n@media (max-width: 768px) {\n  .action-bar {\n    flex-direction: column;\n    gap: 12px;\n    padding: 12px 16px;\n  }\n}\n.action-bar-left {\n  display: flex;\n  align-items: center;\n}\n.action-bar-right {\n  display: flex;\n  gap: 12px;\n}\n.validity-status {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  color: var(--text-muted);\n}\n.validity-status i {\n  color: var(--warning);\n  font-size: 14px;\n}\n.btn-cancel,\n.btn-save {\n  padding: 11px 24px;\n  border-radius: 10px;\n  font-size: 14px;\n  font-weight: 800;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  transition: var(--t);\n  border: none;\n}\n.btn-cancel:disabled,\n.btn-save:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n  transform: none !important;\n}\n.btn-cancel {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-medium);\n}\n.btn-cancel:hover:not(:disabled) {\n  border-color: var(--danger);\n  color: var(--danger);\n  background: #FFF5F5;\n}\n.btn-save {\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  box-shadow: 0 2px 8px rgba(20, 54, 45, 0.3);\n}\n.btn-save:hover:not(:disabled) {\n  transform: translateY(-1px);\n  box-shadow: 0 4px 16px rgba(20, 54, 45, 0.35);\n}\n.saving-spinner .spin {\n  animation: spin 0.8s linear infinite;\n  display: inline-block;\n}\n@keyframes spin {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=mission-form.component.css.map */\n'] }]
  }], () => [{ type: ActivatedRoute }, { type: Router }, { type: MissionService }, { type: ToastService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MissionFormComponent, { className: "MissionFormComponent", filePath: "app/pages/admin/missions/mission-form/mission-form.component.ts", lineNumber: 16 });
})();
export {
  MissionFormComponent
};
//# sourceMappingURL=chunk-LBJSGE7W.js.map
