import { TTextSlice } from "./text.preparer.service";

export class HtmlTextSlicer
{
    public sliceText(htmlText: string): TTextSlice[]
    {
        const textSlices: TTextSlice[] = [];
        const textPieces = this.getTextPieces(htmlText);

        for (let i = 0; i < textPieces.length; i++) 
        {
            const textPiece = textPieces[i];

            const tags: string[] = this.getValidTags(htmlText, textPieces[i]);

            const text: string = htmlText.slice(textPieces[i].indexStart, textPieces[i].indexEnd);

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
            
            const textSlice: TTextSlice = {text: text, isBold: isStrong, isItalic: isItalic, break: isBreak};
            textSlices.push(textSlice);
        }

        return textSlices;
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

                        i1 = i2;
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