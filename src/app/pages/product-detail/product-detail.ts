import { Component, OnInit, inject } from '@angular/core';
import { NgForOf, NgIf } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product, ProductsService } from '../../services/products.service';

@Component({
  selector: 'app-product-detail',
  imports: [NgIf, NgForOf, RouterLink],
  templateUrl: './product-detail.html',
  styles: ``,
})
export class ProductDetail implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly productsService = inject(ProductsService);
  protected readonly whatsappLink = this.productsService.whatsappLink;
  protected product: Product | undefined;

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      this.product = this.productsService.getProductById(id);
    });
  }
}
