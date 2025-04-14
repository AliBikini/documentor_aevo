import { ChangeDetectorRef, Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Editor, NgxEditorModule } from 'ngx-editor';
import { delay, Subscription } from 'rxjs';

@Component({
  selector: 'app-text-area',
  imports: [NgxEditorModule, FormsModule],
  templateUrl: './text-area.component.html',
  styleUrl: './text-area.component.css'
})
export class TextAreaComponent implements OnInit, OnDestroy {
  public editor!: Editor;
  @Input()
  public html: string | undefined = 'Default';

  @Output() 
  public editorContentUpdated = new EventEmitter<TextAreaComponent>();
  @Output() 
  public editorContentUpdatedFocused = new EventEmitter<TextAreaComponent>();

  private subUpdate: Subscription | undefined;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.editor = new Editor({ plugins: [],  });
    this.subUpdate = this.editor.valueChanges.pipe(delay(1)).subscribe((result) => {
      if (this.editor.view.hasFocus())
      {
        this.editorContentUpdatedFocused.emit(this);
      }
      else
      {
        this.editorContentUpdated.emit(this);
      }
    })
  }

  ngOnDestroy(): void {
    this.subUpdate?.unsubscribe();
    this.editor.destroy();
  }

  setContent(content: string)
  {
    this.html = content;
    this.cdr.detectChanges();
  }
  
  getContent(): string
  {
    console.log(this.html);

    if (!this.html)
    {
      return '';
    }

    return this.html;
  }
}
