import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ApiService } from '../../shared/services/api.service';
import { TokenService } from '../../shared/services/token.service';

type CheckInState = 'loading' | 'success' | 'already-done' | 'not-registered' | 'error' | 'unauthorized';

@Component({
  selector: 'app-event-checkin',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './event-checkin.component.html',
  styleUrls: ['./event-checkin.component.scss'],
})
export class EventCheckInComponent implements OnInit {
  state: CheckInState = 'loading';
  action = '';       // 'CHECK_IN' | 'CHECK_OUT' | 'REGISTERED_AND_CHECKED_IN'
  cpdUnits = 0;
  eventTitle = '';
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private api: ApiService,
    private tokenService: TokenService,
  ) {}

  ngOnInit(): void {
    // If not authenticated, redirect to login with returnUrl
    if (!this.tokenService.get()) {
      const returnUrl = this.router.url;
      this.router.navigate(['/auth/sign-in'], { queryParams: { returnUrl } });
      return;
    }

    const token = this.route.snapshot.queryParamMap.get('token');
    if (!token) {
      this.state = 'error';
      this.errorMessage = 'No event token found in the QR code.';
      return;
    }

    this.api.post('events/scan', { qrData: token }).subscribe({
      next: (res: any) => {
        this.action    = res.action || 'CHECK_IN';
        this.cpdUnits  = res.cpdUnits || 0;
        this.eventTitle = res.eventTitle || '';

        if (res.action === 'ALREADY_COMPLETE') {
          this.state = 'already-done';
        } else {
          this.state = 'success';
        }
      },
      error: (err: any) => {
        const msg: string = err.error?.message || '';
        if (msg.toLowerCase().includes('not registered')) {
          this.state = 'not-registered';
        } else {
          this.state = 'error';
          this.errorMessage = msg || 'Check-in failed. Please try again.';
        }
      },
    });
  }

  get actionLabel(): string {
    switch (this.action) {
      case 'CHECK_IN':
      case 'REGISTERED_AND_CHECKED_IN': return 'Checked In';
      case 'CHECK_OUT':                 return 'Checked Out';
      default:                          return 'Attendance Recorded';
    }
  }

  get actionIcon(): string {
    switch (this.action) {
      case 'CHECK_IN':
      case 'REGISTERED_AND_CHECKED_IN': return 'bi-box-arrow-in-right';
      case 'CHECK_OUT':                 return 'bi-patch-check-fill';
      default:                          return 'bi-check-circle-fill';
    }
  }

  goToEvents(): void { this.router.navigate(['/member/events']); }
}
