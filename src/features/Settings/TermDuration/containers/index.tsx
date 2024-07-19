import React, { useEffect, useState } from "react";

import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

import TermDurationComponent from "@/features/Settings/TermDuration/components/TermDurationComponent";

import {
  useFetchAcademicYearsQuery,
  useFetchListKeyValueDataQuery,
  useFetchTermListQuery,
} from "@/features/Settings/TermDuration/api";

import {
  IOption,
  ITabChildrenProps,
  ITermAcademicPattern,
  ITermData,
} from "@/features/Settings/TermDuration/termDuration";
import { skipToken } from "@reduxjs/toolkit/query";
import { CustomTable } from "@/shared/CustomTable";
import { termDurationColumns } from "../utils";

const TermDuration = () => {
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  const [termDataList, setTermDataList] = useState<ITermAcademicPattern[] | undefined>(undefined);
  const [academicYears, setAcademicYear] = useState<IOption[]>([]);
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

  const handleYearClick = (id: string) => {
    setSelectedAcademicYearFromList(id);
  };

  // This code is for trasforming data in required format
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

  // Written this function to find out matching
  const getMatchingObject = (eduLevel: string, listKeyValueData: { value: string; label: string }[] | undefined) => {
    const match = listKeyValueData?.find((item) => item.value === eduLevel);
    return match ? match.label : null;
  };

  // This is tab children
  const TabChildren: React.FC<ITabChildrenProps> = ({ eduLevel }) => {
    const termData = termDataList?.find((term) => term?.attributes?.edu_level === eduLevel);
    const transformedTermData = termData ? transformTermData(termData) : [];

    return (
      <CustomTable
        isPagination={false}
        dataSource={transformedTermData}
        columns={termDurationColumns()}
        className="wp100"
      />
    );
  };

  const onTermTypeChange = (selectedTermType: string) => {
    console.log("selectedTermType" + selectedTermType);
  };

  const tabItems =
    termDataList?.map((term) => {
      const eduLevel = term.attributes.edu_level;
      const matchedEduLevelData = getMatchingObject(eduLevel, listKeyValueData?.data?.edu_levels);

      return {
        key: eduLevel,
        label: matchedEduLevelData ?? "",
        children: <TabChildren eduLevel={eduLevel} />,
      };
    }) ?? [];

  return (
    <>
      {listKeyValueData && (
        <TermDurationComponent
          handleYearClick={handleYearClick}
          academicYears={academicYears}
          termDataList={termDataList}
          tabItems={tabItems}
          onTermTypeChange={onTermTypeChange}
        />
      )}
    </>
  );
};

export default TermDuration;
