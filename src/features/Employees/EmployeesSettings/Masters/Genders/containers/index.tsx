import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

import GenderComponent from "@/features/Employees/EmployeesSettings/Masters/Genders/components/index";

import { useAppDispatch } from "@/redux/reduxHooks";
import { useAddGenderMutation, useListGendersQuery } from "@/features/Employees/EmployeesSettings/Masters/Genders/api";
import employeeApi from "@/features/Employees/EmployeesRecords/api";

import {
  genderInitialValues,
  genderValidationSchemas,
} from "@/features/Employees/EmployeesSettings/Masters/Genders/utils";

import { IGenderType } from "@/features/Employees/EmployeesSettings/Masters/employee_masters";

const GenderContainer: React.FC = () => {
  const dispatch = useAppDispatch();
  const {
    data: {
      attributes: { org_uid },
    },
  } = useAppSelector((state: RootState) => state.login);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const [addGenderMutation] = useAddGenderMutation();

  const { data: fetchGenderData, refetch: refetchData } = useListGendersQuery();

  useEffect(() => {
    refetchData();
  }, [org_uid]);

  const handleOnSubmit = async (values: IGenderType) => {
    const response = await addGenderMutation({
      org_gender: {
        gender: values.gender,
      },
    });
    const { data } = response;

    if (data?.success) {
      toggleModalOpen();
      formik.resetForm();
      dispatch(employeeApi.util.invalidateTags(["employeeDropdownList"]));
    }
  };

  const handleFormSubmit = () => {
    formik.handleSubmit();
  };

  const formik = useFormik({
    initialValues: genderInitialValues,
    validationSchema: genderValidationSchemas,
    onSubmit: (values) => handleOnSubmit(values),
  });

  const handleOnCancel = () => {
    toggleModalOpen();
    formik.resetForm();
  };

  return (
    <GenderComponent
      formik={formik}
      isModalOpen={isModalOpen}
      dataSource={fetchGenderData?.data || []}
      toggleModalOpen={toggleModalOpen}
      handleFormSubmit={handleFormSubmit}
      handleOnCancel={handleOnCancel}
    />
  );
};

export default GenderContainer;
