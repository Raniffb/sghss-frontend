import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Header } from '../../../../shared/header/header';
import { Router } from '@angular/router';

interface Appointment {
  id: number;
  patientName: string;
  date: string;
  time: string;
  type: 'Presencial' | 'Telemedicina';
}

@Component({
  selector: 'app-appointments-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, Header],
  templateUrl: './list.html',
  styleUrl: './list.scss',
})
export class AppointmentsList {
  form: FormGroup;
  isSubmitting = false;

  appointments: Appointment[] = [
    {
      id: 1,
      patientName: 'Ana Paula Ribeiro',
      date: '2025-11-15',
      time: '09:30',
      type: 'Presencial',
    },
    {
      id: 2,
      patientName: 'Carlos Eduardo Lima',
      date: '2025-11-16',
      time: '14:00',
      type: 'Telemedicina',
    },
  ];

  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      patientName: ['', [Validators.required, Validators.minLength(3)]],
      date: ['', [Validators.required]],
      time: ['', [Validators.required]],
      type: ['Presencial', [Validators.required]],
    });
  }

  get patientName() {
    return this.form.get('patientName');
  }
  get date() {
    return this.form.get('date');
  }
  get time() {
    return this.form.get('time');
  }
  get type() {
    return this.form.get('type');
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;

    const value = this.form.value;
    const newAppointment: Appointment = {
      id: this.appointments.length + 1,
      patientName: value.patientName,
      date: value.date,
      time: value.time,
      type: value.type,
    };

    this.appointments = [newAppointment, ...this.appointments];

    console.log('Agendamento criado (protótipo):', newAppointment);

    this.form.patchValue({
      patientName: '',
      date: '',
      time: '',
    });
    this.form.markAsPristine();
    this.form.markAsUntouched();

    this.isSubmitting = false;
  }

  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }
}
