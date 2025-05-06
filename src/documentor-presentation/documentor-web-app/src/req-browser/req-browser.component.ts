import { Component, Input, OnDestroy, OnInit, TemplateRef } from '@angular/core';
import { TProject, TRequirement } from '../../../../documentor-core/documentor-core';
import { RequirementService } from '../services/requirement/requirement.service';
import { TRequirementHierarchy } from '../services/requirement/req-hierarchy';
import { NgFor, NgIf, NgTemplateOutlet } from '@angular/common';
import { Subscription } from 'rxjs';
import { TDtoInjectionCommando } from '../../../../documentor-core/domain/dtos/injector';
import { InjectorService } from '../services/injector.service';
import {ClipboardModule} from '@angular/cdk/clipboard';
import {Clipboard} from '@angular/cdk/clipboard';
import { ToastService } from '../services/toast.service';

@Component({
  selector: 'app-req-browser',
  imports: [NgFor, NgTemplateOutlet, NgIf, ClipboardModule],
  providers: [RequirementService],
  templateUrl: './req-browser.component.html',
  styleUrl: './req-browser.component.scss'
})
export class ReqBrowserComponent implements OnInit, OnDestroy
{
  @Input()
  public project: TProject | undefined;
  public reqs: TRequirement[] = [];
  public reqsHierarchy: TRequirementHierarchy[] | undefined;
  public reqSelected: TRequirement | undefined;

  public commandoCode: TDtoInjectionCommando | undefined;
  public commandoTitle: TDtoInjectionCommando | undefined;
  public commandoDescription: TDtoInjectionCommando | undefined;

  private subCommandoCode: Subscription | undefined;
  private subCommandoTitle: Subscription | undefined;
  private subCommandoDescription: Subscription | undefined;

  constructor(private reqService: RequirementService, private injectorService: InjectorService, private clipboard: Clipboard, private toastService: ToastService) 
  {}

  ngOnInit(): void 
  {
    if (this.project)
    {
      const sub = this.reqService.getAllFromProject(this.project.id).subscribe((result: TRequirement[]) => {
        this.reqs = result;
        this.createHierarchy();
        sub.unsubscribe();
      });
    }
  }

  ngOnDestroy(): void {
    this.clearSubsAndCommandos();
  }

  private createHierarchy()
  {
    this.reqsHierarchy = this.reqService.getHierarchy(this.reqs);
  }

  private clearSubsAndCommandos()
  {
    this.commandoCode = undefined;
    this.commandoTitle = undefined;
    this.commandoDescription = undefined;

    if (this.subCommandoCode)
    {
      this.subCommandoCode.unsubscribe();
      this.subCommandoCode = undefined;
    }

    if (this.subCommandoTitle)
    {
      this.subCommandoTitle.unsubscribe();
      this.subCommandoTitle = undefined;
    }

    if (this.subCommandoDescription)
    {
      this.subCommandoDescription.unsubscribe();
      this.subCommandoDescription = undefined;
    }
  }

  public selectReq(req: TRequirement | undefined)
  {
    this.clearSubsAndCommandos();

    this.reqSelected = req;

    if (!this.reqSelected)
    {
      return;
    }

    this.subCommandoCode = this.injectorService.getCommandoReq({ idReq: req!.id, field: 'code' }).subscribe((result: TDtoInjectionCommando | undefined) => 
    {
      if (result)
      {
        this.commandoCode = result;
      }

      this.subCommandoCode?.unsubscribe();
      this.subCommandoCode = undefined;
    });

    console.log(req);

    this.subCommandoTitle = this.injectorService.getCommandoReq({ idReq: req!.id, field: 'title' }).subscribe((result: TDtoInjectionCommando | undefined) => 
      {
        if (result)
        {
          this.commandoTitle = result;
        }
  
        this.subCommandoTitle?.unsubscribe();
        this.subCommandoTitle = undefined;
      });
      
    this.subCommandoDescription = this.injectorService.getCommandoReq({ idReq: req!.id, field: 'description' }).subscribe((result: TDtoInjectionCommando | undefined) => 
    {
      if (result)
      {
        this.commandoDescription = result;
      }

      this.subCommandoDescription?.unsubscribe();
      this.subCommandoDescription = undefined;
    });
  }

  copyToClipboard(text: string, template: TemplateRef<any>)
  {
    this.clipboard.copy(text);
		this.toastService.showToastTemplateRef({ template: template, classname: 'bg-info border border-info' });
  }
}
