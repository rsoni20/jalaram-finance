import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuilderHero } from './builder-hero';

describe('BuilderHero', () => {
  let component: BuilderHero;
  let fixture: ComponentFixture<BuilderHero>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuilderHero]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuilderHero);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
