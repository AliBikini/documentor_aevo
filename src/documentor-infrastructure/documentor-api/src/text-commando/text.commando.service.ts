import { IRequirementService } from '../requirement-data/irequirement.service';
import { Inject, Injectable, Logger } from '@nestjs/common';
import { CommandoMappingStrategy } from './commando-mapping-strategies/commando.mapping.strategy';
import { CommandoMappingStrategyRequirements } from './commando-mapping-strategies/commando.mapping.strategy.requirements';
import { CommandoClose, CommandoOpen } from '../syntax.constants';
import { GeneratorJobService } from '../doc-generator/generator.job.service';
import { TTextSlice } from 'src/doc-generator/text.slice';
import { TCommandoMapping, TCommandoText } from './commando';

@Injectable()
export class TextCommandoService {
  private commandoMappingStrategies: CommandoMappingStrategy[] = [];

  constructor(
    @Inject()
    generatorJobService: GeneratorJobService,
    @Inject('IRequirementService') requirementService: IRequirementService,
  ) {
    this.commandoMappingStrategies.push(
      new CommandoMappingStrategyRequirements(
        generatorJobService,
        requirementService,
      ),
    );
  }

  public async getCommandoMappings(): Promise<TCommandoMapping[]> {
    const commandoMappings: TCommandoMapping[] = [];

    for (
      let index = 0;
      index < this.commandoMappingStrategies.length;
      index++
    ) {
      const element = this.commandoMappingStrategies[index];
      const commandoMappingsFromStrategy = await element.createMappings();
      commandoMappings.push(...commandoMappingsFromStrategy);
    }

    return commandoMappings;
  }

  public getCommandosInText(text: string): TCommandoText[] {
    const commandos: TCommandoText[] = [];
    let indexCurrent = 0;
    Logger.debug('text:');
    Logger.debug(text);

    while (indexCurrent < text.length) {
      const indexOpen = text.indexOf(CommandoOpen, indexCurrent);

      if (indexOpen == -1) {
        break;
      }

      indexCurrent = indexOpen + CommandoOpen.length;

      const indexClose = text.indexOf(CommandoClose, indexCurrent);

      if (indexClose == -1) {
        continue;
      }

      indexCurrent = indexClose + CommandoClose.length;

      const commandoTextFull = text.slice(
        indexOpen,
        indexClose + CommandoClose.length,
      );
      const commandoText = commandoTextFull.slice(
        CommandoOpen.length,
        commandoTextFull.length - CommandoClose.length,
      );
      const commandoPath: string[] = commandoText.split('.');

      const commando: TCommandoText = {
        commandoText: commandoText,
        commandoTextFull: commandoTextFull,
        commandoPath: commandoPath,
        indexStart: indexOpen,
        indexEnd: indexClose,
      };

      commandos.push(commando);
    }

    return commandos;
  }

  public async handleCommandos(
    text: string,
    commandoMappings?: TCommandoMapping[],
  ): Promise<string> {
    if (commandoMappings == undefined) {
      commandoMappings = await this.getCommandoMappings();
    }

    const commandosText: TCommandoText[] = this.getCommandosInText(text);

    let textCurrent: string = text;

    for (let index = 0; index < commandosText.length; index++) {
      const commandoText = commandosText[index];
      Logger.debug('commandoText:');
      Logger.debug(commandoText);
      let commandoMapping = this.getCommandoMappingByCommandoPath(
        commandoText.commandoPath,
        commandoMappings,
      );

      if (!commandoMapping) {
        //commandoMapping = this.getCommandoMappingByCommandoPath(commandoText.commandoPath, commandoMappings);

        if (!commandoMapping) {
          Logger.error(
            'Could not find function mapping with commandoPath: ' +
              commandoText.commandoPath,
          );
          continue;
        }
      }

      for (let index = 0; index < commandoMapping.functions.length; index++) {
        const functionMapping = commandoMapping.functions[index];
        const textResult: string = await functionMapping.function(
          functionMapping,
          commandoText,
          textCurrent,
        );
        textCurrent = textResult;
      }
    }

    return textCurrent;
  }

  public getCommandoMappingByCommandoPath(
    commandoPath: string[],
    commandoMappings: TCommandoMapping[],
  ): TCommandoMapping | undefined {
    for (
      let iCommandoMapping = 0;
      iCommandoMapping < commandoMappings.length;
      iCommandoMapping++
    ) {
      const commandoMapping = commandoMappings[iCommandoMapping];

      if (commandoMapping.commando.commandoPath.length != commandoPath.length) {
        continue;
      }

      let isFound: boolean = true;

      for (
        let iCommandoMappingPathPart = 0;
        iCommandoMappingPathPart < commandoMapping.commando.commandoPath.length;
        iCommandoMappingPathPart++
      ) {
        const commandoMappingPathPart: string =
          commandoMapping.commando.commandoPath[iCommandoMappingPathPart];
        const commandoPathPart: string = commandoPath[iCommandoMappingPathPart];

        if (commandoMappingPathPart != commandoPathPart) {
          isFound = false;
          break;
        }
      }

      if (isFound) {
        return commandoMapping;
      }
    }

    return undefined;
  }

  // public getCommandoMappingByCommandoId(id: string, commandoMappings: TCommandoMapping[]) : TCommandoMapping | undefined
  // {
  //     for (let index = 0; index < commandoMappings.length; index++)
  //     {
  //         const commandoMapping = commandoMappings[index];

  //         if (commandoMapping.commando.commandoId == id)
  //         {
  //             return commandoMapping;
  //         }
  //     }

  //     return undefined;
  // }

  // public sliceTextSliceByCommandos(textSlice: TTextSlice): TTextSlice[] {
  //   const textSlices: TTextSlice[] = [];
  //   let indexCurrent = 0;

  //   while (indexCurrent < textSlice.text.length) {
  //     const indexOpen = textSlice.text.indexOf(CommandoOpen, indexCurrent);

  //     if (indexOpen == -1) {
  //       break;
  //     }

  //     if (textSlices.length == 0) {
  //       textSlices.push({
  //         text: textSlice.text.slice(0, indexOpen),
  //         isBold: textSlice.isBold,
  //         isItalic: textSlice.isItalic,
  //         break: textSlice.break,
  //         bookmark: textSlice.bookmark,
  //       });
  //     }

  //     indexCurrent = indexOpen + CommandoOpen.length;

  //     const indexClose = textSlice.text.indexOf(CommandoClose, indexCurrent);

  //     if (indexClose == -1) {
  //       continue;
  //     }

  //     indexCurrent = indexClose + CommandoClose.length;
  //     textSlices.push({
  //       text: textSlice.text.slice(indexOpen, indexCurrent),
  //       isBold: textSlice.isBold,
  //       isItalic: textSlice.isItalic,
  //       break: textSlice.break,
  //       bookmark: textSlice.bookmark,
  //     });
  //   }

  //   textSlices.push({
  //     text: textSlice.text.slice(indexCurrent, textSlice.text.length),
  //     isBold: textSlice.isBold,
  //     isItalic: textSlice.isItalic,
  //     break: textSlice.break,
  //     bookmark: textSlice.bookmark,
  //   });

  //   return textSlices;
  // }
}
