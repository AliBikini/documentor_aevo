import { TextCommandoService } from "src/text-commando/text.commando.service";
import { HtmlTextSlicer } from "./html.text.slicer";
import { forwardRef, Inject, Injectable, Logger } from "@nestjs/common";
import { Bookmark, ParagraphChild, TextRun } from "docx";
import { BookmarkTextHandler } from "./bookmark.text.handler";
import { TextUtil } from "../../text.util";
import { GeneratorService } from "../generator.service";
import { CommandoClose, CommandoOpen } from "../../syntax.constants";

@Injectable()
export class TextPreparerService
{
    private textUtil: TextUtil;
    private htmlTextSlicer: HtmlTextSlicer;
    private bookmarkTextHandler: BookmarkTextHandler;

    constructor(@Inject()private textCommandoService: TextCommandoService, @Inject(forwardRef(() => GeneratorService))private generatorService: GeneratorService)
    {
        this.htmlTextSlicer = new HtmlTextSlicer();
        this.bookmarkTextHandler = new BookmarkTextHandler(generatorService);
        this.textUtil = new TextUtil();
    }

    public async sliceAndPrepareText(text: string, isHtml: boolean): Promise<TTextSlice[]>
    {
        // let textSlices: TTextSlice[] = [];

        // if (isHtml)
        // {
        //     textSlices.push(...this.htmlTextSlicer.sliceText(text));
        // }
        // else
        // {
        //     textSlices.push({text: text, break: 0, isBold: false, isItalic: false});
        // }

        // const textSlicesSlicedByCommandos: TTextSlice[] = [];

        // for (let index = 0; index < textSlices.length; index++) 
        // {
        //     const textSlicesSliced = this.textUtil.sliceTextSliceByOpenAndCloseSyntax(textSlices[index], CommandoOpen, CommandoClose);
        //     textSlicesSlicedByCommandos.push(...textSlicesSliced);
        // }

        // for (let index = 0; index < textSlicesSlicedByCommandos.length; index++) 
        // {
        //     const textSlice = textSlicesSlicedByCommandos[index];
        //     textSlice.text = await this.getPreparedText(textSlice.text);
        // }

        // const textSlicesSlicedByBookmarks: TTextSlice[] = [];

        // for (let index = 0; index < textSlicesSlicedByCommandos.length; index++) 
        // {
        //     const textSlicesSliced = this.bookmarkTextHandler.handleBookmarksInTextSlice(textSlicesSlicedByCommandos[index]);
        //     textSlicesSlicedByBookmarks.push(...textSlicesSliced);
        // }

        // return textSlicesSlicedByBookmarks;

        const textSlices = await this.sliceText(text, isHtml);
        return await this.prepareTextSlices(textSlices);;
    }

    public async sliceText(text: string, isHtml: boolean): Promise<TTextSlice[]>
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
            const textSlicesSliced = this.textUtil.sliceTextSliceByOpenAndCloseSyntax(textSlices[index], CommandoOpen, CommandoClose);
            textSlicesSlicedByCommandos.push(...textSlicesSliced);
        }

        return textSlicesSlicedByCommandos;
    }

    public async prepareTextSlices(textSlices: TTextSlice[]): Promise<TTextSlice[]>
    {
        for (let index = 0; index < textSlices.length; index++) 
        {
            const textSlice = textSlices[index];
            textSlice.text = await this.getPreparedText(textSlice.text);
        }

        const textSlicesSlicedByBookmarks: TTextSlice[] = [];

        for (let index = 0; index < textSlices.length; index++) 
        {
            const textSlicesSliced = this.bookmarkTextHandler.handleBookmarksInTextSlice(textSlices[index]);
            textSlicesSlicedByBookmarks.push(...textSlicesSliced);
        }

        return textSlicesSlicedByBookmarks;
    }

    public async getPreparedText(text: string) : Promise<string>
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
                continue;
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
    data?: any[];
}