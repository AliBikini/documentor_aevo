import {
  Component,
  forwardRef,
  inject,
  OnInit,
  TemplateRef,
} from '@angular/core';
import {
  TDocplateRevisionCreate,
  TDocplateRevisionUpdate,
  TProject,
  TRequirement,
  TRequirementCreate,
  TRequirementUpdate,
} from '../../../../../../documentor-core/documentor-core';
import {
  NgbAccordionModule,
  NgbActiveModal,
  NgbModal,
  NgbModalRef,
} from '@ng-bootstrap/ng-bootstrap';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RequirementService } from '../../../services/requirement/requirement.service';
import { ToastService } from '../../../services/toast.service';
import { NgFor, NgIf, NgTemplateOutlet } from '@angular/common';
import { ReqBrowserComponent } from '../../req-browser/req-browser.component';
import { TRequirementHierarchy } from '../../../services/requirement/req-hierarchy';
import { DocplateService } from '../../../services/docplate.service';
import { RevisionType } from '../../../../../../documentor-core/domain/entities/enums';

@Component({
  selector: 'app-req-create-update',
  imports: [
    ReactiveFormsModule,
    NgbAccordionModule,
    NgIf,
    NgFor,
    NgTemplateOutlet,
    NgIf,
  ],
  providers: [],
  templateUrl: './req-create-update.component.html',
  styleUrls: [
    './req-create-update.component.scss',
    '../../req-browser/req-browser.component.scss',
  ],
})
export class ReqCreateUpdateComponent implements OnInit {
  public project!: TProject;
  public reqToEdit: TRequirement | undefined;
  public reqsAll: TRequirement[] = [];
  public reqsAllHierarchy: TRequirementHierarchy[] | undefined;
  public reqParentSelected: TRequirement | undefined;

  public isLoading: boolean = false;

  public fg: FormGroup | undefined;

  private modalService = inject(NgbModal);
  modalActive = inject(NgbActiveModal);

  private modalDelete: NgbModalRef | undefined;

  constructor(
    private reqService: RequirementService,
    private toastService: ToastService,
    private docplateService: DocplateService
  ) {}

  ngOnInit(): void {
    const sub = this.reqService
      .getAllFromProject(this.project.id)
      .subscribe((result) => {
        this.reqsAll = result;
        this.reqsAllHierarchy = this.reqService.getHierarchy(this.reqsAll);
        sub.unsubscribe();
      });

    this.fg = new FormGroup({
      fcCode: new FormControl('', Validators.required),
      fcTitle: new FormControl('', Validators.required),
      fcDesc: new FormControl('', Validators.required),
    });

    if (this.reqToEdit) {
      this.fg.get('fcCode')?.setValue(this.reqToEdit.code);
      this.fg.get('fcTitle')?.setValue(this.reqToEdit.title);
      this.fg.get('fcDesc')?.setValue(this.reqToEdit.description);
      this.reqParentSelected = this.reqToEdit.requirementParent;
    }
  }

  public submit() {
    if (this.reqToEdit) {
      this.updateReq();
    } else {
      this.createReq();
    }
  }

  private updateReq() {
    const reqUpdate: TRequirementUpdate = {
      id: this.reqToEdit!.id,
      code: this.fcCode!.value,
      title: this.fcTitle!.value,
      description: this.fcDesc!.value,
      requirementParent: this.reqParentSelected,
    };

    this.isLoading = true;

    const subUpdate = this.reqService.update(reqUpdate).subscribe((result) => {
      if (result) {
        this.toastService.showToast({ text: 'Eis is geüpdate' });

        const subDocplatesContaining = this.docplateService
          .getAllDocplatesContainingRequirement(result)
          .subscribe((docplatesResult) => {
            if (docplatesResult.length == 0) {
              this.isLoading = false;
              this.modalActive.dismiss();
            } else {
              let revsCreated = 0;
              const revsToCreate = docplatesResult.length;

              for (let index = 0; index < docplatesResult.length; index++) {
                const docplate = docplatesResult[index];

                const revCreate: TDocplateRevisionCreate = {
                  idDocplate: docplate.id,
                  code: '[SYSTEEM]',
                  description: `Eis '${
                    this.reqToEdit!.code
                  }' automatisch geüpdate.`,
                  isIncluded: false,
                  revisionType: RevisionType.concept,
                };

                const subCreate = this.docplateService
                  .createDocplateRevision(revCreate)
                  .subscribe((result) => {
                    if (result) {
                      this.toastService.showToast({
                        text: `Automatische eis wijziging revisie toegepast op docplate: '${docplate.name}'`,
                      });
                      revsCreated++;
                    } else {
                      this.toastService.showToast({
                        text: `Er is iets mis gegaan met het toevoegen van een automatische revisie in docplate: '${docplate.name}'`,
                        classname: 'bg-danger',
                      });
                    }

                    if (revsCreated >= revsToCreate) {
                      this.modalActive.dismiss();
                      this.isLoading = false;
                    }

                    subCreate.unsubscribe();
                  });
              }
            }

            subDocplatesContaining.unsubscribe();
          });
      } else {
        this.toastService.showToast({
          text: 'Er is iets mis gegaan met het updaten van de eis',
          classname: 'bg-danger',
        });
        this.isLoading = false;
      }

      subUpdate.unsubscribe();
    });
  }

  private createReq() {
    const reqCreate: TRequirementCreate = {
      code: this.fcCode?.value,
      title: this.fcTitle?.value,
      description: this.fcDesc?.value,
      project: this.project,
      requirementParent: this.reqParentSelected,
    };

    const sub = this.reqService.create(reqCreate).subscribe((result) => {
      if (result) {
        this.modalActive.dismiss();
        this.toastService.showToast({ text: 'Eis is aangemaakt' });
      } else {
        this.toastService.showToast({
          text: 'Er is iets mis gegaan met het aanmaken van de nieuwe eis',
          classname: 'bg-danger',
        });
      }

      sub.unsubscribe();
    });
  }

  public deleteModal(templateRef: TemplateRef<any>) {
    this.modalDelete = this.modalService.open(templateRef);
  }

  public delete() {
    this.toastService.showToast({ text: 'Nog niet geïmplementeerd' });
  }

  public selectReqParent(req: TRequirement | undefined) {
    this.reqParentSelected = req;
  }

  public removeReqParent() {
    this.reqParentSelected = undefined;
  }

  get fcCode() {
    return this.fg?.get('fcCode');
  }

  get fcTitle() {
    return this.fg?.get('fcTitle');
  }

  get fcDesc() {
    return this.fg?.get('fcDesc');
  }
}
