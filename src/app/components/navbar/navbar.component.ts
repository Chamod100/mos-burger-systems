import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  providers: [DatePipe],
  templateUrl: './navbar.component.html'
})
export class NavbarComponent implements OnInit {
  @Input() cart: any[] = [];
  @Output() onToggleCart = new EventEmitter<void>();

  total: number = 0;
  today: Date = new Date();
  isProfileOpen = false;
  isNotificationsOpen = false;

  ngOnInit() {
    this.calculateTotal();
    setInterval(() => {
      this.today = new Date();
    }, 60000);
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

  toggleCart() {
    this.onToggleCart.emit();
  }

  toggleProfile() {
    this.isProfileOpen = !this.isProfileOpen;
    this.isNotificationsOpen = false;
  }

  toggleNotifications() {
    this.isNotificationsOpen = !this.isNotificationsOpen;
    this.isProfileOpen = false;
  }
}