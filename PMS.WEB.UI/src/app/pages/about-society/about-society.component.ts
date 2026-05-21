import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-about-society',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './about-society.component.html',
  styleUrls: ['./about-society.component.scss']
})
export class AboutSocietyComponent {}
