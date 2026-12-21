import { DOCUMENT } from '@angular/common';
import { Service, computed, inject, signal } from '@angular/core';
import { TEMAS, TEMA_INICIAL, TemaId } from '../temas';

// La misma clave se lee en el <script> de index.html para evitar el parpadeo al recargar.
const CLAVE = 'redito-tema';

/**
 * Tema de color de la app. Pone el id en <html data-tema="…"> y los estilos
 * (src/_temas.scss) hacen el resto. Se recuerda entre visitas.
 */
@Service()
export class Tema {
  private readonly documento = inject(DOCUMENT);
  private readonly ventana = this.documento.defaultView;

  readonly temas = TEMAS;
  readonly actual = signal<TemaId>(this.leerPreferencia());
  readonly info = computed(() => TEMAS.find((t) => t.id === this.actual()) ?? TEMAS[0]);

  constructor() {
    this.aplicar(this.actual());
    // El CSS puede terminar de cargar después de arrancar: se repinta la barra del navegador al final.
    if (this.documento.readyState !== 'complete') {
      this.ventana?.addEventListener('load', () => this.pintarBarra(), { once: true });
    }
  }

  elegir(id: TemaId): void {
    if (id === this.actual()) return;
    const cambiar = () => {
      this.actual.set(id);
      this.aplicar(id);
      this.guardar(id);
    };
    const sinMovimiento = this.ventana?.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    // Con View Transitions la pantalla se funde de un tema al otro; si no existe, cambia directo.
    if (!sinMovimiento && typeof this.documento.startViewTransition === 'function') {
      this.documento.startViewTransition(cambiar);
    } else {
      cambiar();
    }
  }

  private aplicar(id: TemaId): void {
    this.documento.documentElement.dataset['tema'] = id;
    this.pintarBarra();
  }

  /** Color de la barra del navegador en celular: el mismo del fondo del tema. */
  private pintarBarra(): void {
    const raiz = this.documento.documentElement;
    const color = this.ventana?.getComputedStyle(raiz).getPropertyValue('--fondo-app').trim();
    if (color) {
      this.documento.querySelector('meta[name="theme-color"]')?.setAttribute('content', color);
    }
  }

  private leerPreferencia(): TemaId {
    try {
      const guardado = this.ventana?.localStorage.getItem(CLAVE);
      return TEMAS.find((t) => t.id === guardado)?.id ?? TEMA_INICIAL;
    } catch {
      return TEMA_INICIAL;
    }
  }

  private guardar(id: TemaId): void {
    try {
      this.ventana?.localStorage.setItem(CLAVE, id);
    } catch {
      /* almacenamiento no disponible: solo se recuerda en esta visita */
    }
  }
}
