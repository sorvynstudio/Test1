import { Routes } from '@angular/router';
import { Contact } from './pages/contact/contact';
import { Home } from './pages/home/home';
import { ProductDetail } from './pages/product-detail/product-detail';
import { Products } from './pages/products/products';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'produtos', component: Products },
  { path: 'produto/:id', component: ProductDetail },
  { path: 'contato', component: Contact },
  { path: '**', redirectTo: '' }
];
