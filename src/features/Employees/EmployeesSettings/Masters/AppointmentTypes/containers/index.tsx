import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

import { useAppDispatch } from "@/redux/reduxHooks";
import AppointmentTypesComponent from "@/features/Employees/EmployeesSettings/Masters/AppointmentTypes/components";
import {
  useAddAppointmentTypeMutation,
  useListAppointmentTypeQuery,
} from "@/features/Employees/EmployeesSettings/Masters/AppointmentTypes/api";
import employeeApi from "@/features/Employees/EmployeesRecords/api";

import {
  appointmentInitialValues,
  appointmentValidationSchemas,
} from "@/features/Employees/EmployeesSettings/Masters/AppointmentTypes/utils";

import { IAppointmentType } from "@/features/Employees/EmployeesSettings/Masters/employee_masters";

const AppointmentTypesContainer: React.FC = () => {
  const dispatch = useAppDispatch();
  const {
    data: {
      attributes: { org_uid },
    },
  } = useAppSelector((state: RootState) => state.login);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const [addApponitmentMutation] = useAddAppointmentTypeMutation();

  const { data: showApoointmentData, isLoading, refetch: refetchData } = useListAppointmentTypeQuery();

  useEffect(() => {
    refetchData();
  }, [org_uid]);

  const handleOnSubmit = async (values: IAppointmentType) => {
    const response = await addApponitmentMutation({
      appointment_type: {
        appt_type: values.appt_type,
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

  const handleOnCancel = () => {
    toggleModalOpen();
    formik.resetForm();
  };

  const formik = useFormik({
    initialValues: appointmentInitialValues,
    validationSchema: appointmentValidationSchemas,
    onSubmit: (values) => handleOnSubmit(values),
  });

  return (
    <AppointmentTypesComponent
      formik={formik}
      isModalOpen={isModalOpen}
      dataSource={showApoointmentData?.data || []}
      toggleModalOpen={toggleModalOpen}
      handleFormSubmit={handleFormSubmit}
      handleOnCancel={handleOnCancel}
      isLoading={isLoading}
    />
  );
};

export default AppointmentTypesContainer;
