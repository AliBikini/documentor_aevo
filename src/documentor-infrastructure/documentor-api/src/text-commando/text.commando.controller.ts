import {
  Body,
  Controller,
  Get,
  Inject,
  Post,
  UseGuards,
  Request,
  Logger,
  UnauthorizedException,
  Param,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import {
  TDocplate,
  TDtoCommandoReq,
} from '../../../../documentor-core/documentor-core';
import { AuthGuardIsValidLogin } from '../authenticator/auth.guards';
import { TextCommandoService } from './text.commando.service';
import { TDtoTextCommando } from '../../../../documentor-core/domain/dtos/text-commando';
import { IDocplateService } from '../docplate-data/idocplate.service';
import { CommandoClose, CommandoOpen } from '../syntax.constants';
import { TCommandoMapping } from './commando';

@UseGuards(AuthGuardIsValidLogin)
@Controller('textCommando')
export class TextCommandoController {
  constructor(private readonly textCommandoService: TextCommandoService) {}

  @Post('req')
  async getCommandoReq(
    @Body() data: TDtoCommandoReq,
  ): Promise<TDtoTextCommando> {
    const commandoPath: string[] = ['inj', 'req', data.idReq, data.field];

    const commandoMappings =
      await this.textCommandoService.getCommandoMappings();
    const commandoMapping: TCommandoMapping | undefined =
      this.textCommandoService.getCommandoMappingByCommandoPath(
        commandoPath,
        commandoMappings,
      );

    if (!commandoMapping) {
      Logger.warn(
        'Could not find commando mapping with commandoId: ' + commandoPath,
      );
      throw new NotFoundException('Could not find commando mapping');
    }

    let commandoPathString: string = '';

    for (
      let index = 0;
      index < commandoMapping.commando.commandoPath.length;
      index++
    ) {
      const element = commandoMapping.commando.commandoPath[index];

      if (index != 0) {
        commandoPathString += '.';
      }

      commandoPathString += element;
    }

    const commandoPathStringFull =
      CommandoOpen + commandoPathString + CommandoClose;

    const dtoTextCommando: TDtoTextCommando = {
      commandoPath: commandoMapping.commando.commandoPath,
      commandoPathString: commandoPathString,
      commandoPathStringFull: commandoPathStringFull,
    };

    return dtoTextCommando;
  }

  // @Get(':pathCommando')
  // async getCommando(@Request() req: any, @Param('pathCommando') pathCommando: string) : Promise<TDtoTextCommando>
  // {
  //   const commandoMappings = await this.textCommandoService.getCommandoMappings();
  //   const commandoPathArray: string[] = pathCommando.split('.');
  //   const commandoMapping: TCommandoMapping | undefined = this.textCommandoService.getCommandoMappingByCommandoPath(commandoPathArray, commandoMappings);

  //   if (!commandoMapping)
  //   {
  //     Logger.warn("Could not find commando mapping with idCommando: " + pathCommando);
  //     throw new NotFoundException("Could not find commando mapping with idCommando");
  //   }

  //   let commandoPathString: string = '';

  //   for (let index = 0; index < commandoMapping.commando.commandoPath.length; index++)
  //   {
  //     const element = commandoMapping.commando.commandoPath[index];

  //     if (index != 0)
  //     {
  //       commandoPathString += '.';
  //     }

  //     commandoPathString += element;
  //   }

  //   const commandoPathStringFull = CommandoOpen + commandoPathString + CommandoClose;

  //   const dtoTextCommando: TDtoTextCommando =
  //   {
  //     commandoPath: commandoMapping.commando.commandoPath,
  //     commandoPathString: commandoPathString,
  //     commandoPathStringFull: commandoPathStringFull
  //   };

  //   return dtoTextCommando;
  // }
}
