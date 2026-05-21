import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { LoginResponseDto } from '../../model/auth/LoginResponse.dto';
import { RolesEnum } from '../../../shared/enums/roles.enum';

@Injectable({
  providedIn: 'root',
})
export class SessionService {
  constructor(private router: Router) {}

  setSession(data: LoginResponseDto): void {

    
    localStorage.setItem('token', data.token);
    localStorage.setItem('refreshToken', data.refreshToken);
    
    const roles = data.roles.map((r) => r.name);
    console.log(roles);
    localStorage.setItem('roles', JSON.stringify(roles));
    localStorage.setItem('user', data.name);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }
  getRefreshToken(): string | null {
    return localStorage.getItem('refreshToken');
  }

  getUser(): any {
    return localStorage.getItem('user');
  }
  getRoles(): string[] {
    return localStorage.getItem('roles') ? JSON.parse(localStorage.getItem('roles')!) : [];
  }

  clearSession(): void {
    localStorage.clear();
    this.router.navigate(['/auth/login']);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
redirectByRole(): void {
  const roles = this.getRoles(); // array de roles

  const priority = [RolesEnum.ADMIN, RolesEnum.DIRECTOR, RolesEnum.TEACHER, RolesEnum.STUDENT];

  const role = priority.find(r => roles.includes(r));

  switch (role) {
    case RolesEnum.ADMIN:
      this.router.navigate(['/admin']);
      break;
    case RolesEnum.DIRECTOR:
      this.router.navigate(['/directors']);
      break;
    case RolesEnum.TEACHER:
      this.router.navigate(['/teachers']);
      break;
    case RolesEnum.STUDENT:
      this.router.navigate(['/students']);
      break;
    default:
      this.router.navigate(['/login']);
  }
}
}
