import React from "react";

import {
  AntdDivider,
  AntdMenu,
  AntdTable,
  AntdFlex,
  AntdInput,
  AntdButton,
  AntdTypography,
  AntdLayout,
} from "@/core/Antdwrappers";

import translator from "@/i18n/translator";

import { academicDetails, academicYears, columns } from "@/features/Settings/components/academicYear/util";

const AcademicYearsComponent: React.FC = () => {
  const value = "horizontal";

  return (
    <AntdLayout.Content>
      <AntdFlex justify="space-between">
        <AntdFlex vertical={value === "horizontal"} align="left">
          <AntdTypography.Title level={4} style={{ margin: 0 }}>
            {translator("settings.academicYear.title")}
          </AntdTypography.Title>
        </AntdFlex>
        <AntdFlex vertical={value === "horizontal"} align="right">
          <AntdButton type="primary">{translator("settings.academicYear.academicYearButton")}</AntdButton>
        </AntdFlex>
      </AntdFlex>
      <AntdFlex gap="middle" justify="start">
        <AntdFlex vertical={value === "horizontal"}>
          <div style={{ padding: 10, border: "1px solid #ccc", height: "100%" }}>
            <AntdInput placeholder="Search" style={{ marginBottom: 16 }} />
            <AntdMenu mode="inline" style={{ borderRight: 0 }}>
              <AntdTypography.Title level={5} style={{ margin: 0 }}>
                {translator("settings.academicYear.title")}
              </AntdTypography.Title>
              {academicYears.map((year, index) => (
                <React.Fragment key={year.key}>
                  <AntdMenu.Item key={year.key}>{year.academicYear}</AntdMenu.Item>
                  {index < academicYears.length - 1 && <AntdDivider style={{ margin: 0 }} />}
                </React.Fragment>
              ))}
            </AntdMenu>
          </div>
        </AntdFlex>
        <AntdFlex vertical={value === "horizontal"}>
          <div style={{ padding: 10, border: "1px solid #ccc" }}>
            <div style={{ marginBottom: "16px", fontWeight: "bold", fontSize: "16px" }}>
              {translator("settings.academicYear.yearTitle")}
            </div>
            <AntdTable dataSource={academicDetails} columns={columns} pagination={false} />
          </div>
        </AntdFlex>
      </AntdFlex>
    </AntdLayout.Content>
  );
};

export default AcademicYearsComponent;
