import React, { useState } from "react";

import { AntdFlex, AntdTabs } from "@/core/AntdWrappers";
import { tabItems } from "./utils";
import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";
import { setMenuCollapsed } from "@/shared/CustomSidebar/slice";
import MenuComponents from "./MenuComponents";
import { RootState } from "@/redux/store";

const CustomSidebar: React.FC = () => {
  const [activeKey, setActiveKey] = useState<string>("dashboard");
  const dispatch = useAppDispatch();

  const { isMenuCollapsed } = useAppSelector((state: RootState) => state.sidebar);

  const handleTabChange = (key: string) => {
    setActiveKey(key);
  };

  const handleOnTabClick = (value: string) => {
    //TODO: need to handle onclick
    dispatch(setMenuCollapsed({ collapsed: false }));
    console.log(value);
  };

  return (
    <AntdFlex className="ovf-y flex-1 flex-column">
      <AntdFlex className="ovf-y flex-1 flex-row">
        <AntdTabs
          className="sidebar-menu"
          tabPosition="left"
          hideAdd
          activeKey={activeKey}
          items={tabItems}
          onChange={handleTabChange}
          onTabClick={handleOnTabClick}
        />
        {!isMenuCollapsed && <MenuComponents activeKey={activeKey} />}
      </AntdFlex>
    </AntdFlex>
  );
};

export default CustomSidebar;
