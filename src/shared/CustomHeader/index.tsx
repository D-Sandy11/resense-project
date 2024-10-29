import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import HTMLReactParser from "html-react-parser/lib/index";

import { AntdButton, AntdFlex, AntdPopver, AntdTypography } from "@/core/AntdWrappers";
import { LogoutOutlined, UserSwitchOutlined } from "@/core/AntdIconsWrappers";

import local from "@/utils/helpers/local";
import translator from "@/i18n/translator";
import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";
import { setMenuCollapsed } from "@/shared/CustomSidebar/slice";
import { RootState } from "@/redux/store";
import { removeClientToken, removeDataAndAccessCount, resetLoginReducer } from "@/features/LandingPage/slice";
import logo from "@/assets/images/blunoode-logo.svg";
import orgLogo from "@/assets/images/org-icon.svg";
import toggleMenu from "@/assets/images/toggle-menu-icon.svg";
import { ROUTES } from "@/utils/constants/routeConstants";
import { ALERT, HELP, NOTIFICATION, SETTING } from "@/assets/all-svg";
import { useFetchOrganisationDetailsQuery } from "@/features/Settings/UniversityOrInstitute/api";

const { ACCESS_LIST, LANDING_PAGE, SETTINGS } = ROUTES;

const CustomHeader: React.FC = () => {
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { pathname } = useLocation();

  const { isMenuCollapsed } = useAppSelector((state: RootState) => state.sidebar);
  const { access_count: accessCount = 0 } = useAppSelector((state: RootState) => state.login);
  const { data: organisationDetails } = useFetchOrganisationDetailsQuery(attributes?.org_uid);

  // Is settings page
  const isSettingsPage = pathname.includes(SETTINGS);

  const handleSwitchLogin = () => {
    dispatch(removeClientToken());
    dispatch(removeDataAndAccessCount());
    navigate(ACCESS_LIST);
  };

  const handleSettings = () => {
    navigate(SETTINGS);
  };

  const handleLogout = () => {
    dispatch(resetLoginReducer());
    local.clear();
    navigate(LANDING_PAGE);
  };

  const handleOnCollapse = () => dispatch(setMenuCollapsed({ collapsed: !isMenuCollapsed }));

  const content = (
    <AntdFlex vertical style={{ width: "30vh" }}>
      <AntdFlex vertical gap="small">
        {accessCount > 1 && (
          <AntdButton onClick={handleSwitchLogin}>
            <UserSwitchOutlined />
            <AntdTypography.Text>{translator("logout.switchButtonText")}</AntdTypography.Text>
          </AntdButton>
        )}
        <AntdButton onClick={handleLogout} danger>
          <LogoutOutlined />
          <AntdTypography.Text>{translator("logout.logoutText")}</AntdTypography.Text>
        </AntdButton>
      </AntdFlex>
    </AntdFlex>
  );

  return (
    <AntdFlex align="center" justify="space-between">
      <AntdFlex align="center" justify="center" className="mx-1" style= {{ backgroundColor: "#122751" }}>
        {!isSettingsPage && (
          <AntdButton type="text" onClick={handleOnCollapse}>
            <img src={toggleMenu} alt="toggle" />
          </AntdButton>
        )}
      </AntdFlex>
      <AntdFlex justify="space-between" align="center" flex="1" className="py-0.5 px-1">
        <AntdButton type="link" className="p-0">
          <img src={logo} alt="Site logo" height={32} width="100%" />
        </AntdButton>
        <AntdFlex gap={20} align="center">
          <AntdTypography.Text className="organization-name">
            {organisationDetails?.data?.attributes?.display_name}
          </AntdTypography.Text>
          <AntdButton className="header-btn" type="text">
            {HTMLReactParser(ALERT)}
          </AntdButton>
          <AntdButton className="header-btn" type="text">
            {HTMLReactParser(HELP)}
          </AntdButton>
          <AntdButton className="header-btn" type="text">
            {HTMLReactParser(NOTIFICATION)}
          </AntdButton>
          <AntdButton className={`header-btn ${isSettingsPage && "active"}`} type="text" onClick={handleSettings}>
            {HTMLReactParser(SETTING)}
          </AntdButton>
          <AntdFlex className="org-profile-box" align="center">
            <AntdFlex className="org-profile-wrap">
              <img src={orgLogo} alt="Organization logo" height={26} width="100%" />
            </AntdFlex>
            <AntdPopver content={content} trigger="click">
              <AntdFlex className="profile-wrap">
                <img height={24} width={24} src={`https://api.dicebear.com/7.x/miniavs/svg?seed=1`} alt="profile" />
              </AntdFlex>
            </AntdPopver>
          </AntdFlex>
        </AntdFlex>
      </AntdFlex>
    </AntdFlex>
  );
};

export default CustomHeader;
