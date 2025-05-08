import { Component, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TProject, TDocplate, TDocplateCreate, TDocplateCreateBasedOnTemplate } from '../../../../../documentor-core/documentor-core';
import { DocplateService } from '../../services/docplate.service';
import { RouterLink } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';
import { TemplateService } from '../../services/template.service';
import { lastValueFrom, Subscription } from 'rxjs';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-project-detail-docs',
  imports: [RouterLink, NgIf, NgFor],
  providers: [DocplateService],
  templateUrl: './project-detail-docs.component.html',
  styleUrl: './project-detail-docs.component.css'
})
export class ProjectDetailDocsComponent implements OnInit, OnDestroy {
  @Input()
  public project: TProject | undefined;
  public docs: TDocplate[];

  private subs: Subscription[] = [];

  constructor(private docplateService: DocplateService, private templateService: TemplateService, private toastService: ToastService)
  {
    this.docs = [];
  }

  ngOnInit(): void {
    if (this.project)
    {
      this.getAllDocs();
    }
  }

  ngOnDestroy(): void {
    for (let index = 0; index < this.subs.length; index++) 
    {
      const element = this.subs[index];
      element.unsubscribe();
    }

    this.subs = [];
  }

  private getAllDocs()
  {
    this.docs = [];

    const sub = this.docplateService.getAll().subscribe((results : TDocplate[]) => {
      results.forEach(element => {
        if (element.idProject == this.project?.id)
        {
          console.log(element);
          this.docs.push(element);
        }
      });

      sub.unsubscribe();
    });

    this.subs.push(sub);
  }

  public async createSDD()
  {
    const docplate: TDocplateCreateBasedOnTemplate = {
      idProject: this.project!.id,
      idTemplate: '681a10650a9d5d1a026802da',
      name: 'SDD',
      metaData: {
        title: 'Test Document'
      }
    }

    this.docplateService.createDocplateBasedOnTemplate(docplate).subscribe((result) => {
        this.getAllDocs();
        this.toastService.showToast({ text: 'Document aangemaakt' });
    });
  }

  public async createBlank()
  {
    const docplate: TDocplateCreate = {
      idProject: this.project!.id,
      idTemplate: undefined,
      name: 'Blanke document',
      docplateData: 
      {
        docplateModules: [],
        metaData: {
          title: 'Blanke document'
        }
      }
    }

    this.docplateService.createDocplate(docplate).subscribe((result) => {
        this.getAllDocs();
        this.toastService.showToast({ text: 'Document aangemaakt' });
    });
  }

  public async deleteDoc(docplate: TDocplate)
  {
    this.docplateService.deleteDocplate(docplate.id).subscribe(async (result) => {
      if (result)
      {
        this.getAllDocs();
        this.toastService.showToast({text: 'Document verwijderd'});
      }
    });
  }
}
