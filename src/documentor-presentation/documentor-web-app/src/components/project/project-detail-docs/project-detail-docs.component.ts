import {
  Component,
  inject,
  Input,
  OnDestroy,
  OnInit,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import {
  TProject,
  TDocplate,
  TDocplateCreate,
  TDocplateCreateBasedOnTemplate,
  TTemplate,
} from '../../../../../../documentor-core/documentor-core';
import { DocplateService } from '../../../services/docplate.service';
import { RouterLink } from '@angular/router';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { TemplateService } from '../../../services/template.service';
import { lastValueFrom, Subscription } from 'rxjs';
import { ToastService } from '../../../services/toast.service';
import {
  NgbActiveModal,
  NgbModal,
  NgbModalModule,
  NgbModalRef,
} from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-project-detail-docs',
  imports: [RouterLink, NgIf, NgFor, NgbModalModule, AsyncPipe],
  providers: [DocplateService],
  templateUrl: './project-detail-docs.component.html',
  styleUrl: './project-detail-docs.component.css',
})
export class ProjectDetailDocsComponent implements OnInit, OnDestroy {
  @Input()
  public project: TProject | undefined;
  public docs: TDocplate[];
  public docToDelete: TDocplate | undefined;
  public templatesAll: TTemplate[] | undefined;

  private subs: Subscription[] = [];

  private modalService = inject(NgbModal);

  public isDeleteDocLoading: boolean = false;

  public isLoadingDocs: boolean = false;
  public isLoadingTemplates: boolean = false;

  constructor(
    private docplateService: DocplateService,
    private templateService: TemplateService,
    private toastService: ToastService
  ) {
    this.docs = [];
  }

  ngOnInit(): void {
    if (this.project) {
      this.getAllDocs();

      this.isLoadingTemplates = true;

      const sub = this.templateService.getAll().subscribe((result) => {
        this.templatesAll = result;
        this.isLoadingTemplates = false;
        sub.unsubscribe();
      });
    }
  }

  ngOnDestroy(): void {
    for (let index = 0; index < this.subs.length; index++) {
      const element = this.subs[index];
      element.unsubscribe();
    }

    this.subs = [];
  }

  private getAllDocs() {
    this.docs = [];
    this.isLoadingDocs = true;

    const sub = this.docplateService
      .getAll()
      .subscribe((results: TDocplate[]) => {
        results.forEach((element) => {
          if (element.idProject == this.project?.id) {
            this.docs.push(element);
          }
        });

        this.isLoadingDocs = false;
        sub.unsubscribe();
      });

    this.subs.push(sub);
  }

  public async createBasedOnTemplate(template: TTemplate) {
    const docplate: TDocplateCreateBasedOnTemplate = {
      idProject: this.project!.id,
      idTemplate: template.id,
      name: template.name,
      metaData: {
        title: 'Test Document',
      },
    };

    const sub = this.docplateService
      .createDocplateBasedOnTemplate(docplate)
      .subscribe((result) => {
        this.getAllDocs();
        this.toastService.showToast({ text: 'Document aangemaakt' });
        sub.unsubscribe();
      });
  }

  public async createBlank() {
    const docplate: TDocplateCreate = {
      idProject: this.project!.id,
      idTemplate: undefined,
      name: 'Blanke document',
      docplateData: {
        docplateModules: [],
        metaData: {
          title: 'Blanke document',
        },
      },
    };

    const sub = this.docplateService
      .createDocplate(docplate)
      .subscribe((result) => {
        this.getAllDocs();
        this.toastService.showToast({ text: 'Document aangemaakt' });
        sub.unsubscribe();
      });
  }

  public deleteDocModal(docplate: TDocplate, templateRef: TemplateRef<any>) {
    this.docToDelete = docplate;
    this.modalService.open(templateRef);
  }

  public async deleteDoc(docplate: TDocplate) {
    this.isDeleteDocLoading = true;

    const sub = this.docplateService
      .deleteDocplate(docplate.id)
      .subscribe(async (result) => {
        if (result) {
          this.getAllDocs();
          this.toastService.showToast({ text: 'Document verwijderd' });
        } else {
          this.toastService.showToast({
            text: 'Er is iets mis gegaan met het verwijderen van de docplate',
            classname: 'bg-danger',
          });
        }

        this.isDeleteDocLoading = false;
        this.modalService.dismissAll();
        sub.unsubscribe();
      });
  }

  public getTemplate(idTemplate: string): TTemplate | undefined {
    if (!this.templatesAll) {
      return undefined;
    }

    for (let index = 0; index < this.templatesAll.length; index++) {
      const element = this.templatesAll[index];

      if (element.id == idTemplate) {
        return element;
      }
    }

    return undefined;
  }
}
