import { Component } from '@angular/core';

/**
 * Animación de "calculando" del tema Navidad: la bolsa de Santa recibe regalos que caen dentro.
 * (En el tema Clásico se usa la alcancía con monedas.) Los colores salen de las variables del tema.
 */
@Component({
  selector: 'app-bolsa-regalos',
  templateUrl: './bolsa-regalos.html',
  styleUrl: './bolsa-regalos.scss',
})
export class BolsaRegalos {
  /** Cada regalo: posición horizontal y variante de color (r0…r3). */
  protected readonly regalos = [
    { x: 84, variante: 0 },
    { x: 116, variante: 1 },
    { x: 98, variante: 2 },
    { x: 110, variante: 3 },
    { x: 90, variante: 1 },
    { x: 106, variante: 0 },
  ];
}
