import { ArrowRightOutlined } from "@/core/AntdIconsWrappers";
import { IUser } from "@/features/LandingPage/LandingPage";
import logo from "@/assets/images/college-logo.png";

export const accessListColumns = (handleConnect: (item: IUser) => void) => {
  return [
    {
      title: "Logo",
      dataIndex: "logo",
      key: "logo",
      render: () => <img src={logo} alt="Logo" width={40} height={40} />,
    },
    {
      title: "Connect to",
      dataIndex: "organisation_name",
      key: "organisation_name",
    },
    {
      title: "Role",
      dataIndex: "user_type",
      key: "userType",
    },
    {
      title: "Action",
      key: "connect",
      render: (item: IUser) => <ArrowRightOutlined onClick={() => handleConnect(item)} />,
    },
  ];
};
