/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";

import {
  AntdCol,
  AntdDivider,
  AntdFlex,
  AntdForm,
  AntdInput,
  AntdRow,
  AntdSelect,
  AntdTypography,
  AntdInputNumber,
  AntdButton,
} from "@/core/AntdWrappers";
import { PlusOutlined } from "@/core/AntdIconsWrappers";

import { CustomTable } from "@/shared/CustomTable";
import CustomConfirmDeleteModal from "@/shared/CustomConfirmDeleteModal";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

import {
  IComponents,
  IProgramColumns,
  IProgramStructure,
  ITermTypeData,
} from "@/features/Settings/AcademicMasters/ProgramStructures/programStructure";
import translator from "@/i18n/translator";
import {
  termTypesColumns,
  validateClassDetails,
  yesOrNoSelectOptions,
} from "@/features/Settings/AcademicMasters/ProgramStructures/utils";
import { FORM_KEYS, YES } from "@/features/Settings/AcademicMasters/ProgramStructures/constants";

import "./style.scss";
import { programStructureNameRegx } from "@/utils/constants/validateConstant";
import ConfirmationModal from "@/shared/ConfirmationModal";

const {
  NAME,
  DURATION,
  NO_OF_CLASSES,
  ACADEMIC_PATTERN,
  ACADEMIC_EXAM_PATTERN,
  ADDITIONAL_INTERNSHIP_REQUIRED,
  ADDITIONAL_INTERNSHIP_DURATION,
  APPLY_PROMOTION_ALGO,
  INTERNSHIP_NO_OF_CREDITS,
  CLASS_DETAILS,
} = FORM_KEYS;

interface IProgramStructureModalBody {
  item?: IProgramStructure;
  formName: string;
  isDeleteSelected: boolean;
  form: any;
  selectedAction?: string;
  handleOnNameSubmit: () => void;
  handleOnSubmit: (values: IProgramStructure) => void;
  selectOptions: any;
  noOfClasses: string;
  components: IComponents;
  columns: IProgramColumns[];
  initialValues: IProgramStructure | undefined | any;
  handleOnAddTermType: () => void;
  handleOnDeleteTermType: () => void;
  termTypeDataSource: ITermTypeData[];
  isPromotionAlgoNo: boolean;
  handleOnNoClassesChange?: (value: number) => void;
  handleOnAcademicPatternChange?: (value: string) => void;
  handleOnAcademicAndExamPatternChange?: (value: string) => void;
  handleOnAdditionalMandatoryInternship?: (value: string) => void;
  isPromotionAlgoDisabled: boolean;
  isEditSelected: boolean;
  handleCancel: () => void;
  isConfirmationModalVisible: boolean;
  toggleConfirmationModal: () => void;
}

const ProgramStructureModalBody: React.FC<IProgramStructureModalBody> = ({
  item,
  formName,
  isDeleteSelected,
  form,
  handleOnNameSubmit,
  handleOnSubmit,
  selectOptions,
  noOfClasses,
  components,
  columns,
  initialValues,
  handleOnAddTermType,
  handleOnDeleteTermType,
  termTypeDataSource,
  isPromotionAlgoNo,
  handleOnNoClassesChange,
  handleOnAcademicPatternChange,
  handleOnAcademicAndExamPatternChange,
  handleOnAdditionalMandatoryInternship,
  isPromotionAlgoDisabled,
  isEditSelected,
  handleCancel,
  isConfirmationModalVisible,
  toggleConfirmationModal,
}) => {
  const additionalMandatoryInternshipRequired = AntdForm.useWatch(ADDITIONAL_INTERNSHIP_REQUIRED, form);

  //To conditionally render the internship details fields based on following condition
  const isAdditionalMandatoryInternshipRequired = additionalMandatoryInternshipRequired === YES;

  return (
    <>
      <AntdForm
        layout="vertical"
        initialValues={isEditSelected ? initialValues : {}}
        form={form}
        name={formName}
        onFinish={handleOnSubmit}
      >
        {isDeleteSelected ? (
          <CustomConfirmDeleteModal value={item?.name || ""} />
        ) : (
          <AntdFlex vertical={true}>
            {/* Primary information */}
            <AntdFlex vertical={true} gap={12}>
              <AntdTypography.Text className="fs-5 fw-medium">
                {translator("settings.academicMasters.programStructure.primaryInformation")}
              </AntdTypography.Text>
              <AntdRow gutter={152}>
                <AntdCol span={8}>
                  <CustomAsteriskMark
                    value={translator("settings.academicMasters.programStructure.programStructureName")}
                  />
                  <AntdForm.Item
                    required
                    name={NAME}
                    rules={[
                      {
                        required: true,
                        message: translator("settings.academicMasters.programStructure.programStructureNameRequired"),
                      },
                      {
                        pattern: programStructureNameRegx,
                        message: translator(
                          "settings.academicMasters.programStructure.programStructureNameAlphabetOnly",
                        ),
                      },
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
                      placeholder={translator("settings.academicMasters.programStructure.programStructureName")}
                      onBlur={handleOnNameSubmit}
                    />
                  </AntdForm.Item>
                </AntdCol>
                <AntdCol span={8}>
                  <CustomAsteriskMark value={translator("settings.academicMasters.programStructure.programDuration")} />
                  <AntdForm.Item
                    required
                    name={DURATION}
                    rules={[
                      {
                        required: true,
                        message: translator("settings.academicMasters.programStructure.programDurationRequired"),
                      },
                    ]}
                    validateTrigger={["onBlur", "onChange"]}
                  >
                    <AntdSelect
                      placeholder={translator("settings.academicMasters.programStructure.placeholders.programDuration")}
                      options={selectOptions?.program_durations}
                      allowClear
                    />
                  </AntdForm.Item>
                </AntdCol>
                <AntdCol span={8}>
                  <CustomAsteriskMark value={translator("settings.academicMasters.programStructure.noOfClasses")} />
                  <AntdForm.Item
                    required
                    name={NO_OF_CLASSES}
                    rules={[
                      {
                        required: true,
                        message: translator("settings.academicMasters.programStructure.noOfClassesRequired"),
                      },
                    ]}
                    validateTrigger={["onBlur", "onChange"]}
                  >
                    <AntdSelect
                      placeholder={translator("settings.academicMasters.programStructure.placeholders.noOfClasses")}
                      options={selectOptions?.no_of_classes}
                      onChange={handleOnNoClassesChange}
                    />
                  </AntdForm.Item>
                </AntdCol>
                <AntdCol span={8}>
                  <CustomAsteriskMark value={translator("settings.academicMasters.programStructure.academicPattern")} />
                  <AntdForm.Item
                    required
                    name={ACADEMIC_PATTERN}
                    rules={[
                      {
                        required: true,
                        message: translator("settings.academicMasters.programStructure.academicPatternRequired"),
                      },
                    ]}
                    validateTrigger={["onBlur", "onChange"]}
                  >
                    <AntdSelect
                      placeholder={translator("settings.academicMasters.programStructure.placeholders.academicPattern")}
                      options={selectOptions?.academic_patterns}
                      onChange={handleOnAcademicPatternChange}
                    />
                  </AntdForm.Item>
                </AntdCol>
                <AntdCol span={8}>
                  <CustomAsteriskMark
                    value={translator("settings.academicMasters.programStructure.academicAndExamPattern")}
                  />
                  <AntdForm.Item
                    required
                    name={ACADEMIC_EXAM_PATTERN}
                    rules={[
                      {
                        required: true,
                        message: translator("settings.academicMasters.programStructure.academicAndExamPatternRequired"),
                      },
                    ]}
                    validateTrigger={["onBlur", "onChange"]}
                  >
                    <AntdSelect
                      placeholder={translator(
                        "settings.academicMasters.programStructure.placeholders.academicAndExamPattern",
                      )}
                      options={selectOptions?.academic_exam_patterns}
                      onChange={handleOnAcademicAndExamPatternChange}
                    />
                  </AntdForm.Item>
                </AntdCol>
              </AntdRow>
            </AntdFlex>
            <AntdDivider />

            {/* Class Details */}
            {noOfClasses && (
              <AntdForm.Item name={CLASS_DETAILS} rules={[{ validator: validateClassDetails }]}>
                <AntdFlex vertical={true} gap={20}>
                  <AntdTypography.Text className="fs-5 fw-medium">
                    {translator("settings.academicMasters.programStructure.classDetails")}
                  </AntdTypography.Text>
                  <AntdRow>
                    <CustomTable
                      components={components}
                      rowClassName={() => "editable-row"}
                      dataSource={form.getFieldValue(CLASS_DETAILS)}
                      columns={columns}
                      isPagination={false}
                      className="table-with-footer class-details-table"
                    />
                  </AntdRow>
                </AntdFlex>
                <AntdDivider />
              </AntdForm.Item>
            )}

            {/* Internship Details */}
            <AntdFlex vertical={true} gap={12}>
              <AntdTypography.Text className="fs-5 fw-medium">
                {translator("settings.academicMasters.programStructure.internshipDetails")}
              </AntdTypography.Text>
              <AntdRow gutter={152}>
                <AntdCol span={8}>
                  <CustomAsteriskMark
                    value={translator("settings.academicMasters.programStructure.additionalMandatoryInternship")}
                  />
                  <AntdForm.Item
                    required
                    name={ADDITIONAL_INTERNSHIP_REQUIRED}
                    rules={[
                      {
                        required: true,
                        message: translator(
                          "settings.academicMasters.programStructure.additionalMandatoryInternshipRequired",
                        ),
                      },
                    ]}
                    validateTrigger={["onBlur", "onChange"]}
                  >
                    <AntdSelect
                      placeholder={translator(
                        "settings.academicMasters.programStructure.placeholders.additionalMandatoryInternship",
                      )}
                      options={yesOrNoSelectOptions}
                      onChange={handleOnAdditionalMandatoryInternship}
                    />
                  </AntdForm.Item>
                </AntdCol>
                <>
                  <AntdCol span={8}>
                    <CustomAsteriskMark
                      hidden={!isAdditionalMandatoryInternshipRequired}
                      value={translator("settings.academicMasters.programStructure.internshipDuration")}
                    />

                    <AntdForm.Item
                      hidden={!isAdditionalMandatoryInternshipRequired}
                      required
                      name={ADDITIONAL_INTERNSHIP_DURATION}
                      rules={[
                        {
                          required: isAdditionalMandatoryInternshipRequired,
                          message: translator("settings.academicMasters.programStructure.internshipDurationRequired"),
                        },
                      ]}
                      validateTrigger={["onBlur", "onChange"]}
                    >
                      <AntdSelect
                        placeholder={translator(
                          "settings.academicMasters.programStructure.placeholders.internshipDuration",
                        )}
                        options={selectOptions?.additional_mandatory_internship_durations}
                      />
                    </AntdForm.Item>
                  </AntdCol>
                  <AntdCol span={8}>
                    <AntdForm.Item
                      label={translator("settings.academicMasters.programStructure.noOfCredits")}
                      name={INTERNSHIP_NO_OF_CREDITS}
                      hidden={!isAdditionalMandatoryInternshipRequired}
                      rules={[
                        {
                          type: "number",
                          min: 1,
                          max: 999,
                          message: translator("settings.academicMasters.programStructure.noOfCreditsMinMax"),
                        },
                      ]}
                      validateTrigger={["onBlur", "onChange"]}
                    >
                      <AntdInputNumber
                        type="number"
                        min={1}
                        max={999}
                        controls={false}
                        className="wp100"
                        placeholder={translator("settings.academicMasters.programStructure.noOfCreditsPlaceholder")}
                        precision={2} // Allow 2 decimal places
                        step={0.01}
                      />
                    </AntdForm.Item>
                  </AntdCol>
                </>
              </AntdRow>
            </AntdFlex>
            <AntdDivider />

            {/* Promotion Algorithm and Term Types */}
            <AntdFlex vertical={true} gap={12}>
              <AntdTypography.Text className="fs-5 fw-medium">
                {translator("settings.academicMasters.programStructure.promotionAlgorithmAndTermTypes")}
              </AntdTypography.Text>

              <AntdRow gutter={152}>
                <AntdCol span={8}>
                  <CustomAsteriskMark
                    value={translator("settings.academicMasters.programStructure.promotionAlgorithmn")}
                  />
                  <AntdForm.Item
                    required
                    name={APPLY_PROMOTION_ALGO}
                    rules={[
                      {
                        required: true,
                        message: translator("settings.academicMasters.programStructure.promotionAlgorithmnRequired"),
                      },
                    ]}
                    validateTrigger={["onBlur", "onChange"]}
                  >
                    <AntdSelect
                      placeholder={translator(
                        "settings.academicMasters.programStructure.placeholders.promotionAlgorithmn",
                      )}
                      options={yesOrNoSelectOptions}
                      disabled={isPromotionAlgoDisabled}
                    />
                  </AntdForm.Item>
                </AntdCol>
              </AntdRow>
            </AntdFlex>
            <AntdRow gutter={152}>
              <AntdCol span={8}>
                <CustomTable
                  dataSource={termTypeDataSource}
                  columns={termTypesColumns(handleOnDeleteTermType)}
                  isPagination={false}
                  footer={() => (
                    <>
                      <AntdButton
                        disabled={!isPromotionAlgoNo}
                        onClick={handleOnAddTermType}
                        className="table-footer-btn mr-0.5 p-0.25 mt-0.25 text-light"
                      >
                        <PlusOutlined />
                      </AntdButton>
                      <AntdTypography.Text className="fs-3 table-footer-btn-text">
                        {translator("settings.academicMasters.programStructure.addProgram")}
                      </AntdTypography.Text>
                    </>
                  )}
                  className="rs-org-table-with-footer class-details-table"
                />
              </AntdCol>
            </AntdRow>
          </AntdFlex>
        )}
      </AntdForm>
      {isConfirmationModalVisible && (
        <ConfirmationModal
          isModalOpen={isConfirmationModalVisible}
          confirmationTitle={translator("settings.academicMasters.programStructure.confirmationTitle")}
          confirmationMsg={translator("settings.academicMasters.programStructure.confirmationMsg")}
          onConfirmOk={handleCancel}
          confirmationPrimaryText={translator("settings.academicMasters.programStructure.confirmationPrimaryText")}
          onConfirmCancel={toggleConfirmationModal} // Just close the confirmation modal on cancel
          confirmationCancelText={translator("settings.academicMasters.programStructure.confirmationCancelText")}
          isDanger={true}
          className="rs-org-modal rs-org-modal-sm"
          isDraftButton={true}
        />
      )}
    </>
  );
};

export default ProgramStructureModalBody;
