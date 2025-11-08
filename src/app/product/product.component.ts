import { Component, OnInit } from '@angular/core';
import { CartService, CartItem } from '../services/cart.service';

interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  imageUrl: string;
  category: string;
}

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent implements OnInit {
  categories: string[] = ['All', 'Fiction', 'Non-Fiction', 'Fantasy', 'Biography'];
  selectedCategory: string = 'All';

  dataSource: Book[] = [
    { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', price: 10.99, imageUrl: 'assets/images/gatsby.jpg', category: 'Fiction' },
    { id: 2, title: '1984', author: 'George Orwell', price: 8.99, imageUrl: 'assets/images/1984.jpg', category: 'Fiction' },
    { id: 3, title: 'To Kill a Mockingbird', author: 'Harper Lee', price: 12.99, imageUrl: 'assets/images/mockingbird.jpg', category: 'Fiction' },
    { id: 4, title: 'Sapiens: A Brief History of Humankind', author: 'Yuval Noah Harari', price: 14.99, imageUrl: 'assets/images/sapiens.jpeg', category: 'Non-Fiction' },
    { id: 5, title: 'Becoming', author: 'Michelle Obama', price: 16.99, imageUrl: 'assets/images/becoming.jpeg', category: 'Biography' },
    { id: 6, title: 'The Art of War', author: 'Sun Tzu', price: 9.99, imageUrl: 'assets/images/art-of-war.jpeg', category: 'Philosophy' },
    { id: 7, title: 'A Brief History of Time', author: 'Stephen Hawking', price: 18.99, imageUrl: 'assets/images/brief-history-time.jpeg', category: 'Science' },
    { id: 8, title: 'The Catcher in the Rye', author: 'J.D. Salinger', price: 10.99, imageUrl: 'assets/images/catcher_in_the_rye.jpg', category: 'Fiction' },
    { id: 9, title: 'Educated', author: 'Tara Westover', price: 13.99, imageUrl: 'assets/images/educated.jpeg', category: 'Biography' },
    { id: 10, title: 'Think and Grow Rich', author: 'Napoleon Hill', price: 11.99, imageUrl: 'assets/images/think-grow-rich.jpeg', category: 'Self-Help' },
    { id: 11, title: 'The Hobbit', author: 'J.R.R. Tolkien', price: 15.99, imageUrl: 'assets/images/hobbit.jpg', category: 'Fantasy' }
  ];
  
  

  constructor(private cartService: CartService) {}

  ngOnInit(): void {}

  getFilteredProducts(): Book[] {
    if (this.selectedCategory === 'All') {
      return this.dataSource;
    }
    return this.dataSource.filter(book => book.category === this.selectedCategory);
  }

  addToCart(book: Book): void {
    const cartItem: CartItem = {
      id: book.id,
      name: book.title,
      price: book.price,
      quantity: 1,
      imageUrl: book.imageUrl,
      author: book.author,
      category: book.category,
    };

    this.cartService.addToCart(cartItem);
    alert(`${book.title} has been added to your cart.`);
  }
}
