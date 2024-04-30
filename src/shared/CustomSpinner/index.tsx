import React from "react";

import { AntdFlex, AntdSpin } from "@/core/AntdWrappers";
import { Loading3QuartersOutlined } from "@/core/AntdIconsWrappers";

const CustomSpinner: React.FC = () => {
  return (
    <AntdFlex justify="center" align="center">
      <AntdSpin indicator={<Loading3QuartersOutlined style={{ fontSize: 26 }} spin />} />
    </AntdFlex>
  );
};

export default CustomSpinner;
