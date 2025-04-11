import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocModuleTableComponent } from './doc-module-table.component';

describe('DocModuleTableComponent', () => {
  let component: DocModuleTableComponent;
  let fixture: ComponentFixture<DocModuleTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocModuleTableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DocModuleTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
