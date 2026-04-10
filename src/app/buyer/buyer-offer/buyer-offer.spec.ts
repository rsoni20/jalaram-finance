import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuyerOffer } from './buyer-offer';

describe('BuyerOffer', () => {
  let component: BuyerOffer;
  let fixture: ComponentFixture<BuyerOffer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuyerOffer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuyerOffer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
