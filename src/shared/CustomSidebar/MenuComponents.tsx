import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { MenuProps } from "antd";
import { AntdMenu } from "@/core/AntdWrappers";
import { MenuItem, admissionMenu, attendanceMenu, dashboardMenu, employeeMenu } from "@/shared/CustomSidebar/utils";

import { ADMISSION, ATTENDANCE, DASHBOARD, EMPLOYEE } from "@/shared/CustomSidebar/constants";

interface IMenuComponents {
  activeKey: string;
}

const MenuComponents: React.FC<IMenuComponents> = ({ activeKey }) => {
  const [menu, setMenu] = useState<MenuItem[]>(dashboardMenu);

  const navigate = useNavigate();

  const onClick: MenuProps["onClick"] = (e) => {
    switch (e.key) {
      case "sub1":
        navigate("/settings");
        break;
      case "formFields":
        navigate("/employees/employee-settings/form-fields");
        break;
      case "masters":
        navigate("/employees/employee-settings/masters");
        break;
      case "employee-record":
        navigate("/dashboard");
        break;
      default:
        navigate("/dashboard");
        break;
    }
  };

  useEffect(() => {
    switch (activeKey) {
      case DASHBOARD:
        setMenu(dashboardMenu);
        break;
      case EMPLOYEE:
        setMenu(employeeMenu());
        break;
      case ADMISSION:
        setMenu(admissionMenu);
        break;
      case ATTENDANCE:
        setMenu(attendanceMenu);
        break;
      default:
        break;
    }
  }, [activeKey]);

  console.log(dashboardMenu);

  return (
    <AntdMenu
      style={{ width: "10rem" }}
      className="ovf-y"
      theme="light"
      mode="inline"
      defaultSelectedKeys={[dashboardMenu[0]?.key as string]}
      items={menu}
      onClick={onClick}
    />
  );
};

export default MenuComponents;
