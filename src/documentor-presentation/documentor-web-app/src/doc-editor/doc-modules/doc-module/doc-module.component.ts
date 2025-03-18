import { Component, Input, OnInit } from '@angular/core';
import { TDocplateModule, TModule } from '../../../../../../documentor-core/documentor-core';
import { ModuleService } from '../../../services/module.service';
import { NgIf } from '@angular/common';
import { NgbCollapseModule } from '@ng-bootstrap/ng-bootstrap'
import { DocModuleAlineaComponent } from '../doc-module-alinea/doc-module-alinea.component';
import { CdkDrag, CdkDragHandle } from '@angular/cdk/drag-drop';
import { MatButtonModule } from '@angular/material/button';
import { DocModuleImageComponent } from '../doc-module-image/doc-module-image.component';
import { DocplateService } from '../../../services/docplate.service';

@Component({
  selector: 'app-doc-module',
  providers: [ModuleService],
  imports: [NgIf, NgbCollapseModule, DocModuleAlineaComponent, DocModuleImageComponent, CdkDragHandle, CdkDrag, MatButtonModule],
  templateUrl: './doc-module.component.html',
  styleUrl: './doc-module.component.css'
})
export class DocModuleComponent implements OnInit
{
  @Input()
  public docModule: TDocplateModule | undefined;
  public module: TModule | undefined;

  public isCollapsed: boolean = true;

  constructor(private moduleService: ModuleService, private docplateService: DocplateService)
  {
    console.log(docplateService.getDocplateEditing());
  }

  ngOnInit(): void {
    if (this.docModule)
    {
      this.moduleService.get(this.docModule?.idModule).subscribe((result: TModule | undefined) => {
        this.module = result;
        console.log(this.module);
      })
    }
  }

  public toggleIsCollapsed(): void
  {
    this.isCollapsed = !this.isCollapsed;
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
          break;
        }
      }
    }
  }
}
