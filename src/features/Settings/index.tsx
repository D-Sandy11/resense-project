import React, { useState, useEffect } from "react";
import { Link, Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import HTMLReactParser from "html-react-parser/lib/index";

import Campuses from "./Campuses/containers";

import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import { AntdFlex, AntdList, AntdTypography, AntdInput } from "@/core/AntdWrappers";
import { SearchOutlined } from "@/core/AntdIconsWrappers";
import UniOrInstiDetails from "@/features/Settings/UniversityOrInstitute";
import Admins from "@/features/Settings/Admins/containers";
import AcademicYear from "@/features/Settings/AcademicYear/containers";
import TermDuration from "@/features/Settings/TermDuration/containers";
import Departments from "@/features/Settings/Departments/containers";
import BankAccounts from "./BankAccounts/containers";
import AcademicMasters from "@/features/Settings/AcademicMasters";
import EducationalUnit from "@/features/Settings/EducationalUnit/containers";
import ErpCoordinators from "./ErpCoordinator/containers";
import BoardOfStudies from "@/features/Settings/BoardOfStudies";
import ApprovalBasedModule from "@/features/Settings/ApprovalBasedModule/containers";
import Programs from "./Programs";
import AccessRights from "./AccessRights";

import { settingsMenuOptions, universitySettingsMenuOptions } from "@/features/Settings/utils";
import translator from "@/i18n/translator";

import { UNIVERSITY } from "@/features/Settings/constants";
import { themeConfig } from "@/ThemeConfig";
import { ROUTES, SETTINGS_ROUTES } from "@/utils/constants/routeConstants";

import { LEFT_ARROW } from "@/assets/all-svg";

const {
  UNI_INSTITUTE_DETAILS,
  ACADEMIC_YEARS_DETAILS,
  ADMINS,
  TERM_DURATION,
  ACADEMIC_MASTERS_DETAILS,
  EDUCATIONAL_UNIT,
  BANK_ACCOUNTS,
  DEPARTMENTS,
  ERP_COORDINATOR,
  BOARD_OF_STUDIES,
  APPROVAL_BASED_MODULE,
  PROGRAMS,
  ACCESS_RIGHTS,
  CAMPUSES,
} = SETTINGS_ROUTES;

const Settings: React.FC = () => {
  // fetch organisation type
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);
  const orgType = attributes.organisation_type;

  const location = useLocation();

  // menu options based on org type
  const menuData = orgType === UNIVERSITY ? universitySettingsMenuOptions(orgType) : settingsMenuOptions(orgType);

  const [menuOptions, setMenuOptions] = useState(menuData);
  const [activeMenuItem, setActiveMenuItem] = useState(UNI_INSTITUTE_DETAILS);

  useEffect(() => {
    // We are spliting location pathname by "/" and then taking 2nd element using that to find match.

    const parts = location.pathname.split("/");
    const currentPath = parts[2];

    const matchingMenuItem = menuData.find((item) => item.path.includes(currentPath));
    if (matchingMenuItem) {
      setActiveMenuItem(matchingMenuItem.path);
    }
  }, [location, menuData]);

  //handle filter menu options
  const handleOnSearch = (value: string) => {
    const filteredOptions = menuData.filter((option: { title: string }) =>
      option.title.toLowerCase().includes(value.toLowerCase()),
    );

    setMenuOptions(filteredOptions);

    // Ensure the active menu item is still selected if it's in the filtered results
    if (!filteredOptions.some((option) => option.path === activeMenuItem)) {
      setActiveMenuItem(filteredOptions[0]?.path || UNI_INSTITUTE_DETAILS);
    }
  };

  return (
    <AntdFlex className="flex-1 ovf-y pt-1 px-0.5" gap={16}>
      <AntdFlex className="sub-sidebar flex-1 ovf-y">
        <AntdFlex vertical gap={16} className="wp100">
          <AntdFlex className="rs-sub-page-head">
            <Link to={ROUTES.DASHBOARD} className="back-btn-link">
              <AntdFlex gap="small">
                {HTMLReactParser(LEFT_ARROW)}
                {translator("settings.backToApplication")}
              </AntdFlex>
            </Link>
          </AntdFlex>
          <AntdFlex className="sub-sidebar-menu-wrap flex-column flex-1 ovf-y py-1 bg-light" gap={12}>
            <AntdFlex vertical className="px-0.5">
              <AntdTypography.Title
                level={5}
                className="fw-bold pb-0.5"
                style={{ color: themeConfig.token.secondaryGrey }}
              >
                {translator("settings.settingsSidebarTitle")}
              </AntdTypography.Title>
              <AntdInput
                className="rs-search-box rs-search-box-sm fs-3 p-0.5 rs-search-box-clear"
                placeholder={translator("settings.searchInputText")}
                prefix={<SearchOutlined className="pr-0.5" style={{ color: themeConfig.token.secondaryGrey }} />}
                onBlur={(event) => handleOnSearch(event.target.value)}
                onChange={(event) => handleOnSearch(event.target.value)}
                allowClear
              />
            </AntdFlex>
            <AntdList
              className="flex-1 ovf-y"
              bordered={false}
              dataSource={menuOptions}
              renderItem={(item) => (
                <AntdList.Item
                  className="sub-sidebar-menu-list"
                  onClick={() => {
                    setActiveMenuItem(item.path);
                  }}
                >
                  <Link to={item.path} className="d-flex wp100">
                    <AntdTypography.Text
                      className={`sub-sidebar-menu-list-item p-0.5 wp100 ${item.path === activeMenuItem ? "active" : ""}`}
                    >
                      {item.title}
                    </AntdTypography.Text>
                  </Link>
                </AntdList.Item>
              )}
            />
          </AntdFlex>
        </AntdFlex>
      </AntdFlex>
      <AntdFlex className="flex-1 ovf-y">
        <Routes>
          <Route index element={<Navigate to={UNI_INSTITUTE_DETAILS} replace />} />
          <Route path={UNI_INSTITUTE_DETAILS} element={<UniOrInstiDetails />} />
          <Route path={ACADEMIC_YEARS_DETAILS} element={<AcademicYear />} />
          <Route path={ADMINS} element={<Admins />} />
          <Route path={ACADEMIC_MASTERS_DETAILS} element={<AcademicMasters />} />
          <Route path={TERM_DURATION} element={<TermDuration />} />
          {orgType === UNIVERSITY && <Route path={CAMPUSES} element={<Campuses />} />}
          <Route path={DEPARTMENTS} element={<Departments />} />
          {orgType === UNIVERSITY && <Route path={EDUCATIONAL_UNIT} element={<EducationalUnit />} />}
          <Route path={BANK_ACCOUNTS} element={<BankAccounts />} />
          <Route path={ERP_COORDINATOR} element={<ErpCoordinators />} />
          <Route path={BOARD_OF_STUDIES} element={<BoardOfStudies />} />
          <Route path={APPROVAL_BASED_MODULE} element={<ApprovalBasedModule />} />
          <Route path={PROGRAMS} element={<Programs />} />
          <Route path={ACCESS_RIGHTS} element={<AccessRights />} />
          <Route path="*" element={<Navigate to={UNI_INSTITUTE_DETAILS} replace />} />
        </Routes>
        <Outlet />
      </AntdFlex>
    </AntdFlex>
  );
};

export default Settings;
