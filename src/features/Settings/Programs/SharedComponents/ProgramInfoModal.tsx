/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";

import {
  AntdForm,
  AntdRow,
  AntdCol,
  AntdDivider,
  AntdRadio,
  AntdInput,
  AntdTypography,
  AntdSelect,
  AntdUpload,
  AntdFlex,
} from "@/core/AntdWrappers";
import { UploadOutlined } from "@ant-design/icons";

import translator from "@/i18n/translator";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import { nameRegx } from "@/utils/constants/validateConstant";
import { FORM_KEYS } from "../constants";

const { Dragger } = AntdUpload;

const {
  PROGRAM_NAME,
  PROGRAM_TYPE,
  EDUCATION_LEVEL,
  DEPARTMENT,
  MAP_TO_PARENT_PROGRAM,
  FACULTY_OF_STUDY,
  SUB_FACULTY_OF_STUDY,
  INSTITUTE_PROGRAM_CODE,
  BLUNODE_PROGRAM_CODE,
  MANUAL_PROGRAM_CODE,
  FY_ACADEMICS_APPLICABLE,
  BRANCH_TRANSFER_APPLICABLE,
  COMMENCEMENT_YEAR,
  LABEL_STUDENYT_ENROLL_NO,
  CBCS_OR_ELECTIVE_COURSE,
  YEAR_OF_IMPLEMENTATION,
  LINK_TO_THE_DOCUMENT,
  DOCUMENT,
} = FORM_KEYS;

const ProgramInfoModal: React.FC<any> = ({ form, initialValues, formName, handleOnSubmit, handleOnNameSubmit }) => {
  return (
    <AntdForm layout="vertical" initialValues={initialValues} form={form} name={formName} onFinish={handleOnSubmit}>
      <AntdFlex vertical={true}>
        {/* Program primary details */}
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
                  {
                    pattern: nameRegx,
                    message: translator("settings.academicMasters.programStructure.programStructureNameAlphabetOnly"),
                  },
                  {
                    min: 2,
                    message: translator("settings.academicMasters.programStructure.nameErrorMin"),
                  },
                  {
                    max: 20,
                    message: translator("settings.academicMasters.programStructure.nameErrorMax"),
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdInput placeholder={"Enter Program Name"} onBlur={handleOnNameSubmit} />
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
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect options={[]} />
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
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect options={[]} />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              <CustomAsteriskMark value={"Department"} />
              <AntdForm.Item
                required
                name={DEPARTMENT}
                rules={[
                  {
                    required: true,
                    message: "Required Field",
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect options={[]} />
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
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect options={[]} />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              <CustomAsteriskMark value={"Label for Student Enrollment No."} isTooltip={true} toolipText="HEHE" />
              <AntdForm.Item
                required
                name={LABEL_STUDENYT_ENROLL_NO}
                rules={[]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdInput
                  placeholder={translator("settings.academicMasters.programStructure.programStructureName")}
                  onBlur={handleOnNameSubmit}
                />
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
        </AntdFlex>
        <AntdDivider />

        {/* Parent program, Faculty and code details */}
        <AntdFlex vertical={true} gap={12}>
          <AntdTypography.Text className="fs-5 fw-medium">
            Parent Program, Faculty and Code Details{" "}
          </AntdTypography.Text>
          <AntdRow gutter={152}>
            <AntdCol span={8}>
              <CustomAsteriskMark value={"Map to Parent Program"} isTooltip={true} toolipText="HEHE" />
              <AntdForm.Item
                required
                name={MAP_TO_PARENT_PROGRAM}
                rules={[
                  {
                    required: true,
                    message: "Required Field",
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect options={[]} />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              <CustomAsteriskMark value={"Faculty of Study"} />
              <AntdForm.Item
                required
                name={FACULTY_OF_STUDY}
                rules={[
                  {
                    required: true,
                    message: "Required Field",
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect options={[]} />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              <CustomAsteriskMark value={"Sub-faculty of Study"} />
              <AntdForm.Item
                required
                name={SUB_FACULTY_OF_STUDY}
                rules={[
                  {
                    required: true,
                    message: "Required Field",
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect options={[]} />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              <CustomAsteriskMark
                value={"Institute Program Code (if applicable)"}
                isTooltip={true}
                toolipText="hihihi"
              />
              <AntdForm.Item name={INSTITUTE_PROGRAM_CODE} rules={[]} validateTrigger={["onBlur", "onChange"]}>
                <AntdInput placeholder={"Institute Program Code"} />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              <CustomAsteriskMark value={"Blunode Program Code"} />
              <AntdForm.Item name={BLUNODE_PROGRAM_CODE} rules={[]}>
                <AntdRadio.Group>
                  <AntdRadio value={"system_generated"}>{"New - System Generated"}</AntdRadio>
                  <AntdRadio value={"manual"}>{"New - Enter Manually"}</AntdRadio>
                </AntdRadio.Group>
              </AntdForm.Item>
            </AntdCol>

            <AntdCol span={8}>
              <AntdForm.Item name={MANUAL_PROGRAM_CODE} rules={[]} validateTrigger={["onBlur", "onChange"]}>
                <AntdInput placeholder={"Enter Program Code"} />
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
        </AntdFlex>
        <AntdDivider />

        {/* Applicability Details */}
        <AntdFlex vertical={true} gap={12}>
          <AntdTypography.Text className="fs-5 fw-medium">Applicability Details </AntdTypography.Text>
        </AntdFlex>
        <AntdRow gutter={152}>
          <AntdCol span={8}>
            <CustomAsteriskMark value={"First Year Department Applicable"} />
            <AntdForm.Item name={FY_ACADEMICS_APPLICABLE} rules={[]}>
              <AntdRadio.Group>
                <AntdRadio value={"yes"}>{"Yes"}</AntdRadio>
                <AntdRadio value={"no"}>{"No"}</AntdRadio>
              </AntdRadio.Group>
            </AntdForm.Item>
          </AntdCol>
          <AntdCol span={8}>
            <CustomAsteriskMark value={"Branch Transfer Applicable"} />
            <AntdForm.Item name={BRANCH_TRANSFER_APPLICABLE} rules={[]}>
              <AntdRadio.Group>
                <AntdRadio value={"yes"}>{"Yes"}</AntdRadio>
                <AntdRadio value={"no"}>{"No"}</AntdRadio>
              </AntdRadio.Group>
            </AntdForm.Item>
          </AntdCol>
        </AntdRow>
      </AntdFlex>

      {/* Implementation of CBCS/ Elective Course Details */}
      <AntdFlex vertical={true} gap={12}>
        <AntdTypography.Text className="fs-5 fw-medium">
          Implementation of CBCS / Elective Course System
        </AntdTypography.Text>
      </AntdFlex>
      <AntdRow gutter={152}>
        <AntdCol span={8}>
          <CustomAsteriskMark value={"Implementation of CBCS / Elective Course System"} />
          <AntdForm.Item name={CBCS_OR_ELECTIVE_COURSE} rules={[]}>
            <AntdRadio.Group>
              <AntdRadio value={"yes"}>{"Yes"}</AntdRadio>
              <AntdRadio value={"no"}>{"No"}</AntdRadio>
            </AntdRadio.Group>
          </AntdForm.Item>
        </AntdCol>
        <AntdCol span={8}>
          <CustomAsteriskMark value={"Year of Implementation"} />
          <AntdForm.Item
            required
            name={YEAR_OF_IMPLEMENTATION}
            rules={[
              {
                required: true,
                message: "Required Field",
              },
            ]}
            validateTrigger={["onBlur", "onChange"]}
          >
            <AntdSelect options={[]} />
          </AntdForm.Item>
        </AntdCol>
        <AntdCol span={8}>
          <AntdForm.Item
            label={"Link to the document"}
            name={LINK_TO_THE_DOCUMENT}
            rules={[]}
            validateTrigger={["onBlur", "onChange"]}
          >
            <AntdInput placeholder={translator("settings.academicMasters.programStructure.noOfCreditsPlaceholder")} />
          </AntdForm.Item>
        </AntdCol>
        <AntdCol span={8}>
          <AntdForm.Item name={DOCUMENT} label={"Document"} required>
            <Dragger
              beforeUpload={() => {}}
              accept=".pdf,.doc,.docx,.txt,"
              onChange={() => {}}
              multiple
              itemRender={() => null}
            >
              <p className="ant-upload-drag-icon">
                <UploadOutlined />
              </p>
              <p className="ant-upload-text">Upload</p>
            </Dragger>
          </AntdForm.Item>
        </AntdCol>
      </AntdRow>
    </AntdForm>
  );
};

export default ProgramInfoModal;
