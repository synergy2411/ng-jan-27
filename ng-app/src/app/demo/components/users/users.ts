import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-users',
  styleUrl: './users.css',
  templateUrl: './users.html',
})
export class Users {
  user = {
    firstName: 'bill',
    lastName: 'gates',
    dob: new Date('Dec 28, 1964'),
    vote: 120,
    avatar:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqXnDGXkUSFcClSi4qvuBoIhhcN9q8J6EJprlrPNyy8jukUZjHKfML9zQ&s=10',
  };

  sayHello(name: string) {
    alert(`Hello ${name}`);
  }

  onInput(value: string) {
    this.user.vote = Number(value);
  }
}
