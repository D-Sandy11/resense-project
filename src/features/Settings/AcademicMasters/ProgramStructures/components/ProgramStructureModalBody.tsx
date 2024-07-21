/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect } from "react";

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
  IClassDetailData,
  IComponents,
  IProgramColumns,
  IProgramStructure,
  ITermTypeData,
} from "@/features/Settings/AcademicMasters/ProgramStructures/programStructure";
import translator from "@/i18n/translator";
import { termTypesColumns, yesOrNoSelectOptions } from "@/features/Settings/AcademicMasters/ProgramStructures/utils";
import { DIFFERENT, FORM_KEYS, NO, SAME, YES } from "@/features/Settings/AcademicMasters/ProgramStructures/constants";

import "./style.scss";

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
  dataSource: IClassDetailData[];
  columns: IProgramColumns[];
  initialValues: IProgramStructure | undefined | any;
  handleOnAddTermType: () => void;
  handleOnDeleteTermType: () => void;
  termTypeDataSource: ITermTypeData[];
  isPromotionAlgoNo: boolean;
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
  dataSource,
  columns,
  initialValues,
  handleOnAddTermType,
  handleOnDeleteTermType,
  termTypeDataSource,
  isPromotionAlgoNo,
}) => {
  const hasLongDurationClass = dataSource.some((classItem) => Number(classItem.class_duration) > 1);

  const academicAndExamPattern = AntdForm.useWatch(ACADEMIC_EXAM_PATTERN, form);
  const additionalMandatoryInternshipRequired = AntdForm.useWatch(ADDITIONAL_INTERNSHIP_REQUIRED, form);

  const isAdditionalMandatoryInternshipRequired = additionalMandatoryInternshipRequired === YES;
  const isAcademicAndExamPatternDifferent = academicAndExamPattern === DIFFERENT;
  const isAcademicExamPatternSameAndClassDurationLong = hasLongDurationClass && academicAndExamPattern === SAME;

  //To set values for promotion algorithm based on academicAndExamPattern
  useEffect(() => {
    if (isAcademicAndExamPatternDifferent || isAcademicExamPatternSameAndClassDurationLong) {
      form.setFieldValue(APPLY_PROMOTION_ALGO, NO);
    }
  }, [academicAndExamPattern, hasLongDurationClass]);

  //To clear data selected in following fields when additionalMandatoryInternshipRequired is NO
  useEffect(() => {
    if (additionalMandatoryInternshipRequired === NO) {
      form.resetFields([INTERNSHIP_NO_OF_CREDITS, ADDITIONAL_INTERNSHIP_DURATION]);
    }
  }, [additionalMandatoryInternshipRequired]);

  return (
    <AntdForm layout="vertical" initialValues={initialValues} form={form} name={formName} onFinish={handleOnSubmit}>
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
                  <AntdSelect options={selectOptions?.program_durations} />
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
                  <AntdSelect options={selectOptions?.no_of_classes} />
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
                  <AntdSelect options={selectOptions?.academic_patterns} />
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
                  <AntdSelect options={selectOptions?.academic_exam_patterns} />
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
          </AntdFlex>
          <AntdDivider />

          {/* Class Details */}
          {noOfClasses && (
            <>
              <AntdFlex vertical={true} gap={20}>
                <AntdTypography.Text className="fs-5 fw-medium">
                  {translator("settings.academicMasters.programStructure.classDetails")}
                </AntdTypography.Text>
                <AntdRow>
                  <CustomTable
                    components={components}
                    rowClassName={() => "editable-row"}
                    dataSource={dataSource}
                    columns={columns}
                    isPagination={false}
                    className="table-with-footer class-details-table"
                  />
                </AntdRow>
              </AntdFlex>
              <AntdDivider />
            </>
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
                  <AntdSelect options={yesOrNoSelectOptions} />
                </AntdForm.Item>
              </AntdCol>
              {isAdditionalMandatoryInternshipRequired && (
                <>
                  <AntdCol span={8}>
                    <CustomAsteriskMark
                      value={translator("settings.academicMasters.programStructure.internshipDuration")}
                    />
                    <AntdForm.Item
                      required
                      name={ADDITIONAL_INTERNSHIP_DURATION}
                      rules={[
                        {
                          required: true,
                          message: translator("settings.academicMasters.programStructure.internshipDurationRequired"),
                        },
                      ]}
                      validateTrigger={["onBlur", "onChange"]}
                    >
                      <AntdSelect options={selectOptions?.additional_mandatory_internship_durations} />
                    </AntdForm.Item>
                  </AntdCol>
                  <AntdCol span={8}>
                    <AntdForm.Item
                      label={translator("settings.academicMasters.programStructure.noOfCredits")}
                      name={INTERNSHIP_NO_OF_CREDITS}
                      rules={[
                        {
                          type: "number",
                          min: 0,
                          max: 99,
                          message: translator("settings.academicMasters.programStructure.noOfCreditsMinMax"),
                        },
                      ]}
                      validateTrigger={["onBlur", "onChange"]}
                    >
                      <AntdInputNumber
                        type="number"
                        controls={false}
                        className="wp100"
                        placeholder={translator("settings.academicMasters.programStructure.noOfCreditsPlaceholder")}
                      />
                    </AntdForm.Item>
                  </AntdCol>
                </>
              )}
            </AntdRow>
          </AntdFlex>
          <AntdDivider />

          {/* Promotion Algorithm and Term Types */}
          <AntdFlex vertical={true} gap={12}>
            <AntdTypography.Text className="fs-5 fw-medium">
              {translator("settings.academicMasters.programStructure.promotionAlgorithmAndTermTypes")}
            </AntdTypography.Text>
          </AntdFlex>
          <AntdRow gutter={152}>
            <AntdCol span={8}>
              <CustomAsteriskMark value={translator("settings.academicMasters.programStructure.promotionAlgorithmn")} />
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
                  disabled={isAcademicAndExamPatternDifferent || isAcademicExamPatternSameAndClassDurationLong}
                  options={yesOrNoSelectOptions}
                />
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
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
                      className="table-footer-btn px-0.25 py-0 mr-0.5 text-light"
                    >
                      <PlusOutlined />
                    </AntdButton>
                    <AntdTypography.Text className="fs-3 table-footer-btn-text">
                      {translator("settings.academicMasters.programStructure.addTermType")}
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
  );
};

export default ProgramStructureModalBody;
