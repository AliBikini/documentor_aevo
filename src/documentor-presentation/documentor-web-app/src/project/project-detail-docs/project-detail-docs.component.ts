import { Component, Input, OnInit } from '@angular/core';
import { Project, TemplateDoc, TTemplateDoc } from '../../../../../documentor-core/documentor-core';
import { TemplateDocService } from '../../services/template.doc.service';
import { RouterLink } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-project-detail-docs',
  imports: [RouterLink, NgIf, NgFor],
  providers: [TemplateDocService],
  templateUrl: './project-detail-docs.component.html',
  styleUrl: './project-detail-docs.component.css'
})
export class ProjectDetailDocsComponent implements OnInit {
  @Input()
  public project: Project | undefined;
  public docs: TTemplateDoc[];

  constructor(private templateDocService: TemplateDocService)
  {
    this.docs = [];
  }

  ngOnInit(): void {
    if (this.project)
    {
      this.docs = [];

      this.templateDocService.getAll().subscribe((results : TTemplateDoc[]) => {
        results.forEach(element => {
          if (element.idProject == this.project?.id)
          {
            console.log(element);
            this.docs.push(element);
          }
        });
      });
    }
  }
}
