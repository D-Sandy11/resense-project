import React from "react";
import { Outlet } from "react-router";

const appLayout = (wrappedComponent: React.ReactNode) => {
  return (
    <>
      <div className="d-flex flex-column flex-1 overflow-auto">{wrappedComponent}</div>
      <Outlet />
    </>
  );
};

export default appLayout;
