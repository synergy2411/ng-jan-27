import { Component, computed, signal } from '@angular/core';
import { Users } from '../users/users';

@Component({
  imports: [Users],
  selector: 'app-deferable',
  styleUrl: './deferable.css',
  templateUrl: './deferable.html',
})
export class Deferable {
  role = signal('guest');
  isAdmin = computed(() => this.role() === 'admin');

  onLogin() {
    this.role.set('admin');
  }
}
