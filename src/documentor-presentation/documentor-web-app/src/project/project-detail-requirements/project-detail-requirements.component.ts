import { Component, Input, OnInit } from '@angular/core';
import { TProject, TRequirement } from '../../../../../documentor-core/documentor-core';
import { RequirementService } from '../../services/requirement/requirement.service';
import { NgFor, NgIf, NgTemplateOutlet } from '@angular/common';
import { TRequirementHierarchy } from '../../services/requirement/req-hierarchy';
import { NgbAccordionDirective, NgbAccordionModule } from '@ng-bootstrap/ng-bootstrap';
import { ReqBrowserComponent } from '../../req-browser/req-browser.component';

@Component({
  selector: 'app-project-detail-requirements',
  imports: [NgFor, NgTemplateOutlet, NgIf, NgbAccordionModule, ReqBrowserComponent],
  providers: [ RequirementService, NgbAccordionDirective ],
  templateUrl: './project-detail-requirements.component.html',
  styleUrl: './project-detail-requirements.component.css'
})
export class ProjectDetailRequirementsComponent implements OnInit {
  @Input()
  public project: TProject | undefined;
  public reqs: TRequirement[] = [];
  public reqsHierarchy: TRequirementHierarchy[] | undefined;

  constructor(private reqService: RequirementService) 
  {}

  ngOnInit(): void 
  {
    if (this.project)
    {
      const sub = this.reqService.getAllFromProject(this.project.id).subscribe((result: TRequirement[]) => {
        this.reqs = result;
        this.createHierarchy();
        sub.unsubscribe();
      });
    }
  }

  private createHierarchy()
  {
    this.reqsHierarchy = this.reqService.getHierarchy(this.reqs);
    console.log(this.reqsHierarchy);
  }
}
