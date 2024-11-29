import React from "react";

import ActiveTab from "@/features/Academics/TimeTable/DayFormatSettings/containers/ActiveTab";

import { AntdCol, AntdFlex, AntdForm, AntdSelect, AntdTypography } from "@/core/AntdWrappers";
import CustomTabs from "@/shared/CustomTab";
import translator from "@/i18n/translator";

import { getLabelFromUid } from "@/features/Academics/TimeTable/utils";

import { UNIVERSITY } from "@/features/Settings/constants";
import { IDayFormatSettingsComponent, Ilist } from "@/features/Academics/TimeTable/DayFormatSettings/DayformatSettings";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

const DayFormatSettingsComponent: React.FC<IDayFormatSettingsComponent> = ({
  selectedEducationalUnit,
  handleEducationalUnit,
  educationalUnitData,
  dayFormatDetails,
  orgType,
}) => {
  const items = [
    {
      key: "active",
      label: "Active Formats",
      children: (
        <ActiveTab
          key="active"
          isActiveDashboard={true}
          data={dayFormatDetails?.active as Ilist[]}
          selectedEducationalUnit={{
            label: getLabelFromUid(educationalUnitData, selectedEducationalUnit) as string,
            value: selectedEducationalUnit,
          }}
          orgType={orgType}
        />
      ),
    },
    {
      key: "inactive",
      label: "Inactive Formats",
      children: (
        <ActiveTab
          key="inactive"
          isActiveDashboard={false}
          data={dayFormatDetails?.inactive as Ilist[]}
          selectedEducationalUnit={{
            label: getLabelFromUid(educationalUnitData, selectedEducationalUnit) as string,
            value: selectedEducationalUnit,
          }}
          orgType={orgType}
        />
      ),
    },
  ];

  return (
    <AntdFlex vertical gap={12} className="flex-1 ovf-y" style={{ padding: "19px" }}>
      <AntdFlex justify="space-between">
        <AntdTypography.Title level={5} className="fw-bold">
          {translator("dayFormats.title")}
        </AntdTypography.Title>
        <AntdCol span={10}>
          {orgType === UNIVERSITY && (
            <AntdForm.Item required={true}>
              <AntdFlex justify="right">
                <CustomAsteriskMark value={translator("academicHolidays.labels.educationalUnit")} />
                <AntdSelect
                  placeholder={translator("academicHolidays.labels.selectEducationaList")}
                  onChange={(val) => handleEducationalUnit(val)}
                  value={selectedEducationalUnit}
                  options={educationalUnitData}
                  style={{ width: "80%", marginLeft: "10px" }}
                />
              </AntdFlex>
            </AntdForm.Item>
          )}
        </AntdCol>
      </AntdFlex>
      <CustomTabs items={items} className="rs-tab-level1 rs-tab-level-with-top-body-margin" />
    </AntdFlex>
  );
};

export default DayFormatSettingsComponent;
