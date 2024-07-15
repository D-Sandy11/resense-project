import translator from "@/i18n/translator";

import { ROUTES, VISION_AND_MISSION_ROUTES } from "@/utils/constants/routeConstants";

const { NOT_FOUND } = ROUTES;
const { UNIVERSITY_INSTITUTE, DEPARTMENT } = VISION_AND_MISSION_ROUTES;

export const visionAndMissionMenuOptions = () => [
  {
    title: translator("visiosnAndMission.routes.university"),
    path: UNIVERSITY_INSTITUTE,
  },
  {
    title: translator("visiosnAndMission.routes.department"),
    path: DEPARTMENT,
  },
  {
    title: "Not Found",
    path: NOT_FOUND,
  },
];
