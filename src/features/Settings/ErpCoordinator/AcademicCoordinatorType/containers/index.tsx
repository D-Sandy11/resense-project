/* eslint-disable @typescript-eslint/no-explicit-any */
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
import { useCreateAccessRightsMutation } from "@/shared/AccessRightsTable/api";
import {
  AccessRight,
  formatAccessRightsToApiData,
  transformAccessRightsData,
} from "@/shared/AccessRightsTable/FormatAccessRights";
import { useGetUserTypesAccessRightsQuery } from "@/features/Settings/AccessRights/UserTypes/api";
import { EMPLOYEE } from "@/features/Settings/AccessRights/UserTypes/utils";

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

  // Access Rights

  const [formattedAccessRights, setFormattedAccessRights] = useState<any>();

  const { data: userTypesAccessRights } = useGetUserTypesAccessRightsQuery({
    user_type: EMPLOYEE,
  });

  useEffect(() => {
    if (userTypesAccessRights?.data) {
      setFormattedAccessRights(transformAccessRightsData(userTypesAccessRights.data));
    }
  }, [userTypesAccessRights]);

  useEffect(() => {
    refetchData();
  }, [org_uid]);

  const [accessRightsData, setAccessRightsData] = useState<AccessRight[]>([]);

  const getAccessRightsData = (data: any) => {
    setAccessRightsData(data);
  };

  const [createAccessRights] = useCreateAccessRightsMutation();

  const handleOnSubmit = async () => {
    const response = await createAcademicCordinator({
      position: {
        name: formik.values.coordinatorType,
      },
    });
    const { data } = response;

    if (data?.success) {
      const accessRightsApiData = formatAccessRightsToApiData(accessRightsData, data?.data?.attributes.uid, "Position");

      if (accessRightsApiData?.access_rights) {
        const updatedAccessRightsApiData = {
          ...accessRightsApiData,
          access_rights: accessRightsApiData.access_rights.map((record: any) => ({
            ...record,
            uid: null, // Set the uid field to null for each record
          })),
        };
        const response = await createAccessRights(updatedAccessRightsApiData);

        if (response?.data?.success) {
          toggleModalOpen();
          formik.resetForm();
          dispatch(erpCoordinatorsApi.util.invalidateTags(["academicCoordinatorsList"]));
        }
      }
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
      accessRigthsData={formattedAccessRights}
      getAccessRightsData={getAccessRightsData}
    />
  );
};

export default AcademicCoordinatorTypes;
