import { Request, Body, Controller, Get, Post, Param, UseGuards } from '@nestjs/common';
import { TemplateDoc } from '../../../../documentor-core/documentor-core';
import { GeneratorService } from './generator.service';
import { TemplateDocServiceMemory } from 'src/template-doc-data/template.doc.service';
import { AuthGuardIsValidLogin } from 'src/authenticator/auth.guards';


@Controller('generator')
export class GeneratorController {
  constructor(private readonly generatorService: GeneratorService, private templateDocServiceMemory: TemplateDocServiceMemory) {}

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
