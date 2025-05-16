import { Component, inject, Input, OnInit, TemplateRef } from '@angular/core';
import { TDocplate } from '../../../../../../documentor-core/documentor-core';
import { NgFor, NgIf } from '@angular/common';
import { GlobalModalService } from '../../../services/global.modal.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { RevisionCreateComponent } from '../revision-create/revision-create.component';
import { GeneratorService } from '../../../services/generator.service';

@Component({
  selector: 'app-revision-browser',
  imports: [NgIf, NgFor, RevisionCreateComponent],
  templateUrl: './revision-browser.component.html',
  styleUrl: './revision-browser.component.scss'
})
export class RevisionBrowserComponent implements OnInit
{
  @Input()
  public docplate: TDocplate | undefined;
  private modalService = inject(NgbModal);

  constructor(private globalModalService: GlobalModalService, private generatorService: GeneratorService)
  {}

  ngOnInit(): void 
  {
    if (this.docplate)
    {

    }
  }

  public download(revisionId: string)
  {
    this.generatorService.downloadPersistedDocx(this.docplate!.id, revisionId);
  }

  public openModal(content: TemplateRef<any>)
  {
    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title', centered: true, size: 'xl' });
  }
}
