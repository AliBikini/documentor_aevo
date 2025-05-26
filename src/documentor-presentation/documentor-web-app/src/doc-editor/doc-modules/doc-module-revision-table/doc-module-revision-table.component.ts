import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';
import { DocModuleComponentBase, DocModuleComponentBaseChangeType, DocModuleComponentDataValue } from '../doc-module-component-base';
import { TDocplate, TDocplateRevision } from '../../../../../../documentor-core/documentor-core';
import { DocplateService } from '../../../services/docplate.service';
import { NgFor, NgIf } from '@angular/common';
import { ToastService } from '../../../services/toast.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-doc-module-revision-table',
  imports: [NgIf, NgFor],
  templateUrl: './doc-module-revision-table.component.html',
  styleUrl: './doc-module-revision-table.component.scss'
})
export class DocModuleRevisionTableComponent extends DocModuleComponentBase implements AfterViewInit, OnDestroy
{
  public docplate: TDocplate | undefined;
  public idsIncluded: string[] = [];
  public dataValueIdsIncluded: DocModuleComponentDataValue | undefined;

  private keyIdsExcluded = 'idsIncluded';

  private subs: Subscription[] = [];

  ngAfterViewInit(): void 
  {
    this.docplate = this._docplateService.getDocplateEditing();

    const revisionIds: string[] = [];

    for (let index = 0; index < this.docplate!.revisions.length; index++) 
    {
      const revision = this.docplate!?.revisions[index];
      revisionIds.push(revision!.id);
    }

    this.dataValueIdsIncluded = this.createDataValue(this.keyIdsExcluded, revisionIds);
    this.idsIncluded = structuredClone(this.dataValueIdsIncluded.getValueDataValue());

    // this._docplateService.docplateEditingRevisionAdded$.subscribe((revision) => {
    //   this.saveNewlyAddedRevisionToThisModuleAndApplyToNewlyRevision(revision);
    // })
  }

  public override ngOnDestroy(): void {
    super.ngOnDestroy();

    for (let index = 0; index < this.subs.length; index++) {
      const element = this.subs[index];
      element.unsubscribe();
    }

    this.subs = [];
  }

  private saveNewlyAddedRevisionToThisModuleAndApplyToNewlyRevision(revision: TDocplateRevision)
  {      
    this.idsIncluded.push(revision.id);
    this.handleApplyChanges();
    this._docplateService.applyDocplateChanges();

    const docplateEditing = this._docplateService.getDocplateEditing();

    for (let index = 0; index < docplateEditing!.revisions.length; index++) 
    {
      const revisionInDocplate = docplateEditing!.revisions[index];
      
      if (revisionInDocplate.id == revision.id)
      {
        this._toastService.showToast({text: 'Yes'});

        console.log('data from docplate:');
        console.log(docplateEditing!.docplateData);

        console.log('data from revision in docplate:');
        console.log(revisionInDocplate.docplateData);

        revisionInDocplate.docplateData = docplateEditing!.docplateData;
      }
    }

    this.subs.push(this._docplateService.saveDocplateChanges().subscribe((result) => {
      this._toastService.showToast({text: 'Test'});
    }));
  }

  protected override handleCancelChanges(): void 
  {
    this.idsIncluded = this.dataValueIdsIncluded?.getValueDataValue();
  }

  protected override handleApplyChanges(): void 
  {
    this.dataValueIdsIncluded?.setValue(this.idsIncluded);
  }

  protected override handleVersionChange(indexVersion: number): void 
  {
    this.idsIncluded = structuredClone(this.dataValueIdsIncluded?.getValue(indexVersion));
  }

  protected override getNameModule(): string 
  {
    return 'Revisie Historie';
  }

  protected override getIsOpenable(): boolean 
  {
    return false;
  }

  public toggleIsIncluded(idRevision: string, event: any)
  {
    if (event.target.checked)
    {
      this.idsIncluded.push(idRevision);
    }
    else
    {
      this.removeIncluded(idRevision);
    }

    console.log(this.idsIncluded);

    this.markUnappliedChanges(DocModuleComponentBaseChangeType.Change);
  }

  public isIncluded(idRevision: string): boolean
  {
    for (let index = 0; index < this.idsIncluded.length; index++) {
      const idIncluded = this.idsIncluded[index];
      
      if (idIncluded == idRevision)
      {
        return true;
      }
    }

    return false;
  }

  public removeIncluded(idRevision: string)
  {
      for (let index = 0; index < this.idsIncluded.length; index++) 
      {
        const idIncluded = this.idsIncluded[index];
        
        if (idIncluded == idRevision)
        {
          this.idsIncluded.splice(index, 1);
        }
      }
  }
}
