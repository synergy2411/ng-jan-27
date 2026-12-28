import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-users',
  styleUrl: './users.css',
  templateUrl: './users.html',
})
export class Users {
  user = {
    firstName: 'bill',
    lastName: 'gates',
    dob: new Date('Dec 28, 1964'),
    avatar:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqXnDGXkUSFcClSi4qvuBoIhhcN9q8J6EJprlrPNyy8jukUZjHKfML9zQ&s=10',
  };

  sayHello(name: string) {
    alert(`Hello ${name}`);
  }
}
