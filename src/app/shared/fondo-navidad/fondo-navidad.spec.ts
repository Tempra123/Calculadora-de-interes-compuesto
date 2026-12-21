import { TestBed } from '@angular/core/testing';
import { FondoNavidad } from './fondo-navidad';

describe('FondoNavidad', () => {
  it('dibuja el árbol con sus luces y las esferas de abajo', async () => {
    const fixture = TestBed.createComponent(FondoNavidad);
    await fixture.whenStable();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelectorAll('.rama').length).toBe(4);
    expect(el.querySelectorAll('.bombilla').length).toBe(28);
    expect(el.querySelectorAll('.esfera').length).toBeGreaterThan(0);
  });
});
