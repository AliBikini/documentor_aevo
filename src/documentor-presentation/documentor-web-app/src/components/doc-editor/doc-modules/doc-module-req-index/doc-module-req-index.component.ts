import { AfterViewInit, Component } from '@angular/core';
import {
  DocModuleComponentBase,
  DocModuleComponentDataValue,
} from '../doc-module-component-base';

@Component({
  selector: 'app-doc-module-req-index',
  imports: [],
  templateUrl: './doc-module-req-index.component.html',
  styleUrl: './doc-module-req-index.component.scss',
})
export class DocModuleReqIndexComponent
  extends DocModuleComponentBase
  implements AfterViewInit
{
  private dataValueHeaderNumber: DocModuleComponentDataValue | undefined;
  private keyHeaderNumber = 'headerNumber';

  ngAfterViewInit(): void {
    this.dataValueHeaderNumber = this.createDataValue(
      this.keyHeaderNumber,
      this.getHeadingNumber()
    );
  }

  protected override handleCancelChanges(): void {}
  protected override handleApplyChanges(): void {
    this.dataValueHeaderNumber?.setValue(this.getHeadingNumber);
  }
  protected override handleVersionChange(indexVersion: number): void {}
  protected override getNameModule(): string {
    return 'Eisen Referentie Tabel';
  }
  protected override getIsOpenable(): boolean {
    return false;
  }
}
