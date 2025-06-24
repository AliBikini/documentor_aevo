import { NgFor, NgIf, NgTemplateOutlet } from '@angular/common';
import { ProjectDetailRequirementsComponent } from './project-detail-requirements.component';
import {
  NgbAccordionModule,
  NgbTooltipModule,
} from '@ng-bootstrap/ng-bootstrap';
import { ReqBrowserComponent } from '../../req-browser/req-browser.component';
import { ClipboardModule } from '@angular/cdk/clipboard';

it('should ...', () => {
  cy.mount(ProjectDetailRequirementsComponent, {
    imports: [
      NgFor,
      NgTemplateOutlet,
      NgIf,
      NgbAccordionModule,
      ReqBrowserComponent,
      NgFor,
      NgTemplateOutlet,
      NgIf,
      ClipboardModule,
      NgbTooltipModule,
    ],
  });
});
