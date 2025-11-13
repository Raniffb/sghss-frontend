import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Header } from '../../../../shared/header/header';

@Component({
  selector: 'app-patient-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, Header],
  templateUrl: './form.html',
  styleUrl: './form.scss',
})
export class PatientForm {
  form: FormGroup;
  isSubmitting = false;

  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      cpf: ['', [Validators.required]],
      birthDate: ['', [Validators.required]],
      phone: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
    });
  }

  get name() {
    return this.form.get('name');
  }
  get cpf() {
    return this.form.get('cpf');
  }
  get birthDate() {
    return this.form.get('birthDate');
  }
  get phone() {
    return this.form.get('phone');
  }
  get email() {
    return this.form.get('email');
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;

    const patientData = this.form.value;
    console.log('Paciente salvo (protótipo):', patientData);

    setTimeout(() => {
      this.isSubmitting = false;
      this.router.navigate(['/patients']);
    }, 500);
  }

  onCancel(): void {
    this.router.navigate(['/patients']);
  }
}
