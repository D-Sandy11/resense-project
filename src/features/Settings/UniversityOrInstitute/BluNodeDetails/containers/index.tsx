import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import { skipToken } from "@reduxjs/toolkit/query";

import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

import BluNodeDetailsComponent from "@/features/Settings/UniversityOrInstitute/BluNodeDetails/components/BluNodeDetailsComponent";
import {
  useFetchAcademicYearsQuery,
  useFetchListKeyValueDataQuery,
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
  IModifiedEduLevel,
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
  const [modifiedSubFacultyList, setModifiedSubFacultyList] = useState<string[]>([]);
  const [modifiedAffiliationTypeList, setModifiedAffiliationTypeList] = useState<string[]>([]);
  const [modifiedEduLevel, setModifiedEduLevel] = useState<IModifiedEduLevel[]>([]); // Updated type

  const [updataeOrganistaion] = useUpdataOrganisationMutation();
  const [updateEduLevel] = useUpdataEduLevelsMutation();

  const { data: academicYears, isSuccess: isAcademicYearsDataSuccess } = useFetchAcademicYearsQuery(
    isModalVisible
      ? {
          org_uid: attributes.org_uid,
        }
      : skipToken,
  );

  const { data: listKeyValueData } = useFetchListKeyValueDataQuery({
    value: ["sub_faculties", "affiliation_types", "edu_levels"],
  });

  useEffect(() => {
    if (isAcademicYearsDataSuccess) {
      setAcademicYearsData(academicYears.data.academic_years_dropdown);
    }
  }, [isAcademicYearsDataSuccess, academicYears]);

  const handleModalIdentifier = (identifier: string) => {
    setModalIdentifier(identifier);
  };

  const toggleModal = () => setIsModalVisible(!isModalVisible);

  useEffect(() => {
    if (listKeyValueData && organisationDetails) {
      const getMatchingObjects = (arr1: string[], arr2: { value: string; label: string }[]) => {
        return arr2.filter((item) => arr1.includes(item.value)).map((item) => item.label);
      };

      const getMatchingObjectsEduLevel = (
        eduLevels: { attributes: { edu_level: string } }[],
        eduLevelList: { value: string; label: string }[],
      ): IModifiedEduLevel[] => {
        return eduLevels.map((level) => {
          const eduLevelValue = level.attributes.edu_level;
          const matchingLabel = eduLevelList.find((item) => item.value === eduLevelValue)?.label;
          return {
            attributes: {
              ...level.attributes,
              label: matchingLabel,
            },
          };
        });
      };

      // For subFaculty
      const subFacultiesData = organisationDetails.attributes?.sub_faculties;
      const matchedSubFacultyData = getMatchingObjects(subFacultiesData, listKeyValueData.data.sub_faculties);
      setModifiedSubFacultyList(matchedSubFacultyData);

      // For Affilation type
      const affiliationData = organisationDetails.attributes?.affiliation_types;
      const matchedAffiliationData = getMatchingObjects(affiliationData, listKeyValueData.data.affiliation_types);
      setModifiedAffiliationTypeList(matchedAffiliationData);

      // For Education levels
      const eduLevelsData = organisationDetails.attributes?.edu_level?.data;
      const matchedEduLevelData = getMatchingObjectsEduLevel(eduLevelsData, listKeyValueData.data.edu_levels);
      setModifiedEduLevel(matchedEduLevelData);
    }
  }, [listKeyValueData, organisationDetails]);

  const formattedsubFacultiesOptions = modifiedSubFacultyList?.map((option: string, index: number) => ({
    srNo: index + 1,
    subFacultyOfStudy: option,
  }));

  const bluNodeDetailsInitialValues: IValuesStartingYear = {
    orgId: organisationDetails.attributes.org_code,
    startingYear: organisationDetails.attributes.starting_academic_year,
    subFacultyData: formattedsubFacultiesOptions,
    edu_level: modifiedEduLevel,
    affiliation_types: modifiedAffiliationTypeList,
    selectedEduId: "",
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
        uid: values.selectedEduId,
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
