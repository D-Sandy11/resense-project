import React, { useEffect, useState } from "react";
import { useFormik } from "formik";

import CreateCoordinatorTypeForm from "../components";

import erpCoordinatorsApi, {
  useCreateAcademicCordinatorTypeMutation,
  useGetAcademicCordinatorTypeListQuery,
} from "@/features/Settings/ErpCoordinator/api";

import { RootState } from "@/redux/store";
import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";

import { acdemicCordinatorInitialValues } from "@/features/Settings/ErpCoordinator/AcademicCoordinatorType/utils";

import { academicValidationSchema } from "@/features/Settings/ErpCoordinator/validations";

const AcademicCoordinatorTypes: React.FC = () => {
  const {
    data: {
      attributes: { org_uid },
    },
  } = useAppSelector((state: RootState) => state.login);

  const dispatch = useAppDispatch();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const [createAcademicCordinator] = useCreateAcademicCordinatorTypeMutation();

  const { data: fetchAcademicCordinatorData, refetch: refetchData } = useGetAcademicCordinatorTypeListQuery();

  useEffect(() => {
    refetchData();
  }, [org_uid]);

  const handleOnSubmit = async () => {
    const response = await createAcademicCordinator({
      position: {
        name: formik.values.coordinatorType,
      },
    });
    const { data } = response;

    if (data?.success) {
      toggleModalOpen();
      formik.resetForm();
      dispatch(erpCoordinatorsApi.util.invalidateTags(["academicCoordinatorsList"]));
    }
  };

  const handleFormSubmit = () => {
    formik.handleSubmit();
  };

  const formik = useFormik({
    initialValues: acdemicCordinatorInitialValues,
    validationSchema: academicValidationSchema,
    onSubmit: handleOnSubmit,
  });

  const handleOnCancel = () => {
    toggleModalOpen();
    formik.resetForm();
  };

  return (
    <CreateCoordinatorTypeForm
      formik={formik}
      isModalOpen={isModalOpen}
      dataSource={fetchAcademicCordinatorData?.data || []}
      toggleModalOpen={toggleModalOpen}
      handleFormSubmit={handleFormSubmit}
      handleOnCancel={handleOnCancel}
    />
  );
};

export default AcademicCoordinatorTypes;
