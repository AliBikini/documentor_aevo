import { Component } from '@angular/core';
import { DocModuleComponentBase } from '../doc-module-component-base';

@Component({
  selector: 'app-doc-module-req-index',
  imports: [],
  templateUrl: './doc-module-req-index.component.html',
  styleUrl: './doc-module-req-index.component.scss'
})
export class DocModuleReqIndexComponent extends DocModuleComponentBase 
{
  protected override handleCancelChanges(): void {
  }
  protected override handleApplyChanges(): void {
  }
  protected override handleVersionChange(indexVersion: number): void {
  }
  protected override getNameModule(): string {
    return 'Eisen-index Tabel';
  }
  protected override getIsOpenable(): boolean {
    return true;
  }

}
