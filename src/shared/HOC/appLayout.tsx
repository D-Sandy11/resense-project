import React from "react";
import { Outlet } from "react-router";

import { AntdFlex, AntdLayout } from "@/core/AntdWrappers";
import CustomHeader from "@/shared/CustomHeader";
import CustomSidebar from "@/shared/CustomSidebar";

const { Header, Content, Sider } = AntdLayout;

const appLayout = (wrappedComponent: React.ReactNode, isHeader: boolean, isSidebar: boolean) => {
  return (
    <>
      <div className="d-flex flex-1 overflow-auto">
        {isSidebar && (
          <Sider theme="light" trigger={null} width="35%">
            <CustomSidebar />
          </Sider>
        )}
        <AntdFlex className="d-flex flex-column flex-1 overflow-auto">
          {isHeader && (
            <Header style={{ backgroundColor: "white" }}>
              <CustomHeader />
            </Header>
          )}

          <Content className="d-flex flex-column flex-1 overflow-auto">{wrappedComponent}</Content>
        </AntdFlex>
      </div>
      <Outlet />
    </>
  );
};

export default appLayout;
