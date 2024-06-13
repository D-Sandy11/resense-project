import * as Yup from "yup";

import ActionPopoverContainer from "@/features/EmployeesSettings/Masters/AppointmentTypes/containers/ActionPopoverContainer";

import translator from "@/i18n/translator";

import { IAction } from "@/shared/CustomActionPopover/customActionPopover";
import { DELETE, EDIT } from "@/features/EmployeesSettings/constants";
import { IAppointmentData } from "@/features/EmployeesSettings/Masters/employee_masters";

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

export const programActionList = (isDeletable: boolean = false): IAction[] => {
  const actionList: IAction[] = [
    {
      key: EDIT,
      value: "modal.edit",
      modalTitle: "employeeMasters.appointments.editModalTitle",
    },
    {
      key: DELETE,
      value: "modal.delete",
      modalTitle: "employeeMasters.appointments.deleteModalTitle",
    },
  ];

  if (isDeletable) {
    return actionList;
  } else {
    return actionList.filter((element) => element.key !== DELETE);
  }
};
