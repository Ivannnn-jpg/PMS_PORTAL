import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MedicalMissionComponent } from '../medical-mission/medical-mission.component';
import { VoluntaryActivitiesComponent } from '../voluntary-activities/voluntary-activities.component';

export type MissionsTab = 'browse' | 'my-activity';

@Component({
  selector: 'app-missions-hub',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MedicalMissionComponent,
    VoluntaryActivitiesComponent,
  ],
  templateUrl: './missions-hub.component.html',
  styleUrls: ['./missions-hub.component.scss'],
})
export class MissionsHubComponent implements OnInit {
  activeTab: MissionsTab = 'browse';

  readonly tabs: { key: MissionsTab; label: string; icon: string }[] = [
    { key: 'browse',      label: 'Browse & Join',  icon: 'bi-map-fill'          },
    { key: 'my-activity', label: 'My Activity',    icon: 'bi-person-check-fill' },
  ];

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    this.route.queryParamMap.subscribe(params => {
      const tab = params.get('tab') as MissionsTab | null;
      if (tab && this.tabs.some(t => t.key === tab)) {
        this.activeTab = tab;
      }
    });
  }

  setTab(tab: MissionsTab): void {
    this.activeTab = tab;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab },
      replaceUrl: true,
    });
  }
}
