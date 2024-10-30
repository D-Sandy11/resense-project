import React, { useEffect, useState } from "react";

import {
  ICreateEmployeeNumberSeriesRequest,
  IEmployeeNumberSeriesActionPopoverContainer,
  IErrorResponse,
} from "@/features/Employees/EmployeesSettings/Masters/EmployeeNumberSeries/EmployeeNumberSeries";

import {
  ACTIVE,
  DELETE,
  DELETE_FORM,
  EDIT,
  INACTIVE,
  UPDATE_FORM,
} from "@/features/Employees/EmployeesSettings/Masters/EmployeeNumberSeries/constants";

import { AntdForm } from "@/core/AntdWrappers";

import {
  useDeleteEmployeeNumberSeriesMutation,
  useFetchSingleEmployeeNumberSeriesQuery,
  useUpdateEmployeeNumberSeriesMutation,
} from "@/features/Employees/EmployeesSettings/Masters/EmployeeNumberSeries/api";

import { skipToken } from "@reduxjs/toolkit/query";

import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import EmployeeNumberSeriesModalBody from "@/features/Employees/EmployeesSettings/Masters/EmployeeNumberSeries/component/EmployeeNumberSeriesModalBody";
import translator from "@/i18n/translator";

const EmployeeNumberSeriesActionPopoverContainer: React.FC<IEmployeeNumberSeriesActionPopoverContainer> = ({
  item,
  actionList,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");

  const isDeleteAction = selectedAction === DELETE;
  const isEditAction = selectedAction === EDIT;

  const formName = isDeleteAction ? DELETE_FORM : UPDATE_FORM;
  const [form] = AntdForm.useForm();

  const { data, refetch: refetchEmployeeNumberSeries } = useFetchSingleEmployeeNumberSeriesQuery(
    isModalOpen
      ? {
          uid: item.attributes.uid,
        }
      : skipToken,
  );

  const togglePopoverOpen = () => setIsOpen(!isOpen);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const [updateEmployeeNumberSeries] = useUpdateEmployeeNumberSeriesMutation();
  const [deleteEmployeeNumberSeries] = useDeleteEmployeeNumberSeriesMutation();

  const initialValues = data?.data.attributes;

  const handleOnUpdate = async (values: ICreateEmployeeNumberSeriesRequest) => {
    const transformedValues = {
      ...values,
      status: values.status ? ACTIVE : INACTIVE,
    };

    const response = await updateEmployeeNumberSeries({
      uid: item?.attributes?.uid,
      employee_num_series: transformedValues,
    });
    const { data } = response;
    if (data?.success) {
      toggleModal();
    } else {
      const error = response.error as IErrorResponse;

      const fieldErrors = Object.entries(error.data).map(([field, errorMessages]) => ({
        name: field,
        errors: Array.isArray(errorMessages) ? errorMessages : [errorMessages as string],
      }));
      form.setFields(fieldErrors);
    }
  };

  const handleOnDelete = async () => {
    try {
      const response = await deleteEmployeeNumberSeries(item.attributes.uid || "");

      if (response.data?.success) {
        toggleModal();
      }
    } catch (error) {
      console.error("Error during employee number series deletion:", error);
    }
  };

  useEffect(() => {
    if (isModalOpen) {
      refetchEmployeeNumberSeries();
    }
  }, [isModalOpen, refetchEmployeeNumberSeries]);

  return (
    <NewCustomActionPopoverComponent
      formName={formName}
      form={form}
      isOpen={isOpen}
      selectedAction={selectedAction}
      togglePopoverOpen={togglePopoverOpen}
      setSelectedAction={setSelectedAction}
      width={700}
      actionListArray={actionList}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      className={
        isDeleteAction
          ? "rs-org-modal rs-org-modal-sm scrollable-modal"
          : "rs-org-modal rs-org-modal-md scrollable-modal"
      }
    >
      {isModalOpen && (
        <EmployeeNumberSeriesModalBody
          form={form}
          formName={formName}
          handleFormSubmit={isDeleteAction ? handleOnDelete : handleOnUpdate}
          initialValues={initialValues}
          isDeleteAction={isDeleteAction}
          isEditAction={isEditAction}
          title={translator("employeeMasters.employeeNumberSeries.edit")}
        />
      )}
    </NewCustomActionPopoverComponent>
  );
};

export default EmployeeNumberSeriesActionPopoverContainer;
