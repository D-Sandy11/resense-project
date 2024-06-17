import React, { useState } from "react";
import AcademicYearsComponent from "@/features/Settings/AcademicYear/components";
import { useFormik } from "formik";
import {
  initialValues,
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
  usePutAcademicYearMutation,
} from "../api";
import { IFormValues } from "@/features/Settings/AcademicYear/academicYear";

const AcademicYear: React.FC = () => {
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  //TODO make changes in api integration after redeployment of backend
  const { data: dropDownData } = useFetchAcademicListQuery({
    uid: "98bc45c2-d258-450f-856e-32ce81ad081b",
  });

  //console log for removing eslint error
  console.log(attributes.org_uid);

  //TODO make changes in api integration after redeployment of backend
  const { data: academicYearList } = useGetAcademicYearQuery({
    academic_year: "2022-23",
    org_uid: "98bc45c2-d258-450f-856e-32ce81ad081b",
  });

  //TODO make changes in api integration after redeployment of backend
  const { data: autofillDates } = useAutoFillAcademicYearQuery({
    academic_year: "2022-23",
    org_uid: "98bc45c2-d258-450f-856e-32ce81ad081b",
  });

  //console log for removing eslint error
  console.log(autofillDates);

  // Mutation to create new academic year
  const [createAcademicMutation] = useCreateNewAcademicMutation();

  const [updateAcademicYear] = usePutAcademicYearMutation();

  //console log for removing eslint error
  console.log(updateAcademicYear);

  const unaddedAcademicYears = dropDownData?.data?.unadded_academic_years || [];
  const addedAcademicYears = dropDownData?.data?.added_academic_years || [];

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isEditModalVisible, setEditModalVisible] = useState(false);

  // Extracting the required data
  const extractedAcademicData: IAcademicYear[] =
    academicYearList?.data?.map(({ attributes }) => ({
      uid: attributes.uid,
      edu_level: attributes.edu_level,
      start_date: attributes.start_date,
      end_date: attributes.end_date,
    })) || [];

  const toggleModal = () => setIsModalVisible(!isModalVisible);
  const toggleEditModal = () => setEditModalVisible(!isEditModalVisible);

  const addFormik = useFormik({
    initialValues: initialValues,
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

  //TODO make changes in api integration after redeployment of backend
  // const handleUpdateOrganizationData = async (values: IBasicDetailsOrganizationValues) => {
  //   const payload = {
  //     organisation: {
  //       name: values.uniInstName,
  //       email: values.emailId,
  //       phone: values.contactNumber,
  //       establishment_year: values.establishment_year,
  //       address: {
  //         line1: values.addressLine1,
  //         line2: values.addressLine2,
  //         city: values.city,
  //         state: values.state,
  //         country: values.country,
  //         pincode: values.pincode,
  //       },
  //     },
  //     uid: attributes.org_uid,
  //   };

  //   const response: IUpdateUniInstResponse = await updataeOrganistaion(payload);

  // On click of add button
  //TODO make changes in api integration after redeployment of backend
  const handleOnSubmit = async (values: IFormValues) => {
    try {
      const response = await createAcademicMutation({
        academic_year: values.academic_year,
        org_uid: values.org_uid,
        org_academic_year: values.org_academic_year,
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
    />
  );
};

export default AcademicYear;
