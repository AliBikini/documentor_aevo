import { afterRender, AfterViewInit, Component, ElementRef, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DocplateService } from '../../services/docplate.service';
import { TDocplate, TDocplateModule } from '../../../../../documentor-core/documentor-core';
import { NgClass, NgFor, NgIf } from '@angular/common';
import { DocEditorBarComponent } from '../doc-editor-bar/doc-editor-bar.component';
import { DocModuleComponent } from '../doc-modules/doc-module/doc-module.component';
import { MatSlideToggleModule } from '@angular/material/slide-toggle'
import {CdkDragDrop, CdkDropList, CdkDrag, moveItemInArray, DragDropModule, CdkDragHandle} from '@angular/cdk/drag-drop';
import {MatButtonModule} from '@angular/material/button'

@Component({
  selector: 'app-doc-editor',
  imports: [NgIf, DocEditorBarComponent, NgClass, NgFor, DocModuleComponent, DragDropModule, CdkDrag, CdkDropList, CdkDragHandle],
  providers: [DocplateService],
  templateUrl: './doc-editor.component.html',
  styleUrl: './doc-editor.component.css'
})
export class DocEditorComponent implements OnInit {
  private idParam: string | null = null;
  public doc: TDocplate | undefined;
  public isShowOffcanvas: boolean = false;

  constructor(private docplateService: DocplateService, private route: ActivatedRoute)
  {}

  ngOnInit(): void 
  {
    this.route.paramMap.pipe().subscribe((params) => {
      this.idParam = params.get('id');

      if (this.idParam != undefined)
      {
        this.docplateService.get(this.idParam).subscribe((result : TDocplate | undefined) => {
          console.log('hode:');
          console.log(result);

          if (result)
          {
            //this.sortDocModules(result.docplateData.docplateModules);
            this.doc = result;
          }
        });
      }
    });
  }

  private sortDocModules(docModules: TDocplateModule[])
  {
    let isSorted = false;

    while (!isSorted)
    {
      isSorted = true;

      for (let i = 0; i < docModules.length; i++) {
        if (i + 1 >= docModules.length)
        {
          break;
        }
  
        if (docModules[i + 1].indexPosition < docModules[i].indexPosition)
        {
          const docModuleTemp = docModules[i];
          docModules[i] = docModules[i + 1];
          docModules[i + 1] = docModuleTemp;
          isSorted = false;
        }
      }
    }
  }

  drop(event: CdkDragDrop<string[]>) {
    moveItemInArray(this.doc!.docplateData.docplateModules, event.previousIndex, event.currentIndex);
  }

  public toggleOffcanvas(): void
  {
    console.log("did it");
    this.isShowOffcanvas = !this.isShowOffcanvas;
  }
}
