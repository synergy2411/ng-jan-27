import { Component, EventEmitter, input, Input, output, Output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-child',
  styleUrl: './child.css',
  templateUrl: './child.html',
})
export class Child {
  // @Input() title!: string;
  // @Input() greet!: string;

  title = input.required<string>();
  greet = input();

  // @Output() childEvent = new EventEmitter<string>();

  childEvent = output<string>();

  onClick() {
    this.childEvent.emit(this.title());
  }
}
