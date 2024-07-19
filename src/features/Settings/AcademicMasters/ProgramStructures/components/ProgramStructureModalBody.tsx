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
  AntdTooltip,
  AntdTypography,
  AntdInputNumber,
} from "@/core/AntdWrappers";
import { InfoCircleOutlined, MinusCircleOutlined, PlusCircleOutlined } from "@/core/AntdIconsWrappers";

import { CustomTable } from "@/shared/CustomTable";
import CustomConfirmDeleteModal from "@/shared/CustomConfirmDeleteModal";

import {
  IClassDetailData,
  IComponents,
  IProgramColumns,
  IProgramStructure,
} from "@/features/Settings/AcademicMasters/ProgramStructures/programStructure";
import translator from "@/i18n/translator";
import { yesOrNoSelectOptions } from "@/features/Settings/AcademicMasters/ProgramStructures/utils";
import { DIFFERENT, YES } from "@/features/Settings/AcademicMasters/ProgramStructures/constants";

import { themeConfig } from "@/ThemeConfig";

import "./style.scss";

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
}) => {
  const promotionAlgo = AntdForm.useWatch("apply_promotion_algo", form);
  const academicAndExamPattern = AntdForm.useWatch("academic_exam_pattern", form);
  const additionalMandatoryInternshipRequired = AntdForm.useWatch("additional_internship_required", form);

  const isPromotionAlgoYes = promotionAlgo === YES;
  const isAdditionalMandatoryInternshipRequired = additionalMandatoryInternshipRequired === YES;
  const isAcademicAndExamPatternDifferent = academicAndExamPattern === DIFFERENT;

  //To handle label of Term Type
  const termTypeLable = () => (
    <AntdTooltip placement="right" title={translator("settings.academicMasters.programStructure.termTypeTooltip")}>
      <AntdFlex gap={5}>
        {translator("settings.academicMasters.programStructure.termType")}
        <InfoCircleOutlined style={{ color: themeConfig.token.secondaryGrey }} />
      </AntdFlex>
    </AntdTooltip>
  );

  //To set values for promotion algorithm based on academicAndExamPattern
  useEffect(() => {
    if (isAcademicAndExamPatternDifferent) {
      form.setFieldValue("apply_promotion_algo", "no");
    }
  }, [academicAndExamPattern]);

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
                <AntdForm.Item
                  required
                  name="name"
                  label={translator("settings.academicMasters.programStructure.programStructureName")}
                  rules={[{ required: true }]}
                  validateTrigger={["onBlur", "onChange"]}
                >
                  <AntdInput
                    placeholder={translator("settings.academicMasters.programStructure.programStructureName")}
                    onBlur={handleOnNameSubmit}
                  />
                </AntdForm.Item>
              </AntdCol>
              <AntdCol span={8}>
                <AntdForm.Item
                  required
                  label={translator("settings.academicMasters.programStructure.programDuration")}
                  name="duration"
                  rules={[{ required: true }]}
                  validateTrigger={["onBlur", "onChange"]}
                >
                  <AntdSelect options={selectOptions?.program_durations} />
                </AntdForm.Item>
              </AntdCol>
              <AntdCol span={8}>
                <AntdForm.Item
                  required
                  label={translator("settings.academicMasters.programStructure.noOfClasses")}
                  name="no_of_classes"
                  rules={[{ required: true }]}
                  validateTrigger={["onBlur", "onChange"]}
                >
                  <AntdSelect options={selectOptions?.no_of_classes} />
                </AntdForm.Item>
              </AntdCol>
              <AntdCol span={8}>
                <AntdForm.Item
                  required
                  label={translator("settings.academicMasters.programStructure.academicPattern")}
                  name="academic_pattern"
                  rules={[{ required: true }]}
                  validateTrigger={["onBlur", "onChange"]}
                >
                  <AntdSelect options={selectOptions?.academic_patterns} />
                </AntdForm.Item>
              </AntdCol>
              <AntdCol span={8}>
                <AntdForm.Item
                  required
                  label={translator("settings.academicMasters.programStructure.academicAndExamPattern")}
                  name="academic_exam_pattern"
                  rules={[{ required: true }]}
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
                <AntdForm.Item
                  required
                  label={translator("settings.academicMasters.programStructure.additionalMandatoryInternship")}
                  name="additional_internship_required"
                  rules={[{ required: true }]}
                  validateTrigger={["onBlur", "onChange"]}
                >
                  <AntdSelect options={yesOrNoSelectOptions} />
                </AntdForm.Item>
              </AntdCol>
              {isAdditionalMandatoryInternshipRequired && (
                <>
                  <AntdCol span={8}>
                    <AntdForm.Item
                      required
                      label={translator("settings.academicMasters.programStructure.internshipDuration")}
                      name="additional_internship_duration"
                      rules={[{ required: true }]}
                      validateTrigger={["onBlur", "onChange"]}
                    >
                      <AntdSelect options={selectOptions?.additional_mandatory_internship_durations} />
                    </AntdForm.Item>
                  </AntdCol>
                  <AntdCol span={8}>
                    <AntdForm.Item
                      label={translator("settings.academicMasters.programStructure.noOfCredits")}
                      name="internship_no_of_credits"
                      rules={[
                        { type: "number", min: 0, max: 99, message: "No. of Credits(if any) must be between 0-99" },
                      ]}
                      validateTrigger={["onBlur", "onChange"]}
                    >
                      <AntdInputNumber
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
              <AntdTypography.Text className="fs-2" style={{ color: themeConfig.token.colorError }}>
                *
              </AntdTypography.Text>
            </AntdTypography.Text>
          </AntdFlex>
          <AntdRow gutter={50}>
            <AntdCol span={8}>
              <AntdForm.Item
                required
                label={translator("settings.academicMasters.programStructure.promotionAlgorithmn")}
                name="apply_promotion_algo"
                rules={[{ required: true }]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect disabled={isAcademicAndExamPatternDifferent} options={yesOrNoSelectOptions} />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              <AntdForm.Item required label={termTypeLable()}>
                <AntdForm.List name="term_type">
                  {(fields, { add, remove }) => (
                    <>
                      {fields.map((field: any, index) => (
                        <AntdFlex key={index} gap={10}>
                          <AntdForm.Item
                            {...field}
                            validateTrigger={["onChange", "onBlur"]}
                            rules={[{ required: true, message: "Please input term type or delete this field." }]}
                            noStyle
                          >
                            <AntdInput
                              style={{ width: 200 }}
                              placeholder={translator("settings.academicMasters.programStructure.termTypeSingle")}
                              disabled={index < 2 || isPromotionAlgoYes}
                              value={index === 0 ? "Regular" : index === 1 ? "Odd" : field.value}
                              readOnly={index < 2}
                            />
                          </AntdForm.Item>
                          {fields.length > 1 && index > 0 && <MinusCircleOutlined onClick={() => remove(field.name)} />}
                        </AntdFlex>
                      ))}
                      {!isPromotionAlgoYes && (
                        <AntdForm.Item>
                          <PlusCircleOutlined
                            onClick={() => {
                              if (fields.length === 1) {
                                add("Odd");
                              } else {
                                add();
                              }
                            }}
                          />
                        </AntdForm.Item>
                      )}
                    </>
                  )}
                </AntdForm.List>
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
        </AntdFlex>
      )}
    </AntdForm>
  );
};

export default ProgramStructureModalBody;
