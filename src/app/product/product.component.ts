import { Component } from '@angular/core';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent {


  arrobj = [
    { name: 'Laptop', price: 45000 },
    { name: 'Mobile', price: 15000 },
    { name: 'Tablet', price: 25000 }
  ];
}
