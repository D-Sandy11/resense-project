import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { skipToken } from "@reduxjs/toolkit/query";

import LandingPageComponent from "@/features/LandingPage/components";
import CustomSpinner from "@/shared/CustomSpinner";

import { useAppDispatch } from "@/redux/reduxHooks";
import {
  useAuthenticateUserMutation,
  useAuthenticateUserWithInvitationMutation,
  useValidateInvitationQuery,
} from "@/features/LandingPage/api";
import { IAuthenticateUserResponse, IAuthenticateUserWithInvitationResponse } from "@/features/LandingPage/LandingPage";
import { setClientToken, setLoggedInUserDetails, setParentToken } from "@/features/LandingPage/slice";

import { LOGIN_WITH_USER_PLATFORM, ORG_APP_NAME } from "@/utils/constants/apiConstants";
import { ROUTES } from "@/utils/constants/routeConstants";
import { ACTION, INVITATION, OTP, PARENT_UUID, USER_UUID, USERNAME } from "@/features/LandingPage/constants";

const { ACCESS_LIST, DASHBOARD, INVALID_INVITATION } = ROUTES;

const LandingPageContainer: React.FC = () => {
  const queryString = window.location.search;
  const urlParams = new URLSearchParams(queryString);

  // Fetch the values of following params and decode them using aTob() provided by JS
  const otp = atob(urlParams.get(OTP) || "");
  const parentUuid = urlParams.get(PARENT_UUID);
  const userUuid = urlParams.get(USER_UUID);
  const username = urlParams.get(USERNAME);
  const action = urlParams.get(ACTION);

  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [authenticateUser] = useAuthenticateUserMutation();
  const [authenticateUserWithInvitation] = useAuthenticateUserWithInvitationMutation();
  const { data, isSuccess, isFetching, error } = useValidateInvitationQuery(
    userUuid
      ? {
          user: { uid: userUuid },
        }
      : skipToken,
  );

  // To handle Login with invitation case
  const handleValidateInvitation = () => {
    // If invitation is valid redirect to user platform with userUuid, action and email else redirect to invalid invitation page
    if (isFetching) {
      return <CustomSpinner />;
    } else {
      if (isSuccess) {
        const { attributes } = data.data;

        const encodedEmail = btoa(
          attributes?.admin?.data?.attributes?.email || attributes?.employee?.data?.attributes?.personal_email || "",
        );

        window.location.replace(
          `${LOGIN_WITH_USER_PLATFORM}?appName=${ORG_APP_NAME}&action=invitation&userUuid=${userUuid}&email=${encodedEmail}`,
        );
      } else {
        const { data: errorMsg } = error as { data: string };

        navigate(INVALID_INVITATION, {
          state: {
            errorMsg: errorMsg,
          },
        });
      }
    }
  };

  // Handle on login with blunode button click
  const handleLoginWithBluNode = () => {
    window.location.replace(`${LOGIN_WITH_USER_PLATFORM}?appName=${ORG_APP_NAME}&action=login`);
  };

  // To get access tokens from ORG-BE
  const getAccessTokens = async () => {
    // If action === "invitation" is then call an API by sending otp,userUuid,username and parentuid.
    // Else call an API by sending otp and parentuid only
    if (userUuid) {
      const response: IAuthenticateUserWithInvitationResponse = await authenticateUserWithInvitation({
        user: {
          parent_uid: parentUuid,
          otp: otp,
          uid: userUuid,
          username: username,
        },
      });
      const { data } = response;

      const userData = data?.data;
      const accesslist = userData?.accesses?.all_accounts || [];

      // If user has more than one accesses
      if (data?.success) {
        if (accesslist?.length > 1) {
          // Store the Parent token and redirect user to listing page
          dispatch(setParentToken({ parentToken: userData?.accesses?.token || "" }));

          if (otp && parentUuid) {
            navigate(ACCESS_LIST);
          }
        } else {
          // Save the data in the reducer
          dispatch(setLoggedInUserDetails({ loggedInUser: userData?.logged_in_account?.user }));
          dispatch(setParentToken({ parentToken: userData?.accesses?.token || "" }));
          dispatch(setClientToken({ clientToken: userData?.logged_in_account?.token || "" }));

          navigate(DASHBOARD);
        }
      }
    } else if (otp && parentUuid) {
      const response: IAuthenticateUserResponse = await authenticateUser({
        user: {
          parent_uid: parentUuid,
          otp: otp,
        },
      });

      const { data } = response;

      const userData = data?.data;

      const accesslist = userData?.accesses?.all_accounts || [];
      if (data?.success) {
        if (accesslist.length > 1) {
          // Save the Parent token and redirect user to listing page
          dispatch(setParentToken({ parentToken: userData?.accesses?.token || "" }));

          if (otp && parentUuid) {
            navigate(ACCESS_LIST);
          }
        } else {
          // If user and single access
          // Save the data in the reducer
          dispatch(setLoggedInUserDetails({ loggedInUser: userData?.logged_in_account?.user }));

          // Save the Parent token and client token in the session storage
          dispatch(setParentToken({ parentToken: userData?.accesses?.token || "" }));
          dispatch(setClientToken({ clientToken: userData?.logged_in_account?.token || "" }));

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
