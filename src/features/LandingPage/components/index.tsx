import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Col, Row } from "antd";

import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";
import {
  useAuthenticateUserMutation,
  useAuthenticateUserWithInvitationMutation,
  useValidateInvitationMutation,
} from "../api";
import {
  IAuthenticateUserResponse,
  IAuthenticateUserWithInvitationResponse,
  IValidateInvitationResponse,
} from "../LandingPage";
import { setInvitationDetails, setLoginDetails } from "../slice";

import { LOGIN_WITH_USER_PLATFORM, ORG_APP_NAME } from "@/utils/constants/apiConstants";
import { RootState } from "@/redux/store";
import { ROUTES } from "@/utils/constants/routeConstants";

import "@/axiosconfig/interceptor";

const { ACCESS_LIST } = ROUTES;

const LandingPageComponent: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [authenticateUser] = useAuthenticateUserMutation();
  const [authenticateUserWithInvitation] = useAuthenticateUserWithInvitationMutation();
  const [validateInvitation] = useValidateInvitationMutation();

  const { invitationDetails } = useAppSelector((state: RootState) => state.login);

  const queryString = window.location.search;
  const urlParams = new URLSearchParams(queryString);

  //To check if OTP, parentUuid and userUuid are present in the URL
  const hasOtp = urlParams.has("otp");
  const hasParentUuid = urlParams.has("parentUuid");
  const hasUserUuid = urlParams.has("userUuid");

  const handleValidateInvitation = async () => {
    const userUuid = urlParams.get("userUuid");

    const response: IValidateInvitationResponse = await validateInvitation({ user: { uid: userUuid } });
    const userData = response?.data?.data;

    if (userData?.success) {
      const { email } = userData.attributes;
      dispatch(
        setInvitationDetails({ isInvitationValid: userData?.success, message: userData?.message, email: email }),
      );
    } else {
      //Else handle the invitation invalid case
      <Row justify="center">
        <Col span={10}>
          <h1>Invitation is not valid </h1>
        </Col>
      </Row>;
    }
  };

  //Handle on login click
  const handleLoginWithBluNode = () => {
    //If userUuid is available in the url it means user has came to org platform using an invitation
    if (hasUserUuid && invitationDetails?.isInvitationValid) {
      const userUuid = urlParams.get("userUuid");
      //If Invitation is valid redirect user to USER-FE with app-name, action='invitation', userUuid and email
      window.location.replace(
        `${LOGIN_WITH_USER_PLATFORM}?appName=${ORG_APP_NAME}&action=invitation&userUuid=${userUuid}&email=${invitationDetails?.email}`,
      );
    } else {
      //If its a normal login then redirect user to USER-FE with app-name of ORG-FE and action='login'
      window.location.replace(`${LOGIN_WITH_USER_PLATFORM}?appName=${ORG_APP_NAME}&action=login`);
    }
  };

  //TODO: API Call for access token
  const getAccessTokens = async () => {
    //Fetch the values of following params
    const otp = urlParams.get("otp");
    const parentUuid = urlParams.get("parentUuid");
    const userUuid = urlParams.get("userUuid");

    //If userUuid is available then integrate an API call by sending otp and parentuid else send userUuid along with them
    if (hasUserUuid && hasParentUuid && hasOtp) {
      const response: IAuthenticateUserWithInvitationResponse = await authenticateUserWithInvitation({
        parent_uid: parentUuid,
        otp: otp,
      });

      const userData = response?.data?.data;
      const accesslist = userData?.all_accounts || [];
      // If user has more than one access
      if (accesslist?.length > 1 && accesslist.length !== 0) {
        // Save the data in the reducer
        dispatch(
          setLoginDetails({
            userData: userData,
          }),
        );
        // Save the Parent token and redirect user to listing page
        sessionStorage.setItem("PToken", userData?.accesses?.token || "");
        if (otp && parentUuid) {
          navigate(ACCESS_LIST);
        }
      } else {
        // If user and single access
        // Save the data in the reducer
        dispatch(
          setLoginDetails({
            userData: userData,
          }),
        );
        // Save the Parent token and client token in the session storage
        sessionStorage.setItem("PToken", userData?.accesses?.token || "");
        sessionStorage.setItem("CToken", userData?.logged_in_account?.token || "");
      }
    } else if (hasParentUuid && hasOtp) {
      const response: IAuthenticateUserResponse = await authenticateUser({
        parent_uid: parentUuid,
        otp: otp,
        uid: userUuid,
      });

      const userData = response?.data?.data;
      const accesslist = userData?.all_accounts || [];
      if (accesslist.length > 1 && accesslist.length !== 0) {
        // Save the data in the reducer
        dispatch(
          setLoginDetails({
            userData: userData,
          }),
        );
        // Save the Parent token and redirect user to listing page
        sessionStorage.setItem("PToken", userData?.accesses?.token || "");
        if (otp && parentUuid) {
          navigate(ACCESS_LIST);
        }
      } else {
        // If user and single access
        // Save the data in the reducer
        dispatch(
          setLoginDetails({
            userData: userData,
          }),
        );
        // Save the Parent token and client token in the session storage
        sessionStorage.setItem("PToken", userData?.accesses?.token || "");
        sessionStorage.setItem("CToken", userData?.logged_in_account?.token || "");
      }
    } else {
      return;
    }
  };

  //To check if url contains any otp, parentUuid or userUuid
  useEffect(() => {
    getAccessTokens();
  }, [hasOtp, hasParentUuid, hasUserUuid]);

  useEffect(() => {
    if (hasUserUuid) {
      handleValidateInvitation();
    }
  }, [hasUserUuid]);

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
