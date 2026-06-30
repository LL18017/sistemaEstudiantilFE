import { Component, signal,inject } from '@angular/core';
import { LAYOUT_IMPORTS, CORE_IMPORTS } from '../../shared/index';
import { CustomSideNav } from '../custom-side-nav/custom-side-nav';
import { Header } from '../header/header';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatBadgeModule } from '@angular/material/badge';
import { MatDividerModule } from '@angular/material/divider';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';

@Component({
  standalone: true,
  selector: 'app-main-layout',
  imports: [...LAYOUT_IMPORTS, ...CORE_IMPORTS, CustomSideNav, Header,
     MatButtonModule, MatCardModule, MatChipsModule,
    MatFormFieldModule, MatInputModule, MatIconModule,
    MatListModule, MatBadgeModule, MatDividerModule
  ],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayout {
  private breakpointObserver = inject(BreakpointObserver);

  isHandset = signal(false);
  sidebarOpened = signal(false);
  constructor() {
    this.breakpointObserver
      .observe([Breakpoints.Handset, Breakpoints.TabletPortrait])
      .subscribe(result => {
        this.isHandset.set(result.matches);
        // En móvil, cerrar el sidebar automáticamente
        if (result.matches) {
          this.sidebarOpened.set(false);
        } else {
          this.sidebarOpened.set(false);
        }
      });
  }

  toggleSidebar() {
    this.sidebarOpened.update(v => !v);
  }
}
