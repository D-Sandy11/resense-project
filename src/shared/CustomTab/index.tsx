import React, { useState } from "react";
import { AntdButton, AntdFlex, AntdTabs } from "@/core/AntdWrappers";
import { Link, Navigate, Outlet, Route, Routes } from "react-router-dom";

interface TabItem {
  key: string;
  label: string;
  children: React.ReactNode;
}

interface TabsComponentProps {
  items: TabItem[];
  primaryButtonText?: string;
  handlePrimaryButtonClick?: () => void;
}

const Tabs: React.FC<TabsComponentProps> = ({ items, primaryButtonText, handlePrimaryButtonClick }) => {
  // First tab item in array will be index item and default path
  // Add /* to parent route to make these subroute work.

  const [activeKey, setActiveKey] = useState<string>(items[0].key);

  const handleTabChange = (key: string) => {
    setActiveKey(key);
  };

  const ExtraContent = {
    right: <AntdButton onClick={handlePrimaryButtonClick}>{primaryButtonText}</AntdButton>,
  };

  return (
    <>
      <AntdFlex vertical gap="middle">
        <AntdTabs
          activeKey={activeKey}
          onChange={handleTabChange}
          tabBarExtraContent={primaryButtonText ? ExtraContent : ""}
        >
          {items.map((item) => (
            <AntdTabs.TabPane tab={<Link to={item.key}>{item.label}</Link>} key={item.key}>
              {item.children}
            </AntdTabs.TabPane>
          ))}
        </AntdTabs>
      </AntdFlex>
      <AntdFlex vertical gap="middle">
        <Routes>
          <Route index element={<Navigate to={activeKey} replace />} />
          {items.map((item) => (
            <Route key={item.key} path={item.key} element={item.children} />
          ))}
          <Route path="*" element={<Navigate to={activeKey} replace />} />
        </Routes>
        <Outlet />
      </AntdFlex>
    </>
  );
};

export default Tabs;
