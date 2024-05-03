/* eslint-disable @typescript-eslint/no-explicit-any */
import { AntdMenu } from "@/core/AntdWrappers";
import {
  AppstoreOutlined,
  AuditOutlined,
  UserOutlined,
  CheckOutlined,
  SettingOutlined,
  MailOutlined,
} from "@/core/AntdIconsWrappers";
import { MenuClickEventHandler } from "rc-menu/lib/interface";

const menuItems: any = [
  {
    key: "sub1",
    label: "Navigation One",
    icon: <MailOutlined />,
  },
  {
    key: "sub2",
    label: "Navigation Two",
    icon: <AppstoreOutlined />,
  },
  {
    key: "sub4",
    label: "Navigation Three",
    icon: <SettingOutlined />,
  },
  {
    key: "grp",
    label: "Group",
    type: "group",
    children: [
      { key: "13", label: "Option 13" },
      { key: "14", label: "Option 14" },
    ],
  },
];

export const tabItems: any = (collapsed: boolean | undefined, onClick: MenuClickEventHandler | undefined) => {
  return [
    {
      key: "myDashboard",
      label: "My Dashboard",
      icon: <AppstoreOutlined />,
      children: !collapsed && (
        <AntdMenu
          style={{ width: "10rem", height: "100vh" }}
          theme="light"
          mode="inline"
          defaultSelectedKeys={["sub1"]}
          items={menuItems}
          onClick={onClick}
        />
      ),
    },
    {
      key: "employee",
      label: "Employee",
      icon: <UserOutlined />,
      children: !collapsed && (
        <AntdMenu
          style={{ width: "10rem", height: "100vh" }}
          theme="light"
          mode="inline"
          defaultSelectedKeys={["sub1"]}
          items={menuItems}
        />
      ),
    },
    {
      key: "admission",
      label: "Admission",
      icon: <AuditOutlined />,
      children: !collapsed && (
        <AntdMenu
          style={{ width: "10rem", height: "100vh" }}
          theme="light"
          mode="inline"
          defaultSelectedKeys={["sub1"]}
          items={menuItems}
        />
      ),
    },
    {
      key: "attendance",
      label: "Attendance",
      icon: <CheckOutlined />,
      children: !collapsed && (
        <AntdMenu
          style={{ width: "10rem", height: "100vh" }}
          theme="light"
          mode="inline"
          defaultSelectedKeys={["sub1"]}
          items={menuItems}
        />
      ),
    },
  ];
};
