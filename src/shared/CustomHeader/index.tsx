import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { AntdButton, AntdFlex, AntdPopver, AntdTypography } from "@/core/AntdWrappers";
import { LogoutOutlined, MenuOutlined, UserSwitchOutlined } from "@/core/AntdIconsWrappers";

import session from "@/utils/helpers/session";
import translator from "@/i18n/translator";
import { CLIENT_TOKEN, LOGGED_IN_USER } from "@/utils/constants/appConstants";
import { ROUTES } from "@/utils/constants/routeConstants";
import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";
import { setMenuCollapsed } from "@/shared/CustomSidebar/slice";
import { RootState } from "@/redux/store";
import logo from "@/assets/images/blunoode-logo.svg";
import orgLogo from "@/assets/images/org-icon.svg";
import HTMLReactParser from "html-react-parser/lib/index";
import { ALERT, HELP, NOTIFICATION, SETTING } from "@/assets/all-svg";

const { ACCESS_LIST, LANDING_PAGE, SETTINGS } = ROUTES;

const CustomHeader: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { pathname } = useLocation();

  const { isMenuCollapsed } = useAppSelector((state: RootState) => state.sidebar);

  const loggedInUser = session.getItem(LOGGED_IN_USER);

  // Is settings page
  const isSettingsPage = pathname.includes("settings");

  const handleSwitchLogin = () => {
    session.removeItem(CLIENT_TOKEN);
    session.removeItem(LOGGED_IN_USER);
    navigate(ACCESS_LIST);
  };

  const handleSettings = () => {
    navigate(SETTINGS);
  };

  const handleLogout = () => {
    session.clear();
    navigate(LANDING_PAGE);
  };

  const handleOnCollapse = () => dispatch(setMenuCollapsed({ collapsed: !isMenuCollapsed }));

  const content = (
    <AntdFlex vertical style={{ width: "30vh" }}>
      <AntdFlex vertical gap="small">
        {loggedInUser?.access_count > 1 && (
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
    <AntdFlex align="center" justify="space-between" gap="middle">
      <AntdFlex>
        {!isSettingsPage && (
          <AntdButton className="mr-2.5" type="text" icon={<MenuOutlined />} onClick={handleOnCollapse} />
        )}
        <AntdButton type="link" className="p-0">
          <img src={logo} alt="Site logo" height={32} width="100%" />
        </AntdButton>
      </AntdFlex>
      <AntdFlex gap={20} align="center">
        <AntdTypography.Text className="organization-name">
          University of the Highland and Island, Perth College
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
  );
};

export default CustomHeader;
