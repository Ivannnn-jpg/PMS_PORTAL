import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CpdTrackingComponent } from '../cpd-tracking/cpd-tracking.component';
import { CpdRequestComponent } from '../cpd-request/cpd-request.component';
import { CpdActivityHistoryComponent } from '../cpd-activity-history/cpd-activity-history.component';
import { CpdSubmissionsComponent } from '../cpd-submissions/cpd-submissions.component';

export type CpdTab = 'overview' | 'request' | 'history' | 'submissions';

@Component({
  selector: 'app-cpd-hub',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    CpdTrackingComponent,
    CpdRequestComponent,
    CpdActivityHistoryComponent,
    CpdSubmissionsComponent,
  ],
  templateUrl: './cpd-hub.component.html',
  styleUrls: ['./cpd-hub.component.scss'],
})
export class CpdHubComponent implements OnInit {
  activeTab: CpdTab = 'overview';

  readonly tabs: { key: CpdTab; label: string; icon: string }[] = [
    { key: 'overview',    label: 'Overview',        icon: 'bi-graph-up-arrow'    },
    { key: 'request',     label: 'Submit CPD',      icon: 'bi-plus-circle-fill'  },
    { key: 'history',     label: 'Activity History', icon: 'bi-clock-history'    },
    { key: 'submissions', label: 'My Submissions',  icon: 'bi-send-check-fill'   },
  ];

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    this.route.queryParamMap.subscribe(params => {
      const tab = params.get('tab') as CpdTab | null;
      if (tab && this.tabs.some(t => t.key === tab)) {
        this.activeTab = tab;
      }
    });
  }

  setTab(tab: CpdTab): void {
    this.activeTab = tab;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab },
      replaceUrl: true,
    });
  }
}
