import { Request, Body, Controller, Get, Post, Param, UseGuards, Inject, NotFoundException, ConflictException, Logger, Res, StreamableFile} from '@nestjs/common';
import { TDocplate } from '../../../../documentor-core/documentor-core';
import { GeneratorService } from './generator.service';
import { AuthGuardIsValidLogin } from 'src/authenticator/auth.guards';
import { IDocplateService } from 'src/docplate-data/idocplate.service';
import { createReadStream } from 'fs';
import { Response } from 'express';

@UseGuards(AuthGuardIsValidLogin)
@Controller('generator')
export class GeneratorController {
  constructor(private readonly generatorService: GeneratorService, @Inject('IDocplateService')private docplateService: IDocplateService) {}

  @Get(":idDocplate")
  async generateDoc(@Request() req: any, @Res({ passthrough: true }) res: Response, @Param('idDocplate') idDocplate: string) {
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

      const docplate: TDocplate = await this.docplateService.get(idDocplate);

      if (docplate == undefined)
      {
        throw new NotFoundException('Could not find docplate with given id');
      }

      res.set({type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'})

      const file: Buffer = await this.generatorService.createDoc(docplate);

      return new StreamableFile(file, {
        type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      })
  }
}
