import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBarComponent } from '../shared/nav-bar/nav-bar.component';
import { GlobalModalComponent } from '../shared/global-modal/global-modal.component';
import { GlobalToastComponent } from '../global-toast/global-toast.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    NavBarComponent,
    GlobalModalComponent,
    GlobalToastComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'documentor-web-app';
}
