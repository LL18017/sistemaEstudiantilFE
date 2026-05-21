import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';

@Component({
  selector: 'app-unauthorized-access',
  imports: [MatIconModule, MatCardModule],
  templateUrl: './unauthorized-access.html',
  styleUrl: './unauthorized-access.css',
})
export class UnauthorizedAccess {
  constructor(private router: Router) {}
  loadDashboard() {
    console.log('hola');
    
    this.router.navigate(['/admin/dashboard']);
  }
}
