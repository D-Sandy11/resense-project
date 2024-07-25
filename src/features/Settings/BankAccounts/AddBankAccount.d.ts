import { RadioChangeEvent } from "antd";

export interface IBankAccount {
  id?: string;
  key?: string;
  uid: string;
  edu_unit_uid: string | undefined;
  name: string;
  branch: string;
  ifsc: string;
  account_number: string;
  edu_unit_name?: string;
}

export interface IAddBankAccount {
  name?: string | undefined;
  branch?: string | undefined;
  ifsc?: string | undefined;
  account_number?: string | undefined;
  edu_unit_uid?: string | undefined;
  edu_unit_name?: string;
}
export interface IUpdateBankAccount {
  id?: string;
  name: values.name;
  branch: values.branch;
  ifsc: values.ifsc;
  account_number: values.account_number;
  edu_unit_uid?: string;
}

export interface IBankAccountModalBodyProps {
  selectedAction: string;
  selectlist: ISelctListProps[] | [];
  bankAccountValues?: IAddBankAccount;
  selectedEducationalUnit?: string;
  selectedAction: string;
  formik: FormikProps<FormData>;
  eduactionalListOptions: ISelctListProps[];
  selectEducationalUnit?: string;
  bankNameInput?: string;
  handleRadioChange?: (e: RadioChangeEvent) => void;
}

export interface IBankAccountComponent {
  isModalOpen: boolean;
  handleOnCancel: () => void;
  handleFormSubmit: () => void;
  dataSource: IBankAccountList[];
  selectlist: ISelctListProps[];
  formik: FormikProps<IBankAccount>;
  toggleAddAccount: () => void;
  educationListOptions: ISelctListProps[];
  bankNameInput?: string;
  handleRadioChange?: (e: RadioChangeEvent) => void;
  selectEducationalUnit?: string;
}

export interface IBankAccountList {
  id: string;
  type: string;
  attributes: {
    uid: string;
    edu_unit_uid: string;
    name: string;
    branch: string;
    ifsc: string;
    account_number: string;
    edu_unit_name: string;
  };
}

export interface IBankAccountListResponse {
  success: boolean;
  data: IBankAccountList[];
  message: string;
}

export interface IBankAccountResponse {
  success: boolean;
  data: IBankAccountList;
  message: string;
}

export interface ISelectListResponse {
  success: boolean;
  data: {
    list_of_banks: ISelctListProps[];
  };
  message: string;
}

export interface IEducationalUnitResponse {
  success: boolean;
  data: {
    educational_unit_list: ISelctListProps[];
  };
  message: string;
}

export interface MutationResult {
  success: boolean;
  errors: [
    {
      status: number;
      detail: string;
    },
  ];
}

export interface IBankAccountApi {
  id: string;
  data: IBankAccount;
}

export interface ISelctListProps {
  value: string;
  label: string;
}

interface ISelectListResponse {
  data: {
    list_of_banks: ISelctListProps;
  };
}

export interface IActionPopOverContainerprops {
  item: IBankAccountList;
}

export interface IFetchBankRequest {
  uid: item.uid;
}

export interface IDeleteInitialValues {
  confirmDelete: boolean;
}
