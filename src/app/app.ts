import { Component, signal } from '@angular/core';
import { Login } from "./components/login/login";
import { CardComponent } from "./shared/components/card/card";

@Component({
  selector: 'app-root',
  imports: [Login, CardComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Faisal-App');
}
