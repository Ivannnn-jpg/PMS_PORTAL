// src/app/pages/cpd-tracking/cpd-tracking.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { forkJoin } from 'rxjs';
import { CpdService, CpdRecord, CpdHistoryItem } from '../../shared/services/cpd.service';
import { ApiService } from '../../shared/services/api.service';

interface Category {
  name: string;
  units: number;
  colorCode: string;
}

@Component({
  selector: 'app-cpd-tracking',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './cpd-tracking.component.html',
  styleUrls: ['./cpd-tracking.component.scss'],
})
export class CpdTrackingComponent implements OnInit {
  isLoading = true;
  cpdRecord: CpdRecord | null = null;
  historyItems: CpdHistoryItem[] = [];
  required = 45;

  get totalEarned(): number {
    return this.historyItems
      .filter(item => item.source === 'participation' ||
                     (item.source === 'submission' && item.request_status === 'approved'))
      .reduce((sum, item) => sum + item.units, 0);
  }

  get remaining(): number {
    return Math.max(0, this.required - this.totalEarned);
  }

  get compliance(): number {
    if (this.required === 0) return 100;
    return Math.round((this.totalEarned / this.required) * 100);
  }

  get percentComplete(): number {
    return Math.min(100, (this.totalEarned / this.required) * 100);
  }

  categories: Category[] = [];

  // Innovation 4: Compliance Alert + Predictive Pace
  alertLevel: 'on_track' | 'caution' | 'warning' | 'critical' = 'on_track';
  alertDaysLeft = 0;
  alertDismissed = false;
  // Predictive fields
  projectedDeficiency = 0;
  projectedTotal      = 0;
  currentMonthlyPace  = 0;
  requiredMonthlyPace = 0;
  monthsLeft          = 0;

  get pacePct(): number {
    if (!this.requiredMonthlyPace) return 0;
    return Math.min(100, (this.currentMonthlyPace / this.requiredMonthlyPace) * 100);
  }

  constructor(private cpdService: CpdService, private api: ApiService) {}

  ngOnInit(): void {
    forkJoin({
      record: this.cpdService.getMyRecord(),
      history: this.cpdService.getCpdHistory(),
      requirements: this.cpdService.getRequirements(),
    }).subscribe({
      next: ({ record, history, requirements }) => {
        this.cpdRecord = record.data;
        this.historyItems = history.data;

        const currentYear = new Date().getFullYear();
        const req = requirements.data.find(r => r.year === currentYear);
        if (req) this.required = req.required_units;

        this.buildCategories();
        this.isLoading = false;
        this.loadAlertStatus();
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
      },
    });
  }

  loadAlertStatus(): void {
    this.api.get('cpd/alert-status').subscribe({
      next: (res: any) => {
        const d = res.data;
        this.alertLevel          = d.level;
        this.alertDaysLeft       = d.daysLeft;
        this.projectedDeficiency = d.projectedDeficiency ?? 0;
        this.projectedTotal      = d.projectedTotal      ?? 0;
        this.currentMonthlyPace  = d.currentMonthlyPace  ?? 0;
        this.requiredMonthlyPace = d.requiredMonthlyPace ?? 0;
        this.monthsLeft          = d.monthsLeft          ?? 0;
      },
      error: () => { /* non-fatal */ },
    });
  }

  dismissAlert(): void { this.alertDismissed = true; }

  private buildCategories(): void {
    const colorMap: Record<string, string> = {
      'Live Activities / Seminars': '#3B82F6',
      'Conventions / Assemblies': '#F59E0B',
      'Webinars / E-Learning': '#10B981',
      'Medical Missions / Service': '#14B8A6',
      'External Credit': '#8B5CF6',
    };

    const buckets: Record<string, number> = {};
    const earnedItems = this.historyItems.filter(
      item => item.source === 'participation' ||
              (item.source === 'submission' && item.request_status === 'approved')
    );

    for (const item of earnedItems) {
      let cat = 'Live Activities / Seminars';
      if (item.source === 'participation') {
        cat = item.location && item.location.includes('Webinar') ? 'Webinars / E-Learning' : 'Live Activities / Seminars';
      } else if (item.source === 'submission') {
        cat = item.category || 'External Credit';
      }
      buckets[cat] = (buckets[cat] || 0) + item.units;
    }

    this.categories = Object.entries(colorMap)
      .filter(([name]) => buckets[name] !== undefined)
      .map(([name, colorCode]) => ({
        name,
        units: buckets[name] || 0,
        colorCode,
      }));
  }

}