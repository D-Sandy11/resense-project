import React, { useState, useEffect } from "react";
import { AntdButton, AntdFlex, AntdTabs } from "@/core/AntdWrappers";
import { Link, Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";

interface TabItem {
  key: string;
  label: string;
  children: React.ReactNode;
  disabled?: boolean;
}

interface TabsComponentProps {
  items: TabItem[];
  primaryButtonText?: string;
  handlePrimaryButtonClick?: () => void;
  className?: string;
}

const Tabs: React.FC<TabsComponentProps> = ({ items, primaryButtonText, handlePrimaryButtonClick, className }) => {
  const location = useLocation();
  const [activeKey, setActiveKey] = useState<string>(items[0].key);

  useEffect(() => {
    // Check the current URL and set the active tab accordingly
    const currentPath = location.pathname.split("/").pop();
    const matchingItem = items.find((item) => item.key.split("/*")[0] === currentPath);

    if (matchingItem) {
      setActiveKey(matchingItem.key);
    }
  }, [location.pathname, items]);

  const handleTabChange = (key: string) => {
    setActiveKey(key);
  };

  const ExtraContent = {
    right: (
      <AntdButton type="primary" onClick={handlePrimaryButtonClick}>
        {primaryButtonText}
      </AntdButton>
    ),
  };

  return (
    <AntdFlex vertical className={`rs-tab-wrap flex-1 ovf-y ${className}`}>
      <AntdFlex vertical gap="middle" className="rs-tabs">
        <AntdTabs
          activeKey={activeKey}
          onChange={handleTabChange}
          tabBarExtraContent={primaryButtonText ? ExtraContent : ""}
        >
          {items.map((item) => (
            <AntdTabs.TabPane
              tab={
                <Link className="fs-3 pb-1 py-1" to={item.key}>
                  {item.label}
                </Link>
              }
              disabled={item?.disabled || false}
              key={item.key}
            />
          ))}
        </AntdTabs>
      </AntdFlex>
      <AntdFlex vertical gap="middle" className="rs-tab-body flex-1 ovf-y">
        <Routes>
          <Route index element={<Navigate to={activeKey} replace />} />
          {items.map((item) => (
            <Route key={item.key} path={item.key} element={item.children} />
          ))}
          <Route path="*" element={<Navigate to={activeKey} replace />} />
        </Routes>
        <Outlet />
      </AntdFlex>
    </AntdFlex>
  );
};

export default Tabs;
