import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { MenuProps } from "antd";
import { AntdMenu } from "@/core/AntdWrappers";

import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

import {
  MenuItem,
  admissionMenu,
  attendanceMenu,
  dashboardMenu,
  employeeMenu,
  vissionAndMissionMenu,
  academics,
} from "@/shared/CustomSidebar/utils";

import {
  ADMISSION,
  ATTENDANCE,
  DASHBOARD,
  EMPLOYEE,
  VISIONANDMISSION,
  ACADEMICS,
} from "@/shared/CustomSidebar/constants";
import { ACADEMICS_ROUTES } from "@/utils/constants/routeConstants";

const {
  COURSE_MASTER,
  TOOLS_ROUTES,
  GENERAL_SESSIONS,
  ACADEMIC_HOLIDAYS,
  TIME_TABLES,
  CURR_SCHEME,
  BATCH_SCHEME,
  DAYFORMAT_SETTINGS,
} = ACADEMICS_ROUTES;
import { EMPLOYEES_ROUTES, ROUTES } from "@/utils/constants/routeConstants";

interface IMenuComponents {
  activeKey: string;
}

const MenuComponents: React.FC<IMenuComponents> = ({ activeKey }) => {
  const organisation_type = useAppSelector((state: RootState) => state.login.data?.attributes?.organisation_type);

  const [menu, setMenu] = useState<MenuItem[]>(dashboardMenu);
  const { SETTINGS } = ROUTES;

  const navigate = useNavigate();

  const onClick: MenuProps["onClick"] = (e) => {
    switch (e.key) {
      case "sub1":
        navigate(SETTINGS);
        break;
      case "formFields":
        navigate("/employees/employee-settings/form-fields");
        break;
      case "masters":
        navigate("/employees/employee-settings/masters");
        break;
      case "employee-record":
        navigate("/employees/employee-records");
        break;
      case "univeristyInstitute":
        navigate("/vision-and-mission/univeristy-institute");
        break;
      case "department":
        navigate("/vision-and-mission/department");
        break;
      case "courseMasters":
        navigate(COURSE_MASTER);
        break;
      case "employee-logins":
        navigate(`${ROUTES.EMPLOYEES}/${EMPLOYEES_ROUTES.EMPLOYEE_LOGINS}`);
        break;
      case "questionBank":
        navigate(`${ROUTES.ACADEMICS}/${ACADEMICS_ROUTES.QUESTION_BANK}`);
        break;
      case "tools":
        navigate(TOOLS_ROUTES);
        break;
      case "timetable":
        navigate(TIME_TABLES);
        break;
      case "curriculum-scheme":
        navigate(CURR_SCHEME);
        break;
      case "generalSessions":
        navigate(GENERAL_SESSIONS);
        break;
      case "academicHolidays":
        navigate(ACADEMIC_HOLIDAYS);
        break;
      case "batch-scheme-mapping":
        navigate(BATCH_SCHEME);
        break;
      case "dayformatSettings":
        navigate(DAYFORMAT_SETTINGS);
        break;
      default:
        navigate("/dashboard");
        break;
    }
  };

  useEffect(() => {
    switch (activeKey) {
      case DASHBOARD:
        setMenu(dashboardMenu);
        break;
      case EMPLOYEE:
        setMenu(employeeMenu());
        break;
      case ADMISSION:
        setMenu(admissionMenu);
        break;
      case ATTENDANCE:
        setMenu(attendanceMenu);
        break;
      case VISIONANDMISSION:
        setMenu(vissionAndMissionMenu(organisation_type));
        break;
      case ACADEMICS:
        setMenu(academics());
        break;
      default:
        break;
    }
  }, [activeKey]);

  return (
    <AntdMenu
      style={{ width: "12rem" }}
      className="sidebar-sub-menu ovf-y"
      theme="light"
      mode="inline"
      defaultSelectedKeys={[dashboardMenu[0]?.key as string]}
      items={menu}
      onClick={onClick}
    />
  );
};

export default MenuComponents;
