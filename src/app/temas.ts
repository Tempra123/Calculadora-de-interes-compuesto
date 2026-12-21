/**
 * Lista de temas de color. Los colores de cada tema viven en src/_temas.scss
 * (una sola fuente); aquí solo van el id, el nombre y una descripción corta.
 * Para agregar un tema: nuevo bloque en _temas.scss + una línea aquí.
 */
export const TEMAS = [
  { id: 'clasico', nombre: 'Clásico', detalle: 'Ciruela y coral' },
  { id: 'navidad', nombre: 'Navidad', detalle: 'Árbol, esferas y nieve' },
] as const;

export type TemaId = (typeof TEMAS)[number]['id'];

export const TEMA_INICIAL: TemaId = 'clasico';
