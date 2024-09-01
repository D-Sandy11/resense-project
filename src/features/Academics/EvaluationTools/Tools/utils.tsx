import { Key } from "react";

import { DELETE, EDIT, ACTIVATE, DEACTIVATE } from "@/features/Settings/constants";
import translator from "@/i18n/translator";
import { IAction } from "@/shared/NewCustomActionPopover/newCustomActionPopover";
import { LEFT, RIGHT } from "@/features/Employees/EmployeesRecords/constants";
import { IToolAttributes, IToolColumns, IToolResponse } from "@/features/Academics/EvaluationTools/Tools/Tools";
import ToolsActionPopoverContainer from "@/features/Academics/EvaluationTools/Tools/containers/ToolsActionPopoverContainer";

// My constants
export const CREATE_FORM = "createTools";
export const DELETE_FORM = "deleteTools";
export const UPDATE_FORM = "updateTools";
export const ACTIVATE_FORM = "activateTools";
export const DEACTIVATE_FORM = "deactivateTools";
export const FETCH_TOOLS_LIST = "fetch_tools_list";
export const EDU_LEVEL_LIST = "edu_level_list";

export const INDEPENDENT = "Independent";
export const DEPENDENT = "Dependent";
export const FACULTY_TO_CHOOSE = "Faculty to choose";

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

const onCellStyle = {
  onCell: () => ({
    style: {
      minWidth: 150,
    },
  }),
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
      ...onCellStyle,
      sorter: (a: IToolResponse, b: IToolResponse) => a.attributes.tool_name.localeCompare(b.attributes.tool_name),
    },
    {
      title: translator("evaluationTools.columnTitle.toolDependency"),
      dataIndex: ["attributes", "tool_dependency"],
      key: "tool_dependency",
      ...onCellStyle,
      sorter: (a: IToolResponse, b: IToolResponse) =>
        a.attributes.tool_dependency.localeCompare(b.attributes.tool_dependency),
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
      ...onCellStyle,
    },
    {
      title: translator("evaluationTools.columnTitle.coAttaintApplicability"),
      dataIndex: ["attributes", "co_attaint_applicability"],
      key: "co_attaint_applicability",
      ...onCellStyle,
      sorter: (a: IToolResponse, b: IToolResponse) =>
        (a?.attributes?.co_attaint_applicability || "").localeCompare(b?.attributes?.co_attaint_applicability || ""),
    },
    {
      title: translator("evaluationTools.columnTitle.publish"),
      dataIndex: ["attributes", "publish"],
      key: "publish",
      ...onCellStyle,
    },
    {
      title: translator("evaluationTools.columnTitle.endExamTool"),
      dataIndex: ["attributes", "end_exam_tool"],
      key: "end_exam_tool",
      ...onCellStyle,
    },
    {
      title: translator("evaluationTools.columnTitle.toolAssessmentMethod"),
      key: "choose_methods_tool",
      ...onCellStyle,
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
      ...onCellStyle,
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
