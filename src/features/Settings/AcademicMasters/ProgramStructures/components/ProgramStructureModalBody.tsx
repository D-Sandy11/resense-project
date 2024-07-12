/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { Form, InputNumber, Typography } from "antd";

import {
  AntdCol,
  AntdDivider,
  AntdFlex,
  AntdForm,
  AntdInput,
  AntdRow,
  AntdSelect,
  AntdTypography,
} from "@/core/AntdWrappers";
import { MinusCircleOutlined, PlusCircleOutlined } from "@/core/AntdIconsWrappers";

import { CustomTable } from "@/shared/CustomTable";

import {
  IClassDetailData,
  IComponents,
  IProgramColumns,
  IProgramStructure,
} from "@/features/Settings/AcademicMasters/ProgramStructures/programStructure";
import translator from "@/i18n/translator";
import { YES, yesOrNoSelectOptions } from "@/features/Settings/AcademicMasters/ProgramStructures/utils";
import { humanizeText } from "@/utils/textUtils";

const { Text } = Typography;

interface IProgramStructureModalBody {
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
// TODO: Adding translators and rules for every field
const ProgramStructureModalBody: React.FC<IProgramStructureModalBody> = ({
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
  const promotionAlgo = Form.useWatch("apply_promotion_algo", form);
  const additionalMandatoryInternshipRequired = Form.useWatch("additional_internship_required", form);

  const isPromotionAlgoYes = promotionAlgo === YES;
  const isAdditionalMandatoryInternshipRequired = additionalMandatoryInternshipRequired === YES;

  return (
    <AntdForm layout="vertical" initialValues={initialValues} form={form} name={formName} onFinish={handleOnSubmit}>
      {isDeleteSelected ? (
        <AntdFlex>
          <Text>
            {translator("deleteConfirmationModalMsg")} {humanizeText(initialValues?.name || "")} ?
          </Text>
        </AntdFlex>
      ) : (
        <AntdFlex vertical={true} gap={"middle"}>
          {/* Primary information */}
          <AntdTypography.Title level={5}>
            {translator("settings.academicMasters.programStructure.primaryInformation")}
          </AntdTypography.Title>
          <AntdRow gutter={50}>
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
                  onPressEnter={handleOnNameSubmit}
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
          </AntdRow>
          <AntdRow gutter={50}>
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
          <AntdDivider />

          {/* Class Details */}
          {noOfClasses && (
            <>
              <AntdTypography.Title level={5}>
                {translator("settings.academicMasters.programStructure.classDetails")}
              </AntdTypography.Title>
              <AntdRow>
                <CustomTable
                  components={components}
                  rowClassName={() => "editable-row"}
                  dataSource={dataSource}
                  columns={columns}
                  isPagination={false}
                />
              </AntdRow>
              <AntdDivider />
            </>
          )}

          {/* Internship Details */}
          <AntdTypography.Title level={5}>
            {translator("settings.academicMasters.programStructure.internshipDetails")}
          </AntdTypography.Title>
          <AntdRow gutter={50}>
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
                    <InputNumber
                      controls={false}
                      style={{ width: 300 }}
                      placeholder={translator("settings.academicMasters.programStructure.noOfCreditsPlaceholder")}
                    />
                  </AntdForm.Item>
                </AntdCol>
              </>
            )}
          </AntdRow>
          <AntdDivider />

          {/* Promotion Algorithm and Term Types */}
          <AntdTypography.Title level={5}>
            {translator("settings.academicMasters.programStructure.promotionAlgorithmAndTermTypes")}
          </AntdTypography.Title>

          <AntdRow gutter={50}>
            <AntdCol span={8}>
              <AntdForm.Item
                required
                label={translator("settings.academicMasters.programStructure.promotionAlgorithmn")}
                name="apply_promotion_algo"
                rules={[{ required: true }]}
                validateTrigger={["onBlur", "onChange"]}
              >
                <AntdSelect options={yesOrNoSelectOptions} />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              <Form.Item label={translator("settings.academicMasters.programStructure.termType")}>
                <Form.List name="term_type">
                  {(fields, { add, remove }) => (
                    <>
                      {fields.map((field: any, index) => (
                        <AntdFlex key={index} gap={10}>
                          <Form.Item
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
                          </Form.Item>
                          {fields.length > 1 && index > 0 && <MinusCircleOutlined onClick={() => remove(field.name)} />}
                        </AntdFlex>
                      ))}
                      {!isPromotionAlgoYes && (
                        <Form.Item>
                          <PlusCircleOutlined
                            onClick={() => {
                              if (fields.length === 1) {
                                add("Odd");
                              } else {
                                add();
                              }
                            }}
                          />
                        </Form.Item>
                      )}
                    </>
                  )}
                </Form.List>
              </Form.Item>
            </AntdCol>
          </AntdRow>
        </AntdFlex>
      )}
    </AntdForm>
  );
};

export default ProgramStructureModalBody;
