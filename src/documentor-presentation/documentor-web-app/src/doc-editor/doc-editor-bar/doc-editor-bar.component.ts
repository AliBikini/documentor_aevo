import { Component, Input, OnInit } from '@angular/core';
import { TProject, TTemplate, TDocplate, TDocplateUpdate } from '../../../../../documentor-core/documentor-core';
import { NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { ProjectService } from '../../project/project.service';
import { TemplateService } from '../../services/template.service';
import { DocplateService } from '../../services/docplate.service';

@Component({
  selector: 'app-doc-editor-bar',
  imports: [NgIf],
  providers: [ProjectService, TemplateService, DocplateService],
  templateUrl: './doc-editor-bar.component.html',
  styleUrl: './doc-editor-bar.component.css'
})
export class DocEditorBarComponent implements OnInit
{
  @Input()
  public doc: TDocplate | undefined;
  public project: TProject | undefined;
  public template: TTemplate | undefined;
  private subProject: Subscription | undefined;
  private subTemplate: Subscription | undefined;

  constructor(private router: Router, private projectService: ProjectService, private templateService: TemplateService, private docplateService: DocplateService){}

  ngOnInit(): void 
  {
    if (this.doc)
    {
      this.subProject = this.projectService.get(this.doc.idProject).subscribe((result : TProject | undefined) => {
        this.project = result;
        this.subProject?.unsubscribe();
      })

      this.subTemplate = this.templateService.get(this.doc.idTemplate).subscribe((result: TTemplate | undefined) => {
        this.template = result;
        this.subTemplate?.unsubscribe();
      })
    }
  }

  public saveDocplate() : void
  {
    if (this.doc)
    {
      const docplateUpdate: TDocplateUpdate = 
      {
        idDocplate: this.doc?.id, 
        name: this.doc?.name, 
        docplateModules: this.doc?.docplateData.docplateModules
      };

      console.log('hier:');
      console.log(this.doc?.docplateData.docplateModules);

      this.docplateService.update(docplateUpdate).subscribe((result: TDocplate | undefined) => {
        if (result == undefined)
        {
          console.log("Error saving docplate");
        }
        else
        {
          console.log("result:");
          console.log(result);
          this.doc = result;
        }
     });
    }
  }

  public goBack()
  {
    this.router.navigate(['/project/' + this.doc?.idProject]);
  }
}
