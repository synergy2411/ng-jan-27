import { Component, signal } from '@angular/core';
import { LifeCycle } from './demo/components/life-cycle/life-cycle';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [LifeCycle, FormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  title = signal('ng-app');
  toggle = signal(false);
}
