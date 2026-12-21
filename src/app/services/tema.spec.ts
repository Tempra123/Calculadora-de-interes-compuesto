import { TestBed } from '@angular/core/testing';
import { Tema } from './tema';

describe('Tema', () => {
  beforeEach(() => {
    localStorage.removeItem('redito-tema');
    document.documentElement.removeAttribute('data-tema');
  });

  it('empieza en el tema clásico y lo aplica al documento', () => {
    const tema = TestBed.inject(Tema);
    expect(tema.actual()).toBe('clasico');
    expect(document.documentElement.dataset['tema']).toBe('clasico');
  });

  it('cambia de tema, lo aplica y lo recuerda', () => {
    const tema = TestBed.inject(Tema);
    tema.elegir('navidad');
    expect(tema.actual()).toBe('navidad');
    expect(tema.info().nombre).toBe('Navidad');
    expect(document.documentElement.dataset['tema']).toBe('navidad');
    expect(localStorage.getItem('redito-tema')).toBe('navidad');
  });

  it('ignora un tema guardado que ya no existe', () => {
    localStorage.setItem('redito-tema', 'no-existe');
    const tema = TestBed.inject(Tema);
    expect(tema.actual()).toBe('clasico');
  });
});
