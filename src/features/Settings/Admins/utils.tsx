import * as Yup from "yup";

import StatusTagComponent from "@/features/Settings/Admins/components/StatusTagComponent";
import ActionPopoverContainer from "@/features/Settings/Admins/containers/ActionPopoverContainer";

import { IAdminColumn, IModalConfig, IUpdateAdminRequest } from "@/features/Settings/Admins/admins";
import translator from "@/i18n/translator";
import { mobileRegExp, nameRegx } from "@/utils/constants/validateConstant";

import {
  ACTIVATE as ACTIVATE_USER,
  CANCEL_INVITATION,
  DEACTIVATE as DEACTIVATE_USER,
  EDIT as EDIT_USER,
  RESEND_INVITATION,
  ACTIVE,
  INACTIVE,
} from "@/features/Settings/constants";

export const updateAdmiValues = (item: IAdminColumn, inCancelInvitation: boolean) => {
  return inCancelInvitation
    ? { name: item?.name, email: item?.email, contact: item?.contact, invitationCheckbox: false }
    : { name: item?.name, email: item?.email, contact: item?.contact };
};

export const addAdminInitialValues = { name: "", email: "", contact: "" };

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
        contact: Yup.string()
          .matches(mobileRegExp, "settings.admins.modal.contactError")
          .required("settings.admins.modal.contactRequired"),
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
        contact: Yup.string()
          .matches(mobileRegExp, "settings.admins.modal.contactError")
          .required("settings.admins.modal.contactRequired"),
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

// On click of action open respective modal, maintain the selected modal state, toggle the listing popover
export const handleOnActionClick = (
  item: string,
  setSelectedAction: (value: string) => void,
  togglePopoverOpen: () => void,
  toggleModal: () => void,
) => {
  switch (item) {
    case EDIT_USER:
      setSelectedAction(EDIT_USER);
      togglePopoverOpen();
      toggleModal();
      break;
    case ACTIVATE_USER:
      setSelectedAction(ACTIVATE_USER);
      togglePopoverOpen();
      toggleModal();
      break;
    case DEACTIVATE_USER:
      setSelectedAction(DEACTIVATE_USER);
      togglePopoverOpen();
      toggleModal();
      break;
    case RESEND_INVITATION:
      setSelectedAction(RESEND_INVITATION);
      togglePopoverOpen();
      toggleModal();
      break;
    case CANCEL_INVITATION:
      setSelectedAction(CANCEL_INVITATION);
      togglePopoverOpen();
      toggleModal();
      break;
    default:
      break;
  }
};

// This is to fetch params in respective modal for API call
export const getSpecificDataForApiCall = (
  selectedAction: string,
  values: { name: string; email: string; contact: string },
  uid: string,
): IUpdateAdminRequest => {
  switch (selectedAction) {
    case EDIT_USER:
      return {
        params: {
          user: {
            name: values.name,
            contact: values.contact,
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
            contact: values.contact,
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

// TODO: Add Column type when expecting a parameter
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const adminColumns: any = (activeAdminCount: number) => [
  {
    title: translator("settings.admins.table.name"),
    dataIndex: ["attributes", "name"],
    key: "name",
  },
  {
    title: translator("settings.admins.table.nameBlunode"),
    dataIndex: ["attributes", "blunode_acc_name"],
    key: "blunode_acc_name",
  },
  {
    title: translator("settings.admins.table.email"),
    dataIndex: ["attributes", "email"],
    key: "email",
  },
  {
    title: translator("settings.admins.table.contact"),
    dataIndex: ["attributes", "contact"],
    key: "contact",
  },
  {
    title: translator("settings.admins.table.status"),
    dataIndex: ["attributes", "status"],
    key: "status",
    filters: [
      { text: translator("settings.admins.status.active"), value: "active" },
      { text: translator("settings.admins.status.inactive"), value: "inactive" },
      { text: translator("settings.admins.status.invitationSent"), value: "invitation_sent" },
    ],
    onFilter: (value: string, record: { attributes: IAdminColumn }) => record.attributes.status === value,
    render: (item: string) => <StatusTagComponent item={item} />,
  },
  {
    title: translator("settings.admins.table.action"),
    key: "action",
    render: (value: { attributes: IAdminColumn }) => (
      <ActionPopoverContainer item={value.attributes} activeAdminCount={activeAdminCount} />
    ),
  },
];

export default adminColumns;
