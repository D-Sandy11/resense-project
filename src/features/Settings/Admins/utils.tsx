import * as Yup from "yup";

import StatusTagComponent from "@/features/Settings/Admins/components/StatusTagComponent";
import ActionPopoverContainer from "@/features/Settings/Admins/containers/ActionPopoverContainer";

import {
  IAdminColumn,
  IFormValues,
  IUpdateAdminFormData,
  IUpdateAdminRequest,
} from "@/features/Settings/Admins/admins";
import translator from "@/i18n/translator";
import { mobileRegExp, nameRegx } from "@/utils/constants/validateConstant";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";
import {
  ACTIVATE,
  CANCEL_INVITATION,
  DEACTIVATE,
  EDIT,
  RESEND_INVITATION,
  ACTIVE,
  INACTIVE,
} from "@/features/Settings/constants";
import { AntdFlex, AntdTypography } from "@/core/AntdWrappers";
import { humanizeText } from "@/utils/textUtils";

export const updateAdmiValues = (item: IUpdateAdminFormData, inCancelInvitation: boolean) => {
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
          .max(20, "settings.admins.modal.nameErrorMax")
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
          .max(20, "settings.admins.modal.nameErrorMax")
          .required("settings.admins.modal.nameRequired"),
        email: Yup.string()
          .email("settings.admins.modal.emailValidRequired")
          .required("settings.admins.modal.emailRequired"),
        contact: Yup.string()
          .matches(mobileRegExp, "settings.admins.modal.contactError")
          .required("settings.admins.modal.contactRequired"),
      });

//Action list constant
export const actionListArray: Array<IAction> = [
  {
    key: EDIT,
    value: "modal.edit",
    modalTitle: "settings.admins.modalTitle.edit",
  },
  {
    key: ACTIVATE,
    value: "modal.activate",
    modalTitle: "settings.admins.modalTitle.activate",
  },
  {
    key: DEACTIVATE,
    value: "modal.deactivate",
    modalTitle: "settings.admins.modalTitle.deactivate",
  },
  {
    key: RESEND_INVITATION,
    value: "modal.resendInvitation",
    modalTitle: "settings.admins.modalTitle.resendInvitation",
  },
  {
    key: CANCEL_INVITATION,
    value: "modal.cancelInvitation",
    modalTitle: "settings.admins.modalTitle.cancelInvitation",
  },
];

//To filter the list according to status of the user
const filterActionList = (data: Array<IAction>, keys: Array<string>) =>
  data.filter((item: IAction) => keys.includes(item.key));

// Action listing handling according to the status:
// active => if(isCurrentUser || minimunActiveCount<=2)'Edit' else 'Edit','Deactivate'
// inactive => 'Activate'
// invitation sent =>  'Edit','Resend', 'Cancel'

export const handleActionList = (
  status: string,
  setActionList: (value: Array<IAction>) => void,
  isCurrentUser: boolean,
  activeAdminCount: number,
) => {
  if (status === ACTIVE) {
    return setActionList(
      !(isCurrentUser || activeAdminCount <= 2)
        ? filterActionList(actionListArray, [EDIT, DEACTIVATE])
        : filterActionList(actionListArray, [EDIT]),
    );
  } else if (status === INACTIVE) {
    return setActionList(filterActionList(actionListArray, [ACTIVATE]));
  } else {
    return setActionList(filterActionList(actionListArray, [EDIT, RESEND_INVITATION, CANCEL_INVITATION]));
  }
};

// This is to fetch params in respective modal for API call
export const getSpecificDataForApiCall = (
  selectedAction: string,
  values: IFormValues,
  uid: string,
): IUpdateAdminRequest => {
  switch (selectedAction) {
    case EDIT:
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
    case ACTIVATE:
      return {
        params: {
          user: {
            action_params: "active",
          },
        },
        uid: uid,
      };
    case DEACTIVATE:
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
    dataIndex: ["attributes", "admin", "data", "attributes", "name"],
    key: "name",
  },
  {
    title: translator("settings.admins.table.nameBlunode"),
    dataIndex: ["attributes", "blunode_acc_name"],
    key: "blunode_acc_name",
  },
  {
    title: translator("settings.admins.table.email"),
    dataIndex: ["attributes", "admin", "data", "attributes", "email"],
    key: "email",
  },
  {
    title: translator("settings.admins.table.contact"),
    dataIndex: ["attributes", "admin", "data", "attributes", "contact"],
    key: "contact",
  },
  {
    title: translator("settings.admins.table.status"),
    dataIndex: ["attributes", "login_status"],
    key: "status",
    filters: [
      { text: translator("settings.admins.status.active"), value: "active" },
      { text: translator("settings.admins.status.inactive"), value: "inactive" },
      { text: translator("settings.admins.status.invitationSent"), value: "invitation_sent" },
    ],
    onFilter: (value: string, record: { attributes: IAdminColumn }) => record.attributes.login_status === value,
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


export const StatusIndicators = () => {
  return (
    <AntdFlex align="center" gap={10}>
      <div title={humanizeText("active")} className="status _green"></div>
      <AntdTypography>{translator("settings.status.active")}</AntdTypography>

      <div title={humanizeText("invitationExpired")} className="status _yellow"></div>
      <AntdTypography>{translator("settings.status.invitationExpired")}</AntdTypography>

      <div title={humanizeText("inactive")} className="status _red"></div>
      <AntdTypography>{translator("settings.status.inactive")}</AntdTypography>
    </AntdFlex>
  );
};

