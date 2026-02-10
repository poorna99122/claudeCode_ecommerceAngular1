import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MOCK_PRODUCTS } from './data/mock-products';
import { Product } from './models/product.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyPipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  products: Product[] = MOCK_PRODUCTS;
  selectedCategory = 'All';
  searchTerm = '';

  get categories(): string[] {
    return ['All', ...new Set(this.products.map((product) => product.category))];
  }

  get filteredProducts(): Product[] {
    return this.products.filter((product) => {
      const categoryMatch =
        this.selectedCategory === 'All' || product.category === this.selectedCategory;
      const searchMatch = product.name
        .toLowerCase()
        .includes(this.searchTerm.trim().toLowerCase());

      return categoryMatch && searchMatch;
    });
  }

  addToCart(product: Product): void {
    if (product.inStock) {
      alert(`Added "${product.name}" to cart!`);
    }
  }
}
