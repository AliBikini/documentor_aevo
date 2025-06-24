import { Component, Input, OnInit } from '@angular/core';
import { TProject } from '../../../../../../documentor-core/documentor-core';
import { NgClass, NgIf } from '@angular/common';
import { ProjectDetailRequirementsComponent } from '../project-detail-requirements/project-detail-requirements.component';
import { ProjectDetailDocsComponent } from '../project-detail-docs/project-detail-docs.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-project-detail-bar',
  imports: [
    NgIf,
    NgClass,
    ProjectDetailRequirementsComponent,
    ProjectDetailDocsComponent,
    RouterLink,
  ],
  templateUrl: './project-detail-bar.component.html',
  styleUrl: './project-detail-bar.component.css',
})
export class ProjectDetailBarComponent implements OnInit {
  @Input()
  project: TProject | undefined;

  indexTab: number = 0;

  ngOnInit(): void {
    this.indexTab = 0;
  }

  selectTab(indexTab: number) {
    this.indexTab = indexTab;
  }

  navigateToProjects() {}
}
