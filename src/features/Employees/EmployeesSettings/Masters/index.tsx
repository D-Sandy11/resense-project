import React from "react";

import GenderContainer from "@/features/Employees/EmployeesSettings/Masters/Genders/containers/index";
import DesignationContainer from "@/features/Employees/EmployeesSettings/Masters/Designation/containers/index";
import AppointmentTypesContainer from "@/features/Employees/EmployeesSettings/Masters/AppointmentTypes/containers/index";

import { AntdFlex, AntdTypography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import CustomTabs from "@/shared/CustomTab";

import { EMPLOYEES_ROUTES } from "@/utils/constants/routeConstants";

const { GENDER, DESIGNATION, APPOINTMENT_TYPE } = EMPLOYEES_ROUTES;

const EmployeeTabs: React.FC = () => {
  const items = [
    {
      key: GENDER,
      label: "Genders",
      children: <GenderContainer />,
    },
    {
      key: DESIGNATION,
      label: "Designations",
      children: <DesignationContainer />,
    },

    {
      key: APPOINTMENT_TYPE,
      label: "Appointment Types",
      children: <AppointmentTypesContainer />,
    },
  ];

  return (
    <AntdFlex vertical gap={16} className="flex-1 ovf-y">
      <AntdFlex justify="space-between" className="rs-sub-page-head">
        <AntdTypography.Title level={5} className="fw-bold">
          {translator("employeeMasters.title")}
        </AntdTypography.Title>
      </AntdFlex>
      <AntdFlex className="flex-1 ovf-y flex-column rs-page-content">
        <AntdFlex className="flex-column bg-light p-rel">
          <CustomTabs items={items} />
        </AntdFlex>
      </AntdFlex>
    </AntdFlex>
  );
};

export default EmployeeTabs;
