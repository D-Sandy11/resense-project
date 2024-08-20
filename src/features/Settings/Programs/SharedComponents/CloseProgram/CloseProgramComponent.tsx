/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { FORM_KEYS } from "../../constants";
import { AntdCol, AntdFlex, AntdForm, AntdInput, AntdRow, AntdSelect, AntdTypography } from "@/core/AntdWrappers";

import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

const {
  PROGRAM_NAME,
  PROGRAM_TYPE,
  EDUCATION_LEVEL,
  DEPARTMENT,
  COMMENCEMENT_YEAR,
  BLUNODE_PROGRAM_CODE_VALUE,
  CLOSURE_YEAR,
} = FORM_KEYS;

const CloseProgramComponent: React.FC<any> = ({ isDepartment }) => {
  return (
    <>
      <AntdFlex vertical={true}>
        <AntdFlex vertical={true} gap={12}>
          <AntdTypography.Text className="fs-5 fw-medium">Program Primary Details</AntdTypography.Text>
          <AntdRow gutter={152}>
            <AntdCol span={8}>
              <CustomAsteriskMark value={"Program Name"} />
              <AntdForm.Item required name={PROGRAM_NAME}>
                <AntdInput placeholder={"Enter Program Name"} />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              <CustomAsteriskMark value={"Program Type"} />
              <AntdForm.Item required name={PROGRAM_TYPE}>
                <AntdSelect />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              <CustomAsteriskMark value={"Education Level"} />
              <AntdForm.Item required name={EDUCATION_LEVEL}>
                <AntdSelect options={[]} />
              </AntdForm.Item>
            </AntdCol>
            {isDepartment && (
              <AntdCol span={8}>
                <CustomAsteriskMark value={"Department"} />
                <AntdForm.Item required name={DEPARTMENT}>
                  <AntdSelect options={[]} />
                </AntdForm.Item>
              </AntdCol>
            )}
            <AntdCol span={8}>
              <CustomAsteriskMark value={"Commencement Year"} />
              <AntdForm.Item required name={COMMENCEMENT_YEAR}>
                <AntdSelect options={[]} />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              <CustomAsteriskMark value={"Blunode Program Code"} />
              <AntdForm.Item name={BLUNODE_PROGRAM_CODE_VALUE} rules={[]}>
                <AntdInput placeholder={"Enter Program Name"} />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              <CustomAsteriskMark value={"Closure Year"} />
              <AntdForm.Item required name={CLOSURE_YEAR}>
                <AntdSelect options={[]} />
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
        </AntdFlex>
      </AntdFlex>
    </>
  );
};

export default CloseProgramComponent;
