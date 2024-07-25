import * as Yup from "yup";

import ActionPopoverContainer from "@/features/Employees/EmployeesSettings/Masters/AppointmentTypes/containers/ActionPopoverContainer";

import translator from "@/i18n/translator";

import { DELETE, EDIT } from "@/features/Employees/EmployeesSettings/constants";
import { IAppointmentData } from "@/features/Employees/EmployeesSettings/Masters/employee_masters";

export const appointmentInitialValues = {
  appt_type: "",
};

export const appointmentValidationSchemas = Yup.object().shape({
  appt_type: Yup.string().required("employeeMasters.appointmentRequired"),
});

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
    render: (_: string, item: IAppointmentData) => <ActionPopoverContainer item={item} />,
  },
];

export const programActionList = (isRemovable: boolean) => {
  const actions = [
    {
      key: EDIT,
      value: "modal.edit",
      modalTitle: "employeeMasters.appointments.editModalTitle",
    },
  ];
  if (isRemovable) {
    actions.push({
      key: DELETE,
      value: "modal.delete",
      modalTitle: "employeeMasters.appointments.deleteModalTitle",
    });
  }
  return actions;
};
