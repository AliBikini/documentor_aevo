import { Component, Inject, OnInit } from '@angular/core';
import { ProjectService } from '../../services/project.service';
import { DependencyMappingService } from '../../services/dependency.mapping.service';
import { IRepositoryProject } from '../../../../../documentor-core/domain/services/irepository-project';
import {
  TProject,
  TUserLogin,
} from '../../../../../documentor-core/documentor-core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { RouterLink } from '@angular/router';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-project-list',
  imports: [CommonModule, RouterLink],
  providers: [ProjectService, UserService],
  templateUrl: './project-list.component.html',
  styleUrl: './project-list.component.css',
})
export class ProjectListComponent implements OnInit {
  projects: TProject[] | null = null;
  private sub: Subscription | undefined;

  constructor(
    private projectService: ProjectService,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.sub = this.projectService.getAll().subscribe((result: TProject[]) => {
      this.sub!.unsubscribe();
      this.projects = result;
    });
  }

  public loginAli() {
    this.login({ email: 'ali@mail.com', password: 'aliPassword' });
  }

  public loginPietje() {
    this.login({ email: 'pietje@mail.com', password: 'pietjePassword' });
  }

  private login(login: TUserLogin) {
    const sub = this.userService.login(login).subscribe((result) => {
      sub.unsubscribe();
    });
  }

  public logout() {
    this.userService.logout();
  }
}
