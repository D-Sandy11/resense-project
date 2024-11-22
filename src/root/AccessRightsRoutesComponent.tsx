import React, { useEffect } from "react";
import { skipToken } from "@reduxjs/toolkit/query";
import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

import appLayout from "@/shared/HOC/appLayout";

import { useFetchSystemConstantListQuery } from "@/shared/SystemConstant/api";
import { setSystemConstants } from "@/shared/SystemConstant/slice";

import { IRoutesConfig } from "./routesConfig";

const AccessRightsRoutesComponent: React.FC<{ route: IRoutesConfig }> = ({ route }) => {
  const dispatch = useAppDispatch();

  // TODO : remove this once access right is deployed
  // use to fetch the organisation type
  const { data: sessionData } = useAppSelector((state: RootState) => state.login);

  const { data: systemConstantData } = useFetchSystemConstantListQuery(
    sessionData?.attributes?.organisation_type ? {} : skipToken,
  ); //TODO : add route?.hasAccessRight

  useEffect(() => {
    if (systemConstantData) {
      dispatch(setSystemConstants({ systemConstants: systemConstantData?.data }));
    }
  }, [systemConstantData, dispatch]);

  const ComponentToRender = appLayout(route.element, route.isHeader, route.isSidebar);

  return <>{ComponentToRender}</>;
};

export default AccessRightsRoutesComponent;
