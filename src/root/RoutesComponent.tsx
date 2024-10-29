import React from "react";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";

import PrivateRoute from "@/root/PrivateRoute";

import routesConfig, { IRoutesConfig } from "./routesConfig";

import { ROUTES } from "@/utils/constants/routeConstants";

const { DASHBOARD } = ROUTES;

const RoutesComponent: React.FC = () => {
  console.log(routesConfig);

  const getRoutes = () =>
    routesConfig.map((route: IRoutesConfig) =>
      route.isProtected ? (
        <React.Fragment key={route.key}>
          <Route path={route.path} key={route.key} element={<PrivateRoute route={route} />} />
          <Route path="*" key="dashboard" element={<Navigate to={DASHBOARD} />} />
        </React.Fragment>
      ) : (
        <Route key={route.key} path={route.path} element={route.element} />
      ),
    );

  return (
    <BrowserRouter>
      <Routes>{getRoutes()}</Routes>
    </BrowserRouter>
  );
};

export default RoutesComponent;
