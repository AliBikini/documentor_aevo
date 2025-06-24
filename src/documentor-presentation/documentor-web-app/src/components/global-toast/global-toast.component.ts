import { Component, inject } from '@angular/core';

import { ToastService } from '../../services/toast.service';
import { NgTemplateOutlet } from '@angular/common';
import { NgbToastModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-toasts-container',
  imports: [NgbToastModule, NgTemplateOutlet],
  template: `
    @for (toast of toastService.toastsTemplateRef; track toast) {
    <ngb-toast
      [class]="toast.classname"
      [autohide]="true"
      [delay]="toast.delay || 5000"
      (hidden)="toastService.removeToastTemplateRef(toast)"
    >
      <ng-template [ngTemplateOutlet]="toast.template"></ng-template>
    </ngb-toast>
    } @for (toast of toastService.toasts; track toast) {
    <ngb-toast
      [class]="toast.classname"
      [autohide]="true"
      [delay]="toast.delay || 5000"
      (hidden)="toastService.removeToast(toast)"
    >
      <p>{{ toast.text }}</p>
    </ngb-toast>
    }
  `,
  host: {
    class: 'toast-container position-fixed top-0 end-0 p-3',
    style: 'z-index: 1200',
  },
})
export class GlobalToastComponent {
  toastService = inject(ToastService);
}
