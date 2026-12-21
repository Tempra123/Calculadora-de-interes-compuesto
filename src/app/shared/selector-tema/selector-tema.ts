import { Component, ElementRef, inject, signal } from '@angular/core';
import { Sonido } from '../../services/sonido';
import { Tema } from '../../services/tema';
import { TemaId } from '../../temas';

/** Botón de paleta que abre la lista de temas. Se escribe una vez y se usa donde haga falta. */
@Component({
  selector: 'app-selector-tema',
  templateUrl: './selector-tema.html',
  styleUrl: './selector-tema.scss',
  host: {
    '(document:keydown.escape)': 'cerrar()',
    '(document:click)': 'alClicarFuera($event)',
  },
})
export class SelectorTema {
  protected readonly tema = inject(Tema);
  private readonly sonido = inject(Sonido);
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly abierto = signal(false);

  protected alternar(): void {
    this.abierto.update((a) => !a);
    this.sonido.tic();
  }

  protected elegir(id: TemaId): void {
    this.tema.elegir(id);
    this.sonido.tic();
    this.cerrar();
  }

  protected cerrar(): void {
    this.abierto.set(false);
  }

  protected alClicarFuera(evento: Event): void {
    if (this.abierto() && !this.el.nativeElement.contains(evento.target as Node)) this.cerrar();
  }
}
