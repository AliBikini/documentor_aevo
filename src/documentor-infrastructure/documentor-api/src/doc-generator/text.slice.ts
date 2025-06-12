export type TTextSlice = {
  text: string;
  isBold: boolean;
  isItalic: boolean;
  break: number;
  bookmark?: TTextSliceBookmark;
};

export type TTextSliceBookmark = {
  id: string;
  tag: string;
  data?: any[];
};
