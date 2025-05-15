import { TTextSlice } from "./doc-generator/text-preparer/text.preparer.service";
import { BookmarkClose, BookmarkOpen, BookmarkIdSplit } from "./syntax.constants";

export class TextUtil
{
    public sliceTextSliceByOpenAndCloseSyntax(textSlice: TTextSlice, syntaxOpen: string, syntaxClose: string): TTextSlice[]
    {
        const textSlices: TTextSlice[] = [];
        let indexCurrent = 0;

        while (indexCurrent < textSlice.text.length)
        {
            const indexOpen = textSlice.text.indexOf(syntaxOpen, indexCurrent);

            if (indexOpen == -1)
            {
                break;
            }

            if (textSlices.length == 0)
            {
                textSlices.push({ text: textSlice.text.slice(0, indexOpen), isBold: textSlice.isBold, isItalic: textSlice.isItalic, break: textSlice.break, bookmark: textSlice.bookmark });
            }

            indexCurrent = indexOpen + syntaxOpen.length;

            const indexClose = textSlice.text.indexOf(syntaxClose, indexCurrent);

            if (indexClose == -1)
            {
                continue;
            }

            indexCurrent = indexClose + syntaxClose.length;
            textSlices.push({ text: textSlice.text.slice(indexOpen, indexCurrent), isBold: textSlice.isBold, isItalic: textSlice.isItalic, break: textSlice.break, bookmark: textSlice.bookmark });
        }

        textSlices.push({ text: textSlice.text.slice(indexCurrent, textSlice.text.length), isBold: textSlice.isBold, isItalic: textSlice.isItalic, break: textSlice.break, bookmark: textSlice.bookmark });

        return textSlices;
    }

    public makeTextBookmarked(text: string, idBookmark: string)
    {
        return `${BookmarkOpen}${idBookmark}${BookmarkIdSplit}${text}${BookmarkClose}`;
    }
}