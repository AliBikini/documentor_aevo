import { randomUUID } from "node:crypto";
import { TTextSliceBookmark } from "src/doc-generator/text-preparer/text.preparer.service";
import { TextUtil } from "src/text.util";
import { TCommandoMappingFunction, TCommandoText } from "./text.commando.service";
import { BookmarkClose, BookmarkIdSplit, BookmarkOpen } from "src/syntax.constants";
import { TRequirement } from "../../../../documentor-core/documentor-core";
import { GeneratorJob } from "src/doc-generator/generator.job";
import { GeneratorService } from "src/doc-generator/generator.service";

export class TextCommandoFunctions
{
    public replaceCommandoWithString(commandoMapping: TCommandoMappingFunction, commando: TCommandoText, text: string): string
    {
        text = text.replace(commando.commandoTextFull, commandoMapping.args[0]);
        return text;
    }

    public makeTextBookmarked(commandoMapping: TCommandoMappingFunction, commando: TCommandoText, text: string): string
    {
        return `${BookmarkOpen}${commandoMapping.args[0]}${BookmarkIdSplit}${text}${BookmarkClose}`;
    }

    public handleReqCommando(commandoMapping: TCommandoMappingFunction, commando: TCommandoText, text: string)
    {
        const req: TRequirement = commandoMapping.args[0];
        let textReq: string = commandoMapping.args[1];
        let generatorJob: GeneratorJob = commandoMapping.args[2];

        switch (textReq) 
        {
            case 'code':
                textReq = req.code;
                break;
            case 'title':
                textReq = req.title;
                break;
            case 'desc':
                textReq = req.description;
                break;
        
            default:
                break;
        }

        const idBookmark = randomUUID();
        const tagBookmark = 'req';

        const bookmark: TTextSliceBookmark = 
        {
            id: idBookmark,
            tag: tagBookmark,
            data: 
            [
                req
            ]
        }

        generatorJob.addBookmark(bookmark);

        text = text.replace(commando.commandoTextFull, textReq);

        const textUtil: TextUtil = new TextUtil();
        text = textUtil.makeTextBookmarked(text, idBookmark);
        return text;
    }
}