import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-root',
   standalone: true,
  imports: [RouterOutlet,CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'ProductDemo_Angular_Day20';

  arrobj = [
    { name: 'Laptop', price: 45000 },
    { name: 'Mobile', price: 15000 },
    { name: 'Tablet', price: 25000 }
  ];
}
