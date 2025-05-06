export class TextParser
{
    private createChunks(text: string) : TTextChunk[]
    {
        const chunks: TTextChunk[] = [];

        const charsTagOpen = '<';
        const charsTagClose = '>';

        const charsCommandoOpen = '{{';
        const charsCommandoClose = '}}';

        for (let index = 0; index < text.length; index++) 
        {
            const char = text[index];

        }

        return chunks;
    }
}

export type TTextChunk =
{
    text: string;
    indexStart: number;
    indexEnd: number;
}

export type TTextChunkCommando = 
{
    textChunk: TTextChunk;
    commandoContent: string;
}

export type TTextChunkText =
{
    textChunk: TTextChunk;
    isBold?: boolean;
    isItalics?: boolean;
    break?: number;
}