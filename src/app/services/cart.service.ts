import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
  author?: string;
  category?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private items: CartItem[] = [];
  private itemsSubject = new BehaviorSubject<CartItem[]>(this.items);
  private apiUrl = 'http://localhost:3000/orders'; // API pour les commandes

  constructor(private http: HttpClient) {}

  // Récupérer les articles du panier
  getItems(): Observable<CartItem[]> {
    return this.itemsSubject.asObservable();
  }

  // Ajouter un article au panier
  addToCart(item: CartItem): void {
    const existingItem = this.items.find(i => i.id === item.id);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.items.push(item);
    }
    this.itemsSubject.next(this.items);
  }

  // Supprimer un article
  removeFromCart(itemId: number): void {
    this.items = this.items.filter(item => item.id !== itemId);
    this.itemsSubject.next(this.items);
  }

  // Vider le panier
  clearCart(): void {
    this.items = [];
    this.itemsSubject.next(this.items);
  }

  // Mettre à jour la quantité d'un article
  updateItemQuantity(item: CartItem): void {
    const index = this.items.findIndex(i => i.id === item.id);
    if (index !== -1) {
      this.items[index].quantity = item.quantity;
      this.itemsSubject.next(this.items);
    }
  }

  // Enregistrer une commande
  saveOrder(order: any): Observable<any> {
    return this.http.post(this.apiUrl, order);
  }
}
