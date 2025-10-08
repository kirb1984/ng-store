import { CurrencyPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { Product } from '../product';

@Component({
  selector: 'app-product-card',
  imports: [CurrencyPipe, MatCardModule, MatCheckboxModule, ReactiveFormsModule],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ProductCard {
  public readonly product = input.required<Product>();
}
