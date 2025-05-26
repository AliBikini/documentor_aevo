import { Component } from '@angular/core';
import { DocModuleComponent } from '../../doc-module-container/doc-module-container.component';
import { DocModuleComponentBase } from '../doc-module-component-base';

@Component({
  selector: 'app-doc-module-page-break',
  imports: [],
  templateUrl: './doc-module-page-break.component.html',
  styleUrl: './doc-module-page-break.component.scss'
})
export class DocModulePageBreakComponent extends DocModuleComponentBase
{
  protected override handleCancelChanges(): void {
    
  }
  protected override handleApplyChanges(): void {
    
  }
  protected override handleVersionChange(indexVersion: number): void {
    
  }
  protected override getNameModule(): string {
    return 'Pagina Einde';
  }
  protected override getIsOpenable(): boolean {
    return false;
  }
}
