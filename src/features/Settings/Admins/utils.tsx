import * as Yup from "yup";

import StatusTagComponent from "@/features/Settings/Admins/components/StatusTagComponent";
import ActionPopoverContainer from "@/features/Settings/Admins/containers/ActionPopoverContainer";
import { IAdminColumn } from "@/features/Settings/Admins/admins";

export const addAdminInitialValues = {
  name: "",
  email: "",
};

export const validationSchema = Yup.object().shape({
  name: Yup.string().required(),
  email: Yup.string().email().required(),
});

export const adminData = [
  {
    key: "asdajjk",
    name: "Suraj Ronge",
    name_blunode: "SB Ronge",
    email: "sampleemail@gmail.com",
    contact_no: "96543215",
    status: "active",
  },
  {
    key: "asdajjdsk",
    name: "Rutuja Dhokchaule",
    name_blunode: "Rutu Dhokchaule",
    email: "sampleemail@gmail.com",
    contact_no: "96543215",
    status: "inactive",
  },
  {
    key: "asdajjkgfhg",
    name: "mahima Tripathi",
    name_blunode: "MT Tripathi",
    email: "sampleemail@gmail.com",
    contact_no: "96543215",
    status: "invitation_sent",
  },
];

const adminColumns = [
  {
    title: "Name",
    dataIndex: "name",
    key: "name",
  },
  {
    title: "Name(as per BluNode Account) ",
    dataIndex: "name_blunode",
    key: "name_blunode",
  },
  {
    title: "Email",
    dataIndex: "email",
    key: "email",
  },
  {
    title: "Contact No.",
    dataIndex: "contact_no",
    key: "contact_no",
  },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    render: (item: string) => <StatusTagComponent item={item} />,
  },
  {
    title: "Action",
    key: "action",
    render: (item: IAdminColumn) => <ActionPopoverContainer item={item} />,
  },
];

export default adminColumns;
