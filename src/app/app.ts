import { CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Product } from './product';
import { ProductCard } from './product-card/product-card';

@Component({
  selector: 'app-root',
  imports: [CurrencyPipe, ProductCard, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly products = [
    new Product('iphone.png', 'iPhone 17', 3879),
    new Product('macbook.png', 'MacBook Air 13', 4849),
    new Product('steam-deck.png', 'Valve Steam Deck', 2689),
  ];

  protected get count() {
    return this.products.filter((p) => p.isChecked.value).length;
  }
  protected get price() {
    return this.products.filter((p) => p.isChecked.value).reduce((x, p) => x + p.price, 0);
  }
}
