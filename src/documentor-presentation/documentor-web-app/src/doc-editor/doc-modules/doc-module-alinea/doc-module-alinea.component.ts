import { AfterViewInit, Component, Input, OnInit, ViewChild } from '@angular/core';
import { TextAreaComponent } from '../text-area/text-area.component';
import { TDocplateModule, TModuleDataValue } from '../../../../../../documentor-core/documentor-core';
import { IDocModuleComponent } from '../idoc-module';
import { DocplateService } from '../../../services/docplate.service';

@Component({
  selector: 'app-doc-module-alinea',
  imports: [TextAreaComponent],
  templateUrl: './doc-module-alinea.component.html',
  styleUrl: './doc-module-alinea.component.css'
})
export class DocModuleAlineaComponent implements OnInit, AfterViewInit, IDocModuleComponent
{
  @Input()
  public docModule: TDocplateModule | undefined;
  public htmlContent: string | undefined;
  public textValue: TModuleDataValue | undefined;
  private keyTextValue: string = 'text';

  constructor(private docplateService: DocplateService)
  {
    docplateService.addDocModuleComponentEditing(this);
  }

  ngOnInit(): void 
  {
  }

  ngAfterViewInit(): void {
    if (this.docModule)
      {
        if (this.docModule.moduleData == undefined)
        {
          this.docModule.moduleData = {
            values: []
          }
        }
  
        this.docModule.moduleData?.values.forEach(element => {
          if (element.key == this.keyTextValue)
          {
            this.textValue = element;
          }
        });
  
        if (this.textValue == undefined)
        {
          this.docModule.moduleData.values.push({
            key: this.keyTextValue,
            value: ''
          });
  
          this.textValue = this.docModule.moduleData.values[0];
        }

        this.htmlContent = this.textValue.value;
  
        console.log(this.textValue);
      }
  }

  onUpdateEditorContent(editorContent: string)
  {
    //this.docplateService.saveSnapshotCurrent();
    this.htmlContent = editorContent;
    //this.saveChanges();    
  }

  saveTextbox()
  {
    this.docplateService.saveSnapshotCurrent();
    this.saveChanges();  
  }

  saveChanges(): void 
  {
    console.log("saveAlineaData");

    if (this.textValue)
    {
      this.textValue.value = this.htmlContent;
    }
    else
    {
      
    }
  }
}
