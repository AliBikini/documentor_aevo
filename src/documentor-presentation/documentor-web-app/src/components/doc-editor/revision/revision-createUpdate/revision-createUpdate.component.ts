import { Component, inject, Input, OnInit, TemplateRef } from '@angular/core';
import {
  TDocplate,
  TDocplateRevision,
  TDocplateRevisionCreate,
  TDocplateRevisionUpdate,
} from '../../../../../../../documentor-core/documentor-core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  FormGroupDirective,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { NgIf } from '@angular/common';
import { DocplateService } from '../../../../services/docplate.service';
import { GlobalModalService } from '../../../../services/global.modal.service';
import { ToastService } from '../../../../services/toast.service';
import {
  NgbActiveModal,
  NgbModal,
  NgbModalRef,
} from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-revision-createUpdate',
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './revision-createUpdate.component.html',
  styleUrl: './revision-createUpdate.component.scss',
})
export class RevisionCreateUpdateComponent implements OnInit {
  private modalService = inject(NgbModal);
  modalActive = inject(NgbActiveModal);

  private modalDelete: NgbModalRef | undefined;

  @Input()
  public docplate: TDocplate | undefined;
  @Input()
  public revisionToEdit: TDocplateRevision | undefined;
  public fg: FormGroup | undefined;

  constructor(
    private docplateService: DocplateService,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    this.fg = new FormGroup({
      fcRevisionNumber: new FormControl('', [
        Validators.required,
        this.validatorNumber,
      ]),
      fcDescription: new FormControl('', Validators.required),
      fcType: new FormControl('', Validators.required),
      fcIsIncluded: new FormControl(true, Validators.required),
    });

    if (this.revisionToEdit) {
      this.fg.get('fcRevisionNumber')?.setValue(this.revisionToEdit.code);
      this.fg.get('fcDescription')?.setValue(this.revisionToEdit.description);
      this.fg.get('fcType')?.setValue(this.revisionToEdit.revisionType);
      this.fg.get('fcIsIncluded')?.setValue(this.revisionToEdit.isIncluded);
    }
  }

  public validatorNumber(control: AbstractControl): ValidationErrors | null {
    const numberValue: number = control.value;

    if (numberValue == null) {
      return { validNumber: true };
    }

    if (numberValue < 0) {
      return { validNumber: true };
    }

    const regexp = new RegExp('\\d+([.,]\\d+)?');
    const test = regexp.test(numberValue.toString());
    console.log(test);
    return test ? null : { validNumber: true };
  }

  public submit() {
    if (this.revisionToEdit != undefined) {
      this.updateRevision();
    } else {
      this.createRevision();
    }
  }

  private createRevision() {
    const revisionCreate: TDocplateRevisionCreate = {
      code: this.fcRevisionNumber!.value,
      description: this.fcDescription!.value,
      revisionType: this.fcType!.value,
      idDocplate: this.docplate!.id,
      isIncluded: this.fcIsIncluded!.value,
    };

    const sub = this.docplateService
      .createDocplateRevision(revisionCreate)
      .subscribe((result: TDocplateRevision) => {
        this.toastService.showToast({
          text: 'Revisie Aangemaakt',
          classname: 'bg-success',
        });
        this.modalActive.dismiss();
        this.docplateService.emitRevisionAdded(result);
        sub.unsubscribe();
      });
  }

  private updateRevision() {
    const revisionUpdate: TDocplateRevisionUpdate = {
      code: this.fcRevisionNumber!.value,
      description: this.fcDescription!.value,
      revisionType: this.fcType!.value,
      idRevision: this.revisionToEdit!.id,
      idDocplate: this.docplate!.id,
      isIncluded: this.fcIsIncluded!.value,
    };

    const sub = this.docplateService
      .updateDocplateRevision(revisionUpdate)
      .subscribe((result: TDocplateRevision) => {
        this.toastService.showToast({
          text: 'Revisie Geüpdate',
          classname: 'bg-success',
        });
        this.modalActive.dismiss();
        sub.unsubscribe();
      });
  }

  public deleteModal(templateRef: TemplateRef<any>) {
    this.modalDelete = this.modalService.open(templateRef);
  }

  public delete() {
    if (this.revisionToEdit) {
      const sub = this.docplateService
        .deleteDocplateRevision({
          idDocplate: this.docplate!.id,
          idRevision: this.revisionToEdit.id,
        })
        .subscribe((result: boolean) => {
          if (result) {
            this.toastService.showToast({
              text: 'Revisie Verwijderd',
              classname: 'bg-danger',
            });
            this.modalDelete?.dismiss();
            this.modalDelete = undefined;
            this.modalActive.dismiss();
          }

          sub.unsubscribe();
        });
    }
  }

  get fcRevisionNumber() {
    return this.fg?.get('fcRevisionNumber');
  }

  get fcDescription() {
    return this.fg?.get('fcDescription');
  }

  get fcType() {
    return this.fg?.get('fcType');
  }

  get fcIsIncluded() {
    return this.fg?.get('fcIsIncluded');
  }
}
