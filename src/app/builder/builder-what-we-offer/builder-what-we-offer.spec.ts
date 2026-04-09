import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuilderWhatWeOffer } from './builder-what-we-offer';

describe('BuilderWhatWeOffer', () => {
  let component: BuilderWhatWeOffer;
  let fixture: ComponentFixture<BuilderWhatWeOffer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuilderWhatWeOffer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuilderWhatWeOffer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
