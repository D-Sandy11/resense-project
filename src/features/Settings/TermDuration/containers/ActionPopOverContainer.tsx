import React, { useState } from "react";
import { useFormik } from "formik";
import { skipToken } from "@reduxjs/toolkit/query";
import { RadioChangeEvent } from "antd";

import TermDurationEditForm from "@/features/Settings/TermDuration/components/TermDurationEditModal";

import CustomActionPopoverComponent from "@/shared/CustomActionPopover";
import {
  useDeleteBankAccountMutation,
  useEditBankAccountMutation,
  useSelectEducationaUnitListQuery,
  useSelectListQuery,
  useShowBankAccountDetailsQuery,
} from "@/features/Settings/BankAccounts/api";

import { deleteIntialValues, deleteValidationSchema, validationSchema } from "@/features/Settings/BankAccounts/utils";

import {
  IActionPopOverContainerprops,
  IAddBankAccount,
  IUpdateBankAccount,
} from "@/features/Settings/BankAccounts/AddBankAccount";
import { DELETE, EDIT, MANUAL, SELECT } from "@/features/Settings/constants";
import { programActionList, termDurationEditValidationSchema, termDurationInitialValues } from "../utils";

const ActionPopOverContainer: React.FC<IActionPopOverContainerprops> = ({ item }) => {
  const [editBankAccount] = useEditBankAccountMutation();

  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleEditModal = () => setIsModalOpen(!isModalOpen);

  const [selectedAction, setSelectedAction] = useState("");

  //   const { data: educationalUnitData } = useSelectEducationaUnitListQuery(isModalOpen ? {} : skipToken);
  //   const { data: selectListData } = useSelectListQuery(isModalOpen && bankNameInput == SELECT ? {} : skipToken);
  //   const { data: bankAccountData } = useShowBankAccountDetailsQuery(
  //     isModalOpen
  //       ? {
  //           uid: item.attributes.uid,
  //         }
  //       : skipToken,
  //   );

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
      toggleEditModal();
      formik.resetForm();
    }
  };

  const formik = useFormik({
    initialValues: termDurationInitialValues,
    validationSchema: termDurationEditValidationSchema,
    onSubmit: (values, { setSubmitting }) => {
      //Remove is console after API implementation.
      console.log("Form submitted with values:", values);
      //handleOnUpdate(values);
      setSubmitting(false);
    },
    enableReinitialize: true,
  });

  //   const handleFormSubmit = () => {
  //     formik.handleSubmit();
  //   };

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
      toggleModal={toggleEditModal}
      className="rs-org-modal rs-org-modal-md"
    >
      <TermDurationEditForm
        setFieldValue={formik.setFieldValue}
        values={formik.values}
        errors={formik.errors}
        touched={formik.touched}
      />
    </CustomActionPopoverComponent>
  );
};

export default ActionPopOverContainer;
