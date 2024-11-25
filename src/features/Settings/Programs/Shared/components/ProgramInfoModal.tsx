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
  UploadChangeParam,
  UploadFile,
  AntdTooltip,
} from "@/core/AntdWrappers";
import { InfoCircleOutlined, UploadOutlined } from "@/core/AntdIconsWrappers";
import { RadioChangeEvent } from "antd";

import translator from "@/i18n/translator";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import { clientIdExp, programCodeRegex } from "@/utils/constants/validateConstant";
import { DIPLOMA_KEY, FORM_KEYS, PROGRAM_STATUS, UG_KEY } from "../../constants";
import { UNIVERSITY } from "@/features/Settings/constants";
import { ISelectOption } from "@/features/Settings/settings";

import { themeConfig } from "@/ThemeConfig";
import CustomModal from "@/shared/CustomModal";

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
  IS_MAP_TO_BOS_PROGRAM,
  BOS_PROGRAM,
  //IS_MAP_TO_BOS_PROGRAM,
} = FORM_KEYS;

interface IProgramInfoModal {
  programTypesOptions?: ISelectOption[];
  departmentOptions?: ISelectOption[];
  eduLevelOptions?: ISelectOption[];
  facultiesOptions?: ISelectOption[];
  subFacultiesOptions?: ISelectOption[];
  commencementYearOptions?: ISelectOption[];
  parentProgramOptions?: ISelectOption[];
  educationalUnitOptions?: ISelectOption[];
  yearOfImplementationOptions?: ISelectOption[];
  handleOnProgramName: (event: { target: { value: string } }) => void;
  handleOnEducationlevelChange: () => void;
  handleOnDepartmentChange?: () => void;
  handleOnCommencementYearChange: () => void;
  handleOnManualProgramCode: (event: { target: { value: string } }) => void;
  handleOnInstituteProgramCode: (event: { target: { value: string } }) => void;
  handleOnParentChange: (value: string) => void;
  handleOnFacultyChange?: (value: string) => void;
  beforeUpload: (file: File) => void;
  onFileChange: (info: UploadChangeParam<UploadFile<File>>) => void;
  facultyDisabled?: boolean;
  orgType: string;
  selectedBlunodeProgramCode: boolean;
  selectedEducationLevel: string;
  selectedSubFacultyOfStudy: string;
  customItemRender: () => JSX.Element;
  isDraft: boolean | undefined;
  isEditMode: boolean;
  isViewMode: boolean;
  isDepartment: boolean;
  handleDeleteFile?: (filePath: string, documentUid: string) => void;
  onConfirmDocumentDeleteClick?: () => void;
  handleCancelDocModalClick?: () => void;
  isDeleteDocModalOpen?: boolean;
  status: string | undefined;
  handleBlunodeProgramChanged: () => void;
  selectedDocument: any;
  selectedIsMapToBosProgram?: any;
  selectedBosProgram?: any;
  bosProgramOptions?: ISelectOption[];
  isCBCSCheck: boolean;
  form: any;
}
const ProgramInfoModal: React.FC<IProgramInfoModal> = ({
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
  handleOnFacultyChange,
  beforeUpload,
  onFileChange,
  facultyDisabled = false,
  selectedBlunodeProgramCode,
  selectedEducationLevel,
  //selectedSubFacultyOfStudy,
  customItemRender,
  orgType,
  isDraft,
  isEditMode,
  isViewMode,
  isDepartment,
  handleCancelDocModalClick,
  onConfirmDocumentDeleteClick,
  isDeleteDocModalOpen,
  handleOnInstituteProgramCode,
  status,
  handleBlunodeProgramChanged,
  selectedDocument,
  selectedIsMapToBosProgram,
  selectedBosProgram,
  bosProgramOptions,
  isCBCSCheck,
  form,
}) => {
  //To check if FyAcademicsApplicable applicable or not
  const isFyAcademicsApplicable = selectedEducationLevel === UG_KEY;
  //&& selectedSubFacultyOfStudy === ENGG_KEY; Removed conditon as per suggestion

  //To check if BranchTransferApplicable applicable or not
  const isBranchTransferApplicable = selectedEducationLevel === UG_KEY || selectedEducationLevel === DIPLOMA_KEY;
  // && selectedSubFacultyOfStudy === ENGG_KEY;

  //To check if orgType is University
  const isUniversity = orgType === UNIVERSITY;

  //To check if IS_MAP_TO_BOS_PROGRAM is true and BOS_PROGRAM selected

  const isMappedWithBosProgram = selectedIsMapToBosProgram == true && selectedBosProgram !== "";

  const EXCLUDED_FIELDS = [EDUCATIONAL_UNIT, PROGRAM_NAME, EDUCATION_LEVEL];

  const handleRadioChange = (e: RadioChangeEvent) => {
    const selectedValue = e.target.value;

    if (selectedValue === "no") {
      // Get current form values
      const currentValues = form.getFieldsValue();

      // Get all fields except the excluded ones
      const fieldsToReset = Object.keys(currentValues).filter((key) => !EXCLUDED_FIELDS.includes(key));

      // Reset only the fields to be cleared
      form.resetFields(fieldsToReset);
    }
  };

  return (
    <AntdFlex vertical>
      {/* Program primary details */}
      <AntdFlex vertical gap={20}>
        <AntdTypography.Text className="fs-5 fw-medium">
          {translator("settings.program.programInfo.programPrimary")}
        </AntdTypography.Text>

        <AntdFlex vertical className="px-0.5">
          <AntdRow gutter={152}>
            <AntdCol span={8} style={{ display: isUniversity ? "block" : "none" }}>
              <CustomAsteriskMark
                value={translator("settings.program.programInfo.label.educationalUnit")}
                hidden={!isUniversity}
              />
              <AntdForm.Item
                hidden={!isUniversity}
                required
                name={EDUCATIONAL_UNIT}
                rules={[
                  {
                    required: isUniversity && !isViewMode,
                    message: translator("settings.program.programInfo.message.educationalUnit"),
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect disabled={isViewMode} options={educationalUnitOptions} />
              </AntdForm.Item>
            </AntdCol>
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
                  // Kept this commented for future use
                  // {
                  //   pattern: nameRegx,
                  //   message: translator("settings.academicMasters.programStructure.programStructureNameAlphabetOnly"),
                  // },
                  {
                    min: 2,
                    message: translator("settings.academicMasters.programStructure.nameErrorMin"),
                  },
                  {
                    max: 40,
                    message: translator("settings.academicMasters.programStructure.nameErrorMax"),
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdInput
                  disabled={isViewMode}
                  placeholder={translator("settings.program.programInfo.placeholder.programName")}
                  onBlur={handleOnProgramName}
                />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              <CustomAsteriskMark value={translator("settings.program.programInfo.label.educationLevel")} />
              <AntdForm.Item
                required
                name={EDUCATION_LEVEL}
                rules={[
                  {
                    required: !isDraft && !isViewMode,
                    message: translator("settings.program.programInfo.message.educationLevel"),
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect
                  disabled={isEditMode || isViewMode}
                  options={eduLevelOptions}
                  onChange={handleOnEducationlevelChange}
                />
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
                    required: isDepartment && !isDraft && !isViewMode,
                    message: translator("settings.program.programInfo.message.department"),
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect
                  disabled={isEditMode || isViewMode}
                  options={departmentOptions}
                  onChange={handleOnDepartmentChange}
                />
              </AntdForm.Item>
            </AntdCol>
            {/* For Univwersity related things we are adding Map to bos program radio button  */}
            <AntdCol span={8} style={{ display: isUniversity ? "block" : "none" }}>
              <CustomAsteriskMark
                value={translator("settings.program.programInfo.label.mapToBosRadio")}
                textClassName="fs-3 form-label-text mb-0"
                hidden={!isUniversity}
              />
              <AntdForm.Item
                name={IS_MAP_TO_BOS_PROGRAM}
                rules={[
                  {
                    required: !isDraft && !isViewMode && isUniversity,
                    message: translator("settings.program.programInfo.message.mapToBosProgram"),
                  },
                ]}
                hidden={!isUniversity}
              >
                <AntdRadio.Group
                  disabled={isEditMode || isViewMode}
                  onChange={handleRadioChange} // Directly pass the function here
                >
                  <AntdRadio value={true} className="fw-bold">
                    {translator("settings.program.programInfo.yes")}
                  </AntdRadio>
                  <AntdRadio value={false} className="fw-bold">
                    {translator("settings.program.programInfo.no")}
                  </AntdRadio>
                </AntdRadio.Group>
              </AntdForm.Item>
            </AntdCol>

            <AntdCol span={8}>
              <CustomAsteriskMark
                value={translator("settings.program.programInfo.label.selectBosProgram")}
                hidden={selectedIsMapToBosProgram !== true || isDraft}
              />
              <AntdForm.Item
                hidden={selectedIsMapToBosProgram !== true || isDraft}
                required={isMappedWithBosProgram}
                name={BOS_PROGRAM}
                rules={[
                  {
                    required: isUniversity && !isViewMode && selectedBlunodeProgramCode === true,
                    message: translator("settings.program.programInfo.message.bosProgram"),
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect disabled={isViewMode} options={bosProgramOptions} />
              </AntdForm.Item>
            </AntdCol>

            {/* To DO :- Keeping commenting code for future reference */}
            {/* <AntdCol span={8}>
              <CustomAsteriskMark value={translator("settings.program.programInfo.label.programType")} />
              <AntdForm.Item
                required
                name={PROGRAM_TYPE}
                rules={[
                  {
                    required: !isDraft && !isViewMode,
                    message: translator("settings.program.programInfo.message.programType"),
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect
                  disabled={isEditMode || isViewMode}
                  options={programTypesOptions}
                  placeholder={translator("settings.program.programInfo.label.programType")}
                />
              </AntdForm.Item>
            </AntdCol>
            {/* For Univwersity related things we are adding Map to bos program radio button  */}
            {isUniversity && (
              <AntdCol span={8}>
                <CustomAsteriskMark
                  value={translator("settings.program.programInfo.label.mapToBosRadio")}
                  textClassName="fs-3 form-label-text mb-0"
                />
                <AntdForm.Item
                  name={IS_MAP_TO_BOS_PROGRAM}
                  rules={[
                    {
                      required: !isDraft && !isViewMode && isUniversity,
                      message: translator("settings.program.programInfo.message.mapToBosProgram"),
                    },
                  ]}
                >
                  <AntdRadio.Group
                    disabled={isEditMode || isViewMode}
                    onChange={handleRadioChange} // Directly pass the function here
                  >
                    <AntdRadio value={true} className="fw-bold">
                      {translator("settings.program.programInfo.yes")}
                    </AntdRadio>
                    <AntdRadio value={false} className="fw-bold">
                      {translator("settings.program.programInfo.no")}
                    </AntdRadio>
                  </AntdRadio.Group>
                </AntdForm.Item>
              </AntdCol>
            )}

            {selectedIsMapToBosProgram === true && isUniversity && (
              <AntdCol span={8}>
                <CustomAsteriskMark value={translator("settings.program.programInfo.label.selectBosProgram")} />
                <AntdForm.Item
                  required={isMappedWithBosProgram}
                  name={BOS_PROGRAM}
                  rules={[
                    {
                      required: isUniversity && !isViewMode && selectedBlunodeProgramCode === true,
                      message: translator("settings.program.programInfo.message.bosProgram"),
                    },
                  ]}
                  validateTrigger={["onBlur", "onChange"]}
                >
                  <AntdSelect disabled={isEditMode || isViewMode} options={bosProgramOptions} />
                </AntdForm.Item>
              </AntdCol>
            )}
            <AntdCol span={8}>
              <CustomAsteriskMark value={translator("settings.program.programInfo.label.commencementYear")} />
              <AntdForm.Item
                required
                name={COMMENCEMENT_YEAR}
                rules={[
                  {
                    required: !isDraft && !isViewMode,
                    message: translator("settings.program.programInfo.message.commencementYear"),
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect
                  disabled={isEditMode || isViewMode}
                  options={commencementYearOptions}
                  onChange={handleOnCommencementYearChange}
                />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              <CustomAsteriskMark
                value={translator("settings.program.programInfo.label.enrollmentNumber")}
                isTooltip={true}
                toolipText={translator("settings.program.programInfo.enrollmentNumber")}
              />
              <AntdForm.Item
                className="mb-0"
                required
                name={LABEL_STUDENYT_ENROLL_NO}
                rules={[
                  {
                    required: !isDraft && !isViewMode,
                    message: translator("settings.program.programInfo.message.enrollmentNumber"),
                  },
                  // {
                  //   pattern: clientIdExp,
                  //   message: translator("settings.program.programInfo.message.enrollmentAlphanumeric"),
                  // },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdInput
                  disabled={isViewMode || isMappedWithBosProgram} //isEditMode
                  placeholder={translator("settings.program.programInfo.placeholder.enrollmentNumber")}
                />
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
        </AntdFlex>
      </AntdFlex>
      <AntdDivider />

      {/* Parent program, Faculty and code details */}
      <AntdFlex vertical gap={20}>
        <AntdTypography.Text className="fs-5 fw-medium">
          {translator("settings.program.programInfo.parentProgramfacultyTitle")}
        </AntdTypography.Text>

        <AntdFlex vertical className="px-0.5">
          <AntdRow gutter={152}>
            <AntdCol span={8}>
              <CustomAsteriskMark
                value={translator("settings.program.programInfo.label.parentProgram")}
                isTooltip={true}
                toolipText={translator("settings.program.programInfo.parentProgram")}
              />
              <AntdForm.Item
                required
                name={MAP_TO_PARENT_PROGRAM}
                rules={[
                  {
                    required: !isDraft && !isViewMode,
                    message: translator("settings.program.programInfo.message.parentProgram"),
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect
                  disabled={isEditMode || isViewMode}
                  options={parentProgramOptions}
                  onChange={handleOnParentChange}
                />
              </AntdForm.Item>
            </AntdCol>

            <AntdCol span={8}>
              <CustomAsteriskMark value={translator("settings.program.programInfo.label.facultyOfStudy")} />
              <AntdForm.Item
                required
                name={FACULTY_OF_STUDY}
                rules={[
                  {
                    required: !isDraft && !isViewMode,
                    message: translator("settings.program.programInfo.message.facultyOfStudy"),
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect
                  disabled={facultyDisabled || isEditMode || isViewMode || isMappedWithBosProgram}
                  options={facultiesOptions}
                  onChange={handleOnFacultyChange}
                />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              <CustomAsteriskMark value={translator("settings.program.programInfo.label.subFacultyOfStudy")} />
              <AntdForm.Item
                required
                name={SUB_FACULTY_OF_STUDY}
                rules={[
                  {
                    required: !isDraft && !isViewMode && !isMappedWithBosProgram,
                    message: translator("settings.program.programInfo.message.subFacultyOfStudy"),
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect
                  disabled={isEditMode || isViewMode || isMappedWithBosProgram}
                  options={subFacultiesOptions}
                />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              <AntdForm.Item
                label={
                  <span>
                    {translator("settings.program.programInfo.label.instituteProgramCode")}
                    <AntdTooltip
                      placement="right"
                      title={translator("settings.program.programInfo.instituteProgramCode")}
                    >
                      <InfoCircleOutlined
                        className="mb-0.5"
                        style={{ color: themeConfig.token.secondaryGrey, marginLeft: 8 }}
                      />
                    </AntdTooltip>
                  </span>
                }
                name={INSTITUTE_PROGRAM_CODE}
                rules={[
                  {
                    pattern: clientIdExp,
                    message: translator("settings.program.programInfo.message.instituteProgramCodeAlphanumeric"),
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdInput
                  disabled={isViewMode || isMappedWithBosProgram}
                  placeholder={translator("settings.program.programInfo.placeholder.instituteProgramCode")}
                  onBlur={handleOnInstituteProgramCode}
                />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              <CustomAsteriskMark value={translator("settings.program.programInfo.label.programType")} />
              <AntdForm.Item
                required
                name={PROGRAM_TYPE}
                rules={[
                  {
                    required: !isDraft && !isViewMode,
                    message: translator("settings.program.programInfo.message.programType"),
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect
                  disabled={isEditMode || isViewMode || isMappedWithBosProgram}
                  options={programTypesOptions}
                  placeholder={translator("settings.program.programInfo.label.programType")}
                />
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
          <AntdRow gutter={152}>
            <AntdCol span={8}>
              <CustomAsteriskMark
                value={translator("settings.program.programInfo.label.blunodeProgramCode")}
                textClassName="fs-3 form-label-text mb-0"
              />
              <AntdForm.Item
                name={IS_BLUNODE_PROGRAM_CODE}
                rules={[
                  {
                    required: !isDraft && !isViewMode && !isMappedWithBosProgram,
                    message: translator("settings.program.programInfo.message.blunodeProgramCode"),
                  },
                ]}
              >
                <AntdRadio.Group
                  disabled={isEditMode || isViewMode || isMappedWithBosProgram}
                  onChange={() => {
                    handleBlunodeProgramChanged();
                  }}
                >
                  <AntdFlex align="center">
                    <AntdRadio value={true} className="fw-bold">
                      {translator("settings.program.programInfo.newSystemGenerated")}
                    </AntdRadio>
                    <AntdRadio value={false} className="fw-bold">
                      {translator("settings.program.programInfo.newEnterManually")}
                    </AntdRadio>
                  </AntdFlex>
                </AntdRadio.Group>
              </AntdForm.Item>
            </AntdCol>

            <AntdCol span={8}>
              <AntdForm.Item
                hidden={selectedBlunodeProgramCode !== false || isDraft}
                name={BLUNODE_PROGRAM_CODE}
                rules={[
                  {
                    required:
                      !isDraft && !isMappedWithBosProgram && !isViewMode && selectedBlunodeProgramCode === false,
                    message: translator("settings.program.programInfo.message.blunodeProgramCodeInput"),
                  },
                  {
                    validator(_, value) {
                      if (selectedBlunodeProgramCode === false && value && !programCodeRegex.test(value)) {
                        return Promise.reject(
                          new Error(translator("settings.program.programInfo.message.blunodeProgramCodeRegex")),
                        );
                      }
                      return Promise.resolve();
                    },
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdInput
                  className="mt-1.5"
                  disabled={isEditMode || isViewMode || isMappedWithBosProgram}
                  placeholder={translator("settings.program.programInfo.placeholder.programCode")}
                  onBlur={handleOnManualProgramCode}
                />
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
        </AntdFlex>
      </AntdFlex>
      <AntdDivider className="mt-0" />

      {/* Applicability Details */}
      <AntdFlex
        vertical
        gap={20}
        style={{ display: isFyAcademicsApplicable || isBranchTransferApplicable ? "flex" : "none" }}
      >
        <AntdTypography.Text className="fs-5 fw-medium">
          {translator("settings.program.programInfo.applicabilitydetails")}
        </AntdTypography.Text>
        <AntdFlex vertical className="px-0.5">
          <AntdRow gutter={152}>
            <AntdCol span={8} style={{ display: isFyAcademicsApplicable ? "flex" : "none" }} className="flex-column">
              <CustomAsteriskMark
                value={translator("settings.program.programInfo.label.firstYearDepartmentApplicable")}
                hidden={!isFyAcademicsApplicable}
                textClassName="fs-3 form-label-text mb-0"
              />
              <AntdForm.Item
                hidden={!isFyAcademicsApplicable}
                name={FY_ACADEMICS_APPLICABLE}
                rules={[
                  {
                    required: isFyAcademicsApplicable && !isDraft && !isViewMode && status === PROGRAM_STATUS.ACTIVE,
                    message: translator("settings.program.programInfo.message.firstYearDepartmentApplicable"),
                  },
                ]}
              >
                <AntdRadio.Group disabled={isEditMode || isViewMode || isMappedWithBosProgram}>
                  <AntdRadio value={true}>{translator("settings.program.programInfo.yes")}</AntdRadio>
                  <AntdRadio value={false}>{translator("settings.program.programInfo.no")}</AntdRadio>
                </AntdRadio.Group>
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8} style={{ display: isBranchTransferApplicable ? "flex" : "none" }} className="flex-column">
              <CustomAsteriskMark
                value={translator("settings.program.programInfo.label.branchTransferApplicable")}
                hidden={!isBranchTransferApplicable}
                textClassName="fs-3 form-label-text mb-0"
              />
              <AntdForm.Item
                hidden={!isBranchTransferApplicable}
                name={BRANCH_TRANSFER_APPLICABLE}
                rules={[
                  {
                    required: isBranchTransferApplicable && !isDraft && !isViewMode && status === PROGRAM_STATUS.ACTIVE,
                    message: translator("settings.program.programInfo.message.branchTransferApplicable"),
                  },
                ]}
              >
                <AntdRadio.Group disabled={isEditMode || isViewMode || isMappedWithBosProgram}>
                  <AntdRadio value={true}>{translator("settings.program.programInfo.yes")}</AntdRadio>
                  <AntdRadio value={false}>{translator("settings.program.programInfo.no")}</AntdRadio>
                </AntdRadio.Group>
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
        </AntdFlex>

        <AntdDivider className="mt-0" />
      </AntdFlex>

      {/* Implementation of CBCS/ Elective Course Details */}
      <AntdFlex vertical gap={20}>
        <AntdTypography.Text className="fs-5 fw-medium">
          {translator("settings.program.programInfo.cbcsElectiveSystem")}
        </AntdTypography.Text>

        <AntdFlex vertical className="px-0.5">
          <AntdRow gutter={152}>
            <AntdCol span={8}>
              <CustomAsteriskMark
                value={translator("settings.program.programInfo.label.cbcsElectiveSystem")}
                textClassName="fs-3 form-label-text mb-0"
              />
              <AntdForm.Item
                name={CBCS_OR_ELECTIVE_COURSE}
                rules={[
                  {
                    required: !isDraft && !isViewMode,
                    message: translator("settings.program.programInfo.message.cbcsElectiveSystem"),
                  },
                ]}
              >
                <AntdRadio.Group disabled={isViewMode}>
                  <AntdRadio value={true}>{translator("settings.program.programInfo.yes")}</AntdRadio>
                  <AntdRadio value={false}>{translator("settings.program.programInfo.no")}</AntdRadio>
                </AntdRadio.Group>
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              <CustomAsteriskMark
                value={translator("settings.program.programInfo.label.yearOfImplementation")}
                hidden={!isCBCSCheck}
              />
              <AntdForm.Item
                required
                name={YEAR_OF_IMPLEMENTATION}
                rules={[
                  {
                    required: !isDraft && !isViewMode && isCBCSCheck,
                    message: translator("settings.program.programInfo.message.yearOfImplementation"),
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
                hidden={!isCBCSCheck}
              >
                <AntdSelect disabled={isViewMode} options={yearOfImplementationOptions} />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              <AntdForm.Item
                name={DOCUMENT}
                label={translator("settings.program.programInfo.label.documentUpload")}
                hidden={!isCBCSCheck}
              >
                <AntdUpload
                  disabled={isViewMode}
                  beforeUpload={beforeUpload}
                  accept=".pdf,.doc,.docx,.txt,"
                  onChange={onFileChange}
                  fileList={selectedDocument}
                  multiple
                  itemRender={() => null}
                >
                  <AntdButton icon={<UploadOutlined />} disabled={isViewMode}>
                    {translator("settings.program.programInfo.button.uploadBtn")}
                  </AntdButton>
                </AntdUpload>
                <AntdTypography.Text type="secondary" className="fs-3">
                  {translator("visiosnAndMission.universityOrInstitue.maximunupload")}{" "}
                </AntdTypography.Text>
                {customItemRender()}
              </AntdForm.Item>
            </AntdCol>
            {isDeleteDocModalOpen && (
              <CustomModal
                title={translator("documents.deleteModalTitle")}
                isOpen={isDeleteDocModalOpen}
                closable={false}
                footer={null}
                width={700}
                primaryButtonText={translator("documents.delete")}
                cancelText={translator("documents.cancel")}
                handlePrimaryButtonClick={onConfirmDocumentDeleteClick}
                handleOnCancel={handleCancelDocModalClick}
                isDanger={true}
                className="rs-org-modal rs-org-modal-sm"
              >
                {translator("documents.deleteModalContent")}
              </CustomModal>
            )}
          </AntdRow>
        </AntdFlex>
      </AntdFlex>
    </AntdFlex>
  );
};

export default ProgramInfoModal;
