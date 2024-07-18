import { useEffect, useState } from "react";

import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

import TermDurationComponent from "@/features/Settings/TermDuration/components/TermDurationComponent";

import {
  useFetchAcademicYearsQuery,
  useFetchListKeyValueDataQuery,
  useFetchTermListQuery,
} from "@/features/Settings/TermDuration/api";

import { IOption, ITermAcademicPattern, ITermData } from "@/features/Settings/TermDuration/termDuration";
import { skipToken } from "@reduxjs/toolkit/query";

const TermDuration = () => {
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  const [termDataList, setTermDataList] = useState<ITermAcademicPattern[] | undefined>(undefined);
  const [academicYears, setAcademicYear] = useState<IOption[]>([]);
  const [isEditModalOpen, setEditModalVisible] = useState(false);
  const [selectedAcademicYearFromList, setSelectedAcademicYearFromList] = useState("");

  // API to get academci Years
  const { data: academicYearsData, isSuccess: isAcademicYearsDataSuccess } = useFetchAcademicYearsQuery({
    uid: attributes.org_uid,
  });

  // Api to load TermList data
  const { data: termData, isSuccess: isTermDataSuccess } = useFetchTermListQuery(
    selectedAcademicYearFromList
      ? {
          org_uid: attributes.org_uid,
          academic_year: selectedAcademicYearFromList,
        }
      : skipToken,
  );

  // API to load constants
  const { data: listKeyValueData } = useFetchListKeyValueDataQuery({
    value: ["edu_levels"],
  });

  // to set Academic Year data
  useEffect(() => {
    if (isAcademicYearsDataSuccess) {
      setAcademicYear(academicYearsData?.data?.added_academic_years);
      if (academicYearsData?.data?.added_academic_years.length > 0) {
        setSelectedAcademicYearFromList(academicYearsData?.data?.added_academic_years[0].value);
      }
    }
  }, [isAcademicYearsDataSuccess, academicYearsData]);

  // To set Term List data
  useEffect(() => {
    if (isAcademicYearsDataSuccess) {
      setTermDataList(termData?.data);
    }
  }, [isTermDataSuccess, termData]);

  const toggleEditModal = () => setEditModalVisible(!isEditModalOpen);

  const handleYearClick = (id: string) => {
    setSelectedAcademicYearFromList(id);
  };

  const transformTermData = (data: ITermData) => {
    const consolidatedData: { [key: string]: string } = {};

    const academicYear = data.attributes.academic_year;
    const educationLevel = data.attributes.edu_level;
    const termType = data.attributes.term_type;

    data.attributes.term_academic_patterns.forEach((pattern: ITermAcademicPattern) => {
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
      {listKeyValueData && (
        <TermDurationComponent
          handleYearClick={handleYearClick}
          isEditModalOpen={isEditModalOpen}
          setEditModalVisible={setEditModalVisible}
          toggleEditModal={toggleEditModal}
          academicYears={academicYears}
          termDataList={termDataList}
          listKeyValueData={listKeyValueData}
          transformTermData={transformTermData}
        />
      )}
    </>
  );
};

export default TermDuration;
