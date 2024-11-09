import React, { useState, useEffect } from "react";
import { Link, Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";

import { AntdButton, AntdFlex, AntdInput, AntdTabs } from "@/core/AntdWrappers";
import { SearchOutlined } from "@/core/AntdIconsWrappers";
import { themeConfig } from "@/ThemeConfig";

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
  searchPlaceHolderText?: string;
  handleOnClickSearch?: (value: string) => void;
  className?: string;
  tabLevel?: number;
}

const Tabs: React.FC<TabsComponentProps> = ({
  items,
  primaryButtonText,
  handlePrimaryButtonClick,
  searchPlaceHolderText,
  handleOnClickSearch,
  className,
  tabLevel = 1,
}) => {
  const { pathname } = useLocation();
  const [activeKey, setActiveKey] = useState<string>(items[0].key);

  useEffect(() => {
    const pathSegments = pathname.split("/");
    const currentPath = pathSegments[pathSegments.length - tabLevel];

    const matchingItem = items.find((item) => item.key.split("/*")[0] === currentPath);

    if (matchingItem) {
      setActiveKey(matchingItem.key);
    } else {
      setActiveKey(items[0].key);
    }
  }, [pathname, items]);

  const handleTabChange = (key: string) => {
    setActiveKey(key);
  };

  const ExtraContent = {
    right: (
      <>
        <AntdFlex justify="space-between">
          <AntdInput
            className="rs-search-box mr-1 fs-3 py-0.5 rs-search-box-clear"
            placeholder={searchPlaceHolderText}
            prefix={<SearchOutlined className="pr-0.5" style={{ color: themeConfig.token.secondaryGrey }} />}
            onChange={(e) => {
              if (handleOnClickSearch) {
                handleOnClickSearch(e.target.value);
              }
            }}
            allowClear
          />
          <AntdButton type="primary" onClick={handlePrimaryButtonClick}>
            {primaryButtonText}
          </AntdButton>
        </AntdFlex>
      </>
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
