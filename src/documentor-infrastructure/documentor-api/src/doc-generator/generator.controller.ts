import { Request, Body, Controller, Get, Post, Param, UseGuards, Inject } from '@nestjs/common';
import { TemplateDoc } from '../../../../documentor-core/documentor-core';
import { GeneratorService } from './generator.service';
import { AuthGuardIsValidLogin } from 'src/authenticator/auth.guards';
import { ITemplateDocService } from 'src/template-doc-data/itemplate.doc.service';


@Controller('generator')
export class GeneratorController {
  constructor(private readonly generatorService: GeneratorService, @Inject('ITemplateDocService')private templateDocServiceMemory: ITemplateDocService) {}

  @UseGuards(AuthGuardIsValidLogin)
  @Post(":idTemplateDoc")
  async generateDoc(@Request() req: any, @Param('idTemplateDoc') id: string) {
      const templateDoc: TemplateDoc = await this.templateDocServiceMemory.get(id);

      if (templateDoc === null)
      {
        console.log("Templatedoc is null");
        return;
      }

      this.generatorService.createDoc(templateDoc);
  }
}
