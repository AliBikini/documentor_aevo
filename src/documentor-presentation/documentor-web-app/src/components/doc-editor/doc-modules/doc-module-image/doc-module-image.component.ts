import { AfterViewInit, Component, Input, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  FormsModule,
  NgModel,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
} from '@angular/forms';
import {
  TDocplateModule,
  TModuleDataValue,
} from '../../../../../../../documentor-core/documentor-core';
import {
  DocModuleComponentDataValue,
  DocModuleComponentBase,
  DocModuleComponentBaseChangeType,
} from '../doc-module-component-base';
import { DocplateService } from '../../../../services/docplate.service';
import { DocplateModuleEditor } from '../../docplate.module.editor';
import { Validators } from 'ngx-editor';
import { ToastService } from '../../../../services/toast.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-doc-module-image',
  imports: [ReactiveFormsModule, FormsModule],
  templateUrl: './doc-module-image.component.html',
  styleUrl: './doc-module-image.component.scss',
})
export class DocModuleImageComponent
  extends DocModuleComponentBase
  implements AfterViewInit
{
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

  private subs: Subscription[] = [];

  constructor(
    private docplateService: DocplateService,
    toastService: ToastService
  ) {
    super(docplateService, toastService);

    this.widthCurrent = 500;
    this.heightCurrent = 500;

    this.widthPercentageCurrent = 50;
    this.heightPercentageCurrent = 50;
  }

  ngAfterViewInit(): void {
    if (this.docModuleEditor) {
      this.createDataValue(this.keyUrl, undefined);
      this.createDataValue(this.keySubtext, '');
      this.createDataValue(this.keyWidth, this.widthMax / 2);
      this.createDataValue(this.keyHeight, this.heightMax / 4);

      this.setTitleDataValue(this.getDataValue(this.keySubtext));

      this.fcUrl.setValue(this.getDataValue(this.keyUrl)?.getValueDataValue());
      this.fcSubText.setValue(
        this.getDataValue(this.keySubtext)?.getValueDataValue()
      );

      this.widthCurrent = this.getDataValue(this.keyWidth)?.getValueDataValue();
      this.heightCurrent = this.getDataValue(
        this.keyHeight
      )?.getValueDataValue();

      this.widthPercentageCurrent = (this.widthCurrent / this.widthMax) * 100;
      this.heightPercentageCurrent =
        (this.heightCurrent / this.heightMax) * 100;

      this.updateWidthHeightCurrent();

      this.subs.push(
        this.fcUrl.valueChanges.subscribe((sub) => {
          this.markUnappliedChanges(DocModuleComponentBaseChangeType.Change);
        })
      );

      this.subs.push(
        this.fcSubText.valueChanges.subscribe((sub) => {
          this.markUnappliedChanges(DocModuleComponentBaseChangeType.Change);
        })
      );
    }
  }

  public onChangeWidthHeight() {
    this.updateWidthHeightCurrent();
    this.markUnappliedChanges(DocModuleComponentBaseChangeType.Change);
  }

  private updateWidthHeightCurrent() {
    this.widthPercentageCurrent = Math.min(
      Math.max(this.widthPercentageCurrent, 0),
      100
    );
    this.heightPercentageCurrent = Math.min(
      Math.max(this.heightPercentageCurrent, 0),
      100
    );

    const width = this.widthMax * (this.widthPercentageCurrent / 100);
    const height = this.heightMax * (this.heightPercentageCurrent / 100);

    this.widthCurrent = width;
    this.heightCurrent = height;
  }

  protected override handleCancelChanges(): void {
    this.fcUrl.setValue(this.getDataValue(this.keyUrl)!.getValueDataValue());
    this.fcSubText.setValue(
      this.getDataValue(this.keySubtext)!.getValueDataValue()
    );
    this.widthCurrent = this.getDataValue(this.keyWidth)?.getValueDataValue();
    this.heightCurrent = this.getDataValue(this.keyHeight)?.getValueDataValue();

    this.widthPercentageCurrent = (this.widthCurrent / this.widthMax) * 100;
    this.heightPercentageCurrent = (this.heightCurrent / this.heightMax) * 100;

    this.updateWidthHeightCurrent();
  }

  protected override handleApplyChanges(): void {
    this.getDataValue(this.keyUrl)!.setValue(this.fcUrl.value);
    this.getDataValue(this.keySubtext)!.setValue(this.fcSubText.value);
    this.getDataValue(this.keyWidth)!.setValue(this.widthCurrent);
    this.getDataValue(this.keyHeight)!.setValue(this.heightCurrent);
  }

  protected override handleVersionChange(indexVersion: number): void {
    this.fcUrl.setValue(this.getDataValue(this.keyUrl)?.getValue(indexVersion));
    this.fcSubText.setValue(
      this.getDataValue(this.keySubtext)?.getValue(indexVersion)
    );
    this.widthCurrent = this.getDataValue(this.keyWidth)?.getValue(
      indexVersion
    );
    this.heightCurrent = this.getDataValue(this.keyHeight)?.getValue(
      indexVersion
    );

    this.widthPercentageCurrent = (this.widthCurrent / this.widthMax) * 100;
    this.heightPercentageCurrent = (this.heightCurrent / this.heightMax) * 100;
  }

  protected override getNameModule(): string {
    return 'Afbeelding';
  }
  protected override getIsOpenable(): boolean {
    return true;
  }
}
