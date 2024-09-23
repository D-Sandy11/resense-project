import { ReactElement } from "react";

import NotFound from "@/shared/NotFound";
import LandingPageContainer from "@/features/LandingPage/containers";
import AccessList from "@/features/LandingPage/components/AccessList";
import InvalidInvitation from "@/features/LandingPage/components/InvalidInvitation";

import Dashboard from "@/features/Dashboard";

import { ROUTES } from "@/utils/constants/routeConstants";

import Settings from "@/features/Settings";
import Employees from "@/features/Employees";
import VisionAndMission from "@/features/VisionAndMission";
import UnderDevelopmentPage from "@/shared/UnderDevelopmentPage";
import Academics from "@/features/Academics";

const {
  NOT_FOUND,
  UNDER_DEVELOPMENT_PAGE,
  LANDING_PAGE,
  ACCESS_LIST,
  INVALID_INVITATION,
  DASHBOARD,
  SETTINGS,
  EMPLOYEES,
  VISION_AND_MISSION,
  ACADEMICS,
} = ROUTES;

export interface IRoutesConfig {
  key: string;
  path: string;
  element: ReactElement;
  isProtected: boolean;
  isClient: boolean;
  isHeader: boolean;
  isSidebar: boolean;
  action?: string;
  resource?: string;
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
    resource: "",
    action: "",
  },
  {
    key: "underDevelopmentPage",
    path: UNDER_DEVELOPMENT_PAGE,
    element: <UnderDevelopmentPage />,
    isProtected: true,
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
  {
    key: "employees",
    path: EMPLOYEES + "/*",
    element: <Employees />,
    isProtected: true,
    isClient: true,
    isHeader: true,
    isSidebar: true,
  },
  {
    key: "vissionAndMission",
    path: VISION_AND_MISSION + "/*",
    element: <VisionAndMission />,
    isProtected: true,
    isClient: true,
    isHeader: true,
    isSidebar: true,
  },
  {
    key: "academics",
    path: ACADEMICS + "/*",
    element: <Academics />,
    isProtected: true,
    isClient: true,
    isHeader: true,
    isSidebar: true,
  },
];

export default routesConfig;
