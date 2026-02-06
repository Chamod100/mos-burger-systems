import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  providers: [DatePipe],
  templateUrl: './navbar.component.html'
})
export class NavbarComponent implements OnInit {
  today: Date = new Date();

  ngOnInit() {
    setInterval(() => {
      this.today = new Date();
    }, 60000);
  }
}