import { Component, output, signal } from '@angular/core';
import { UI_IMPORTS, DATA_IMPORTS } from '../../shared/index';
import { menuItem } from '../../core/model/util/menuItem';
import { Router } from '@angular/router';

@Component({
  selector: 'app-custom-side-nav',
  imports: [...UI_IMPORTS, ...DATA_IMPORTS],
  templateUrl: './custom-side-nav.html',
  styleUrl: './custom-side-nav.css',
})
export class CustomSideNav {
  constructor(private router: Router) {}
  menuClick = output<void>();
  items = signal<menuItem[]>([
    {
      path: 'dashboard',
      icon: 'dashboard',
      label: 'dashboard',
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
  ]);

  redirect(item: menuItem) {
    this.router.navigate(['/admin', item.path]);
    this.menuClick.emit()
  }
}
