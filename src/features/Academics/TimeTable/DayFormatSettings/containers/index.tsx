import { useEffect, useState } from "react";
import { skipToken } from "@reduxjs/toolkit/query";
import { RootState } from "@/redux/store";
import { useAppSelector } from "@/redux/reduxHooks";

import DayFormatSettingsComponent from "@/features/Academics/TimeTable/DayFormatSettings/components/index";

import {
  useGetDayFormatsListQuery,
  useSelectEducationaUnitListQuery,
} from "@/features/Academics/TimeTable/DayFormatSettings/api";

import { UNIVERSITY } from "@/features/Settings/constants";
import { ILabelValueProps, IListProps } from "@/features/Academics/TimeTable/DayFormatSettings/DayformatSettings";

const DayFormatSettingsContainer = () => {
  const [selectedEducationalUnit, setSelectedEducationalUnit] = useState("");
  const handleEducationalUnit = (value: string) => {
    setSelectedEducationalUnit(value);
  };

  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);
  const { data: dayFormatDetails } = useGetDayFormatsListQuery({
    uid: selectedEducationalUnit,
  });
  const orgType = attributes.organisation_type;

  const { data: educationalUnitData } = useSelectEducationaUnitListQuery(orgType === UNIVERSITY ? null : skipToken);

  useEffect(() => {
    if (educationalUnitData) {
      setSelectedEducationalUnit(educationalUnitData?.data?.educational_unit_list[0].value);
    }
  }, [educationalUnitData]);

  return (
    <DayFormatSettingsComponent
      selectedEducationalUnit={selectedEducationalUnit}
      handleEducationalUnit={handleEducationalUnit}
      educationalUnitData={educationalUnitData?.data?.educational_unit_list as ILabelValueProps[]}
      dayFormatDetails={dayFormatDetails?.data as IListProps}
      orgType={orgType}
    />
  );
};

export default DayFormatSettingsContainer;
