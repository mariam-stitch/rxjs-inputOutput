import { Component, EventEmitter, Input, Output } from '@angular/core';
import { products } from '../models/products.interface';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child {
  @Input() products: products[] = [];

  @Output() clicked = new EventEmitter<products>();

  sendData(product: products) {
    this.clicked.emit(product);
  }
}
