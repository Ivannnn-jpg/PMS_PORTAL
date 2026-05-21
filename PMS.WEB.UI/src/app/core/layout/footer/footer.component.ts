import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  readonly year = new Date().getFullYear();

  readonly aboutLinks = [
    { label: 'About the Society',   route: '/member/about' },
    { label: 'Board of Directors',  route: '/member/board' },
    { label: 'Membership Benefits', route: '/member/benefits' },
    { label: 'CPD Guidelines',      route: '/member/cpd-guidelines' },
    { label: 'Privacy Policy',      route: '/member/privacy' },
  ];
}
