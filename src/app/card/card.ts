import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Apiservice } from '../apiservice/apiservice';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './card.html',
  styleUrls: ['./card.css'],
})
export class Card {
  products: any[] = [];

  constructor(private apiservice: Apiservice, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.apiservice.getProducts().subscribe((data: any) => {
      this.products = data.products;  // dummyjson API returns { products: [...] }
      this.cdr.detectChanges();
    });
  }
}
