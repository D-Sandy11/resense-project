/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { FORM_KEYS } from "../../constants";
import { AntdCol, AntdFlex, AntdForm, AntdInput, AntdRow, AntdSelect } from "@/core/AntdWrappers";

import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import { PROGRAM_TYPES } from "@/features/Settings/constants";
import { ISelectOption } from "@/features/Settings/settings";
import translator from "@/i18n/translator";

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
    <AntdFlex vertical={true} gap={12}>
      <AntdRow gutter={152}>
        <AntdCol span={8}>
          <CustomAsteriskMark value={translator("settings.program.programInfo.label.programName")} />
          <AntdForm.Item
            required
            name={PROGRAM_NAME}
            rules={[
              {
                required: true,
                message: translator("settings.program.programInfo.message.programName"),
              },
            ]}
          >
            <AntdInput disabled placeholder={translator("settings.program.programInfo.placeholder.programName")} />
          </AntdForm.Item>
        </AntdCol>
        <AntdCol span={8}>
          <CustomAsteriskMark value={translator("settings.program.programInfo.label.programType")} />
          <AntdForm.Item
            required
            name={PROGRAM_TYPE}
            rules={[
              {
                required: true,
                message: translator("settings.program.programInfo.message.programType"),
              },
            ]}
          >
            <AntdSelect disabled options={systemConstantsData?.[PROGRAM_TYPES]} />
          </AntdForm.Item>
        </AntdCol>
        <AntdCol span={8}>
          <CustomAsteriskMark value={translator("settings.program.programInfo.label.educationLevel")} />
          <AntdForm.Item
            required
            name={EDUCATION_LEVEL}
            rules={[
              {
                required: true,
                message: translator("settings.program.programInfo.message.educationLevel"),
              },
            ]}
          >
            <AntdSelect disabled options={eduLevelOptions} />
          </AntdForm.Item>
        </AntdCol>
        <AntdCol span={8} style={{ display: isDepartment ? "block" : "none" }}>
          <CustomAsteriskMark
            value={translator("settings.program.programInfo.label.department")}
            hidden={!isDepartment}
          />
          <AntdForm.Item
            hidden={!isDepartment}
            required
            name={DEPARTMENT}
            rules={[
              {
                required: isDepartment,
                message: translator("settings.program.programInfo.message.department"),
              },
            ]}
          >
            <AntdSelect disabled options={departmentOptions} />
          </AntdForm.Item>
        </AntdCol>
        <AntdCol span={8}>
          <CustomAsteriskMark value={translator("settings.program.programInfo.label.commencementYear")} />
          <AntdForm.Item
            required
            name={COMMENCEMENT_YEAR}
            rules={[
              {
                required: true,
                message: translator("settings.program.programInfo.message.commencementYear"),
              },
            ]}
          >
            <AntdSelect disabled options={commencementYearOptions} />
          </AntdForm.Item>
        </AntdCol>
        <AntdCol span={8}>
          <CustomAsteriskMark value={translator("settings.program.programInfo.label.blunodeProgramCode")} />
          <AntdForm.Item
            name={BLUNODE_PROGRAM_CODE}
            rules={[
              {
                required: true,
                message: translator("settings.program.programInfo.message.blunodeProgramCode"),
              },
            ]}
          >
            <AntdInput disabled placeholder={translator("settings.program.programInfo.placeholder.programCode")} />
          </AntdForm.Item>
        </AntdCol>
        <AntdCol span={8}>
          <CustomAsteriskMark value={translator("settings.program.closeProgram.closureYearLabel")} />
          <AntdForm.Item
            required
            name={CLOSURE_YEAR}
            rules={[
              {
                required: true,
                message: translator("settings.program.closeProgram.closureYearMsg"),
              },
            ]}
          >
            <AntdSelect options={yearOfImplementationOptions} />
          </AntdForm.Item>
        </AntdCol>
      </AntdRow>
    </AntdFlex>
  );
};

export default CloseProgram;
