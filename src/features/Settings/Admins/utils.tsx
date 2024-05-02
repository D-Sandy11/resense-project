import { AntdTag } from "@/core/AntdWrappers";
import { humanizeText } from "@/utils/textUtils";
import ActionPopover from "./components/ActionPopover";
import { BLUE, GREEN, RED } from "../constants";

export const statusColumn = (item: string) => {
  let colorType = GREEN;
  if (item === "active") {
    colorType = GREEN;
  } else if (item === "inactive") {
    colorType = RED;
  } else if (item === "invitation_sent") {
    colorType = BLUE;
  } else {
    colorType = GREEN;
  }

  return <AntdTag color={colorType}>{humanizeText(item)}</AntdTag>;
};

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
    render: (item: string) => statusColumn(item),
  },
  {
    title: "Action",
    key: "action",
    render: () => <ActionPopover />,
  },
];

export default adminColumns;
