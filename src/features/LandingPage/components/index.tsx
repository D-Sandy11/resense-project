import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { AntdButton, AntdCol, AntdResult, AntdRow } from "@/core/AntdWrappers";
import session from "@/utils/helpers/session";
import translator from "@/i18n/translator";

import { CLIENT_TOKEN, PARENT_TOKEN } from "@/utils/constants/appConstants";
import { ROUTES } from "@/utils/constants/routeConstants";

const { ACCESS_LIST, DASHBOARD } = ROUTES;

interface ILandingPageComponent {
  handleLoginWithBluNode: () => void;
}

const LandingPageComponent: React.FC<ILandingPageComponent> = ({ handleLoginWithBluNode }) => {
  const navigate = useNavigate();

  const parentToken = session.getItem(PARENT_TOKEN);
  const clientToken = session.getItem(CLIENT_TOKEN);

  //if authtokens present redirect user in the application
  useEffect(() => {
    if (clientToken && parentToken) {
      navigate(DASHBOARD);
    } else if (parentToken && !clientToken) {
      navigate(ACCESS_LIST);
    }
  }, [clientToken, parentToken]);

  return (
    <>
      <AntdRow>
        <AntdCol span={3} offset={21}>
          <AntdButton onClick={handleLoginWithBluNode} type="primary">
            {translator("login.loginButton")}
          </AntdButton>
        </AntdCol>
      </AntdRow>
      <AntdResult
        status="info"
        title={translator("landingPage.welcomeText")}
        subTitle={translator("landingPage.welcomeSubtext")}
      />
    </>
  );
};

export default LandingPageComponent;
