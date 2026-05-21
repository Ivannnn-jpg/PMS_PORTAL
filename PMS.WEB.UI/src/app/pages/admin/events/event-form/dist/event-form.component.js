"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.EventFormComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var forms_1 = require("@angular/forms");
var router_1 = require("@angular/router");
var EventFormComponent = /** @class */ (function () {
    function EventFormComponent(route, router, api, toast) {
        this.route = route;
        this.router = router;
        this.api = api;
        this.toast = toast;
        this.isEdit = false;
        this.editId = null;
        this.isSaving = false;
        this.isLoading = false;
        this.showPreview = false;
        this.dateFromCalendar = false;
        this.form = this.blank();
        this.agendaItems = [];
        this.cpdBreakdown = [];
        this.imagePreview = null;
        this.eventTypes = [
            'Seminar',
            'Webinar',
            'Workshop',
            'Convention',
            'Ethics',
            'Mission',
            'Research',
            'Training',
        ];
    }
    EventFormComponent.prototype.ngOnInit = function () {
        var _this = this;
        // ── Read date from calendar query param (new event only) ──
        var dateParam = this.route.snapshot.queryParamMap.get('date');
        if (dateParam) {
            this.form.event_date = dateParam;
            this.dateFromCalendar = true;
        }
        var id = this.route.snapshot.paramMap.get('id');
        if (id && id !== 'new') {
            this.isEdit = true;
            this.editId = +id;
            this.isLoading = true;
            this.api.get("events/" + this.editId).subscribe({
                next: function (res) {
                    var _a;
                    var evt = (_a = res.data) !== null && _a !== void 0 ? _a : res;
                    _this.form = __assign(__assign({}, evt), { event_date: evt.event_date ? evt.event_date.slice(0, 10) : '' });
                    _this.agendaItems = evt.agenda_json ? JSON.parse(evt.agenda_json) : [];
                    _this.cpdBreakdown = evt.breakdown_json
                        ? JSON.parse(evt.breakdown_json)
                        : [];
                    _this.imagePreview = evt.image_url || null;
                    _this.isLoading = false;
                },
                error: function () {
                    _this.toast.show('Failed to load event', 'danger');
                    _this.isLoading = false;
                    _this.router.navigate(['/admin/events']);
                }
            });
        }
    };
    EventFormComponent.prototype.blank = function () {
        return {
            title: '',
            event_date: '',
            event_time: '',
            location: '',
            organizer: 'Pampanga Medical Society',
            description: '',
            full_description: '',
            type: 'Seminar',
            speaker: '',
            status: 'upcoming',
            cpd_units: 1,
            fee: 0,
            max_slots: 50,
            waitlist_enabled: false
        };
    };
    Object.defineProperty(EventFormComponent.prototype, "isValid", {
        get: function () {
            var _a;
            return !!(((_a = this.form.title) === null || _a === void 0 ? void 0 : _a.trim()) &&
                this.form.event_date &&
                this.form.max_slots);
        },
        enumerable: false,
        configurable: true
    });
    // ── Agenda ──
    EventFormComponent.prototype.addAgendaItem = function () {
        this.agendaItems.push({ time: '', activity: '' });
    };
    EventFormComponent.prototype.removeAgendaItem = function (i) {
        this.agendaItems.splice(i, 1);
    };
    // ── CPD Breakdown ──
    EventFormComponent.prototype.addCpdBreakdown = function () {
        this.cpdBreakdown.push({ category: 'Live Activities', units: 0 });
    };
    EventFormComponent.prototype.removeCpdBreakdown = function (i) {
        this.cpdBreakdown.splice(i, 1);
    };
    // ── Image ──
    EventFormComponent.prototype.onImageSelect = function (event) {
        var _this = this;
        var _a;
        var file = (_a = event.target.files) === null || _a === void 0 ? void 0 : _a[0];
        if (!file)
            return;
        if (file.size > 2 * 1024 * 1024) {
            this.toast.show('Image must be under 2 MB', 'warning');
            return;
        }
        var reader = new FileReader();
        reader.onload = function (e) {
            _this.imagePreview = e.target.result;
        };
        reader.readAsDataURL(file);
    };
    EventFormComponent.prototype.clearImage = function () {
        this.imagePreview = null;
        this.form.image_url = '';
    };
    EventFormComponent.prototype.save = function () {
        var _this = this;
        if (!this.isValid) {
            this.toast.show('Title, date and max slots are required', 'danger');
            return;
        }
        this.isSaving = true;
        var payload = __assign(__assign({}, this.form), { agenda_json: this.agendaItems.length
                ? JSON.stringify(this.agendaItems)
                : null, breakdown_json: this.cpdBreakdown.length
                ? JSON.stringify(this.cpdBreakdown)
                : null, image_url: this.imagePreview || null });
        delete payload.id;
        delete payload.enrolled;
        delete payload.created_by;
        var obs = this.isEdit
            ? this.api.put("events/" + this.editId, payload)
            : this.api.post('events', payload);
        obs.subscribe({
            next: function () {
                _this.toast.show(_this.isEdit ? 'Event updated' : 'Event created', 'success');
                _this.router.navigate(['/admin/events']);
            },
            error: function (err) {
                var _a;
                _this.toast.show(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Save failed', 'danger');
                _this.isSaving = false;
            }
        });
    };
    EventFormComponent.prototype.cancel = function () {
        this.router.navigate(['/admin/events']);
    };
    EventFormComponent = __decorate([
        core_1.Component({
            selector: 'app-event-form',
            standalone: true,
            imports: [common_1.CommonModule, forms_1.FormsModule, router_1.RouterModule],
            templateUrl: './event-form.component.html',
            styleUrls: ['./event-form.component.scss']
        })
    ], EventFormComponent);
    return EventFormComponent;
}());
exports.EventFormComponent = EventFormComponent;
