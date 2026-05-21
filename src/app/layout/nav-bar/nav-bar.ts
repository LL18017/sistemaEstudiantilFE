import { Component } from '@angular/core';
import {LAYOUT_IMPORTS,UI_IMPORTS} from '../../shared/index'
import { Header } from "../header/header";
import { CustomSideNav } from "../custom-side-nav/custom-side-nav";
@Component({
  standalone:true,
  selector: 'app-nav-bar',
  imports: [...LAYOUT_IMPORTS, ...UI_IMPORTS, Header, CustomSideNav],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css',
})
export class NavBar {

}
