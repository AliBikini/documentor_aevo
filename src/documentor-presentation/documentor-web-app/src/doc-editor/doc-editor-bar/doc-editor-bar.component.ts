import { Component, Input, OnInit } from '@angular/core';
import { TProject, TTemplate, TTemplateDoc } from '../../../../../documentor-core/documentor-core';
import { NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { ProjectService } from '../../project/project.service';
import { TemplateService } from '../../services/template.service';

@Component({
  selector: 'app-doc-editor-bar',
  imports: [NgIf],
  providers: [ProjectService, TemplateService],
  templateUrl: './doc-editor-bar.component.html',
  styleUrl: './doc-editor-bar.component.css'
})
export class DocEditorBarComponent implements OnInit
{
  @Input()
  public doc: TTemplateDoc | undefined;
  public project: TProject | undefined;
  public template: TTemplate | undefined;
  private subProject: Subscription | undefined;
  private subTemplate: Subscription | undefined;

  constructor(private router: Router, private projectService: ProjectService, private templateService: TemplateService){}

  ngOnInit(): void 
  {
    if (this.doc)
    {
      this.subProject = this.projectService.get(this.doc.idProject).subscribe((result : TProject | undefined) => {
        this.project = result;
        this.subProject?.unsubscribe();
      })

      console.log(this.doc.template.id);

      this.subTemplate = this.templateService.get(this.doc.template.id).subscribe((result: TTemplate | undefined) => {
        this.template = result;
        this.subTemplate?.unsubscribe();
      })
    }
  }

  public goBack()
  {
    this.router.navigate(['/project/' + this.doc?.idProject]);
  }
}
