import React, { useState } from "react";

import { AntdButton, AntdFlex, AntdTabs } from "@/core/AntdWrappers";
import { MenuOutlined } from "@/core/AntdIconsWrappers";
import { MenuProps } from "antd";
import { useNavigate } from "react-router-dom";
import { tabItems } from "./utils";

const CustomSidebar: React.FC = () => {
  const [activeKey, setActiveKey] = useState<string>("myDashboard");

  const [collapsed, setCollapsed] = useState(false);

  const handleTabChange = (key: string) => {
    setActiveKey(key);
  };

  const navigate = useNavigate();

  const onClick: MenuProps["onClick"] = (e) => {
    //handle navigations here
    if (e.key === "sub1") {
      navigate("/settings");
    }
  };

  const handleOnTabClick = (value: string) => {
    //TODO: need to handle onclick
    console.log(value);
  };

  return (
    <AntdFlex vertical gap="middle">
      <AntdButton
        type="text"
        icon={<MenuOutlined />}
        onClick={() => setCollapsed(!collapsed)}
        style={{
          fontSize: "16px",
          width: 50,
          height: 50,
        }}
      />
      <AntdTabs
        style={{ height: "100vh" }}
        tabPosition="left"
        activeKey={activeKey}
        items={tabItems(collapsed, onClick)}
        onChange={handleTabChange}
        onTabClick={handleOnTabClick}
      />
    </AntdFlex>
  );
};

export default CustomSidebar;
