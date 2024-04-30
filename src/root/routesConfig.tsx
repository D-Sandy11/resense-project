import { ReactElement } from "react";

import NotFound from "@/shared/NotFound";
import LandingPageContainer from "@/features/LandingPage/containers";
import AccessList from "@/features/LandingPage/components/AccessList";
import InvalidInvitation from "@/features/LandingPage/components/InvalidInvitation";

import Dashboard from "@/features/Dashboard";
// import BasicDetailContainer from "@/features/Settings/containers/UniOrInstiDetails/BasicDetailContainer";
// import BluNodeDetailContainer from "@/features/Settings/containers/UniOrInstiDetails/BluNodeDetailContainer";

import { ROUTES } from "@/utils/constants/routeConstants";
import Settings from "@/features/Settings";

const { NOT_FOUND, LANDING_PAGE, ACCESS_LIST, INVALID_INVITATION, DASHBOARD, SETTINGS } = ROUTES;

export interface IRoutesConfig {
  key: string;
  path: string;
  element: ReactElement;
  isProtected: boolean;
  isClient: boolean;
  isHeader: boolean;
  isSidebar: boolean;
}

const routesConfig: Array<IRoutesConfig> = [
  {
    key: "notFound",
    path: NOT_FOUND,
    element: <NotFound />,
    isProtected: false,
    isClient: true,
    isHeader: false,
    isSidebar: false,
  },
  {
    key: "landingPage",
    path: LANDING_PAGE,
    element: <LandingPageContainer />,
    isProtected: false,
    isClient: true,
    isHeader: false,
    isSidebar: false,
  },
  {
    key: "accessList",
    path: ACCESS_LIST,
    element: <AccessList />,
    isProtected: true,
    isClient: false,
    isHeader: false,
    isSidebar: false,
  },
  {
    key: "invalidInvitation",
    path: INVALID_INVITATION,
    element: <InvalidInvitation />,
    isProtected: false,
    isClient: true,
    isHeader: false,
    isSidebar: false,
  },
  {
    key: "dashboard",
    path: DASHBOARD,
    element: <Dashboard />,
    isProtected: true,
    isClient: true,
    isHeader: true,
    isSidebar: true,
  },
  {
    key: "settings",
    path: SETTINGS + "/*",
    element: <Settings />,
    isProtected: true,
    isClient: true,
    isHeader: true,
    isSidebar: false,
  },

  // {
  //   key: "uniInstituteBasicDetails",
  //   path: SETTINGS + UNI_INSTITUTE_DETAILS + UNI_INST_BASIC_DETAILS,
  //   element: <BasicDetailContainer />,
  //   isProtected: true,
  //   isClient: true,
  //   isHeader: true,
  //   isSidebar: false,
  // },
  // {
  //   key: "uniInstituteBluNodeDetails",
  //   path: SETTINGS + UNI_INSTITUTE_DETAILS + UNI_INST_BLUNODE_DETAILS,
  //   element: <BluNodeDetailContainer />,
  //   isProtected: true,
  //   isClient: true,
  //   isHeader: true,
  //   isSidebar: false,
  // },
];

export default routesConfig;
