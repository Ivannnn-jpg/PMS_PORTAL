"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.MembersService = exports.MEDICAL_SPECIALTIES = void 0;
var core_1 = require("@angular/core");
var http_1 = require("@angular/common/http");
var environment_1 = require("../../../environment/environment");
exports.MEDICAL_SPECIALTIES = [
    'Cardiology', 'Neurology', 'Pediatrics', 'Orthopedics', 'Radiology', 'Dermatology', 'General Surgery', 'Internal Medicine'
];
var MembersService = /** @class */ (function () {
    function MembersService(http, auth, tokenService) {
        this.http = http;
        this.auth = auth;
        this.tokenService = tokenService;
        this.apiUrl = environment_1.environment.apiUrl + "/members";
    }
    MembersService.prototype.getAuthHeaders = function () {
        var token = this.tokenService.get();
        return new http_1.HttpHeaders({ Authorization: "Bearer " + token });
    };
    // GET all members (admin only)
    MembersService.prototype.getMembers = function () {
        return this.http.get(this.apiUrl, { headers: this.getAuthHeaders() });
    };
    // Create a new member (admin only)
    MembersService.prototype.createMember = function (data) {
        return this.http.post(this.apiUrl, data, { headers: this.getAuthHeaders() });
    };
    // Update an existing member (admin only)
    MembersService.prototype.updateMember = function (userId, data) {
        return this.http.put(this.apiUrl + "/" + userId, data, { headers: this.getAuthHeaders() });
    };
    // Delete a member (admin only)
    MembersService.prototype.deleteMember = function (userId) {
        return this.http["delete"](this.apiUrl + "/" + userId, { headers: this.getAuthHeaders() });
    };
    // Calculate statistics from member list (frontend helper)
    MembersService.prototype.calculateStats = function (members) {
        var totalMembers = members.length;
        var activeMembers = members.filter(function (m) { return m.status === 'active'; }).length;
        var totalCpdPoints = members.reduce(function (sum, m) { return sum + (m.cpd_points_earned || 0); }, 0);
        var totalRequiredCpd = members.reduce(function (sum, m) { return sum + (m.cpd_required || 0); }, 1);
        var avgCpdCompletion = totalRequiredCpd ? (totalCpdPoints / totalRequiredCpd) * 100 : 0;
        var uniqueSpecialties = new Set(members.map(function (m) { return m.specialty; }).filter(Boolean));
        var specialtyCount = uniqueSpecialties.size;
        var activePercentage = totalMembers ? (activeMembers / totalMembers) * 100 : 0;
        return {
            totalMembers: totalMembers,
            activeMembers: activeMembers,
            avgCpdCompletion: Math.round(avgCpdCompletion),
            specialtyCount: specialtyCount,
            activePercentage: Math.round(activePercentage)
        };
    };
    // Get CPD completion percentage for a single member
    MembersService.prototype.getCpdPercentage = function (member) {
        if (!member.cpd_required || member.cpd_required === 0)
            return 0;
        var points = member.cpd_points_earned || 0;
        return Math.min(100, Math.round((points / member.cpd_required) * 100));
    };
    MembersService = __decorate([
        core_1.Injectable({ providedIn: 'root' })
    ], MembersService);
    return MembersService;
}());
exports.MembersService = MembersService;
