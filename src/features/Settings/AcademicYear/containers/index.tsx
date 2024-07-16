import React, { useEffect, useState } from "react";
import AcademicYearsComponent from "@/features/Settings/AcademicYear/components";
import { useFormik } from "formik";
import {
  editInitialValues,
  validationSchemas,
  editValidationSchema,
  IAcademicYear,
} from "@/features/Settings/AcademicYear/utils";
import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import {
  useFetchAcademicListQuery,
  useCreateNewAcademicMutation,
  useGetAcademicYearQuery,
  useAutoFillAcademicYearQuery,
} from "../api";
import { IAcademicYearFormValues } from "@/features/Settings/AcademicYear/academicYear";
import { skipToken } from "@reduxjs/toolkit/query";

const AcademicYear: React.FC = () => {
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isEditModalVisible, setEditModalVisible] = useState(false);
  const [selectedAcademicYearForModal, setSelectedAcademicYearForModal] = useState("");
  //const [selectedAcademicYearFromList, setSelectedAcademicYearFromList] = useState("");
  const [autoFilledValuesData, setAutoFilledValuesData] = useState<{ [key: string]: string }>({});
  const [addFormInitialValues, setAddFormInitialValues] = useState({});

  const { data: autoFillQuery } = useAutoFillAcademicYearQuery(
    isModalVisible && selectedAcademicYearForModal !== ""
      ? {
          academic_year: selectedAcademicYearForModal,
          org_uid: attributes.org_uid,
        }
      : skipToken,
  );

  //Transforming array to required object.
  useEffect(() => {
    if (autoFillQuery) {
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
    }
  }, [autoFillQuery]);

  // Setting Initial values for AddFormik
  useEffect(() => {
    const initialValues = {
      academicYear: selectedAcademicYearForModal,
      diplomaStartDate: autoFilledValuesData.diplomaStartDate,
      diplomaEndDate: autoFilledValuesData.diplomaEndDate,
      ugStartDate: autoFilledValuesData.ugStartDate,
      ugEndDate: autoFilledValuesData.ugEndDate,
      pgStartDate: autoFilledValuesData.pgStartDate,
      pgEndDate: autoFilledValuesData.pgEndDate,
    };

    setAddFormInitialValues(initialValues);
  }, [autoFilledValuesData]);

  // APi call to load academic List
  const { data: dropDownData } = useFetchAcademicListQuery({
    uid: attributes.org_uid,
  });

  //API callto load Academic Year
  const { data: academicYearList } = useGetAcademicYearQuery({
    academic_year: "2024-25",
    org_uid: attributes.org_uid,
  });
  const [createAcademicMutation] = useCreateNewAcademicMutation();

  const unaddedAcademicYears = dropDownData?.data?.unadded_academic_years || [];
  const addedAcademicYears = dropDownData?.data?.added_academic_years || [];

  const extractedAcademicData: IAcademicYear[] =
    academicYearList?.data?.map(({ attributes }) => ({
      uid: attributes.uid,
      edu_level: attributes.edu_level,
      start_date: attributes.start_date,
      end_date: attributes.end_date,
      academicYear: "2018-19", //selectedAcademicYearFromList
    })) || [];

  const toggleModal = () => setIsModalVisible(!isModalVisible);
  const toggleEditModal = () => setEditModalVisible(!isEditModalVisible);

  const addFormik = useFormik({
    enableReinitialize: true,
    initialValues: addFormInitialValues,
    validationSchema: validationSchemas,
    onSubmit: (values) => handleOnSubmit(values),
  });

  const editFormik = useFormik({
    initialValues: editInitialValues,
    validationSchema: editValidationSchema,
    onSubmit: (values, { setSubmitting }) => {
      console.log("Form submitted with values:", values);
      editFormik.resetForm();
      setSubmitting(false);
    },
  });

  // API call to create Academic year
  const handleOnSubmit = async (values: IAcademicYearFormValues) => {
    try {
      const response = await createAcademicMutation({
        academic_year: values.academicYear || "", // Use a default value if undefined
        org_uid: attributes.org_uid,
        org_academic_year: [
          {
            edu_level: "diploma",
            start_date: values.diplomaStartDate || "",
            end_date: values.diplomaEndDate || "",
          },
          {
            edu_level: "ug",
            start_date: values.ugStartDate || "",
            end_date: values.ugEndDate || "",
          },
          {
            edu_level: "pg",
            start_date: values.pgStartDate || "",
            end_date: values.pgEndDate || "",
          },
        ],
      }).unwrap();

      if (response.success) {
        toggleModal();
        addFormik.resetForm();
      }
    } catch (error) {
      console.error("Error creating academic year:", error);
    }
  };

  const handleYearClick = (id: string) => {
    console.log("Clicked year ID:", id);
  };

  const onAcademicYearChange = (value: string) => {
    setSelectedAcademicYearForModal(value);
  };

  return (
    <AcademicYearsComponent
      handleButtonClick={toggleModal}
      handleYearClick={handleYearClick}
      handleEditClick={toggleEditModal}
      isModalVisible={isModalVisible}
      isEditModalVisible={isEditModalVisible}
      dropDown={unaddedAcademicYears}
      year={addedAcademicYears}
      addFormik={addFormik}
      editFormik={editFormik}
      academicYearList={extractedAcademicData}
      onAcademicYearChange={onAcademicYearChange}
      autoFilledValuesData={autoFilledValuesData}
    />
  );
};

export default AcademicYear;
