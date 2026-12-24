import { Component, OnInit } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RouterExtensions } from '@nativescript/angular'
import { ProductEditService } from './product-edit.service'

import * as dialogs from '@nativescript/core/ui/dialogs'
import { Toasty } from '@triniwiz/nativescript-toasty'

@Component({
    standalone: false,
    selector: 'CategoryDetail',
    templateUrl: './category-detail.component.html',
})

export class CategoryDetailComponent implements OnInit {

    nombre: string

    productos = []
    nuevosProductos = []

    productosRopa = [
        {
            nombre: 'Camiseta',
            descripcion: 'Algodón',
            precio: 199,
            imagen: 'res://arrow_2'
        },
        {
            nombre: 'Pantalón',
            descripcion: 'Mezclilla',
            precio: 399,
            imagen: 'https://img.magnific.com/foto-gratis/hombre-vestido-pantalones-marrones-cerca_53876-102239.jpg?semt=ais_hybrid&w=740&q=80'
        },
        {
            nombre: 'Sudadera',
            descripcion: 'Manga larga',
            precio: 499,
            imagen: '~/images/sudadera.png'
        }
    ]

    productosElectronicos = [
        {
            nombre: 'Audífonos',
            descripcion: 'Inalámbrico',
            precio: 299,
            imagen: 'res://arrow_2'
        },
        {
            nombre: 'Teclado',
            descripcion: 'USB',
            precio: 499,
            imagen: 'res://arrow_2'
        }
    ]

    productosAlimentos = [
        {
            nombre: 'Manzana',
            descripcion: 'Fruta Fresca',
            precio: 15,
            imagen: 'res://arrow_2'
        },
        {
            nombre: 'Pan',
            descripcion: 'Integral',
            precio: 45,
            imagen: 'res://arrow_2'
        }
    ]

    nuevosProductosRopa = [
        {
            nombre: 'Calcetines',
            descripcion: 'Algodón',
            precio: 59,
            imagen: 'res://arrow_2'
        },
        {
            nombre: 'Chaqueta',
            descripcion: 'Mezclilla',
            precio: 569,
            imagen: 'res://arrow_2'
        },
        {
            nombre: 'Gorra',
            descripcion: 'Ajustabl',
            precio: 149,
            imagen: 'res://arrow_2'
        },
    ]

    nuevosProductosElectronica = [
        {
            nombre: 'Mouse',
            descripcion: 'Inalámbrico',
            precio: 249,
            imagen: 'res://arrow_2'
        },
        {
            nombre: 'Bocina',
            descripcion: 'Bluetooth',
            precio: 399,
            imagen: 'res://arrow_2'
        },
    ]

    nuevosProductosAlimentos = [
        {
            nombre: 'Naranja',
            descripcion: 'Fruta Fresca',
            precio: 19,
            imagen: 'res://arrow_2'
        },
        {
            nombre: 'Leche',
            descripcion: 'Entera',
            precio: 28,
            imagen: 'res://arrow_2'
        },
    ]

    constructor(private route: ActivatedRoute, private routerExtensions: RouterExtensions, private productEditService: ProductEditService) {


    }

    ngOnInit(): void {
        this.nombre = this.route.snapshot.params['nombre']

        if (this.nombre === 'Ropa') {
            this.productos = this.productosRopa.slice()
            this.nuevosProductos = this.nuevosProductosRopa.slice()

        } else if (this.nombre === 'Electrónica') {
            this.productos = this.productosElectronicos.slice()
            this.nuevosProductos = this.nuevosProductosElectronica.slice()

        } else if (this.nombre === 'Alimentos') {
            this.productos = this.productosAlimentos.slice()
            this.nuevosProductos = this.nuevosProductosAlimentos.slice()
        }
    }

    goBack(): void {
        this.routerExtensions.back()
    }

    onPull(e): void {
        console.log('Iniciando actualización')

        const pullRefresh = e.object

        setTimeout(() => {
            if (this.nuevosProductos.length > 0) {

                const cantidad = this.nuevosProductos.length
                const aleatorio = Math.random() * cantidad
                const index = Math.floor(aleatorio) // hace el redondeo hacia abajo 


                const producto = this.nuevosProductos[index]

                this.productos = this.productos.concat(producto)
                this.nuevosProductos.splice(index, 1)// (posición de inicio, cuántos elementos se eliminan)

                console.log('Producto agregado: ' + producto.nombre)
                console.log('Total de productos: ' + this.productos.length)
                console.log('Productos disponibles: ' + this.nuevosProductos.length)



            }

            console.log('Actualización finalizada')

            pullRefresh.refreshing = false
        }, 2000)
    }

    onLike(producto): void {
        dialogs.alert({
            title: "Valoración positiva",
            message: "Te gusta " + producto.nombre,
            okButtonText: "Aceptar"
        })
    }

    onDislike(producto): void {
        dialogs.alert({
            title: "Valoración negativa",
            message: "No te gusta " + producto.nombre,
            okButtonText: "Aceptar"
        })
    }

    onEdit(producto): void {

        let opciones = []

        if (this.nombre === 'Ropa') {
            opciones = ['Aldogón', 'Poliestr', 'Lino']
        } else if (this.nombre === "Electrónica") {
            opciones = ['USB', 'Bluetooht', 'Inalámbrico']
        } else if (this.nombre === 'Alimentos') {
            opciones = ['Natural', 'Orgánico', 'Procesado']
        }

        opciones.push('Edición manual')


        dialogs.action("Editar descripción", "Cancelar", opciones)
            .then((result) => {

                console.log("Resultado : " + result);

                if (result === "Edición manual") {
                    this.productEditService.productoSeleccionado = producto

                    this.routerExtensions.navigate(['/categories/edit'])
                }
                else if (result !== "Cancelar" && result !== producto.descripcion) {
                    producto.descripcion = result


                    const toast = new Toasty({
                        text: "Producto editado. Actualiza el listado para ver los cambios."
                    })

                    toast.show()
                }
            })
    }
}