import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginSuccessfull } from './login-successfull';

describe('LoginSuccessfull', () => {
  let component: LoginSuccessfull;
  let fixture: ComponentFixture<LoginSuccessfull>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginSuccessfull],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginSuccessfull);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
