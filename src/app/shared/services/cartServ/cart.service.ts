import { Injectable } from '@angular/core';
import { Product } from '../../../models/product';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  cartitem : Product [] = [];

  addToCart(product: Product){
    this.cartitem.push(product);
  }

  getCartItems(){
    return this.cartitem;
  }
}
