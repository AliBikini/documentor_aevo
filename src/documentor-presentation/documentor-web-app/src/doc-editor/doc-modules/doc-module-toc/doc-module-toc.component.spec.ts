import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocModuleTocComponent } from './doc-module-toc.component';

describe('DocModuleTocComponent', () => {
  let component: DocModuleTocComponent;
  let fixture: ComponentFixture<DocModuleTocComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocModuleTocComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DocModuleTocComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
