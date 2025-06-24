import { Routes } from '@angular/router';
import { ProjectListComponent } from '../components/project/project-list/project-list.component';
import { ProjectDetailComponent } from '../components/project/project-detail/project-detail.component';
import { DocEditorComponent } from '../components/doc-editor/doc-editor/doc-editor.component';

export const routes: Routes = [
  {
    path: '',
    component: ProjectListComponent,
  },
  {
    path: 'project',
    component: ProjectListComponent,
  },
  {
    path: 'project/:id',
    component: ProjectDetailComponent,
  },
  {
    path: 'doc-editor/:id',
    component: DocEditorComponent,
  },
];
