import { Component, Input } from '@angular/core';
import { Product } from '../../models/product';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DiscountPricePipe } from '../../pipes/discount-price.pipe';
import { CartService } from '../../shared/services/cartServ/cart.service';


@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule , DiscountPricePipe],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css'
})
export class ProductCardComponent {
  @Input() product!: Product;

  constructor(private router: Router , private cartService: CartService){}

  goToDetails(){
    this.router.navigate(['/product', this.product.id]);
  }
  getStars(count: number) {
  return Array(count);
  }

  addToCart(event: Event){
    event.stopPropagation();
    this.cartService.addToCart(this.product);
    alert(`${this.product.title} added to cart`);
  }
}
