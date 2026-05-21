import { Component, OnInit, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Chart, registerables } from 'chart.js';
import {
  DashboardService, DashboardStats, GrowthPoint, RevenuePoint, RecentMember, ActivityEntry
} from '../../../shared/services/dashboard.service';
import { ToastService } from '../../../shared/services/toast.service';
Chart.register(...registerables);

const FALLBACK_STATS: DashboardStats     = { totalMembers: 0, activeMembers: 0, pendingCpd: 0, activeEvents: 0, totalIncome: 0 };
const FALLBACK_GROWTH: GrowthPoint[]     = Array.from({ length: 6 }, (_, i) => ({ month: `Month ${i+1}`, count: 0 }));
const FALLBACK_REVENUE: RevenuePoint[]   = Array.from({ length: 6 }, (_, i) => ({ month: `Month ${i+1}`, revenue: 0 }));

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit, AfterViewInit, OnDestroy {
  readonly today = new Date();

  activeTab: 'overview' | 'analytics' | 'reports' = 'overview';

  isLoading    = true;
  statsLoaded  = false;
  chartsLoaded = false;

  stats: DashboardStats = { ...FALLBACK_STATS };

  statsCards = [
    { label: 'Total Members', value: 0, icon: 'bi bi-people-fill',    iconBg: '#14362D', trend: 0 },
    { label: 'Pending CPD',   value: 0, icon: 'bi bi-clock-history',  iconBg: '#F59E0B', trend: 0 },
    { label: 'Active Events', value: 0, icon: 'bi bi-calendar-event', iconBg: '#10B981', trend: 0 },
    { label: 'Total Income',  value: 0, icon: 'bi bi-currency-dollar',iconBg: '#1B7C5E', trend: 0 },
  ];

  recentMembers:    RecentMember[]  = [];
  recentActivities: ActivityEntry[] = [];

  reportType  = 'members';
  reportMonth = new Date().toISOString().slice(0, 7);

  private memberChart?:      Chart;
  private revenueChart?:     Chart;
  private acquisitionChart?: Chart;

  private growthData:  GrowthPoint[]  = FALLBACK_GROWTH;
  private revenueData: RevenuePoint[] = FALLBACK_REVENUE;

  constructor(
    private dashboardSvc: DashboardService,
    private toast: ToastService,
  ) {}

  ngOnInit(): void { this.loadDashboardData(); }

  ngAfterViewInit(): void {
    setTimeout(() => { if (this.chartsLoaded) this.renderCharts(); }, 200);
  }

  ngOnDestroy(): void {
    this.memberChart?.destroy();
    this.revenueChart?.destroy();
    this.acquisitionChart?.destroy();
  }

  loadDashboardData(): void {
    this.isLoading = true;

    forkJoin({
      stats:    this.dashboardSvc.getStats()
                  .pipe(catchError(() => of({ success: false, data: FALLBACK_STATS }))),
      growth:   this.dashboardSvc.getMembershipGrowth()
                  .pipe(catchError(() => of({ success: false, data: FALLBACK_GROWTH }))),
      revenue:  this.dashboardSvc.getRevenueByMonth()
                  .pipe(catchError(() => of({ success: false, data: FALLBACK_REVENUE }))),
      members:  this.dashboardSvc.getRecentMembers()
                  .pipe(catchError(() => of({ success: false, data: [] as RecentMember[] }))),
      activity: this.dashboardSvc.getRecentActivity()
                  .pipe(catchError(() => of({ success: false, data: [] as ActivityEntry[] }))),
    }).subscribe({
      next: (res) => {
        this.stats = res.stats.data ?? FALLBACK_STATS;

        this.statsCards[0].value = this.stats.totalMembers;
        this.statsCards[1].value = this.stats.pendingCpd;
        this.statsCards[2].value = this.stats.activeEvents;
        this.statsCards[3].value = this.stats.totalIncome;

        this.growthData       = (res.growth.data  ?? FALLBACK_GROWTH).length  ? res.growth.data  : FALLBACK_GROWTH;
        this.revenueData      = (res.revenue.data ?? FALLBACK_REVENUE).length ? res.revenue.data : FALLBACK_REVENUE;
        this.recentMembers    = res.members.data  ?? [];
        this.recentActivities = res.activity.data ?? [];

        this.isLoading    = false;
        this.statsLoaded  = true;
        this.chartsLoaded = true;

        setTimeout(() => this.renderCharts(), 50);
      },
      error: (err) => {
        // forkJoin only errors if catchError itself throws — shouldn't happen
        console.error('Dashboard load error', err);
        this.toast.show('Dashboard loaded with limited data', 'warning');
        this.isLoading = false;
      }
    });
  }

  setActiveTab(tab: 'overview' | 'analytics' | 'reports'): void {
    this.activeTab = tab;
    if (tab === 'analytics') setTimeout(() => this.renderCharts(), 50);
  }

  private renderCharts(): void {
    this.initMemberChart();
    this.initAnalyticsCharts();
  }

  private initMemberChart(): void {
    const canvas = document.getElementById('memberChart') as HTMLCanvasElement;
    if (!canvas) return;
    this.memberChart?.destroy();
    this.memberChart = new Chart(canvas, {
      type: 'line',
      data: {
        labels:   this.growthData.map(d => d.month),
        datasets: [{
          label: 'New Members',
          data: this.growthData.map(d => d.count),
          borderColor: '#14362D',
          backgroundColor: 'rgba(20,54,45,.1)',
          fill: true,
          tension: 0.3,
          pointBackgroundColor: '#14362D',
          pointBorderColor: '#fff',
          pointRadius: 4,
          pointHoverRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'top' }, tooltip: { backgroundColor: '#14362D' } },
        scales: {
          y: { beginAtZero: true, grid: { color: '#E5E7EB' } },
          x: { grid: { display: false } }
        }
      }
    });
  }

  private initAnalyticsCharts(): void {
    const revenueCanvas = document.getElementById('revenueChart') as HTMLCanvasElement;
    if (revenueCanvas) {
      this.revenueChart?.destroy();
      this.revenueChart = new Chart(revenueCanvas, {
        type: 'bar',
        data: {
          labels:   this.revenueData.map(d => d.month),
          datasets: [{
            label: 'Revenue (₱)',
            data: this.revenueData.map(d => d.revenue),
            backgroundColor: '#14362D',
            borderRadius: 8
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'top' } },
          scales: {
            y: {
              beginAtZero: true,
              ticks: { callback: (v) => '₱' + Number(v).toLocaleString() }
            }
          }
        }
      });
    }
  }

  formatCurrency(val: number): string {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency', currency: 'PHP', maximumFractionDigits: 0
    }).format(val ?? 0);
  }

  generateReport(): void {
    this.toast.show(`Generating ${this.reportType} report for ${this.reportMonth}…`, 'info');
  }
}
