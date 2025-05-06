import { Component } from '@angular/core';
import { DocModuleComponentBase } from '../doc-module-component-base';

@Component({
  selector: 'app-doc-module-toc',
  imports: [],
  templateUrl: './doc-module-toc.component.html',
  styleUrl: './doc-module-toc.component.scss'
})
export class DocModuleTocComponent extends DocModuleComponentBase 
{
  protected override handleCancelChanges(): void {

  }
  protected override handleApplyChanges(): void {

  }
  protected override handleVersionChange(indexVersion: number): void {

  }
  protected override getNameModule(): string {
    return "Inhoudsopgave";
  }
  protected override getIsOpenable(): boolean {
    return false;
  } 
}
