import { afterRender, AfterViewInit, Component, ElementRef, inject, Input, OnDestroy, OnInit, signal, TemplateRef, WritableSignal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DocplateService } from '../../services/docplate.service';
import { TDocplate, TDocplateModule, TModule } from '../../../../../documentor-core/documentor-core';
import { AsyncPipe, NgClass, NgFor, NgIf, NgTemplateOutlet } from '@angular/common';
import { DocEditorBarComponent } from '../doc-editor-bar/doc-editor-bar.component';
import { DocModuleComponent } from '../doc-modules/doc-module/doc-module.component';
import { MatSlideToggleModule } from '@angular/material/slide-toggle'
import {CdkDragDrop, CdkDropList, CdkDrag, moveItemInArray, DragDropModule, CdkDragHandle} from '@angular/cdk/drag-drop';
import {MatButtonModule} from '@angular/material/button'
import { ModalDismissReasons, NgbAccordionBody, NgbAccordionModule, NgbModal, NgbOffcanvas } from '@ng-bootstrap/ng-bootstrap';
import { ModuleService } from '../../services/module.service';
import { lastValueFrom, Observable, Subscription } from 'rxjs';
import { DocplateModuleEditor } from '../docplate.module.editor';
import { TDocModuleEditorHierarchy } from './doc-editor-module-hierarchy';
import { PdfViewerModule } from 'ng2-pdf-viewer';

@Component({
  selector: 'app-doc-editor',
  imports: [NgIf, NgTemplateOutlet, DocEditorBarComponent, NgClass, NgFor, DocModuleComponent, DragDropModule, CdkDrag, CdkDropList, CdkDragHandle, NgbAccordionModule, AsyncPipe, PdfViewerModule],
  providers: [],
  templateUrl: './doc-editor.component.html',
  styleUrl: './doc-editor.component.css'
})
export class DocEditorComponent implements OnInit, OnDestroy {
  private idParam: string | null = null;
  @Input()
  public doc: TDocplate | undefined;

  public docModulesEditorAll: DocplateModuleEditor[] | undefined;
  public docModulesEditorToShow: DocplateModuleEditor[] | undefined;
  public docModuleEditorCurrent: DocplateModuleEditor | undefined;
  public docModulesHierarchy: TDocModuleEditorHierarchy[] | undefined;
  public isShowOffcanvas: boolean = false;

  public pathModules: string = '';

  private modalService = inject(NgbModal);
  closeResult: WritableSignal<string> = signal('');

  private offcanvasService = inject(NgbOffcanvas);

  private subs: Subscription[] = [];

  constructor(private docplateService: DocplateService, private moduleService: ModuleService, private route: ActivatedRoute)
  {
  }

  ngOnInit(): void 
  {
    this.subs = [];

    const subParamMap = this.route.paramMap.pipe().subscribe((params) => {
      this.idParam = params.get('id');

      if (this.idParam != undefined)
      {
        const subGet = this.docplateService.get(this.idParam).subscribe((result : TDocplate | undefined) => {
          if (result)
          {
            this.doc = result;

            const subDocModulesEditor = this.docplateService.docModulesEditor$.subscribe((docModulesEditor: DocplateModuleEditor[] | undefined) => {
              this.docModulesEditorAll = docModulesEditor;
              console.log( 'hiero:');
              console.log(docModulesEditor!.length);

              if (this.docModulesEditorAll)
              {
                this.docModulesEditorAll = this.getSortedDocModulesEditor(this.docModulesEditorAll);
              }

              this.updateDocModulesToShow();
              this.createDocModuleHierarchy();
            });

            const subDocplateEditingEdited = this.docplateService.docplateEditingEdited$.subscribe((docplate: TDocplate) => {
              this.updateDocModulesToShow();
            });

            const subDocModuleEditorCurrent = this.docplateService.docModuleEditorCurrent$.subscribe((docModuleEditor: DocplateModuleEditor | undefined) => {
              this.docModuleEditorCurrent = docModuleEditor;
              this.updateDocModulesToShow();
            });

            this.subs.push(subDocModulesEditor);
            this.subs.push(subDocplateEditingEdited);
            this.subs.push(subDocModuleEditorCurrent);

            this.docplateService.setDocplateEditing(result);
          }
        });

        this.subs.push(subGet);
      }
    });

    this.subs.push(subParamMap);
  }

  ngOnDestroy(): void {
    this.docplateService.setDocplateEditing(undefined);
    this.docModuleEditorCurrent = undefined;
    this.docModulesEditorAll = [];
    this.docModulesEditorToShow = [];
    this.docModulesHierarchy = undefined;

    for (let index = 0; index < this.subs.length; index++) {
      const sub = this.subs[index];
      sub.unsubscribe();
    }
  }

  private createDocModuleHierarchy()
  {
    if (!this.docModulesEditorAll)
    {
      return;
    }

    const docModulesHierarchyBase: TDocModuleEditorHierarchy[] = [];

    for (let index = 0; index < this.docModulesEditorAll!.length; index++) {
      const element = this.docModulesEditorAll![index];
      
      if (!element.docplateModuleEditorParent)
      {
        docModulesHierarchyBase.push({
          docModuleEditor: element,
          children: []
        });
      }
    }

    for (let index = 0; index < docModulesHierarchyBase.length; index++) {
      const element = docModulesHierarchyBase[index];
      this.fillChildren(element);
    }

    console.log(docModulesHierarchyBase);
    this.docModulesHierarchy = docModulesHierarchyBase;
  }

  private fillChildren(docModuleHierarchy: TDocModuleEditorHierarchy)
  {
    const docModulesHierarchy: TDocModuleEditorHierarchy[] = [];

    for (let index = 0; index < this.docModulesEditorAll!.length; index++) {
      const element = this.docModulesEditorAll![index];
      
      if (!element.docplateModuleEditorParent)
      {
        continue;
      }

      if (element.docplateModuleEditorParent!.docplateModule.uid == docModuleHierarchy.docModuleEditor.docplateModule.uid)
      {
        const docModuleHierarchyNew: TDocModuleEditorHierarchy = { docModuleEditor: element, children: [] };
        docModuleHierarchy.children.push(docModuleHierarchyNew);
        docModulesHierarchy.push(docModuleHierarchyNew);
        this.fillChildren(docModuleHierarchyNew);
      }
    }

    return docModulesHierarchy;
  }

  private async updateDocModulesPath()
  {
    if (!this.docModuleEditorCurrent)
    {
      this.pathModules = ''
      return;
    }

    let docModuleCurrent: DocplateModuleEditor | undefined = this.docModuleEditorCurrent;
    let path: string = '';

    while (docModuleCurrent)
    {
      path += '/';
      path += docModuleCurrent.module.name;

      docModuleCurrent = docModuleCurrent.docplateModuleEditorParent;
    }
    
    this.pathModules = path;
  }

  private updateDocModulesToShow()
  {
    let docModules: DocplateModuleEditor[];

    if (this.docModuleEditorCurrent)
    {
      console.log('parent:');
      console.log(this.docModuleEditorCurrent);
      docModules = this.docplateService.getDocModulesWithParent(this.docModuleEditorCurrent);
      console.log(docModules);
    }
    else
    {
      docModules = this.docplateService.getDocModulesWithParent(undefined);
    }

    this.docModulesEditorToShow = this.getSortedDocModulesEditor(docModules);
    this.updateDocModulesPath();
  }

  private getSortedDocModulesEditor(docModules: DocplateModuleEditor[]) : DocplateModuleEditor[]
  {
    const docModulesEditorSorted: DocplateModuleEditor[] = [];

    for (let index = 0; index < docModules.length; index++) {
      docModulesEditorSorted.push(docModules[index]);
    }

    let isSorted = false;

    while (!isSorted)
    {
      isSorted = true;

      for (let i = 0; i < docModulesEditorSorted.length; i++) {
        if (i + 1 >= docModulesEditorSorted.length)
        {
          break;
        }
  
        if (docModulesEditorSorted[i + 1].docplateModule.position < docModulesEditorSorted[i].docplateModule.position)
        {
          const docModuleTemp = docModulesEditorSorted[i];
          docModulesEditorSorted[i] = docModulesEditorSorted[i + 1];
          docModulesEditorSorted[i + 1] = docModuleTemp;
          isSorted = false;
        }
      }
    }

    return docModulesEditorSorted;
  }

  drop(event: CdkDragDrop<string[]>) {
    this.docplateService.saveSnapshotCurrent();

    moveItemInArray(this.docModulesEditorToShow!, event.previousIndex, event.currentIndex);
    const indexesNonSortedDone: number[] = [];

    const docModulesNonSorted: DocplateModuleEditor[] = this.docplateService.getDocModulesWithParent(this.docModuleEditorCurrent);

    for (let index = 0; index < this.docModulesEditorToShow!.length; index++) {
      const element = this.docModulesEditorToShow![index];

      let indexNonSorted = -1;

      for (let index2 = 0; index2 < docModulesNonSorted!.length; index2++) {
        const elementNonSortedLoop = docModulesNonSorted![index2];

        if (indexesNonSortedDone.includes(index2))
        {
          continue;
        }

        if (elementNonSortedLoop.docplateModule.position == element.docplateModule.position)
        {
          indexNonSorted = index2;
          break;
        }
      }

      if (indexNonSorted == -1)
      {
        console.error("Could not find non sorted docModule with index " + element.docplateModule.position);
        continue;
      }

      docModulesNonSorted![indexNonSorted].docplateModule.position = index;
      indexesNonSortedDone.push(indexNonSorted);
    }

    this.docplateService.emitDocModulesEditor();
  }

  public openOffcanvas(content: TemplateRef<any>): void
  {
		this.offcanvasService.open(content, { ariaLabelledBy: 'offcanvas-basic-title' }).result.then(
			(result) => {
				this.closeResult.set(`Closed with: ${result}`);
			},
			(reason) => {
				this.closeResult.set(`Dismissed ${this.getDismissReason(reason)}`);
			},
		);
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
            let positionHighest = -1;
            let uidHighest = -1;

            this.docModulesEditorToShow!.forEach(element => {
              if (element.docplateModule.position > positionHighest)
              {
                positionHighest = element.docplateModule.position;
              }
            });

            this.doc!.docplateData.docplateModules.forEach(element => {
              if (element.uid > uidHighest)
              {
                uidHighest = element.uid;
              }
            });

            this.docplateService.saveSnapshotCurrent();

            const docplateModuleNew: TDocplateModule = {
              uid: uidHighest + 1,
              uidParent: this.docModuleEditorCurrent?.docplateModule.uid,
              idModule: moduleFound.id,
              position: positionHighest + 1,
              moduleData: {
                  values: []
              },
              moduleTemplateData: undefined
            }

            this.docplateService.getDocplateEditing()!.docplateData.docplateModules.push(docplateModuleNew);
            this.docplateService.createAndAddDocModuleEditor(docplateModuleNew);

            this.updateDocModulesToShow();
        }
    });
  }

  public goToParent()
  {
    if (this.docModuleEditorCurrent)
    {
      this.docplateService.setDocModuleCurrent(this.docModuleEditorCurrent.docplateModule.uidParent);
    }
  }

  public getModule(idModule: string) : Promise<TModule | undefined>
  {
    return lastValueFrom(this.moduleService.get(idModule));
  }

  public setCurrentModule(docModuleEditor: DocplateModuleEditor | undefined)
  {
    this.docplateService.setDocModuleCurrent(docModuleEditor?.docplateModule.uid);
  }
}
