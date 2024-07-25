import React, { useEffect, useState } from "react";
import { useFormik } from "formik";

import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import { skipToken } from "@reduxjs/toolkit/query";

import AcademicYearsComponent from "@/features/Settings/AcademicYear/components";

import {
  useFetchAcademicListQuery,
  useCreateNewAcademicMutation,
  useGetAcademicYearQuery,
  useAutoFillAcademicYearQuery,
  useFetchSubFacultyListQuery,
} from "@/features/Settings/AcademicYear/api";
import { generateValidationSchema, IAcademicYear } from "@/features/Settings/AcademicYear/utils";

import { IAcademicYearFormValues } from "@/features/Settings/AcademicYear/academicYear";
import { mapSingleValueWithLabels } from "@/utils/mapKeyWithLabels";

const AcademicYear: React.FC = () => {
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isEditModalVisible, setEditModalVisible] = useState(false);
  const [selectedAcademicYearForModal, setSelectedAcademicYearForModal] = useState("");
  const [selectedAcademicYearFromList, setSelectedAcademicYearFromList] = useState("");
  const [autoFilledValuesData, setAutoFilledValuesData] = useState<{ [key: string]: string }>({});
  const [addFormInitialValues, setAddFormInitialValues] = useState({});
  const [validationSchema, setValidationSchema] = useState(generateValidationSchema([]));

  const [createAcademicMutation] = useCreateNewAcademicMutation();

  const { data: listData } = useFetchSubFacultyListQuery({ value: ["edu_levels"] });
  const eduLevelsOptions = listData?.data?.edu_levels;

  const { data: autoFillQuery } = useAutoFillAcademicYearQuery(
    isModalVisible && selectedAcademicYearForModal !== ""
      ? {
          academic_year: selectedAcademicYearForModal,
          org_uid: attributes.org_uid,
        }
      : skipToken,
  );

  // Transforming array to required object and extracting fields dynamically
  useEffect(() => {
    if (autoFillQuery && autoFillQuery.data?.auto_fetch_dates) {
      type TransformedObject = {
        [key: string]: string;
      };
      const transformedObject: TransformedObject = autoFillQuery.data.auto_fetch_dates.reduce(
        (acc, { edu_level, start_date, end_date }) => {
          acc[`${edu_level}StartDate`] = start_date;
          acc[`${edu_level}EndDate`] = end_date;
          return acc;
        },
        {} as TransformedObject,
      );
      setAutoFilledValuesData(transformedObject);

      const fields = autoFillQuery.data.auto_fetch_dates.map(({ edu_level }) => edu_level);
      setValidationSchema(generateValidationSchema(fields));
    }
  }, [autoFillQuery]);

  // Setting Initial values for AddFormik
  useEffect(() => {
    const initialValues = {
      academicYear: selectedAcademicYearForModal,
      ...Object.keys(autoFilledValuesData).reduce(
        (acc, key) => {
          acc[key] = autoFilledValuesData[key];
          return acc;
        },
        {} as { [key: string]: string },
      ),
    };

    setAddFormInitialValues(initialValues);
  }, [autoFilledValuesData, selectedAcademicYearForModal]);

  // API call to load academic List
  const { data: dropDownData } = useFetchAcademicListQuery({
    uid: attributes.org_uid,
  });

  const unaddedAcademicYears = dropDownData?.data?.unadded_academic_years || [];
  const addedAcademicYears = dropDownData?.data?.added_academic_years || [];

  // Set the selected academic year from list on the first load
  useEffect(() => {
    if (addedAcademicYears.length > 0) {
      setSelectedAcademicYearFromList(addedAcademicYears[0].value);
    }
  }, [addedAcademicYears]);

  // API call to load Academic Year
  const { data: academicYearList } = useGetAcademicYearQuery(
    selectedAcademicYearFromList
      ? {
          academic_year: selectedAcademicYearFromList,
          org_uid: attributes.org_uid,
        }
      : skipToken,
  );

  const extractedAcademicData: IAcademicYear[] =
    academicYearList?.data?.map(({ attributes }) => ({
      uid: attributes.uid,
      edu_level: mapSingleValueWithLabels(attributes.edu_level, eduLevelsOptions),
      start_date: attributes.start_date,
      end_date: attributes.end_date,
      academicYear: selectedAcademicYearFromList,
    })) || [];

  const toggleModal = () => setIsModalVisible(!isModalVisible);
  const toggleEditModal = () => setEditModalVisible(!isEditModalVisible);

  const addFormik = useFormik({
    enableReinitialize: true,
    initialValues: addFormInitialValues,
    validationSchema: validationSchema,
    onSubmit: (values) => handleOnSubmit(values),
  });

  // API call to create Academic year
  const handleOnSubmit = async (values: IAcademicYearFormValues) => {
    try {
      // Extract the edu_levels dynamically
      const eduLevels = Object.keys(values)
        .filter((key) => key.endsWith("StartDate"))
        .map((key) => key.replace("StartDate", ""));

      const org_academic_year = eduLevels.map((level) => ({
        edu_level: level,
        start_date: (values as IAcademicYearFormValues)[`${level}StartDate`] || "",
        end_date: (values as IAcademicYearFormValues)[`${level}EndDate`] || "",
      }));

      const response = await createAcademicMutation({
        academic_year: values.academicYear || "",
        org_uid: attributes.org_uid,
        org_academic_year,
      }).unwrap();

      if (response.success) {
        toggleModal();
        addFormik.resetForm();
        setAddFormInitialValues({});
        setSelectedAcademicYearForModal("");
      }
    } catch (error) {
      console.error("Error creating academic year:", error);
    }
  };

  const handleYearClick = (id: string) => {
    setSelectedAcademicYearFromList(id);
  };

  const onAcademicYearChange = (value: string) => {
    setSelectedAcademicYearForModal(value);
  };

  const handleOnCancel = () => {
    toggleModal();
    addFormik.resetForm();
    setAddFormInitialValues({});
    setSelectedAcademicYearForModal("");
  };

  return (
    <AcademicYearsComponent
      handleButtonClick={handleOnCancel}
      handleYearClick={handleYearClick}
      handleEditClick={toggleEditModal}
      isModalVisible={isModalVisible}
      isEditModalVisible={isEditModalVisible}
      dropDown={unaddedAcademicYears}
      year={addedAcademicYears}
      addFormik={addFormik}
      academicYearList={extractedAcademicData}
      onAcademicYearChange={onAcademicYearChange}
      autoFilledValuesData={autoFilledValuesData}
      selectedAcademicYearFromList={selectedAcademicYearFromList}
      autoFetchDates={autoFillQuery?.data.auto_fetch_dates}
    />
  );
};

export default AcademicYear;
