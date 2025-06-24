import { Component, inject, Input, OnInit } from '@angular/core';
import {
  TProject,
  TRequirement,
} from '../../../../../../documentor-core/documentor-core';
import { RequirementService } from '../../../services/requirement/requirement.service';
import { NgFor, NgIf, NgTemplateOutlet } from '@angular/common';
import { TRequirementHierarchy } from '../../../services/requirement/req-hierarchy';
import {
  NgbAccordionDirective,
  NgbAccordionModule,
  NgbActiveModal,
  NgbModal,
  NgbModalRef,
} from '@ng-bootstrap/ng-bootstrap';
import { ReqBrowserComponent } from '../../req-browser/req-browser.component';
import { ReqCreateUpdateComponent } from '../req-create-update/req-create-update.component';

@Component({
  selector: 'app-project-detail-requirements',
  imports: [
    NgFor,
    NgTemplateOutlet,
    NgIf,
    NgbAccordionModule,
    ReqBrowserComponent,
  ],
  providers: [NgbAccordionDirective],
  templateUrl: './project-detail-requirements.component.html',
  styleUrl: './project-detail-requirements.component.css',
})
export class ProjectDetailRequirementsComponent implements OnInit {
  @Input()
  public project: TProject | undefined;
  public reqs: TRequirement[] = [];
  public reqsHierarchy: TRequirementHierarchy[] | undefined;

  private modalService = inject(NgbModal);

  constructor(private reqService: RequirementService) {}

  ngOnInit(): void {
    if (this.project) {
      const sub = this.reqService
        .getAllFromProject(this.project.id)
        .subscribe((result: TRequirement[]) => {
          this.reqs = result;
          this.createHierarchy();
          sub.unsubscribe();
        });
    }
  }

  private createHierarchy() {
    this.reqsHierarchy = this.reqService.getHierarchy(this.reqs);
  }

  public openModalCreateEditReq(req?: TRequirement) {
    const modalRef = this.modalService.open(ReqCreateUpdateComponent);
    modalRef.componentInstance.reqToEdit = req;
    modalRef.componentInstance.project = this.project;
  }
}
