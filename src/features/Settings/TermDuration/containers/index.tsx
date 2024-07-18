import { useEffect, useState } from "react";

import { useFormik } from "formik";
import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

import TermDurationComponent from "@/features/Settings/TermDuration/components/TermDurationComponent";

import { termDurationEditValidationSchema, termDurationInitialValues } from "@/features/Settings/TermDuration/utils";
import {
  useFetchAcademicYearsQuery,
  useFetchListKeyValueDataQuery,
  useFetchTermListQuery,
} from "@/features/Settings/TermDuration/api";

import { IOption, ITermAcademicPattern, ITermData } from "@/features/Settings/TermDuration/termDuration";

const TermDuration = () => {
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  const { data: academicYearsData, isSuccess: isAcademicYearsDataSuccess } = useFetchAcademicYearsQuery({
    uid: attributes.org_uid,
  });

  const { data: termData, isSuccess: isTermDataSuccess } = useFetchTermListQuery({
    org_uid: attributes.org_uid,
    academic_year: "2024-25",
  });

  const { data: listKeyValueData } = useFetchListKeyValueDataQuery({
    value: ["edu_levels"],
  });

  const [termDataList, setTermDataList] = useState<ITermAcademicPattern[] | undefined>(undefined);
  const [academicYears, setAcademicYear] = useState<IOption[]>([]);
  const [isEditModalOpen, setEditModalVisible] = useState(false);

  // to set Academic Year data
  useEffect(() => {
    if (isAcademicYearsDataSuccess) {
      setAcademicYear(academicYearsData?.data?.added_academic_years);
    }
  }, [isAcademicYearsDataSuccess, academicYearsData]);

  // To sewt Term List data
  useEffect(() => {
    if (isAcademicYearsDataSuccess) {
      setTermDataList(termData?.data);
    }
  }, [isTermDataSuccess, termData]);

  const toggleEditModal = () => setEditModalVisible(!isEditModalOpen);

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

  const transformTermData = (data: ITermData) => {
    const consolidatedData: { [key: string]: string } = {};

    const academicYear = data.attributes.academic_year;
    const educationLevel = data.attributes.edu_level;
    const termType = data.attributes.term_type;

    data.attributes.term_academic_patterns.forEach((pattern: ITermAcademicPattern) => {
      console.log("pattern" + JSON.stringify(pattern));

      const termName = pattern.attributes.term_name;

      consolidatedData[`${termName}_start_date`] = pattern.attributes.start_date;
      consolidatedData[`${termName}_end_date`] = pattern.attributes.end_date;
      consolidatedData[`${termName}_uid`] = pattern.attributes.uid;
      consolidatedData[`academic_pattern`] = pattern.attributes.academic_pattern;
      consolidatedData[`academicYear`] = academicYear;
      consolidatedData[`educationLevel`] = educationLevel;
      consolidatedData[`termType`] = termType;
    });
    return [consolidatedData];
  };

  return (
    <>
      {termDataList && listKeyValueData && (
        <TermDurationComponent
          formik={formik}
          handleYearClick={handleYearClick}
          isEditModalOpen={isEditModalOpen}
          setEditModalVisible={setEditModalVisible}
          toggleEditModal={toggleEditModal}
          handleFormSubmit={handleFormSubmit}
          academicYears={academicYears}
          termDataList={termDataList}
          listKeyValueData={listKeyValueData}
          transformTermData={transformTermData}
          //tabItems={tabItems}
        />
      )}
    </>
  );
};

export default TermDuration;
