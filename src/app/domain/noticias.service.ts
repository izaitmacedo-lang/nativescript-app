import { Injectable } from '@angular/core'

@Injectable()
export class NoticiasService {
  private noticias: string[] = []

  private archivadas: string[] = []

  agregar(noticia: string): void {
    this.noticias.push(noticia)
  }

  buscar(): string[] {
    return this.noticias
  }

  borrar(noticia: string): void {
    const index = this.noticias.indexOf(noticia)

    if (index >= 0) {
      this.noticias.splice(index, 1)
    }

  }

  archivar(noticia: string): void {
    const index = this.noticias.indexOf(noticia)

    if (index >= 0) {
      this.archivadas.push(noticia)
      this.borrar(noticia)

      console.log(this.archivadas)
    }

  }
}