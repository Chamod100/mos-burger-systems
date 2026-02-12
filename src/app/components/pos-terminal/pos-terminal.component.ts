import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../navbar/navbar.component';
import { ItemService } from '../../services/item.service';
import { Item } from '../../models/item.model';
import { LottieComponent, AnimationOptions } from 'ngx-lottie';

@Component({
  selector: 'app-pos-terminal',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent, LottieComponent],
  templateUrl: './pos-terminal.component.html',
  styleUrls: ['./pos-terminal.component.css']
})
export class PosTerminalComponent implements OnInit {
  searchTerm: string = '';
  selectedCategory: string = 'All';
  isCartOpen: boolean = false;
  isOrderSuccess: boolean = false;
  categories = ['All', 'Burgers', 'Rice', 'Pasta', 'Drinks', 'Sides'];

  allItems: Item[] = [];
  filteredItems: Item[] = [];
  cart: any[] = [];
  total: number = 0;

  // Notification සඳහා අලුතින් එකතු කළ variables
  notifications: any[] = []; 
  unreadCount: number = 0;

  options: AnimationOptions = {
    path: 'https://assets9.lottiefiles.com/packages/lf20_pqnfmone.json',
  };

  constructor(private itemService: ItemService) {}

  ngOnInit() {
    this.allItems = this.itemService.getAllItems();
    this.applyFilters();
  }

  onSearchChange() {
    this.applyFilters();
  }

  filterByCategory(cat: string) {
    this.selectedCategory = cat;
    this.applyFilters();
  }

  applyFilters() {
    this.filteredItems = this.allItems.filter(item => {
      const matchesCategory = this.selectedCategory === 'All' || item.category === this.selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(this.searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }

  toggleCart() {
    this.isCartOpen = !this.isCartOpen;
  }

  addToCart(item: any) {
    const existing = this.cart.find(i => i.id === item.id);
    if (existing) {
      existing.qty++;
    } else {
      this.cart.push({ ...item, qty: 1 });
    }
    this.calculateTotal();
  }

  removeFromCart(index: number) {
    if (this.cart[index].qty > 1) {
      this.cart[index].qty--;
    } else {
      this.cart.splice(index, 1);
    }
    this.calculateTotal();
  }

  calculateTotal() {
    this.total = this.cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  }

  // Notification එකතු කරන function එක
  addNotification(message: string, type: string = 'order') {
    const newNotification = {
      id: Date.now(),
      message: message,
      time: new Date(),
      type: type,
      isRead: false
    };
    this.notifications.unshift(newNotification); // අලුත්ම එක උඩට දාන්න
    this.unreadCount++;
  }

  placeOrder() {
    if (this.cart.length > 0) {
      this.isOrderSuccess = true;

      // Order එක සාර්ථක වූ පසු Notification එකක් යැවීම
      const orderId = Math.floor(1000 + Math.random() * 9000);
      this.addNotification(`New Order #${orderId} received (Total: Rs. ${this.total})`);

      setTimeout(() => {
        this.isOrderSuccess = false;
        this.cart = [];
        this.total = 0;
        this.isCartOpen = false;
      }, 5000);
    }
  }
}