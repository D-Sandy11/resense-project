import React, { lazy, Suspense } from "react";

import { AntdCol, AntdFlex, AntdForm, AntdSelect, AntdTypography, Breadcrumb } from "@/core/AntdWrappers";
import CustomTabs from "@/shared/CustomTab";
import translator from "@/i18n/translator";

import { getLabelFromUid } from "@/features/Academics/TimeTable/utils";

import { UNIVERSITY } from "@/features/Settings/constants";
import { IDayFormatSettingsComponent, Ilist } from "@/features/Academics/TimeTable/DayFormatSettings/DayformatSettings";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import CustomSpinner from "@/shared/CustomSpinner";

const ActiveTab = lazy(() => import("@/features/Academics/TimeTable/DayFormatSettings/containers/ActiveTab"));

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
        <Suspense fallback={<CustomSpinner />}>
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
        </Suspense>
      ),
    },
    {
      key: "inactive",
      label: "Inactive Formats",
      children: (
        <Suspense fallback={<CustomSpinner />}>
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
        </Suspense>
      ),
    },
  ];

  return (
    <AntdFlex vertical gap={1} className="flex-1 ovf-y" style={{ padding: "19px" }}>
      <AntdFlex justify="space-between">
        <AntdFlex align="center">
          <AntdTypography.Title level={5} className="fw-bold">
            {translator("dayFormats.title")}
          </AntdTypography.Title>
          <Breadcrumb
            style={{ fontSize: "12px", marginLeft: "8px", marginTop: "5px" }}
            items={[
              {
                title: translator("timetable.breadcrumb.parent"),
              },
              {
                title: translator("timetable.breadcrumb.child"),
              },
              {
                title: <span style={{ color: "blue" }}>{translator("dayFormats.title")}</span>,
              },
            ]}
          />
        </AntdFlex>

        <AntdCol span={10}>
          {orgType === UNIVERSITY && (
            <AntdForm.Item required={true}>
              <AntdFlex style={{ alignItems: "center", justifyContent: "center" }} justify="right">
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
