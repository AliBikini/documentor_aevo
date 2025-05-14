import { Body, Controller, Get, Inject, Post, UseGuards, Request, Logger, UnauthorizedException, Param, NotFoundException, ConflictException } from '@nestjs/common';
import { TDocplate, TDtoCommandoReq } from '../../../../documentor-core/documentor-core';
import { AuthGuardIsValidLogin } from 'src/authenticator/auth.guards';
import { TextCommandoService, TCommandoMapping } from './text.commando.service';
import { TDtoTextCommando } from '../../../../documentor-core/domain/dtos/injector';
import { IDocplateService } from 'src/docplate-data/idocplate.service';

@UseGuards(AuthGuardIsValidLogin)
@Controller('textCommando')
export class TextCommandoController 
{
  constructor(private readonly textCommandoService: TextCommandoService) 
  {
  }

  @Post('req')
  async getCommandoReq(@Body() data: TDtoCommandoReq) : Promise<TDtoTextCommando>
  {
    const commandoId = `reqs${data.idReq}${data.field}`;
    const commandoMappings = await this.textCommandoService.getCommandoMappings();
    const commandoMapping: TCommandoMapping | undefined = this.textCommandoService.getCommandoMappingByCommandoId(commandoId, commandoMappings);

    if (!commandoMapping)
    {
      Logger.warn("Could not find commando mapping with commandoId: " + commandoId);
      throw new NotFoundException("Could not find commando mapping");
    }

    const commandoIdFull: string = this.textCommandoService.getCharsCommandoOpen() + commandoMapping.commando.commandoId + this.textCommandoService.getCharsCommandoClose();

    const dtoTextCommando: TDtoTextCommando = {
      commandoId: commandoMapping.commando.commandoId,
      commandoPath: commandoMapping.commando.commandoPath,
      commandoIdFull: commandoIdFull
    };

    return dtoTextCommando;
  }

  @Get(':idCommando')
  async getCommandoById(@Request() req: any, @Param('idCommando') idCommando: string) : Promise<TDtoTextCommando>
  {
    const commandoMappings = await this.textCommandoService.getCommandoMappings();
    const commandoMapping: TCommandoMapping | undefined = this.textCommandoService.getCommandoMappingByCommandoId(idCommando, commandoMappings);

    if (!commandoMapping)
    {
      Logger.warn("Could not find commando mapping with idCommando: " + idCommando);
      throw new NotFoundException("Could not find commando mapping with idCommando");
    }

    const commandoIdFull: string = this.textCommandoService.getCharsCommandoOpen() + commandoMapping.commando.commandoId + this.textCommandoService.getCharsCommandoClose();

    const dtoTextCommando: TDtoTextCommando = {
      commandoId: commandoMapping.commando.commandoId,
      commandoPath: commandoMapping.commando.commandoPath,
      commandoIdFull: commandoIdFull
    };

    return dtoTextCommando;
  }
}
