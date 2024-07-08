import { AntdFlex, AntdTypography } from "@/core/AntdWrappers";
import React from "react";
// import EmployeesComponent from "../components";
const { Text } = AntdTypography;

const Employees: React.FC = () => {
  return (
    <AntdFlex vertical gap="small" className="rs-card bg-light flex-1 ovf-y">
      <AntdFlex gap="small" align="center" className="px-1 pt-1">
        <Text className="fw-bold">Employees</Text>
      </AntdFlex>
      {/* <EmployeesComponent /> */}
    </AntdFlex>
  );
};

export default Employees;
