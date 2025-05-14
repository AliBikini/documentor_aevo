// import { forwardRef, Inject, Injectable, Logger } from "@nestjs/common";
// import { TGeneratorModuleTextBookmark, TGeneratorModuleText, TBookmark } from "./generator-modules/generator.module.text";
// import { Bookmark, ParagraphChild, TextRun } from "docx";
// import { TextCommandoService, TCommandoText, TTextCommandoInText } from "src/text-commando/text.commando.service";
// import { TDocplate } from "../../../../documentor-core/documentor-core";
// import { randomUUID } from "crypto";
// import { GeneratorService } from "./generator.service";

// @Injectable()
// export class HtmlToGeneratorModuleService
// {
//     constructor(@Inject()private injectorService: TextCommandoService, @Inject(forwardRef(() => GeneratorService))private generatorService: GeneratorService)
//     {}

//     async getParagraphChildsFromHTML(html: string, docplate: TDocplate): Promise<ParagraphChild[]>
//     {
//         const moduleTexts: TGeneratorModuleText[] = this.getGeneratorModuleTextsFromHTML(html);
//         Logger.log('moduleTexts:');
//         Logger.log(moduleTexts);

//         let paragraphChilds : ParagraphChild[] = [];

//         for (let index = 0; index < moduleTexts.length; index++) 
//         {
//             const moduleText = moduleTexts[index];
//             const textSlices: TTextSlice[] = [];

//             let indexCurrent = 0;

//             for (let iBookmarks = 0; iBookmarks < moduleText.bookmarks.length; iBookmarks++) 
//             {
//                 const bookmark = moduleText.bookmarks[iBookmarks];

//                 textSlices.push({text: moduleText.text.slice(indexCurrent, bookmark.indexStart)});

//                 const indexStart = bookmark.indexStart;
//                 const indexEnd = bookmark.indexEnd + this.injectorService.getCharsCommandoClose().length;

//                 textSlices.push({text: moduleText.text.slice(indexStart, indexEnd), bookmark: bookmark});
//                 indexCurrent = indexEnd;
//             }

//             textSlices.push({text: moduleText.text.slice(indexCurrent, moduleText.text.length)});

//             Logger.log('slices:');
//             Logger.log(textSlices);

//             for (let index = 0; index < textSlices.length; index++) 
//             {
//                 textSlices[index].text = await this.injectorService.processText(textSlices[index].text, docplate);
//             }

//             for (let index = 0; index < textSlices.length; index++) 
//             {
//                 const textSlice = textSlices[index];
                
//                 const textRun : TextRun = new TextRun({
//                     text : textSlice.text,
//                     bold : moduleText.isBold,
//                     italics : moduleText.isItalics,
//                     break : moduleText.break,
//                 });

//                 if (textSlice.bookmark != undefined || textSlice.bookmark != null)
//                 {
//                     const bookMark = new Bookmark({
//                         id: textSlice.bookmark.bookmark.idBookmark,
//                         children: [
//                             textRun
//                         ]
//                     });
    
//                     paragraphChilds.push(bookMark);
//                     this.generatorService.addBookmark(textSlice.bookmark.bookmark);
//                 }
//                 else
//                 {
//                     paragraphChilds.push(textRun);
//                 }
//             }
//         }

//         return paragraphChilds;
//     }

//     getGeneratorModuleTextsFromHTML(html: string) : TGeneratorModuleText[]
//     {
//         const moduleTexts: TGeneratorModuleText[] = [];

//         const textPieces = this.getTextPieces(html);

//         for (let i = 0; i < textPieces.length; i++) 
//         {
//             const textPiece = textPieces[i];

//             const tags: string[] = this.getValidTags(html, textPieces[i]);

//             const text: string = html.slice(textPieces[i].indexStart, textPieces[i].indexEnd);

//             let isStrong: boolean = false;

//             if (this.isHasTag('strong', tags))
//             {
//                 isStrong = true;
//             }

//             let isItalic: boolean = false;

//             if (this.isHasTag('em', tags))
//             {
//                 isItalic = true;
//             }

//             let isBreak: number = 0;

//             if (this.isHasTag('br', tags))
//             {
//                 isBreak = 1;
//             }

//             const bookmarks = this.getBookmarksCommandsFromText(text);
//             console.log('pow');

//             // if (text.length >= 4)
//             // {
//             //     const results = text.split('{{').pop().split('}}');
//             //     Logger.log('resultsCmds:');
//             //     Logger.log(results);

//             //     for (let index = 0; index < results.length; index++) {
//             //         const element = results[index];
//             //         idBookmark = element + "|" + randomUUID();
//             //     }
//             // }

//             const moduleText: TGeneratorModuleText = {text: text};

//             moduleText.isBold = isStrong;
//             moduleText.isItalics = isItalic;
//             moduleText.break = isBreak;
//             moduleText.bookmarks = bookmarks;

//             moduleTexts.push(moduleText);
//         }

//         return moduleTexts;

//         const htmlsSplitByP = html.split('</p>');

//         for (let index = 0; index < htmlsSplitByP.length; index++) 
//         {
//             let htmlSplit = htmlsSplitByP[index];
//             htmlSplit = htmlSplit.replace('<p>', '');

//             Logger.log(htmlSplit);
//             const textPieces = this.getTextPieces(htmlSplit);

//             for (let i = 0; i < textPieces.length; i++) 
//             {
//                 const textPiece = textPieces[i];
    
//                 Logger.debug('---Valid tags for textpiece: ' + htmlSplit.slice(textPiece.indexStart, textPiece.indexEnd))
//                 const tags: string[] = this.getValidTags(htmlSplit, textPieces[i]);
//                 Logger.debug(tags)
//                 Logger.debug('---')
    
//                 const text: string = htmlSplit.slice(textPieces[i].indexStart, textPieces[i].indexEnd);
    
//                 let isStrong: boolean = false;
    
//                 if (this.isHasTag('strong', tags))
//                 {
//                     isStrong = true;
//                 }
    
//                 let isItalic: boolean = false;
    
//                 if (this.isHasTag('em', tags))
//                 {
//                     isItalic = true;
//                 }
    
//                 let isBreak: number = 0;
    
//                 if (this.isHasTag('br', tags))
//                 {
//                     isBreak = 1;
//                 }
    
//                 const moduleText: TGeneratorModuleText = {text: text};
    
//                 moduleText.isBold = isStrong;
//                 moduleText.isItalics = isItalic;
//                 moduleText.break = isBreak;
    
//                 moduleTexts.push(moduleText);
//             }

//             if (index + 1 < htmlsSplitByP.length)
//             {
//                 moduleTexts.push( { break: 1 } );
//             }
//         }

//         return moduleTexts;
//     }

//     private isHasTag(tag: string, tags: string[]) : boolean
//     {
//         for (let i = 0; i < tags.length; i++) {
//             if (tag == tags[i])
//             {
//                 return true;
//             }
//         }

//         return false;
//     }

//     // createModuleTexts(html: string) : TGeneratorModuleText[]
//     // {
        
//     // }

//     private getTagsAroundTextPiece(textPiece: TTextPiece, html: string) : string[]
//     {
//         const tagsOpen = this.getTagsOpen(html, textPiece.indexStart);
//         const tagsClose = this.getTagsClose(html, textPiece.indexEnd);

//         for (let i = 0; i < tagsOpen.length; i++) {
//             tagsOpen[i] = tagsOpen[i].replace('<', '');
//             tagsOpen[i] = tagsOpen[i].replace('>', '');
//             tagsOpen[i] = tagsOpen[i].replace('/', '');
//         }

//         for (let i = 0; i < tagsClose.length; i++) {
//             tagsClose[i] = tagsClose[i].replace('<', '');
//             tagsClose[i] = tagsClose[i].replace('>', '');
//             tagsClose[i] = tagsClose[i].replace('/', '');
//         }

//         // Logger.debug('---Tags from textPiece:' + html.slice(textPiece.indexStart, textPiece.indexEnd));
//         // Logger.debug(tagsOpen);
//         // Logger.debug('---');
//         // Logger.debug(tagsClose);
//         // Logger.debug('---');

//         const tagsValid: string[] = [];

//         for (let iOpen = 0; iOpen < tagsOpen.length; iOpen++) {
//             const tagOpen = tagsOpen[iOpen];
            
//             for (let iClose = 0; iClose < tagsClose.length; iClose++) {
//                 const tagClose = tagsClose[iClose];
                
//                 if (tagOpen == tagClose)
//                 {
//                     tagsValid.push(tagOpen);
//                     break;
//                 }
//             }
//         }

//         return tagsValid;
//     }

//     private getValidTags(html: string, textPiece: TTextPiece): string[]
//     {
//         const tagsValid: string[] = [];
//         const chars = [...html];

//         for (let index = textPiece.indexStart; index >= 0; index--) {
//             const char = chars[index];
//             const charOneRight = chars[index + 1];
            
//             if (char == '<' && charOneRight != '/')
//             {
//                 const indexTagOpenOpen = index;
//                 let indexTagOpenClose = index;

//                 for (let indexTagOpenOpenToClose = indexTagOpenOpen; indexTagOpenOpenToClose < chars.length; indexTagOpenOpenToClose++) {
//                     const charOpenToClose = chars[indexTagOpenOpenToClose];

//                     if (charOpenToClose == '>')
//                     {
//                         indexTagOpenClose = indexTagOpenOpenToClose;
//                         break;
//                     }
//                 }

//                 if (indexTagOpenOpen == indexTagOpenClose)
//                 {
//                     continue;
//                 }

//                 const tagOpen = html.slice(indexTagOpenOpen + 1, indexTagOpenClose);

//                 if (tagOpen == "br")
//                 {
//                     tagsValid.push(tagOpen);
//                 }
//                 else
//                 {
//                     if (this.isValidClosingTag(html, tagOpen, indexTagOpenClose, textPiece))
//                     {
//                         tagsValid.push(tagOpen);
//                     }
//                 }
//             }
//         }

//         return tagsValid;
//     }

//     private isValidClosingTag(html: string, tagOpen: string, indexTagOpen: number, textPiece: TTextPiece): boolean
//     {
//         const chars = [...html];

//         for (let index = indexTagOpen; index < chars.length; index++) {
//             const char = chars[index];
//             const charPlusOne = chars[index + 1];

//             if (char == '<' && charPlusOne == '/')
//             {
//                 const indexCloseOpen = index + 2;

//                 for (let indexFindClose = indexCloseOpen; indexFindClose < chars.length; indexFindClose++) {
//                     const charFindClose = chars[indexFindClose];
                    
//                     if (charFindClose == '>')
//                     {
//                         const tagClose = html.slice(indexCloseOpen, indexFindClose);

//                         if (tagClose == tagOpen)
//                         {
//                             if (indexCloseOpen >= textPiece.indexEnd)
//                             {
//                                 return true;
//                             }

//                             return false;
//                         }
//                     }
//                 }
//             }
//         }

//         return false;
//     }

//     private getTagsOpen(html: string, indexLeft: number) : string[]
//     {
//         const chars = [...html];
//         const tagsOpen: string[] = [];

//         for (let iLeft = indexLeft; iLeft >= 0; iLeft--) 
//         {
//             const charLeft = chars[iLeft];
//             const charLeftOneRight = chars[iLeft + 1];

//             if (charLeft == '<' && charLeftOneRight != '/')
//             {
//                 for (let iLeftToRight = iLeft; iLeftToRight < chars.length; iLeftToRight++) {
//                     const charLeftToRight = chars[iLeftToRight];
                    
//                     if (charLeftToRight == '>')
//                     {
//                         tagsOpen.push(html.slice(iLeft, iLeftToRight + 1));
//                         break;
//                     }
//                 }
//             }
//         }

//         return tagsOpen;
//     }

//     private getTagsClose(html: string, indexRight: number) : string[]
//     {
//         const chars = [...html];
//         const tagsClosed: string[] = [];

//         for (let iRight = indexRight; iRight < chars.length; iRight++) 
//         {
//             const charRight = chars[iRight];
//             const charRightOneRight = chars[iRight + 1];
            
//             if (charRight == '<' && charRightOneRight == '/')
//             {
//                 for (let iRightToRight = iRight; iRightToRight < chars.length; iRightToRight++) {
//                     const charLeftToRight = html[iRightToRight];
                    
//                     if (charLeftToRight == '>')
//                     {
//                         tagsClosed.push(html.slice(iRight, iRightToRight + 1));
//                         break;
//                     }
//                 }
//             }
//         }

//         return tagsClosed;
//     }

//     private getTextPieces(html: string): TTextPiece[]
//     {
//         const textPieces: TTextPiece[] = [];
//         const chars = [...html];

//         const charsCmdOpen = [...this.injectorService.getCharsCommandoOpen()];

//         for (let i1 = 0; i1 < chars.length; i1++) 
//         {
//             const charA = chars[i1];
            
//             if (charA == '>')
//             {
//                 for (let i2 = i1 + 1; i2 < chars.length; i2++) {
//                     const charB = chars[i2];
                    
//                     if (charB == '<')
//                     {
//                         if (i2 - i1 <= 1)
//                         {   
//                             break;
//                         }

//                         textPieces.push({
//                             indexStart: i1 + 1,
//                             indexEnd: i2
//                         });

//                         i1 = i2;
//                         break;
//                     }
//                 }
//             }

//             // if (charA == charsCmdOpen[0])
//             // {
//             //     const cmdResult = this.handlePossibleCmd(chars, i1);

//             //     if (cmdResult != undefined)
//             //     {
//             //         textPieces.push(cmdResult);
//             //         i1 = cmdResult.indexEnd;
//             //         console.log('indexEnd:' + i1);
//             //     }
//             // }
//         }

//         return textPieces;
//     }

//     private handlePossibleCmd(chars: string[], indexCurrent: number) : TTextPiece | undefined
//     {
//         const indexOpen = indexCurrent;
//         let indexClose = -1;

//         const charsCmdOpen = this.injectorService.getCharsCommandoOpen();
//         const charsCmdClose = this.injectorService.getCharsCommandoClose();
//         Logger.log("charsCmdOpen:");
//         Logger.log(charsCmdOpen);

//         let isOpened: boolean = false;
//         let iCharOpen = 0;

//         for (let i = indexCurrent; i < chars.length; i++) 
//         {
//             const char = chars[i];
//             const charOpen = charsCmdOpen[iCharOpen];

//             Logger.log("charOpenToCheck, char: " + char + ", charCmd: " + charOpen);

//             if (char != charOpen)
//             {
//                 break;
//             }

//             if (iCharOpen == charsCmdOpen.length - 1)
//             {
//                 isOpened = true;
//                 break;
//             }

//             iCharOpen++;
//         }

//         if (!isOpened)
//         {
//             return undefined;
//         }

//         let indexCloseStart = -1;

//         for (let index = 0; index < chars.length; index++) 
//         {
//             const char = chars[index];
            
//             if (char == charsCmdClose[0])
//             {
//                 indexCloseStart = index;
//                 break;
//             }
//         }

//         if (indexCloseStart == -1)
//         {
//             return undefined;
//         }

//         let isClosed: boolean = false;
//         let iCharClosed = 0;

//         for (let i = indexCloseStart; i < chars.length; i++) 
//         {
//             const char = chars[i];
//             const charClosed = charsCmdClose[iCharClosed];

//             Logger.log("charOpenToCheck, char: " + char + ", charCmd: " + charClosed);

//             if (char != charClosed)
//             {
//                 break;
//             }

//             if (iCharClosed == charsCmdClose.length - 1)
//             {
//                 isClosed = true;
//                 indexClose = i;
//                 break;
//             }

//             iCharClosed++;
//         }

//         if (!isClosed)
//         {
//             return undefined;
//         }

//         Logger.log("success");

//         return { indexStart: indexOpen, indexEnd: indexClose };
//     }

//     private getBookmarksCommandsFromText(text: string): TGeneratorModuleTextBookmark[]
//     {
//         const commandosInText: TTextCommandoInText[] = this.injectorService.getCommandosInText(text);
//         const bookmarks: TGeneratorModuleTextBookmark[] = [];

//         for (let index = 0; index < commandosInText.length; index++) {
//             const element = commandosInText[index];
//             let category: 'general' | 'requirement' = 'general';
//             let data: any | undefined = undefined;

//             if (element.textCommando.commandoPath[0] == 'reqs')
//             {
//                 category = 'requirement';
//             }
            
//             const bookmark: TBookmark = 
//             {
//                 idBookmark: element.textCommando.commandoText + '|' + randomUUID(),
//                 content: element.textCommando.commandoTextFull,
//                 category: category
//             }

//             bookmarks.push({bookmark: bookmark, indexStart: element.indexStart, indexEnd: element.indexEnd });
//         }
        
//         return bookmarks;

//         // const charsCmdOpen = this.injectorService.getCharsCommandoOpen();
//         // const charsCmdClose = this.injectorService.getCharsCommandoClose();

//         // let indexCurrent = 0;

//         // while (indexCurrent < text.length)
//         // {
//         //     const indexOpen = text.indexOf(charsCmdOpen, indexCurrent);

//         //     if (indexOpen == -1)
//         //     {
//         //         break;
//         //     }

//         //     indexCurrent = indexOpen + charsCmdOpen.length;

//         //     const indexClose = text.indexOf(charsCmdClose, indexCurrent);

//         //     if (indexClose == -1)
//         //     {
//         //         continue;
//         //     }

//         //     indexCurrent = indexClose + charsCmdClose.length;

//         //     const content = text.slice(indexOpen, indexClose + charsCmdClose.length);
//         //     const idBookmark = content + '|' + randomUUID();


//         //     const bookmark: TBookmark = {
//         //         idBookmark: idBookmark,
//         //         category: 
//         //     }

//         //     bookmarks.push({indexStart: indexOpen, indexEnd: indexClose + charsCmdClose.length, content: content, bookmark: idBookmark})
//         //     console.log(bookmarks[bookmarks.length - 1]);
//         // }

//         // Logger.debug(bookmarks);
//         // return bookmarks;
//     }
// }

// export type TTextPiece =
// {
//     indexStart: number;
//     indexEnd: number;
// }

// export type TTextSlice =
// {
//     text: string;
//     bookmark?: TGeneratorModuleTextBookmark;
// }