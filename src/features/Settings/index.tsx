import { useState } from "react";
import { Link, Navigate, Outlet, Route, Routes } from "react-router-dom";

import { AntdCol, AntdFlex, AntdList, AntdRow, AntdTypography, AntdInput } from "@/core/AntdWrappers";
import { ArrowLeftOutlined } from "@/core/AntdIconsWrappers";
import UniOrInstiDetails from "@/features/Settings/UniversityOrInstitute";
import AcademicYear from "@/features/Settings/AcademicYear/containers";
import Admins from "@/features/Settings/Admins";

import { settingsMenuOptions } from "@/features/Settings/utils";
import translator from "@/i18n/translator";
import { ROUTES, SETTINGS_ROUTES } from "@/utils/constants/routeConstants";

const { UNI_INSTITUTE_DETAILS, ACADEMIC_YEARS_DETAILS, ADMINS } = SETTINGS_ROUTES;

const { Search } = AntdInput;

const Settings = () => {
  const [menuOptions, setMenuOptions] = useState(settingsMenuOptions);

  //handle filter menu options
  const handleOnSearch = (value: string) => {
    const filteredOptions = settingsMenuOptions.filter((option) =>
      option.title.toLowerCase().includes(value.toLowerCase()),
    );

    setMenuOptions(filteredOptions);
  };

  return (
    <AntdRow justify="start">
      <AntdCol span={4}>
        <AntdFlex vertical gap="middle">
          <Link to={ROUTES.DASHBOARD}>
            <AntdFlex gap="small">
              <ArrowLeftOutlined />
              {translator("settings.backToApplication")}
            </AntdFlex>
          </Link>
          <AntdTypography.Title level={4} disabled>
            {translator("settings.settingsSidebarTitle")}
          </AntdTypography.Title>
          <Search placeholder={translator("settings.searchInputText")} onSearch={handleOnSearch} />
          <AntdList
            bordered={false}
            dataSource={menuOptions}
            renderItem={(item) => (
              <AntdList.Item>
                <Link to={item.path}>
                  <AntdTypography.Text>{item.title}</AntdTypography.Text>
                </Link>
              </AntdList.Item>
            )}
          />
        </AntdFlex>
      </AntdCol>
      <AntdCol offset={1} span={19}>
        <Routes>
          <Route index element={<Navigate to={UNI_INSTITUTE_DETAILS} replace />} />
          <Route path={UNI_INSTITUTE_DETAILS} element={<UniOrInstiDetails />} />
          <Route path={ACADEMIC_YEARS_DETAILS} element={<AcademicYear />} />
          <Route path={ADMINS} element={<Admins />} />
          <Route path="*" element={<Navigate to={UNI_INSTITUTE_DETAILS} replace />} />
        </Routes>
        <Outlet />
      </AntdCol>
    </AntdRow>
  );
};

export default Settings;
