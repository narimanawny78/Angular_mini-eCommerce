import { Component } from '@angular/core';
import { ProductCardComponent } from "../../components/product-card/product-card.component";
import { products } from '../../shared/data/products';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [ProductCardComponent],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {

  // products: Product[] = [
  //    {
  //     id: 1,
  //     title: 'Headphones',
  //     price: 20,
  //     images: ['https://via.placeholder.com/150'],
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
  //     images: ['https://via.placeholder.com/150'],
  //     rating: 5,
  //     stock: 0,
  //     category: 'Electronics',
  //     brand: 'Apple',
  //     description: 'Best airpods'
  //   }
  // ]

  products = products ;
}
