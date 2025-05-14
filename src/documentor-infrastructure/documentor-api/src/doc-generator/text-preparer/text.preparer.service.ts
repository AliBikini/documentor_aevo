import { TextCommandoService } from "src/text-commando/text.commando.service";
import { HtmlTextSlicer } from "./html.text.slicer";
import { Inject, Injectable, Logger } from "@nestjs/common";
import { Bookmark, ParagraphChild, TextRun } from "docx";

@Injectable()
export class TextPreparerService
{
    private htmlTextSlicer: HtmlTextSlicer;

    constructor(@Inject()private textCommandoService: TextCommandoService)
    {
        this.htmlTextSlicer = new HtmlTextSlicer();
    }

    public async sliceAndPrepareText(text: string, isHtml: boolean): Promise<TTextSlice[]>
    {
        let textSlices: TTextSlice[] = [];

        if (isHtml)
        {
            textSlices.push(...this.htmlTextSlicer.sliceText(text));
        }
        else
        {
            textSlices.push({text: text, break: 0, isBold: false, isItalic: false});
        }

        const textSlicesSlicedByCommandos: TTextSlice[] = [];

        for (let index = 0; index < textSlices.length; index++) 
        {
            const textSlicesSliced = this.textCommandoService.sliceTextSliceByCommandos(textSlices[index]);
            textSlicesSlicedByCommandos.push(...textSlicesSliced);
        }

        for (let index = 0; index < textSlicesSlicedByCommandos.length; index++) 
        {
            const textSlice = textSlicesSlicedByCommandos[index];
            textSlice.text = await this.prepareText(textSlice.text);
        }

        return textSlicesSlicedByCommandos;
    }

    public async prepareText(text: string) : Promise<string>
    {
        return await this.textCommandoService.handleCommandos(text);
    }

    public textSlicesToParagraphChilds(textSlices: TTextSlice[]): ParagraphChild[]
    {
        const childs: ParagraphChild[] = [];

        for (let index = 0; index < textSlices.length; index++) 
        {
            const textSlice = textSlices[index];

            const textRun = new TextRun({text: textSlice.text, bold: textSlice.isBold, italics: textSlice.isItalic, break: textSlice.break});

            if (textSlice.bookmark != undefined)
            {
                childs.push(new Bookmark({children: [ textRun ], id: textSlice.bookmark.id}));
                break;
            }
            
            childs.push(textRun);
        }

        return childs;
    }
}

export type TTextSlice =
{
    text: string;
    isBold: boolean;
    isItalic: boolean;
    break: number;
    bookmark?: TTextSliceBookmark;
}

export type TTextSliceBookmark =
{
    id: string;
    tag: string;
    data: any[];
}