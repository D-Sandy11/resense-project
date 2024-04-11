/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect } from "react";
import { Button, Col, Row } from "antd";

import {
  useAuthenticateUserMutation,
  useAuthenticateUserWithInvitationMutation,
  useValidateInvitationMutation,
} from "../api";
import { useAppDispatch } from "@/redux/reduxHooks";

import { setLoginDetails } from "../slice";
import { LOGIN_WITH_USER_PLATFORM, ORG_APP_NAME } from "@/utils/constants/apiConstants";
import { useNavigate } from "react-router-dom";
import { ACCESS_LIST } from "@/utils/constants/routeConstants";

const LandingPageComponent: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [authenticateUser] = useAuthenticateUserMutation();
  const [authenticateUserWithInvitation] = useAuthenticateUserWithInvitationMutation();
  const [validateInvitation] = useValidateInvitationMutation();

  const queryString = window.location.search;
  const urlParams = new URLSearchParams(queryString);

  const otp = urlParams.has("otp");
  const parentUuid = urlParams.has("parentUuid");

  const handleLoginWithBluNode = () => {
    if (urlParams.has("userUuid")) {
      const userUuid = urlParams.get("userUuid");

      const { data }: any = validateInvitation({ user: { uid: userUuid } });
      const { email, uid } = data.attributes;

      if (data?.success) {
        window.location.replace(
          `${LOGIN_WITH_USER_PLATFORM}appname=${ORG_APP_NAME}&action=invitation&userUuid=${uid}&email=${email}`,
        );
      } else {
        <Row justify="center">
          <Col span={10}>
            <h1>Invitation is not valid </h1>
          </Col>
        </Row>;
      }
    } else {
      window.location.replace(`${LOGIN_WITH_USER_PLATFORM}appname=${ORG_APP_NAME}&action=login`);
    }
  };

  //TODO: API Call for access token
  const getAccessTokens = () => {
    const otp = urlParams.get("otp");
    const parentUuid = urlParams.get("parentUuid");
    const userUuid = urlParams.get("userUuid");

    if (urlParams.has("userUuid")) {
      const { data }: any = authenticateUserWithInvitation({});
      if (data?.data?.all_accounts.length > 1) {
        dispatch(
          setLoginDetails({
            userData: data?.data,
          }),
        );
        sessionStorage.setItem("PToken", data?.data?.accesses?.token);
        if (otp && parentUuid) {
          navigate(ACCESS_LIST);
        }
      } else {
        dispatch(
          setLoginDetails({
            userData: data?.data,
          }),
        );
        sessionStorage.setItem("PToken", data?.data?.accesses?.token);
        sessionStorage.setItem("CToken", data?.data?.logged_in_account?.token);
      }
    } else {
      const { data }: any = authenticateUser({ parent_uid: parentUuid, otp: otp, uid: userUuid });

      if (data?.data?.all_accounts.length > 1) {
        dispatch(
          setLoginDetails({
            userData: data?.data,
          }),
        );
        sessionStorage.setItem("PToken", data?.data?.accesses?.token);
        if (otp && parentUuid) {
          navigate(ACCESS_LIST);
        }
      } else {
        dispatch(
          setLoginDetails({
            userData: data?.data,
          }),
        );
        sessionStorage.setItem("PToken", data?.data?.accesses?.token);
        sessionStorage.setItem("CToken", data?.data?.logged_in_account?.token);
      }
    }
  };

  useEffect(() => {
    getAccessTokens();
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
