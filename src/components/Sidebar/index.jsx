import React from "react";
import { Layout, Menu } from "antd";
import { useNavigate } from "react-router-dom";
import { DesktopOutlined, TeamOutlined } from "@ant-design/icons";

import "./styles.scss";

const SideBar = () => {
  let navigate = useNavigate();
  const items = [
    {
      key: "Dashboard",
      label: "Dashboard",
      icon: <DesktopOutlined />,
      to: "app",
      onClick: () => navigate("/app"),
    },
    {
      key: "Colleges",
      label: "Colleges",
      icon: <TeamOutlined />,
      to: "app/colleges",
      onClick: () => navigate("/app/colleges"),
    },
  ];

  const { Sider } = Layout;

  return (
    <Sider style={{ minHeight: "100vh" }}>
      <div className="demo-logo-vertical" />
      <Menu theme="dark" mode="inline" defaultSelectedKeys={["1"]} items={items} style={{ minHeight: "100vh" }} />
    </Sider>
  );
};

export default SideBar;
