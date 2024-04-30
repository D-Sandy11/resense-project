import React from "react";

import {
  AntdDivider,
  AntdMenu,
  AntdTable,
  AntdFlex,
  AntdInput,
  AntdButton,
  AntdTypography,
  AntdRow,
  AntdCol,
} from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

import { academicDetails, academicYears, columns } from "@/features/Settings/AcademicYear/utils";

const AcademicYearsComponent: React.FC = () => {
  return (
    <AntdFlex vertical gap="middle">
      <AntdRow>
        <AntdCol span={4}>
          <AntdTypography.Title level={4}> {translator("settings.academicYear.title")}</AntdTypography.Title>
        </AntdCol>
        <AntdCol span={20}>
          <AntdFlex justify="end">
            <AntdButton type="primary">{translator("settings.academicYear.academicYearButton")}</AntdButton>
          </AntdFlex>
        </AntdCol>
      </AntdRow>
      <AntdRow>
        <AntdFlex gap="middle" justify="start">
          <AntdFlex vertical>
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
          <AntdFlex vertical>
            <div style={{ padding: 10, border: "1px solid #ccc" }}>
              <div style={{ marginBottom: "16px", fontWeight: "bold", fontSize: "16px" }}>
                {translator("settings.academicYear.yearTitle")}
              </div>
              <AntdTable dataSource={academicDetails} columns={columns} pagination={false} />
            </div>
          </AntdFlex>
        </AntdFlex>
      </AntdRow>
    </AntdFlex>
  );
};

export default AcademicYearsComponent;
