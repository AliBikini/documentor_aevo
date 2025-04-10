import { Component, Input } from '@angular/core';
import { TProject, TRequirement } from '../../../../documentor-core/documentor-core';
import { RequirementService } from '../services/requirement/requirement.service';
import { TRequirementHierarchy } from '../services/requirement/req-hierarchy';
import { NgFor, NgIf, NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-req-browser',
  imports: [NgFor, NgTemplateOutlet, NgIf],
  providers: [RequirementService],
  templateUrl: './req-browser.component.html',
  styleUrl: './req-browser.component.scss'
})
export class ReqBrowserComponent {
  @Input()
  public project: TProject | undefined;
  public reqs: TRequirement[] = [];
  public reqsHierarchy: TRequirementHierarchy[] | undefined;
  public reqSelected: TRequirement | undefined;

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
  }

  public selectReq(req: TRequirement | undefined)
  {
    this.reqSelected = req;
  }
}
