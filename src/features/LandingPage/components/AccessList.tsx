import React from "react";
import { useNavigate } from "react-router-dom";

import CustomSpinner from "@/shared/CustomSpinner";
import { AntdAvatar, AntdButton, AntdCol, AntdFlex, AntdList, AntdRow, AntdTypography } from "@/core/AntdWrappers";

import { useGenerateTokenMutation, useGetAccessListQuery } from "@/features/LandingPage/api";
import { setLoggedInUserDetails } from "@/features/LandingPage/slice";
import { IGenerateTokenResponse, IItem } from "@/features/LandingPage/LandingPage";
import { useAppDispatch } from "@/redux/reduxHooks";
import translator from "@/i18n/translator";
import session from "@/utils/helpers/session";

import { CLIENT_TOKEN, LOGGED_IN_USER } from "@/utils/constants/appConstants";
import { ROUTES } from "@/utils/constants/routeConstants";

const { DASHBOARD, LANDING_PAGE } = ROUTES;

const AccessList: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, isFetching }: any = useGetAccessListQuery({});
  const [generateToken] = useGenerateTokenMutation();

  const accessList = data?.data?.accesses?.all_accounts || [];

  const handleLogout = () => {
    session.clear();
    navigate(LANDING_PAGE);
  };

  const handleConnect = async (item: IItem) => {
    const { data }: IGenerateTokenResponse = await generateToken({ user: { uid: item.uid } });
    const loggedInUser = data?.data?.logged_in_account;

    if (data?.success) {
      const userDetails = loggedInUser?.user;

      // Save the data in the reducer
      dispatch(setLoggedInUserDetails({ user: userDetails }));

      // Save the data in the session storage
      session.setItem(CLIENT_TOKEN, loggedInUser?.token || "");
      session.setItem(LOGGED_IN_USER, loggedInUser?.user);

      navigate(DASHBOARD);
    }
  };

  return (
    <>
      <AntdFlex justify="flex-end" gap="middle">
        <AntdButton onClick={handleLogout} danger>
          {translator("logout.logoutText")}
        </AntdButton>
      </AntdFlex>
      <AntdRow justify="center" align="middle">
        <AntdTypography.Title level={3}> {translator("login.listOfAccesses")}</AntdTypography.Title>
      </AntdRow>

      <AntdRow justify="center" align="middle">
        <AntdCol span={16}>
          {isFetching ? (
            <CustomSpinner />
          ) : (
            <AntdList
              itemLayout="horizontal"
              dataSource={accessList}
              renderItem={(item: IItem, index) => (
                <AntdList.Item
                  actions={[
                    <a key="connect" onClick={() => handleConnect(item)}>
                      {translator("login.connect")}
                    </a>,
                  ]}
                >
                  <AntdList.Item.Meta
                    avatar={<AntdAvatar src={`https://api.dicebear.com/7.x/miniavs/svg?seed=${index}`} />}
                    title={item?.organisation?.name}
                  />
                  <AntdList.Item.Meta title={item?.userType} />
                </AntdList.Item>
              )}
            />
          )}
        </AntdCol>
      </AntdRow>
    </>
  );
};

export default AccessList;
