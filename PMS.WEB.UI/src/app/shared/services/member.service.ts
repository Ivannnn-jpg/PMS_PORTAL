import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environment/environment';
import { AuthService } from '../services/auth.service';
import { TokenService } from './token.service';

export interface Member {
  user_id: number;
  email: string;
  first_name: string;
  middle_name?: string;
  last_name: string;
  license_number?: string;
  specialty?: string;
  address?: string;
  phone_number?: string;
  cpd_points_earned?: number;
  cpd_required?: number;
  status: 'active' | 'inactive';
  photo_url?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface MemberForm {
  user_id?: number;
  first_name?: string;
  middle_name?: string;
  last_name?: string;
  email?: string;
  password?: string;
  license_number?: string;
  specialty?: string;
  address?: string;
  phone_number?: string;
  cpd_points_earned?: number;
  cpd_required?: number;
  status?: string;
}

export const MEDICAL_SPECIALTIES: string[] = [
  'Cardiology', 'Neurology', 'Pediatrics', 'Orthopedics', 'Radiology', 'Dermatology', 'General Surgery', 'Internal Medicine'
];

@Injectable({ providedIn: 'root' })
export class MembersService {
  private apiUrl = `${environment.apiUrl}/members`;

  constructor(private http: HttpClient, private auth: AuthService, private tokenService: TokenService) {}

  private getAuthHeaders(): HttpHeaders {
    const token = this.tokenService.get();
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  // GET all members (admin only)
  getMembers(): Observable<any> {
    return this.http.get(this.apiUrl, { headers: this.getAuthHeaders() });
  }

  // GET single member by ID (admin only)
  getMemberById(userId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${userId}`, { headers: this.getAuthHeaders() });
  }

  // Create a new member (admin only)
  createMember(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data, { headers: this.getAuthHeaders() });
  }

  // Update an existing member (admin only)
  updateMember(userId: number, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${userId}`, data, { headers: this.getAuthHeaders() });
  }

  // Delete a member (admin only)
  deleteMember(userId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${userId}`, { headers: this.getAuthHeaders() });
  }

  // Calculate statistics from member list (frontend helper)
  calculateStats(members: Member[]) {
    const totalMembers = members.length;
    const activeMembers = members.filter(m => m.status === 'active').length;
    const totalCpdPoints = members.reduce((sum, m) => sum + (m.cpd_points_earned || 0), 0);
    const totalRequiredCpd = members.reduce((sum, m) => sum + (m.cpd_required || 0), 1);
    const avgCpdCompletion = totalRequiredCpd ? (totalCpdPoints / totalRequiredCpd) * 100 : 0;
    const uniqueSpecialties = new Set(members.map(m => m.specialty).filter(Boolean));
    const specialtyCount = uniqueSpecialties.size;
    const activePercentage = totalMembers ? (activeMembers / totalMembers) * 100 : 0;

    return {
      totalMembers,
      activeMembers,
      avgCpdCompletion: Math.round(avgCpdCompletion),
      specialtyCount,
      activePercentage: Math.round(activePercentage),
    };
  }

  // Get CPD completion percentage for a single member
  getCpdPercentage(member: Member): number {
    if (!member.cpd_required || member.cpd_required === 0) return 0;
    const points = member.cpd_points_earned || 0;
    return Math.min(100, Math.round((points / member.cpd_required) * 100));
  }
}