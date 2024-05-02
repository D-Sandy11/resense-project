import { ArrowRightOutlined } from "@/core/AntdIconsWrappers";
import { IItem } from "@/features/LandingPage/LandingPage";
import logo from "@/assets/images/college-logo.png";

export const accessListColumns = (handleConnect: (item: IItem) => void) => {
  return [
    {
      title: "Logo",
      dataIndex: "logo",
      key: "logo",
      render: () => <img src={logo} alt="Logo" width={40} height={40} />,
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
