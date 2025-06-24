import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProjectService } from '../../../services/project.service';
import { TProject } from '../../../../../../documentor-core/documentor-core';
import { NgIf } from '@angular/common';
import { ProjectDetailBarComponent } from '../project-detail-bar/project-detail-bar.component';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-project-detail',
  providers: [ProjectService],
  imports: [NgIf, ProjectDetailBarComponent],
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.css',
})
export class ProjectDetailComponent implements OnInit {
  private idParam: string | null = null;
  public project: TProject | undefined;

  constructor(
    private projectService: ProjectService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const subParam: Subscription = this.route.paramMap
      .pipe()
      .subscribe((params) => {
        this.idParam = params.get('id');

        if (this.idParam != null) {
          const sub = this.projectService
            .get(this.idParam)
            .subscribe((result: TProject | undefined) => {
              this.project = result;
              sub.unsubscribe();
            });
        }
      });
  }
}
