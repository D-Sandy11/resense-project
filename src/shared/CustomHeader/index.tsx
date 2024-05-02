import React from "react";
import { useNavigate } from "react-router-dom";

import { AntdButton, AntdFlex, AntdPopver, AntdTypography } from "@/core/AntdWrappers";
import { LogoutOutlined, SettingOutlined, UserSwitchOutlined } from "@/core/AntdIconsWrappers";

import session from "@/utils/helpers/session";
import translator from "@/i18n/translator";
import { CLIENT_TOKEN, LOGGED_IN_USER } from "@/utils/constants/appConstants";
import { ROUTES } from "@/utils/constants/routeConstants";

const { ACCESS_LIST, LANDING_PAGE, SETTINGS } = ROUTES;

const CustomHeader: React.FC = () => {
  const navigate = useNavigate();

  const loggedInUser = session.getItem(LOGGED_IN_USER);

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
    <AntdFlex align="center" justify="end" gap="middle">
      <SettingOutlined onClick={handleSettings} />

      <AntdPopver content={content} trigger="click">
        <img height={25} width={25} src={`https://api.dicebear.com/7.x/miniavs/svg?seed=1`} alt="profile" />
      </AntdPopver>
    </AntdFlex>
  );
};

export default CustomHeader;
