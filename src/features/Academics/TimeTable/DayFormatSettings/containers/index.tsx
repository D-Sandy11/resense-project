import { useState } from "react";
import { skipToken } from "@reduxjs/toolkit/query";
import { RootState } from "@/redux/store";
import { useAppSelector } from "@/redux/reduxHooks";

import DayFormatSettingsComponent from "@/features/Academics/TimeTable/DayFormatSettings/components/index";

import {
  useGetDayFormatsListQuery,
  useSelectEducationaUnitListQuery,
} from "@/features/Academics/TimeTable/DayFormatSettings/api";

import { UNIVERSITY } from "@/features/Settings/constants";
import { ILabelValueProps } from "@/features/Academics/TimeTable/DayFormatSettings/DayformatSettings";

const DayFormatSettingsContainer = () => {
  const [selectedEducationalUnit, setSelectedEducationalUnit] = useState("");
  const handleEducationalUnit = (value: string) => {
    setSelectedEducationalUnit(value);
  };

  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);
  const { data: dayFormatDetails } = useGetDayFormatsListQuery({ uid: selectedEducationalUnit });
  const orgType = attributes.organisation_type;

  const { data: educationalUnitData } = useSelectEducationaUnitListQuery(orgType === UNIVERSITY ? null : skipToken);

  return (
    <DayFormatSettingsComponent
      selectedEducationalUnit={selectedEducationalUnit}
      handleEducationalUnit={handleEducationalUnit}
      educationalUnitData={educationalUnitData?.data?.educational_unit_list as ILabelValueProps[]}
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      dayFormatDetails={dayFormatDetails?.data as any}
      orgType={orgType}
    />
  );
};

export default DayFormatSettingsContainer;
