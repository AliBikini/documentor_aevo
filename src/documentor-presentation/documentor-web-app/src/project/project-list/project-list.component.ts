import { Component, OnInit } from '@angular/core';
import { ProjectService } from '../../services/project.service';
import { DependencyMappingService } from '../../services/dependency.mapping.service';
import { IRepositoryProject } from '../../../../../documentor-core/domain/services/irepository-project';
import { TProject } from '../../../../../documentor-core/documentor-core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-project-list',
  imports: [CommonModule, RouterLink],
  providers: [ProjectService],
  templateUrl: './project-list.component.html',
  styleUrl: './project-list.component.css'
})
export class ProjectListComponent implements OnInit
{
  private projectService: ProjectService;
  projects: TProject[] | null = null;
  private sub: Subscription | undefined;

  constructor(projectService: ProjectService)
  {
    this.projectService = projectService;
  }

  ngOnInit(): void {
    this.sub = this.projectService.getAll().subscribe((result: TProject[]) => {
      this.projects = result;
    });
  }
}
