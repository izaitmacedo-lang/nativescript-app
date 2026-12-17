import { Component, OnInit } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application, isAndroid } from '@nativescript/core'
import { RouterExtensions } from '@nativescript/angular'

@Component({
  standalone: false,
  selector: 'Products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css'],
})

export class ProductsComponent implements OnInit {
  
  mensaje: string = ''

  constructor(private routerExtensions: RouterExtensions) {
  }

  ngOnInit(): void {
    if(isAndroid)
    {
      this.mensaje = 'Aplicación ejecutada en Android'
    }
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }

  onViewDetailsTap(): void {
    this.routerExtensions.navigate(['/products/detail'])
  }
}