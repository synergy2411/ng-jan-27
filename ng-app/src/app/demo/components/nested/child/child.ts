import { Component, input, model, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-child',
  styleUrl: './child.css',
  templateUrl: './child.html',
})
export class Child {
  // @Input() title!: string;
  // @Input() greet!: string;

  title = input.required<string>();
  greet = input();
  point = model(0);

  // @Output() childEvent = new EventEmitter<string>();

  childEvent = output<string>();

  onClick() {
    this.childEvent.emit(this.title());
  }
}
