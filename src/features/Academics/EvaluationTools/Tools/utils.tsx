export const constant_file_path = "@/features/Academics/EvaluationTools/Tools";

import { DELETE, EDIT, ACTIVATE, DEACTIVATE } from "@/features/Settings/constants";
import translator from "@/i18n/translator";
import { IAction } from "@/shared/NewCustomActionPopover/newCustomActionPopover";
import { LEFT, RIGHT } from "@/features/Employees/EmployeesRecords/constants";
import { IToolColumns, IToolResponse } from "./Tools";
// import { ColumnsType } from "@/core/AntdWrappers";
import ToolsActionPopoverContainer from "./containers/ToolsActionPopoverContainer";
//Action list configuration
export const toolsActionList: Array<IAction> = [
  {
    key: EDIT,
    value: "modal.edit",
    modalTitle: "Edit Tool",
  },
  {
    key: DELETE,
    value: "modal.delete",
    modalTitle: "Delete Tool",
  },
  {
    key: ACTIVATE,
    value: "modal.activate",
    modalTitle: "Activate Tool",
  },
  {
    key: DEACTIVATE,
    value: "modal.deactivate",
    modalTitle: "Deactivate Tool",
  },
];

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
  // debugger;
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
        (a.attributes.co_attaint_applicability || "") > (b.attributes.co_attaint_applicability || ""),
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
      dataIndex: ["attributes", "choose_methods", "tool"],
      // dataIndex: ["attributes", "tool_assessment_method"],
      key: "choose_methods_tool",
      ...onCellStyle,
    },
    // {
    //   title: translator("evaluationTools.columnTitle.chooseMethods"),
    //   dataIndex: ["attributes", "choose_methods", "tool"],
    //   key: "choose_methods_tool",
    //   ...onCellStyle,
    // },
    {
      title: translator("employee.employeeRecord.columnTitle.action"),
      key: "operation",
      fixed: RIGHT,
      ...onCellStyle,
      render: (item: IToolResponse) => <ToolsActionPopoverContainer item={item} />,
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
