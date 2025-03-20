import { Component, Input, OnInit } from '@angular/core';
import { TDocplateModule, TModule } from '../../../../../../documentor-core/documentor-core';
import { ModuleService } from '../../../services/module.service';
import { NgClass, NgIf } from '@angular/common';
import { NgbCollapseModule } from '@ng-bootstrap/ng-bootstrap'
import { DocModuleAlineaComponent } from '../doc-module-alinea/doc-module-alinea.component';
import { CdkDrag, CdkDragHandle } from '@angular/cdk/drag-drop';
import { MatButtonModule } from '@angular/material/button';
import { DocModuleImageComponent } from '../doc-module-image/doc-module-image.component';
import { DocplateService } from '../../../services/docplate.service';
import { IDocModuleComponent } from '../idoc-module';
import { DocModuleParagraphComponent } from '../doc-module-paragraph/doc-module-paragraph.component';

@Component({
  selector: 'app-doc-module',
  providers: [ModuleService],
  imports: [NgIf, NgClass, NgbCollapseModule, CdkDragHandle, CdkDrag, MatButtonModule,
    DocModuleAlineaComponent, 
    DocModuleImageComponent, 
    DocModuleParagraphComponent
  ],
  templateUrl: './doc-module.component.html',
  styleUrl: './doc-module.component.css'
})
export class DocModuleComponent implements OnInit
{
  @Input()
  public docModule: TDocplateModule | undefined;
  public module: TModule | undefined;
  public docModuleComponent: IDocModuleComponent | undefined;

  public isCollapsed: boolean = true;

  constructor(private moduleService: ModuleService, private docplateService: DocplateService)
  {
  }

  ngOnInit(): void {
    if (this.docModule)
    {
      this.moduleService.get(this.docModule?.idModule).subscribe((result: TModule | undefined) => {
        this.module = result;
      })

      this.docplateService.docModuleComponentRegistered$.subscribe((docModuleComponent: IDocModuleComponent) => {
          console.log(docModuleComponent);

          if (docModuleComponent.docModule == this.docModule)
          {
            this.docModuleComponent = docModuleComponent;
            console.log('yessir');
          }
      });
    }
  }

  public toggleIsCollapsed(): void
  {
    this.isCollapsed = !this.isCollapsed;
  }

  public setIsCollapsed(isCollapsed: boolean)
  {
    this.isCollapsed = isCollapsed;
  }

  public deleteThisModule()
  {
    const docplateModules = this.docplateService.getDocplateEditing()?.docplateData.docplateModules;

    if (docplateModules)
    {
      for (let index = 0; index < docplateModules.length; index++) {
        const element = docplateModules[index];
        
        if (element == this.docModule)
        {
          docplateModules.splice(index, 1);
          this.docplateService.emitEdited();
          break;
        }
      }
    }
  }

  public saveChanges()
  {
    this.docModuleComponent?.saveChanges();
  }

  public undoChanges()
  {
    this.docModuleComponent?.undoChanges();
  }
}
