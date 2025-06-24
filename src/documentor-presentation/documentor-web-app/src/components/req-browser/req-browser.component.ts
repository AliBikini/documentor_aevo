import {
  Component,
  inject,
  Input,
  OnDestroy,
  OnInit,
  TemplateRef,
} from '@angular/core';
import {
  TDocplate,
  TProject,
  TRequirement,
} from '../../../../../documentor-core/documentor-core';
import { RequirementService } from '../../services/requirement/requirement.service';
import { TRequirementHierarchy } from '../../services/requirement/req-hierarchy';
import { NgFor, NgIf, NgTemplateOutlet } from '@angular/common';
import { Subscription } from 'rxjs';
import { TDtoTextCommando } from '../../../../../documentor-core/domain/dtos/text-commando';
import { TextCommandoService } from '../../services/text.commando.service';
import { ClipboardModule } from '@angular/cdk/clipboard';
import { Clipboard } from '@angular/cdk/clipboard';
import { ToastService } from '../../services/toast.service';
import { NgbModal, NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';
import { ReqCreateUpdateComponent } from '../project/req-create-update/req-create-update.component';
import { DocplateService } from '../../services/docplate.service';

@Component({
  selector: 'app-req-browser',
  imports: [NgFor, NgTemplateOutlet, NgIf, ClipboardModule, NgbTooltipModule],
  providers: [],
  templateUrl: './req-browser.component.html',
  styleUrl: './req-browser.component.scss',
})
export class ReqBrowserComponent implements OnInit, OnDestroy {
  @Input()
  public project: TProject | undefined;
  public reqs: TRequirement[] = [];
  public reqsHierarchy: TRequirementHierarchy[] | undefined;
  public reqSelected: TRequirement | undefined;
  public docplateEditing: TDocplate | undefined;
  public reqsInDocplate: TRequirement[] | undefined;
  public isLoadingHierarchy: boolean = false;
  public isLoadingReqsAll: boolean = false;

  public commandoCode: TDtoTextCommando | undefined;
  public commandoTitle: TDtoTextCommando | undefined;
  public commandoDescription: TDtoTextCommando | undefined;

  private subCommandoCode: Subscription | undefined;
  private subCommandoTitle: Subscription | undefined;
  private subCommandoDescription: Subscription | undefined;
  private subReqsUpdated: Subscription | undefined;

  private modalService = inject(NgbModal);

  constructor(
    private reqService: RequirementService,
    private docplateService: DocplateService,
    private textCommandoService: TextCommandoService,
    private clipboard: Clipboard,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    if (this.project) {
      this.isLoadingHierarchy = true;

      const sub = this.reqService
        .getAllFromProject(this.project.id)
        .subscribe((result: TRequirement[]) => {
          this.reqs = result;
          this.createHierarchy();
          this.isLoadingHierarchy = false;
          sub.unsubscribe();
        });

      this.subReqsUpdated = this.reqService.reqsUpdated$.subscribe(() => {
        const sub = this.reqService
          .getAllFromProject(this.project!.id)
          .subscribe((result: TRequirement[]) => {
            this.reqs = result;
            this.createHierarchy();
            sub.unsubscribe();
          });
      });

      this.docplateEditing = this.docplateService.getDocplateEditing();

      if (this.docplateEditing != undefined) {
        console.log('id:');
        console.log(this.docplateEditing.id);

        this.isLoadingReqsAll = true;
        this.docplateService
          .getAllRequirementsInDocplate(this.docplateEditing)
          .subscribe((result) => {
            this.isLoadingReqsAll = false;
            this.reqsInDocplate = result;
            console.log(this.reqsInDocplate);
          });
      }
    }
  }

  ngOnDestroy(): void {
    this.clearSubsAndCommandos();
  }

  private createHierarchy() {
    this.reqsHierarchy = this.reqService.getHierarchy(this.reqs);
  }

  private clearSubsAndCommandos() {
    this.clearCommandos();
    this.clearSubs();
  }

  private clearCommandos() {
    this.commandoCode = undefined;
    this.commandoTitle = undefined;
    this.commandoDescription = undefined;
  }

  private clearSubs() {
    if (this.subCommandoCode) {
      this.subCommandoCode.unsubscribe();
      this.subCommandoCode = undefined;
    }

    if (this.subCommandoTitle) {
      this.subCommandoTitle.unsubscribe();
      this.subCommandoTitle = undefined;
    }

    if (this.subCommandoDescription) {
      this.subCommandoDescription.unsubscribe();
      this.subCommandoDescription = undefined;
    }

    if (this.subReqsUpdated) {
      this.subReqsUpdated.unsubscribe();
      this.subReqsUpdated = undefined;
    }
  }

  public selectReq(req: TRequirement | undefined) {
    this.clearCommandos();

    this.reqSelected = req;

    if (!this.reqSelected) {
      return;
    }

    this.subCommandoCode = this.textCommandoService
      .getCommandoReq({ idReq: req!.id, field: 'code' })
      .subscribe((result: TDtoTextCommando | undefined) => {
        if (result) {
          this.commandoCode = result;
        }

        this.subCommandoCode?.unsubscribe();
        this.subCommandoCode = undefined;
      });

    console.log(req);

    this.subCommandoTitle = this.textCommandoService
      .getCommandoReq({ idReq: req!.id, field: 'title' })
      .subscribe((result: TDtoTextCommando | undefined) => {
        if (result) {
          this.commandoTitle = result;
        }

        this.subCommandoTitle?.unsubscribe();
        this.subCommandoTitle = undefined;
      });

    this.subCommandoDescription = this.textCommandoService
      .getCommandoReq({ idReq: req!.id, field: 'description' })
      .subscribe((result: TDtoTextCommando | undefined) => {
        if (result) {
          this.commandoDescription = result;
        }

        this.subCommandoDescription?.unsubscribe();
        this.subCommandoDescription = undefined;
      });
  }

  copyToClipboard(text: string, template: TemplateRef<any>) {
    this.clipboard.copy(text);
    this.toastService.showToastTemplateRef({
      template: template,
      classname: 'bg-info border border-info',
    });
  }

  public openModalCreateEditReq(req?: TRequirement) {
    const modalRef = this.modalService.open(ReqCreateUpdateComponent);
    modalRef.componentInstance.reqToEdit = req;
    modalRef.componentInstance.project = this.project;
  }

  public isReqInDocplate(req: TRequirement): boolean {
    if (this.reqsInDocplate) {
      for (let index = 0; index < this.reqsInDocplate.length; index++) {
        const element = this.reqsInDocplate[index];

        if (element.id == req.id) {
          return true;
        }
      }
    }

    return false;
  }
}
