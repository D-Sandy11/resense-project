import { ReactElement } from "react";

import NotFound from "@/shared/NotFound";

import { NOT_FOUND, LANDING_PAGE, ACCESS_LIST } from "@/utils/constants/routeConstants";
import LandingPageContainer from "@/features/LandingPage/containers";
import AccessListComponent from "@/features/LandingPage/components/AccessListComponent";

export interface IRoutesConfig {
  key: string;
  path: string;
  element: ReactElement;
  isProtected: boolean;
}

const routesConfig: Array<IRoutesConfig> = [
  {
    key: "notFound",
    path: NOT_FOUND,
    element: <NotFound />,
    isProtected: false,
  },
  {
    key: "dashboard",
    path: LANDING_PAGE,
    element: <LandingPageContainer />,
    isProtected: false,
  },
  {
    key: "accesses",
    path: ACCESS_LIST,
    element: <AccessListComponent />,
    isProtected: false,
  },
];

export default routesConfig;
