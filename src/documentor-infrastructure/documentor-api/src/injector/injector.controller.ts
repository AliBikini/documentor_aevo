import { Body, Controller, Get, Inject, Post, UseGuards, Request, Logger, UnauthorizedException, Param, NotFoundException, ConflictException } from '@nestjs/common';
import { TDtoCommandoReq, TModule, TModuleCreate, UserRole } from '../../../../documentor-core/documentor-core';
import { AuthGuardIsValidLogin } from 'src/authenticator/auth.guards';
import { InjectorService, TInjectionMapping } from './injector.service';
import { TDtoInjectionCommando } from '../../../../documentor-core/domain/dtos/injector';

@UseGuards(AuthGuardIsValidLogin)
@Controller('injector')
export class InjectorController 
{
  constructor(private readonly injectorService: InjectorService) {
    this.injectorService.updateInjectionMappings();
  }

  @Post('commando/req')
  async getCommandoReq(@Body() data: TDtoCommandoReq) : Promise<TDtoInjectionCommando>
  {
    const commandoId = `reqs${data.idReq}${data.field}`;
    const injectionMapping: TInjectionMapping | undefined = this.injectorService.getInjectionMappingByCommandoId(commandoId);

    if (!injectionMapping)
    {
      Logger.warn("Could not find injection mapping with commandoId: " + commandoId);
      throw new NotFoundException("Could not find injection mapping");
    }

    const commandoIdFull: string = this.injectorService.getCharsCommandoOpen() + injectionMapping.commando.commandoId + this.injectorService.getCharsCommandoClose();

    const dtoInjectionCommando: TDtoInjectionCommando = {
      commandoId: injectionMapping.commando.commandoId,
      commandoPath: injectionMapping.commando.commandoPath,
      semanticPath: injectionMapping.commando.semanticPath,
      commandoIdFull: commandoIdFull
    };

    return dtoInjectionCommando;
  }

  @Get('commando/:idCommando')
  async getCommandoById(@Request() req: any, @Param('idCommando') idCommando: string) : Promise<TDtoInjectionCommando>
  {
    const injectionMapping: TInjectionMapping | undefined = this.injectorService.getInjectionMappingByCommandoId(idCommando);

    if (!injectionMapping)
    {
      Logger.warn("Could not find injection mapping with idCommando: " + idCommando);
      throw new NotFoundException("Could not find injection mapping with idCommando");
    }

    const commandoIdFull: string = this.injectorService.getCharsCommandoOpen() + injectionMapping.commando.commandoId + this.injectorService.getCharsCommandoClose();

    const dtoInjectionCommando: TDtoInjectionCommando = {
      commandoId: injectionMapping.commando.commandoId,
      commandoPath: injectionMapping.commando.commandoPath,
      semanticPath: injectionMapping.commando.semanticPath,
      commandoIdFull: commandoIdFull
    };

    return dtoInjectionCommando;
  }

  @Post('update')
  async updateInjectionMappings(@Request() req: any) : Promise<boolean>
  {
    await this.injectorService.updateInjectionMappings();
    return true;
  }
}
