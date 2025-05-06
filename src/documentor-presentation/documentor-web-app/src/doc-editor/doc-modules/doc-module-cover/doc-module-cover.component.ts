import { Component } from '@angular/core';
import { DocModuleComponentBase } from '../doc-module-component-base';

@Component({
  selector: 'app-doc-module-cover',
  imports: [],
  templateUrl: './doc-module-cover.component.html',
  styleUrl: './doc-module-cover.component.scss'
})
export class DocModuleCoverComponent extends DocModuleComponentBase 
{
  protected override handleCancelChanges(): void {
  }
  protected override handleApplyChanges(): void {
  }
  protected override handleVersionChange(indexVersion: number): void {
  }
  protected override getNameModule(): string {
    return "Titelpagina";
  }
  protected override getIsOpenable(): boolean {
    return false;
  } 
}
