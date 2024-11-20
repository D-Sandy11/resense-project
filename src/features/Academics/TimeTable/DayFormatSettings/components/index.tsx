import React from "react";
import { AntdCol, AntdFlex, AntdForm, AntdSelect, AntdTypography } from "@/core/AntdWrappers";

import ActiveTab from "../containers/ActiveTab";

import CustomTabs from "@/shared/CustomTab";
import translator from "@/i18n/translator";

import { getLabelFromUid } from "../../utils";
import { UNIVERSITY } from "@/features/Settings/constants";
import { IDayFormatSettingsComponent, Ilist } from "../DayformatSettings.d";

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
      label: "Active",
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
      label: "InActive",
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
      <AntdFlex justify="space-between" align="center">
        <AntdTypography.Title level={5} className="fw-bold">
          {translator("dayFormats.title")}
        </AntdTypography.Title>
        <AntdCol span={12}>
          {orgType === UNIVERSITY && (
            <AntdForm.Item required={true} label={translator("academicHolidays.labels.educationalUnit")}>
              <AntdSelect
                placeholder={translator("academicHolidays.labels.selectEducationaList")}
                onChange={(val) => handleEducationalUnit(val)}
                value={selectedEducationalUnit}
                options={educationalUnitData}
                // onBlur={formik.handleBlur}
                className="wp100"
              />
            </AntdForm.Item>
          )}
        </AntdCol>
      </AntdFlex>
      <CustomTabs items={items} className="rs-tab-level1 rs-tab-level-with-top-body-margin" />
    </AntdFlex>
  );
};

export default DayFormatSettingsComponent;
