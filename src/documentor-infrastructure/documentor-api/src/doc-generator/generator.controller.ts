import { Request, Body, Controller, Get, Post, Param, UseGuards, Inject, NotFoundException, ConflictException, Logger } from '@nestjs/common';
import { TemplateDoc, TemplateDocRevision, TTemplateDoc } from '../../../../documentor-core/documentor-core';
import { GeneratorService } from './generator.service';
import { AuthGuardIsValidLogin } from 'src/authenticator/auth.guards';
import { ITemplateDocService } from 'src/template-doc-data/itemplate.doc.service';
import { ITemplateDocRevisionService } from 'src/template-doc-revision-data/itemplate.doc.revision.service';


@Controller('generator')
export class GeneratorController {
  constructor(private readonly generatorService: GeneratorService, @Inject('ITemplateDocService')private templateDocService: ITemplateDocService, @Inject('ITemplateDocRevisionService')private revisionService: ITemplateDocRevisionService) {}

  @UseGuards(AuthGuardIsValidLogin)
  @Post(":idTemplateDoc")
  async generateDoc(@Request() req: any, @Param('idTemplateDoc') idTemplateDoc: string) {
      // const revision: TemplateDocRevision = await this.revisionService.get(idRevision);

      // if (revision == undefined)
      // {
      //   throw new NotFoundException('Could not find revision with given id');
      // }

      // Logger.debug(revision.templateDoc.id);

      // if (revision.templateDoc == undefined)
      // {
      //   Logger.warn("Revision is not bound to a templatedocument, revisionid: " + revision.id);
      //   throw new ConflictException('Revision is not bound to a templatedocument');
      // }

      const templateDoc: TTemplateDoc = await this.templateDocService.get(idTemplateDoc);

      if (templateDoc == undefined)
      {
        throw new NotFoundException('Could not find templateDoc with given id');
      }

      this.generatorService.createDoc(templateDoc);
  }
}
