import { Component, inject } from '@angular/core';
import { NgForOf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductsService } from '../../services/products.service';

@Component({
  selector: 'app-products',
  imports: [NgForOf, RouterLink],
  templateUrl: './products.html',
  styles: ``,
})
export class Products {
  private readonly productsService = inject(ProductsService);
  protected readonly products = this.productsService.getProducts();
}
