export const constant_file_path = "@/features/Academics/EvaluationTools/Tools";

import { DELETE, EDIT, ACTIVATE, DEACTIVATE } from "@/features/Settings/constants";
import translator from "@/i18n/translator";
import { IAction } from "@/shared/NewCustomActionPopover/newCustomActionPopover";
import { LEFT, RIGHT } from "@/features/Employees/EmployeesRecords/constants";
import { IToolAttributes, IToolColumns, IToolResponse } from "./Tools";
import ToolsActionPopoverContainer from "./containers/ToolsActionPopoverContainer";

// My constants
export const CREATE_FORM = "createTools";
export const DELETE_FORM = "deleteTools";
export const UPDATE_FORM = "updateTools";
export const ACTIVATE_FORM = "activateTools";
export const DEACTIVATE_FORM = "deactivateTools";
export const FETCH_TOOLS_LIST = "fetch_tools_list";
export const EDU_LEVEL_LIST = "edu_level_list";

//Action list configuration
export const getToolsActionList = (isActive: boolean): Array<IAction> => {
  return [
    {
      key: EDIT,
      value: "modal.edit",
      modalTitle: translator("evaluationTools.actionList.edit"),
    },
    {
      key: DELETE,
      value: "modal.delete",
      modalTitle: translator("evaluationTools.actionList.delete"),
    },
    {
      key: isActive ? DEACTIVATE : ACTIVATE,
      value: isActive ? "modal.deactivate" : "modal.activate",
      modalTitle: isActive
        ? translator("evaluationTools.actionList.deactivate")
        : translator("evaluationTools.actionList.activate"),
    },
  ];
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
    value: translator("evaluationTools.value.independent"),
  },
  {
    text: translator("evaluationTools.text.independent"),
    value: translator("evaluationTools.value.independent"),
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
        (a?.attributes?.co_attaint_applicability || "") > (b?.attributes?.co_attaint_applicability || ""),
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
      // TODO: to ask whether choose_methods / tool assessment
      // dataIndex: ["attributes", "choose_methods", "tool"],
      dataIndex: ["attributes", "tool_assessment_method"],
      key: "choose_methods_tool",
      ...onCellStyle,
    },
    {
      title: translator("employee.employeeRecord.columnTitle.action"),
      key: "operation",
      fixed: RIGHT,
      ...onCellStyle,
      render: (item: IToolResponse) => {
        const isActive = item?.attributes?.is_active;
        const actionList = getToolsActionList(isActive ?? false);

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
  { label: translator("evaluationTools.text.independent"), value: "independent" },
  { label: translator("evaluationTools.text.dependent"), value: "dependent" },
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
