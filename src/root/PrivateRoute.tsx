import React, { ReactElement, useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";

import appLayout from "@/shared/HOC/appLayout";

import session from "@/utils/helpers/session";
import { removeClientToken, resetLoginReducer } from "@/features/LandingPage/slice";
import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

import { ROUTES } from "@/utils/constants/routeConstants";

const { LANDING_PAGE, ACCESS_LIST } = ROUTES;
interface IPrivateRoute {
  route: {
    element: ReactElement;
    isClient: boolean;
    isSidebar: boolean;
    isHeader: boolean;
  };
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
      session.clear();
      navigate(LANDING_PAGE);
    }
  }, [clientToken, parentToken]);

  const componentToRender = appLayout(route.element, route.isHeader, route.isSidebar);

  const renderComponent = () => {
    if (clientToken) {
      if (route?.isClient) {
        return componentToRender;
      } else {
        return <Navigate to={LANDING_PAGE} replace={true} />;
      }
    } else if (parentToken) {
      if (!route?.isClient) {
        return componentToRender;
      }
    } else {
      return <Navigate to={LANDING_PAGE} replace={true} />;
    }
  };

  return <>{renderComponent()}</>;
};

export default PrivateRoute;
