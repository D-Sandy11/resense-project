import React from "react";

import { AntdForm, AntdCard, AntdCol, AntdFlex, AntdRow, AntdDivider } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

import { ISchemeInfoBody } from "@/features/Academics/ProgramManagement/CurriculumScheme/CurriculumScheme";

const { Item } = AntdForm;

const SchemeInfoBody: React.FC<ISchemeInfoBody> = ({ curriculumSchemeData }) => {
  return (
    <AntdFlex className="flex-column flex-1 ovf-y">
      <AntdFlex className="ml-1 mt-1">{translator("programManagement.curriculum-scheme.scheme-info")}</AntdFlex>
      <AntdCard className="flex-column flex-1 ovf-y mt-1 mx-1">
        <AntdFlex vertical={true}>
          <AntdRow gutter={47}>
            {/* Scheme Name */}
            <AntdCol span={7}>
              <AntdFlex vertical>
                <CustomAsteriskMark value={translator("programManagement.curriculum-scheme.scheme-name")} />
                <Item style={{ marginBottom: 0 }} name="scheme-name">
                  {curriculumSchemeData?.name}
                </Item>
              </AntdFlex>
            </AntdCol>

            {/* Scheme Code */}
            <AntdCol span={7}>
              <AntdFlex vertical>
                <CustomAsteriskMark value={translator("programManagement.curriculum-scheme.scheme-code")} />
                <Item style={{ marginBottom: 0 }} name="scheme-code">
                  {curriculumSchemeData?.code}
                </Item>
              </AntdFlex>
            </AntdCol>
          </AntdRow>

          <AntdRow gutter={47}>
            {/* Scheme Type */}
            <AntdCol span={7}>
              <AntdFlex vertical>
                <CustomAsteriskMark value={translator("programManagement.curriculum-scheme.scheme-type")} />
                <Item style={{ marginBottom: 0 }} name="scheme-type">
                  {curriculumSchemeData?.scheme_type}
                </Item>
              </AntdFlex>
            </AntdCol>

            {/* Scheme Approval Date */}
            <AntdCol span={7}>
              <AntdFlex vertical>
                <CustomAsteriskMark value={translator("programManagement.curriculum-scheme.scheme-approval-date")} />
                <Item style={{ marginBottom: 0 }} name="scheme-approval-date">
                  {curriculumSchemeData?.approval_date}
                </Item>
              </AntdFlex>
            </AntdCol>
          </AntdRow>

          <AntdDivider />

          {/* Mapped Programs */}
          {/* <AntdFlex vertical>
            <CustomAsteriskMark value={translator("programManagement.curriculum-scheme.mapped-programs")} />
            <AntdFlex wrap="wrap" justify="start" gap={16}>
              {curriculumSchemeData?.program_list.map((program) => (
                <AntdFlex
                  key={program.value}
                  style={{
                    width: "30%", // Take approximately one-third of the row for each program
                    marginBottom: "16px", // Add margin to create spacing between rows
                  }}
                  align="center"
                >
                  {program.label}
                </AntdFlex>
              ))}
            </AntdFlex>
          </AntdFlex> */}

          <AntdFlex vertical>
            <CustomAsteriskMark value={translator("programManagement.curriculum-scheme.mapped-programs")} />
            <AntdRow gutter={[16, 16]}>
              {curriculumSchemeData?.program_list.map((program) => (
                <AntdCol key={program.value} xs={24} sm={12} md={8}>
                  <AntdFlex align="center">{program.label}</AntdFlex>
                </AntdCol>
              ))}
            </AntdRow>
          </AntdFlex>
        </AntdFlex>
      </AntdCard>
    </AntdFlex>
  );
};

export default SchemeInfoBody;
