import React from "react";
import { Button } from "antd";

import "./styles.scss";

const ButtonComponent = ({ title ,onClick }) => {
  return <Button type="primary" onClick={onClick}>{title}</Button>;
};

export default ButtonComponent;
