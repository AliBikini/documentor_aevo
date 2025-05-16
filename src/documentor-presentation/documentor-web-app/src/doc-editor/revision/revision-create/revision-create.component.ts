import { Component, Input, OnInit } from '@angular/core';
import { TDocplate, TDocplateRevisionCreate } from '../../../../../../documentor-core/documentor-core';
import { FormControl, FormGroup, FormGroupDirective, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgIf } from '@angular/common';
import { DocplateService } from '../../../services/docplate.service';
import { GlobalModalService } from '../../../services/global.modal.service';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-revision-create',
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './revision-create.component.html',
  styleUrl: './revision-create.component.scss'
})
export class RevisionCreateComponent implements OnInit
{
  @Input()
  public docplate: TDocplate | undefined;
  public fg: FormGroup | undefined;

  constructor(private docplateService: DocplateService, private toastService: ToastService)
  {}

  ngOnInit(): void 
  {
    this.fg = new FormGroup({
      fcRevisionNumber: new FormControl('', Validators.required),
      fcDescription: new FormControl('', Validators.required),
      fcType: new FormControl('', Validators.required),
    });
  }

  public submit()
  {
    const revisionCreate: TDocplateRevisionCreate = {
      code: this.fcRevisionNumber!.value,
      description: this.fcDescription!.value,
      revisionType: this.fcType!.value,
      idDocplate: this.docplate!.id
    }

    const sub = this.docplateService.createDocplateRevision(revisionCreate).subscribe((result: TDocplate) => {
      this.toastService.showToast({text: 'Revision Created', classname: 'bg-success'});
    })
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
}
