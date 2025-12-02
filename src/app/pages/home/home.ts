import { Component, inject } from '@angular/core';
import { NgForOf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductsService } from '../../services/products.service';

@Component({
  selector: 'app-home',
  imports: [NgForOf, RouterLink],
  templateUrl: './home.html',
  styles: ``,
})
export class Home {
  private readonly productsService = inject(ProductsService);
  protected readonly featuredProducts = this.productsService.getFeatured().slice(0, 4);
  protected readonly whatsappLink = this.productsService.whatsappLink;
}
