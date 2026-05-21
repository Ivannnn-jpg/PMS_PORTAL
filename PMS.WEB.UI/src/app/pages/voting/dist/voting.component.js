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
var __spreadArrays = (this && this.__spreadArrays) || function () {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
        for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
            r[k] = a[j];
    return r;
};
exports.__esModule = true;
exports.VotingComponent = exports.SortByVotePipe = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var election_history_component_1 = require("./election-history/election-history.component");
var SortByVotePipe = /** @class */ (function () {
    function SortByVotePipe() {
    }
    SortByVotePipe.prototype.transform = function (candidates) {
        return __spreadArrays(candidates).sort(function (a, b) { var _a, _b; return ((_a = b.votes) !== null && _a !== void 0 ? _a : 0) - ((_b = a.votes) !== null && _b !== void 0 ? _b : 0); });
    };
    SortByVotePipe = __decorate([
        core_1.Pipe({ name: 'sortByVote', standalone: true })
    ], SortByVotePipe);
    return SortByVotePipe;
}());
exports.SortByVotePipe = SortByVotePipe;
var VotingComponent = /** @class */ (function () {
    function VotingComponent(electionService, toast) {
        this.electionService = electionService;
        this.toast = toast;
        this.isLoading = true;
        this.activeTab = 'ballot';
        this.timeRemaining = '—';
        this.tabs = [
            { key: 'ballot', label: '📋 Ballot' },
            { key: 'results', label: '📊 Live Results' },
            { key: 'history', label: '🕐 History' },
        ];
        this.activeElection = null; // ballot enriched with frontend flags
        this.ballot = []; // positions with candidates having isSelected, votePercent, isLeading, initials, etc.
        // Current Member (mock – replace with actual auth service later)
        this.currentMember = {
            isEligible: true,
            name: 'John M. Santos',
            memberId: 'PMS-1023',
            hasVoted: false,
            votedAt: null,
            ineligibleReason: ''
        };
        this.isSubmitting = false;
    }
    Object.defineProperty(VotingComponent.prototype, "hasLiveElection", {
        // Computed properties from activeElection
        get: function () { return !!this.activeElection; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(VotingComponent.prototype, "votescast", {
        get: function () { var _a, _b; return (_b = (_a = this.activeElection) === null || _a === void 0 ? void 0 : _a.votes_cast) !== null && _b !== void 0 ? _b : 0; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(VotingComponent.prototype, "votersCount", {
        get: function () { var _a, _b; return (_b = (_a = this.activeElection) === null || _a === void 0 ? void 0 : _a.total_voters) !== null && _b !== void 0 ? _b : 0; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(VotingComponent.prototype, "turnout", {
        get: function () {
            if (!this.votersCount)
                return 0;
            return Math.round((this.votescast / this.votersCount) * 100);
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(VotingComponent.prototype, "selectedCount", {
        get: function () {
            return this.ballot.filter(function (p) { return p.candidates.some(function (c) { return c.isSelected; }); }).length;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(VotingComponent.prototype, "allPositionsSelected", {
        get: function () {
            return this.ballot.length > 0 && this.selectedCount === this.ballot.length;
        },
        enumerable: false,
        configurable: true
    });
    VotingComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.electionService.getActive().subscribe({
            next: function (res) {
                var _a, _b;
                _this.activeElection = res.data;
                if (res.data) {
                    _this.ballot = _this.enrichBallot((_a = res.data.ballot) !== null && _a !== void 0 ? _a : []);
                    _this.startTimer();
                    // Update currentMember.hasVoted based on election data
                    _this.currentMember.hasVoted = (_b = res.data.has_voted) !== null && _b !== void 0 ? _b : false;
                }
                _this.isLoading = false;
            },
            error: function () { _this.isLoading = false; _this.toast.show('Failed to load election data', 'danger'); }
        });
    };
    VotingComponent.prototype.ngOnDestroy = function () {
        if (this.timerInterval)
            clearInterval(this.timerInterval);
    };
    VotingComponent.prototype.enrichBallot = function (positions) {
        var _this = this;
        return positions.map(function (pos) { return (__assign(__assign({}, pos), { max_votes: pos.max_votes, candidates: (pos.candidates || []).map(function (c) { return (__assign(__assign({}, c), { isSelected: false, initials: _this.getInitials(c.name), specialty: c.specialty || 'General Medicine', track: c.track || 'General Track', votePercent: 0, isLeading: false })); }) })); });
    };
    VotingComponent.prototype.getInitials = function (name) {
        return name.split(' ').map(function (n) { return n[0]; }).join('').toUpperCase().substring(0, 2);
    };
    VotingComponent.prototype.startTimer = function () {
        var _this = this;
        if (!this.activeElection)
            return;
        var end = new Date(this.activeElection.end_date);
        end.setHours(23, 59, 59, 999);
        var tick = function () {
            var diff = Math.max(0, end.getTime() - Date.now());
            var h = Math.floor(diff / 3600000);
            var m = Math.floor((diff % 3600000) / 60000);
            var s = Math.floor((diff % 60000) / 1000);
            _this.timeRemaining = String(h).padStart(2, '0') + ":" + String(m).padStart(2, '0') + ":" + String(s).padStart(2, '0');
        };
        tick();
        this.timerInterval = setInterval(tick, 1000);
    };
    VotingComponent.prototype.selectCandidate = function (position, candidate) {
        if (this.currentMember.hasVoted)
            return;
        // Deselect other candidates in the same position
        position.candidates.forEach(function (c) { return (c.isSelected = false); });
        candidate.isSelected = true;
    };
    // Called from template to compute real-time vote percentages for results
    VotingComponent.prototype.updateCandidateStats = function () {
        var _a, _b;
        for (var _i = 0, _c = this.ballot; _i < _c.length; _i++) {
            var position = _c[_i];
            var totalVotes = position.candidates.reduce(function (sum, c) { var _a; return sum + ((_a = c.votes) !== null && _a !== void 0 ? _a : 0); }, 0);
            for (var _d = 0, _e = position.candidates; _d < _e.length; _d++) {
                var candidate = _e[_d];
                candidate.votePercent = totalVotes ? Math.round((((_a = candidate.votes) !== null && _a !== void 0 ? _a : 0) / totalVotes) * 100) : 0;
                var maxVotes = Math.max.apply(Math, position.candidates.map(function (c) { var _a; return (_a = c.votes) !== null && _a !== void 0 ? _a : 0; }));
                candidate.isLeading = ((_b = candidate.votes) !== null && _b !== void 0 ? _b : 0) === maxVotes && maxVotes > 0;
            }
        }
    };
    VotingComponent.prototype.submitVote = function () {
        var _this = this;
        if (!this.allPositionsSelected || !this.activeElection)
            return;
        var votes = this.ballot.map(function (pos) {
            var selected = pos.candidates.find(function (c) { return c.isSelected; });
            return { position_id: pos.id, candidate_id: selected.id };
        });
        this.isSubmitting = true;
        this.electionService.castVote(this.activeElection.id, { votes: votes }).subscribe({
            next: function () {
                var _a;
                _this.isSubmitting = false;
                _this.currentMember.hasVoted = true;
                _this.currentMember.votedAt = new Date().toLocaleString();
                if (_this.activeElection) {
                    _this.activeElection.has_voted = true;
                    _this.activeElection.votes_cast = ((_a = _this.activeElection.votes_cast) !== null && _a !== void 0 ? _a : 0) + 1;
                }
                _this.toast.show('Your vote has been recorded!', 'success');
            },
            error: function (err) {
                var _a;
                _this.isSubmitting = false;
                _this.toast.show(((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || 'Failed to submit vote', 'danger');
            }
        });
    };
    VotingComponent = __decorate([
        core_1.Component({
            selector: 'app-voting',
            standalone: true,
            imports: [common_1.CommonModule, SortByVotePipe, election_history_component_1.ElectionHistoryComponent],
            templateUrl: './voting.component.html',
            styleUrls: ['./voting.component.scss']
        })
    ], VotingComponent);
    return VotingComponent;
}());
exports.VotingComponent = VotingComponent;
