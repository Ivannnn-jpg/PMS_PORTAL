import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-footer.component.html',
  styleUrls: ['./admin-footer.component.scss']
})
export class AdminFooterComponent {
  readonly year = new Date().getFullYear();

  readonly systemInfo = [
    { label: 'System',  value: 'PMS Admin Portal',              icon: 'bi-pc-display' },
    { label: 'Version', value: 'v1.0.0',                        icon: 'bi-tag-fill' },
    { label: 'Stack',   value: 'Angular 18 · Node.js · MySQL',  icon: 'bi-layers-fill' },
    { label: 'Support', value: 'admin&#64;pampangamedical.org', icon: 'bi-envelope-fill' },
  ];

  readonly contactInfo = [
    { icon: 'bi-geo-alt-fill',  value: 'PMA Building, City of San Fernando, Pampanga' },
    { icon: 'bi-telephone-fill', value: '(045) 800-1234' },
    { icon: 'bi-clock-fill',    value: 'Mon – Fri · 8:00 AM – 5:00 PM' },
    { icon: 'bi-envelope-fill', value: 'secretariat&#64;pampangamedical.org' },
  ];

  readonly accreditations = [
    { code: 'PRC', label: 'Professional Regulation Commission', cls: 'prc' },
    { code: 'PMA', label: 'Philippine Medical Association',      cls: 'pma' },
    { code: 'DOH', label: 'Department of Health',               cls: 'doh' },
  ];
}
