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
  AntdFlex,
  UploadChangeParam,
  UploadFile,
} from "@/core/AntdWrappers";

import translator from "@/i18n/translator";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import { clientIdExp } from "@/utils/constants/validateConstant";
import { DIPLOMA_KEY, FORM_KEYS, PROGRAM_STATUS, UG_KEY } from "../../constants";
import { ISelectOption } from "@/features/Settings/settings";

const {
  PROGRAM_NAME,
  PROGRAM_TYPE,
  EDUCATION_LEVEL,
  //FACULTY_OF_STUDY,
  //SUB_FACULTY_OF_STUDY,
  FY_ACADEMICS_APPLICABLE,
  BRANCH_TRANSFER_APPLICABLE,
  LABEL_STUDENYT_ENROLL_NO,
  BOARD_OF_STUDY_UID,
  BOS_PROGRAM_CODE,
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
  handleOnBosProgramCode: (event: { target: { value: string } }) => void;

  handleOnInstituteProgramCode?: (event: { target: { value: string } }) => void;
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
  BosListDropDown?: any;
  BosProgramListDropDown?: any;
  handleFetchBosProgramData?: (uid: string) => void; // Accept a uid string
  isDataFetched?: boolean;
  status: string | undefined;
}
const ProgramInfoModal: React.FC<IProgramInfoModal> = ({
  programTypesOptions,
  eduLevelOptions,
  // departmentOptions,
  // facultiesOptions,
  // subFacultiesOptions,
  // commencementYearOptions,
  // educationalUnitOptions,
  // parentProgramOptions,
  // yearOfImplementationOptions,
  handleOnProgramName,
  handleOnEducationlevelChange,
  // handleOnDepartmentChange,
  // handleOnCommencementYearChange,
  // handleOnParentChange,
  // handleOnManualProgramCode,
  handleOnBosProgramCode,
  // handleOnFacultyChange,
  // beforeUpload,
  // onFileChange,
  // facultyDisabled = false,
  // selectedBlunodeProgramCode,
  selectedEducationLevel,
  //selectedSubFacultyOfStudy,
  // customItemRender,
  // orgType,
  isDraft,
  isEditMode,
  isViewMode,
  // isDepartment,
  // handleCancelDocModalClick,
  // onConfirmDocumentDeleteClick,
  // isDeleteDocModalOpen,
  BosListDropDown,
  //BosProgramListDropDown,
  //handleFetchBosProgramData,
  isDataFetched,
  status,
}) => {
  const isFyAcademicsApplicable = selectedEducationLevel === UG_KEY;

  //To check if BranchTransferApplicable applicable or not
  const isBranchTransferApplicable = selectedEducationLevel === UG_KEY || selectedEducationLevel === DIPLOMA_KEY;

  const BosListDropDownData = BosListDropDown?.data?.board_of_studies_list?.map((item: any) => ({
    value: item.value,
    label: item.label,
  }));

  // const BosProgramListDropDownData = BosProgramListDropDown?.data?.program_list?.map((item: any) => ({
  //   value: item.value,
  //   label: item.label,
  // }));

  return (
    <AntdFlex vertical>
      {/* Program primary details */}
      <AntdFlex vertical gap={20}>
        <AntdTypography.Text className="fs-5 fw-medium">
          {translator("settings.program.programInfo.programPrimary")}
        </AntdTypography.Text>

        <AntdFlex vertical className="px-0.5">
          <AntdRow gutter={152}>
            <AntdCol span={8}>
              <CustomAsteriskMark value="BOS" />
              <AntdForm.Item
                required
                name={BOARD_OF_STUDY_UID}
                rules={[
                  {
                    required: !isDraft,
                    message: "Select BOS Field",
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect options={BosListDropDownData} />
                {/* onChange={handleOnParentChange} */}
                {/* onChange={handleFetchBosProgramData} */}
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
                <AntdInput
                  disabled={isViewMode || isDataFetched}
                  placeholder={translator("settings.program.programInfo.placeholder.programName")}
                  onBlur={handleOnProgramName}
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
                    required: !isDraft,
                    message: translator("settings.program.programInfo.message.programType"),
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect disabled={isEditMode || isViewMode || isDataFetched} options={programTypesOptions} />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              <CustomAsteriskMark value={translator("settings.program.programInfo.label.educationLevel")} />
              <AntdForm.Item
                required
                name={EDUCATION_LEVEL}
                rules={[
                  {
                    required: !isDraft,
                    message: translator("settings.program.programInfo.message.educationLevel"),
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect
                  disabled={isEditMode || isViewMode || isDataFetched}
                  options={eduLevelOptions}
                  onChange={handleOnEducationlevelChange}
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
                    required: !isDraft,
                    message: translator("settings.program.programInfo.message.enrollmentNumber"),
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdInput
                  disabled={isViewMode || isDataFetched} //isEditMode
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
            {/* <AntdCol span={8}>
              <CustomAsteriskMark value={translator("settings.program.programInfo.label.facultyOfStudy")} />
              <AntdForm.Item
                required
                name={FACULTY_OF_STUDY}
                rules={[
                  {
                    required: !isDraft,
                    message: translator("settings.program.programInfo.message.facultyOfStudy"),
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect
                  disabled={facultyDisabled || isEditMode || isViewMode}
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
                    required: !isDraft,
                    message: translator("settings.program.programInfo.message.subFacultyOfStudy"),
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect disabled={isEditMode || isViewMode || isDataFetched} options={subFacultiesOptions} />
              </AntdForm.Item>
            </AntdCol> */}

            <AntdCol span={8}>
              <CustomAsteriskMark
                value="BOS Program Code"
                isTooltip={true}
                toolipText="This is program code defined by university authority"
              />
              <AntdForm.Item
                className="mb-0"
                required
                name={BOS_PROGRAM_CODE}
                rules={[
                  {
                    required: !isDraft,
                    message: "Please Select Bos Program Code",
                  },
                  {
                    pattern: clientIdExp,
                    message: "BOS Program Should be 10 character alpha-numeric",
                  },
                ]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdInput
                  disabled={isEditMode || isViewMode}
                  placeholder="BOS Program Code"
                  onBlur={handleOnBosProgramCode}
                />
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
        </AntdFlex>
      </AntdFlex>

      <AntdDivider />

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
                <AntdRadio.Group disabled={isEditMode || isViewMode}>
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
                <AntdRadio.Group disabled={isEditMode || isViewMode}>
                  <AntdRadio value={true}>{translator("settings.program.programInfo.yes")}</AntdRadio>
                  <AntdRadio value={false}>{translator("settings.program.programInfo.no")}</AntdRadio>
                </AntdRadio.Group>
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
        </AntdFlex>

        <AntdDivider className="mt-0" />
      </AntdFlex>
    </AntdFlex>
  );
};

export default ProgramInfoModal;
