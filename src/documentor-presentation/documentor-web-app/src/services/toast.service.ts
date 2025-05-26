import { Injectable, TemplateRef } from '@angular/core';

export interface ToastTemplateRef {
  template: TemplateRef<any>;
  classname?: string;
  delay?: number;
}

export interface Toast {
  text: string;
  classname?: string;
  delay?: number;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  toastsTemplateRef: ToastTemplateRef[] = [];
  toasts: Toast[] = [];

  showToastTemplateRef(toastTemplateRef: ToastTemplateRef) {
    this.toastsTemplateRef.push(toastTemplateRef);
  }

  removeToastTemplateRef(toastTemplateRef: ToastTemplateRef) {
    this.toastsTemplateRef = this.toastsTemplateRef.filter(
      (t) => t !== toastTemplateRef
    );
  }

  clearToastsTemplateRef() {
    this.toastsTemplateRef.splice(0, this.toastsTemplateRef.length);
  }

  showToast(toast: Toast) {
    this.toasts.push(toast);
  }

  removeToast(toast: Toast) {
    this.toasts = this.toasts.filter((t) => t !== toast);
  }

  clearToasts() {
    this.toasts.splice(0, this.toasts.length);
  }
}
