import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Header } from '../../../../shared/header/header';

interface Patient {
  id: number;
  name: string;
  cpf: string;
  birthDate: string;
  phone: string;
  email: string;
}

@Component({
  selector: 'app-patients-list',
  standalone: true,
  imports: [CommonModule, Header],
  templateUrl: './list.html',
  styleUrl: './list.scss',
})
export class PatientsList {
  constructor(private router: Router) {}
  patients: Patient[] = [
    {
      id: 1,
      name: 'Ana Paula Ribeiro',
      cpf: '123.456.789-00',
      birthDate: '1987-05-12',
      phone: '(92) 99999-1111',
      email: 'ana.ribeiro@vidaplus.com',
    },
    {
      id: 2,
      name: 'Carlos Eduardo Lima',
      cpf: '987.654.321-00',
      birthDate: '1979-11-03',
      phone: '(92) 98888-2222',
      email: 'carlos.lima@vidaplus.com',
    },
    {
      id: 3,
      name: 'Fernanda Souza',
      cpf: '111.222.333-44',
      birthDate: '1992-02-20',
      phone: '(92) 97777-3333',
      email: 'fernanda.souza@vidaplus.com',
    },
  ];

  onCreatePatient(): void {
    this.router.navigate(['/patients/new']);
  }

  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }
}
