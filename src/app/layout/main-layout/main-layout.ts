import { Component, signal } from '@angular/core';
import { LAYOUT_IMPORTS, CORE_IMPORTS } from '../../shared/index';
import { NavBar } from '../nav-bar/nav-bar';
import { CustomSideNav } from '../custom-side-nav/custom-side-nav';
import { Header } from '../header/header';
import { log } from 'console';

@Component({
  standalone: true,
  selector: 'app-main-layout',
  imports: [...LAYOUT_IMPORTS, ...CORE_IMPORTS, CustomSideNav, Header],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayout {
  sidebarOpened = signal(false);

  toggleSidebar() {
    this.sidebarOpened.update((v) => !v);
  }
}
