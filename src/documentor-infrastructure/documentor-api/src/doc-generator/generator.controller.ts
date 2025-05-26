import {
  Request,
  Body,
  Controller,
  Get,
  Post,
  Param,
  UseGuards,
  Inject,
  NotFoundException,
  ConflictException,
  Logger,
  Res,
  StreamableFile,
} from '@nestjs/common';
import {
  TDocplate,
  TDocplateGenerate,
  TDocplateRevision,
} from '../../../../documentor-core/documentor-core';
import { GeneratorService } from './generator.service';
import { AuthGuardIsValidLogin } from 'src/authenticator/auth.guards';
import { IDocplateService } from 'src/docplate-data/idocplate.service';
import { createReadStream } from 'fs';
import { Response } from 'express';
const { convertDocxToPdf } = require('docx-pdf-converter');

@Controller('generator')
export class GeneratorController {
  constructor(
    private readonly generatorService: GeneratorService,
    @Inject('IDocplateService') private docplateService: IDocplateService,
  ) {}

  @Post('docx')
  async generateDocx(
    @Request() req: Request,
    @Res({ passthrough: true }) res: Response,
    @Body('docplateGenerate') docplateGenerate: TDocplateGenerate,
  ) {
    //res.set({type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'})
    const file: Buffer =
      await this.generatorService.createDoc(docplateGenerate);

    return new StreamableFile(file, {
      //type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    });
  }

  @Post('pdf')
  async generatePdf(
    @Request() req: Request,
    @Res({ passthrough: true }) res: Response,
    @Body('docplateGenerate') docplateGenerate: TDocplateGenerate,
  ) {
    //res.set({type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'})

    const file: Buffer =
      await this.generatorService.createDoc(docplateGenerate);
    const filePdf = await convertDocxToPdf(file, 'input.docx');

    return new StreamableFile(filePdf.buffer, {
      //type: 'application/pdf'
    });
  }

  // @Get(":idDocplate/:idRevision/docx")
  // async generatePersistedDOCX(@Request() req: any, @Res({ passthrough: true }) res: Response, @Param('idDocplate') idDocplate: string, @Param('idRevision') idRevision: string) {
  //     const docplate: TDocplate = await this.docplateService.get(idDocplate);

  //     if (docplate == undefined)
  //     {
  //       throw new NotFoundException('Could not find docplate with given id');
  //     }

  //     let revisionToGenerate: TDocplateRevision | undefined = undefined;

  //     for (let index = 0; index < docplate.revisions.length; index++)
  //     {
  //       const revision = docplate.revisions[index];

  //       if (revision.id == idRevision)
  //       {
  //         revisionToGenerate = revision;
  //         break;
  //       }
  //     }

  //     if (revisionToGenerate == undefined)
  //     {
  //       throw new NotFoundException('Could not find revision within docplate to generate');
  //     }

  //     //res.set({type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'})

  //     const file: Buffer = await this.generatorService.createDoc(revisionToGenerate.docplateData, docplate);

  //     return new StreamableFile(file, {
  //       //type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  //     })
  // }

  //   @Get(":idDocplate/:idRevision/pdf")
  // async generatePersistedPDF(@Request() req: any, @Res({ passthrough: true }) res: Response, @Param('idDocplate') idDocplate: string, @Param('idRevision') idRevision: string) {
  //     const docplate: TDocplate = await this.docplateService.get(idDocplate);

  //     if (docplate == undefined)
  //     {
  //       throw new NotFoundException('Could not find docplate with given id');
  //     }

  //     let revisionToGenerate: TDocplateRevision | undefined = undefined;

  //     for (let index = 0; index < docplate.revisions.length; index++)
  //     {
  //       const revision = docplate.revisions[index];

  //       if (revision.id == idRevision)
  //       {
  //         revisionToGenerate = revision;
  //         break;
  //       }
  //     }

  //     if (revisionToGenerate == undefined)
  //     {
  //       throw new NotFoundException('Could not find revision within docplate to generate');
  //     }

  //     //res.set({type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'})

  //     const file: Buffer = await this.generatorService.createDoc(revisionToGenerate.docplateData, docplate);
  //     const filePdf = await convertDocxToPdf(file, 'input.docx')

  //     return new StreamableFile(filePdf.buffer, {
  //       //type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  //     })
  // }
}
