import React from "react";
import { useNavigate } from "react-router-dom";
import { Button, Flex, Result } from "antd";

import session from "@/utils/helpers/session";
import translator from "@/i18n/translator";

import { CLIENT_TOKEN, LOGGED_IN_USER } from "@/utils/constants/appConstants";
import { ROUTES } from "@/utils/constants/routeConstants";

const { ACCESS_LIST, LANDING_PAGE } = ROUTES;
const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  const loggedInUser = session.getItem(LOGGED_IN_USER);

  const handleSwitchLogin = () => {
    session.removeItem(CLIENT_TOKEN);
    session.removeItem(LOGGED_IN_USER);
    navigate(ACCESS_LIST);
  };

  const handleLogout = () => {
    session.clear();
    navigate(LANDING_PAGE);
  };

  return (
    <>
      <Flex justify="flex-end" gap="middle">
        {loggedInUser?.access_count > 1 && (
          <Button onClick={handleSwitchLogin} type="primary">
            {translator("logout.switchButtonText")}
          </Button>
        )}
        <Button onClick={handleLogout} danger>
          {translator("logout.logoutText")}
        </Button>
      </Flex>
      <Result
        status="success"
        title={translator("dashboard.welcomeText") + " " + loggedInUser?.name}
        subTitle={translator("dashboard.welcomeSubtext")}
      />
    </>
  );
};

export default Dashboard;
