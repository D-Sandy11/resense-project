/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect } from "react";
import { Button, Col, Row } from "antd";

import { useLoginUserMutation, useValidateInvitationMutation } from "../api";
import { useAppDispatch } from "@/redux/reduxHooks";

import { setLoginDetails } from "../slice";
import { LOGIN_WITH_USER_PLATFORM, ORG_APP_NAME } from "@/utils/constants/apiConstants";
import { useNavigate } from "react-router-dom";
import { ACCESS_LIST } from "@/utils/constants/routeConstants";

const LandingPageComponent: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [loginuser] = useLoginUserMutation();
  const [validateInvitation] = useValidateInvitationMutation();

  const queryString = window.location.search;
  const urlParams = new URLSearchParams(queryString);

  const otp = urlParams.has("otp");
  const parentUuid = urlParams.has("parentUuid");

  const handleLoginWithBluNode = () => {
    if (urlParams.has("userUuid")) {
      const userUuid = urlParams.get("userUuid");

      const result: any = validateInvitation({ user: { uid: userUuid } });
      const { email, user_uid } = result.data;

      if (result.data?.success) {
        window.location.replace(
          `${LOGIN_WITH_USER_PLATFORM}appname=${ORG_APP_NAME}&action=invitation&userUuid=${user_uid}&email=${email}`,
        );
      }

      if (result.data?.error) {
        //show message to the user that invitation is not valid
      }
    } else {
      window.location.replace(`${LOGIN_WITH_USER_PLATFORM}appname=${ORG_APP_NAME}&action=login`);
    }
  };

  //TODO: API Call for access token
  const getAccessTokens = () => {
    const { data }: any = loginuser({});

    if (data?.user_accesses.length === 0) {
      dispatch(
        setLoginDetails({
          userData: data,
        }),
      );
      sessionStorage.setItem("PToken", data?.p_token);
      sessionStorage.setItem("CToken", data?.c_token);
    } else {
      dispatch(
        setLoginDetails({
          userData: data,
        }),
      );
      if (otp && parentUuid) {
        navigate(ACCESS_LIST);
      }
    }
  };

  useEffect(() => {
    getAccessTokens();
    console.log("yooo");
  }, [otp, parentUuid]);

  return (
    <>
      <Row>
        <Col span={3} offset={21}>
          <Button onClick={handleLoginWithBluNode} type="primary">
            Login with BluNode
          </Button>
        </Col>
      </Row>
      <Row justify="center">
        <Col span={10}>
          <h1>Welcome to the organization platform </h1>
        </Col>
      </Row>
    </>
  );
};

export default LandingPageComponent;
