import { Injectable, Logger } from "@nestjs/common";
import { TGeneratorModuleText } from "./generator-modules/generator.module.text";
import { TextRun } from "docx";
import { InjectorService } from "src/injector/injector.service";
import { TDocplate } from "../../../../documentor-core/documentor-core";

@Injectable()
export class HtmlToGeneratorModuleService
{
    constructor(private injectorService: InjectorService)
    {}

    async getTextRunsFromHTML(html: string, docplate: TDocplate): Promise<TextRun[]>
    {
        const moduleTexts: TGeneratorModuleText[] = this.getGeneratorModuleTextsFromHTML(html);

        for (let index = 0; index < moduleTexts.length; index++) 
        {
            const moduleText = moduleTexts[index];
            moduleText.text = await this.injectorService.processText(moduleText.text, docplate);
        }
        
        let textRuns : TextRun[] = [];

        moduleTexts.forEach(element => {
            textRuns.push(new TextRun({
                text : element.text,
                bold : element.isBold,
                italics : element.isItalics,
                break : element.break,
            }));
        });

        return textRuns;
    }

    getGeneratorModuleTextsFromHTML(html: string) : TGeneratorModuleText[]
    {
        const moduleTexts: TGeneratorModuleText[] = [];

        const textPieces = this.getTextPieces(html);

        for (let i = 0; i < textPieces.length; i++) 
        {
            const textPiece = textPieces[i];

            const tags: string[] = this.getValidTags(html, textPieces[i]);

            const text: string = html.slice(textPieces[i].indexStart, textPieces[i].indexEnd);

            let isStrong: boolean = false;

            if (this.isHasTag('strong', tags))
            {
                isStrong = true;
            }

            let isItalic: boolean = false;

            if (this.isHasTag('em', tags))
            {
                isItalic = true;
            }

            let isBreak: number = 0;

            if (this.isHasTag('br', tags))
            {
                isBreak = 1;
            }

            const moduleText: TGeneratorModuleText = {text: text};

            moduleText.isBold = isStrong;
            moduleText.isItalics = isItalic;
            moduleText.break = isBreak;

            moduleTexts.push(moduleText);
        }

        return moduleTexts;

        const htmlsSplitByP = html.split('</p>');

        for (let index = 0; index < htmlsSplitByP.length; index++) 
        {
            let htmlSplit = htmlsSplitByP[index];
            htmlSplit = htmlSplit.replace('<p>', '');

            Logger.log(htmlSplit);
            const textPieces = this.getTextPieces(htmlSplit);

            for (let i = 0; i < textPieces.length; i++) 
            {
                const textPiece = textPieces[i];
    
                Logger.debug('---Valid tags for textpiece: ' + htmlSplit.slice(textPiece.indexStart, textPiece.indexEnd))
                const tags: string[] = this.getValidTags(htmlSplit, textPieces[i]);
                Logger.debug(tags)
                Logger.debug('---')
    
                const text: string = htmlSplit.slice(textPieces[i].indexStart, textPieces[i].indexEnd);
    
                let isStrong: boolean = false;
    
                if (this.isHasTag('strong', tags))
                {
                    isStrong = true;
                }
    
                let isItalic: boolean = false;
    
                if (this.isHasTag('em', tags))
                {
                    isItalic = true;
                }
    
                let isBreak: number = 0;
    
                if (this.isHasTag('br', tags))
                {
                    isBreak = 1;
                }
    
                const moduleText: TGeneratorModuleText = {text: text};
    
                moduleText.isBold = isStrong;
                moduleText.isItalics = isItalic;
                moduleText.break = isBreak;
    
                moduleTexts.push(moduleText);
            }

            if (index + 1 < htmlsSplitByP.length)
            {
                moduleTexts.push( { break: 1 } );
            }
        }

        return moduleTexts;
    }

    private isHasTag(tag: string, tags: string[]) : boolean
    {
        for (let i = 0; i < tags.length; i++) {
            if (tag == tags[i])
            {
                return true;
            }
        }

        return false;
    }

    // createModuleTexts(html: string) : TGeneratorModuleText[]
    // {
        
    // }

    private getTagsAroundTextPiece(textPiece: TTextPiece, html: string) : string[]
    {
        const tagsOpen = this.getTagsOpen(html, textPiece.indexStart);
        const tagsClose = this.getTagsClose(html, textPiece.indexEnd);

        for (let i = 0; i < tagsOpen.length; i++) {
            tagsOpen[i] = tagsOpen[i].replace('<', '');
            tagsOpen[i] = tagsOpen[i].replace('>', '');
            tagsOpen[i] = tagsOpen[i].replace('/', '');
        }

        for (let i = 0; i < tagsClose.length; i++) {
            tagsClose[i] = tagsClose[i].replace('<', '');
            tagsClose[i] = tagsClose[i].replace('>', '');
            tagsClose[i] = tagsClose[i].replace('/', '');
        }

        // Logger.debug('---Tags from textPiece:' + html.slice(textPiece.indexStart, textPiece.indexEnd));
        // Logger.debug(tagsOpen);
        // Logger.debug('---');
        // Logger.debug(tagsClose);
        // Logger.debug('---');

        const tagsValid: string[] = [];

        for (let iOpen = 0; iOpen < tagsOpen.length; iOpen++) {
            const tagOpen = tagsOpen[iOpen];
            
            for (let iClose = 0; iClose < tagsClose.length; iClose++) {
                const tagClose = tagsClose[iClose];
                
                if (tagOpen == tagClose)
                {
                    tagsValid.push(tagOpen);
                    break;
                }
            }
        }

        return tagsValid;
    }

    private getValidTags(html: string, textPiece: TTextPiece): string[]
    {
        const tagsValid: string[] = [];
        const chars = [...html];

        for (let index = textPiece.indexStart; index >= 0; index--) {
            const char = chars[index];
            const charOneRight = chars[index + 1];
            
            if (char == '<' && charOneRight != '/')
            {
                const indexTagOpenOpen = index;
                let indexTagOpenClose = index;

                for (let indexTagOpenOpenToClose = indexTagOpenOpen; indexTagOpenOpenToClose < chars.length; indexTagOpenOpenToClose++) {
                    const charOpenToClose = chars[indexTagOpenOpenToClose];

                    if (charOpenToClose == '>')
                    {
                        indexTagOpenClose = indexTagOpenOpenToClose;
                        break;
                    }
                }

                if (indexTagOpenOpen == indexTagOpenClose)
                {
                    continue;
                }

                const tagOpen = html.slice(indexTagOpenOpen + 1, indexTagOpenClose);

                if (tagOpen == "br")
                {
                    tagsValid.push(tagOpen);
                }
                else
                {
                    if (this.isValidClosingTag(html, tagOpen, indexTagOpenClose, textPiece))
                    {
                        tagsValid.push(tagOpen);
                    }
                }
            }
        }

        return tagsValid;
    }

    private isValidClosingTag(html: string, tagOpen: string, indexTagOpen: number, textPiece: TTextPiece): boolean
    {
        const chars = [...html];

        for (let index = indexTagOpen; index < chars.length; index++) {
            const char = chars[index];
            const charPlusOne = chars[index + 1];

            if (char == '<' && charPlusOne == '/')
            {
                const indexCloseOpen = index + 2;

                for (let indexFindClose = indexCloseOpen; indexFindClose < chars.length; indexFindClose++) {
                    const charFindClose = chars[indexFindClose];
                    
                    if (charFindClose == '>')
                    {
                        const tagClose = html.slice(indexCloseOpen, indexFindClose);

                        if (tagClose == tagOpen)
                        {
                            if (indexCloseOpen >= textPiece.indexEnd)
                            {
                                return true;
                            }

                            return false;
                        }
                    }
                }
            }
        }

        return false;
    }

    private getTagsOpen(html: string, indexLeft: number) : string[]
    {
        const chars = [...html];
        const tagsOpen: string[] = [];

        for (let iLeft = indexLeft; iLeft >= 0; iLeft--) 
        {
            const charLeft = chars[iLeft];
            const charLeftOneRight = chars[iLeft + 1];

            if (charLeft == '<' && charLeftOneRight != '/')
            {
                for (let iLeftToRight = iLeft; iLeftToRight < chars.length; iLeftToRight++) {
                    const charLeftToRight = chars[iLeftToRight];
                    
                    if (charLeftToRight == '>')
                    {
                        tagsOpen.push(html.slice(iLeft, iLeftToRight + 1));
                        break;
                    }
                }
            }
        }

        return tagsOpen;
    }

    private getTagsClose(html: string, indexRight: number) : string[]
    {
        const chars = [...html];
        const tagsClosed: string[] = [];

        for (let iRight = indexRight; iRight < chars.length; iRight++) 
        {
            const charRight = chars[iRight];
            const charRightOneRight = chars[iRight + 1];
            
            if (charRight == '<' && charRightOneRight == '/')
            {
                for (let iRightToRight = iRight; iRightToRight < chars.length; iRightToRight++) {
                    const charLeftToRight = html[iRightToRight];
                    
                    if (charLeftToRight == '>')
                    {
                        tagsClosed.push(html.slice(iRight, iRightToRight + 1));
                        break;
                    }
                }
            }
        }

        return tagsClosed;
    }

    private getTextPieces(html: string): TTextPiece[]
    {
        const textPieces: TTextPiece[] = [];
        const chars = [...html];

        for (let i1 = 0; i1 < chars.length; i1++) 
        {
            const charA = chars[i1];
            
            if (charA == '>')
            {
                for (let i2 = i1 + 1; i2 < chars.length; i2++) {
                    const charB = chars[i2];
                    
                    if (charB == '<')
                    {
                        if (i2 - i1 <= 1)
                        {   
                            break;
                        }

                        textPieces.push({
                            indexStart: i1 + 1,
                            indexEnd: i2
                        });

                        break;
                    }
                }
            }
        }

        return textPieces;
    }
}

export type TTextPiece =
{
    indexStart: number;
    indexEnd: number;
}