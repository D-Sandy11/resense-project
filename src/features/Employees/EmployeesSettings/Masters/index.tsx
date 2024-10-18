import React from "react";

import GenderContainer from "@/features/Employees/EmployeesSettings/Masters/Genders/containers/index";
import DesignationContainer from "@/features/Employees/EmployeesSettings/Masters/Designation/containers/index";
import AppointmentTypesContainer from "@/features/Employees/EmployeesSettings/Masters/AppointmentTypes/containers/index";

import CustomTabs from "@/shared/CustomTab";

import { AntdFlex, AntdTypography } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

import { EMPLOYEES_ROUTES } from "@/utils/constants/routeConstants";
import SalutationsContainer from "@/features/Employees/EmployeesSettings/Masters/Salutations/container";

const { GENDER, DESIGNATION, APPOINTMENT_TYPE, SALUTATIONS } = EMPLOYEES_ROUTES;

const EmployeeMastersContainer: React.FC = () => {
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

    {
      key: SALUTATIONS,
      label: "Salutations",
      children: <SalutationsContainer />,
    },
  ];

  return (
    <AntdFlex vertical gap={20} className="flex-1 ovf-y">
      <AntdFlex justify="space-between" align="center">
        <AntdTypography.Title level={5} className="fw-bold">
          {translator("employeeMasters.title")}
        </AntdTypography.Title>
      </AntdFlex>
      <AntdFlex className="flex-1 ovf-y flex-column rs-page-content">
        <AntdFlex className="flex-column p-rel mh100 ovf-y">
          <CustomTabs items={items} className="rs-tab-level1" />
        </AntdFlex>
      </AntdFlex>
    </AntdFlex>
  );
};

export default EmployeeMastersContainer;
