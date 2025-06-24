import { Component, inject, Input, OnInit, TemplateRef } from '@angular/core';
import {
  TDocplate,
  TDocplateData,
  TDocplateRevision,
  TDocplateRevisionUpdate,
} from '../../../../../../../documentor-core/documentor-core';
import { NgFor, NgIf } from '@angular/common';
import { GlobalModalService } from '../../../../services/global.modal.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { RevisionCreateUpdateComponent } from '../revision-createUpdate/revision-createUpdate.component';
import { GeneratorService } from '../../../../services/generator.service';
import { DocplateService } from '../../../../services/docplate.service';
import { ToastService } from '../../../../services/toast.service';
import { RevisionType } from '../../../../../../../documentor-core/domain/entities/enums';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-revision-browser',
  imports: [NgIf, NgFor, RevisionCreateUpdateComponent],
  templateUrl: './revision-browser.component.html',
  styleUrl: './revision-browser.component.scss',
})
export class RevisionBrowserComponent implements OnInit {
  @Input()
  public docplate: TDocplate | undefined;
  private modalService = inject(NgbModal);

  public isLoadingDownload: boolean = false;
  public idRevDownloading: string = '';

  private subs: Subscription[] = [];

  constructor(
    private docplateService: DocplateService,
    private globalModalService: GlobalModalService,
    private generatorService: GeneratorService,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    if (this.docplate) {
    }
  }

  public toggleIsRevisionIncluded(revision: TDocplateRevision, event: any) {
    revision.isIncluded = event.target.checked;
    console.log(revision.isIncluded);
    revision.date.toLocaleDateString();

    const revisionUpdate: TDocplateRevisionUpdate = {
      code: revision.code,
      description: revision.description,
      revisionType: revision.revisionType,
      idRevision: revision.id,
      idDocplate: this.docplate!.id,
      isIncluded: revision.isIncluded,
    };

    const sub = this.docplateService
      .updateDocplateRevision(revisionUpdate)
      .subscribe((result: TDocplateRevision) => {
        this.toastService.showToast({ text: 'Revisie Geüpdate' });
        sub.unsubscribe();
      });
  }

  public download(revision: TDocplateRevision) {
    // for (let index = 0; index < this.docplate!.revisions.length; index++)
    // {
    //   const revision = this.docplate!.revisions[index];

    //   if (revision.id == revisionId)
    //   {
    //     if (this.isDocplateDataContainsRevisionTable(revision.docplateData))
    //     {
    //       this.openModalRevisionSelector();
    //       return;
    //     }
    //   }
    // }

    this.isLoadingDownload = true;
    this.idRevDownloading = revision.id;

    const sub = this.generatorService
      .downloadDocx({ docplate: this.docplate!, revision: revision })
      .subscribe((result) => {
        this.isLoadingDownload = false;
        sub.unsubscribe();
      });
  }

  public openModalCreateRevision() {
    if (this.docplateService.getIsUnappliedChanges()) {
      this.doUnappliedChangesModal();
      return;
    }

    if (this.docplateService.getIsUnsavedChanges()) {
      this.doUnsavedChangesModal();
      return;
    }

    const modalRef = this.modalService.open(RevisionCreateUpdateComponent, {
      ariaLabelledBy: 'modal-basic-title',
      centered: true,
      size: 'xl',
    });
    modalRef.componentInstance.docplate = this.docplate;

    const subModal = modalRef.hidden.subscribe(() => {
      subModal.unsubscribe();
      const sub = this.docplateService
        .get(this.docplate!.id)
        .subscribe((result) => {
          this.docplate = result;
          this.docplateService.getDocplateEditing()!.revisions =
            result.revisions;
          sub.unsubscribe();
        });
    });
  }

  public openModalEditRevision(revision: TDocplateRevision) {
    const modalRef = this.modalService.open(RevisionCreateUpdateComponent, {
      ariaLabelledBy: 'modal-basic-title',
      centered: true,
      size: 'xl',
    });
    modalRef.componentInstance.revisionToEdit = revision;
    modalRef.componentInstance.docplate = this.docplate;

    const subModal = modalRef.hidden.subscribe(() => {
      subModal.unsubscribe();
      const sub = this.docplateService
        .get(this.docplate!.id)
        .subscribe((result) => {
          this.docplate = result;
          this.docplateService.getDocplateEditing()!.revisions =
            result.revisions;
          sub.unsubscribe();
        });
    });
  }

  private doUnappliedChangesModal() {
    this.globalModalService.openModal({
      title: 'Niet toegepaste wijzigingen',
      text: 'Één of meerdere modules hebben niet toegepaste wijzigingen. Pas de wijzigingen toe of annuleer ze.',
      modalType: 'info',
    });
  }

  private doUnsavedChangesModal() {
    this.globalModalService.openModal({
      title: 'Niet opgeslagen wijzigingen',
      text: 'Één of meerdere modules hebben niet opgeslagen wijzigingen. Sla de docplate op om een revisie aan te maken.',
      modalType: 'info',
    });
  }

  public getDateString(revision: TDocplateRevision): string {
    return new Date(revision.date).toLocaleDateString();
  }

  public getTypeString(revision: TDocplateRevision): string {
    if (revision.revisionType == RevisionType.concept) {
      return 'Concept';
    }

    if (revision.revisionType == RevisionType.definitive) {
      return 'Definitief';
    }

    return '?';
  }
}
