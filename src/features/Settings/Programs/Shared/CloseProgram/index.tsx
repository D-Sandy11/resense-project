/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { FORM_KEYS } from "../../constants";
import { AntdCol, AntdFlex, AntdForm, AntdInput, AntdRow, AntdSelect, AntdTypography } from "@/core/AntdWrappers";

import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import { PROGRAM_TYPES } from "@/features/Settings/constants";
import { ISelectOption } from "@/features/Settings/settings";

const {
  PROGRAM_NAME,
  PROGRAM_TYPE,
  EDUCATION_LEVEL,
  DEPARTMENT,
  COMMENCEMENT_YEAR,
  BLUNODE_PROGRAM_CODE,
  CLOSURE_YEAR,
} = FORM_KEYS;

interface ICloseProgram {
  isDepartment: boolean;
  systemConstantsData: any;
  departmentOptions: ISelectOption[];
  eduLevelOptions: ISelectOption[];
  commencementYearOptions: ISelectOption[];
  yearOfImplementationOptions: ISelectOption[];
}
const CloseProgram: React.FC<ICloseProgram> = ({
  isDepartment,
  systemConstantsData,
  departmentOptions,
  eduLevelOptions,
  commencementYearOptions,
  yearOfImplementationOptions,
}) => {
  return (
    <AntdFlex vertical={true}>
      <AntdFlex vertical={true} gap={12}>
        <AntdTypography.Text className="fs-5 fw-medium">Program Primary Details</AntdTypography.Text>
        <AntdRow gutter={152}>
          <AntdCol span={8}>
            <CustomAsteriskMark value={"Program Name"} />
            <AntdForm.Item
              required
              name={PROGRAM_NAME}
              rules={[
                {
                  required: true,
                  message: "Required Field",
                },
              ]}
            >
              <AntdInput disabled placeholder={"Enter Program Name"} />
            </AntdForm.Item>
          </AntdCol>
          <AntdCol span={8}>
            <CustomAsteriskMark value={"Program Type"} />
            <AntdForm.Item
              required
              name={PROGRAM_TYPE}
              rules={[
                {
                  required: true,
                  message: "Required Field",
                },
              ]}
            >
              <AntdSelect disabled options={systemConstantsData?.[PROGRAM_TYPES]} />
            </AntdForm.Item>
          </AntdCol>
          <AntdCol span={8}>
            <CustomAsteriskMark value={"Education Level"} />
            <AntdForm.Item
              required
              name={EDUCATION_LEVEL}
              rules={[
                {
                  required: true,
                  message: "Required Field",
                },
              ]}
            >
              <AntdSelect disabled options={eduLevelOptions} />
            </AntdForm.Item>
          </AntdCol>
          <AntdCol span={8} style={{ display: isDepartment ? "block" : "none" }}>
            <CustomAsteriskMark value={"Department"} hidden={!isDepartment} />
            <AntdForm.Item
              hidden={!isDepartment}
              required
              name={DEPARTMENT}
              rules={[
                {
                  required: isDepartment,
                  message: "Required Field",
                },
              ]}
            >
              <AntdSelect disabled options={departmentOptions} />
            </AntdForm.Item>
          </AntdCol>
          <AntdCol span={8}>
            <CustomAsteriskMark value={"Commencement Year"} />
            <AntdForm.Item
              required
              name={COMMENCEMENT_YEAR}
              rules={[
                {
                  required: true,
                  message: "Required Field",
                },
              ]}
            >
              <AntdSelect disabled options={commencementYearOptions} />
            </AntdForm.Item>
          </AntdCol>
          <AntdCol span={8}>
            <CustomAsteriskMark value={"Blunode Program Code"} />
            <AntdForm.Item
              name={BLUNODE_PROGRAM_CODE}
              rules={[
                {
                  required: true,
                  message: "Required Field",
                },
              ]}
            >
              <AntdInput disabled placeholder={"Enter Program Name"} />
            </AntdForm.Item>
          </AntdCol>
          <AntdCol span={8}>
            <CustomAsteriskMark value={"Closure Year"} />
            <AntdForm.Item
              required
              name={CLOSURE_YEAR}
              rules={[
                {
                  required: true,
                  message: "Required Field",
                },
              ]}
            >
              <AntdSelect options={yearOfImplementationOptions} />
            </AntdForm.Item>
          </AntdCol>
        </AntdRow>
      </AntdFlex>
    </AntdFlex>
  );
};

export default CloseProgram;
