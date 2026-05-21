import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../../shared/services/api.service';

export interface ScanLog {
  id: number;
  scanned_at: string;
  is_signed: boolean;
  cpd_earned: number;
  cpd_required: number;
  compliance_pct: number;
  email: string;
  full_name: string;
  specialty: string;
  membership_status: string;
  photo_url: string | null;
  prc_number: string | null;
  scanned_by_name: string;
}

@Component({
  selector: 'app-scan-history',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './scan-history.component.html',
  styleUrls: ['./scan-history.component.scss'],
})
export class ScanHistoryComponent implements OnInit {
  logs: ScanLog[] = [];
  loading = true;

  search     = '';
  page       = 1;
  pageSize   = 20;
  totalPages = 1;
  total      = 0;

  constructor(private api: ApiService) {}

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    const params: any = { page: this.page, limit: this.pageSize };
    if (this.search.trim()) params.search = this.search.trim();

    this.api.get(`members/scan-logs`, params).subscribe({
      next: (res: any) => {
        this.logs       = res.data || [];
        this.total      = res.total || 0;
        this.totalPages = res.pages || 1;
        this.loading    = false;
      },
      error: () => { this.loading = false; },
    });
  }

  onSearch(): void { this.page = 1; this.load(); }
  changePage(p: number): void { this.page = p; this.load(); }

  getComplianceClass(pct: number): string {
    if (pct >= 75) return 'good';
    if (pct >= 40) return 'warn';
    return 'low';
  }

  getStatusClass(status: string): string {
    return (status || '').toLowerCase() === 'active' ? 'active' : 'inactive';
  }
}
