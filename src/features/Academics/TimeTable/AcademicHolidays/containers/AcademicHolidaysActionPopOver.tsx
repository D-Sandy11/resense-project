import React, { useEffect, useState } from "react";

import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";

import { skipToken } from "@reduxjs/toolkit/query";
import { AntdForm } from "@/core/AntdWrappers";

import {
  useDeleteHolidayMutation,
  useGetHolidayQuery,
  useSelectEducationaUnitListQuery,
  useUpdateHolidayMutation,
} from "../api";

import { dateRangeConstants, DELETE, DELETE_FORM, NAME, UPDATE_FORM } from "../constants";
import AcademicHolidaysActionPopoverComponent from "../components/AcademicHolidaysActionspopover";

import { getMinMaxDateRangeBasedOnYear, initialValue, programActionList, updatedInitialValues } from "../utils";
import {
  IAcademicHolidaysActionPopOverContainerProps,
  IAttributes,
  ICreateModalValues,
  IDateRange,
} from "../AcademicHolidays";
import dayjs from "dayjs";
import { IErrorResponse } from "@/features/Settings/settings";

const AcademicHolidaysActionPopover: React.FC<IAcademicHolidaysActionPopOverContainerProps> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");
  const [initialValues, setInitialValues] = useState<ICreateModalValues>(initialValue);
  const [dateRange, setDateRange] = useState<IDateRange>(dateRangeConstants);
  const { edu_unit_uid }: { edu_unit_uid: string | null } = item.attributes;
  const isDeleteAction = selectedAction === DELETE;
  const formName = isDeleteAction ? DELETE_FORM : UPDATE_FORM;
  const [updateCourseCategoryMutation] = useUpdateHolidayMutation();
  const [deleteCourseCategoryMutation] = useDeleteHolidayMutation();
  const { data: educationalUnitData } = useSelectEducationaUnitListQuery(edu_unit_uid ? null : skipToken);
  const { data, refetch } = useGetHolidayQuery(isModalOpen ? { uid: item.attributes.uid } : skipToken);

  const [form] = AntdForm.useForm();

  useEffect(() => {
    if (isModalOpen) {
      refetch();
    }
  }, [isModalOpen, refetch]);

  useEffect(() => {
    if (data?.data?.attributes) {
      const updatedVals = data.data.attributes;
      const newInitialValues = updatedInitialValues(updatedVals, educationalUnitData);
      setDateRange(getMinMaxDateRangeBasedOnYear(newInitialValues?.year));
      setInitialValues(newInitialValues);
      form.setFieldsValue(newInitialValues);
    }
  }, [data, form]);

  const handleOnUpdate = async (values: IAttributes) => {
    const { name, date } = values;
    const payload = {
      academic_holidays: {
        name,
        date: dayjs(date).format("ddd, DD MMM YYYY"),
      },
    };

    const response = await updateCourseCategoryMutation({
      id: item.attributes.uid,
      data: payload,
    });
    const { data } = response;
    if (data?.success) {
      toggleModal();
      form.resetFields();
    } else {
      const error = response.error as IErrorResponse;
      const fieldErrors = Object.entries(error.data).map(([, errorMessages]) => ({
        name: NAME,
        errors: Array.isArray(errorMessages) ? errorMessages : [errorMessages as string],
      }));
      form.setFields(fieldErrors);
    }
  };

  const handleOnDelete = async () => {
    const response = await deleteCourseCategoryMutation(item.attributes.uid);
    const { data } = response;

    if (data?.success) {
      toggleModal();
    }
  };

  const togglePopoverOpen = () => setIsOpen(!isOpen);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  return (
    <NewCustomActionPopoverComponent
      formName={formName}
      form={form}
      actionListArray={programActionList()}
      isOpen={isOpen}
      selectedAction={selectedAction}
      togglePopoverOpen={togglePopoverOpen}
      setSelectedAction={setSelectedAction}
      width={700}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      className={!isDeleteAction ? "rs-org-modal rs-org-modal-md" : "rs-org-modal rs-org-modal-sm"}
    >
      <AcademicHolidaysActionPopoverComponent
        isUniversity={edu_unit_uid}
        formName={formName}
        form={form}
        handleFormSubmit={isDeleteAction ? handleOnDelete : handleOnUpdate}
        initialValues={initialValues}
        isDeleteAction={isDeleteAction}
        dateRange={dateRange}
      />
    </NewCustomActionPopoverComponent>
  );
};

export default AcademicHolidaysActionPopover;
