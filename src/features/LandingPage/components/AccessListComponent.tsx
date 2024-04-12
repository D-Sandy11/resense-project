import React from "react";
import { Avatar, List } from "antd";

import { RootState } from "@/redux/store";
import { useAppSelector } from "@/redux/reduxHooks";
import { useGenerateTokenMutation } from "../api";
import { IGenerateToken } from "../LandingPage";

interface IItem {
  uid: string;
  organisation_id: string;
}

const AccessListComponent: React.FC = () => {
  //TODO: API Call for access token
  const { userData } = useAppSelector((state: RootState) => state.login);

  const [generateToken] = useGenerateTokenMutation();
  const accessList = userData?.accesses?.all_accounts;

  const handleConnect = async (item: IItem) => {
    const response: IGenerateToken = await generateToken({ user: { uid: item.uid } });
    const userData = response?.data?.data;

    sessionStorage.setItem("CToken", userData?.logged_in_account?.token || "");
  };

  return (
    <List
      itemLayout="horizontal"
      dataSource={accessList}
      renderItem={(item: IItem, index) => (
        <List.Item
          actions={[
            <a key="connect" onClick={() => handleConnect(item)}>
              Connect
            </a>,
          ]}
        >
          <List.Item.Meta
            avatar={<Avatar src={`https://api.dicebear.com/7.x/miniavs/svg?seed=${index}`} />}
            title={item?.organisation_id}
          />
        </List.Item>
      )}
    />
  );
};

export default AccessListComponent;
