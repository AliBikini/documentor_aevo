import { afterRender, AfterViewInit, Component, ElementRef, inject, Input, OnInit, signal, TemplateRef, WritableSignal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DocplateService } from '../../services/docplate.service';
import { TDocplate, TDocplateModule, TModule } from '../../../../../documentor-core/documentor-core';
import { NgClass, NgFor, NgIf } from '@angular/common';
import { DocEditorBarComponent } from '../doc-editor-bar/doc-editor-bar.component';
import { DocModuleComponent } from '../doc-modules/doc-module/doc-module.component';
import { MatSlideToggleModule } from '@angular/material/slide-toggle'
import {CdkDragDrop, CdkDropList, CdkDrag, moveItemInArray, DragDropModule, CdkDragHandle} from '@angular/cdk/drag-drop';
import {MatButtonModule} from '@angular/material/button'
import { ModalDismissReasons, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ModuleService } from '../../services/module.service';

@Component({
  selector: 'app-doc-editor',
  imports: [NgIf, DocEditorBarComponent, NgClass, NgFor, DocModuleComponent, DragDropModule, CdkDrag, CdkDropList, CdkDragHandle],
  providers: [],
  templateUrl: './doc-editor.component.html',
  styleUrl: './doc-editor.component.css'
})
export class DocEditorComponent implements OnInit {
  private idParam: string | null = null;
  @Input()
  public doc: TDocplate | undefined;
  public isShowOffcanvas: boolean = false;

  private modalService = inject(NgbModal);
  closeResult: WritableSignal<string> = signal('');

  constructor(private docplateService: DocplateService, private moduleService: ModuleService, private route: ActivatedRoute)
  {
  }

  ngOnInit(): void 
  {
    this.route.paramMap.pipe().subscribe((params) => {
      this.idParam = params.get('id');

      if (this.idParam != undefined)
      {
        this.docplateService.get(this.idParam).subscribe((result : TDocplate | undefined) => {
          if (result)
          {
            //this.sortDocModules(result.docplateData.docplateModules);
            this.docplateService.setDocplateEditing(result);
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
    this.docplateService.saveSnapshotCurrent();

    console.log(structuredClone(this.doc));
    console.log(structuredClone(this.docplateService.getDocplateEditing()));

    const docplateModuleTemp = this.doc!.docplateData.docplateModules[event.previousIndex]!;
    this.doc!.docplateData.docplateModules[event.previousIndex] = this.doc!.docplateData.docplateModules[event.currentIndex]!;
    this.doc!.docplateData.docplateModules[event.currentIndex] = docplateModuleTemp;

    console.log(structuredClone(this.doc));
    console.log(structuredClone(this.docplateService.getDocplateEditing()));
  }

  public toggleOffcanvas(): void
  {
    console.log("did it");
    this.isShowOffcanvas = !this.isShowOffcanvas;
  }

  open(content: TemplateRef<any>)
  {
    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title', centered: true }).result.then(
			(result) => {
				this.closeResult.set(`Closed with: ${result}`);
			},
			(reason) => {
				this.closeResult.set(`Dismissed ${this.getDismissReason(reason)}`);
			},
		);
  }

  private getDismissReason(reason: any): string {
		switch (reason) {
			case ModalDismissReasons.ESC:
				return 'by pressing ESC';
			case ModalDismissReasons.BACKDROP_CLICK:
				return 'by clicking on a backdrop';
			default:
				return `with: ${reason}`;
		}
	}

  public addModule(uidModule: string)
  {
    return this.moduleService.getAll().subscribe((result) => {
        let moduleFound: TModule | undefined = undefined;

        for (let index = 0; index < result.length; index++) {
            const module: TModule = result[index];
            
            if (module.uid == uidModule)
            {
                moduleFound = module;
                break;
            }
        }

        if (moduleFound)
        {
            this.docplateService.getDocplateEditing()?.docplateData.docplateModules.push(
                {
                    idModule: moduleFound.id,
                    children: [],
                    indexPosition: 0,
                    moduleData: {
                        values: []
                    },
                    moduleTemplateData: undefined
                }
            )
        }
    });
  }
}
