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

  //To check if OTP, parentUuid and userUuid are present in the URL
  const otp = urlParams.has("otp");
  const parentUuid = urlParams.has("parentUuid");
  const userUuid = urlParams.has("userUuid");

  //Hnadle on login click
  const handleLoginWithBluNode = () => {
    //If userUuid is available in the url it means user has came to org platform using an invitation
    if (urlParams.has("userUuid")) {
      const userUuid = urlParams.get("userUuid");

      //In this case validate the invitation.
      const { data }: any = validateInvitation({ user: { uid: userUuid } });
      const { email, uid } = data.attributes;

      if (data?.success) {
        //If Invitation is valid redirect user to USER-FE with app-name, action='invitation', userUuid and email
        window.location.replace(
          `${LOGIN_WITH_USER_PLATFORM}appname=${ORG_APP_NAME}&action=invitation&userUuid=${uid}&email=${email}`,
        );
      } else {
        //Else handle the invitation invalid case
        <Row justify="center">
          <Col span={10}>
            <h1>Invitation is not valid </h1>
          </Col>
        </Row>;
      }
    } else {
      //If its a normal login then redirect user to USER-FE with app-name of ORG-FE and action='login'
      window.location.replace(`${LOGIN_WITH_USER_PLATFORM}appname=${ORG_APP_NAME}&action=login`);
    }
  };

  //TODO: API Call for access token
  const getAccessTokens = () => {
    //Fetch the values of following params
    const otp = urlParams.get("otp");
    const parentUuid = urlParams.get("parentUuid");
    const userUuid = urlParams.get("userUuid");

    //If userUuid is available then integrate an API call by sending otp and parentuid else send userUuid along with them
    if (urlParams.has("userUuid")) {
      const { data }: any = authenticateUserWithInvitation({ parent_uid: parentUuid, otp: otp });
      // If user has more than one access
      if (data?.data?.all_accounts.length > 1 && data?.data?.all_accounts.length !== 0) {
        // Save the data in the reducer
        dispatch(
          setLoginDetails({
            userData: data?.data,
          }),
        );
        // Save the Parent token and redirect user to listing page
        sessionStorage.setItem("PToken", data?.data?.accesses?.token);
        if (otp && parentUuid) {
          navigate(ACCESS_LIST);
        }
      } else {
        // If user and single access
        // Save the data in the reducer
        dispatch(
          setLoginDetails({
            userData: data?.data,
          }),
        );
        // Save the Parent token and client token in the session storage
        sessionStorage.setItem("PToken", data?.data?.accesses?.token);
        sessionStorage.setItem("CToken", data?.data?.logged_in_account?.token);
      }
    } else {
      const { data }: any = authenticateUser({ parent_uid: parentUuid, otp: otp, uid: userUuid });
      if (data?.data?.all_accounts.length > 1 && data?.data?.all_accounts.length !== 0) {
        // Save the data in the reducer
        dispatch(
          setLoginDetails({
            userData: data?.data,
          }),
        );
        // Save the Parent token and redirect user to listing page
        sessionStorage.setItem("PToken", data?.data?.accesses?.token);
        if (otp && parentUuid) {
          navigate(ACCESS_LIST);
        }
      } else {
        // If user and single access
        // Save the data in the reducer
        dispatch(
          setLoginDetails({
            userData: data?.data,
          }),
        );
        // Save the Parent token and client token in the session storage
        sessionStorage.setItem("PToken", data?.data?.accesses?.token);
        sessionStorage.setItem("CToken", data?.data?.logged_in_account?.token);
      }
    }
  };

  //To check if url contains any otp, parentUuid or userUuid
  useEffect(() => {
    getAccessTokens();
  }, [otp, parentUuid, userUuid]);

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
