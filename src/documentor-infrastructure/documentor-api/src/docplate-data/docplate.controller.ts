import {
  Body,
  Controller,
  Delete,
  Get,
  Inject,
  Logger,
  NotFoundException,
  Param,
  Post,
  Put,
  Request,
  UseGuards,
} from '@nestjs/common';
import {
  TDocplateCreate,
  TDocplate,
  TTemplate,
  TDocplateCreateBasedOnTemplate,
  TDocplateUpdate,
  TDocplateRevisionCreate,
  TDocplateRevision,
  TDtoModuleUidList,
  TDocplateRevisionUpdate,
  TRequirement,
  TDocplateCommando,
} from '../../../../documentor-core/documentor-core';
import { IDocplateService } from './idocplate.service';
import { AuthGuardIsValidLogin } from 'src/authenticator/auth.guards';
import { ITemplateService } from 'src/template-data/itemplate.service';
import { GeneratorService } from 'src/doc-generator/generator.service';
import { TextCommandoService } from 'src/text-commando/text.commando.service';
import { IRequirementService } from 'src/requirement-data/irequirement.service';

@UseGuards(AuthGuardIsValidLogin)
@Controller('docplate')
export class DocplateController {
  constructor(
    @Inject('IDocplateService')
    private readonly docplateService: IDocplateService,
    @Inject('ITemplateService')
    private readonly templateService: ITemplateService,
    private readonly generatorService: GeneratorService,
    private readonly textCommandoService: TextCommandoService,
    @Inject('IRequirementService')
    private readonly requirementService: IRequirementService,
  ) {}

  @Get('')
  async getAllDocplates(): Promise<TDocplate[]> {
    let docplatesAll: TDocplate[] = await this.docplateService.getAll();
    return docplatesAll;
  }

  @Get(':idDocplate')
  async get(
    @Request() req: any,
    @Param('idDocplate') id: string,
  ): Promise<TDocplate> {
    let docplate: TDocplate = await this.docplateService.get(id);
    return docplate;
  }

  @Post()
  async createDocplate(
    @Request() req: any,
    @Body() data: TDocplateCreate,
  ): Promise<TDocplate> {
    let docplateNew: TDocplate = await this.docplateService.create(data);
    return docplateNew;
  }

  @Post('/template')
  async createDocplateBasedOnTemplate(
    @Request() req: any,
    @Body() data: TDocplateCreateBasedOnTemplate,
  ): Promise<TDocplate> {
    let docplateNew: TDocplate =
      await this.docplateService.createBasedOnTemplate(data);
    return docplateNew;
  }

  @Put(':idDocplate')
  async updateDocplate(
    @Request() req: any,
    @Param('idDocplate') id: string,
    @Body() data: TDocplateUpdate,
  ): Promise<TDocplate> {
    let docplateUpdated: TDocplate = await this.docplateService.update(
      id,
      data,
    );
    return docplateUpdated;
  }

  @Post(':idDocplate/revision')
  async createRevision(
    @Request() req: any,
    @Param('idDocplate') idDocplate: string,
    @Body() data: TDocplateRevisionCreate,
  ): Promise<TDocplateRevision> {
    data.idDocplate = idDocplate;
    let docplateUpdated: TDocplateRevision =
      await this.docplateService.revisionCreate(data);
    return docplateUpdated;
  }

  @Put(':idDocplate/revision/:idRevision')
  async updateRevision(
    @Request() req: any,
    @Param('idDocplate') idDocplate: string,
    @Param('idRevision') idRevision: string,
    @Body() data: TDocplateRevisionUpdate,
  ): Promise<TDocplateRevision> {
    let docplateUpdated: TDocplateRevision =
      await this.docplateService.revisionUpdate(data);
    return docplateUpdated;
  }

  @Delete(':idDocplate/revision/:idRevision')
  async deleteRevision(
    @Request() req: any,
    @Param('idDocplate') idDocplate: string,
    @Param('idRevision') idRevision: string,
  ): Promise<boolean> {
    let isRevisionDeleted: boolean = await this.docplateService.revisionDelete({
      idDocplate,
      idRevision,
    });
    return isRevisionDeleted;
  }

  @Delete(':idDocplate')
  async deleteDocplate(
    @Request() req: any,
    @Param('idDocplate') idDocplate: string,
  ): Promise<boolean> {
    const result = await this.docplateService.delete(idDocplate);
    return result;
  }

  @Get('req/:idReq')
  async getAllContainingReq(
    @Request() req: any,
    @Param('idReq') idReq: string,
  ): Promise<TDocplate[]> {
    const reqResult: TRequirement | undefined =
      await this.requirementService.get(idReq);

    if (!reqResult) {
      throw new NotFoundException('Could not find requirement');
    }

    const reqsAll = await this.requirementService.getAllFromProject(
      reqResult.project.id,
    );
    const docplatesAll = await this.docplateService.getAll();

    const docplatesProject: TDocplate[] = [];

    for (let index = 0; index < docplatesAll.length; index++) {
      const element = docplatesAll[index];

      if (element.idProject == reqResult.project.id) {
        docplatesProject.push(element);
      }
    }

    const docplatesContainingReq: TDocplate[] = [];

    for (let index = 0; index < docplatesProject.length; index++) {
      const docplateInProject = docplatesProject[index];
      const reqsInDocplate: TRequirement[] = await this.getAllReqsInDocplate(
        docplateInProject,
        reqsAll,
      );

      for (let iReq = 0; iReq < reqsInDocplate.length; iReq++) {
        const req = reqsInDocplate[iReq];

        if (req.id == reqResult.id) {
          docplatesContainingReq.push(docplateInProject);
        }
      }
    }

    return docplatesContainingReq;
  }

  @Get(':idDocplate/reqs')
  async getAllReqsInDocplateRequest(
    @Request() req: any,
    @Param('idDocplate') idDocplate: string,
  ): Promise<TRequirement[]> {
    const docplateResult = await this.docplateService.get(idDocplate);

    if (!docplateResult) {
      throw new NotFoundException('Could not find docplate');
    }

    const reqsAll = await this.requirementService.getAllFromProject(
      docplateResult.idProject,
    );

    return await this.getAllReqsInDocplate(docplateResult, reqsAll);
  }

  private async getAllReqsInDocplate(
    docplate: TDocplate,
    reqsAll: TRequirement[],
  ): Promise<TRequirement[]> {
    const generatorJob = await this.generatorService.createJob({
      docplate: docplate,
    });
    const docplateCommandosReq: TDocplateCommando[] = [];

    for (
      let index = 0;
      index < generatorJob.getGeneratorModules().length;
      index++
    ) {
      const generatorModule = generatorJob.getGeneratorModules()[index];
      const docplateCommandos = generatorModule.getCommandosInModule();

      for (
        let iCommando = 0;
        iCommando < docplateCommandos.length;
        iCommando++
      ) {
        const docplateCommando = docplateCommandos[iCommando];

        if (docplateCommando.commandoPath.length >= 2) {
          if (docplateCommando.commandoPath[1] == 'req') {
            docplateCommandosReq.push(docplateCommando);
          }
        }
      }
    }

    const reqsInDoc: TRequirement[] = [];

    for (let index = 0; index < docplateCommandosReq.length; index++) {
      const docplateCommandoReq = docplateCommandosReq[index];

      let req: TRequirement | undefined = undefined;

      for (let iReqsAll = 0; iReqsAll < reqsAll.length; iReqsAll++) {
        const element = reqsAll[iReqsAll];

        if (element.id == docplateCommandoReq.commandoPath[2]) {
          req = element;
          break;
        }
      }

      if (req) {
        reqsInDoc.push(req);
      }
    }

    return reqsInDoc;
  }
}
