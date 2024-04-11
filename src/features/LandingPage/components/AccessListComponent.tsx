import React from "react";
import { Avatar, List } from "antd";
// import { useLoginUserMutation } from "../api";

const AccessListComponent: React.FC = () => {
  //TODO: API Call for access token
  //   const [loginuser] = useLoginUserMutation();

  const data = [
    {
      title: "Ant Design Title 1",
    },
    {
      title: "Ant Design Title 2",
    },
    {
      title: "Ant Design Title 3",
    },
    {
      title: "Ant Design Title 4",
    },
  ];

  return (
    <List
      itemLayout="horizontal"
      dataSource={data}
      renderItem={(item, index) => (
        <List.Item>
          <List.Item.Meta
            avatar={<Avatar src={`https://api.dicebear.com/7.x/miniavs/svg?seed=${index}`} />}
            title={<a href="https://ant.design">{item.title}</a>}
            description="Ant Design, a design language for background applications"
          />
        </List.Item>
      )}
    />
  );
};

export default AccessListComponent;
