import { CurrencyPipe } from '@angular/common';
import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Products } from '../../services/products';

@Component({
  selector: 'app-product-list',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './product-list.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './product-list.scss',
})
export class ProductList {
  productService = inject(Products);

  list = this.productService.productlist();
}
