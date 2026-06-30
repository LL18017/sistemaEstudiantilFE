import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { RolesEnum } from '../../../shared/enums/roles.enum';

@Injectable({
  providedIn: 'root',
})
export class SessionService {
  constructor(
    private router: Router,
    private authService: AuthService,
  ) {}

  redirectByRole(): void {
    const roles = (this.authService.roles() ?? []).map(r=>r.name.slice(5));

    const priority = [RolesEnum.ADMIN, RolesEnum.DIRECTOR, RolesEnum.TEACHER, RolesEnum.STUDENT];

    const role = priority.find((r) => roles.includes(r));
    console.log("hola");
    console.log(roles);
    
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
