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
  AntdButton,
} from "@/core/AntdWrappers";
import { UploadOutlined } from "@/core/AntdIconsWrappers";

import translator from "@/i18n/translator";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import { nameRegx } from "@/utils/constants/validateConstant";
import { FORM_KEYS } from "../constants";
import { UNIVERSITY } from "../../constants";

const {
  EDUCATIONAL_UNIT,
  PROGRAM_NAME,
  PROGRAM_TYPE,
  EDUCATION_LEVEL,
  DEPARTMENT,
  MAP_TO_PARENT_PROGRAM,
  FACULTY_OF_STUDY,
  SUB_FACULTY_OF_STUDY,
  INSTITUTE_PROGRAM_CODE,
  BLUNODE_PROGRAM_CODE,
  IS_BLUNODE_PROGRAM_CODE,
  FY_ACADEMICS_APPLICABLE,
  BRANCH_TRANSFER_APPLICABLE,
  COMMENCEMENT_YEAR,
  LABEL_STUDENYT_ENROLL_NO,
  CBCS_OR_ELECTIVE_COURSE,
  YEAR_OF_IMPLEMENTATION,
  DOCUMENT,
} = FORM_KEYS;

const ProgramInfoModal: React.FC<any> = ({
  programTypesOptions,
  eduLevelOptions,
  departmentOptions,
  facultiesOptions,
  subFacultiesOptions,
  commencementYearOptions,
  educationalUnitOptions,
  parentProgramOptions,
  yearOfImplementationOptions,
  handleOnProgramName,
  handleOnEducationlevelChange,
  handleOnDepartmentChange,
  handleOnCommencementYearChange,
  handleOnParentChange,
  handleOnManualProgramCode,
  beforeUpload,
  onFileChange,
  facultyDisabled,
  selectedBlunodeProgramCode,
  selectedEducationLevel,
  selectedSubFacultyOfStudy,
  customItemRender,
  orgType,
  isDraft,
  isActiveStatus,
}) => {
  const isFyAcademicsApplicable = selectedEducationLevel === "b_ug" && selectedSubFacultyOfStudy === "engineering";
  const isBranchTransferApplicable =
    (selectedEducationLevel === "b_ug" || selectedEducationLevel === "a_diploma") &&
    selectedSubFacultyOfStudy === "engineering";

  const isEducationalUnit = orgType === UNIVERSITY;

  return (
    <>
      <AntdFlex vertical={true}>
        {/* Program primary details */}
        <AntdFlex vertical={true} gap={12}>
          <AntdTypography.Text className="fs-5 fw-medium">Program Primary Details</AntdTypography.Text>
          <AntdRow gutter={152}>
            <AntdCol span={8} style={{ display: isEducationalUnit ? "block" : "none" }}>
              <CustomAsteriskMark value={"Educational Unit"} hidden={!isEducationalUnit} />
              <AntdForm.Item
                hidden={!isEducationalUnit || !isDraft}
                required
                name={EDUCATIONAL_UNIT}
                rules={[
                  {
                    required: isEducationalUnit,
                    message: "Required Field",
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect options={educationalUnitOptions} />
              </AntdForm.Item>
            </AntdCol>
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
                <AntdInput placeholder={"Enter Program Name"} onBlur={handleOnProgramName} />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              <CustomAsteriskMark value={"Program Type"} />
              <AntdForm.Item
                required
                name={PROGRAM_TYPE}
                rules={[
                  {
                    required: !isDraft,
                    message: "Required Field",
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect disabled={isActiveStatus} options={programTypesOptions} />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              <CustomAsteriskMark value={"Education Level"} />
              <AntdForm.Item
                required
                name={EDUCATION_LEVEL}
                rules={[
                  {
                    required: !isDraft,
                    message: "Required Field",
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect
                  disabled={isActiveStatus}
                  options={eduLevelOptions}
                  onChange={handleOnEducationlevelChange}
                />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              <CustomAsteriskMark value={"Department"} />
              <AntdForm.Item
                required
                name={DEPARTMENT}
                rules={[
                  {
                    required: !isDraft,
                    message: "Required Field",
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect disabled={isActiveStatus} options={departmentOptions} onChange={handleOnDepartmentChange} />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              <CustomAsteriskMark value={"Commencement Year"} />
              <AntdForm.Item
                required
                name={COMMENCEMENT_YEAR}
                rules={[
                  {
                    required: !isDraft,
                    message: "Required Field",
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect
                  disabled={isActiveStatus}
                  options={commencementYearOptions}
                  onChange={handleOnCommencementYearChange}
                />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              <CustomAsteriskMark value={"Label for Student Enrollment No."} isTooltip={true} toolipText="HEHE" />
              <AntdForm.Item
                required
                name={LABEL_STUDENYT_ENROLL_NO}
                rules={[
                  {
                    required: !isDraft,
                    message: "Required Field",
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdInput
                  disabled={isActiveStatus}
                  placeholder={translator("settings.academicMasters.programStructure.programStructureName")}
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
              <CustomAsteriskMark
                value={"Map to Parent Program"}
                isTooltip={true}
                toolipText="To be chosen only when you are creating a new program in order to accommodate some structural changes which cannot be made in its parent."
              />
              <AntdForm.Item
                required
                initialValue={"NA"}
                name={MAP_TO_PARENT_PROGRAM}
                rules={[
                  {
                    required: !isDraft,
                    message: "Required Field",
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect disabled={isActiveStatus} options={parentProgramOptions} onChange={handleOnParentChange} />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              <CustomAsteriskMark value={"Faculty of Study"} />
              <AntdForm.Item
                required
                name={FACULTY_OF_STUDY}
                rules={[
                  {
                    required: !isDraft,
                    message: "Required Field",
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect disabled={facultyDisabled || isActiveStatus} options={facultiesOptions} />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              <CustomAsteriskMark value={"Sub-faculty of Study"} />
              <AntdForm.Item
                required
                name={SUB_FACULTY_OF_STUDY}
                rules={[
                  {
                    required: !isDraft,
                    message: "Required Field",
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect disabled={isActiveStatus} options={subFacultiesOptions} />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              <CustomAsteriskMark
                value={"Institute Program Code (if applicable)"}
                isTooltip={true}
                toolipText="hihihi"
              />
              <AntdForm.Item
                name={INSTITUTE_PROGRAM_CODE}
                rules={[
                  {
                    required: !isDraft,
                    message: "Required Field",
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdInput placeholder={"Institute Program Code"} />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              <CustomAsteriskMark value={"Blunode Program Code"} />
              <AntdForm.Item
                name={IS_BLUNODE_PROGRAM_CODE}
                rules={[
                  {
                    required: !isDraft,
                    message: "Required Field",
                  },
                ]}
              >
                <AntdRadio.Group disabled={isActiveStatus}>
                  <AntdRadio value={true}>{"New - System Generated"}</AntdRadio>
                  <AntdRadio value={false}>{"New - Enter Manually"}</AntdRadio>
                </AntdRadio.Group>
              </AntdForm.Item>
            </AntdCol>

            <AntdCol span={8}>
              <AntdForm.Item
                hidden={selectedBlunodeProgramCode !== false}
                name={BLUNODE_PROGRAM_CODE}
                rules={[
                  {
                    required: isEducationalUnit && !isDraft,
                    message: "Required Field",
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdInput
                  disabled={isActiveStatus}
                  placeholder={"Enter Program Code"}
                  onBlur={handleOnManualProgramCode}
                />
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
        </AntdFlex>
        <AntdDivider />

        {/* Applicability Details */}
        <AntdFlex
          vertical={true}
          gap={12}
          style={{ display: isFyAcademicsApplicable || isBranchTransferApplicable ? "block" : "none" }}
        >
          <AntdTypography.Text className="fs-5 fw-medium">Applicability Details </AntdTypography.Text>
        </AntdFlex>
        <AntdRow gutter={152}>
          <AntdCol span={8} style={{ display: isFyAcademicsApplicable ? "block" : "none" }}>
            <CustomAsteriskMark value={"First Year Department Applicable"} hidden={!isFyAcademicsApplicable} />
            <AntdForm.Item
              hidden={!isFyAcademicsApplicable}
              name={FY_ACADEMICS_APPLICABLE}
              rules={[
                {
                  required: isFyAcademicsApplicable && !isDraft,
                  message: "Required Field",
                },
              ]}
            >
              <AntdRadio.Group disabled={isActiveStatus}>
                <AntdRadio value={true}>{"Yes"}</AntdRadio>
                <AntdRadio value={false}>{"No"}</AntdRadio>
              </AntdRadio.Group>
            </AntdForm.Item>
          </AntdCol>
          <AntdCol span={8} style={{ display: isBranchTransferApplicable ? "block" : "none" }}>
            <CustomAsteriskMark value={"Branch Transfer Applicable"} hidden={!isBranchTransferApplicable} />
            <AntdForm.Item
              hidden={!isBranchTransferApplicable}
              name={BRANCH_TRANSFER_APPLICABLE}
              rules={[
                {
                  required: isBranchTransferApplicable && !isDraft,
                  message: "Required Field",
                },
              ]}
            >
              <AntdRadio.Group disabled={isActiveStatus}>
                <AntdRadio value={true}>{"Yes"}</AntdRadio>
                <AntdRadio value={false}>{"No"}</AntdRadio>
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
          <AntdForm.Item
            name={CBCS_OR_ELECTIVE_COURSE}
            rules={[
              {
                required: !isDraft,
                message: "Required Field",
              },
            ]}
          >
            <AntdRadio.Group>
              <AntdRadio value={true}>{"Yes"}</AntdRadio>
              <AntdRadio value={false}>{"No"}</AntdRadio>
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
                required: !isDraft,
                message: "Required Field",
              },
            ]}
            validateTrigger={["onBlur", "onChange"]}
          >
            <AntdSelect options={yearOfImplementationOptions} />
          </AntdForm.Item>
        </AntdCol>
        <AntdCol span={8}>
          <AntdForm.Item name={DOCUMENT} label={"Document"}>
            <AntdUpload
              beforeUpload={beforeUpload}
              accept=".pdf,.doc,.docx,.txt,"
              onChange={onFileChange}
              maxCount={1}
              itemRender={() => null}
            >
              <AntdButton icon={<UploadOutlined />}>Click to Upload</AntdButton>
            </AntdUpload>
            <AntdTypography.Text type="secondary" className="fs-3">
              Maximum upload file size: 5 MB
            </AntdTypography.Text>
            {customItemRender()}
          </AntdForm.Item>
        </AntdCol>
      </AntdRow>
    </>
  );
};

export default ProgramInfoModal;
