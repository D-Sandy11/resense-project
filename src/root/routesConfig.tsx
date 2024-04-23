import { ReactElement } from "react";

import NotFound from "@/shared/NotFound";

import LandingPageContainer from "@/features/LandingPage/containers";
import AccessListComponent from "@/features/LandingPage/components/AccessListComponent";
import AcademicYears from "@/features/Settings/containers";

import { ROUTES, SETTINGS_ROUTES } from "@/utils/constants/routeConstants";
import BasicDetailContainer from "@/features/Settings/containers/UniOrInstiDetails/BasicDetailContainer";
import BluNodeDetailContainer from "@/features/Settings/containers/UniOrInstiDetails/BluNodeDetailContainer";
import UniOrInstiDetails from "@/features/Settings/containers/UniOrInstiDetails";

const { NOT_FOUND, LANDING_PAGE, ACCESS_LIST, SETTINGS } = ROUTES;
const { UNI_INSTITUTE_DETAILS, UNI_INST_BASIC_DETAILS, UNI_INST_BLUNODE_DETAILS, ACADEMIC_YEARS_DETAILS } =
  SETTINGS_ROUTES;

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
    key: "uniInstituteBluNodeDetails",
    path: SETTINGS + UNI_INSTITUTE_DETAILS,
    element: <UniOrInstiDetails />,
    isProtected: false,
  },
  {
    key: "uniInstituteBasicDetails",
    path: SETTINGS + UNI_INSTITUTE_DETAILS + UNI_INST_BASIC_DETAILS,
    element: <BasicDetailContainer />,
    isProtected: false,
  },
  {
    key: "uniInstituteBluNodeDetails",
    path: SETTINGS + UNI_INSTITUTE_DETAILS + UNI_INST_BLUNODE_DETAILS,
    element: <BluNodeDetailContainer />,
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
