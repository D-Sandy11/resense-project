import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { AntdButton, AntdCol, AntdResult, AntdRow } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

import { ROUTES } from "@/utils/constants/routeConstants";

const { ACCESS_LIST, DASHBOARD } = ROUTES;

interface ILandingPageComponent {
  handleLoginWithBluNode: () => void;
}

const LandingPageComponent: React.FC<ILandingPageComponent> = ({ handleLoginWithBluNode }) => {
  const navigate = useNavigate();

  const { parentToken, clientToken } = useAppSelector((state: RootState) => state.login);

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
