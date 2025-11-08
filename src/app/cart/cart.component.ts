import { Component, OnInit } from '@angular/core';
import { CartService, CartItem } from '../services/cart.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  items: CartItem[] = [];
  total: number = 0;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartService.getItems().subscribe(items => {
      this.items = items;
      this.updateTotal();
    });
  }

  updateTotal(): void {
    this.total = this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  removeItem(itemId: number): void {
    this.cartService.removeFromCart(itemId);
    this.updateTotal();
  }

  clearCart(): void {
    this.cartService.clearCart();
    this.items = [];
    this.total = 0;
  }

  updateQuantity(item: CartItem): void {
    if (item.quantity < 1) {
      this.removeItem(item.id);
    } else {
      this.cartService.updateItemQuantity(item);
      this.updateTotal();
    }
  }
}
