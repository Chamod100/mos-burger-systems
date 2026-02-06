import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-burger-card',
  standalone: true,
  template: `
    <div class="max-w-xs overflow-hidden bg-white rounded-3xl shadow-sm border hover:shadow-lg transition-all group">
      <img class="object-cover w-full h-32" [src]="item.image" alt="Burger">
      <div class="p-4">
        <h4 class="text-lg font-bold text-gray-800">{{item.name}}</h4>
        <p class="text-sm text-gray-400">{{item.id}}</p>
        <div class="flex items-center justify-between mt-3">
          <span class="text-xl font-black text-red-600">Rs. {{item.price}}</span>
          <button (click)="onAdd.emit(item)" class="p-2 text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
          </button>
        </div>
      </div>
    </div>
  `
})
export class BurgerCardComponent {
  @Input() item: any;
  @Output() onAdd = new EventEmitter<any>();
}