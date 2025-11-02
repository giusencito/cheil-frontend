export type codeAnswer = 200 | 500 | 403 | 401 | 400 | 0;
export interface IResponseApi {
  code: codeAnswer;
  message: string;
}
export interface IOpenPanel {
  openPanel: boolean;
  closePanel: React.Dispatch<React.SetStateAction<boolean>>;
  reload: () => void;
}
export interface IItemComboBaseDTO {
  key: string;
  text: string;
}