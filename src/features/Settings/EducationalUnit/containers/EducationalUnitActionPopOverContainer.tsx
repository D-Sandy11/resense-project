import React, { useEffect, useState } from "react";

import { AntdForm } from "@/core/AntdWrappers";

import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";
import EducationalUnitModalBody from "@/features/Settings/EducationalUnit/components/EducationalUnitModalBody";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import bankAccountApi from "@/features/Settings/BankAccounts/api";
import employeeApi from "@/features/Employees/EmployeesRecords/api";
import departmentsApi from "@/features/Settings/Departments/api";
import {
  useDeleteEducationalUnitMutation,
  useShowEducationalUnitQuery,
  useUpdateEducationalUnitMutation,
} from "@/features/Settings/EducationalUnit/api";

import { educationalActionList } from "@/features/Settings/EducationalUnit/utils";

import {
  IEducationalUnitActionPopOverContainer,
  IEducationalData,
  IEducationalRequestData,
  IEducationalUnitResponseData,
} from "@/features/Settings/EducationalUnit/educational";
import { DELETE } from "@/features/Settings/constants";
import { IErrorResponse } from "@/features/Settings/settings";
import { skipToken } from "@reduxjs/toolkit/query";
import { RootState } from "@/redux/store";
import { FORM_KEYS } from "@/features/Settings/EducationalUnit/constants";

const { NAME } = FORM_KEYS;

const EducationalUnitActionPopOverContainer: React.FC<IEducationalUnitActionPopOverContainer> = ({ item }) => {
  const dispatch = useAppDispatch();

  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  // Create new educational unit popover state and toggle function
  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  // Create new educational unit modal state and toggle function
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const [initialValues, setInitialValues] = useState<IEducationalData>();

  //state to maintain selected action
  const [selectedAction, setSelectedAction] = useState("");

  // Update faculty of study mutation
  const [updateEducationalUnitMutation] = useUpdateEducationalUnitMutation();

  // Delete faculty of study mutation
  const [deleteEducationalUnitMutation] = useDeleteEducationalUnitMutation();

  //fetch particular Educational Unit data
  const { data: educationalUnit, refetch: refetchEducationUnit } = useShowEducationalUnitQuery(
    isModalOpen ? { uid: item.attributes.uid } : skipToken,
  );

  // Create a form For Edit instance
  const [form] = AntdForm.useForm();
  const formName = "EditEducationalUnitForm";
  AntdForm.useWatch(NAME, form);

  const isDeleteAction = selectedAction === DELETE;

  useEffect(() => {
    if (educationalUnit) {
      setInitialValues({
        name: educationalUnit.data.attributes.name,
        code: educationalUnit.data.attributes.code,
      });
      form.setFieldsValue({
        name: educationalUnit.data.attributes.name,
        code: educationalUnit.data.attributes.code,
      });
    }
  }, [educationalUnit, form]);

  //On Update Button Click Event
  const handleOnUpdate = async (values: IEducationalData) => {
    const educationalData: IEducationalRequestData = {
      educational_unit: {
        name: values.name,
        code: values.code,
      },
    };
    const response: IEducationalUnitResponseData = await updateEducationalUnitMutation({
      educationalId: item.attributes.uid,
      data: educationalData,
    });
    const { data } = response;

    if (data?.success) {
      toggleModal();
      form.resetFields();
      dispatch(bankAccountApi.util.invalidateTags(["educationalList"]));
      dispatch(employeeApi.util.invalidateTags(["employeeDropdownList"]));
      dispatch(departmentsApi.util.invalidateTags(["deparmentDropdownList"]));
    }
  };

  //On Delete Button Click Event
  const handleOnDelete = async () => {
    const response: IEducationalUnitResponseData = await deleteEducationalUnitMutation(item.attributes.uid);
    const { data } = response;

    if (data?.success) {
      toggleModal();
      dispatch(bankAccountApi.util.invalidateTags(["educationalList"]));
      dispatch(employeeApi.util.invalidateTags(["employeeDropdownList"]));
      dispatch(departmentsApi.util.invalidateTags(["deparmentDropdownList"]));
    } else {
      const error = response.error as IErrorResponse;

      const fieldErrors = Object.entries(error.data).map(([field, errorMessages]) => ({
        name: field,
        errors: Array.isArray(errorMessages) ? errorMessages : [errorMessages as string],
      }));
      form.setFields(fieldErrors);
    }
  };

  useEffect(() => {
    if (isModalOpen) {
      refetchEducationUnit();
    }
  }, [refetchEducationUnit, isModalOpen]);

  return (
    <NewCustomActionPopoverComponent
      formName={formName}
      form={form}
      actionListArray={educationalActionList(item?.attributes?.is_removable)}
      isOpen={isOpen}
      selectedAction={selectedAction || ""}
      togglePopoverOpen={togglePopoverOpen}
      setSelectedAction={setSelectedAction}
      width={600}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      className="rs-org-modal rs-org-modal-sm"
    >
      <EducationalUnitModalBody
        form={form}
        formName={formName}
        handleOnSubmit={isDeleteAction ? handleOnDelete : handleOnUpdate}
        initialValues={initialValues}
        isDeleteAction={isDeleteAction}
        orgName={attributes.organisation_name}
      />
    </NewCustomActionPopoverComponent>
  );
};

export default EducationalUnitActionPopOverContainer;
