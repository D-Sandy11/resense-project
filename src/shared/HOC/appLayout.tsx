import React from "react";
import { Outlet } from "react-router";

import { AntdLayout } from "@/core/AntdWrappers";
import CustomHeader from "@/shared/CustomHeader";
import CustomSidebar from "@/shared/CustomSidebar";

const { Header, Content, Sider } = AntdLayout;

const appLayout = (wrappedComponent: React.ReactNode, isHeader: boolean, isSidebar: boolean) => {
  return (
    <>
      <AntdLayout style={{ height: "100vh" }}>
        {isSidebar && (
          <Sider theme="light" trigger={null}>
            <CustomSidebar />
          </Sider>
        )}
        <AntdLayout>
          {isHeader && (
            <Header style={{ backgroundColor: "white" }}>
              <CustomHeader />
            </Header>
          )}

          <Content>{wrappedComponent}</Content>
        </AntdLayout>
      </AntdLayout>
      <Outlet />
    </>
  );
};

export default appLayout;
