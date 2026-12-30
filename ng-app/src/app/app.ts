import { Component, signal } from '@angular/core';
import { DirectiveExample } from './demo/components/directive-example/directive-example';

@Component({
  imports: [DirectiveExample],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  title = signal('ng-app');
}
