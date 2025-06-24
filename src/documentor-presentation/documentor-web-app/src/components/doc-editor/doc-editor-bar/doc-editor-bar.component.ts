import {
  AfterViewInit,
  Component,
  inject,
  Input,
  OnDestroy,
  OnInit,
  TemplateRef,
} from '@angular/core';
import {
  TProject,
  TTemplate,
  TDocplate,
  TDocplateUpdate,
  TDocplateModule,
} from '../../../../../../documentor-core/documentor-core';
import { NgClass, NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { ProjectService } from '../../../services/project.service';
import { TemplateService } from '../../../services/template.service';
import { DocplateService } from '../../../services/docplate.service';
import { GeneratorService } from '../../../services/generator.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { PdfViewerModule } from 'ng2-pdf-viewer';
import { GlobalModalService } from '../../../services/global.modal.service';
import { ReqBrowserComponent } from '../../req-browser/req-browser.component';
import { RevisionBrowserComponent } from '../revision/revision-browser/revision-browser.component';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-doc-editor-bar',
  imports: [
    NgIf,
    NgClass,
    PdfViewerModule,
    ReqBrowserComponent,
    RevisionBrowserComponent,
  ],
  providers: [ProjectService, TemplateService, GeneratorService],
  templateUrl: './doc-editor-bar.component.html',
  styleUrl: './doc-editor-bar.component.css',
})
export class DocEditorBarComponent implements OnInit, AfterViewInit, OnDestroy {
  @Input()
  public doc: TDocplate | undefined;
  public project: TProject | undefined;
  public template: TTemplate | undefined;
  public pdfSrc: string = '';
  public isUnsavedChanges: boolean = false;

  private modalService = inject(NgbModal);

  public isLoadingDownloadPreview: boolean = false;
  public isLoadingSaveDocplate: boolean = false;

  private subs: Subscription[] = [];

  constructor(
    private router: Router,
    private projectService: ProjectService,
    private templateService: TemplateService,
    private docplateService: DocplateService,
    private generatorService: GeneratorService,
    private globalModalService: GlobalModalService,
    private toastService: ToastService
  ) {}

  ngOnDestroy(): void {
    for (let index = 0; index < this.subs.length; index++) {
      const element = this.subs[index];
      element.unsubscribe();
    }

    this.subs = [];
  }

  ngAfterViewInit(): void {
    if (this.doc) {
      this.subs.push(
        this.projectService
          .get(this.doc.idProject)
          .subscribe((result: TProject | undefined) => {
            this.project = result;
          })
      );

      if (this.doc.idTemplate != undefined) {
        this.subs.push(
          this.templateService
            .get(this.doc.idTemplate)
            .subscribe((result: TTemplate | undefined) => {
              this.template = result;
            })
        );
      }

      this.subs.push(
        this.docplateService.previewCurrent$.subscribe(
          (blob: Blob | undefined) => {
            if (blob) {
              const objectUrl = URL.createObjectURL(blob);
              this.pdfSrc = objectUrl;
            } else {
              this.pdfSrc = '';
            }
          }
        )
      );

      this.subs.push(
        this.docplateService.isDocplateUnsavedChanges$.subscribe((result) => {
          this.isUnsavedChanges = result;
        })
      );
    }
  }

  ngOnInit(): void {}

  public redoDocplate(): void {}

  public resetDocplate(): void {
    window.location.reload();
    //this.router.navigate(['doc-editor/' + this.doc?.id]);
    //this.docplateService.setDocplateEditing(this.doc);
  }

  public saveDocplate(): void {
    this.docplateService.applyDocplateChanges();
    this.docplateService.saveDocplateChanges().subscribe((result) => {
      if (result != undefined) {
        this.toastService.showToast({ text: 'Docplate is opgeslagen' });
      } else {
        this.toastService.showToast({
          text: 'Er is iets mis gegaan met het opslaan van de docplate!',
          classname: 'bg-danger',
        });
      }
    });
  }

  public goBack() {
    if (this.docplateService.getIsUnappliedChanges()) {
      this.doUnsavedChangesModal();
      return;
    }

    if (this.docplateService.getIsEdited()) {
      this.globalModalService.openModal({
        title: 'Niet opgeslagen wijzigingen',
        text: 'Er zijn niet opgeslagen wijzigingen. Als je de pagina verlaat zullen ze verloren gaan. \n Weet je het zeker?',
        modalType: 'confirmation',
      });
      const sub = this.globalModalService.modalClose$.subscribe((result) => {
        sub.unsubscribe();

        if (result == 'ok') {
          this.navigateBack();
        }
      });
      return;
    }

    this.navigateBack();
  }

  private navigateBack() {
    this.router.navigate(['/project/' + this.doc?.idProject]);
  }

  public downloadDocument() {
    if (this.docplateService.getIsUnappliedChanges()) {
      this.doUnsavedChangesModal();
      return;
    }

    const docplate = this.docplateService.getDocplatePreview();

    this.isLoadingDownloadPreview = true;

    this.generatorService.downloadDocx({ docplate: docplate }).subscribe(() => {
      this.isLoadingDownloadPreview = false;
    });
  }

  public createPreview() {
    if (this.docplateService.getIsUnappliedChanges()) {
      this.doUnsavedChangesModal();
      return;
    }

    this.pdfSrc = '';
    this.docplateService.createPreview(this.doc!);
  }

  public collapseAllModules() {}

  public openModal(content: TemplateRef<any>) {
    this.modalService.open(content, {
      ariaLabelledBy: 'modal-basic-title',
      centered: true,
      size: 'xl',
    });
  }

  private doUnsavedChangesModal() {
    this.globalModalService.openModal({
      title: 'Niet toegepaste wijzigingen',
      text: 'Één of meerdere modules hebben niet toegepaste wijzigingen. Pas de wijzigingen toe of annuleer ze.',
      modalType: 'info',
    });
  }
}
