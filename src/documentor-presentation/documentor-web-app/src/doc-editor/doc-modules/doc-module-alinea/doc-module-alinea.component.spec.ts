import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocModuleAlineaComponent } from './doc-module-alinea.component';

describe('DocModuleAlineaComponent', () => {
  let component: DocModuleAlineaComponent;
  let fixture: ComponentFixture<DocModuleAlineaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocModuleAlineaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DocModuleAlineaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
