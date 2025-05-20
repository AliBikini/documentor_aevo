import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocModuleRevisionTableComponent } from './doc-module-revision-table.component';

describe('DocModuleRevisionTableComponent', () => {
  let component: DocModuleRevisionTableComponent;
  let fixture: ComponentFixture<DocModuleRevisionTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocModuleRevisionTableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DocModuleRevisionTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
