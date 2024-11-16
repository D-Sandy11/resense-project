import ActionPopoverContainer from "@/features/Employees/EmployeesSettings/Masters/AppointmentTypes/containers/ActionPopoverContainer";

import translator from "@/i18n/translator";

import { DELETE, EDIT } from "@/features/Employees/EmployeesSettings/constants";
import { IAppointmentData } from "@/features/Employees/EmployeesSettings/Masters/employee_masters";

export const appointmentColumn = () => [
  {
    title: translator("employeeMasters.appointments.title"),
    dataIndex: ["attributes", "appt_type"],
    key: "appt_type",
  },
  {
    title: translator("employeeMasters.action"),
    dataIndex: "action",
    key: "action",
    render: (_: string, item: IAppointmentData) => {
      return <ActionPopoverContainer item={item} />;
    },
  },
];

export const appointmentTypesActionList = (isRemovable: boolean) => {
  const actions = [];

  actions.push({
    key: EDIT,
    value: "modal.edit",
    modalTitle: "employeeMasters.appointments.editModalTitle",
  });

  if (isRemovable) {
    actions.push({
      key: DELETE,
      value: "modal.delete",
      modalTitle: "employeeMasters.appointments.deleteModalTitle",
    });
  }
  return actions;
};

export const tableColumns = () => [
  {
    title: "Appointment Types",
    dataIndex: ["appt_type"],
    key: "name",
    fixed: "left",
    width: 150,
    checked: true,
    visibility: "freeze",
    render: (text: string) => text || "_",
  },
];
