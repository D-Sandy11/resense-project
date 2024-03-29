import React, { ReactElement, useEffect } from "react";
import { Navigate } from "react-router-dom";

import appLayout from "@/shared/HOC/appLayout";

import session from "@/utils/helpers/session";

import { LANDING_PAGE } from "@/utils/constants/routeConstants";

interface IPrivateRoute {
  route: {
    element: ReactElement;
  };
}
const PrivateRoute: React.FC<IPrivateRoute> = ({ route }) => {
  const authToken = session.getItem("token");

  //if authtoken is not present then clear localstorage and login reducer and redirect user to login page
  useEffect(() => {
    if (!authToken) {
      sessionStorage.clear();
    }
  }, [authToken]);

  const componentToRender = appLayout(route.element);
  return authToken ? componentToRender : <Navigate to={LANDING_PAGE} replace={true} />;
};

export default PrivateRoute;
