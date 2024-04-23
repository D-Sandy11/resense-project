import React from "react";
import { Flex, Spin } from "antd";
import { Loading3QuartersOutlined } from "@ant-design/icons";

const CustomSpinner: React.FC = () => {
  return (
    <Flex justify="center" align="center">
      <Spin indicator={<Loading3QuartersOutlined style={{ fontSize: 26 }} spin />} />
    </Flex>
  );
};

export default CustomSpinner;
