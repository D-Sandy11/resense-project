import React from "react";
import { Outlet } from "react-router";
import { useAppSelector } from "@/redux/reduxHooks";

import { AntdLayout } from "@/core/AntdWrappers";
import CustomHeader from "@/shared/CustomHeader";
import CustomSidebar from "@/shared/CustomSidebar";
import { RootState } from "@/redux/store";

const { Header, Content, Sider } = AntdLayout;

const appLayout = (wrappedComponent: React.ReactNode, isHeader: boolean, isSidebar: boolean) => {
  const { isMenuCollapsed } = useAppSelector((state: RootState) => state.sidebar);

  return (
    <>
      <div className="d-flex flex-column flex-1 ovf-y">
        {isHeader && (
          <Header className="site-header p-0">
            <CustomHeader />
          </Header>
        )}
        <AntdLayout className="d-flex flex-column flex-1 ovf-y pb-1 px-1">
          {isSidebar && (
            <Sider
              trigger={null}
              className={`dashboard-sider d-flex flex-column flex-1 ovf-y ${isMenuCollapsed ? "sidebar-collapsed" : ""}`}
            >
              <CustomSidebar />
            </Sider>
          )}
          <Content className="d-flex flex-column flex-1 ovf-y">{wrappedComponent}</Content>
        </AntdLayout>
      </div>
      <Outlet />
    </>
  );
};

export default appLayout;
