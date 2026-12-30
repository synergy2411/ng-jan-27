import { Component, computed, signal } from '@angular/core';
import { LifeCycle } from './demo/components/life-cycle/life-cycle';
import { FormsModule } from '@angular/forms';
import { Users } from './demo/components/users/users';

@Component({
  imports: [Users],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  title = signal('ng-app');
  toggle = signal(false);
  role = signal('guest');
  isAdmin = computed(() => this.role() === 'admin');

  onLogin() {
    this.role.set('admin');
  }
}
