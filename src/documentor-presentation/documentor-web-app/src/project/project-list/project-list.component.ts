import { Component, OnInit } from '@angular/core';
import { ProjectService } from '../project.service';
import { DependencyMappingService } from '../../services/dependency.mapping.service';
import { IRepositoryProject } from '../../../../../documentor-core/domain/services/irepository-project';

@Component({
  selector: 'app-project-list',
  imports: [],
  providers: [ProjectService],
  templateUrl: './project-list.component.html',
  styleUrl: './project-list.component.css'
})
export class ProjectListComponent implements OnInit
{
  constructor(projectService: ProjectService)
  {
    projectService.test();
  }

  ngOnInit(): void {
    
  }
}
