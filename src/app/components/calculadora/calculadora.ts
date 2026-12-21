import { DOCUMENT } from '@angular/common';
import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { Sonido } from '../../services/sonido';
import { Tema } from '../../services/tema';
import { BolsaRegalos } from '../../shared/bolsa-regalos/bolsa-regalos';
import { IngresoDatos } from '../ingreso-datos/ingreso-datos';
import { Resultado } from '../resultado/resultado';

type Fase = 'datos' | 'calculando' | 'resultado';

/** Escena calculadora: datos → animación de cálculo → resultado → (otra vez). */
@Component({
  selector: 'app-calculadora',
  imports: [IngresoDatos, Resultado, BolsaRegalos],
  templateUrl: './calculadora.html',
  styleUrl: './calculadora.scss',
})
export class Calculadora {
  private readonly sonido = inject(Sonido);
  private readonly tema = inject(Tema);
  private readonly ventana = inject(DOCUMENT).defaultView;

  protected readonly fase = signal<Fase>('datos');
  protected readonly monedas = [0, 1, 2, 3, 4, 5];
  protected readonly esNavidad = computed(() => this.tema.actual() === 'navidad');
  protected readonly textoCalculo = computed(() =>
    this.esNavidad() ? 'Empacando tu interés compuesto…' : 'Calculando tu interés compuesto…',
  );
  private temporizador: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.temporizador));
  }

  protected calcular(): void {
    this.fase.set('calculando');
    this.sonido.calcular();
    const reducido = this.ventana?.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    this.temporizador = setTimeout(
      () => {
        this.fase.set('resultado');
        this.sonido.exito();
      },
      reducido ? 300 : 1300,
    );
  }

  protected otraVez(): void {
    this.fase.set('datos');
    this.sonido.paso();
  }
}
