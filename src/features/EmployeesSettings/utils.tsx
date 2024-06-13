import { ROUTES, EMPLOYEE_ROUTES } from "@/utils/constants/routeConstants";
import translator from "@/i18n/translator";

const { NOT_FOUND } = ROUTES;
const { GENDER, APPOINTMENT_TYPE, DESIGNATION } = EMPLOYEE_ROUTES;

export const employeesMenuOptions = () => [
  {
    title: translator("employeeMasters.menuOptions.gender"),
    path: GENDER,
  },
  {
    title: translator("employeeMasters.menuOptions.designation"),
    path: DESIGNATION,
  },
  {
    title: translator("employeeMasters.menuOptions.appotintmentType"),
    path: APPOINTMENT_TYPE,
  },
  {
    title: "Not Found",
    path: NOT_FOUND,
  },
];
