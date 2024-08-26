import React, { useEffect, useState } from "react";
import { useFormik } from "formik";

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

import { initialValues, validationSchema } from "@/features/Settings/EducationalUnit/utils";

import { IEducationalData, IEducationalUnitResponseData } from "@/features/Settings/EducationalUnit/educational";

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
  const { data: educationalUnitList, isLoading, refetch: refetchEduUnitList } = useFetchEducationalUnitListQuery();

  // Mutation to create new admin
  const [createEducationalUnitMutation] = useCreateEducationalUnitMutation();

  useEffect(() => {
    refetchEduUnitList();
  }, [org_uid]);

  //formik configs
  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: validationSchema,
    onSubmit: (values) => handleOnSubmit(values),
  });

  //On click of create new Educational unit button
  const handleOnSubmit = async (values: IEducationalData) => {
    const response: IEducationalUnitResponseData = await createEducationalUnitMutation({
      educational_unit: {
        name: values.name,
        code: values.code.toUpperCase(),
      },
    });
    const { data } = response;
    if (data?.success) {
      toggleModal();
      formik.resetForm();
      dispatch(bankAccountApi.util.invalidateTags(["educationalList"]));
      dispatch(employeeApi.util.invalidateTags(["employeeDropdownList"]));
      dispatch(departmentsApi.util.invalidateTags(["deparmentDropdownList"]));
    }
  };

  //On click of cancel button
  const handleOnCancel = () => {
    toggleModal();
    formik.resetForm();
  };

  return (
    <EducationalUnitComponent
      isModalOpen={isModalOpen}
      handleCreateClick={toggleModal}
      formik={formik}
      handleOnCancel={handleOnCancel}
      educationalUnitList={educationalUnitList?.data || []}
      isLoading={isLoading}
    />
  );
};

export default EducationalUnit;
