import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { skipToken } from "@reduxjs/toolkit/query";

import LandingPageComponent from "@/features/LandingPage/components";

import {
  useAuthenticateUserMutation,
  useAuthenticateUserWithInvitationMutation,
  useValidateInvitationQuery,
} from "@/features/LandingPage/api";
import { IAuthenticateUserResponse, IAuthenticateUserWithInvitationResponse } from "@/features/LandingPage/LandingPage";
import session from "@/utils/helpers/session";

import { LOGIN_WITH_USER_PLATFORM, ORG_APP_NAME } from "@/utils/constants/apiConstants";
import { ROUTES } from "@/utils/constants/routeConstants";
import { ACTION, INVITATION, OTP, PARENT_UUID, USER_UUID } from "@/features/LandingPage/constants";
import { CLIENT_TOKEN, LOGGED_IN_USER, PARENT_TOKEN } from "@/utils/constants/appConstants";
import CustomSpinner from "@/shared/CustomSpinner";

const { ACCESS_LIST, DASHBOARD, INVALID_INVITATION } = ROUTES;

const LandingPageContainer: React.FC = () => {
  const queryString = window.location.search;
  const urlParams = new URLSearchParams(queryString);

  // Fetch the values of following params and decode them using aTob() provided by JS
  const otp = atob(urlParams.get(OTP) || "");
  const parentUuid = urlParams.get(PARENT_UUID);
  const userUuid = urlParams.get(USER_UUID);
  const action = urlParams.get(ACTION);

  const navigate = useNavigate();

  const [authenticateUser] = useAuthenticateUserMutation();
  const [authenticateUserWithInvitation] = useAuthenticateUserWithInvitationMutation();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, isSuccess, isFetching }: any = useValidateInvitationQuery(
    userUuid
      ? {
          user: { uid: userUuid },
        }
      : skipToken,
  );

  // To handle Login with invitation case
  const handleValidateInvitation = () => {
    // If invitation valid redirect to user platform with userUuid, action and email else redirect to invalid invitation page
    if (isFetching) {
      return <CustomSpinner />;
    } else {
      if (isSuccess) {
        const { attributes } = data.data;

        const encodedEmail = btoa(attributes.email);

        window.location.replace(
          `${LOGIN_WITH_USER_PLATFORM}?appName=${ORG_APP_NAME}&action=invitation&userUuid=${userUuid}&email=${encodedEmail}`,
        );
      } else {
        navigate(INVALID_INVITATION);
      }
    }
  };

  // Handle on login with blunode button click
  const handleLoginWithBluNode = () => {
    window.location.replace(`${LOGIN_WITH_USER_PLATFORM}?appName=${ORG_APP_NAME}&action=login`);
  };

  // To get access tokens from ORG-BE
  const getAccessTokens = async () => {
    // If action === "invitation" is then call an API by sending otp,userUuid and parentuid.
    // Else call an API by sending otp and parentuid only
    if (userUuid) {
      const { data }: IAuthenticateUserWithInvitationResponse = await authenticateUserWithInvitation({
        user: {
          parent_uid: parentUuid,
          otp: otp,
          uid: userUuid,
        },
      });

      const userData = data?.data;
      const accesslist = userData?.accesses?.all_accounts || [];

      // If user has more than one accesses
      if (data?.success) {
        if (accesslist?.length > 1) {
          // Store the Parent token and redirect user to listing page
          session.setItem(PARENT_TOKEN, userData?.accesses?.token || "");

          if (otp && parentUuid) {
            navigate(ACCESS_LIST);
          }
        } else {
          // Save the Parent token and client token in the session storage
          session.setItem(PARENT_TOKEN, userData?.accesses?.token || "");
          session.setItem(CLIENT_TOKEN, userData?.logged_in_account?.token || "");
          session.setItem(LOGGED_IN_USER, userData?.logged_in_account?.user || "");

          navigate(DASHBOARD);
        }
      }
    } else if (otp && parentUuid) {
      const { data }: IAuthenticateUserResponse = await authenticateUser({
        user: {
          parent_uid: parentUuid,
          otp: otp,
        },
      });

      const userData = data?.data;

      const accesslist = userData?.accesses?.all_accounts || [];
      if (data?.success) {
        if (accesslist.length > 1) {
          // Save the Parent token and redirect user to listing page
          session.setItem(PARENT_TOKEN, userData?.accesses?.token || "");

          if (otp && parentUuid) {
            navigate(ACCESS_LIST);
          }
        } else {
          // If user and single access
          // Save the Parent token and client token in the session storage
          session.setItem(PARENT_TOKEN, userData?.accesses?.token || "");
          session.setItem(CLIENT_TOKEN, userData?.logged_in_account?.token || "");
          session.setItem(LOGGED_IN_USER, userData?.logged_in_account?.user || "");

          navigate(DASHBOARD);
        }
      }
    } else {
      return;
    }
  };

  // To check if URL contains any otp, parentUuid, if yes call getAccessTokens()
  useEffect(() => {
    if (otp && parentUuid) {
      getAccessTokens();
    }
  }, [otp, parentUuid]);

  // To check if URL contains userUuid, if yes call handleValidateInvitation()
  useEffect(() => {
    if (action === INVITATION && userUuid) {
      handleValidateInvitation();
    }
  }, [action, userUuid, isFetching]);

  return <LandingPageComponent handleLoginWithBluNode={handleLoginWithBluNode} />;
};

export default LandingPageContainer;
