import { AfterViewInit, Component, Input, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, FormsModule, NgModel, ReactiveFormsModule, ValidationErrors, ValidatorFn } from '@angular/forms';
import { TDocplateModule, TModuleDataValue } from '../../../../../../documentor-core/documentor-core';
import { DocModuleComponentDataValue, DocModuleComponentBase } from '../doc-module-component-base';
import { DocplateService } from '../../../services/docplate.service';
import { DocplateModuleEditor } from '../../docplate.module.editor';
import { Validators } from 'ngx-editor';

@Component({
  selector: 'app-doc-module-image',
  imports: [ReactiveFormsModule, FormsModule],
  templateUrl: './doc-module-image.component.html',
  styleUrl: './doc-module-image.component.scss'
})
export class DocModuleImageComponent extends DocModuleComponentBase implements AfterViewInit, OnInit {

  public fcUrl: FormControl = new FormControl();
  public fcSubText: FormControl = new FormControl();

  public widthPercentageCurrent: number;
  public heightPercentageCurrent: number;

  public widthCurrent: number;
  public heightCurrent: number;

  public widthMax: number = 605;
  public heightMax: number = 900;

  public widthAdditionalPage: number = 100;
  public heightAdditionalPage: number = 100;
  public scalePreview: number = 0.75;

  private keyUrl: string = 'url';
  private keySubtext: string = 'subText';
  private keyWidth: string = 'width';
  private keyHeight: string = 'height';

  constructor(private docplateService: DocplateService)
  {
    super(docplateService); 

    this.widthCurrent = 500;
    this.heightCurrent = 500;

    this.widthPercentageCurrent = 50;
    this.heightPercentageCurrent = 50;
  }

  ngOnInit(): void {
    this.docplateService.registerDocModuleComponentEditing(this);
  }

  ngAfterViewInit(): void {
    if (this.docModuleEditor)
    {
      this.createDataValue(this.keyUrl, undefined);
      this.createDataValue(this.keySubtext, '');
      this.createDataValue(this.keyWidth, this.widthMax / 2);
      this.createDataValue(this.keyHeight, this.heightMax / 4);

      console.log("---hier:");
      console.log(this.getDataValue(this.keyWidth)?.value);
      console.log("---");

      this.fcUrl.setValue(this.getDataValue(this.keyUrl)?.value);
      this.fcSubText.setValue(this.getDataValue(this.keySubtext)?.value);

      this.widthCurrent = this.getDataValue(this.keyWidth)?.value;
      this.heightCurrent = this.getDataValue(this.keyHeight)?.value;

      this.widthPercentageCurrent = (this.widthCurrent / this.widthMax) * 100;
      this.heightPercentageCurrent = (this.heightCurrent / this.heightMax) * 100;

      this.updateWidthHeightCurrent();

      this.fcUrl.valueChanges.subscribe((sub) => {
        this._isUnsavedChanges = true;
      });

      this.fcSubText.valueChanges.subscribe((sub) => {
        this._isUnsavedChanges = true;
      });
    }
  }

  public onChangeWidthHeight()
  {
    this.updateWidthHeightCurrent();
    this.markUnsavedChanges();
  }

  private updateWidthHeightCurrent()
  {
    this.widthPercentageCurrent = Math.min(Math.max(this.widthPercentageCurrent, 0), 100);
    this.heightPercentageCurrent = Math.min(Math.max(this.heightPercentageCurrent, 0), 100);

    const width = this.widthMax * (this.widthPercentageCurrent / 100);
    const height = this.heightMax * (this.heightPercentageCurrent / 100);

    this.widthCurrent = width;
    this.heightCurrent = height;
  }

  protected override handleCancelChanges(): void 
  {
    this.fcUrl.setValue(this.getDataValue(this.keyUrl)!.value);
    this.fcSubText.setValue(this.getDataValue(this.keySubtext)!.value);
    this.widthCurrent = this.getDataValue(this.keyWidth)?.value;
    this.heightCurrent = this.getDataValue(this.keyHeight)?.value;

    this.widthPercentageCurrent = (this.widthCurrent / this.widthMax) * 100;
    this.heightPercentageCurrent = (this.heightCurrent / this.heightMax) * 100;

    console.log("wadaw");
    console.log(this.widthCurrent);

    this.updateWidthHeightCurrent();
  }

  handleSaveChanges(): void 
  {
    this.getDataValue(this.keyUrl)!.value = this.fcUrl.value;
    this.getDataValue(this.keySubtext)!.value = this.fcSubText.value;
    this.getDataValue(this.keyWidth)!.value = this.widthCurrent;
    this.getDataValue(this.keyHeight)!.value = this.heightCurrent;
    this._isUnsavedChanges = false;
  }

  protected override handleUndo(): void 
  {

  }
}
