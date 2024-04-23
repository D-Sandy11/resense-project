import React from "react";
import { useNavigate } from "react-router-dom";
import { Avatar, Button, Col, Flex, List, Row, Typography } from "antd";

import CustomSpinner from "@/shared/CustomSpinner";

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
      <Flex justify="flex-end" gap="middle">
        <Button onClick={handleLogout} danger>
          {translator("logout.logoutText")}
        </Button>
      </Flex>
      <Row justify="center" align="middle">
        <Typography.Title level={3}> {translator("login.listOfAccesses")}</Typography.Title>
      </Row>

      <Row justify="center" align="middle">
        <Col span={16}>
          {isFetching ? (
            <CustomSpinner />
          ) : (
            <List
              itemLayout="horizontal"
              dataSource={accessList}
              renderItem={(item: IItem, index) => (
                <List.Item
                  actions={[
                    <a key="connect" onClick={() => handleConnect(item)}>
                      {translator("login.connect")}
                    </a>,
                  ]}
                >
                  <List.Item.Meta
                    avatar={<Avatar src={`https://api.dicebear.com/7.x/miniavs/svg?seed=${index}`} />}
                    title={item?.organisation?.name}
                  />
                  <List.Item.Meta title={item?.userType} />
                </List.Item>
              )}
            />
          )}
        </Col>
      </Row>
    </>
  );
};

export default AccessList;
