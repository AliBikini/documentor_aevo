import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocModulePageBreakComponent } from './doc-module-page-break.component';

describe('DocModulePageBreakComponent', () => {
  let component: DocModulePageBreakComponent;
  let fixture: ComponentFixture<DocModulePageBreakComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocModulePageBreakComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DocModulePageBreakComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
