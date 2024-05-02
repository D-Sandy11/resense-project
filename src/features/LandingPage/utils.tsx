import { ArrowRightOutlined } from "@/core/AntdIconsWrappers";
import { IItem } from "@/features/LandingPage/LandingPage";

export const accessListColumns = (handleConnect: (item: IItem) => void) => {
  return [
    {
      title: "Logo",
      dataIndex: "logo",
      key: "logo",
    },
    {
      title: "Connect to",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Role",
      dataIndex: "userType",
      key: "userType",
    },
    {
      title: "Action",
      key: "contact_no",
      render: (item: IItem) => <ArrowRightOutlined onClick={() => handleConnect(item)} />,
    },
  ];
};
