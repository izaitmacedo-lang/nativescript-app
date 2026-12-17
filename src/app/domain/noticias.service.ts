import { Injectable } from '@angular/core'

@Injectable()
export class NoticiasService {
  private noticias: string[] = []

  agregar(noticia: string): void {
    this.noticias.push(noticia)
  }

  buscar(): string[] {
    return this.noticias
  }
}