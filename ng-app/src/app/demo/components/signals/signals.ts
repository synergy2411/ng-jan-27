import { Component, computed, effect, linkedSignal, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-signals',
  styleUrl: './signals.css',
  templateUrl: './signals.html',
})
export class Signals {
  point = signal<number>(10);

  computedPoint = computed(() => this.point() * 2);

  shippingOptions = signal<string[]>(['standard', 'express', 'overnight']);

  selectedOption = linkedSignal<string>(() => this.shippingOptions()[0]);

  constructor() {
    effect(() => {
      console.log('The value of Point is : ', this.point());
    });
  }

  increase() {
    this.point.update((prevValue) => (prevValue += 1));
  }

  decrease() {
    this.point.update((prevValue) => (prevValue -= 1));
  }

  reset() {
    this.point.set(10);
  }

  changeShippingOptions() {
    this.shippingOptions.set(['drone', 'aero-space']);
  }

  onSelectOption(value: string) {
    this.selectedOption.set(value);
  }
}
