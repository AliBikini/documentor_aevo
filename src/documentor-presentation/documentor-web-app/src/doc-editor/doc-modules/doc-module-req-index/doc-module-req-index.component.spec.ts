import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocModuleReqIndexComponent } from './doc-module-req-index.component';

describe('DocModuleReqIndexComponent', () => {
  let component: DocModuleReqIndexComponent;
  let fixture: ComponentFixture<DocModuleReqIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocModuleReqIndexComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DocModuleReqIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
