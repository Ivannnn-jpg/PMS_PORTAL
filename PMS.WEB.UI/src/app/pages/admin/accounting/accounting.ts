import { Component, OnInit, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { Chart, registerables } from 'chart.js';
import { AccountingService, Transaction, AccountingSummary } from '../../../shared/services/accounting.service';
import { DuesService, DuesPayment } from '../../../shared/services/dues.service';
import { ToastService } from '../../../shared/services/toast.service';

Chart.register(...registerables);

@Component({
  selector: 'app-accounting',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './accounting.html',
  styleUrls: ['./accounting.css']
})
export class AccountingComponent implements OnInit, AfterViewInit, OnDestroy {
  isLoading = true;
  currentYear = new Date().getFullYear();

  transactions: Transaction[] = [];
  summary: AccountingSummary = { income: 0, expenses: 0, balance: 0, dues_collected: 0, total_members: 0, paid_members: 0 };
  monthlyData: any[] = [];

  // Extended filters with date range
  filters = { type: '', category: '', search: '', startDate: '', endDate: '' };
  currentPage = 1;
  pageSize = 8;

  chartPeriod: 'monthly' | 'weekly' = 'monthly';
  private lineChart?: Chart;
  private pieChart?: Chart;

  // Dues payments panel
  duesPayments: DuesPayment[] = [];
  isDuesLoading = false;
  duesYear = new Date().getFullYear();

  presetCategories = ['Membership Dues', 'Events', 'Medical Mission', 'Administrative', 'Sponsorship', 'Grants', 'Donations', 'Supplies', 'Maintenance', 'Salaries'];

  // Computed stats for the dashboard
  get stats() {
    const totalIncome   = this.summary.income;
    const totalExpenses = this.summary.expenses;

    // Average monthly income: last 3 filled months
    const months = this.monthlyData.filter(d => d.income > 0 || d.expenses > 0);
    const last3  = months.slice(-3);
    const avgMonthlyIncome = last3.length
      ? last3.reduce((sum, d) => sum + (d.income ?? 0), 0) / last3.length
      : (totalIncome / 12);

    // Real trend: compare current month vs previous month
    let incomeTrend  = 0;
    let expenseTrend = 0;
    if (months.length >= 2) {
      const cur  = months[months.length - 1];
      const prev = months[months.length - 2];
      incomeTrend  = prev.income  > 0 ? +((cur.income  - prev.income)  / prev.income  * 100).toFixed(1) : 0;
      expenseTrend = prev.expenses > 0 ? +((cur.expenses - prev.expenses) / prev.expenses * 100).toFixed(1) : 0;
    }

    return { totalIncome, totalExpenses, avgMonthlyIncome, incomeTrend, expenseTrend };
  }

  // CSV Export
  exportCsv(subset: 'filtered' | 'all' = 'filtered'): void {
    const rows = subset === 'all' ? this.transactions : this.filteredTransactions;
    const headers = ['Date', 'Type', 'Category', 'Description', 'Amount', 'Reference'];
    const escape = (v: any) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const csvRows = [
      headers.join(','),
      ...rows.map(t => [t.transaction_date, t.type, t.category, t.description, t.amount, t.reference_no ?? ''].map(escape).join(','))
    ];
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pms_transactions_${this.currentYear}_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    this.toast.show(`Exported ${rows.length} transactions to CSV`, 'success');
  }

  constructor(
    private accountingService: AccountingService,
    private duesSvc: DuesService,
    private toast: ToastService,
  ) {}

  ngOnInit(): void {
    this.duesSvc.fixPending().subscribe();
    this.loadData();
    this.loadDuesPayments();
  }

  ngAfterViewInit(): void { setTimeout(() => this.initCharts(), 300); }

  ngOnDestroy(): void {
    this.lineChart?.destroy();
    this.pieChart?.destroy();
  }

  loadData(): void {
    this.isLoading = true;
    forkJoin({
      summary: this.accountingService.getSummary(this.currentYear),
      transactions: this.accountingService.getAll({ year: this.currentYear, limit: 200 }),
      monthly: this.accountingService.getMonthlyBreakdown(this.currentYear),
    }).subscribe({
      next: ({ summary, transactions, monthly }) => {
        this.summary = summary.data;
        this.transactions = transactions.data;
        this.monthlyData = monthly.data;
        this.isLoading = false;
        setTimeout(() => this.initCharts(), 100);
      },
      error: () => { this.toast.show('Failed to load accounting data', 'danger'); this.isLoading = false; }
    });
  }

  prevYear(): void { this.currentYear--; this.loadData(); }
  nextYear(): void { this.currentYear++; this.loadData(); }

  loadDuesPayments(): void {
    this.isDuesLoading = true;
    this.duesSvc.getAllPayments({ year: this.duesYear }).subscribe({
      next: (res) => { this.duesPayments = res.data; this.isDuesLoading = false; },
      error: () => { this.isDuesLoading = false; }
    });
  }

  prevDuesYear(): void { this.duesYear--; this.loadDuesPayments(); }
  nextDuesYear(): void { this.duesYear++; this.loadDuesPayments(); }

  methodLabel(m: string): string {
    return ({ gcash: 'GCash', bank: 'Bank Transfer', cash: 'Cash' } as Record<string, string>)[m] ?? m;
  }

  applyFilters(): void {
    this.currentPage = 1;
  }

  setChartPeriod(period: 'monthly' | 'weekly'): void {
    this.chartPeriod = period;
    this.initCharts();
  }

  resetFilters(): void {
    this.filters = { type: '', category: '', search: '', startDate: '', endDate: '' };
    this.currentPage = 1;
  }

  get filteredTransactions(): Transaction[] {
    let f = [...this.transactions];
    if (this.filters.type) f = f.filter(t => t.type === this.filters.type);
    if (this.filters.category) f = f.filter(t => t.category === this.filters.category);
    if (this.filters.search) {
      const q = this.filters.search.toLowerCase();
      f = f.filter(t => t.description.toLowerCase().includes(q) || (t.category ?? '').toLowerCase().includes(q));
    }
    if (this.filters.startDate) {
      const start = new Date(this.filters.startDate);
      f = f.filter(t => new Date(t.transaction_date) >= start);
    }
    if (this.filters.endDate) {
      const end = new Date(this.filters.endDate);
      f = f.filter(t => new Date(t.transaction_date) <= end);
    }
    return f.sort((a, b) => new Date(b.transaction_date).getTime() - new Date(a.transaction_date).getTime());
  }

  get totalPages(): number { return Math.max(1, Math.ceil(this.filteredTransactions.length / this.pageSize)); }

  get paginatedTransactions(): Transaction[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredTransactions.slice(start, start + this.pageSize);
  }

  changePage(p: number): void { this.currentPage = p; }

  deleteTransaction(id: number): void {
    if (!confirm('Delete this transaction?')) return;
    this.accountingService.delete(id).subscribe({
      next: () => { this.loadData(); this.toast.show('Transaction deleted', 'success'); },
      error: () => this.toast.show('Failed to delete', 'danger')
    });
  }

  exportToCSV(): void {
    const data = this.filteredTransactions.map(t => ({
      Date: t.transaction_date,
      Description: t.description,
      Category: t.category || '',
      Type: t.type,
      Amount: t.amount,
      Reference: t.reference_no || '',
    }));
    if (data.length === 0) {
      this.toast.show('No data to export', 'warning');
      return;
    }
    const headers = Object.keys(data[0]);
    const csv = [headers.join(','), ...data.map(r => headers.map(h => `"${(r as any)[h]}"`).join(','))].join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = `accounting_${this.currentYear}.csv`;
    a.click();
  }

  initCharts(): void {
    this.lineChart?.destroy();
    this.pieChart?.destroy();

    // Line chart: income vs expenses over months
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const labels = this.monthlyData.map(d => months[(d.month ?? 1) - 1] ?? d.month);
    const incomeData = this.monthlyData.map(d => d.income ?? 0);
    const expenseData = this.monthlyData.map(d => d.expenses ?? 0);

    const ctxLine = document.getElementById('financeLineChart') as HTMLCanvasElement;
    if (ctxLine) {
      this.lineChart = new Chart(ctxLine, {
        type: 'line',
        data: {
          labels,
          datasets: [
            { label: 'Income', data: incomeData, borderColor: '#10B981', backgroundColor: 'rgba(16,185,129,0.1)', fill: true, tension: 0.3 },
            { label: 'Expenses', data: expenseData, borderColor: '#DC2626', backgroundColor: 'rgba(220,38,38,0.1)', fill: true, tension: 0.3 }
          ]
        },
        options: { responsive: true, maintainAspectRatio: false }
      });
    }

    // Pie chart: expense breakdown by category
    const catTotals: Record<string, number> = {};
    this.transactions.filter(t => t.type === 'expense').forEach(t => {
      const cat = t.category || 'Other';
      catTotals[cat] = (catTotals[cat] ?? 0) + t.amount;
    });
    const catLabels = Object.keys(catTotals);
    const catData = catLabels.map(k => catTotals[k]);

    const ctxPie = document.getElementById('expensePieChart') as HTMLCanvasElement;
    if (ctxPie && catLabels.length) {
      this.pieChart = new Chart(ctxPie, {
        type: 'pie',
        data: {
          labels: catLabels,
          datasets: [{ data: catData, backgroundColor: ['#14362D','#2C5F53','#1B7C5E','#3D8F7F','#E8A735','#DC2626','#6B7280','#3B82F6'] }]
        },
        options: { responsive: true, plugins: { legend: { position: 'right' } } }
      });
    }
  }
}