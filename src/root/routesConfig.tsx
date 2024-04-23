import { ReactElement } from "react";

import NotFound from "@/shared/NotFound";
import LandingPageContainer from "@/features/LandingPage/containers";
import AccessList from "@/features/LandingPage/components/AccessList";
import InvalidInvitation from "@/features/LandingPage/components/InvalidInvitation";

import Dashboard from "@/features/Dashboard";
import AcademicYears from "@/features/Settings/containers";
import BasicDetailContainer from "@/features/Settings/containers/UniOrInstiDetails/BasicDetailContainer";
import BluNodeDetailContainer from "@/features/Settings/containers/UniOrInstiDetails/BluNodeDetailContainer";
import UniOrInstiDetails from "@/features/Settings/containers/UniOrInstiDetails";

import { ROUTES, SETTINGS_ROUTES } from "@/utils/constants/routeConstants";

const { NOT_FOUND, LANDING_PAGE, ACCESS_LIST, INVALID_INVITATION, DASHBOARD, SETTINGS } = ROUTES;
const { UNI_INSTITUTE_DETAILS, UNI_INST_BASIC_DETAILS, UNI_INST_BLUNODE_DETAILS, ACADEMIC_YEARS_DETAILS } =
  SETTINGS_ROUTES;

export interface IRoutesConfig {
  key: string;
  path: string;
  element: ReactElement;
  isProtected: boolean;
  isClient: boolean;
}

const routesConfig: Array<IRoutesConfig> = [
  {
    key: "notFound",
    path: NOT_FOUND,
    element: <NotFound />,
    isProtected: false,
    isClient: true,
  },
  {
    key: "landingPage",
    path: LANDING_PAGE,
    element: <LandingPageContainer />,
    isProtected: false,
    isClient: true,
  },
  {
    key: "accessList",
    path: ACCESS_LIST,
    element: <AccessList />,
    isProtected: true,
    isClient: false,
  },
  {
    key: "invalidInvitation",
    path: INVALID_INVITATION,
    element: <InvalidInvitation />,
    isProtected: false,
    isClient: true,
  },
  {
    key: "dashboard",
    path: DASHBOARD,
    element: <Dashboard />,
    isProtected: true,
    isClient: true,
  },
  {
    key: "uniInstituteBluNodeDetails",
    path: SETTINGS + UNI_INSTITUTE_DETAILS,
    element: <UniOrInstiDetails />,
    isProtected: true,
    isClient: true,
  },
  {
    key: "uniInstituteBasicDetails",
    path: SETTINGS + UNI_INSTITUTE_DETAILS + UNI_INST_BASIC_DETAILS,
    element: <BasicDetailContainer />,
    isProtected: true,
    isClient: true,
  },
  {
    key: "uniInstituteBluNodeDetails",
    path: SETTINGS + UNI_INSTITUTE_DETAILS + UNI_INST_BLUNODE_DETAILS,
    element: <BluNodeDetailContainer />,
    isProtected: true,
    isClient: true,
  },
  {
    key: "academicYear",
    path: SETTINGS + ACADEMIC_YEARS_DETAILS,
    element: <AcademicYears />,
    isProtected: true,
    isClient: true,
  },
];

export default routesConfig;
