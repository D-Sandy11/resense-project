import React, { useEffect } from "react";
import { skipToken } from "@reduxjs/toolkit/query";
import { useAppDispatch } from "@/redux/reduxHooks";

import appLayout from "@/shared/HOC/appLayout";

import { useFetchSystemConstantListQuery } from "@/shared/SystemConstant/api";
import { setSystemConstants } from "@/shared/SystemConstant/slice";

import { IRoutesConfig } from "./routesConfig";

const AccessRightsRoutesComponent: React.FC<{ route: IRoutesConfig }> = ({ route }) => {
  const dispatch = useAppDispatch();

  const { data: systemConstantData } = useFetchSystemConstantListQuery(route ? {} : skipToken); //TODO : add route?.hasAccessRight

  useEffect(() => {
    if (systemConstantData) {
      dispatch(setSystemConstants({ systemConstants: systemConstantData?.data }));
    }
  }, [systemConstantData, dispatch]);

  const ComponentToRender = appLayout(route.element, route.isHeader, route.isSidebar);

  return <>{ComponentToRender}</>;
};

export default AccessRightsRoutesComponent;
