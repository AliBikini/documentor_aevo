import { Component, Input, OnInit } from '@angular/core';
import { TProject, TDocplate } from '../../../../../documentor-core/documentor-core';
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
  public project: TProject | undefined;
  public docs: TDocplate[];

  constructor(private templateDocService: TemplateDocService)
  {
    this.docs = [];
  }

  ngOnInit(): void {
    if (this.project)
    {
      this.docs = [];

      this.templateDocService.getAll().subscribe((results : TDocplate[]) => {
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
