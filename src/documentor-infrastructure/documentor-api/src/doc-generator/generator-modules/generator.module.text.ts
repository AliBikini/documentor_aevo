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
    bookmark: TBookmark;
    indexStart: number;
    indexEnd: number;
}

export type TBookmark = 
{
    idBookmark: string;
    content: string;
    category: 'general' | 'requirement';
    data?: any;
}