import { MenuProps, TabsProps } from "antd";

import { AppstoreOutlined, SettingOutlined, MailOutlined } from "@/core/AntdIconsWrappers";
import { IACADEMICS, IADMISSION, IATTENDANCE, IEMPLOYEE, IVISION } from "@/assets/all-svg";

import {
  ACADEMICS,
  ADMISSION,
  ATTENDANCE,
  DASHBOARD,
  EMPLOYEE,
  VISIONANDMISSION,
} from "@/shared/CustomSidebar/constants";
import translator from "@/i18n/translator";
import { AntdTooltip, AntdTypography } from "@/core/AntdWrappers";
import { UNIVERSITY } from "@/features/VisionAndMission/contants";
import { DASHBOARDICON } from "@/assets/all-svg";
import HTMLReactParser from "html-react-parser/lib/index";

export type MenuItem = Required<MenuProps>["items"][number];

const { Text } = AntdTypography;

export const dashboardMenu: MenuItem[] = [
  {
    key: "sub1",
    label: "Dashboard 1",
    icon: <MailOutlined />,
  },
  {
    key: "sub2",
    label: "Dashboard 2",
    icon: <AppstoreOutlined />,
  },
  {
    key: "sub4",
    label: "Dashboard 3",
    icon: <SettingOutlined />,
  },
  {
    key: "grp",
    label: "Group",
    type: "group",
    children: [
      { key: "13", label: "SubMenu 1" },
      { key: "14", label: "SubMenu 2" },
    ],
  },
];

export const employeeMenu = (): MenuItem[] => [
  {
    key: "employee-title",
    label: translator("employeeMenu.employeeTitle"),
  },
  {
    key: "employee-dashboard",
    label: translator("employeeMenu.employeeDashboard"),
  },
  {
    key: "employee-record",
    label: translator("employeeMenu.employeeRecord"),
  },
  {
    key: "employee-logins",
    label: translator("employee.employeeLogin.label"),
  },
  {
    key: "employeeSettings",
    label: translator("employeeMenu.employeeSettings"),
    children: [
      { key: "formFields", label: translator("employeeMenu.formFields") },
      { key: "masters", label: translator("employeeMenu.masters") },
    ],
  },
];

export const admissionMenu: MenuItem[] = [
  {
    key: "sub1",
    label: "Admission 1",
    icon: <MailOutlined />,
  },
  {
    key: "sub2",
    label: "Admission 2",
    icon: <AppstoreOutlined />,
  },
  {
    key: "grp",
    label: "Group",
    type: "group",
    children: [
      { key: "2", label: "SubMenu 1" },
      { key: "2", label: "SubMenu 2" },
      { key: "3", label: "SubMenu 3" },
      { key: "4", label: "SubMenu 4" },
    ],
  },
];

export const attendanceMenu: MenuItem[] = [
  {
    key: "sub1",
    label: "Attendance 1",
  },
  {
    key: "sub2",
    label: "Attendance 2",
  },
  {
    key: "sub3",
    label: "Attendance 3",
  },
];

export const vissionAndMissionMenu = (organisation_type: string): MenuItem[] => [
  {
    key: "VisionMission-Title",
    label: translator("visiosnAndMission.title"),
    children: [
      {
        key: "univeristyInstitute",
        label:
          organisation_type === UNIVERSITY
            ? translator("visiosnAndMission.univeristy")
            : translator("visiosnAndMission.institute"),
      },
      {
        key: "department",
        label: "Department",
      },
    ],
  },
];

export const academics = (): MenuItem[] => [
  {
    key: "Academics-Title",
    label: translator("academics.title"),
  },
  {
    key: "programManagement",
    label: (
      <AntdTypography className="text-wrap text-secondary fs-3">{translator("programManagement.title")}</AntdTypography>
    ),
    children: [
      { key: "curriculum-scheme", label: translator("programManagement.childTitle1") },
      { key: "batch-scheme-mapping", label: translator("programManagement.childTitle3") },
    ],
  },
  {
    key: "courseManagement",
    label: (
      <AntdTypography className="text-wrap text-secondary fs-3">
        {translator("courseMaster.courseManagment")}
      </AntdTypography>
    ),
    children: [{ key: "courseMasters", label: translator("courseMaster.masters") }],
  },
  {
    key: "evaluationTools",
    label: translator("evaluationTools.title"),
    children: [{ key: "tools", label: translator("evaluationTools.childTitle1") }],
  },
  {
    key: "questionBank",
    label: translator("questionBank.title"),
  },
  {
    key: "timetable",
    label: translator("timetable.title"),
    children: [
      { key: "generalSessions", label: translator("timetable.childTitle1") },
      { key: "academicHolidays", label: translator("academicHolidays.title") },
      { key: "dayformatSettings", label: translator("dayFormats.title") },
    ],
  },
];

export const tabItems: TabsProps["items"] = [
  {
    key: DASHBOARD,
    label: (
      <AntdTooltip title="This page is currently under development !">
        <Text className="fs-2" style={{ color: "var(--grey77)" }}>
          My Dashboard
        </Text>
      </AntdTooltip>
    ),
    icon: <DASHBOARDICON />,
    disabled: true,
  },
  {
    key: EMPLOYEE,
    label: (
      <AntdTooltip title="Employees">
        <Text className="fs-2" style={{ color: "var(--grey77)" }}>
          Employees
        </Text>
      </AntdTooltip>
    ),
    icon: HTMLReactParser(IEMPLOYEE),
  },
  {
    key: ADMISSION,
    label: (
      <AntdTooltip title="This page is currently under development !">
        <Text className="fs-2" style={{ color: "var(--grey77)" }}>
          Admissions
        </Text>
      </AntdTooltip>
    ),
    icon: HTMLReactParser(IADMISSION),
    disabled: true,
  },
  {
    key: ATTENDANCE,
    label: (
      <AntdTooltip title="This page is currently under development !">
        <Text className="fs-2" style={{ color: "var(--grey77)" }}>
          Attendance
        </Text>
      </AntdTooltip>
    ),
    icon: HTMLReactParser(IATTENDANCE),
    disabled: true,
  },
  {
    key: VISIONANDMISSION,
    label: (
      <AntdTooltip title={translator("visionAndMissionMenu.visionAndMission")}>
        <Text className="fs-2" style={{ color: "var(--grey77)" }}>
          Vision and Mission
        </Text>
      </AntdTooltip>
    ),
    icon: HTMLReactParser(IVISION),
  },
  {
    key: ACADEMICS,
    label: "Academics",
    icon: HTMLReactParser(IACADEMICS),
  },
];
