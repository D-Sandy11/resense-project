import { FormInstance } from "antd";
export interface IProgramListComponentProps {
  toggleProdgramInfoModalOpen: () => void;
  isProdgramInfoModalOpen: boolean;
  handleFormSubmit: () => void;
  handleDraft: () => void;
}

interface IProgramOnboard {}
interface IProgramInfoModalProps {
  form: FormInstance;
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
