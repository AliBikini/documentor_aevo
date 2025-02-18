import { Component, Input, OnInit } from '@angular/core';
import { Project } from '../../../../../documentor-core/documentor-core';

@Component({
  selector: 'app-project-detail-requirements',
  imports: [],
  templateUrl: './project-detail-requirements.component.html',
  styleUrl: './project-detail-requirements.component.css'
})
export class ProjectDetailRequirementsComponent implements OnInit {
  @Input()
  private project: Project | undefined;

  ngOnInit(): void 
  {
    if (this.project)
    {
      
    }
  }
}
