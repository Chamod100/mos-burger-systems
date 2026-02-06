import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  template: `
    <div class="p-4 bg-white border rounded-3xl shadow-sm">
      <div class="flex items-center">
        <div [class]="'p-3 rounded-2xl ' + bgColor">
           <ng-content></ng-content> </div>
        <div class="mx-4">
          <h4 class="text-2xl font-bold text-gray-700">{{value}}</h4>
          <p class="text-sm text-gray-500">{{label}}</p>
        </div>
      </div>
    </div>
  `
})
export class StatCardComponent {
  @Input() label: string = '';
  @Input() value: string = '';
  @Input() bgColor: string = 'bg-blue-100 text-blue-600';
}