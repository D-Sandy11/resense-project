import { ReactElement } from "react";

import NotFound from "@/shared/NotFound";

import LandingPageContainer from "@/features/LandingPage/containers";
import AccessListComponent from "@/features/LandingPage/components/AccessListComponent";

import { ROUTES, SETTINGS_ROUTES } from "@/utils/constants/routeConstants";
import AcademicYears from "@/features/Settings/containers";

const { NOT_FOUND, LANDING_PAGE, ACCESS_LIST, SETTINGS } = ROUTES;

const { ACADEMIC_YEARS_DETAILS } = SETTINGS_ROUTES;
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
  {
    key: "academicYear",
    path: SETTINGS + ACADEMIC_YEARS_DETAILS,
    element: <AcademicYears />,
    isProtected: false,
  },
];

export default routesConfig;
