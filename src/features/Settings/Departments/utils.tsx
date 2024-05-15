import * as Yup from "yup";
import ActionPopoverContainer from "@/features/Settings/Departments/containers/ActionPopoverContainer";
import { IDepartmentColumn } from "./department";

import StatusTagComponent from "@/features/Settings/Admins/components/StatusTagComponent";

import { IAdminColumn, IModalConfig, IUpdateAdminRequest } from "@/features/Settings/Departments/department";
import translator from "@/i18n/translator";

import {
  ACTIVATE_USER,
  CANCEL_INVITATION,
  DEACTIVATE_USER,
  EDIT_USER,
  RESEND_INVITATION,
  ACTIVE,
  INACTIVE,
} from "@/features/Settings/constants";
import { nameRegx } from "@/utils/constants/validateConstant";

export const departmentColumns: any = () => [
  {
    title: "Department Name",
    dataIndex: "departmentName",
    key: "departmentName",
  },
  {
    title: "Department Code",
    dataIndex: "departmentCode",
    key: "departmentCode",
  },
  {
    title: "Education Level",
    dataIndex: "eduLevel",
    key: "eduLevel",
  },
  {
    title: "Faculty of Study",
    dataIndex: "facultyOfStudy",
    key: "facultyOfStudy",
  },
  {
    title: "Sub faculty of Study",
    dataIndex: "facultyOfStudy",
    key: "facultyOfStudy",
  },
  {
    title: "Commencement Year",
    dataIndex: "commencementYear",
    key: "commencementYear",
  },
  {
    title: "Action",
    key: "action",
    render: (item: IDepartmentColumn) => <ActionPopoverContainer item={item} />,
  },
];

export const nonAcaDepartmentColumns: any = () => [
  {
    title: "Department Name",
    dataIndex: ["attributes", "departmentName"],
    key: "departmentName",
  },
  // {
  //   title: "Action",
  //   key: "action",
  //   render: (item: IAdminColumn) => <ActionPopoverContainer item={item}/>,
  // },
];

export const createAcademicInitialValues = {
  departmentName: "",
  departmentCode: "",
  eduLevel: "",
  facultyOfStudy: "",
  subFacultyOfStudy: [],
  commencementYear: "",
};

export const createAcademicValidationSchema = Yup.object().shape({
  departmentName: Yup.string().required("Department Name is required"),
  departmentCode: Yup.string()
    .required("Department Code is required")
    .matches(/^[a-zA-Z0-9]{2}$/, "Department Code must be two alphanumeric characters"),
  eduLevel: Yup.string().required("Education Level is required"),
  facultyOfStudy: Yup.string().required("Faculty of Study is required"),
  subFacultyOfStudy: Yup.array().test(
    "subFacultyOfStudy",
    "Sub Faculty of Study is required",
    (subFacultyOfStudy, { parent }) => {
      if (parent.facultyOfStudy) {
        return subFacultyOfStudy && subFacultyOfStudy.length > 0;
      }
      return true;
    },
  ),
  commencementYear: Yup.string().required("Commencement Year is required"),
});

export const updateAdmiValues = (item: IAdminColumn, inCancelInvitation: boolean) => {
  return inCancelInvitation
    ? { name: item?.name, email: item?.email, invitationCheckbox: false }
    : { name: item?.name, email: item?.email };
};

export const addAdminInitialValues = { name: "", email: "" };

// validation schema of add admin
export const validationSchema = (inCancelInvitation: boolean = false) =>
  inCancelInvitation
    ? Yup.object().shape({
        name: Yup.string()
          .matches(nameRegx, "settings.admins.modal.nameErrorAlphanumeric")
          .min(2, "settings.admins.modal.nameErrorMin")
          .max(50, "settings.admins.modal.nameErrorMax")
          .required("settings.admins.modal.nameRequired"),
        email: Yup.string()
          .email("settings.admins.modal.emailValidRequired")
          .required("settings.admins.modal.emailRequired"),
        invitationCheckbox: Yup.bool().oneOf([true], "Please tick the checkbox"),
      })
    : Yup.object().shape({
        name: Yup.string()
          .matches(nameRegx, "settings.admins.modal.nameErrorAlphanumeric")
          .min(2, "settings.admins.modal.nameErrorMin")
          .max(50, "settings.admins.modal.nameErrorMax")
          .required("settings.admins.modal.nameRequired"),
        email: Yup.string()
          .email("settings.admins.modal.emailValidRequired")
          .required("settings.admins.modal.emailRequired"),
      });

// Action listing handling according to the status:
// active => if(isCurrentUser || minimunActiveCount<=2)'Edit' else 'Edit','Deactivate'
// inactive => 'Activate'
// invitation sent =>  'Edit','Resend', 'Cancel'
export const handleActionList = (
  status: string,
  setActionList: (value: Array<string>) => void,
  isCurrentUser: boolean,
  activeAdminCount: number,
) => {
  if (status === ACTIVE) {
    return setActionList(!(isCurrentUser || activeAdminCount <= 2) ? [EDIT_USER, DEACTIVATE_USER] : [EDIT_USER]);
  } else if (status === INACTIVE) {
    return setActionList([ACTIVATE_USER]);
  } else {
    return setActionList([EDIT_USER, RESEND_INVITATION, CANCEL_INVITATION]);
  }
};

// These are text configurations for modal according to the type of modal
export const modalConfig: IModalConfig = {
  [EDIT_USER]: {
    title: "settings.admins.modalTitle.edit",
    primaryButtonText: "settings.admins.buttons.edit",
    primaryButtonType: "Primary",
  },
  [ACTIVATE_USER]: {
    title: "settings.admins.modalTitle.activate",
    primaryButtonText: "settings.admins.buttons.activate",
    primaryButtonType: "Primary",
  },
  [DEACTIVATE_USER]: {
    title: "settings.admins.modalTitle.deactivate",
    primaryButtonText: "settings.admins.buttons.deactivate",
    primaryButtonType: "danger",
  },
  [RESEND_INVITATION]: {
    title: "settings.admins.modalTitle.resendInvitation",
    primaryButtonText: "settings.admins.buttons.resendInvitation",
    primaryButtonType: "danger",
  },
  [CANCEL_INVITATION]: {
    title: "settings.admins.modalTitle.cancelInvitation",
    primaryButtonText: "settings.admins.buttons.cancelInvitation",
    primaryButtonType: "danger",
  },
};

// This is to fetch params in respective modal for API call
export const getSpecificDataForApiCall = (
  selectedAction: string,
  values: { name: string; email: string },
  uid: string,
): IUpdateAdminRequest => {
  switch (selectedAction) {
    case EDIT_USER:
      return {
        params: {
          user: {
            name: values.name,
            action_params: "update",
          },
        },
        uid: uid,
      };
    case ACTIVATE_USER:
      return {
        params: {
          user: {
            action_params: "active",
          },
        },
        uid: uid,
      };
    case DEACTIVATE_USER:
      return {
        params: {
          user: {
            action_params: "inactive",
          },
        },
        uid: uid,
      };
    case RESEND_INVITATION:
      return {
        params: {
          user: {
            name: values.name,
            action_params: "resend",
          },
        },
        uid: uid,
      };
    case CANCEL_INVITATION:
      return {
        params: {
          user: {
            action_params: "cancel",
          },
        },
        uid: uid,
      };
    default:
      break;
  }
};
