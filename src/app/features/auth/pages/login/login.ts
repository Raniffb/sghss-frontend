import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/auth/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  form: FormGroup;
  isSubmitting = false;
  loginError: string | null = null;

  constructor(private fb: FormBuilder, private router: Router, private auth: AuthService) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });

    if (this.auth.isAuthenticated()) {
      this.router.navigate(['/dashboard']);
    }
  }

  get email() {
    return this.form.get('email');
  }

  get password() {
    return this.form.get('password');
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.loginError = null;

    const { email, password } = this.form.value;
    console.log('Login enviado (demo SGHSS):', { email, password });

    if (email === 'admin@vidaplus.com' && password === '123456') {
      this.auth.login();
      this.router.navigate(['/dashboard']);
    } else {
      this.loginError = 'Usuário ou senha inválidos para o ambiente de demonstração.';
    }

    this.isSubmitting = false;
  }
}
