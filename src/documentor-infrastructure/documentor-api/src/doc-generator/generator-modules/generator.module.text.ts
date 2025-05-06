export type TGeneratorModuleText = 
{
    text?: string;
    isBold?: boolean;
    isItalics?: boolean;
    break?: number;
    bookmarks?: TGeneratorModuleTextBookmark[];
}

export type TGeneratorModuleTextBookmark = 
{
    idBookmark: string;
    content: string;
    indexStart: number;
    indexEnd: number;
}