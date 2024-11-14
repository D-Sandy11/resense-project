import React, { useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

import AccessRightsRoutesComponent from "./AccessRightsRoutesComponent";

import { removeClientToken, resetLoginReducer } from "@/features/LandingPage/slice";
import local from "@/utils/helpers/local";
import { ROUTES } from "@/utils/constants/routeConstants";

import { IRoutesConfig } from "./routesConfig";

const { LANDING_PAGE, ACCESS_LIST } = ROUTES;
interface IPrivateRoute {
  route: IRoutesConfig;
}
const PrivateRoute: React.FC<IPrivateRoute> = ({ route }) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { parentToken, clientToken } = useAppSelector((state: RootState) => state.login);

  //if authtoken is not present then clear localstorage and login reducer and redirect user to login page
  useEffect(() => {
    if (!clientToken) {
      if (parentToken) {
        dispatch(removeClientToken());
        navigate(ACCESS_LIST);
      }
    }
    if (!parentToken) {
      dispatch(resetLoginReducer());
      local.clear();
      navigate(LANDING_PAGE);
    }
  }, [clientToken, parentToken]);

  const renderComponent = () => {
    if (clientToken) {
      if (route?.isClient) {
        return <AccessRightsRoutesComponent route={route} />;
      } else {
        return <Navigate to={LANDING_PAGE} replace={true} />;
      }
    } else if (parentToken) {
      if (!route?.isClient) {
        return <AccessRightsRoutesComponent route={route} />;
      }
    } else {
      return <Navigate to={LANDING_PAGE} replace={true} />;
    }
  };

  return <>{renderComponent()}</>;
};

export default PrivateRoute;
