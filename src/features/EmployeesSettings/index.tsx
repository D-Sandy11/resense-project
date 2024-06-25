import { useState } from "react";
import { Link, Navigate, Outlet, Route, Routes } from "react-router-dom";
import HTMLReactParser from "html-react-parser/lib/index";

import { AntdFlex, AntdList, AntdTypography, AntdInput } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";
import { EMPLOYEE_ROUTES, ROUTES } from "@/utils/constants/routeConstants";
import { LEFT_ARROW } from "@/assets/all-svg";

import { themeConfig } from "@/ThemeConfig";
import { employeesMenuOptions } from "./utils";
import GenderContainer from "@/features/EmployeesSettings/Masters/Genders/containers/index";
import DesignationContainer from "@/features/EmployeesSettings/Masters/Designation/containers/index";
import AppointmentTypesContainer from "@/features/EmployeesSettings/Masters/AppointmentTypes/containers/index";

const { GENDER, APPOINTMENT_TYPE, DESIGNATION } = EMPLOYEE_ROUTES;

const { Search } = AntdInput;

const Settings = () => {
  const [menuOptions, setMenuOptions] = useState(employeesMenuOptions());

  //handle filter menu options
  const handleOnSearch = (value: string) => {
    const filteredOptions = employeesMenuOptions().filter((option: { title: string }) =>
      option.title.toLowerCase().includes(value.toLowerCase()),
    );

    setMenuOptions(filteredOptions);
  };

  return (
    <AntdFlex className="flex-1 ovf-y pt-1 px-0.5" gap={12}>
      <AntdFlex className="sub-sidebar flex-1 ovf-y">
        <AntdFlex vertical gap={16} className="wp100">
          <AntdFlex className="rs-sub-page-head">
            <Link to={ROUTES.EMPLOYEES} className="back-btn-link">
              <AntdFlex gap="small">
                {HTMLReactParser(LEFT_ARROW)}
                {translator("settings.backToApplication")}
              </AntdFlex>
            </Link>
          </AntdFlex>
          <AntdFlex className="sub-sidebar-menu-wrap flex-column flex-1 ovf-y px-0.5 py-1 bg-light" gap={12}>
            <AntdTypography.Title level={5} className="fw-bold" style={{ color: themeConfig.token.secondaryGrey }}>
              {translator("settings.settingsSidebarTitle")}
            </AntdTypography.Title>
            <Search
              className="rs-search-box"
              placeholder={translator("settings.searchInputText")}
              onSearch={handleOnSearch}
              onBlur={(event) => handleOnSearch(event.target.value)}
              onChange={(event) => handleOnSearch(event.target.value)}
            />
            <AntdList
              bordered={false}
              dataSource={menuOptions}
              renderItem={(item) => (
                <AntdList.Item className="sub-sidebar-menu-list p-0.5">
                  <Link to={item.path}>
                    <AntdTypography.Text className="sub-sidebar-menu-list-item">{item.title}</AntdTypography.Text>
                  </Link>
                </AntdList.Item>
              )}
            />
          </AntdFlex>
        </AntdFlex>
      </AntdFlex>
      <AntdFlex className="flex-1 ovf-y">
        <Routes>
          <Route index element={<Navigate to={GENDER} replace />} />
          <Route path={GENDER} element={<GenderContainer />} />
          <Route path={DESIGNATION} element={<DesignationContainer />} />
          <Route path={APPOINTMENT_TYPE} element={<AppointmentTypesContainer />} />
          <Route path="*" element={<Navigate to={GENDER} replace />} />
        </Routes>
        <Outlet />
      </AntdFlex>
    </AntdFlex>
  );
};

export default Settings;
