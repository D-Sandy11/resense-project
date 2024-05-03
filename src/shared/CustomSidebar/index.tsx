import React, { useState } from "react";

import { AntdTabs } from "@/core/AntdWrappers";
import { MenuProps } from "antd";
import { useNavigate } from "react-router-dom";
import { tabItems } from "./utils";
import { RootState } from "@/redux/store";
import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";
import { setMenuCollapsed } from "@/features/Dashboard/slice";

const CustomSidebar: React.FC = () => {
  const [activeKey, setActiveKey] = useState<string>("myDashboard");
  const dispatch = useAppDispatch();

  const { isMenuCollapsed } = useAppSelector((state: RootState) => state.app);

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
    dispatch(setMenuCollapsed({ collapsed: false }));

    console.log(value);
  };

  return (
    <AntdTabs
      style={{ height: "100vh" }}
      tabPosition="left"
      activeKey={activeKey}
      items={tabItems(isMenuCollapsed, onClick)}
      onChange={handleTabChange}
      onTabClick={handleOnTabClick}
    />
  );
};

export default CustomSidebar;
