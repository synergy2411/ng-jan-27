import { Component, signal } from '@angular/core';
import { Users } from './demo/components/users/users';
import { Signals } from './demo/components/signals/signals';
import { Parent } from './demo/components/nested/parent/parent';

@Component({
  imports: [Parent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('ng-app');
}
