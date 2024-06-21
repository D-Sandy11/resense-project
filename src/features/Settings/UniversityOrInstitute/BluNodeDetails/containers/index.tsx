import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import { skipToken } from "@reduxjs/toolkit/query";

import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

import BluNodeDetailsComponent from "@/features/Settings/UniversityOrInstitute/BluNodeDetails/components/BluNodeDetailsComponent";
import {
  useFetchAcademicYearsQuery,
  useUpdataEduLevelsMutation,
  useUpdataOrganisationMutation,
} from "@/features/Settings/UniversityOrInstitute/api";

import {
  activeFromValidationSchemas,
  bluNodeDetailsModifier,
  startingYearValidationSchemas,
} from "@/features/Settings/UniversityOrInstitute/utils";

import {
  IBluNodeDetailContainerProps,
  IOption,
  IUpdateUniInstResponse,
  IValuesStartingYear,
} from "@/features/Settings/UniversityOrInstitute/universityOrInstitute";

const BluNodeDetailContainer: React.FC<IBluNodeDetailContainerProps> = ({ organisationDetails }) => {
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [modalIdentifier, setModalIdentifier] = useState("");
  const [academicYearsData, setAcademicYearsData] = useState<IOption[] | null>(null);

  const [updataeOrganistaion] = useUpdataOrganisationMutation();
  const [updateEduLevel] = useUpdataEduLevelsMutation();

  const { data: academicYears, isSuccess: isAcademicYearsDataSuccess } = useFetchAcademicYearsQuery(
    isModalVisible
      ? {
          org_uid: attributes.org_uid,
        }
      : skipToken,
  );

  useEffect(() => {
    if (isAcademicYearsDataSuccess) {
      setAcademicYearsData(academicYears.data.academic_years_dropdown);
    }
  }, [isAcademicYearsDataSuccess, academicYears]);

  // This code is for identifying modal. When we hit Edit
  const handleModalIdentifier = (identifier: string) => {
    setModalIdentifier(identifier);
  };

  const toggleModal = () => setIsModalVisible(!isModalVisible);

  const formattedsubFacultiesOptions = organisationDetails?.attributes?.sub_faculties?.map(
    (option: string, index: number) => ({
      srNo: index + 1,
      subFacultyOfStudy: option,
    }),
  );

  // Creating initial values for blunode
  const bluNodeDetailsInitialValues: IValuesStartingYear = {
    orgId: organisationDetails.attributes.org_code,
    startingYear: organisationDetails.attributes.starting_academic_year,
    subFacultyData: formattedsubFacultiesOptions,
    edu_level: organisationDetails?.attributes?.edu_level?.data,
    affiliation_types: organisationDetails.attributes.affiliation_types,
  };

  const formik = useFormik({
    initialValues: bluNodeDetailsInitialValues,
    validationSchema:
      modalIdentifier === bluNodeDetailsModifier.StartingYear
        ? startingYearValidationSchemas
        : activeFromValidationSchemas,
    onSubmit: (values, { setSubmitting }) => {
      handleUpdateOrganizationData(values);
      setSubmitting(false);
    },
  });

  const handleUpdateOrganizationData = async (values: IValuesStartingYear) => {
    let payload;
    let response: IUpdateUniInstResponse;

    if (modalIdentifier === bluNodeDetailsModifier.StartingYear) {
      payload = {
        organisation: {
          starting_academic_year: values.startingYear ?? "",
        },
        uid: attributes.org_uid,
      };
      response = await updataeOrganistaion(payload);
    } else {
      payload = {
        org_edu_level: {
          active_from: values.activeFrom,
        },
        uid: attributes.org_uid,
      };
      response = await updateEduLevel(payload);
    }
    const { data } = response;
    if (data?.success) {
      toggleModal();
      formik.resetForm();
    }
  };

  const handleFormSubmit = () => {
    formik.handleSubmit();
  };

  return (
    <BluNodeDetailsComponent
      isModalVisible={isModalVisible}
      modalIdentifier={modalIdentifier}
      handleModalIdentifier={handleModalIdentifier}
      toggleModal={toggleModal}
      formik={formik}
      handleFormSubmit={handleFormSubmit}
      bluNodeDetailsInitialValues={bluNodeDetailsInitialValues}
      academicYearsData={academicYearsData}
    />
  );
};

export default BluNodeDetailContainer;
