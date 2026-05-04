import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterSuccessfull } from './register-successfull';

describe('RegisterSuccessfull', () => {
  let component: RegisterSuccessfull;
  let fixture: ComponentFixture<RegisterSuccessfull>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterSuccessfull],
    }).compileComponents();

    fixture = TestBed.createComponent(RegisterSuccessfull);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
