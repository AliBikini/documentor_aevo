import { afterRender, Component, ElementRef, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DocplateService } from '../../services/docplate.service';
import { TDocplate } from '../../../../../documentor-core/documentor-core';
import { NgClass, NgFor, NgIf } from '@angular/common';
import { DocEditorBarComponent } from '../doc-editor-bar/doc-editor-bar.component';
import { DocModuleComponent } from '../doc-modules/doc-module/doc-module/doc-module.component';

@Component({
  selector: 'app-doc-editor',
  imports: [NgIf, DocEditorBarComponent, NgClass, NgFor, DocModuleComponent],
  providers: [DocplateService],
  templateUrl: './doc-editor.component.html',
  styleUrl: './doc-editor.component.css'
})
export class DocEditorComponent implements OnInit {
  private idParam: string | null = null;
  public doc: TDocplate | undefined;
  public isShowOffcanvas: boolean = false;

  constructor(private templateDocService: DocplateService, private route: ActivatedRoute)
  {}

  ngOnInit(): void 
  {
    this.route.paramMap.pipe().subscribe((params) => {
      this.idParam = params.get('id');

      if (this.idParam != undefined)
      {
        this.templateDocService.get(this.idParam).subscribe((result : TDocplate | undefined) => {
          console.log('hode:');
          console.log(result);
          this.doc = result;
        });
      }
    });
  }

  public toggleOffcanvas(): void
  {
    console.log("did it");
    this.isShowOffcanvas = !this.isShowOffcanvas;
  }
}
