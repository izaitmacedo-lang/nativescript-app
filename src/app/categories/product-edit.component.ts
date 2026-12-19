import { Component, OnInit } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RouterExtensions } from '@nativescript/angular'
import { ProductEditService } from './product-edit.service'

@Component({
    standalone: false,
    selector: 'ProductEdit',
    templateUrl: './product-edit.component.html'
})

export class ProductEditComponent implements OnInit {

    nombre: string = ""
    descripcion: string = ""

    constructor(private routerExtensions: RouterExtensions, private productEditService: ProductEditService) {

    }


    ngOnInit(): void {
        const producto = this.productEditService.productoSeleccionado

        this.nombre = producto.nombre
        this.descripcion = producto.descripcion
    }

    goBack(): void {
        this.routerExtensions.back()
    }

    guardar(): void {
        console.log("Botón Guardar presionado")
        

        const producto = this.productEditService.productoSeleccionado

        producto.nombre = this.nombre
        producto.descripcion = this.descripcion

        this.goBack()
    }
}