import { Component, output } from '@angular/core';
import { UI_IMPORTS, CORE_IMPORTS, FORM_IMPORTS } from '../../shared/index';

@Component({
  selector: 'app-header',
  imports: [...UI_IMPORTS, ...CORE_IMPORTS, ...FORM_IMPORTS],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  menuClick = output<void>();
}
