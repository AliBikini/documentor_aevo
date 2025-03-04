import { afterRender, Component, ElementRef, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TemplateDocService } from '../../services/template.doc.service';
import { TemplateDoc, TTemplateDoc } from '../../../../../documentor-core/documentor-core';
import { NgClass, NgIf } from '@angular/common';
import { DocEditorBarComponent } from '../doc-editor-bar/doc-editor-bar.component';

@Component({
  selector: 'app-doc-editor',
  imports: [NgIf, DocEditorBarComponent, NgClass],
  providers: [TemplateDocService],
  templateUrl: './doc-editor.component.html',
  styleUrl: './doc-editor.component.css'
})
export class DocEditorComponent implements OnInit {
  private idParam: string | null = null;
  public doc: TTemplateDoc | undefined;
  public isShowOffcanvas: boolean = false;

  constructor(private templateDocService: TemplateDocService, private route: ActivatedRoute)
  {}

  ngOnInit(): void 
  {
    this.route.paramMap.pipe().subscribe((params) => {
      this.idParam = params.get('id');

      if (this.idParam != undefined)
      {
        this.templateDocService.get(this.idParam).subscribe((result : TTemplateDoc | undefined) => {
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
