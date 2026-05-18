import { Component } from '@angular/core';
import { CartService } from '../../shared/services/cartServ/cart.service';
import { Product } from '../../models/product';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {

  cartItems: Product[] = [];

  constructor( private cartService: CartService){
    this.cartItems = this.cartService.getCartItems();
  }

}
