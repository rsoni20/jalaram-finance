import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuilderWhyBuildersChooseUs } from './builder-why-builders-choose-us';

describe('BuilderWhyBuildersChooseUs', () => {
  let component: BuilderWhyBuildersChooseUs;
  let fixture: ComponentFixture<BuilderWhyBuildersChooseUs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuilderWhyBuildersChooseUs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuilderWhyBuildersChooseUs);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
