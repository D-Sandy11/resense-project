/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { Avatar, List } from "antd";
import { useGenerateTokenMutation } from "../api";
import { RootState } from "@/redux/store";
import { useAppSelector } from "@/redux/reduxHooks";
// import { useLoginUserMutation } from "../api";

const AccessListComponent: React.FC = () => {
  //TODO: API Call for access token
  const { userData } = useAppSelector((state: RootState) => state.login);

  const [generateToken] = useGenerateTokenMutation();
  const accessList = userData?.accesses?.all_accounts;

  const handleConnect = (item: any) => {
    const { data }: any = generateToken({ uid: item.uid });

    sessionStorage.setItem("CToken", data?.data?.logged_in_account?.token);
  };
  return (
    <List
      itemLayout="horizontal"
      dataSource={accessList}
      renderItem={(item: any, index) => (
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
