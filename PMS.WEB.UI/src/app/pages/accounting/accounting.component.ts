import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { DuesService, DuesStatus } from '../../shared/services/dues.service';

@Component({
  selector: 'app-accounting',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './accounting.component.html',
  styleUrls: ['./accounting.component.scss'],
})
export class AccountingComponent implements OnInit {
  currentYear = new Date().getFullYear();
  historyYear = new Date().getFullYear();
  isDuesLoading = true;
  duesData: DuesStatus | null = null;

  constructor(private duesSvc: DuesService, private router: Router) {}

  ngOnInit(): void {
    this.duesSvc.getMyDues().subscribe({
      next: (res) => { this.duesData = res.data; this.isDuesLoading = false; },
      error: () => { this.isDuesLoading = false; }
    });
  }

  goBack(): void { this.router.navigate(['/member/dashboard']); }

  prevHistoryYear(): void { this.historyYear--; }
  nextHistoryYear(): void { if (this.historyYear < this.currentYear) this.historyYear++; }

  get historyForYear() {
    return this.duesData?.history.filter(p => p.year === this.historyYear) ?? [];
  }

  get duesStatusClass(): string {
    const map: Record<string, string> = { paid: 'paid', pending: 'pending', unpaid: 'unpaid', rejected: 'rejected' };
    return map[this.duesData?.status ?? 'unpaid'] ?? 'unpaid';
  }

  get duesStatusLabel(): string {
    const map: Record<string, string> = { paid: 'Successful', pending: 'Processing', unpaid: 'Unpaid', rejected: 'Rejected — Resubmit' };
    return map[this.duesData?.status ?? 'unpaid'] ?? 'Unpaid';
  }

  get canPay(): boolean {
    return this.duesData?.status === 'unpaid' || this.duesData?.status === 'rejected';
  }

  methodLabel(m: string): string {
    return { gcash: 'GCash', bank: 'Bank Transfer', cash: 'Pay at Office' }[m] ?? m;
  }
}
