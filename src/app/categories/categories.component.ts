import { Component, OnInit } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application } from '@nativescript/core'
import { RouterExtensions } from '@nativescript/angular'

@Component({
    standalone: false,
    selector: 'Categories',
    templateUrl: './categories.component.html',
})

export class CategoriesComponent implements OnInit{

    categorias = [
        {nombre: 'Ropa', imagen: 'res://arrow_2'},
        {nombre: 'Electrónica', imagen: 'res://arrow_2'},
        {nombre: 'Alimentos', imagen: 'res://arrow_2'},
    ]

    constructor(private routerExtensions: RouterExtensions)
    {

    }

    ngOnInit(): void {
  }

    onDrawerButtonTap(): void {
        const sideDrawer = <RadSideDrawer>Application.getRootView()
        sideDrawer.showDrawer()
    }

    onItemTap(x): void {
        const categoria = this.categorias[x.index]

        this.routerExtensions.navigate(['/categories/detail', categoria.nombre])
    }
}