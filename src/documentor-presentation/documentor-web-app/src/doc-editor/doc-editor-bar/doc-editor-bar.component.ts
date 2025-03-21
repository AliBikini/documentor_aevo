import { AfterViewInit, Component, Input, OnInit } from '@angular/core';
import { TProject, TTemplate, TDocplate, TDocplateUpdate, TDocplateModule } from '../../../../../documentor-core/documentor-core';
import { NgClass, NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { ProjectService } from '../../project/project.service';
import { TemplateService } from '../../services/template.service';
import { DocplateService } from '../../services/docplate.service';
import { GeneratorService } from '../../services/generator.service';

@Component({
  selector: 'app-doc-editor-bar',
  imports: [NgIf, NgClass],
  providers: [ProjectService, TemplateService, GeneratorService],
  templateUrl: './doc-editor-bar.component.html',
  styleUrl: './doc-editor-bar.component.css'
})
export class DocEditorBarComponent implements OnInit, AfterViewInit
{
  @Input()
  public doc: TDocplate | undefined;
  public project: TProject | undefined;
  public template: TTemplate | undefined;
  private subProject: Subscription | undefined;
  private subTemplate: Subscription | undefined;
  public docplateModuleSnapshots: TDocplateModule[][] = [];

  constructor(private router: Router, private projectService: ProjectService, private templateService: TemplateService, private docplateService: DocplateService, private generatorService: GeneratorService)
  {
  }

  ngAfterViewInit(): void {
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

      this.docplateModuleSnapshots = this.docplateService.getSnapshots();
    }
  }

  ngOnInit(): void 
  {

  }

  public undoDocplate(): void
  {
    this.docplateService.goBackOneSnapshot();
  }

  public redoDocplate(): void
  {

  }

  public saveDocplate() : void
  {
    this.docplateService.saveDocplateEditing();
  }

  public goBack()
  {
    this.router.navigate(['/project/' + this.doc?.idProject]);
  }

  public createPreview()
  {
    this.generatorService.downloadDocplate(this.doc!);
  }

  public collapseAllModules()
  {
    
  }
}
