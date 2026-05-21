import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface BoardMember {
  name: string; position: string; specialty: string;
  initials: string; color: string; since: number;
}

@Component({
  selector: 'app-board-directors',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './board-directors.component.html',
  styleUrls: ['./board-directors.component.scss']
})
export class BoardDirectorsComponent {
  readonly officers: BoardMember[] = [
    { name: 'Dr. Jose R. Santos',       position: 'President',              specialty: 'Internal Medicine',    initials: 'JS', color: 'green',  since: 2023 },
    { name: 'Dr. Maria L. Reyes',       position: 'Vice President',         specialty: 'Pediatrics',           initials: 'MR', color: 'blue',   since: 2023 },
    { name: 'Dr. Antonio M. Cruz',      position: 'Secretary',              specialty: 'Surgery',              initials: 'AC', color: 'orange', since: 2023 },
    { name: 'Dr. Rosario T. Garcia',    position: 'Treasurer',              specialty: 'OB-GYN',               initials: 'RG', color: 'purple', since: 2023 },
    { name: 'Dr. Eduardo B. Dela Cruz', position: 'Auditor',                specialty: 'Cardiology',           initials: 'ED', color: 'green',  since: 2023 },
    { name: 'Dr. Luz V. Navarro',       position: 'PRO',                    specialty: 'Dermatology',          initials: 'LN', color: 'blue',   since: 2023 },
  ];

  readonly directors: BoardMember[] = [
    { name: 'Dr. Felipe C. Bautista',   position: 'Director, CPD Affairs',      specialty: 'Orthopedics',        initials: 'FB', color: 'orange', since: 2022 },
    { name: 'Dr. Carla S. Mendoza',     position: 'Director, Membership',       specialty: 'Nephrology',         initials: 'CM', color: 'purple', since: 2022 },
    { name: 'Dr. Ramon P. Villanueva',  position: 'Director, Medical Missions', specialty: 'Family Medicine',    initials: 'RV', color: 'green',  since: 2022 },
    { name: 'Dr. Natividad O. Flores',  position: 'Director, Research',         specialty: 'Oncology',           initials: 'NF', color: 'blue',   since: 2021 },
  ];
}
