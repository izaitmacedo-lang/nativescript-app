import { Component, OnInit } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'

@Component({
  standalone: false,
  selector: 'ProductDetail',
  templateUrl: './product-detail.component.html',
})
export class ProductDetailComponent implements OnInit {
  constructor(private routerExtensions: RouterExtensions) {
  }

  ngOnInit(): void {
  }

  onBackTap(): void {
    this.routerExtensions.back()
  }
}