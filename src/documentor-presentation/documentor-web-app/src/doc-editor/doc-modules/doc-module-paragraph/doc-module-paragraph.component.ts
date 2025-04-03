import { Component, Input, OnInit } from '@angular/core';
import { DocModuleComponentBase, DocModuleComponentBaseChangeType, DocModuleComponentDataValue } from '../doc-module-component-base';
import { TDocplateModule, TModuleDataValue } from '../../../../../../documentor-core/documentor-core';
import { DocplateService } from '../../../services/docplate.service';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { DocplateModuleEditor } from '../../docplate.module.editor';

@Component({
  selector: 'app-doc-module-paragraph',
  imports: [ReactiveFormsModule],
  templateUrl: './doc-module-paragraph.component.html',
  styleUrl: './doc-module-paragraph.component.scss'
})
export class DocModuleParagraphComponent extends DocModuleComponentBase
{

  public fcHeader: FormControl = new FormControl();

  private keyHeader: string = 'text';
  private valueDefaultHeader: string = '';
  private keyHeaderNumber: string = 'heading';
  private valueDefaultHeaderNumber: number = 0;

  public dataValueHeader: DocModuleComponentDataValue | undefined;
  public dataValueHeaderNumber: DocModuleComponentDataValue | undefined;

  constructor (private docplateService: DocplateService)
  {
    super(docplateService);
  }

  ngAfterViewInit(): void {
    if (this.docModuleEditor)
    {
      this.dataValueHeader = this.createDataValue(this.keyHeader, this.valueDefaultHeader);
      this.dataValueHeaderNumber = this.createDataValue(this.keyHeaderNumber, this.valueDefaultHeaderNumber);

      this.fcHeader.setValue(this.dataValueHeader?.getValue(0));

      this.fcHeader.valueChanges.subscribe((sub) => {
        console.log("vcxvxc");
        this.markUnappliedChanges(DocModuleComponentBaseChangeType.Change);
      });
    }
  }

  public openModule()
  {
    this.docplateService.setDocModuleCurrent(this.docModuleEditor!.docplateModule.uid);
  }

  protected override handleCancelChanges(): void 
  {
    this.fcHeader.setValue(this.dataValueHeader?.getValueDataValue());
  }

  protected override handleVersionChange(indexVersion: number): void {
    console.log('paragraph:');
    console.log(this.dataValueHeader);
    this.fcHeader.setValue(this.dataValueHeader!.getValue(indexVersion));
  }

  protected override handleApplyChanges(): void 
  {
    let headerNumber = 1;
    let docModuleCurrent = this.docModuleEditor?.docplateModuleEditorParent;

    while (docModuleCurrent)
    {
      headerNumber++;
      docModuleCurrent = docModuleCurrent.docplateModuleEditorParent;
    }

    this.dataValueHeader!.setValue(this.fcHeader.value);
    this.dataValueHeaderNumber!.setValue(headerNumber);
  }
}
