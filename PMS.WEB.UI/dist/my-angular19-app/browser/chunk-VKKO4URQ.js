import {
  ElectionService
} from "./chunk-BPOXTTNP.js";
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
  NgSelectOption,
  NumberValueAccessor,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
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
  TitleCasePipe,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-NHDL425O.js";
import {
  __async
} from "./chunk-YP43Q66R.js";

// src/app/pages/admin/elections/election-form/election-form.component.ts
function ElectionFormComponent_ng_container_64_button_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 55);
    \u0275\u0275listener("click", function ElectionFormComponent_ng_container_64_button_9_Template_button_click_0_listener() {
      const p_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.addPresetPosition(p_r3));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r3);
  }
}
function ElectionFormComponent_ng_container_64_div_11_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 72);
    \u0275\u0275listener("click", function ElectionFormComponent_ng_container_64_div_11_button_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const pi_r7 = \u0275\u0275nextContext().index;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.removePosition(pi_r7));
    });
    \u0275\u0275element(1, "i", 73);
    \u0275\u0275text(2, " Remove ");
    \u0275\u0275elementEnd();
  }
}
function ElectionFormComponent_ng_container_64_div_11_div_22_button_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 81);
    \u0275\u0275listener("click", function ElectionFormComponent_ng_container_64_div_11_div_22_button_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const ci_r12 = \u0275\u0275nextContext().index;
      const pi_r7 = \u0275\u0275nextContext().index;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.removeCandidate(pi_r7, ci_r12));
    });
    \u0275\u0275element(1, "i", 43);
    \u0275\u0275elementEnd();
  }
}
function ElectionFormComponent_ng_container_64_div_11_div_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 74)(1, "div", 75);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 76)(4, "input", 77);
    \u0275\u0275twoWayListener("ngModelChange", function ElectionFormComponent_ng_container_64_div_11_div_22_Template_input_ngModelChange_4_listener($event) {
      const cand_r10 = \u0275\u0275restoreView(_r9).$implicit;
      \u0275\u0275twoWayBindingSet(cand_r10.name, $event) || (cand_r10.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "input", 78);
    \u0275\u0275twoWayListener("ngModelChange", function ElectionFormComponent_ng_container_64_div_11_div_22_Template_input_ngModelChange_5_listener($event) {
      const cand_r10 = \u0275\u0275restoreView(_r9).$implicit;
      \u0275\u0275twoWayBindingSet(cand_r10.specialty, $event) || (cand_r10.specialty = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "input", 79);
    \u0275\u0275twoWayListener("ngModelChange", function ElectionFormComponent_ng_container_64_div_11_div_22_Template_input_ngModelChange_6_listener($event) {
      const cand_r10 = \u0275\u0275restoreView(_r9).$implicit;
      \u0275\u0275twoWayBindingSet(cand_r10.bio, $event) || (cand_r10.bio = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, ElectionFormComponent_ng_container_64_div_11_div_22_button_7_Template, 2, 0, "button", 80);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cand_r10 = ctx.$implicit;
    const ci_r12 = ctx.index;
    const pos_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ci_r12 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", cand_r10.name);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", cand_r10.specialty);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", cand_r10.bio);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", pos_r8.candidates.length > 1);
  }
}
function ElectionFormComponent_ng_container_64_div_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 56)(1, "div", 57)(2, "div", 58);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, ElectionFormComponent_ng_container_64_div_11_button_4_Template, 3, 0, "button", 59);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 60)(6, "div", 61)(7, "label", 18);
    \u0275\u0275text(8, "Position Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "input", 62);
    \u0275\u0275twoWayListener("ngModelChange", function ElectionFormComponent_ng_container_64_div_11_Template_input_ngModelChange_9_listener($event) {
      const pos_r8 = \u0275\u0275restoreView(_r5).$implicit;
      \u0275\u0275twoWayBindingSet(pos_r8.name, $event) || (pos_r8.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 63)(11, "label", 18);
    \u0275\u0275text(12, "Max Votes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "input", 64);
    \u0275\u0275twoWayListener("ngModelChange", function ElectionFormComponent_ng_container_64_div_11_Template_input_ngModelChange_13_listener($event) {
      const pos_r8 = \u0275\u0275restoreView(_r5).$implicit;
      \u0275\u0275twoWayBindingSet(pos_r8.max_votes, $event) || (pos_r8.max_votes = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 65)(15, "div", 66)(16, "span", 67);
    \u0275\u0275element(17, "i", 68);
    \u0275\u0275text(18, " Candidates");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "button", 69);
    \u0275\u0275listener("click", function ElectionFormComponent_ng_container_64_div_11_Template_button_click_19_listener() {
      const pi_r7 = \u0275\u0275restoreView(_r5).index;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.addCandidate(pi_r7));
    });
    \u0275\u0275element(20, "i", 70);
    \u0275\u0275text(21, " Add Candidate ");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(22, ElectionFormComponent_ng_container_64_div_11_div_22_Template, 8, 5, "div", 71);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const pos_r8 = ctx.$implicit;
    const pi_r7 = ctx.index;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Position ", pi_r7 + 1, "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.positions.length > 1);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", pos_r8.name);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", pos_r8.max_votes);
    \u0275\u0275advance(9);
    \u0275\u0275property("ngForOf", pos_r8.candidates);
  }
}
function ElectionFormComponent_ng_container_64_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 14)(2, "div", 15);
    \u0275\u0275element(3, "i", 46);
    \u0275\u0275elementStart(4, "h3");
    \u0275\u0275text(5, "Positions & Candidates");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 47)(7, "span", 48);
    \u0275\u0275text(8, "Quick add position:");
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, ElectionFormComponent_ng_container_64_button_9_Template, 2, 1, "button", 49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 50);
    \u0275\u0275template(11, ElectionFormComponent_ng_container_64_div_11_Template, 23, 5, "div", 51);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 52)(13, "button", 53);
    \u0275\u0275listener("click", function ElectionFormComponent_ng_container_64_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.addPosition());
    });
    \u0275\u0275element(14, "i", 54);
    \u0275\u0275text(15, " Add Another Position ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275property("ngForOf", ctx_r3.commonPositions);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r3.positions);
  }
}
function ElectionFormComponent_div_65_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 82);
    \u0275\u0275element(1, "i", 83);
    \u0275\u0275elementStart(2, "div")(3, "strong");
    \u0275\u0275text(4, "Editing Limitations");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Position and candidate changes are managed separately after election creation. Use the status dropdown above to open or close voting.");
    \u0275\u0275elementEnd()()();
  }
}
function ElectionFormComponent_div_67_p_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 96);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.form.description);
  }
}
function ElectionFormComponent_div_67_div_27_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 100);
    \u0275\u0275element(1, "i", 46);
    \u0275\u0275text(2);
    \u0275\u0275elementStart(3, "span", 101);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const p_r13 = ctx.$implicit;
    \u0275\u0275classProp("empty", !p_r13.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", p_r13.name || "(unnamed position)", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", p_r13.candidates.length, " candidate", p_r13.candidates.length !== 1 ? "s" : "", "");
  }
}
function ElectionFormComponent_div_67_div_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 97)(1, "div", 98);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, ElectionFormComponent_div_67_div_27_div_3_Template, 5, 5, "div", 99);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r3.positions.length, " Position", ctx_r3.positions.length !== 1 ? "s" : "", "");
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r3.positions);
  }
}
function ElectionFormComponent_div_67_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 84)(1, "div", 15);
    \u0275\u0275element(2, "i", 85);
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "Preview");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 86)(6, "span", 87);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "h4", 88);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, ElectionFormComponent_div_67_p_11_Template, 2, 1, "p", 89);
    \u0275\u0275elementStart(12, "div", 90)(13, "div", 91)(14, "span", 92);
    \u0275\u0275text(15, "Starts");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 93);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 94);
    \u0275\u0275text(20, "\u2192");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 91)(22, "span", 92);
    \u0275\u0275text(23, "Ends");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "span", 93);
    \u0275\u0275text(25);
    \u0275\u0275pipe(26, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(27, ElectionFormComponent_div_67_div_27_Template, 4, 3, "div", 95);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275classMap("status-" + ctx_r3.form.status);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 8, ctx_r3.form.status), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r3.form.title);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.form.description);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(18, 10, ctx_r3.form.start_date, "MMM d, y"));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(26, 13, ctx_r3.form.end_date, "MMM d, y"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", !ctx_r3.isEdit && ctx_r3.positions.length > 0);
  }
}
function ElectionFormComponent_div_104_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 102);
    \u0275\u0275element(1, "i", 16);
    \u0275\u0275text(2, " Title, start date and end date are required. ");
    \u0275\u0275elementEnd();
  }
}
function ElectionFormComponent_span_110_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 103);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r3.isEdit ? "Save Changes" : "Create Election", " ");
  }
}
function ElectionFormComponent_span_111_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 104);
    \u0275\u0275element(1, "i", 105);
    \u0275\u0275text(2, " Creating\u2026 ");
    \u0275\u0275elementEnd();
  }
}
var ElectionFormComponent = class _ElectionFormComponent {
  route;
  router;
  svc;
  toast;
  isEdit = false;
  editId = null;
  isSaving = false;
  isLoading = false;
  form = {
    title: "",
    description: "",
    start_date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
    end_date: "",
    status: "draft"
  };
  positions = [
    { name: "", max_votes: 1, candidates: [{ name: "", specialty: "", bio: "" }] }
  ];
  commonPositions = [
    "President",
    "Vice President",
    "Secretary",
    "Treasurer",
    "Auditor",
    "PRO",
    "Board Member",
    "Director"
  ];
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
      const state = history.state;
      if (state?.election) {
        const e = state.election;
        this.form = {
          title: e.title ?? "",
          description: e.description ?? "",
          start_date: e.start_date?.slice(0, 10) ?? "",
          end_date: e.end_date?.slice(0, 10) ?? "",
          status: e.status ?? "draft"
        };
      }
    }
  }
  get isValid() {
    return !!(this.form.title.trim() && this.form.start_date && this.form.end_date);
  }
  // ── Position management ──
  addPosition() {
    this.positions.push({ name: "", max_votes: 1, candidates: [{ name: "", specialty: "", bio: "" }] });
  }
  removePosition(i) {
    this.positions.splice(i, 1);
  }
  addPresetPosition(name) {
    this.positions.push({ name, max_votes: 1, candidates: [{ name: "", specialty: "", bio: "" }] });
  }
  // ── Candidate management ──
  addCandidate(pi) {
    this.positions[pi].candidates.push({ name: "", specialty: "", bio: "" });
  }
  removeCandidate(pi, ci) {
    this.positions[pi].candidates.splice(ci, 1);
  }
  save() {
    return __async(this, null, function* () {
      if (!this.isValid) {
        this.toast.show("Title, start date and end date are required", "danger");
        return;
      }
      this.isSaving = true;
      if (this.isEdit && this.editId) {
        this.svc.setStatus(this.editId, this.form.status).subscribe({
          next: () => {
            this.toast.show("Election updated", "success");
            this.router.navigate(["/admin/elections"]);
          },
          error: (err) => {
            this.toast.show(err.error?.message || "Failed to update", "danger");
            this.isSaving = false;
          }
        });
        return;
      }
      this.svc.create({
        title: this.form.title,
        description: this.form.description,
        start_date: this.form.start_date,
        end_date: this.form.end_date
      }).subscribe({
        next: (res) => __async(this, null, function* () {
          const electionId = res.id;
          try {
            for (const pos of this.positions) {
              if (!pos.name.trim())
                continue;
              const posRes = yield this.svc.addPosition(electionId, { name: pos.name, max_votes: pos.max_votes, sort_order: 0 }).toPromise();
              const posId = posRes.id;
              for (const cand of pos.candidates) {
                if (!cand.name.trim())
                  continue;
                yield this.svc.addCandidate(posId, { name: cand.name, specialty: cand.specialty, bio: cand.bio }).toPromise();
              }
            }
            this.toast.show("Election created successfully", "success");
            this.router.navigate(["/admin/elections"]);
          } catch {
            this.toast.show("Election created but some positions/candidates may have failed", "warning");
            this.router.navigate(["/admin/elections"]);
          }
        }),
        error: (err) => {
          this.toast.show(err.error?.message || "Failed to create election", "danger");
          this.isSaving = false;
        }
      });
    });
  }
  cancel() {
    this.router.navigate(["/admin/elections"]);
  }
  static \u0275fac = function ElectionFormComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ElectionFormComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ElectionService), \u0275\u0275directiveInject(ToastService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ElectionFormComponent, selectors: [["app-election-form"]], decls: 112, vars: 16, consts: [[1, "form-page"], [1, "page-header"], [1, "breadcrumb"], [1, "back-btn", 3, "click"], [1, "bi", "bi-arrow-left"], [1, "breadcrumb-trail"], ["routerLink", "/admin/elections", 1, "crumb-link"], [1, "bi", "bi-chevron-right", "crumb-sep"], [1, "crumb-current"], [1, "page-title-row"], [1, "page-icon-wrap"], [1, "bi", "bi-ballot-fill"], [1, "form-layout"], [1, "form-main"], [1, "form-card"], [1, "card-section-header"], [1, "bi", "bi-info-circle"], [1, "form-group"], [1, "form-label"], [1, "req"], ["type", "text", "placeholder", "e.g. PMS Board of Directors Election 2026", "maxlength", "200", 1, "form-input", 3, "ngModelChange", "ngModel"], ["rows", "3", "placeholder", "Brief description of this election and what members are voting for\u2026", 1, "form-textarea", 3, "ngModelChange", "ngModel"], [1, "form-row-3"], ["type", "date", 1, "form-input", 3, "ngModelChange", "ngModel"], [1, "form-group", 2, "padding-bottom", "20px"], [1, "form-input", 3, "ngModelChange", "ngModel"], ["value", "draft"], ["value", "active"], ["value", "closed"], [1, "form-hint"], [4, "ngIf"], ["class", "edit-note-card", 4, "ngIf"], [1, "form-sidebar"], ["class", "form-card preview-card", 4, "ngIf"], [1, "bi", "bi-lightbulb"], [1, "tips-body"], [1, "tip-item"], [1, "bi", "bi-check-circle-fill"], [1, "action-bar"], [1, "action-bar-left"], ["class", "validity-status", 4, "ngIf"], [1, "action-bar-right"], [1, "btn-cancel", 3, "click", "disabled"], [1, "bi", "bi-x"], [1, "btn-save", 3, "click", "disabled"], ["class", "saving-spinner", 4, "ngIf"], [1, "bi", "bi-person-workspace"], [1, "position-presets"], [1, "preset-label"], ["type", "button", "class", "preset-tag", 3, "click", 4, "ngFor", "ngForOf"], [1, "positions-list"], ["class", "position-block", 4, "ngFor", "ngForOf"], [1, "add-position-row"], ["type", "button", 1, "btn-add-pos", 3, "click"], [1, "bi", "bi-plus-circle-fill"], ["type", "button", 1, "preset-tag", 3, "click"], [1, "position-block"], [1, "position-header"], [1, "position-number"], ["type", "button", "class", "btn-remove-pos", 3, "click", 4, "ngIf"], [1, "pos-fields"], [1, "form-group", 2, "flex", "2"], ["type", "text", "placeholder", "e.g. President", 1, "form-input", 3, "ngModelChange", "ngModel"], [1, "form-group", 2, "flex", "0 0 100px"], ["type", "number", "min", "1", 1, "form-input", 3, "ngModelChange", "ngModel"], [1, "candidates-section"], [1, "candidates-header"], [1, "cand-title"], [1, "bi", "bi-people"], ["type", "button", 1, "btn-add-cand", 3, "click"], [1, "bi", "bi-plus-circle"], ["class", "candidate-row", 4, "ngFor", "ngForOf"], ["type", "button", 1, "btn-remove-pos", 3, "click"], [1, "bi", "bi-x-lg"], [1, "candidate-row"], [1, "cand-num"], [1, "cand-fields"], ["type", "text", "placeholder", "Full name", 1, "form-input", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "Specialty / Designation", 1, "form-input", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "Short bio (optional)", 1, "form-input", 3, "ngModelChange", "ngModel"], ["type", "button", "class", "btn-remove-cand", 3, "click", 4, "ngIf"], ["type", "button", 1, "btn-remove-cand", 3, "click"], [1, "edit-note-card"], [1, "bi", "bi-info-circle-fill"], [1, "form-card", "preview-card"], [1, "bi", "bi-eye"], [1, "preview-election"], [1, "election-status-badge"], [1, "preview-title"], ["class", "preview-desc", 4, "ngIf"], [1, "preview-dates"], [1, "pdate"], [1, "pdate-label"], [1, "pdate-val"], [1, "pdate-sep"], ["class", "preview-positions", 4, "ngIf"], [1, "preview-desc"], [1, "preview-positions"], [1, "ppos-label"], ["class", "ppos-item", 3, "empty", 4, "ngFor", "ngForOf"], [1, "ppos-item"], [1, "ppos-cands"], [1, "validity-status"], [1, "bi", "bi-check-lg"], [1, "saving-spinner"], [1, "bi", "bi-arrow-repeat", "spin"]], template: function ElectionFormComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "button", 3);
      \u0275\u0275listener("click", function ElectionFormComponent_Template_button_click_3_listener() {
        return ctx.cancel();
      });
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "span", 5)(6, "a", 6);
      \u0275\u0275text(7, "Elections");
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
      \u0275\u0275elementStart(19, "div", 12)(20, "div", 13)(21, "div", 14)(22, "div", 15);
      \u0275\u0275element(23, "i", 16);
      \u0275\u0275elementStart(24, "h3");
      \u0275\u0275text(25, "Election Details");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(26, "div", 17)(27, "label", 18);
      \u0275\u0275text(28, "Title ");
      \u0275\u0275elementStart(29, "span", 19);
      \u0275\u0275text(30, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(31, "input", 20);
      \u0275\u0275twoWayListener("ngModelChange", function ElectionFormComponent_Template_input_ngModelChange_31_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.title, $event) || (ctx.form.title = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(32, "div", 17)(33, "label", 18);
      \u0275\u0275text(34, "Description");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "textarea", 21);
      \u0275\u0275twoWayListener("ngModelChange", function ElectionFormComponent_Template_textarea_ngModelChange_35_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.description, $event) || (ctx.form.description = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(36, "div", 22)(37, "div", 17)(38, "label", 18);
      \u0275\u0275text(39, "Start Date ");
      \u0275\u0275elementStart(40, "span", 19);
      \u0275\u0275text(41, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(42, "input", 23);
      \u0275\u0275twoWayListener("ngModelChange", function ElectionFormComponent_Template_input_ngModelChange_42_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.start_date, $event) || (ctx.form.start_date = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(43, "div", 17)(44, "label", 18);
      \u0275\u0275text(45, "End Date ");
      \u0275\u0275elementStart(46, "span", 19);
      \u0275\u0275text(47, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(48, "input", 23);
      \u0275\u0275twoWayListener("ngModelChange", function ElectionFormComponent_Template_input_ngModelChange_48_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.end_date, $event) || (ctx.form.end_date = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(49, "div", 24)(50, "label", 18);
      \u0275\u0275text(51, "Status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(52, "select", 25);
      \u0275\u0275twoWayListener("ngModelChange", function ElectionFormComponent_Template_select_ngModelChange_52_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.status, $event) || (ctx.form.status = $event);
        return $event;
      });
      \u0275\u0275elementStart(53, "option", 26);
      \u0275\u0275text(54, "Draft");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(55, "option", 27);
      \u0275\u0275text(56, "Active");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(57, "option", 28);
      \u0275\u0275text(58, "Closed");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(59, "p", 29);
      \u0275\u0275text(60, "Set to ");
      \u0275\u0275elementStart(61, "strong");
      \u0275\u0275text(62, "Active");
      \u0275\u0275elementEnd();
      \u0275\u0275text(63, " to open voting for members.");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275template(64, ElectionFormComponent_ng_container_64_Template, 16, 2, "ng-container", 30)(65, ElectionFormComponent_div_65_Template, 7, 0, "div", 31);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(66, "div", 32);
      \u0275\u0275template(67, ElectionFormComponent_div_67_Template, 28, 16, "div", 33);
      \u0275\u0275elementStart(68, "div", 14)(69, "div", 15);
      \u0275\u0275element(70, "i", 34);
      \u0275\u0275elementStart(71, "h3");
      \u0275\u0275text(72, "Tips");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(73, "div", 35)(74, "div", 36);
      \u0275\u0275element(75, "i", 37);
      \u0275\u0275elementStart(76, "p");
      \u0275\u0275text(77, "Save as ");
      \u0275\u0275elementStart(78, "strong");
      \u0275\u0275text(79, "Draft");
      \u0275\u0275elementEnd();
      \u0275\u0275text(80, " first, then activate when ready to open voting.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(81, "div", 36);
      \u0275\u0275element(82, "i", 37);
      \u0275\u0275elementStart(83, "p");
      \u0275\u0275text(84, "Each position can allow voting for ");
      \u0275\u0275elementStart(85, "strong");
      \u0275\u0275text(86, "multiple candidates");
      \u0275\u0275elementEnd();
      \u0275\u0275text(87, " by setting max votes > 1.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(88, "div", 36);
      \u0275\u0275element(89, "i", 37);
      \u0275\u0275elementStart(90, "p");
      \u0275\u0275text(91, "Only ");
      \u0275\u0275elementStart(92, "strong");
      \u0275\u0275text(93, "Active");
      \u0275\u0275elementEnd();
      \u0275\u0275text(94, " elections are visible to members in the voting portal.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(95, "div", 36);
      \u0275\u0275element(96, "i", 37);
      \u0275\u0275elementStart(97, "p");
      \u0275\u0275text(98, "Once members have voted, ");
      \u0275\u0275elementStart(99, "strong");
      \u0275\u0275text(100, "do not change");
      \u0275\u0275elementEnd();
      \u0275\u0275text(101, " election dates.");
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275elementStart(102, "div", 38)(103, "div", 39);
      \u0275\u0275template(104, ElectionFormComponent_div_104_Template, 3, 0, "div", 40);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(105, "div", 41)(106, "button", 42);
      \u0275\u0275listener("click", function ElectionFormComponent_Template_button_click_106_listener() {
        return ctx.cancel();
      });
      \u0275\u0275element(107, "i", 43);
      \u0275\u0275text(108, " Cancel ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(109, "button", 44);
      \u0275\u0275listener("click", function ElectionFormComponent_Template_button_click_109_listener() {
        return ctx.save();
      });
      \u0275\u0275template(110, ElectionFormComponent_span_110_Template, 3, 1, "span", 30)(111, ElectionFormComponent_span_111_Template, 3, 0, "span", 45);
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate(ctx.isEdit ? "Edit Election" : "New Election");
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(ctx.isEdit ? "Edit Election" : "Create New Election");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.isEdit ? "Update election settings and status" : "Set up a new election with positions and candidates");
      \u0275\u0275advance(13);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.title);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.description);
      \u0275\u0275advance(7);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.start_date);
      \u0275\u0275advance(6);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.end_date);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.status);
      \u0275\u0275advance(12);
      \u0275\u0275property("ngIf", !ctx.isEdit);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isEdit);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.form.title);
      \u0275\u0275advance(37);
      \u0275\u0275property("ngIf", !ctx.isValid);
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.isSaving);
      \u0275\u0275advance(3);
      \u0275\u0275property("disabled", !ctx.isValid || ctx.isSaving);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isSaving);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isSaving);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, TitleCasePipe, DatePipe, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, NgControlStatus, MaxLengthValidator, MinValidator, NgModel, RouterModule, RouterLink], styles: ['\n\n[_nghost-%COMP%] {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --danger: #DC2626;\n  --warning: #D97706;\n  --success: #16A34A;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --r: 12px;\n  --r-lg: 18px;\n  --t: 200ms ease;\n}\n.form-page[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 100vh;\n  background: var(--bg);\n  padding: 28px 32px 120px;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (max-width: 768px) {\n  .form-page[_ngcontent-%COMP%] {\n    padding: 16px 16px 100px;\n  }\n}\n.page-header[_ngcontent-%COMP%] {\n  margin-bottom: 28px;\n}\n.breadcrumb[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 16px;\n}\n.back-btn[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  cursor: pointer;\n  color: var(--text-medium);\n  transition: var(--t);\n  font-size: 16px;\n}\n.back-btn[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.breadcrumb-trail[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 13px;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-link[_ngcontent-%COMP%] {\n  color: var(--accent);\n  text-decoration: none;\n  font-weight: 600;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-link[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-sep[_ngcontent-%COMP%] {\n  color: var(--text-muted);\n  font-size: 11px;\n}\n.breadcrumb-trail[_ngcontent-%COMP%]   .crumb-current[_ngcontent-%COMP%] {\n  color: var(--text-medium);\n  font-weight: 700;\n}\n.page-title-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 16px;\n}\n.page-title-row[_ngcontent-%COMP%]   .page-icon-wrap[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: white;\n  flex-shrink: 0;\n  box-shadow: var(--shadow-sm);\n}\n.page-title-row[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 4px;\n}\n.page-title-row[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-medium);\n  margin: 0;\n}\n.form-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 320px;\n  gap: 24px;\n  align-items: start;\n}\n@media (max-width: 1100px) {\n  .form-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.form-main[_ngcontent-%COMP%], \n.form-sidebar[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.form-card[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.form-card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--shadow-md);\n}\n.card-section-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 14px 20px;\n  border-bottom: 1px solid var(--border);\n  background:\n    linear-gradient(\n      90deg,\n      var(--bg) 0%,\n      var(--card) 100%);\n}\n.card-section-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 18px;\n}\n.card-section-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n  flex: 1;\n}\n.form-group[_ngcontent-%COMP%] {\n  padding: 16px 20px 0;\n}\n.form-group[_ngcontent-%COMP%]:last-of-type {\n  padding-bottom: 20px;\n}\n.form-row-3[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 0 20px;\n}\n.form-row-3[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  padding-top: 16px;\n}\n.form-label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n  margin-bottom: 8px;\n}\n.form-label[_ngcontent-%COMP%]   .req[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.form-input[_ngcontent-%COMP%], \n.form-textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 10px 14px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  background: var(--bg);\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n  font-family: inherit;\n  transition: var(--t);\n  box-sizing: border-box;\n  resize: vertical;\n}\n.form-input[_ngcontent-%COMP%]:focus, \n.form-textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--accent);\n  background: var(--card);\n  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.1);\n}\n.form-input[_ngcontent-%COMP%]::placeholder, \n.form-textarea[_ngcontent-%COMP%]::placeholder {\n  color: var(--text-muted);\n  font-weight: 400;\n}\n.form-hint[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-muted);\n  margin: 4px 0 0;\n}\n.position-presets[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n  padding: 16px 20px 12px;\n  border-bottom: 1px solid var(--border);\n}\n.position-presets[_ngcontent-%COMP%]   .preset-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n}\n.position-presets[_ngcontent-%COMP%]   .preset-tag[_ngcontent-%COMP%] {\n  padding: 4px 12px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--text-medium);\n  cursor: pointer;\n  transition: var(--t);\n}\n.position-presets[_ngcontent-%COMP%]   .preset-tag[_ngcontent-%COMP%]:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.positions-list[_ngcontent-%COMP%] {\n  padding: 16px 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.position-block[_ngcontent-%COMP%] {\n  border: 2px solid var(--border);\n  border-radius: var(--r);\n  overflow: hidden;\n  transition: var(--t);\n}\n.position-block[_ngcontent-%COMP%]:hover {\n  border-color: var(--accent);\n}\n.position-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 10px 14px;\n  background:\n    linear-gradient(\n      90deg,\n      var(--accent-light),\n      var(--card));\n}\n.position-header[_ngcontent-%COMP%]   .position-number[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--primary);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.position-header[_ngcontent-%COMP%]   .btn-remove-pos[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  padding: 4px 10px;\n  background: none;\n  border: 1px solid var(--border);\n  border-radius: 6px;\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--text-muted);\n  cursor: pointer;\n  transition: var(--t);\n}\n.position-header[_ngcontent-%COMP%]   .btn-remove-pos[_ngcontent-%COMP%]:hover {\n  border-color: var(--danger);\n  color: var(--danger);\n  background: #FFF5F5;\n}\n.pos-fields[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  padding: 12px 14px;\n}\n.pos-fields[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  padding: 0;\n}\n.candidates-section[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border-top: 1px solid var(--border);\n  padding: 12px 14px;\n}\n.candidates-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 10px;\n}\n.candidates-header[_ngcontent-%COMP%]   .cand-title[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--text-medium);\n}\n.candidates-header[_ngcontent-%COMP%]   .cand-title[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 5px;\n  color: var(--accent);\n}\n.candidates-header[_ngcontent-%COMP%]   .btn-add-cand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  padding: 5px 10px;\n  background: var(--accent-light);\n  border: 1px solid var(--accent);\n  border-radius: 6px;\n  color: var(--primary);\n  font-size: 11px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n}\n.candidates-header[_ngcontent-%COMP%]   .btn-add-cand[_ngcontent-%COMP%]:hover {\n  background: var(--accent);\n  color: white;\n}\n.candidate-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  align-items: center;\n  margin-bottom: 8px;\n}\n.candidate-row[_ngcontent-%COMP%]   .cand-num[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 22px;\n  flex-shrink: 0;\n  background: var(--primary);\n  color: white;\n  border-radius: 50%;\n  font-size: 10px;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.candidate-row[_ngcontent-%COMP%]   .cand-fields[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  flex: 1;\n}\n.candidate-row[_ngcontent-%COMP%]   .cand-fields[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.candidate-row[_ngcontent-%COMP%]   .btn-remove-cand[_ngcontent-%COMP%] {\n  width: 26px;\n  height: 26px;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: none;\n  border: 1px solid var(--border);\n  border-radius: 6px;\n  color: var(--text-muted);\n  cursor: pointer;\n  transition: var(--t);\n  font-size: 12px;\n}\n.candidate-row[_ngcontent-%COMP%]   .btn-remove-cand[_ngcontent-%COMP%]:hover {\n  border-color: var(--danger);\n  color: var(--danger);\n  background: #FFF5F5;\n}\n.add-position-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding: 0 20px 20px;\n}\n.add-position-row[_ngcontent-%COMP%]   .btn-add-pos[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 24px;\n  background: var(--accent-light);\n  border: 2px dashed var(--accent);\n  border-radius: var(--r);\n  color: var(--primary);\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n  width: 100%;\n  justify-content: center;\n}\n.add-position-row[_ngcontent-%COMP%]   .btn-add-pos[_ngcontent-%COMP%]:hover {\n  background: var(--accent);\n  color: white;\n  border-style: solid;\n}\n.edit-note-card[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 14px;\n  align-items: flex-start;\n  background: #FFFBEB;\n  border: 1px solid #FCD34D;\n  border-radius: var(--r-lg);\n  padding: 18px 20px;\n}\n.edit-note-card[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 20px;\n  color: #D97706;\n  flex-shrink: 0;\n}\n.edit-note-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 4px;\n}\n.edit-note-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n  line-height: 1.5;\n}\n.preview-card[_ngcontent-%COMP%]   .card-section-header[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #EEF2FF,\n      var(--card));\n}\n.preview-election[_ngcontent-%COMP%] {\n  padding: 16px 20px;\n}\n.election-status-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  font-size: 10px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  margin-bottom: 10px;\n}\n.election-status-badge.status-draft[_ngcontent-%COMP%] {\n  background: #E5E7EB;\n  color: #374151;\n}\n.election-status-badge.status-active[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.election-status-badge.status-closed[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: #991B1B;\n}\n.preview-title[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 8px;\n  line-height: 1.4;\n}\n.preview-desc[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n  font-style: italic;\n  margin: 0 0 12px;\n  line-height: 1.5;\n}\n.preview-dates[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 14px;\n}\n.preview-dates[_ngcontent-%COMP%]   .pdate[_ngcontent-%COMP%] {\n  text-align: center;\n  flex: 1;\n}\n.preview-dates[_ngcontent-%COMP%]   .pdate-label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 10px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  color: var(--text-muted);\n  margin-bottom: 2px;\n}\n.preview-dates[_ngcontent-%COMP%]   .pdate-val[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-dark);\n}\n.preview-dates[_ngcontent-%COMP%]   .pdate-sep[_ngcontent-%COMP%] {\n  color: var(--text-muted);\n  font-size: 16px;\n}\n.preview-positions[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--border);\n  padding-top: 12px;\n}\n.ppos-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--text-medium);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  margin-bottom: 8px;\n}\n.ppos-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-medium);\n  padding: 6px 0;\n  border-bottom: 1px solid var(--border);\n}\n.ppos-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n}\n.ppos-item.empty[_ngcontent-%COMP%] {\n  color: var(--text-muted);\n  font-style: italic;\n}\n.ppos-item[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.ppos-item[_ngcontent-%COMP%]   .ppos-cands[_ngcontent-%COMP%] {\n  margin-left: auto;\n  font-size: 10px;\n  font-weight: 700;\n  background: var(--bg);\n  border-radius: 10px;\n  padding: 1px 8px;\n  color: var(--text-muted);\n}\n.tips-body[_ngcontent-%COMP%] {\n  padding: 16px 20px 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.tip-item[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n}\n.tip-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--accent);\n  font-size: 14px;\n  flex-shrink: 0;\n  margin-top: 1px;\n}\n.tip-item[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n  line-height: 1.5;\n}\n.action-bar[_ngcontent-%COMP%] {\n  position: fixed;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  z-index: 100;\n  background: var(--card);\n  border-top: 1px solid var(--border);\n  padding: 16px 32px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.07);\n}\n@media (max-width: 768px) {\n  .action-bar[_ngcontent-%COMP%] {\n    flex-direction: column;\n    gap: 12px;\n    padding: 12px 16px;\n  }\n}\n.action-bar-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n.action-bar-right[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n}\n.validity-status[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-muted);\n}\n.validity-status[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: var(--warning);\n  font-size: 14px;\n}\n.btn-cancel[_ngcontent-%COMP%], \n.btn-save[_ngcontent-%COMP%] {\n  padding: 11px 24px;\n  border-radius: 10px;\n  font-size: 14px;\n  font-weight: 800;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  transition: var(--t);\n  border: none;\n}\n.btn-cancel[_ngcontent-%COMP%]:disabled, \n.btn-save[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n  transform: none !important;\n}\n.btn-cancel[_ngcontent-%COMP%] {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-medium);\n}\n.btn-cancel[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: var(--danger);\n  color: var(--danger);\n  background: #FFF5F5;\n}\n.btn-save[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  box-shadow: 0 2px 8px rgba(20, 54, 45, 0.3);\n}\n.btn-save[_ngcontent-%COMP%]:hover:not(:disabled) {\n  transform: translateY(-1px);\n  box-shadow: 0 4px 16px rgba(20, 54, 45, 0.35);\n}\n.saving-spinner[_ngcontent-%COMP%]   .spin[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n  display: inline-block;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=election-form.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ElectionFormComponent, [{
    type: Component,
    args: [{ selector: "app-election-form", standalone: true, imports: [CommonModule, FormsModule, RouterModule], template: `<div class="form-page">

  <!-- Header -->
  <div class="page-header">
    <div class="breadcrumb">
      <button class="back-btn" (click)="cancel()">
        <i class="bi bi-arrow-left"></i>
      </button>
      <span class="breadcrumb-trail">
        <a routerLink="/admin/elections" class="crumb-link">Elections</a>
        <i class="bi bi-chevron-right crumb-sep"></i>
        <span class="crumb-current">{{ isEdit ? 'Edit Election' : 'New Election' }}</span>
      </span>
    </div>
    <div class="page-title-row">
      <div class="page-icon-wrap">
        <i class="bi bi-ballot-fill"></i>
      </div>
      <div>
        <h1>{{ isEdit ? 'Edit Election' : 'Create New Election' }}</h1>
        <p>{{ isEdit ? 'Update election settings and status' : 'Set up a new election with positions and candidates' }}</p>
      </div>
    </div>
  </div>

  <!-- Form Layout -->
  <div class="form-layout">

    <!-- LEFT: Main -->
    <div class="form-main">

      <!-- Election Info -->
      <div class="form-card">
        <div class="card-section-header">
          <i class="bi bi-info-circle"></i>
          <h3>Election Details</h3>
        </div>

        <div class="form-group">
          <label class="form-label">Title <span class="req">*</span></label>
          <input type="text" class="form-input"
                 [(ngModel)]="form.title"
                 placeholder="e.g. PMS Board of Directors Election 2026"
                 maxlength="200" />
        </div>

        <div class="form-group">
          <label class="form-label">Description</label>
          <textarea class="form-textarea" [(ngModel)]="form.description" rows="3"
                    placeholder="Brief description of this election and what members are voting for\u2026"></textarea>
        </div>

        <div class="form-row-3">
          <div class="form-group">
            <label class="form-label">Start Date <span class="req">*</span></label>
            <input type="date" class="form-input" [(ngModel)]="form.start_date" />
          </div>
          <div class="form-group">
            <label class="form-label">End Date <span class="req">*</span></label>
            <input type="date" class="form-input" [(ngModel)]="form.end_date" />
          </div>
          <div class="form-group" style="padding-bottom:20px;">
            <label class="form-label">Status</label>
            <select class="form-input" [(ngModel)]="form.status">
              <option value="draft">Draft</option>
              <option value="active">Active</option>
              <option value="closed">Closed</option>
            </select>
            <p class="form-hint">Set to <strong>Active</strong> to open voting for members.</p>
          </div>
        </div>
      </div>

      <!-- Positions & Candidates (create only) -->
      <ng-container *ngIf="!isEdit">
        <div class="form-card">
          <div class="card-section-header">
            <i class="bi bi-person-workspace"></i>
            <h3>Positions &amp; Candidates</h3>
          </div>

          <!-- Quick-add presets -->
          <div class="position-presets">
            <span class="preset-label">Quick add position:</span>
            <button *ngFor="let p of commonPositions" type="button"
                    class="preset-tag" (click)="addPresetPosition(p)">{{ p }}</button>
          </div>

          <!-- Position list -->
          <div class="positions-list">
            <div *ngFor="let pos of positions; let pi = index" class="position-block">

              <div class="position-header">
                <div class="position-number">Position {{ pi + 1 }}</div>
                <button type="button" class="btn-remove-pos" (click)="removePosition(pi)"
                        *ngIf="positions.length > 1">
                  <i class="bi bi-x-lg"></i> Remove
                </button>
              </div>

              <div class="pos-fields">
                <div class="form-group" style="flex:2;">
                  <label class="form-label">Position Name</label>
                  <input type="text" class="form-input" [(ngModel)]="pos.name"
                         placeholder="e.g. President" />
                </div>
                <div class="form-group" style="flex:0 0 100px;">
                  <label class="form-label">Max Votes</label>
                  <input type="number" class="form-input" [(ngModel)]="pos.max_votes" min="1" />
                </div>
              </div>

              <!-- Candidates for this position -->
              <div class="candidates-section">
                <div class="candidates-header">
                  <span class="cand-title"><i class="bi bi-people"></i> Candidates</span>
                  <button type="button" class="btn-add-cand" (click)="addCandidate(pi)">
                    <i class="bi bi-plus-circle"></i> Add Candidate
                  </button>
                </div>

                <div *ngFor="let cand of pos.candidates; let ci = index" class="candidate-row">
                  <div class="cand-num">{{ ci + 1 }}</div>
                  <div class="cand-fields">
                    <input type="text" class="form-input" [(ngModel)]="cand.name"
                           placeholder="Full name" />
                    <input type="text" class="form-input" [(ngModel)]="cand.specialty"
                           placeholder="Specialty / Designation" />
                    <input type="text" class="form-input" [(ngModel)]="cand.bio"
                           placeholder="Short bio (optional)" />
                  </div>
                  <button type="button" class="btn-remove-cand" (click)="removeCandidate(pi, ci)"
                          *ngIf="pos.candidates.length > 1">
                    <i class="bi bi-x"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div class="add-position-row">
            <button type="button" class="btn-add-pos" (click)="addPosition()">
              <i class="bi bi-plus-circle-fill"></i> Add Another Position
            </button>
          </div>
        </div>
      </ng-container>

      <!-- Edit note -->
      <div class="edit-note-card" *ngIf="isEdit">
        <i class="bi bi-info-circle-fill"></i>
        <div>
          <strong>Editing Limitations</strong>
          <p>Position and candidate changes are managed separately after election creation. Use the status dropdown above to open or close voting.</p>
        </div>
      </div>

    </div>

    <!-- RIGHT: Sidebar -->
    <div class="form-sidebar">

      <!-- Preview -->
      <div class="form-card preview-card" *ngIf="form.title">
        <div class="card-section-header">
          <i class="bi bi-eye"></i>
          <h3>Preview</h3>
        </div>
        <div class="preview-election">
          <span class="election-status-badge" [class]="'status-' + form.status">
            {{ form.status | titlecase }}
          </span>
          <h4 class="preview-title">{{ form.title }}</h4>
          <p class="preview-desc" *ngIf="form.description">{{ form.description }}</p>
          <div class="preview-dates">
            <div class="pdate">
              <span class="pdate-label">Starts</span>
              <span class="pdate-val">{{ form.start_date | date:'MMM d, y' }}</span>
            </div>
            <div class="pdate-sep">\u2192</div>
            <div class="pdate">
              <span class="pdate-label">Ends</span>
              <span class="pdate-val">{{ form.end_date | date:'MMM d, y' }}</span>
            </div>
          </div>
          <div class="preview-positions" *ngIf="!isEdit && positions.length > 0">
            <div class="ppos-label">{{ positions.length }} Position{{ positions.length !== 1 ? 's' : '' }}</div>
            <div *ngFor="let p of positions" class="ppos-item" [class.empty]="!p.name">
              <i class="bi bi-person-workspace"></i>
              {{ p.name || '(unnamed position)' }}
              <span class="ppos-cands">{{ p.candidates.length }} candidate{{ p.candidates.length !== 1 ? 's' : '' }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Tips -->
      <div class="form-card">
        <div class="card-section-header">
          <i class="bi bi-lightbulb"></i>
          <h3>Tips</h3>
        </div>
        <div class="tips-body">
          <div class="tip-item">
            <i class="bi bi-check-circle-fill"></i>
            <p>Save as <strong>Draft</strong> first, then activate when ready to open voting.</p>
          </div>
          <div class="tip-item">
            <i class="bi bi-check-circle-fill"></i>
            <p>Each position can allow voting for <strong>multiple candidates</strong> by setting max votes &gt; 1.</p>
          </div>
          <div class="tip-item">
            <i class="bi bi-check-circle-fill"></i>
            <p>Only <strong>Active</strong> elections are visible to members in the voting portal.</p>
          </div>
          <div class="tip-item">
            <i class="bi bi-check-circle-fill"></i>
            <p>Once members have voted, <strong>do not change</strong> election dates.</p>
          </div>
        </div>
      </div>

    </div>
  </div>

  <!-- Bottom Action Bar -->
  <div class="action-bar">
    <div class="action-bar-left">
      <div class="validity-status" *ngIf="!isValid">
        <i class="bi bi-info-circle"></i>
        Title, start date and end date are required.
      </div>
    </div>
    <div class="action-bar-right">
      <button class="btn-cancel" (click)="cancel()" [disabled]="isSaving">
        <i class="bi bi-x"></i> Cancel
      </button>
      <button class="btn-save" (click)="save()" [disabled]="!isValid || isSaving">
        <span *ngIf="!isSaving">
          <i class="bi bi-check-lg"></i>
          {{ isEdit ? 'Save Changes' : 'Create Election' }}
        </span>
        <span *ngIf="isSaving" class="saving-spinner">
          <i class="bi bi-arrow-repeat spin"></i> Creating\u2026
        </span>
      </button>
    </div>
  </div>

</div>
`, styles: ['/* src/app/pages/admin/elections/election-form/election-form.component.scss */\n:host {\n  --primary: #14362D;\n  --primary-hover: #0E2A23;\n  --accent: #2E7D6B;\n  --accent-light: #E8F5F0;\n  --bg: #F4F7F6;\n  --card: #FFFFFF;\n  --border: #C9D9D3;\n  --text-dark: #0A1C16;\n  --text-medium: #1E3A32;\n  --text-muted: #2C5F53;\n  --danger: #DC2626;\n  --warning: #D97706;\n  --success: #16A34A;\n  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);\n  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);\n  --r: 12px;\n  --r-lg: 18px;\n  --t: 200ms ease;\n}\n.form-page {\n  width: 100%;\n  min-height: 100vh;\n  background: var(--bg);\n  padding: 28px 32px 120px;\n  font-family:\n    "Inter",\n    system-ui,\n    sans-serif;\n  color: var(--text-dark);\n  box-sizing: border-box;\n}\n@media (max-width: 768px) {\n  .form-page {\n    padding: 16px 16px 100px;\n  }\n}\n.page-header {\n  margin-bottom: 28px;\n}\n.breadcrumb {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 16px;\n}\n.back-btn {\n  width: 36px;\n  height: 36px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  cursor: pointer;\n  color: var(--text-medium);\n  transition: var(--t);\n  font-size: 16px;\n}\n.back-btn:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.breadcrumb-trail {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 13px;\n}\n.breadcrumb-trail .crumb-link {\n  color: var(--accent);\n  text-decoration: none;\n  font-weight: 600;\n}\n.breadcrumb-trail .crumb-link:hover {\n  text-decoration: underline;\n}\n.breadcrumb-trail .crumb-sep {\n  color: var(--text-muted);\n  font-size: 11px;\n}\n.breadcrumb-trail .crumb-current {\n  color: var(--text-medium);\n  font-weight: 700;\n}\n.page-title-row {\n  display: flex;\n  align-items: flex-start;\n  gap: 16px;\n}\n.page-title-row .page-icon-wrap {\n  width: 52px;\n  height: 52px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 22px;\n  color: white;\n  flex-shrink: 0;\n  box-shadow: var(--shadow-sm);\n}\n.page-title-row h1 {\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 4px;\n}\n.page-title-row p {\n  font-size: 13px;\n  color: var(--text-medium);\n  margin: 0;\n}\n.form-layout {\n  display: grid;\n  grid-template-columns: 1fr 320px;\n  gap: 24px;\n  align-items: start;\n}\n@media (max-width: 1100px) {\n  .form-layout {\n    grid-template-columns: 1fr;\n  }\n}\n.form-main,\n.form-sidebar {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.form-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--r-lg);\n  overflow: hidden;\n  box-shadow: var(--shadow-sm);\n  transition: var(--t);\n}\n.form-card:hover {\n  box-shadow: var(--shadow-md);\n}\n.card-section-header {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 14px 20px;\n  border-bottom: 1px solid var(--border);\n  background:\n    linear-gradient(\n      90deg,\n      var(--bg) 0%,\n      var(--card) 100%);\n}\n.card-section-header i {\n  color: var(--accent);\n  font-size: 18px;\n}\n.card-section-header h3 {\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0;\n  flex: 1;\n}\n.form-group {\n  padding: 16px 20px 0;\n}\n.form-group:last-of-type {\n  padding-bottom: 20px;\n}\n.form-row-3 {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 0 20px;\n}\n.form-row-3 .form-group {\n  padding-top: 16px;\n}\n.form-label {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n  margin-bottom: 8px;\n}\n.form-label .req {\n  color: var(--danger);\n}\n.form-input,\n.form-textarea {\n  width: 100%;\n  padding: 10px 14px;\n  border: 1px solid var(--border);\n  border-radius: var(--r);\n  background: var(--bg);\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-dark);\n  font-family: inherit;\n  transition: var(--t);\n  box-sizing: border-box;\n  resize: vertical;\n}\n.form-input:focus,\n.form-textarea:focus {\n  outline: none;\n  border-color: var(--accent);\n  background: var(--card);\n  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.1);\n}\n.form-input::placeholder,\n.form-textarea::placeholder {\n  color: var(--text-muted);\n  font-weight: 400;\n}\n.form-hint {\n  font-size: 11px;\n  color: var(--text-muted);\n  margin: 4px 0 0;\n}\n.position-presets {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n  padding: 16px 20px 12px;\n  border-bottom: 1px solid var(--border);\n}\n.position-presets .preset-label {\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: var(--text-medium);\n}\n.position-presets .preset-tag {\n  padding: 4px 12px;\n  background: var(--bg);\n  border: 1px solid var(--border);\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--text-medium);\n  cursor: pointer;\n  transition: var(--t);\n}\n.position-presets .preset-tag:hover {\n  background: var(--accent-light);\n  border-color: var(--accent);\n  color: var(--primary);\n}\n.positions-list {\n  padding: 16px 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.position-block {\n  border: 2px solid var(--border);\n  border-radius: var(--r);\n  overflow: hidden;\n  transition: var(--t);\n}\n.position-block:hover {\n  border-color: var(--accent);\n}\n.position-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 10px 14px;\n  background:\n    linear-gradient(\n      90deg,\n      var(--accent-light),\n      var(--card));\n}\n.position-header .position-number {\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--primary);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n.position-header .btn-remove-pos {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  padding: 4px 10px;\n  background: none;\n  border: 1px solid var(--border);\n  border-radius: 6px;\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--text-muted);\n  cursor: pointer;\n  transition: var(--t);\n}\n.position-header .btn-remove-pos:hover {\n  border-color: var(--danger);\n  color: var(--danger);\n  background: #FFF5F5;\n}\n.pos-fields {\n  display: flex;\n  gap: 12px;\n  padding: 12px 14px;\n}\n.pos-fields .form-group {\n  padding: 0;\n}\n.candidates-section {\n  background: var(--bg);\n  border-top: 1px solid var(--border);\n  padding: 12px 14px;\n}\n.candidates-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 10px;\n}\n.candidates-header .cand-title {\n  font-size: 12px;\n  font-weight: 800;\n  color: var(--text-medium);\n}\n.candidates-header .cand-title i {\n  margin-right: 5px;\n  color: var(--accent);\n}\n.candidates-header .btn-add-cand {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  padding: 5px 10px;\n  background: var(--accent-light);\n  border: 1px solid var(--accent);\n  border-radius: 6px;\n  color: var(--primary);\n  font-size: 11px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n}\n.candidates-header .btn-add-cand:hover {\n  background: var(--accent);\n  color: white;\n}\n.candidate-row {\n  display: flex;\n  gap: 8px;\n  align-items: center;\n  margin-bottom: 8px;\n}\n.candidate-row .cand-num {\n  width: 22px;\n  height: 22px;\n  flex-shrink: 0;\n  background: var(--primary);\n  color: white;\n  border-radius: 50%;\n  font-size: 10px;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.candidate-row .cand-fields {\n  display: flex;\n  gap: 8px;\n  flex: 1;\n}\n.candidate-row .cand-fields input {\n  flex: 1;\n}\n.candidate-row .btn-remove-cand {\n  width: 26px;\n  height: 26px;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: none;\n  border: 1px solid var(--border);\n  border-radius: 6px;\n  color: var(--text-muted);\n  cursor: pointer;\n  transition: var(--t);\n  font-size: 12px;\n}\n.candidate-row .btn-remove-cand:hover {\n  border-color: var(--danger);\n  color: var(--danger);\n  background: #FFF5F5;\n}\n.add-position-row {\n  display: flex;\n  justify-content: center;\n  padding: 0 20px 20px;\n}\n.add-position-row .btn-add-pos {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 24px;\n  background: var(--accent-light);\n  border: 2px dashed var(--accent);\n  border-radius: var(--r);\n  color: var(--primary);\n  font-size: 13px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: var(--t);\n  width: 100%;\n  justify-content: center;\n}\n.add-position-row .btn-add-pos:hover {\n  background: var(--accent);\n  color: white;\n  border-style: solid;\n}\n.edit-note-card {\n  display: flex;\n  gap: 14px;\n  align-items: flex-start;\n  background: #FFFBEB;\n  border: 1px solid #FCD34D;\n  border-radius: var(--r-lg);\n  padding: 18px 20px;\n}\n.edit-note-card i {\n  font-size: 20px;\n  color: #D97706;\n  flex-shrink: 0;\n}\n.edit-note-card strong {\n  display: block;\n  font-size: 14px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin-bottom: 4px;\n}\n.edit-note-card p {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n  line-height: 1.5;\n}\n.preview-card .card-section-header {\n  background:\n    linear-gradient(\n      90deg,\n      #EEF2FF,\n      var(--card));\n}\n.preview-election {\n  padding: 16px 20px;\n}\n.election-status-badge {\n  display: inline-block;\n  font-size: 10px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  padding: 3px 10px;\n  border-radius: 20px;\n  margin-bottom: 10px;\n}\n.election-status-badge.status-draft {\n  background: #E5E7EB;\n  color: #374151;\n}\n.election-status-badge.status-active {\n  background: #DCFCE7;\n  color: #065F46;\n}\n.election-status-badge.status-closed {\n  background: #FEE2E2;\n  color: #991B1B;\n}\n.preview-title {\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text-dark);\n  margin: 0 0 8px;\n  line-height: 1.4;\n}\n.preview-desc {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n  font-style: italic;\n  margin: 0 0 12px;\n  line-height: 1.5;\n}\n.preview-dates {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 14px;\n}\n.preview-dates .pdate {\n  text-align: center;\n  flex: 1;\n}\n.preview-dates .pdate-label {\n  display: block;\n  font-size: 10px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  color: var(--text-muted);\n  margin-bottom: 2px;\n}\n.preview-dates .pdate-val {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--text-dark);\n}\n.preview-dates .pdate-sep {\n  color: var(--text-muted);\n  font-size: 16px;\n}\n.preview-positions {\n  border-top: 1px solid var(--border);\n  padding-top: 12px;\n}\n.ppos-label {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--text-medium);\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  margin-bottom: 8px;\n}\n.ppos-item {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-medium);\n  padding: 6px 0;\n  border-bottom: 1px solid var(--border);\n}\n.ppos-item i {\n  color: var(--accent);\n}\n.ppos-item.empty {\n  color: var(--text-muted);\n  font-style: italic;\n}\n.ppos-item:last-child {\n  border-bottom: none;\n}\n.ppos-item .ppos-cands {\n  margin-left: auto;\n  font-size: 10px;\n  font-weight: 700;\n  background: var(--bg);\n  border-radius: 10px;\n  padding: 1px 8px;\n  color: var(--text-muted);\n}\n.tips-body {\n  padding: 16px 20px 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.tip-item {\n  display: flex;\n  gap: 10px;\n}\n.tip-item i {\n  color: var(--accent);\n  font-size: 14px;\n  flex-shrink: 0;\n  margin-top: 1px;\n}\n.tip-item p {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-medium);\n  margin: 0;\n  line-height: 1.5;\n}\n.action-bar {\n  position: fixed;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  z-index: 100;\n  background: var(--card);\n  border-top: 1px solid var(--border);\n  padding: 16px 32px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.07);\n}\n@media (max-width: 768px) {\n  .action-bar {\n    flex-direction: column;\n    gap: 12px;\n    padding: 12px 16px;\n  }\n}\n.action-bar-left {\n  display: flex;\n  align-items: center;\n}\n.action-bar-right {\n  display: flex;\n  gap: 12px;\n}\n.validity-status {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-muted);\n}\n.validity-status i {\n  color: var(--warning);\n  font-size: 14px;\n}\n.btn-cancel,\n.btn-save {\n  padding: 11px 24px;\n  border-radius: 10px;\n  font-size: 14px;\n  font-weight: 800;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  transition: var(--t);\n  border: none;\n}\n.btn-cancel:disabled,\n.btn-save:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n  transform: none !important;\n}\n.btn-cancel {\n  background: var(--bg);\n  border: 1px solid var(--border);\n  color: var(--text-medium);\n}\n.btn-cancel:hover:not(:disabled) {\n  border-color: var(--danger);\n  color: var(--danger);\n  background: #FFF5F5;\n}\n.btn-save {\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary),\n      var(--accent));\n  color: white;\n  box-shadow: 0 2px 8px rgba(20, 54, 45, 0.3);\n}\n.btn-save:hover:not(:disabled) {\n  transform: translateY(-1px);\n  box-shadow: 0 4px 16px rgba(20, 54, 45, 0.35);\n}\n.saving-spinner .spin {\n  animation: spin 0.8s linear infinite;\n  display: inline-block;\n}\n@keyframes spin {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=election-form.component.css.map */\n'] }]
  }], () => [{ type: ActivatedRoute }, { type: Router }, { type: ElectionService }, { type: ToastService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ElectionFormComponent, { className: "ElectionFormComponent", filePath: "app/pages/admin/elections/election-form/election-form.component.ts", lineNumber: 21 });
})();
export {
  ElectionFormComponent
};
//# sourceMappingURL=chunk-VKKO4URQ.js.map
