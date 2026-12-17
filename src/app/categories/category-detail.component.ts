import { Component, OnInit } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RouterExtensions } from '@nativescript/angular'

@Component({
    standalone: false,
    selector: 'CategoryDetail',
    templateUrl: './category-detail.component.html',
})

export class  CategoryDetailComponent implements OnInit {

    nombre: string

    constructor(private route: ActivatedRoute, private routerExtensions: RouterExtensions)
     {

        
    }

    ngOnInit(): void {
        this.nombre = this.route.snapshot.params['nombre']
    }

    goBack(): void {
        this.routerExtensions.back()
    }
}