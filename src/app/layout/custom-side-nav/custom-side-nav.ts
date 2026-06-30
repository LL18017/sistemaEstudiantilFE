import { Component, output, signal } from '@angular/core';
import { UI_IMPORTS, DATA_IMPORTS } from '../../shared/index';
import { menuItem } from '../../core/model/util/menuItem';
import { Router } from '@angular/router';
import { AuthService } from '../../core/service/auth/auth.service';

@Component({
  selector: 'app-custom-side-nav',
  imports: [...UI_IMPORTS, ...DATA_IMPORTS],
  templateUrl: './custom-side-nav.html',
  styleUrl: './custom-side-nav.css',
})
export class CustomSideNav {
  constructor(private router: Router,private authService:AuthService) {}
  menuClick = output<void>();
  items = signal<menuItem[]>([
    {
      path: 'dashboard',
      icon: 'dashboard',
      label: 'dashboard',
    },
    {
      path: 'user',
      icon: 'groups',
      label: 'Usuarios',
    },
    {
      path: 'setting',
      icon: 'settings',
      label: 'configuraciones',
    },
    {
      path: 'asignacion',
      icon: 'group add',
      label: 'Asignacion',
    },
    {
      path: 'facultades',
      icon: 'home',
      label: 'Facultades',
    },
    {
      path: 'carreras',
      icon: 'school',
      label: 'Carreras',
    },
    {
      path: 'notas',
      icon: 'grading',
      label: 'Notas',
    },
    {
      path: 'logout',
      icon: 'logout',
      label: 'Cerrar sesion',
    },
  ]);

  redirect(item: menuItem) {
    if (item.path==='logout') {
      this.authService.logout();
      return;
    }
    this.router.navigate(['/admin', item.path]);
    this.menuClick.emit()
  }
}
