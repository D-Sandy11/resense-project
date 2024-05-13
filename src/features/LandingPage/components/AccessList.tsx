import React from "react";
import { useNavigate } from "react-router-dom";

import CustomSpinner from "@/shared/CustomSpinner";
import { AntdButton, AntdCol, AntdFlex, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";

import { useGenerateTokenMutation, useGetAccessListQuery } from "@/features/LandingPage/api";
import { IAllAccounts, IGenerateTokenResponse, IUser } from "@/features/LandingPage/LandingPage";
import { useAppDispatch } from "@/redux/reduxHooks";
import translator from "@/i18n/translator";
import session from "@/utils/helpers/session";
import { setLoggedInUserDetails } from "@/features/LandingPage/slice";
import { accessListColumns } from "@/features/LandingPage/utils";

import { CLIENT_TOKEN, LOGGED_IN_USER } from "@/utils/constants/appConstants";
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
    session.clear();
    navigate(LANDING_PAGE);
  };

  //Handle on click of connect arrow
  const handleConnect = async (item: IUser) => {
    const { data }: IGenerateTokenResponse = await generateToken({ user: { uid: item.uid } });

    const loggedInUser = data?.data?.logged_in_account;

    if (data?.success) {
      const userDetails = loggedInUser?.user?.data?.attributes;

      // Save the data in the reducer
      dispatch(setLoggedInUserDetails({ user: userDetails }));

      // Save the data in the session storage
      session.setItem(CLIENT_TOKEN, loggedInUser?.token || "");
      session.setItem(LOGGED_IN_USER, loggedInUser?.user);

      navigate(DASHBOARD);
    }
  };

  const modifyDataForListing: Array<IUser> = accessList.map((element: IAllAccounts) => element.attributes);

  return (
    <AntdFlex className="access-list-section flex-1 ovf-y px-4 py-2" gap={30} vertical>
      <AntdFlex justify="flex-end" gap="middle">
        <AntdButton onClick={handleLogout}>{translator("logout.logoutText")}</AntdButton>
      </AntdFlex>
      <AntdTypography.Title level={2} className="text-light text-center">
        {translator("login.listOfAccesses")}
      </AntdTypography.Title>

      <AntdRow justify="center" align="middle">
        <AntdCol span={12}>
          <AntdFlex className="access-list-table-wrapper p-2">
            {isLoading ? (
              <CustomSpinner />
            ) : (
              <CustomTable
                isLoading={isLoading}
                className="wp100 access-list-table"
                dataSource={modifyDataForListing}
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
