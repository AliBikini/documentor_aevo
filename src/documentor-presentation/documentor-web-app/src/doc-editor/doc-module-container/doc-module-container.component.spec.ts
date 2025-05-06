import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocModuleComponent } from './doc-module-container.component';

describe('DocModuleComponent', () => {
  let component: DocModuleComponent;
  let fixture: ComponentFixture<DocModuleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocModuleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DocModuleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
