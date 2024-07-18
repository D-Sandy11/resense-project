import React, { useState } from "react";
import { useFormik } from "formik";
import { skipToken } from "@reduxjs/toolkit/query";
import { RadioChangeEvent } from "antd";

import BankAccountModalBody from "@/features/Settings/BankAccounts/components/BankAccountModalBody";

import CustomActionPopoverComponent from "@/shared/CustomActionPopover";
import {
  useDeleteBankAccountMutation,
  useEditBankAccountMutation,
  useFetchBankAccountDetailsQuery,
  useSelectEducationaUnitListQuery,
  useSelectListQuery,
  useShowBankAccountDetailsQuery,
} from "@/features/Settings/BankAccounts/api";

import {
  deleteIntialValues,
  deleteValidationSchema,
  programActionList,
  validationSchema,
} from "@/features/Settings/BankAccounts/utils";

import {
  IActionPopOverContainerprops,
  IAddBankAccount,
  IUpdateBankAccount,
} from "@/features/Settings/BankAccounts/AddBankAccount";
import { DELETE, EDIT, MANUAL, SELECT } from "@/features/Settings/constants";

import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

const ActionPopOverContainer: React.FC<IActionPopOverContainerprops> = ({ item }) => {
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  const [editBankAccount] = useEditBankAccountMutation();
  const [deleteBankAccount] = useDeleteBankAccountMutation();

  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleAddAccount = () => setIsModalOpen(!isModalOpen);

  const [bankNameInput, setBankNameInput] = useState(MANUAL);
  const handleRadioChange = (e: RadioChangeEvent) => {
    setBankNameInput(e.target.value);
    formik.resetForm();
  };

  const [selectedAction, setSelectedAction] = useState("");

  const isDeleteAction = selectedAction === DELETE;

  const { data: educationalUnitData } = useSelectEducationaUnitListQuery(isModalOpen ? {} : skipToken);
  const { data: selectListData } = useSelectListQuery(isModalOpen && bankNameInput == SELECT ? {} : skipToken);
  const { data: bankAccountData } = useShowBankAccountDetailsQuery(
    isModalOpen
      ? {
          uid: item.attributes.uid,
        }
      : skipToken,
  );

  const { refetch: refetchBankAccountDetails } = useFetchBankAccountDetailsQuery();

  const handleOnUpdate = async (values: IUpdateBankAccount) => {
    const bankData: IUpdateBankAccount = {
      name: values.name,
      branch: values.branch,
      ifsc: values.ifsc,
      account_number: values.account_number,
      edu_unit_uid: values.edu_unit_uid,
    };

    const response = await editBankAccount({
      id: item.attributes.uid,
      bank_account: bankData,
    });
    const { data } = response;
    if (data?.success) {
      toggleAddAccount();
      formik.resetForm();
    }
  };

  const handleOnDelete = async () => {
    const { data } = await deleteBankAccount(item.attributes.uid);
    if (data?.success) {
      toggleAddAccount();
      formik.resetForm();
      refetchBankAccountDetails();
    }
  };

  const handleOnSubmit = (values: IUpdateBankAccount) => {
    switch (selectedAction) {
      case EDIT:
        return handleOnUpdate(values);
      case DELETE:
        return handleOnDelete();
      default:
        break;
    }
  };

  const bankAccountValues: IAddBankAccount = {
    edu_unit_uid: bankAccountData?.data?.attributes?.edu_unit_uid || "",
    name: bankAccountData?.data?.attributes?.name,
    branch: bankAccountData?.data?.attributes?.branch,
    ifsc: bankAccountData?.data?.attributes?.ifsc,
    account_number: bankAccountData?.data?.attributes?.account_number,
    edu_unit_name: bankAccountData?.data?.attributes?.edu_unit_name,
  };

  const formik = useFormik({
    initialValues: isDeleteAction ? deleteIntialValues : bankAccountValues,
    validationSchema: isDeleteAction ? deleteValidationSchema : validationSchema(bankNameInput),
    onSubmit: (values) => {
      handleOnSubmit(values as IUpdateBankAccount);
    },
    enableReinitialize: true,
  });

  return (
    <CustomActionPopoverComponent
      formik={formik}
      actionListArray={programActionList()}
      isOpen={isOpen}
      selectedAction={selectedAction}
      togglePopoverOpen={togglePopoverOpen}
      setSelectedAction={setSelectedAction}
      width={700}
      isModalOpen={isModalOpen}
      isPrimaryButtonDisabled={formik.isValid && !formik.dirty}
      toggleModal={toggleAddAccount}
      className="rs-org-modal rs-org-modal-md"
    >
      <BankAccountModalBody
        formik={formik}
        selectedAction={selectedAction}
        bankAccountValues={bankAccountValues}
        selectedEducationalUnit={bankAccountValues.edu_unit_uid}
        selectlist={selectListData?.data?.list_of_banks || []}
        eduactionalListOptions={educationalUnitData?.data?.educational_unit_list || []}
        selectEducationalUnit={attributes.organisation_type}
        bankNameInput={bankNameInput}
        handleRadioChange={handleRadioChange}
      />
    </CustomActionPopoverComponent>
  );
};

export default ActionPopOverContainer;
