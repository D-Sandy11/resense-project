import { ArrowRightOutlined } from "@/core/AntdIconsWrappers";
import { IUser } from "@/features/LandingPage/LandingPage";
import logo from "@/assets/images/college-logo.png";
import { AntdTooltip } from "@/core/AntdWrappers";

export const accessListColumns = (handleConnect: (item: IUser) => void, tooltipText: string) => {
  return [
    {
      title: "Logo",
      dataIndex: ["attributes", "logo"],
      key: "logo",
      render: () => <img src={logo} alt="Logo" width={40} height={40} />,
    },
    {
      title: "Connect to",
      dataIndex: ["attributes", "organisation_name"],
      key: "organisation_name",
    },
    {
      title: "Role",
      dataIndex: ["attributes", "user_type"],
      key: "userType",
    },
    {
      title: "Action",
      key: "connect",
      render: (item: { attributes: IUser }) => (
        <AntdTooltip title={tooltipText}>
          <ArrowRightOutlined onClick={() => handleConnect(item.attributes)} />
        </AntdTooltip>
      ),
    },
  ];
};
