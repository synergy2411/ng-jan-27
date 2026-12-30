import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  imports: [CommonModule],
  selector: 'app-directive-example',
  styleUrl: './directive-example.css',
  templateUrl: './directive-example.html',
})
export class DirectiveExample {
  dynamicStyle = {
    backgroundColor: '#333',
    color: '#fff',
    padding: '24px',
    margin: '16px',
  };

  dynamicClasses = { feature: false, 'my-border': false };

  lightTheme() {
    this.dynamicStyle.backgroundColor = '#fff';
    this.dynamicStyle.color = '#333';
  }
  darkTheme() {
    this.dynamicStyle.backgroundColor = '#333';
    this.dynamicStyle.color = '#fff';
  }

  mouseEntered() {
    this.dynamicClasses.feature = !this.dynamicClasses.feature;
    this.dynamicClasses['my-border'] = !this.dynamicClasses['my-border'];
  }

  mouseLeft() {
    this.dynamicClasses = { feature: false, 'my-border': false };
  }
}
