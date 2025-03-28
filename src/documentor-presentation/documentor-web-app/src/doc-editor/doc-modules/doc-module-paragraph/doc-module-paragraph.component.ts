import { Component, Input, OnInit } from '@angular/core';
import { DocModuleComponentBase, DocModuleComponentDataValue } from '../doc-module-component-base';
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
export class DocModuleParagraphComponent extends DocModuleComponentBase implements OnInit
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

  ngOnInit(): void 
  {
    this.docplateService.registerDocModuleComponentEditing(this);
  }

  ngAfterViewInit(): void {
    if (this.docModuleEditor)
    {
      this.dataValueHeader = this.createDataValue(this.keyHeader, this.valueDefaultHeader);
      this.dataValueHeaderNumber = this.createDataValue(this.keyHeaderNumber, this.valueDefaultHeaderNumber);

      this.fcHeader.setValue(this.dataValueHeader?.value);

      this.fcHeader.valueChanges.subscribe((sub) => {
        this._isUnsavedChanges = true;
      });
    }
  }

  public openModule()
  {
    this.docplateService.setDocModuleCurrent(this.docModuleEditor!.docplateModule.uid);
  }

  handleUndoChanges(): void 
  {
  }

  protected override handleCancelChanges(): void 
  {
    this.fcHeader.setValue(this.dataValueHeader?.value);
  }

  protected override handleUndo(): void {
    
  }

  handleSaveChanges(): void 
  {
    let headerNumber = 1;
    let docModuleCurrent = this.docModuleEditor?.docplateModuleEditorParent;

    while (docModuleCurrent)
    {
      headerNumber++;
      docModuleCurrent = docModuleCurrent.docplateModuleEditorParent;
    }

    this.dataValueHeader!.value = this.fcHeader.value;
    this.dataValueHeaderNumber!.value = headerNumber;
  }
}
