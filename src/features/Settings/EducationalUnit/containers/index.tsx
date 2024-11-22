import React, { useEffect, useState } from "react";

import { AntdForm } from "@/core/AntdWrappers";
import EducationalUnitComponent from "@/features/Settings/EducationalUnit/components";

import { RootState } from "@/redux/store";
import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";
import bankAccountApi from "@/features/Settings/BankAccounts/api";
import employeeApi from "@/features/Employees/EmployeesRecords/api";
import departmentsApi from "@/features/Settings/Departments/api";
import {
  useCreateEducationalUnitMutation,
  useFetchEducationalUnitListQuery,
} from "@/features/Settings/EducationalUnit/api";

import { IEducationalData, IEducationalUnitResponseData } from "@/features/Settings/EducationalUnit/educational";
import { IErrorResponse } from "@/features/Settings/settings";
import { initialValues } from "@/features/Settings/EducationalUnit/utils";
import { FORM_KEYS } from "@/features/Settings/EducationalUnit/constants";

const { NAME } = FORM_KEYS;

const EducationalUnit: React.FC = () => {
  const dispatch = useAppDispatch();
  // Create new educational unit modal state and toggle function
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  // fetch the organisation uid
  const {
    data: {
      attributes: { org_uid },
    },
  } = useAppSelector((state: RootState) => state.login);

  // Query to fetch Educational Unit list
  const { data: educationalUnitList, isLoading, refetch: refetchEduUnitList } = useFetchEducationalUnitListQuery({});

  // Mutation to create new admin
  const [createEducationalUnitMutation] = useCreateEducationalUnitMutation();

  // Create a form instance
  const [form] = AntdForm.useForm();
  AntdForm.useWatch(NAME, form);

  useEffect(() => {
    refetchEduUnitList();
  }, [org_uid]);

  //On click of create new Educational unit button
  const handleOnSubmit = async (values: IEducationalData) => {
    const response: IEducationalUnitResponseData = await createEducationalUnitMutation({
      educational_unit: {
        name: values.name,
        code: values.code.toUpperCase(),
      },
    });

    if (response?.data?.success) {
      toggleModal();
      form.resetFields();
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

  //On click of cancel button
  const handleOnCancel = () => {
    toggleModal();
    form.resetFields();
  };

  return (
    <EducationalUnitComponent
      isModalOpen={isModalOpen}
      handleCreateClick={toggleModal}
      handleOnCancel={handleOnCancel}
      educationalUnitList={educationalUnitList?.data || []}
      isLoading={isLoading}
      form={form}
      handleOnSubmit={handleOnSubmit}
      initialValues={initialValues}
    />
  );
};

export default EducationalUnit;
