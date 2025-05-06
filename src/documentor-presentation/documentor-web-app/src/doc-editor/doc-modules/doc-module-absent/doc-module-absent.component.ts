import { Component, Input } from '@angular/core';
import { DocModuleComponentBase } from '../doc-module-component-base';

@Component({
  selector: 'app-doc-module-absent',
  imports: [],
  templateUrl: './doc-module-absent.component.html',
  styleUrl: './doc-module-absent.component.scss'
})
export class DocModuleAbsentComponent extends DocModuleComponentBase
{
  @Input()
  public uid: string = '';

  protected override handleCancelChanges(): void {
  }
  protected override handleApplyChanges(): void {
  }
  protected override handleVersionChange(indexVersion: number): void {
  }
  protected override getNameModule(): string {
    return "NO_MODULE_FOUND:_" + this.uid;
  }
  protected override getIsOpenable(): boolean {
    return false;
  } 
}
