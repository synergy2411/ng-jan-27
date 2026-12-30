import { Component, signal } from '@angular/core';
import { Child } from '../child/child';

@Component({
  imports: [Child],
  selector: 'app-parent',
  styleUrl: './parent.css',
  templateUrl: './parent.html',
})
export class Parent {
  title = signal('Hello world');
  greet = 'Good Morning';

  parentPoint = signal(10);

  messageFromChild(title: string) {
    alert(`Child says : ${title}`);
  }
}
