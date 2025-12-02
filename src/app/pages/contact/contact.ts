import { Component, inject } from '@angular/core';
import { ProductsService } from '../../services/products.service';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styles: ``,
})
export class Contact {
  private readonly productsService = inject(ProductsService);
  protected readonly whatsappLink = this.productsService.whatsappLink;
  protected readonly contactEmail = this.productsService.contactEmail;
}
