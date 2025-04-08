import { Injectable } from "@angular/core";
import { Observable, Subject } from "rxjs";

export type TGlobalModalItem =
{
    title: string;
    text: string;
    modalType: 'info' | 'confirmation';
}

@Injectable({ providedIn: 'root' })
export class GlobalModalService
{
    private openModalItemSubject: Subject<TGlobalModalItem> = new Subject();
    public openModalItem$: Observable<TGlobalModalItem> = this.openModalItemSubject.asObservable();

    private modalCloseSubject: Subject<any> = new Subject();
    public modalClose$: Observable<any> = this.modalCloseSubject.asObservable();

    public openModal(item: TGlobalModalItem)
    {
        this.openModalItemSubject.next(item);
    }

    public emitModalCloseEvent(closeResult: any)
    {
        this.modalCloseSubject.next(closeResult);
    }
}