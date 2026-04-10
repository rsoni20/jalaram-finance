import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuyerHero } from './buyer-hero';

describe('BuyerHero', () => {
  let component: BuyerHero;
  let fixture: ComponentFixture<BuyerHero>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuyerHero]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuyerHero);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
