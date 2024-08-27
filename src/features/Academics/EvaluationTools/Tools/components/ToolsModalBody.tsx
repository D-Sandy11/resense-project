import React, { useEffect, useState } from "react";
import Radio from "antd/es/radio/radio";

import {
  AntdCol,
  AntdForm,
  AntdInput,
  AntdRow,
  AntdFlex,
  AntdDivider,
  AntdTypography,
  AntdRadio,
  AntdSelect,
} from "@/core/AntdWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import translator from "@/i18n/translator";

import { humanizeText } from "@/utils/textUtils";

import { VALIDATE_START_WITH_NUMBER } from "@/features/Academics/CourseManagement/constants";
import { ItoolsModalBody } from "@/features/Academics/EvaluationTools/Tools/Tools";
import { dependencyOptions, yesOrNoOptions } from "@/features/Academics/EvaluationTools/Tools/utils";

const { Text } = AntdTypography;
const { Item } = AntdForm;
const { Group } = AntdRadio;

const ToolsModalBody: React.FC<ItoolsModalBody> = ({
  formName,
  form,
  initialValues,
  chooseMethodValues,
  isDeleteAction,
  isDeactivateAction,
  isActivateAction,
  handleFormSubmit,
  selectedEduLevel,
  selectedEduLevelLabel,
  toolName,
  eduLevelOnEdit,
}) => {
  const transformedChooseMethods = initialValues?.choose_methods ? Object.keys(initialValues.choose_methods) : [];
  const transformedDependentTools = initialValues?.dependent_tools ? Object.keys(initialValues.dependent_tools) : [];

  // Use state for form values and update them dynamically
  const [dependencyType, setDependencyType] = useState(initialValues?.tool_dependency);
  const [toolAssessmentMethod, setToolAssessmentMethod] = useState(initialValues?.tool_assessment_method);

  // Use useEffect to update form fields when initialValues change
  useEffect(() => {
    if (initialValues) {
      form.setFieldsValue({
        ...initialValues,
        choose_methods: transformedChooseMethods, // Pre-fill with array of keys
        dependent_tools: transformedDependentTools,
      });
      setDependencyType(initialValues.tool_dependency); // Sync state with initialValues
      setToolAssessmentMethod(initialValues.tool_assessment_method);
    }
  }, [initialValues, form]);

  useEffect(() => {
    setDependencyType(form.getFieldValue("tool_dependency"));
  }, [form.getFieldValue("tool_dependency")]);

  const handleDependencyChange = (value: string) => {
    setDependencyType(value);
  };

  return (
    <AntdForm
      form={form}
      layout="vertical"
      initialValues={initialValues}
      name={formName}
      onFinish={(values) => {
        const transformedData = {
          tool: {
            tool_name: values.tool_name,
            edu_level: values.edu_level,
            tool_dependency: values.tool_dependency,
            assessment_level: values.assessment_level,
            publish: values.publish,
            co_attaint_applicability: values.co_attaint_applicability,
            end_exam_tool: values.end_exam_tool,
            tool_assessment_method: values.tool_assessment_method,

            // Handling 'choose_methods': Check if it's an array or string
            choose_methods: Array.isArray(values.choose_methods)
              ? values.choose_methods.reduce((acc: Record<string, string>, method: string) => {
                  const methodLabel = chooseMethodValues?.data.tool_assessment_method_list.find(
                    (item) => item.value === method,
                  )?.label;
                  if (methodLabel) {
                    acc[method] = methodLabel;
                  }
                  return acc;
                }, {})
              : {
                  [values.choose_methods as string]:
                    chooseMethodValues?.data.tool_assessment_method_list.find(
                      (item) => item.value === values.choose_methods,
                    )?.label || values.choose_methods,
                },

            // Handling 'dependent_tools': Same logic applies here if it's multi-select
            dependent_tools: Array.isArray(values.dependent_tools)
              ? values.dependent_tools.reduce((acc: Record<string, string>, tool: string) => {
                  const toolLabel = chooseMethodValues?.data.tools_data_list.find((item) => item.value === tool)?.label;
                  if (toolLabel) {
                    acc[tool] = toolLabel;
                  }
                  return acc;
                }, {})
              : {
                  [values.dependent_tools as string]:
                    chooseMethodValues?.data.tools_data_list.find((item) => item.value === values.dependent_tools)
                      ?.label || values.dependent_tools,
                },
          },
        };

        if (handleFormSubmit) {
          handleFormSubmit(transformedData);
        }
      }}
    >
      {isDeleteAction || isActivateAction || isDeactivateAction ? (
        <AntdFlex>
          <Text>
            {isDeleteAction
              ? `${translator("deleteConfirmationModalMsg")} ${humanizeText(toolName || "")} ?`
              : isActivateAction
                ? `${translator("activateConfirmationModalMsg")} ${humanizeText(toolName || "")} ?`
                : `${translator("deactivateConfirmationModalMsg")} ${humanizeText(toolName || "")} ?`}
          </Text>
        </AntdFlex>
      ) : (
        <>
          {/* Create Tools  */}
          <AntdFlex vertical={true}>
            {/* --------- Basic Details ---------*/}
            <AntdFlex vertical={true} gap={22}>
              <Text className="fs-5 fw-medium">{translator("evaluationTools.basicInfo")}</Text>
              {/* Education Level */}
              <AntdRow gutter={152} className="px-0.5">
                <AntdCol span={9}>
                  <AntdFlex vertical>
                    <CustomAsteriskMark value={translator("evaluationTools.eduLevel")} />
                    <Item
                      name="edu_level"
                      hidden
                      initialValue={selectedEduLevel ? selectedEduLevel : initialValues?.edu_level}
                    >
                      <AntdInput type="hidden" />
                    </Item>

                    <Item>
                      <AntdInput
                        readOnly
                        value={selectedEduLevelLabel ? selectedEduLevelLabel : eduLevelOnEdit}
                        disabled
                      />
                    </Item>
                  </AntdFlex>
                </AntdCol>

                <AntdCol span={9}>
                  {/* Tool Name */}
                  <CustomAsteriskMark value={translator("evaluationTools.columnTitle.toolName")} />
                  <Item
                    name="tool_name"
                    rules={[
                      { required: true, message: translator("evaluationTools.validations.toolName") },
                      {
                        validator: (_, value) => {
                          if (!value) {
                            return Promise.resolve();
                          }
                          if (VALIDATE_START_WITH_NUMBER.test(value)) {
                            return Promise.reject(translator("courseMaster.validations.startWithNumber"));
                          }

                          return Promise.resolve();
                        },
                      },
                    ]}
                  >
                    <AntdInput placeholder={translator("evaluationTools.toolName")} />
                  </Item>
                </AntdCol>
              </AntdRow>
            </AntdFlex>

            <AntdDivider />

            <AntdFlex vertical={true} gap={22}>
              <Text className="fs-5 fw-medium">{translator("evaluationTools.toolDetails")}</Text>
              <AntdRow gutter={152} className="px-0.5">
                {/* Tool Dependency */}
                <AntdCol span={9}>
                  <CustomAsteriskMark value={translator("evaluationTools.dependency")} />
                  <Item
                    name="tool_dependency"
                    rules={[{ required: true, message: translator("courseMaster.category.validation.name") }]}
                  >
                    <AntdSelect options={dependencyOptions()} onChange={handleDependencyChange} />
                  </Item>
                </AntdCol>

                {/* Publish Radio */}
                <AntdCol span={9}>
                  <CustomAsteriskMark value={translator("evaluationTools.columnTitle.publish")} />
                  <Item
                    name="publish"
                    rules={[{ required: true, message: translator("courseMaster.category.validation.name") }]}
                  >
                    <Group>
                      {yesOrNoOptions().map((option) => (
                        <Radio key={option.label} value={option.value.toLowerCase()}>
                          {translator(`evaluationTools.radioOptions.${option.label.toLowerCase()}`)}
                        </Radio>
                      ))}
                    </Group>
                  </Item>
                </AntdCol>
              </AntdRow>

              {dependencyType === "independent" && (
                <>
                  <AntdRow gutter={152} className="px-0.5">
                    {/* Assessment Level */}
                    <AntdCol span={9}>
                      <CustomAsteriskMark value={translator("evaluationTools.assessmentLevel")} />
                      <Item name="assessment_level" rules={[{ required: true }]}>
                        <Group>
                          <AntdRadio value="internal">{translator("evaluationTools.text.internal")}</AntdRadio>
                          <AntdRadio value="external">{translator("evaluationTools.text.external")}</AntdRadio>
                        </Group>
                      </Item>
                    </AntdCol>

                    {/* CO Attainment Applicability */}
                    <AntdCol span={9}>
                      <CustomAsteriskMark value={translator("evaluationTools.coAttainmentApplicability")} />
                      <Item name="co_attaint_applicability" rules={[{ required: true }]}>
                        <Group>
                          <AntdRadio value="yes">{translator("evaluationTools.radioOptions.yes")}</AntdRadio>
                          <AntdRadio value="no">{translator("evaluationTools.radioOptions.no")}</AntdRadio>
                        </Group>
                      </Item>
                    </AntdCol>
                  </AntdRow>

                  <AntdRow gutter={152} className="px-0.5">
                    {/* End Exam Tool */}
                    <AntdCol span={9}>
                      <CustomAsteriskMark value={translator("evaluationTools.endExamTool")} />
                      <Item name="end_exam_tool" rules={[{ required: true }]}>
                        <Group>
                          <AntdRadio value="yes">{translator("yes")}</AntdRadio>
                          <AntdRadio value="no">{translator("no")}</AntdRadio>
                        </Group>
                      </Item>
                    </AntdCol>

                    {/* Tool Assessment Method */}
                    <AntdCol span={9}>
                      <CustomAsteriskMark value={translator("evaluationTools.toolAssessmentMethod")} />
                      <Item name="tool_assessment_method" rules={[{ required: true }]}>
                        <Group onChange={(e) => setToolAssessmentMethod(e.target.value)} value={toolAssessmentMethod}>
                          <AntdRadio value="define_here">
                            {translator("evaluationTools.radioOptions.defineHere")}
                          </AntdRadio>
                          <AntdRadio value="faculty_to_choose">
                            {translator("evaluationTools.radioOptions.facultyToChoose")}
                          </AntdRadio>
                        </Group>
                      </Item>
                    </AntdCol>
                  </AntdRow>

                  {/* Choose Method */}
                  <AntdRow gutter={152} className="px-0.5">
                    <AntdCol span={9}>
                      <CustomAsteriskMark value={translator("evaluationTools.chooseMethod")} />
                      <Item name="choose_methods" rules={[{ required: true }]}>
                        <AntdSelect
                          options={chooseMethodValues?.data.tool_assessment_method_list}
                          mode={toolAssessmentMethod === "faculty_to_choose" ? "multiple" : undefined}
                        />
                      </Item>
                    </AntdCol>
                  </AntdRow>
                </>
              )}

              {dependencyType === "dependent" && (
                <>
                  <AntdRow gutter={152} className="px-0.5">
                    <AntdCol span={9}>
                      <CustomAsteriskMark value={translator("evaluationTools.selectTools")} />
                      <Item name="dependent_tools" rules={[{ required: true }]}>
                        <AntdSelect options={chooseMethodValues?.data.tools_data_list} mode="multiple" />
                      </Item>
                    </AntdCol>
                  </AntdRow>
                </>
              )}
            </AntdFlex>
          </AntdFlex>
        </>
      )}
    </AntdForm>
  );
};

export default ToolsModalBody;
