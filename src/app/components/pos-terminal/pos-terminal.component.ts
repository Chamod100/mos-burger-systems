import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pos-terminal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pos-terminal.component.html'
})
export class PosTerminalComponent {
  selectedCategory: string = 'All';
  isCartOpen: boolean = false;
  categories = ['All', 'Burgers', 'Pasta', 'Drinks', 'Rice'];

allItems = [
  { id: 'B01', name: 'Classic Beef', price: 950, category: 'Burgers', rating: '4.8', image: 'https://pngimg.com/d/burger_sandwich_PNG4135.png' },
  { id: 'B02', name: 'Zinger Chicken', price: 850, category: 'Burgers', rating: '4.9', image: 'https://pngimg.com/d/burger_sandwich_PNG4114.png' },
  { id: 'B03', name: 'Mushroom Veg', price: 750, category: 'Burgers', rating: '4.5', image: 'https://pngimg.com/d/burger_sandwich_PNG4133.png' },
  { id: 'B04', name: 'Double Cheese', price: 1200, category: 'Burgers', rating: '5.0', image: 'https://pngimg.com/d/burger_sandwich_PNG4125.png' },
  { id: 'B05', name: 'Crispy Fish', price: 890, category: 'Burgers', rating: '4.6', image: 'https://pngimg.com/d/burger_sandwich_PNG4121.png' },
  { id: 'B06', name: 'Tower Burger', price: 1450, category: 'Burgers', rating: '4.9', image: 'https://pngimg.com/d/burger_sandwich_PNG4131.png' },
  { id: 'B07', name: 'BBQ Beef Bacon', price: 1350, category: 'Burgers', rating: '4.8', image: 'https://pngimg.com/d/burger_sandwich_PNG4145.png' },
  { id: 'B08', name: 'Hawaiian Chicken', price: 980, category: 'Burgers', rating: '4.4', image: 'https://pngimg.com/d/burger_sandwich_PNG4152.png' },
  { id: 'B09', name: 'Paneer Tikka', price: 820, category: 'Burgers', rating: '4.3', image: 'https://pngimg.com/d/burger_sandwich_PNG4161.png' },
  { id: 'B10', name: 'Ultimate Monster', price: 1850, category: 'Burgers', rating: '5.0', image: 'https://pngimg.com/d/burger_sandwich_PNG4125.png' },

  { id: 'R01', name: 'Seafood Fried Rice', price: 1100, category: 'Rice', rating: '4.8', image: 'https://www.pngall.com/wp-content/uploads/2016/06/Fried-Rice-PNG-File.png' },
  { id: 'R02', name: 'Chicken Biryani', price: 1250, category: 'Rice', rating: '4.9', image: 'https://www.freeiconspng.com/uploads/biryani-png-1.png' },
  { id: 'R03', name: 'Thai Basil Rice', price: 950, category: 'Rice', rating: '4.5', image: 'https://www.pngall.com/wp-content/uploads/5/Rice-Plate-PNG.png' },
  { id: 'R04', name: 'Mixed Fried Rice', price: 1350, category: 'Rice', rating: '4.7', image: 'https://www.pngkey.com/png/full/229-2292672_chinese-fried-rice-png.png' },
  { id: 'R05', name: 'Egg Fried Rice', price: 800, category: 'Rice', rating: '4.3', image: 'https://www.freeiconspng.com/uploads/fried-rice-png-15.png' },
  { id: 'R06', name: 'Nasi Goreng', price: 1400, category: 'Rice', rating: '4.9', image: 'https://www.pngall.com/wp-content/uploads/2016/06/Fried-Rice-PNG-Image.png' },
  { id: 'R07', name: 'Mongolian Rice', price: 1200, category: 'Rice', rating: '4.6', image: 'https://www.pngall.com/wp-content/uploads/5/Rice-Plate-PNG-Free-Download.png' },
  { id: 'R08', name: 'Veg Fried Rice', price: 750, category: 'Rice', rating: '4.2', image: 'https://www.pngall.com/wp-content/uploads/5/Rice-Plate.png' },
  { id: 'R09', name: 'Spicy Prawn Rice', price: 1550, category: 'Rice', rating: '4.8', image: 'https://www.pngall.com/wp-content/uploads/2016/06/Fried-Rice-PNG-File.png' },
  { id: 'R10', name: 'Chicken Teriyaki Rice', price: 1050, category: 'Rice', rating: '4.7', image: 'https://www.pngall.com/wp-content/uploads/5/Rice-Plate-PNG-Image.png' },

  { id: 'P01', name: 'Creamy Carbonara', price: 1100, category: 'Pasta', rating: '4.7', image: 'https://www.pngall.com/wp-content/uploads/2016/04/Pasta-PNG-Image.png' },
  { id: 'P02', name: 'Spicy Arrabbiata', price: 950, category: 'Pasta', rating: '4.6', image: 'https://www.freeiconspng.com/uploads/pasta-png-3.png' },
  { id: 'P03', name: 'Chicken Alfredo', price: 1300, category: 'Pasta', rating: '4.9', image: 'https://www.freeiconspng.com/uploads/pasta-png-2.png' },
  { id: 'P04', name: 'Beef Lasagna', price: 1500, category: 'Pasta', rating: '5.0', image: 'https://www.pngall.com/wp-content/uploads/2016/04/Pasta-PNG-Free-Download.png' },
  { id: 'P05', name: 'Mac & Cheese', price: 850, category: 'Pasta', rating: '4.4', image: 'https://www.pngall.com/wp-content/uploads/2016/04/Pasta-PNG-HD.png' },
  { id: 'P06', name: 'Spaghetti Bolognaise', price: 1200, category: 'Pasta', rating: '4.8', image: 'https://www.freeiconspng.com/uploads/pasta-png-1.png' },
  { id: 'P07', name: 'Pesto Pasta', price: 1000, category: 'Pasta', rating: '4.5', image: 'https://www.pngall.com/wp-content/uploads/2016/04/Pasta-Download-PNG.png' },

  { id: 'D01', name: 'Iced Coffee', price: 450, category: 'Drinks', rating: '4.8', image: 'https://pngimg.com/d/iced_coffee_PNG61.png' },
  { id: 'D02', name: 'Strawberry Mojito', price: 550, category: 'Drinks', rating: '4.7', image: 'https://pngimg.com/d/cocktail_PNG116.png' },
  { id: 'D03', name: 'Chocolate Shake', price: 650, category: 'Drinks', rating: '4.9', image: 'https://pngimg.com/d/milkshake_PNG33.png' },
  { id: 'D04', name: 'Lime Juice', price: 300, category: 'Drinks', rating: '4.3', image: 'https://pngimg.com/d/juice_PNG7174.png' },
  { id: 'D05', name: 'Classic Cola', price: 200, category: 'Drinks', rating: '4.5', image: 'https://pngimg.com/d/coca_cola_PNG8911.png' },
  { id: 'D06', name: 'Orange Juice', price: 350, category: 'Drinks', rating: '4.6', image: 'https://pngimg.com/d/juice_PNG7188.png' },
  { id: 'D07', name: 'Blue Lagoon', price: 600, category: 'Drinks', rating: '4.8', image: 'https://pngimg.com/d/cocktail_PNG116.png' },
  { id: 'D08', name: 'Vanilla Shake', price: 650, category: 'Drinks', rating: '4.7', image: 'https://pngimg.com/d/milkshake_PNG30.png' },
  { id: 'D09', name: 'Iced Tea', price: 300, category: 'Drinks', rating: '4.2', image: 'https://pngimg.com/d/tea_PNG16905.png' },
  { id: 'D10', name: 'Hot Chocolate', price: 500, category: 'Drinks', rating: '4.9', image: 'https://pngimg.com/d/mug_coffee_PNG9465.png' },

  { id: 'S01', name: 'French Fries', price: 400, category: 'Sides', rating: '4.5', image: 'https://pngimg.com/d/french_fries_PNG2885.png' },
  { id: 'S02', name: 'Onion Rings', price: 450, category: 'Sides', rating: '4.3', image: 'https://pngimg.com/d/onion_rings_PNG11.png' },
  { id: 'S03', name: 'Nuggets (6pcs)', price: 550, category: 'Sides', rating: '4.7', image: 'https://pngimg.com/d/chicken_nuggets_PNG23.png' }
];

  filteredItems = this.allItems;
  cart: any[] = [];
  total = 0;

  toggleCart() { this.isCartOpen = !this.isCartOpen; }

  filterByCategory(cat: string) {
    this.selectedCategory = cat;
    this.filteredItems = cat === 'All' ? this.allItems : this.allItems.filter(i => i.category === cat);
  }

  addToCart(item: any) {
    const existing = this.cart.find(i => i.id === item.id);
    if (existing) { existing.qty++; } else { this.cart.push({ ...item, qty: 1 }); }
    this.calculateTotal();
  }

  removeFromCart(index: number) {
    if (this.cart[index].qty > 1) { this.cart[index].qty--; } else { this.cart.splice(index, 1); }
    this.calculateTotal();
  }

  calculateTotal() {
    this.total = this.cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  }
}