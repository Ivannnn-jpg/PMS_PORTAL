import {
  AuthService
} from "./chunk-RE6FPQOA.js";
import {
  TokenService
} from "./chunk-RLOKVC3F.js";
import {
  environment
} from "./chunk-ISJUEPJY.js";
import {
  HttpClient,
  HttpHeaders
} from "./chunk-OZNHZY64.js";
import {
  Injectable,
  setClassMetadata,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-NHDL425O.js";

// src/app/shared/services/member.service.ts
var MEDICAL_SPECIALTIES = [
  "Cardiology",
  "Neurology",
  "Pediatrics",
  "Orthopedics",
  "Radiology",
  "Dermatology",
  "General Surgery",
  "Internal Medicine"
];
var MembersService = class _MembersService {
  http;
  auth;
  tokenService;
  apiUrl = `${environment.apiUrl}/members`;
  constructor(http, auth, tokenService) {
    this.http = http;
    this.auth = auth;
    this.tokenService = tokenService;
  }
  getAuthHeaders() {
    const token = this.tokenService.get();
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }
  // GET all members (admin only)
  getMembers() {
    return this.http.get(this.apiUrl, { headers: this.getAuthHeaders() });
  }
  // GET single member by ID (admin only)
  getMemberById(userId) {
    return this.http.get(`${this.apiUrl}/${userId}`, { headers: this.getAuthHeaders() });
  }
  // Create a new member (admin only)
  createMember(data) {
    return this.http.post(this.apiUrl, data, { headers: this.getAuthHeaders() });
  }
  // Update an existing member (admin only)
  updateMember(userId, data) {
    return this.http.put(`${this.apiUrl}/${userId}`, data, { headers: this.getAuthHeaders() });
  }
  // Delete a member (admin only)
  deleteMember(userId) {
    return this.http.delete(`${this.apiUrl}/${userId}`, { headers: this.getAuthHeaders() });
  }
  // Calculate statistics from member list (frontend helper)
  calculateStats(members) {
    const totalMembers = members.length;
    const activeMembers = members.filter((m) => m.status === "active").length;
    const totalCpdPoints = members.reduce((sum, m) => sum + (m.cpd_points_earned || 0), 0);
    const totalRequiredCpd = members.reduce((sum, m) => sum + (m.cpd_required || 0), 1);
    const avgCpdCompletion = totalRequiredCpd ? totalCpdPoints / totalRequiredCpd * 100 : 0;
    const uniqueSpecialties = new Set(members.map((m) => m.specialty).filter(Boolean));
    const specialtyCount = uniqueSpecialties.size;
    const activePercentage = totalMembers ? activeMembers / totalMembers * 100 : 0;
    return {
      totalMembers,
      activeMembers,
      avgCpdCompletion: Math.round(avgCpdCompletion),
      specialtyCount,
      activePercentage: Math.round(activePercentage)
    };
  }
  // Get CPD completion percentage for a single member
  getCpdPercentage(member) {
    if (!member.cpd_required || member.cpd_required === 0)
      return 0;
    const points = member.cpd_points_earned || 0;
    return Math.min(100, Math.round(points / member.cpd_required * 100));
  }
  static \u0275fac = function MembersService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MembersService)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(AuthService), \u0275\u0275inject(TokenService));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _MembersService, factory: _MembersService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MembersService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpClient }, { type: AuthService }, { type: TokenService }], null);
})();

export {
  MEDICAL_SPECIALTIES,
  MembersService
};
//# sourceMappingURL=chunk-QDLNBDC6.js.map
