import { Component, OnInit } from '@angular/core';
import { Product } from '../../models/product';
import { ActivatedRoute } from '@angular/router';
import { DiscountPricePipe } from '../../pipes/discount-price.pipe';
import { products } from '../../shared/data/products';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [ DiscountPricePipe],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent implements OnInit {

  product!: Product;

  // products: Product[] = [
  //   {
  //     id: 1,
  //     title: 'Headphones',
  //     price: 20,
  //     images: ['https://via.placeholder.com/300'],
  //     rating: 4,
  //     stock: 10,
  //     category: 'Electronics',
  //     brand: 'Sony',
  //     description: 'Good headphones',
  //     discountPercentage: 10
  //   },
  //   {
  //     id: 2,
  //     title: 'Airpods',
  //     price: 20,
  //     images: ['https://via.placeholder.com/300'],
  //     rating: 5,
  //     stock: 0,
  //     category: 'Electronics',
  //     brand: 'Apple',
  //     description: 'Best airpods'
  //   }
  // ];

  products = products ;

  constructor(private activatedRoute : ActivatedRoute){}

  ngOnInit(): void {
    this.activatedRoute.params.subscribe((params)=>{
      let productId = params['id'];

      this.product = this.products.find(
        p => p.id == productId
      )!;
    });
  }

  getStars(count: number) {
  return Array(count);
  }
}
