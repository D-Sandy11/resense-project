import { useFormik } from "formik";
import { useState } from "react";
import { skipToken } from "@reduxjs/toolkit/query";
import { RadioChangeEvent } from "antd";

import BankAccountsComponent from "@/features/Settings/BankAccounts/components/index";

import {
  useAddBankAccountMutation,
  useFetchBankAccountDetailsQuery,
  useSelectEducationaUnitListQuery,
  useSelectListQuery,
} from "@/features/Settings/BankAccounts/api";

import { IAddBankAccount } from "@/features/Settings/BankAccounts/AddBankAccount";
import { MANUAL, SELECT } from "@/features/Settings/constants";

import { initialValues, validationSchema } from "@/features/Settings/BankAccounts/utils";
import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

const BankAccounts: React.FC = () => {
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleAddAccount = () => setIsModalOpen(!isModalOpen);

  const [bankNameInput, setBankNameInput] = useState(MANUAL);
  const handleRadioChange = (e: RadioChangeEvent) => {
    setBankNameInput(e.target.value);
    formik.resetForm();
  };

  const [addBankAccount] = useAddBankAccountMutation();

  const { data: bankAccountDataList } = useFetchBankAccountDetailsQuery();
  const { data: selectListData } = useSelectListQuery(isModalOpen && bankNameInput == SELECT ? {} : skipToken);
  const { data: educationalUnitData } = useSelectEducationaUnitListQuery(isModalOpen ? {} : skipToken);

  const handleOnCancel = () => {
    toggleAddAccount();
    formik.resetForm();
  };

  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: validationSchema(bankNameInput),
    onSubmit: (values) => handleOnSubmit(values),
  });

  const handleOnSubmit = async (values: IAddBankAccount) => {
    const { data } = await addBankAccount({
      name: values.name,
      branch: values.branch,
      ifsc: values.ifsc,
      account_number: values.account_number,
      edu_unit_uid: values.edu_unit_uid,
    });

    if (data?.success) {
      toggleAddAccount();
      formik.resetForm();
    }
  };

  const handleFormSubmit = () => {
    formik.handleSubmit();
  };

  return (
    <BankAccountsComponent
      selectlist={selectListData?.data?.list_of_banks || []}
      dataSource={bankAccountDataList?.data || []}
      handleFormSubmit={handleFormSubmit}
      formik={formik}
      handleOnCancel={handleOnCancel}
      toggleAddAccount={toggleAddAccount}
      isModalOpen={isModalOpen}
      educationListOptions={educationalUnitData?.data?.educational_unit_list || []}
      bankNameInput={bankNameInput}
      handleRadioChange={handleRadioChange}
      selectEducationalUnit={attributes.organisation_type}
    />
  );
};

export default BankAccounts;
