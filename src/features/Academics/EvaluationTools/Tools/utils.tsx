import { Key } from "react";

import { DELETE, EDIT, ACTIVATE, DEACTIVATE } from "@/features/Settings/constants";
import translator from "@/i18n/translator";
import { IAction } from "@/shared/NewCustomActionPopover/newCustomActionPopover";
import { LEFT, RIGHT } from "@/features/Employees/EmployeesRecords/constants";
import {
  IDropdownOption,
  IFetchToolsListResponse,
  IToolAttributes,
  IToolColumns,
  IToolFormValues,
  IToolResponse,
} from "@/features/Academics/EvaluationTools/Tools/Tools";
import ToolsActionPopoverContainer from "@/features/Academics/EvaluationTools/Tools/containers/ToolsActionPopoverContainer";

//Action list configuration
export const getToolsActionList = (isActive: boolean, isDeleteable: boolean): Array<IAction> => {
  const actionList: Array<IAction> = [
    {
      key: EDIT,
      value: "modal.edit",
      modalTitle: translator("evaluationTools.actionList.edit"),
    },

    // Conditionally include the delete action
    ...(isDeleteable
      ? [
          {
            key: DELETE,
            value: "modal.delete",
            modalTitle: translator("evaluationTools.actionList.delete"),
          },
        ]
      : []),
    {
      key: isActive ? DEACTIVATE : ACTIVATE,
      value: isActive ? "modal.deactivate" : "modal.activate",
      modalTitle: isActive
        ? translator("evaluationTools.actionList.deactivate")
        : translator("evaluationTools.actionList.activate"),
    },
  ];

  return actionList;
};

const onCellStyle = (minWidth: number) => ({
  onCell: () => ({
    style: {
      minWidth: minWidth,
    },
  }),
});

const sortByToolName = (a: IToolResponse, b: IToolResponse) => {
  const nameA = a.attributes.tool_name;
  const nameB = b.attributes.tool_name;

  // Extract the numeric part from the tool name, if available
  const numA = parseInt(nameA.replace(/[^0-9]/g, ""), 10);
  const numB = parseInt(nameB.replace(/[^0-9]/g, ""), 10);

  // If both names have numbers, compare numerically
  if (!isNaN(numA) && !isNaN(numB)) {
    return numA - numB;
  }

  // Otherwise, compare alphabetically
  return nameA.localeCompare(nameB);
};

export const toolDependencyFilters = () => [
  {
    text: translator("evaluationTools.text.dependent"),
    value: translator("evaluationTools.text.dependent"),
  },
  {
    text: translator("evaluationTools.text.independent"),
    value: translator("evaluationTools.text.independent"),
  },
];

export const toolsColumns: () => IToolColumns[] = () => {
  const baseColumns: IToolColumns[] = [
    {
      title: translator("evaluationTools.columnTitle.toolName"),
      dataIndex: ["attributes", "tool_name"],
      key: "tool_name",
      fixed: LEFT,
      ...onCellStyle(150),
      sorter: (a: IToolResponse, b: IToolResponse) => sortByToolName(a, b),
      // sorter: (a: IToolResponse, b: IToolResponse) =>
      //   a.attributes.tool_name.localeCompare(b.attributes.tool_name, "en", { sensitivity: "base" }),
    },
    {
      title: translator("evaluationTools.columnTitle.toolDependency"),
      dataIndex: ["attributes", "tool_dependency"],
      key: "tool_dependency",
      ...onCellStyle(150),
      sorter: (a: IToolResponse, b: IToolResponse) =>
        a.attributes.tool_dependency.localeCompare(b.attributes.tool_dependency, "en", { sensitivity: "base" }),
      filters: toolDependencyFilters(),
      onFilter: (value: string | Key, record: IToolResponse) => {
        const dependency = record.attributes.tool_dependency.toLowerCase();
        return dependency === String(value).toLowerCase(); // Ensure both are strings for comparison
      },
    },
    {
      title: translator("evaluationTools.columnTitle.assessmentLevel"),
      dataIndex: ["attributes", "assessment_level"],
      key: "assessment_level",
      ...onCellStyle(140),
    },
    {
      title: translator("evaluationTools.columnTitle.coAttaintApplicability"),
      dataIndex: ["attributes", "co_attaint_applicability"],
      key: "co_attaint_applicability",
      ...onCellStyle(140),
      sorter: (a: IToolResponse, b: IToolResponse) =>
        (a?.attributes?.co_attaint_applicability || "").localeCompare(b?.attributes?.co_attaint_applicability || ""),
    },
    {
      title: translator("evaluationTools.columnTitle.publish"),
      dataIndex: ["attributes", "publish"],
      key: "publish",
      ...onCellStyle(80),
    },
    {
      title: translator("evaluationTools.columnTitle.endExamTool"),
      dataIndex: ["attributes", "end_exam_tool"],
      key: "end_exam_tool",
      ...onCellStyle(125),
    },
    {
      title: translator("evaluationTools.columnTitle.toolAssessmentMethod"),
      key: "choose_methods_tool",
      ...onCellStyle(320),
      render: (item: IToolResponse) => {
        const chooseMethods = item?.attributes?.choose_methods;
        const chooseMethodsValues = chooseMethods ? Object.values(chooseMethods).join(", ") : "";

        return chooseMethodsValues;
      },
    },
    {
      title: translator("employee.employeeRecord.columnTitle.action"),
      key: "operation",
      fixed: RIGHT,
      ...onCellStyle(70),
      render: (item: IToolResponse) => {
        const isActive = item?.attributes?.is_active;
        const isDeleteable = item?.attributes?.is_deleteable; // Get the is_deleteable flag
        const actionList = getToolsActionList(isActive ?? false, isDeleteable ?? false); // Pass the flag

        return <ToolsActionPopoverContainer item={item} actionList={actionList} />;
      },
    },
  ];

  return baseColumns;
};

// tool dependency, assessment method
export const filterDataTools = () => [
  {
    key: "tool_dependency",
    title: translator("evaluationTools.columnTitle.toolDependency"),
    items: "tool_dependency",
  },
  {
    key: "choose_methods_tool",
    title: translator("evaluationTools.columnTitle.toolAssessmentMethod"),
    items: "tool",
  },
];

export const yesOrNoOptions = () => [
  { value: "yes", label: translator("evaluationTools.radioOptions.yes") },
  { value: "no", label: translator("evaluationTools.radioOptions.no") },
];

export const dependencyOptions = () => [
  { label: translator("evaluationTools.text.independent"), value: "Independent" },
  { label: translator("evaluationTools.text.dependent"), value: "Dependent" },
];

export const assessmentLevelOptions = () => [
  { label: translator("evaluationTools.text.internal"), value: "internal" },
  { label: translator("evaluationTools.text.external"), value: "external" },
];

export const initialValue = {
  tool_name: "",
  tool_dependency: "",
  assessment_level: "",
  co_attaint_applicability: "",
  publish: "",
  end_exam_tool: "",
  tool_assessment_method: "",
  choose_methods: [],
  dependent_tools: [],
  is_co_attaint_applicability_editable: true,
  is_assessment_level_editable: true,
};

export const updatedInitialValues = (values: IToolAttributes | undefined) => ({
  tool_name: values?.tool_name,
  tool_dependency: values?.tool_dependency,
  edu_level: values?.edu_level,
  assessment_level: values?.assessment_level,
  co_attaint_applicability: values?.co_attaint_applicability,
  publish: values?.publish,
  end_exam_tool: values?.end_exam_tool,
  tool_assessment_method: values?.tool_assessment_method,
  choose_methods: values?.choose_methods,
  dependent_tools: values?.dependent_tools,
});

export const chooseMethodFilters = () => [
  {
    text: translator("evaluationTools.text.assignmentAssessment"),
    value: "assignment_assessment",
  },
  {
    text: translator("evaluationTools.text.directAssessment"),
    value: "direct_assessment",
  },
  {
    text: translator("evaluationTools.text.experimentAssessment"),
    value: "experiment_assessment",
  },
  {
    text: translator("evaluationTools.text.labTestAssessment"),
    value: "lab_test_assessment",
  },
  {
    text: translator("evaluationTools.text.questionWiseAssessment"),
    value: "question_wise_assessment",
  },
  {
    text: translator("evaluationTools.text.rubricsBasedAssessmentProject"),
    value: "rubrics_based_assessment_project",
  },
  {
    text: translator("evaluationTools.text.rubricsBasedAssessmentRubrics"),
    value: "rubrics_based_assessment_rubrics",
  },
  {
    text: translator("evaluationTools.text.tutorialAssessment"),
    value: "tutorial_assessment",
  },
];

export const transformData = (
  values: IToolFormValues,
  chooseMethodValues: IFetchToolsListResponse,
  dependentTools:
    | {
        uid: string;
        toolName: string;
      }[]
    | undefined,
) => {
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
              chooseMethodValues?.data.tool_assessment_method_list.find(
                (item: IDropdownOption) => item.value === method,
              )?.label ?? "";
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

  return transformedData;
};

// Filter options to disable already selected tools
export const getFilteredOptions = (
  index: number,
  chooseMethodValues: IFetchToolsListResponse,
  dependentTools:
    | {
        uid: string;
        toolName: string;
      }[]
    | undefined,
) => {
  const selectedUids = dependentTools?.map((tool) => tool.uid) || [];
  return (
    chooseMethodValues?.data.tools_data_list.map((tool) => ({
      ...tool,
      disabled: selectedUids.includes(tool.value) && dependentTools?.[index]?.uid !== tool.value,
    })) || []
  );
};
