import React, { useEffect, useState } from "react";

import { AntdFlex } from "@/core/AntdWrappers";

import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import { skipToken } from "@reduxjs/toolkit/query";

import TermDurationComponent from "@/features/Settings/TermDuration/components/TermDurationComponent";

import { CustomTable } from "@/shared/CustomTable";
import {
  ACADEMIC_PATTERN,
  ACADEMIC_YEAR,
  EDUCATION_LEVEL,
  REGULAR,
  SEMESTER,
  TERM_TYPE,
} from "@/features/Settings/constants";
import {
  useFetchAcademicYearsQuery,
  useFetchListKeyValueDataQuery,
  useFetchTermListQuery,
} from "@/features/Settings/TermDuration/api";

import { termDurationColumns } from "@/features/Settings/TermDuration/utils";

import { IOption, ITabChildrenProps } from "@/features/Settings/TermDuration/termDuration";

interface ITerm1 {
  academic_pattern?: string;
  start_date: string | undefined | boolean;
  end_date: string | undefined | boolean;
  uid?: string | undefined;
  term_name: string | undefined;
}

const TermDuration = () => {
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  const [termDataList, setTermDataList] = useState<{ [key: string]: ITerm1[] } | undefined>(undefined);

  const [academicYears, setAcademicYear] = useState<IOption[]>([]);
  const [selectedAcademicYearFromList, setSelectedAcademicYearFromList] = useState("");

  // API to get academic Years
  const { data: academicYearsData, isSuccess: isAcademicYearsDataSuccess } = useFetchAcademicYearsQuery({
    uid: attributes.org_uid,
  });

  // API to load TermList data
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

  // Set Academic Year data
  useEffect(() => {
    if (isAcademicYearsDataSuccess) {
      setAcademicYear(academicYearsData?.data?.added_academic_years);
      if (academicYearsData?.data?.added_academic_years.length > 0) {
        setSelectedAcademicYearFromList(academicYearsData?.data?.added_academic_years[0].value);
      }
    }
  }, [isAcademicYearsDataSuccess, academicYearsData]);

  // Set Term List data
  useEffect(() => {
    if (isTermDataSuccess) {
      setTermDataList(termData?.data?.term_durations);
    }
  }, [isTermDataSuccess, termData]);

  const handleYearClick = (id: string) => {
    setSelectedAcademicYearFromList(id);
  };

  const transformTermData = (eduLevel: string) => {
    if (!termDataList || !termDataList[eduLevel]) return [];

    const data = termDataList[eduLevel];
    const consolidatedData: { [key: string]: string | undefined | boolean } = {};
    data.forEach((pattern) => {
      const termName = pattern.term_name;

      consolidatedData[`${termName}_start_date`] = pattern.start_date;
      consolidatedData[`${termName}_end_date`] = pattern.end_date;
      consolidatedData[`${termName}_uid`] = pattern.uid;
    });

    consolidatedData[ACADEMIC_PATTERN] = SEMESTER;
    consolidatedData[ACADEMIC_YEAR] = selectedAcademicYearFromList;
    consolidatedData[EDUCATION_LEVEL] = eduLevel;
    consolidatedData[TERM_TYPE] = REGULAR;

    return [consolidatedData];
  };

  // Function to find the matching object
  const getMatchingObject = (eduLevel: string, listKeyValueData: { value: string; label: string }[] | undefined) => {
    const match = listKeyValueData?.find((item) => item.value === eduLevel);
    return match ? match.label : null;
  };

  // TabChildren component
  const TabChildren: React.FC<ITabChildrenProps> = ({ eduLevel }) => {
    const transformedTermData = termDataList ? transformTermData(eduLevel) : [];
    return (
      <AntdFlex className="flex-1 ovf-y px-1 pb-1">
        <CustomTable
          isPagination={false}
          dataSource={transformedTermData}
          columns={termDurationColumns()}
          className="wp100"
        />
      </AntdFlex>
    );
  };

  const onTermTypeChange = (selectedTermType: string) => {
    //TODO: Added console to avoid commit issue, Need to implement feature in future
    console.log("selectedTermType" + selectedTermType);
  };

  const tabItems =
    termDataList &&
    Object.keys(termDataList).map((eduLevel) => {
      const matchedEduLevelData = getMatchingObject(eduLevel, listKeyValueData?.data?.edu_levels);
      return {
        key: eduLevel,
        label: matchedEduLevelData ?? "",
        children: <TabChildren eduLevel={eduLevel} />,
      };
    });

  return (
    <>
      {listKeyValueData && (
        <TermDurationComponent
          handleYearClick={handleYearClick}
          academicYears={academicYears}
          termDataList={termDataList}
          tabItems={tabItems || []}
          onTermTypeChange={onTermTypeChange}
          selectedAcademicYearFromList={selectedAcademicYearFromList}
        />
      )}
    </>
  );
};

export default TermDuration;
