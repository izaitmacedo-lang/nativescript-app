import { Component, ElementRef, OnInit, ViewChild } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application, Color, View, GestureEventData } from '@nativescript/core'

import { NoticiasService } from '../domain/noticias.service'
import * as dialogs from '@nativescript/core/ui/dialogs'
import { Toasty } from '@triniwiz/nativescript-toasty'

@Component({
  standalone: false,
  selector: 'Search',
  templateUrl: './search.component.html',
})
export class SearchComponent implements OnInit {

  resultados: Array<string>;

  @ViewChild("layout") layout: ElementRef;

  constructor(public noticias: NoticiasService) {
    // Use the component constructor to inject providers.
  }

  ngOnInit(): void {
    this.noticias.agregar('Hola')
    this.noticias.agregar('Hola 2')
    this.noticias.agregar('Hola 3')
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }

  onItemTap(x): void {
    console.dir(x);
  }

  buscarAhora(s: string) {
    this.resultados = this.noticias.buscar().filter((x) => x.indexOf(s) >= 0);

    const layout = <View>this.layout.nativeElement;

    layout.animate({
      backgroundColor: new Color("blue"),
      duration: 300,
      delay: 150
    }).then(() => layout.animate({
      backgroundColor: new Color("white"),
      duration: 300,
      delay: 150
    })).then(() => layout.animate({
      opacity: 0.5,
      duration: 300,
      delay: 150
    })).then(() => layout.animate({
      opacity: 1,
      duration: 300,
      delay: 150
    }))
  }

  onLongPress(args: GestureEventData, noticia: string): void {

    const imagen = <View>args.object;
    let opciones = ['Borrar', 'Archivar']

    imagen.animate({// Animar la opacidad a 0.5
      opacity: 0.5,
      duration: 300,
      delay: 150
    }).then(() => imagen.animate({ // Regresar la opacidad a 1
      opacity: 1,
      duration: 300,
      delay: 150
    })).then(() =>
      dialogs.action("¿Qué deseas realizar?", "Cancelar", opciones)
        .then((result) => {

          console.log("Resultado : " + result);

          if (result === "Borrar") {
            this.noticias.borrar(noticia)
          } else if (result === "Archivar") {
            this.noticias.archivar(noticia)
          }

          if (result === "Borrar" || result === "Archivar") {
            this.resultados = this.noticias.buscar().filter(
              (x) => this.resultados.indexOf(x) >= 0
            )
          }

        }))




    // Mostrar el diálogo Action



    // Borrar o archivar según la opción seleccionada
  }
}
