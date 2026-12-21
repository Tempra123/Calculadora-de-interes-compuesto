import { Component } from '@angular/core';

const CX = 200;

/** Pisos del árbol, de abajo hacia arriba: punta, base, mitad del ancho y "dientes" de la orilla. */
const PISOS = [
  { punta: 250, base: 490, ancho: 175, dientes: 7, guirnalda: 440 },
  { punta: 170, base: 390, ancho: 140, dientes: 6, guirnalda: 345 },
  { punta: 100, base: 290, ancho: 105, dientes: 5, guirnalda: 245 },
  { punta: 52, base: 190, ancho: 72, dientes: 4, guirnalda: 140 },
];

/** Contorno de un piso: triángulo con la orilla de abajo en forma de ramas. */
function rama(p: (typeof PISOS)[number]): string {
  const paso = (2 * p.ancho) / p.dientes;
  let d = `M${CX} ${p.punta} L${CX + p.ancho} ${p.base}`;
  for (let i = 1; i <= p.dientes; i++) {
    const x = CX + p.ancho - i * paso;
    d += ` Q${x + paso / 2} ${p.base + 16} ${x} ${p.base}`;
  }
  return d + ' Z';
}

/** Cuerda de luces de un piso: una curva que cuelga de lado a lado. */
function cuerda(p: (typeof PISOS)[number]) {
  const medio = (p.ancho * (p.guirnalda - p.punta)) / (p.base - p.punta) * 0.9;
  return { x0: CX - medio, x2: CX + medio, y: p.guirnalda, cy: p.guirnalda + 40 };
}

function estrella(cx: number, cy: number, exterior: number, interior: number): string {
  return Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 === 0 ? exterior : interior;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
}

/**
 * Fondo del tema Navidad: árbol con luces que titilan y una fila de esferas abajo.
 * Solo se ve con el tema Navidad (lo decide _temas.scss); los colores salen de las variables del tema.
 */
@Component({
  selector: 'app-fondo-navidad',
  templateUrl: './fondo-navidad.html',
  styleUrl: './fondo-navidad.scss',
  host: { 'aria-hidden': 'true' },
})
export class FondoNavidad {
  protected readonly ramas = PISOS.map(rama);
  protected readonly cuerdas = PISOS.map(cuerda).map((c) => `M${c.x0} ${c.y} Q${CX} ${c.cy} ${c.x2} ${c.y}`);
  protected readonly estrella = estrella(CX, 40, 24, 10);

  /** Bombillas repartidas sobre cada cuerda (curva de Bézier cuadrática). */
  protected readonly bombillas = PISOS.map(cuerda).flatMap((c, piso) =>
    [0.06, 0.22, 0.38, 0.5, 0.62, 0.78, 0.94].map((t, k) => {
      const u = 1 - t;
      return {
        x: u * u * c.x0 + 2 * u * t * CX + t * t * c.x2,
        y: u * u * c.y + 2 * u * t * c.cy + t * t * c.y,
        color: (piso + k) % 4,
        n: piso * 7 + k,
      };
    }),
  );

  /** Esferas colgadas del árbol. */
  protected readonly adornosArbol = [
    { x: 150, y: 440, r: 11, color: 0 }, { x: 255, y: 432, r: 11, color: 1 },
    { x: 105, y: 470, r: 9, color: 2 }, { x: 300, y: 466, r: 9, color: 3 },
    { x: 140, y: 352, r: 10, color: 1 }, { x: 262, y: 348, r: 10, color: 0 },
    { x: 172, y: 252, r: 9, color: 3 }, { x: 232, y: 258, r: 9, color: 2 },
    { x: 188, y: 150, r: 8, color: 0 }, { x: 214, y: 120, r: 7, color: 1 },
  ];

  /** Fila de esferas de abajo: tamaño en px y color (una variable del tema). */
  protected readonly esferas = [
    { t: 46, color: 'var(--coral)' }, { t: 38, color: 'var(--durazno)' },
    { t: 52, color: 'var(--crema)' }, { t: 40, color: 'var(--coral-brillante)' },
    { t: 48, color: 'var(--durazno)' }, { t: 36, color: 'var(--coral)' },
    { t: 54, color: 'var(--primario-claro)' }, { t: 42, color: 'var(--coral)' },
    { t: 50, color: 'var(--durazno)' }, { t: 38, color: 'var(--crema)' },
    { t: 46, color: 'var(--coral-brillante)' }, { t: 52, color: 'var(--coral)' },
    { t: 40, color: 'var(--durazno)' }, { t: 48, color: 'var(--crema)' },
  ];
}
