import React, { useCallback, useEffect, useMemo } from "react";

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
  AntdCard,
  AntdButton,
} from "@/core/AntdWrappers";
import { PlusOutlined } from "@/core/AntdIconsWrappers";

import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import translator from "@/i18n/translator";

import { humanizeText } from "@/utils/textUtils";

import { VALIDATE_START_WITH_NUMBER } from "@/features/Academics/CourseManagement/constants";
import { IToolFormValues, ItoolsModalBody } from "@/features/Academics/EvaluationTools/Tools/Tools";
import { dependencyOptions } from "@/features/Academics/EvaluationTools/Tools/utils";
import {
  INDEPENDENT,
  FACULTY_TO_CHOOSE,
  DEPENDENT,
  INTERNAL,
  EXTERNAL,
  YES,
  NO,
  DEFINE_HERE,
} from "@/features/Academics/EvaluationTools/Tools/constants";
import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";
import {
  setDependencyType,
  setDependentTools,
  setToolAssessmentMethod,
} from "@/features/Academics/EvaluationTools/Tools/slice";
import { RootState } from "@/redux/store";
import { DELETE_BUTTON } from "@/assets/all-svg";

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
  showTools,
}) => {
  const transformedChooseMethods = useMemo(
    () => (initialValues?.choose_methods ? Object.keys(initialValues.choose_methods) : []),
    [initialValues],
  );

  const transformedDependentTools = useMemo(
    () =>
      initialValues?.dependent_tools
        ? Object.entries(initialValues.dependent_tools).map(([uid, toolData]) => ({
            uid,
            toolName: toolData.name,
          }))
        : [],
    [initialValues],
  );

  const dispatch = useAppDispatch();

  // Selecting state from Redux
  const dependencyType = useAppSelector((state: RootState) => state.tools.dependencyType);
  const toolAssessmentMethod = useAppSelector((state: RootState) => state.tools.toolAssessmentMethod);
  const dependentTools = useAppSelector((state: RootState) => state.tools.dependentTools);

  // Filter options to disable already selected tools
  const getFilteredOptions = useCallback(
    (index: number) => {
      const selectedUids = dependentTools?.map((tool) => tool.uid) || [];
      return (
        chooseMethodValues?.data.tools_data_list.map((tool) => ({
          ...tool,
          disabled: selectedUids.includes(tool.value) && dependentTools?.[index]?.uid !== tool.value,
        })) || []
      );
    },
    [dependentTools, chooseMethodValues],
  );

  // Use useEffect to update form fields when initialValues change
  useEffect(() => {
    if (initialValues) {
      form.setFieldsValue({
        ...initialValues,
        choose_methods: transformedChooseMethods, // Pre-fill with array of keys
        dependent_tools: transformedDependentTools.map((tool) => tool.uid),
      });
      // Dispatch actions to sync Redux state with initialValues
      dispatch(setDependencyType(initialValues.tool_dependency));
      if (!Array.isArray(initialValues.tool_assessment_method)) {
        dispatch(setToolAssessmentMethod(initialValues.tool_assessment_method));
      }
      dispatch(
        setDependentTools(
          transformedDependentTools.length > 0 ? transformedDependentTools : [{ uid: "", toolName: "" }],
        ),
      );
    }
  }, [initialValues, form, transformedChooseMethods, transformedDependentTools, dispatch]);

  const handleDependencyChange = useCallback(
    (value: string) => {
      dispatch(setDependencyType(value));
    },
    [dispatch],
  );

  // to add dependent tools
  const handleAddDependentTool = useCallback(() => {
    const newDependentTools = [...(dependentTools ?? []), { uid: "", toolName: "" }];

    // Update dependent tools in Redux
    dispatch(setDependentTools(newDependentTools));

    // Create an object with the correct format for field names
    const formFields: { [key: string]: string } = {};
    newDependentTools.forEach((tool, index) => {
      formFields[`dependent_tools ${index}`] = tool.uid;
    });

    // Update form fields to reflect the newly added tool
    form.setFieldsValue(formFields);
  }, [dependentTools, dispatch, form]);

  const handleRemoveDependentTool = useCallback(
    (indexToDelete: number) => {
      // Create a new array without the tool at the specified index
      const updatedDependentTools = dependentTools?.filter((_, index) => index !== indexToDelete) ?? [];

      // Update the Redux state
      dispatch(setDependentTools(updatedDependentTools));

      // Create an object with the correct format for remaining form fields
      const formFields: { [key: string]: string } = {};
      updatedDependentTools.forEach((tool, index) => {
        formFields[`dependent_tools ${index}`] = tool.uid;
      });

      // Update form fields to reflect the deleted tool
      form.setFieldsValue(formFields);
    },
    [dependentTools, dispatch, form],
  );

  const handleDependentToolChange = useCallback(
    (index: number, value: string) => {
      // Find the selected tool data from chooseMethodValues
      const selectedTool = chooseMethodValues?.data.tools_data_list.find((item) => item.value === value);

      // Ensure the selected tool is valid
      if (selectedTool) {
        const updatedTools = [...(dependentTools ?? [])];

        updatedTools[index] = {
          ...updatedTools[index],
          uid: value,
          toolName: selectedTool.label, // Update toolName with the selected tool's label
        };
        dispatch(setDependentTools(updatedTools));
        form.setFieldsValue({
          [`dependent_tools ${index}`]: value, // update the form field value explicitly
        });
      }
    },
    [chooseMethodValues, dispatch, dependentTools],
  );

  const handleFinish = useCallback(
    (values: IToolFormValues) => {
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
          choose_methods: Array.isArray(values.choose_methods)
            ? values.choose_methods.reduce((acc: Record<string, string>, method: string) => {
                const methodLabel =
                  chooseMethodValues?.data.tool_assessment_method_list.find((item) => item.value === method)?.label ??
                  "";
                if (methodLabel) {
                  acc[method] = methodLabel;
                }
                return acc;
              }, {})
            : {
                [typeof values.choose_methods === "string" ? values.choose_methods : ""]:
                  typeof values.choose_methods === "string"
                    ? (chooseMethodValues?.data.tool_assessment_method_list.find(
                        (item) => item.value === values.choose_methods,
                      )?.label ?? values.choose_methods)
                    : "",
              },
          dependent_tools: dependentTools?.reduce((acc: Record<string, string>, tool) => {
            acc[tool.uid] = tool.toolName;
            return acc;
          }, {}),
        },
      };

      if (handleFormSubmit) {
        handleFormSubmit(transformedData);
      }
    },
    [chooseMethodValues, dependentTools, handleFormSubmit],
  );

  return (
    <AntdForm form={form} layout="vertical" name={formName} onFinish={handleFinish}>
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
                <AntdCol span={11}>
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

                <AntdCol span={10} className="ml-3">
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

            <AntdDivider className="mt-1" />

            <AntdFlex vertical={true} gap={22}>
              <Text className="fs-5 fw-medium">{translator("evaluationTools.toolDetails")}</Text>
              <AntdRow gutter={152} className="px-0.5">
                {/* Tool Dependency */}
                <AntdCol span={11}>
                  <CustomAsteriskMark value={translator("evaluationTools.dependency")} />
                  <Item
                    name="tool_dependency"
                    rules={[{ required: true, message: translator("evaluationTools.validations.dependency") }]}
                  >
                    <AntdSelect
                      placeholder={translator("evaluationTools.selectOption")}
                      options={dependencyOptions()}
                      onChange={handleDependencyChange}
                      disabled={initialValues?.tool_dependency !== ""}
                    />
                  </Item>
                </AntdCol>

                {/* Publish Radio */}
                <AntdCol span={11} className="ml-3">
                  <CustomAsteriskMark value={translator("evaluationTools.columnTitle.publish")} />
                  <Item
                    name="publish"
                    rules={[{ required: true, message: translator("evaluationTools.validations.publish") }]}
                  >
                    <Group>
                      <AntdRadio value={YES}>{translator("evaluationTools.radioOptions.yes")}</AntdRadio>
                      <AntdRadio value={NO} className="ml-2">
                        {translator("evaluationTools.radioOptions.no")}
                      </AntdRadio>
                    </Group>
                  </Item>
                </AntdCol>
              </AntdRow>

              {dependencyType === INDEPENDENT && (
                <>
                  <AntdRow gutter={152} className="px-0.5">
                    {/* Assessment Level */}
                    <AntdCol span={11}>
                      <CustomAsteriskMark value={translator("evaluationTools.assessmentLevel")} />
                      <Item name="assessment_level" rules={[{ required: true }]}>
                        <Group disabled={showTools ? !showTools.is_assessment_level_editable : false}>
                          <AntdRadio value={INTERNAL}>{translator("evaluationTools.text.internal")}</AntdRadio>
                          <AntdRadio value={EXTERNAL} className="ml-2">
                            {translator("evaluationTools.text.external")}
                          </AntdRadio>
                        </Group>
                      </Item>
                    </AntdCol>

                    {/* CO Attainment Applicability */}
                    <AntdCol span={11} className="ml-3">
                      <CustomAsteriskMark value={translator("evaluationTools.coAttainmentApplicability")} />
                      <Item name="co_attaint_applicability" rules={[{ required: true }]}>
                        <Group disabled={showTools ? !showTools.is_co_attaint_applicability_editable : false}>
                          <AntdRadio value={YES}>{translator("evaluationTools.radioOptions.yes")}</AntdRadio>
                          <AntdRadio value={NO} className="ml-3">
                            {translator("evaluationTools.radioOptions.no")}
                          </AntdRadio>
                        </Group>
                      </Item>
                    </AntdCol>
                  </AntdRow>

                  <AntdRow gutter={152} className="px-0.5">
                    {/* End Exam Tool */}
                    <AntdCol span={11}>
                      <CustomAsteriskMark value={translator("evaluationTools.endExamTool")} />
                      <Item name="end_exam_tool" rules={[{ required: true }]}>
                        <Group>
                          <AntdRadio value={YES}>{translator("yes")}</AntdRadio>
                          <AntdRadio value={NO} className="ml-2">
                            {translator("no")}
                          </AntdRadio>
                        </Group>
                      </Item>
                    </AntdCol>

                    {/* Tool Assessment Method */}
                    <AntdCol span={11} className="ml-3">
                      <CustomAsteriskMark value={translator("evaluationTools.toolAssessmentMethod")} />
                      <Item name="tool_assessment_method" rules={[{ required: true }]}>
                        <Group
                          onChange={(e) => dispatch(setToolAssessmentMethod(e.target.value))}
                          value={toolAssessmentMethod}
                        >
                          <AntdRadio value={DEFINE_HERE}>
                            {translator("evaluationTools.radioOptions.defineHere")}
                          </AntdRadio>
                          <AntdRadio value={FACULTY_TO_CHOOSE}>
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
                      <Item name="choose_methods" rules={[{ required: true }]} style={{ width: "24vw" }}>
                        <AntdSelect
                          options={chooseMethodValues?.data.tool_assessment_method_list}
                          // maxTagCount={0}
                          placeholder={translator("evaluationTools.selectOption")}
                          mode={toolAssessmentMethod === FACULTY_TO_CHOOSE ? "multiple" : undefined}
                        />
                      </Item>
                    </AntdCol>
                  </AntdRow>
                </>
              )}

              {dependencyType === DEPENDENT && (
                <>
                  <AntdDivider className="mt-1" />
                  <AntdRow gutter={152} className="px-0.5">
                    {/* Tool Details */}
                    <AntdCol span={9}>
                      <Text className="fs-5 fw-medium">{translator("evaluationTools.toolSelection")}</Text>
                    </AntdCol>
                  </AntdRow>

                  <AntdRow gutter={152} className="px-0.5">
                    <AntdCol span={13}>
                      <AntdCard
                        className="rs-ord-add-card"
                        title={<CustomAsteriskMark value={translator("evaluationTools.selectTools")} />}
                      >
                        <AntdFlex vertical>
                          {dependentTools?.map((tool, index) => {
                            return (
                              <AntdFlex
                                key={index}
                                gap={60}
                                className={`rs-ord-add-card-list px-1 py-0.75 `}
                                style={{ position: "relative" }}
                              >
                                <AntdFlex gap={12} className="wp100 flex-1">
                                  <Item
                                    name={`dependent_tools ${index}`}
                                    className={`wp100 mb-0  ${index === 0 ? "mr-3.5" : ""}`}
                                    rules={[
                                      // {
                                      //   required: true,
                                      //   message: translator("evaluationTools.validations.toolSelection"),
                                      // },
                                      {
                                        validator: (_, value) => {
                                          console.log("value kaye?", value);
                                          if (!value || value.trim() === "" || value === undefined) {
                                            return Promise.reject(
                                              translator("evaluationTools.validations.toolSelection"),
                                            );
                                          }
                                          return Promise.resolve();
                                        },
                                      },
                                    ]}
                                    validateTrigger={["onChange", "onBlur"]}
                                  >
                                    <AntdSelect
                                      showSearch
                                      value={tool.uid}
                                      options={getFilteredOptions(index)}
                                      onChange={(value) => handleDependentToolChange(index, value)} // Handle change with index
                                    />
                                    <> </>
                                  </Item>
                                </AntdFlex>
                                <AntdFlex>
                                  {dependentTools.length > 1 && index >= 1 && (
                                    <AntdButton
                                      type="text"
                                      disabled={
                                        initialValues &&
                                        initialValues.dependent_tools &&
                                        typeof initialValues.dependent_tools === "object" &&
                                        !Array.isArray(initialValues.dependent_tools) &&
                                        (
                                          initialValues.dependent_tools as {
                                            [key: string]: { name: string; is_removable: boolean };
                                          }
                                        )[tool.uid]?.is_removable === false
                                      }
                                      className="p-0.5"
                                      style={{ position: "absolute", right: "16px" }}
                                      onClick={() => handleRemoveDependentTool(index)}
                                    >
                                      <DELETE_BUTTON />
                                    </AntdButton>
                                  )}
                                </AntdFlex>
                              </AntdFlex>
                            );
                          })}
                        </AntdFlex>

                        {/* Add Tool Button */}
                        <AntdFlex className="rs-ord-add-card-footer px-1 py-0.25">
                          <AntdButton
                            type="primary"
                            className="footer-action-btn mr-0.5 text-light"
                            icon={<PlusOutlined />}
                            onClick={handleAddDependentTool}
                          />
                          <AntdTypography.Text className="fs-3 footer-text">
                            {translator("evaluationTools.addTool")}
                          </AntdTypography.Text>
                        </AntdFlex>
                      </AntdCard>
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
