import {
  Component,
  inject,
  Input,
  OnInit,
  signal,
  TemplateRef,
  WritableSignal,
} from '@angular/core';
import {
  ModalDismissReasons,
  NgbActiveModal,
  NgbModal,
} from '@ng-bootstrap/ng-bootstrap';
import {
  GlobalModalService,
  TGlobalModalItem,
} from '../../../services/global.modal.service';
import { NgIf } from '@angular/common';

@Component({
  selector: 'ngbd-modal-content',
  imports: [NgIf],
  standalone: true,
  styleUrl: './global-modal.component.scss',
  template: `
    <div class="modal-header">
      <h4 class="modal-title">{{ title }}</h4>
      <button
        type="button"
        class="btn-close"
        aria-label="Close"
        (click)="activeModal.dismiss('close')"
      ></button>
    </div>
    <div class="modal-body">
      <p>{{ text }}</p>
    </div>
    <div class="modal-footer">
      <button
        *ngIf="modalType == 'confirmation'"
        type="button"
        class="btn btn-outline-primary"
        (click)="activeModal.close('ok')"
      >
        OK
      </button>
      <button
        *ngIf="modalType == 'confirmation'"
        type="button"
        class="btn btn-outline-secondary"
        (click)="activeModal.close('cancel')"
      >
        Annuleer
      </button>
      <button
        *ngIf="modalType == 'info'"
        type="button"
        class="btn btn-outline-secondary"
        (click)="activeModal.close('close')"
      >
        Sluit
      </button>
    </div>
  `,
  styles: `
  .modal-warning .modal-content{
    background-color: orange;
  }
  `,
})
export class NgbdModalContent {
  activeModal = inject(NgbActiveModal);

  @Input() title: string | undefined;
  @Input() text: string | undefined;
  @Input() modalType: string | undefined;
}

@Component({
  selector: 'app-global-modal',
  imports: [],
  templateUrl: './global-modal.component.html',
  styleUrl: './global-modal.component.scss',
})
export class GlobalModalComponent implements OnInit {
  private modalService = inject(NgbModal);

  constructor(private globalModalService: GlobalModalService) {}

  ngOnInit(): void {
    this.globalModalService.openModalItem$.subscribe(
      (item: TGlobalModalItem) => {
        this.openGlobalModalItem(item);
      }
    );
  }

  private openGlobalModalItem(item: TGlobalModalItem) {
    const backdrop: boolean | 'static' | undefined =
      item.modalType == 'confirmation' ? 'static' : undefined;

    const modal = this.modalService.open(NgbdModalContent, {
      windowClass: 'modal-warning',
      backdrop: backdrop,
    });

    modal.componentInstance.title = item.title;
    modal.componentInstance.text = item.text;
    modal.componentInstance.modalType = item.modalType;

    modal.result.then(
      (result) => {
        this.globalModalService.emitModalCloseEvent(result);
      },
      (reason) => {}
    );
  }
}
