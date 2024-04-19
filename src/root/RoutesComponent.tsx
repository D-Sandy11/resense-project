import React from "react";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";

import PrivateRoute from "@/root/PrivateRoute";

import routesConfig, { IRoutesConfig } from "./routesConfig";

import { ROUTES } from "@/utils/constants/routeConstants";

const { LANDING_PAGE } = ROUTES;

const RoutesComponent: React.FC = () => {
  const getRoutes = () =>
    routesConfig.map((route: IRoutesConfig) =>
      route.isProtected ? (
        <React.Fragment key={route.key}>
          <Route path={route.path} key={route.key} element={<PrivateRoute route={route} />} />
          <Route path="*" key="landingPage" element={<Navigate to={LANDING_PAGE} />} />
        </React.Fragment>
      ) : (
        <React.Fragment key={route.key}>
          <Route key={route.key} path={route.path} element={route.element} />
          <Route path="*" key="landingPage" element={<Navigate to={LANDING_PAGE} />} />
        </React.Fragment>
      ),
    );
  return (
    <BrowserRouter>
      <Routes>{getRoutes()}</Routes>
    </BrowserRouter>
  );
};

export default RoutesComponent;
