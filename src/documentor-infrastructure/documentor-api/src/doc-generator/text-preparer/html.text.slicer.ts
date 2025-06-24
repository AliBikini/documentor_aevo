import { Logger } from '@nestjs/common';
import { TTextSlice } from '../text.slice';

export class HtmlTextSlicer {
  public sliceText(htmlText: string): TTextSlice[] {
    const paragraphs = this.getParagraphs(htmlText);
    const textSlices: TTextSlice[] = [];

    for (let index = 0; index < paragraphs.length; index++) {
      const paragraph = paragraphs[index];

      if (index > 0) {
        textSlices.push({
          break: 1,
          isBold: false,
          isItalic: false,
          text: '',
        });
      }

      const textPieces = this.getTextPieces(paragraph);

      for (let i = 0; i < textPieces.length; i++) {
        const tags: string[] = this.getValidTags(paragraph, textPieces[i]);

        const text: string = paragraph.slice(
          textPieces[i].indexStart,
          textPieces[i].indexEnd,
        );

        let isStrong: boolean = false;

        if (this.isHasTag('strong', tags)) {
          isStrong = true;
        }

        let isItalic: boolean = false;

        if (this.isHasTag('em', tags)) {
          isItalic = true;
        }

        let isBreak: number = 0;

        if (this.isHasTag('br', tags)) {
          isBreak = 1;
        }

        const textSlice: TTextSlice = {
          text: text,
          isBold: isStrong,
          isItalic: isItalic,
          break: isBreak,
        };
        textSlices.push(textSlice);
      }
    }

    return textSlices;
  }

  private isHasTag(tag: string, tags: string[]): boolean {
    for (let i = 0; i < tags.length; i++) {
      if (tag == tags[i]) {
        return true;
      }
    }

    return false;
  }

  private getValidTags(html: string, textPiece: TTextPiece): string[] {
    const tagsValid: string[] = [];
    const chars = [...html];

    for (let index = textPiece.indexStart; index >= 0; index--) {
      const char = chars[index];
      const charOneRight = chars[index + 1];

      if (char == '<' && charOneRight != '/') {
        const indexTagOpenOpen = index;
        let indexTagOpenClose = index;

        for (
          let indexTagOpenOpenToClose = indexTagOpenOpen;
          indexTagOpenOpenToClose < chars.length;
          indexTagOpenOpenToClose++
        ) {
          const charOpenToClose = chars[indexTagOpenOpenToClose];

          if (charOpenToClose == '>') {
            indexTagOpenClose = indexTagOpenOpenToClose;
            break;
          }
        }

        if (indexTagOpenOpen == indexTagOpenClose) {
          continue;
        }

        const tagOpen = html.slice(indexTagOpenOpen + 1, indexTagOpenClose);

        if (tagOpen == 'br') {
          tagsValid.push(tagOpen);
        } else {
          if (
            this.isValidClosingTag(html, tagOpen, indexTagOpenClose, textPiece)
          ) {
            tagsValid.push(tagOpen);
          }
        }
      }
    }

    return tagsValid;
  }

  private isValidClosingTag(
    html: string,
    tagOpen: string,
    indexTagOpen: number,
    textPiece: TTextPiece,
  ): boolean {
    const chars = [...html];

    for (let index = indexTagOpen; index < chars.length; index++) {
      const char = chars[index];
      const charPlusOne = chars[index + 1];

      if (char == '<' && charPlusOne == '/') {
        const indexCloseOpen = index + 2;

        for (
          let indexFindClose = indexCloseOpen;
          indexFindClose < chars.length;
          indexFindClose++
        ) {
          const charFindClose = chars[indexFindClose];

          if (charFindClose == '>') {
            const tagClose = html.slice(indexCloseOpen, indexFindClose);

            if (tagClose == tagOpen) {
              if (indexCloseOpen >= textPiece.indexEnd) {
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

  private getTextPieces(html: string): TTextPiece[] {
    const textPieces: TTextPiece[] = [];
    const chars = [...html];

    for (let i1 = 0; i1 < chars.length; i1++) {
      const charA = chars[i1];

      if (charA == '>') {
        for (let i2 = i1 + 1; i2 < chars.length; i2++) {
          const charB = chars[i2];

          if (charB == '<') {
            if (i2 - i1 <= 1) {
              break;
            }

            textPieces.push({
              indexStart: i1 + 1,
              indexEnd: i2,
            });

            i1 = i2;
            break;
          }
        }
      }
    }

    return textPieces;
  }

  private getParagraphs(html: string): string[] {
    const paragraphs: string[] = [];

    let indexParagraphOpen = html.indexOf('<p>');

    if (indexParagraphOpen != -1) {
      while (indexParagraphOpen != -1) {
        indexParagraphOpen = html.indexOf('<p>');
        const indexParagraphClose = html.indexOf('</p>') + 4;

        if (indexParagraphOpen == -1 || indexParagraphClose == -1) {
          break;
        }

        paragraphs.push(html.slice(indexParagraphOpen, indexParagraphClose));
        html.slice(indexParagraphOpen, indexParagraphClose);
        html = html.slice(indexParagraphClose);
      }
    } else {
      paragraphs.push(html);
    }

    return paragraphs;
  }
}

export type TTextPiece = {
  indexStart: number;
  indexEnd: number;
};
