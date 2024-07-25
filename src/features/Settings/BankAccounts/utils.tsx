import * as Yup from "yup";

import translator from "@/i18n/translator";

import ActionPopOverContainer from "./containers/ActionPopOverContainer";

import { bankNameRegx, ifscExp, numberExp } from "@/utils/constants/validateConstant";

import {
  IAddBankAccount,
  IBankAccountList,
  IDeleteInitialValues,
} from "@/features/Settings/BankAccounts/AddBankAccount";
import { DELETE, EDIT, MANUAL } from "@/features/Settings/constants";

interface IBankInitialValues {
  name: string;
  branch: string;
  ifsc: string;
  account_number: string;
  edu_unit_uid?: string;
}

export const deleteIntialValues: IDeleteInitialValues = {
  confirmDelete: false,
};

export const initialValues: IBankInitialValues = {
  name: "",
  branch: "",
  ifsc: "",
  account_number: "",
  edu_unit_uid: "",
};

export const updateBankAccountValues = (item: IAddBankAccount) => {
  return {
    edu_unit_uid: item?.edu_unit_uid,
    name: item?.name,
    branch: item?.branch,
    ifsc: item?.ifsc,
    account_number: item?.account_number,
  };
};

export const validationSchema = (bankNameInput: string) =>
  Yup.object().shape({
    edu_unit_uid: Yup.string(),
    name: Yup.string()
      .required(
        bankNameInput === MANUAL
          ? "settings.bankaccounts.validation.bankNameRequired"
          : "settings.bankaccounts.validation.selectBankNameRequired",
      )
      .min(2, "settings.bankaccounts.validation.bankNameTooShort")
      .max(50, "settings.bankaccounts.validation.bankNameTooLong")
      .matches(bankNameRegx, "settings.bankaccounts.validation.bankNameAlphabetic"),
    branch: Yup.string()
      .required("settings.bankaccounts.validation.branchRequired")
      .min(2, "settings.bankaccounts.validation.branchTooShort")
      .max(50, "settings.bankaccounts.validation.branchTooLong")
      .matches(bankNameRegx, "settings.bankaccounts.validation.branchAlphabetic"),
    ifsc: Yup.string()
      .required("settings.bankaccounts.validation.ifscRequired")
      .length(11, "settings.bankaccounts.validation.ifscTooShort")
      .matches(ifscExp, "settings.bankaccounts.validation.ifscAlphanumeric"),
    account_number: Yup.string()
      .required("settings.bankaccounts.validation.accountNumberRequired")
      .min(11, "settings.bankaccounts.validation.accountNumberTooShort")
      .max(16, "settings.bankaccounts.validation.accountNumberTooLong")
      .matches(numberExp, "settings.bankaccounts.validation.accountNumberNumericOnly"),
  });

export const deleteValidationSchema = Yup.object().shape({
  confirmDelete: Yup.bool().oneOf([true], translator("Please tick the checkbox")),
});

export const programActionList = () => [
  {
    key: EDIT,
    value: "modal.edit",
    modalTitle: translator("settings.bankaccounts.addBankAccount.editTitle"),
  },
  {
    key: DELETE,
    value: "modal.delete",
    modalTitle: translator("settings.bankaccounts.addBankAccount.deleteTitle"),
  },
];

export const columns = (showEduUnitName: boolean) => {
  const commonColumns = [
    {
      title: translator("settings.bankaccounts.bankName"),
      dataIndex: ["attributes", "name"],
      key: "name",
    },
    {
      title: translator("settings.bankaccounts.branch"),
      dataIndex: ["attributes", "branch"],
      key: "branch",
    },
    {
      title: translator("settings.bankaccounts.ifsc"),
      dataIndex: ["attributes", "ifsc"],
      key: "ifsc",
    },
    {
      title: translator("settings.bankaccounts.accountNumber"),
      dataIndex: ["attributes", "account_number"],
      key: "account_number",
    },
    {
      title: translator("settings.bankaccounts.action"),
      key: "action",
      render: (item: IBankAccountList) => <ActionPopOverContainer item={item} />,
    },
  ];

  if (showEduUnitName) {
    commonColumns.unshift({
      title: translator("settings.bankaccounts.educationalUnit"),
      dataIndex: ["attributes", "edu_unit_name"],
      key: "edu_unit_name",
    });
  }

  return commonColumns;
};
