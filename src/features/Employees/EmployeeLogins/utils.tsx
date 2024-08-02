import translator from "@/i18n/translator";

import { EDIT } from "@/features/Settings/constants";
import { IAction } from "@/shared/NewCustomActionPopover/newCustomActionPopover";
import { IEmployeeApiResponseData, IEmployeeLoginColumns } from "./EmployeeLogins";

import { LEFT, RIGHT, UNIVERSITY } from "@/features/Employees/EmployeesRecords/constants";
import ActionPopoverContainer from "@/features/Employees/EmployeeLogins/containers/ActionPopoverContainer";

//Action list configuration
export const employeeLofinsActionList: Array<IAction> = [
  {
    key: EDIT,
    value: "modal.edit",
    modalTitle: "Edit Employee Email",
  },
];

export const INVITED = "invited";
export const INVITATION_EXPIRED = "invitation_expired";
export const ACTIVE = "active";
export const REGISTERED = "registered";

export const employeeLoginsColumns: (orgType: string) => IEmployeeLoginColumns[] = (orgType) => {
  const baseColumns: IEmployeeLoginColumns[] = [
    {
      title: translator("employee.employeeRecord.columnTitle.employeeName"),
      dataIndex: ["attributes", "display_name"],
      key: "display_name",
      fixed: LEFT,
      width: 150,
      checked: true,
      sorter: true,
    },
    {
      title: translator("employee.employeeRecord.columnTitle.employeeNumber"),
      dataIndex: ["attributes", "employee_number"],
      key: "employee_number",
      fixed: LEFT,
      width: 150,
      checked: true,
      sorter: true,
    },
    {
      title: translator("employee.employeeRecord.columnTitle.department"),
      dataIndex: ["attributes", "department"],
      key: "department_uid",
      checked: true,
      width: 150,
    },
    {
      title: translator("employee.employeeRecord.columnTitle.personalEmail"),
      dataIndex: ["attributes", "personal_email"],
      key: "personal_email",
      checked: true,
      width: 150,
    },
    {
      title: translator("employee.employeeLogin.columnTitle.loginStatus"),
      dataIndex: ["attributes", "login_status"],
      key: "login_status",
      width: 150,
      checked: true,
      filters: [
        { text: "Active", value: ACTIVE },
        { text: "Registered", value: REGISTERED },
        { text: "Invited", value: INVITED },
        { text: "Invitation Expired", value: INVITATION_EXPIRED },
      ],
      // onFilter: (value, record) => record.attributes.status === value,
    },
    {
      title: translator("employee.employeeRecord.columnTitle.employmentStatus"),
      dataIndex: ["attributes", "employment_status"],
      key: "employment_status",
      checked: true,
      width: 150,
    },
    {
      title: translator("employee.employeeRecord.columnTitle.action"),
      key: "operation",
      fixed: RIGHT,
      width: 150,
      checked: true,
      render: (item: IEmployeeApiResponseData) => {
        return (
          ![ACTIVE, REGISTERED].includes(item.attributes.login_status || "") && <ActionPopoverContainer item={item} />
        );
      },
    },
  ];

  if (orgType === UNIVERSITY) {
    baseColumns.splice(2, 0, {
      title: translator("employee.employeeRecord.columnTitle.educationalUnit"),
      dataIndex: ["attributes", "educational_name"],
      key: "edu_unit_uid",
      checked: true,
      width: 150,
    });
  }

  return baseColumns;
};

export const filterData = () => [
  {
    key: "department_uid",
    title: translator("employee.employeeRecord.columnTitle.department"),
    items: "list_of_departments",
  },
  {
    key: "edu_unit_uid",
    title: translator("employee.employeeRecord.columnTitle.educationalUnit"),
    items: "educational_unit_list",
  },
  {
    key: "employment_status",
    title: translator("employee.employeeRecord.columnTitle.employmentStatus"),
    items: "employment_status",
  },
  {
    key: "department_type",
    title: translator("employee.employeeLogin.columnTitle.depType"),
    items: "department_type",
  },
  {
    key: "login_status",
    title: translator("employee.employeeLogin.columnTitle.loginStatus"),
    items: "login_status",
  },
];

export const loginStatusForDropdown = () => [
  {
    value: "not_invited",
    label: "Not Invited",
  },

  {
    value: "invitation_sent",
    label: "Invited",
  },

  {
    value: "active",
    label: "Registered",
  },

  {
    value: "invitation_expired",
    label: "Invitation Expired",
  },
];
