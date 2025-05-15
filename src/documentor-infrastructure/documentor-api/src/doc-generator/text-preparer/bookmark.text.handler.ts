import { Inject, Logger } from "@nestjs/common";
import { TextPreparerService, TTextSlice, TTextSliceBookmark } from "./text.preparer.service";
import { TextUtil } from "../../text.util";
import { randomUUID } from "node:crypto";
import { GeneratorService } from "../generator.service";
import { BookmarkClose, BookmarkOpen, BookmarkIdSplit } from "../../syntax.constants";

export class BookmarkTextHandler
{
    private textUtil: TextUtil;

    constructor(private generatorService: GeneratorService)
    {
        this.textUtil = new TextUtil();
    }

    public handleBookmarksInTextSlice(textSlice: TTextSlice): TTextSlice[]
    {
        const textSlicesSliced = this.textUtil.sliceTextSliceByOpenAndCloseSyntax(textSlice, BookmarkOpen, BookmarkClose);

        for (let index = 0; index < textSlicesSliced.length; index++) 
        {
            const textSliceSliced = textSlicesSliced[index];
            this.handleBookmarkInTextSlice(textSliceSliced);
        }

        // for (let index = 0; index < textSlicesSliced.length; index++) 
        // {
        //     const textSliceSliced = textSlicesSliced[index];
            
        //     if (textSliceSliced.bookmark != undefined)
        //     {
        //         this.generatorService.getJobCurrent().addBookmark(textSliceSliced.bookmark);
        //     }
        // }

        return textSlicesSliced;
    }

    private handleBookmarkInTextSlice(textSlice: TTextSlice)
    {
        const indexOfOpen = textSlice.text.indexOf(BookmarkOpen, 0);
        const indexOfClose = textSlice.text.indexOf(BookmarkClose, indexOfOpen);

        if (indexOfOpen == -1 && indexOfClose == -1)
        {
            return undefined;
        }

        let text = textSlice.text;
        text = text.replace(BookmarkOpen, '');
        text = text.replace(BookmarkClose, '');

        textSlice.text = text;

        const textsSplit: string[] = text.split(BookmarkIdSplit, 2);

        if (textsSplit.length == 1)
        {
            return textSlice;
        }

        const bookmark = this.generatorService.getJobCurrent().getBookmark(textsSplit[0]);
        textSlice.bookmark = bookmark;
        textSlice.text = textsSplit[1];
    }
}