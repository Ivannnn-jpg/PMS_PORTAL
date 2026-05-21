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
exports.ElectionsComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var forms_1 = require("@angular/forms");
var ElectionsComponent = /** @class */ (function () {
    function ElectionsComponent(toast) {
        this.toast = toast;
        this.elections = [];
        this.filteredElections = [];
        this.searchTerm = '';
        this.currentPage = 1;
        this.pageSize = 5;
        this.totalPages = 1;
        this.summaryStats = [
            { label: 'Active Elections', value: 0, icon: 'bi bi-calendar-check', color: '#14362D' },
            { label: 'Total Voters', value: 0, icon: 'bi bi-people', color: '#2C5F53' },
            { label: 'Avg. Turnout', value: '0%', icon: 'bi bi-graph-up', color: '#E8A735' },
            { label: 'Total Candidates', value: 0, icon: 'bi bi-person-badge', color: '#1B7C5E' }
        ];
        this.showModal = false;
        this.isEdit = false;
        this.form = { positions: [] };
        this.showResultsModal = false;
        this.results = [];
        this.selectedElection = null;
        this.showConfirm = false;
        this.pendingDeleteId = null;
    }
    ElectionsComponent.prototype.ngOnInit = function () {
        this.loadMockElections();
    };
    ElectionsComponent.prototype.loadMockElections = function () {
        // Rich mock data for doctors' elections
        var mock = [
            {
                id: 1,
                title: 'Annual Board of Directors Election 2025',
                start_date: '2025-03-01T08:00',
                end_date: '2025-03-15T20:00',
                is_active: true,
                voters_count: 450,
                turnout: 68,
                positions: [
                    {
                        name: 'President',
                        maxVotes: 1,
                        candidates: [
                            { name: 'Dr. Sarah Chen', specialty: 'Cardiology', track: 'Senior Consultant', votes: 210 },
                            { name: 'Dr. Michael Okonkwo', specialty: 'Neurology', track: 'Fellow', votes: 96 }
                        ]
                    },
                    {
                        name: 'Secretary',
                        maxVotes: 1,
                        candidates: [
                            { name: 'Dr. Amina Diallo', specialty: 'Pediatrics', track: 'Consultant', votes: 180 },
                            { name: 'Dr. James Mwangi', specialty: 'Internal Medicine', track: 'Fellow', votes: 126 }
                        ]
                    }
                ]
            },
            {
                id: 2,
                title: 'Specialty Council Election - Cardiology',
                start_date: '2025-02-10T09:00',
                end_date: '2025-02-20T18:00',
                is_active: false,
                voters_count: 120,
                turnout: 85,
                positions: [
                    {
                        name: 'Council Chair',
                        maxVotes: 1,
                        candidates: [
                            { name: 'Dr. Elena Rossi', specialty: 'Cardiology', track: 'Professor', votes: 72 },
                            { name: 'Dr. Ahmed Hassan', specialty: 'Cardiology', track: 'Consultant', votes: 30 }
                        ]
                    }
                ]
            }
        ];
        this.elections = mock;
        this.applyFilterAndPagination();
        this.updateStats();
    };
    ElectionsComponent.prototype.updateStats = function () {
        var active = this.elections.filter(function (e) { return e.is_active; }).length;
        var totalVoters = this.elections.reduce(function (sum, e) { return sum + e.voters_count; }, 0);
        var avgTurnout = this.elections.reduce(function (sum, e) { return sum + e.turnout; }, 0) / (this.elections.length || 1);
        var totalCandidates = this.elections.reduce(function (sum, e) { return sum + e.positions.reduce(function (s, p) { return s + p.candidates.length; }, 0); }, 0);
        this.summaryStats[0].value = active;
        this.summaryStats[1].value = totalVoters;
        this.summaryStats[2].value = Math.round(avgTurnout) + '%';
        this.summaryStats[3].value = totalCandidates;
    };
    ElectionsComponent.prototype.applyFilterAndPagination = function () {
        var _this = this;
        var filtered = this.elections.filter(function (e) { return e.title.toLowerCase().includes(_this.searchTerm.toLowerCase()); });
        this.totalPages = Math.ceil(filtered.length / this.pageSize);
        var start = (this.currentPage - 1) * this.pageSize;
        this.filteredElections = filtered.slice(start, start + this.pageSize);
    };
    ElectionsComponent.prototype.filterElections = function () {
        this.currentPage = 1;
        this.applyFilterAndPagination();
    };
    ElectionsComponent.prototype.changePage = function (page) {
        this.currentPage = page;
        this.applyFilterAndPagination();
    };
    ElectionsComponent.prototype.openModal = function (election) {
        if (election) {
            this.form = {
                id: election.id,
                title: election.title,
                start_date: election.start_date,
                end_date: election.end_date,
                is_active: election.is_active,
                positions: JSON.parse(JSON.stringify(election.positions)) // deep copy
            };
            this.isEdit = true;
        }
        else {
            this.form = {
                title: '',
                start_date: new Date().toISOString().slice(0, 16),
                end_date: '',
                is_active: true,
                positions: []
            };
            this.isEdit = false;
        }
        this.showModal = true;
    };
    ElectionsComponent.prototype.closeModal = function () {
        this.showModal = false;
    };
    ElectionsComponent.prototype.addPosition = function () {
        this.form.positions.push({ name: '', candidates: [] });
    };
    ElectionsComponent.prototype.removePosition = function (index) {
        this.form.positions.splice(index, 1);
    };
    ElectionsComponent.prototype.addCandidate = function (posIndex) {
        this.form.positions[posIndex].candidates.push({ name: '', specialty: '', track: '' });
    };
    ElectionsComponent.prototype.removeCandidate = function (posIndex, candIndex) {
        this.form.positions[posIndex].candidates.splice(candIndex, 1);
    };
    ElectionsComponent.prototype.saveElection = function () {
        var _this = this;
        // Validation
        if (!this.form.title) {
            this.toast.show('Election title is required', 'danger');
            return;
        }
        if (!this.form.start_date || !this.form.end_date) {
            this.toast.show('Start and end dates required', 'danger');
            return;
        }
        if (this.form.positions.length === 0) {
            this.toast.show('At least one position is required', 'danger');
            return;
        }
        var newElection = {
            id: this.isEdit ? this.form.id : Date.now(),
            title: this.form.title,
            start_date: this.form.start_date,
            end_date: this.form.end_date,
            is_active: this.form.is_active,
            voters_count: 0,
            turnout: 0,
            positions: this.form.positions.map(function (pos) { return ({
                name: pos.name,
                maxVotes: 1,
                candidates: pos.candidates.map(function (c) { return ({
                    name: c.name,
                    specialty: c.specialty,
                    track: c.track,
                    votes: 0
                }); })
            }); })
        };
        if (this.isEdit) {
            var index = this.elections.findIndex(function (e) { return e.id === _this.form.id; });
            if (index !== -1)
                this.elections[index] = newElection;
        }
        else {
            this.elections.unshift(newElection);
        }
        this.updateStats();
        this.applyFilterAndPagination();
        this.toast.show("Election " + (this.isEdit ? 'updated' : 'created') + " successfully", 'success');
        this.closeModal();
    };
    ElectionsComponent.prototype.deleteElection = function (id) {
        this.pendingDeleteId = id;
        this.showConfirm = true;
    };
    ElectionsComponent.prototype.confirmDelete = function () {
        var _this = this;
        if (!this.pendingDeleteId)
            return;
        this.elections = this.elections.filter(function (e) { return e.id !== _this.pendingDeleteId; });
        this.updateStats();
        this.applyFilterAndPagination();
        this.toast.show('Election deleted', 'danger');
        this.pendingDeleteId = null;
        this.showConfirm = false;
    };
    ElectionsComponent.prototype.cancelDelete = function () {
        this.pendingDeleteId = null;
        this.showConfirm = false;
    };
    ElectionsComponent.prototype.toggleActive = function (election) {
        election.is_active = !election.is_active;
        this.updateStats();
        this.applyFilterAndPagination();
        this.toast.show("Election " + (election.is_active ? 'opened' : 'closed'), 'info');
    };
    ElectionsComponent.prototype.viewResults = function (election) {
        this.selectedElection = election;
        // Compute results with percentages and winner flag
        this.results = election.positions.map(function (pos) {
            var totalVotes = pos.candidates.reduce(function (sum, c) { return sum + (c.votes || 0); }, 0);
            var candidatesWithStats = pos.candidates.map(function (c) {
                var votes = c.votes || 0;
                var percentage = totalVotes === 0 ? 0 : (votes / totalVotes) * 100;
                return __assign(__assign({}, c), { votes: votes, percentage: percentage.toFixed(1), isWinner: percentage > 0 && votes === Math.max.apply(Math, pos.candidates.map(function (c2) { return c2.votes || 0; })) });
            });
            return { name: pos.name, candidates: candidatesWithStats, totalVotes: totalVotes };
        });
        this.showResultsModal = true;
    };
    ElectionsComponent.prototype.closeResultsModal = function () {
        this.showResultsModal = false;
        this.results = [];
    };
    ElectionsComponent = __decorate([
        core_1.Component({
            selector: 'app-elections',
            standalone: true,
            imports: [common_1.CommonModule, forms_1.FormsModule],
            templateUrl: './elections.html',
            styleUrls: ['./elections.css']
        })
    ], ElectionsComponent);
    return ElectionsComponent;
}());
exports.ElectionsComponent = ElectionsComponent;
