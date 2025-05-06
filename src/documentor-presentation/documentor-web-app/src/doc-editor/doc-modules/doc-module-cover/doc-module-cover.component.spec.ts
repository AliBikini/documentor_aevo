import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocModuleCoverComponent } from './doc-module-cover.component';

describe('DocModuleCoverComponent', () => {
  let component: DocModuleCoverComponent;
  let fixture: ComponentFixture<DocModuleCoverComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocModuleCoverComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DocModuleCoverComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
