"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.ElectionHistoryComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var ElectionHistoryComponent = /** @class */ (function () {
    function ElectionHistoryComponent(api) {
        this.api = api;
        this.elections = [];
    }
    ElectionHistoryComponent.prototype.ngOnInit = function () {
        this.loadHistory();
    };
    ElectionHistoryComponent.prototype.loadHistory = function () {
        var _this = this;
        this.api.getElectionHistory().subscribe({
            next: function (res) { return _this.elections = res; },
            error: function (err) { return console.error('Failed to load history', err); } // ✅ explicit type
        });
    };
    ElectionHistoryComponent.prototype.viewResults = function (election) {
        // Navigate to results page or open a modal
        console.log('View results for', election);
    };
    ElectionHistoryComponent = __decorate([
        core_1.Component({
            selector: 'app-election-history',
            standalone: true,
            imports: [common_1.CommonModule],
            template: "\n    <div class=\"history-list\">\n      <div class=\"history-card\" *ngFor=\"let election of elections\">\n        <div class=\"history-info\">\n          <div class=\"history-title\">{{ election.title }}</div>\n          <div class=\"history-date\">\n            {{ election.start_date | date }} \u2013 {{ election.end_date | date }}\n            \u00B7 {{ election.voter_count }} voters \u00B7 {{ election.turnout }}% turnout\n          </div>\n        </div>\n        <div class=\"history-result\">\n          <span class=\"history-badge completed\">Completed</span>\n        </div>\n        <button class=\"btn-ghost\" (click)=\"viewResults(election)\">View Results \u2192</button>\n      </div>\n      <div *ngIf=\"elections.length === 0\" class=\"empty-state\">\n        No past elections found.\n      </div>\n    </div>\n  ",
            styles: ["\n    .history-card {\n      display: flex;\n      justify-content: space-between;\n      align-items: center;\n      background: var(--card-bg);\n      border: 1px solid var(--border-color);\n      border-radius: 12px;\n      padding: 1rem 1.5rem;\n      margin-bottom: 1rem;\n    }\n    .btn-ghost {\n      background: none;\n      border: 1px solid var(--primary);\n      padding: 0.4rem 1rem;\n      border-radius: 6px;\n      cursor: pointer;\n    }\n  "]
        })
    ], ElectionHistoryComponent);
    return ElectionHistoryComponent;
}());
exports.ElectionHistoryComponent = ElectionHistoryComponent;
