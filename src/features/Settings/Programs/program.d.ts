import { FormInstance } from "antd";
export interface IProgramListComponentProps {
  toggleProdgramInfoModalOpen: () => void;
  isProdgramInfoModalOpen: boolean;
  handleFormSubmit: () => void;
  handleDraft: () => void;
}

interface IProgramOnboard {
  cbcSelected: boolean;
  handleCbcChange: (e: RadioChangeEvent) => void;
  next: () => Promise<void>;
  prev: () => void;
  handleFinish: () => Promise<void>;
  handleSecondaryButtonClick: () => Promise;
  form: FormInstance;
  current: number;
  handleRadioChange: (e: RadioChangeEvent) => void;
  selectedOption: string;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  inputValue: string;
}
interface IProgramInfoModalProps {
  form: FormInstance;
  cbcSelected: boolean;
  handleCbcChange: (e: RadioChangeEvent) => void;
  handleFinish: () => Promise<void>;
  handleRadioChange: (e: RadioChangeEvent) => void;
  selectedOption: string;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  inputValue: string;
}
interface IBatchWiseInfoModalProps {
  form: FormInstance;
}
interface IProgramStructureModalProps {
  form: FormInstance;
}
interface IQualificationModalProps {
  form: FormInstance;
}
