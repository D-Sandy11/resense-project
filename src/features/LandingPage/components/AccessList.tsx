import React from "react";
import { useNavigate } from "react-router-dom";

import CustomSpinner from "@/shared/CustomSpinner";
import { AntdButton, AntdCol, AntdFlex, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";

import { useGenerateTokenMutation, useGetAccessListQuery } from "@/features/LandingPage/api";
import { IGenerateTokenResponse, IUser } from "@/features/LandingPage/LandingPage";
import { useAppDispatch } from "@/redux/reduxHooks";
import translator from "@/i18n/translator";
import session from "@/utils/helpers/session";
import { resetLoginReducer, setClientToken, setLoggedInUserDetails } from "@/features/LandingPage/slice";
import { accessListColumns } from "@/features/LandingPage/utils";

import { ROUTES } from "@/utils/constants/routeConstants";

import "./style.scss";

const { DASHBOARD, LANDING_PAGE } = ROUTES;

const AccessList: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { data, isLoading } = useGetAccessListQuery({});
  const [generateToken] = useGenerateTokenMutation();

  const accessList = data?.data?.accesses?.all_accounts || [];

  const handleLogout = () => {
    dispatch(resetLoginReducer());
    session.clear();
    navigate(LANDING_PAGE);
  };

  //Handle on click of connect arrow
  const handleConnect = async (item: IUser) => {
    const response: IGenerateTokenResponse = await generateToken({ user: { uid: item?.attributes?.uid } });
    const { data } = response;

    const loggedInUser = data?.data?.logged_in_account;

    if (data?.success) {
      // Save the data in the reducer
      dispatch(setLoggedInUserDetails({ loggedInUser: loggedInUser?.user }));

      // Save the client data in the session storage
      dispatch(setClientToken({ clientToken: loggedInUser?.token || "" }));

      navigate(DASHBOARD);
    }
  };

  return (
    <AntdFlex className="access-list-section flex-1 ovf-y" gap={30} vertical>
      <AntdFlex justify="flex-end" gap="middle">
        <AntdButton onClick={handleLogout}>{translator("logout.logoutText")}</AntdButton>
      </AntdFlex>
      <AntdTypography.Title level={2} className="access-list-title text-light text-center">
        {translator("login.listOfAccesses")}
      </AntdTypography.Title>

      <AntdRow justify="center" align="middle" className="d-flex flex-column flex-1 ovf-y">
        <AntdCol sm={24} lg={12} className="d-flex flex-1 ovf-y wp100">
          <AntdFlex className="access-list-table-wrapper flex-1 ovf-y">
            {isLoading ? (
              <CustomSpinner />
            ) : (
              <CustomTable
                isLoading={isLoading}
                className="wp100"
                dataSource={accessList}
                columns={accessListColumns(handleConnect, translator("login.connect"))}
                isPagination={false}
              />
            )}
          </AntdFlex>
        </AntdCol>
      </AntdRow>
    </AntdFlex>
  );
};

export default AccessList;
