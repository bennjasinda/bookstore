import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  checkoutForm!: FormGroup;
  cartItems: any[] = [];
  total: number = 0;
  successMessage: string | null = null; // Variable pour le message de succès

  @Input() error: string | null = null;
  @Output() submitEM = new EventEmitter<any>();

  constructor(private fb: FormBuilder, private cartService: CartService) {}

  ngOnInit(): void {
    this.checkoutForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      address: ['', Validators.required],
      cardNumber: [
        '',
        [Validators.required, Validators.minLength(16), Validators.maxLength(16), Validators.pattern(/^\d+$/)]
      ]
    });

    this.cartService.getItems().subscribe(items => {
      this.cartItems = items;
      this.updateTotal();
    });
  }

  updateTotal(): void {
    this.total = this.cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  submit() {
    if (this.checkoutForm.valid) {
      const orderData = {
        ...this.checkoutForm.value,
        items: this.cartItems,
        total: this.total
      };

      this.cartService.saveOrder(orderData).subscribe(
        (response) => {
          console.log('Order saved successfully:', response);
          this.successMessage = 'Your order has been successfully placed!'; // Définir le message de succès
          this.submitEM.emit(orderData);
          this.error = null;
          this.checkoutForm.reset();
          this.cartService.clearCart();

          // Supprimer le message après 5 secondes
          setTimeout(() => {
            this.successMessage = null;
          }, 5000);
        },
        (err) => {
          console.error('Error saving order:', err);
          this.error = 'Failed to process your order. Please try again.';
        }
      );
    } else {
      this.error = 'Please fill out all fields correctly.';
    }
  }
}
