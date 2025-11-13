import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  userRole = 'Administrador';
  userName = 'admin@vidaplus.com';

  constructor(private router: Router, private auth: AuthService) {}

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
