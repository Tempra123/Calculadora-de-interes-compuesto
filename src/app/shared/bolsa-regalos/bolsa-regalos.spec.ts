import { TestBed } from '@angular/core/testing';
import { BolsaRegalos } from './bolsa-regalos';

describe('BolsaRegalos', () => {
  it('dibuja la bolsa con regalos que caen', async () => {
    const fixture = TestBed.createComponent(BolsaRegalos);
    await fixture.whenStable();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('svg')).toBeTruthy();
    expect(el.querySelectorAll('.regalo').length).toBe(6);
  });
});
