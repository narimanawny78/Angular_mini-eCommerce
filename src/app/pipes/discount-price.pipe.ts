import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'discountPrice',
  standalone: true
})
export class DiscountPricePipe implements PipeTransform {

  transform(price: number, discount: number = 0): number {
    let finalPrice = price - (price * discount /100);
    return finalPrice;
  }

}
