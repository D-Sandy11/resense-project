import { useEffect, useState } from "react";

import TermDurationComponent from "@/features/Settings/TermDuration/components/TermDurationComponent";
import { useFormik } from "formik";
import { termDurationEditValidationSchema, termDurationInitialValues } from "@/features/Settings/TermDuration/utils";
import { useFetchAcademicYearsQuery, useFetchTermListQuery } from "../api";
import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import { IOption, ITermAcademicPattern } from "../termDuration";

const TermDuration = () => {
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  const { data: academicYearsData, isSuccess: isAcademicYearsDataSuccess } = useFetchAcademicYearsQuery({
    org_uid: attributes.org_uid,
  });

  const { data: termData, isSuccess: isTermDataSuccess } = useFetchTermListQuery({
    org_uid: attributes.org_uid,
    academic_year: "2022-23",
    edu_level: "pg",
    term_type: "regular",
  });
  //console.log("termData" + JSON.stringify(termData));

  const [termDataList, setTermDataList] = useState<ITermAcademicPattern[] | undefined>(undefined);
  const [academicYears, setAcademicYear] = useState<IOption[]>([]);
  const [isEditModalOpen, setEditModalVisible] = useState(false);

  // to set Academic Year data
  useEffect(() => {
    if (isAcademicYearsDataSuccess) {
      setAcademicYear(academicYearsData?.data?.academic_years_dropdown);
    }
  }, [isAcademicYearsDataSuccess, academicYearsData]);

  // To sewt Term List data
  useEffect(() => {
    if (isAcademicYearsDataSuccess) {
      setTermDataList(termData?.data);
    }
  }, [isTermDataSuccess, termData]);

  const toggleEditModal = () => setEditModalVisible(!isEditModalOpen);

  const [selectedTab, setSelectedTab] = useState("Diploma");

  const handleChange = (key: string) => {
    setSelectedTab(key);
  };

  const handleYearClick = (id: string) => {
    console.log("Clicked year ID:", id);
  };

  const formik = useFormik({
    initialValues: termDurationInitialValues,
    validationSchema: termDurationEditValidationSchema,
    onSubmit: (values, { setSubmitting }) => {
      //Remove is console after API implementation.
      console.log("Form submitted with values:", values);
      setSubmitting(false);
    },
  });

  const handleFormSubmit = () => {
    formik.handleSubmit();
  };

  return (
    <TermDurationComponent
      formik={formik}
      handleYearClick={handleYearClick}
      handleChange={handleChange}
      selectedTab={selectedTab}
      setSelectedTab={setSelectedTab}
      isEditModalOpen={isEditModalOpen}
      setEditModalVisible={setEditModalVisible}
      toggleEditModal={toggleEditModal}
      handleFormSubmit={handleFormSubmit}
      academicYears={academicYears}
      termDataList={termDataList}
    />
  );
};

export default TermDuration;
