import React from "react";

import GenderContainer from "@/features/Employees/EmployeesSettings/Masters/Genders/containers/index";
import DesignationContainer from "@/features/Employees/EmployeesSettings/Masters/Designation/containers/index";
import AppointmentTypesContainer from "@/features/Employees/EmployeesSettings/Masters/AppointmentTypes/containers/index";

import CustomTabs from "@/shared/CustomTab";

import { AntdFlex, AntdTypography, Breadcrumb } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

import { EMPLOYEES_ROUTES } from "@/utils/constants/routeConstants";
import SalutationsContainer from "@/features/Employees/EmployeesSettings/Masters/Salutations/container";
import MaritalStatusContainer from "@/features/Employees/EmployeesSettings/Masters/MaritalStatus/container";
import MotherTonguesContainer from "@/features/Employees/EmployeesSettings/Masters/MotherTongues/container";
import ReligionsContainer from "@/features/Employees/EmployeesSettings/Masters/Religions/container";
import CasteCategoriesContainer from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/container";
import CastesContainer from "@/features/Employees/EmployeesSettings/Masters/Castes/container";
import EmployeeNumberSeriesContainer from "@/features/Employees/EmployeesSettings/Masters/EmployeeNumberSeries/container";

const {
  GENDER,
  DESIGNATION,
  APPOINTMENT_TYPE,
  SALUTATIONS,
  MARITAL_STATUS,
  MOTHER_TONGUES,
  RELIGIONS,
  CASTE_CATEGORIES,
  CASTES,
  EMPLOYEE_NUMBER_SERIES,
} = EMPLOYEES_ROUTES;

const items = [
  {
    key: GENDER,
    label: "Genders",
    children: <GenderContainer />,
  },
  {
    key: EMPLOYEE_NUMBER_SERIES,
    label: "Employee Number Series",
    children: <EmployeeNumberSeriesContainer />,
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

  {
    key: MOTHER_TONGUES,
    label: "Mother Tongues",
    children: <MotherTonguesContainer />,
  },

  {
    key: RELIGIONS,
    label: "Religions",
    children: <ReligionsContainer />,
  },

  {
    key: CASTES,
    label: "Castes",
    children: <CastesContainer />,
  },

  {
    key: CASTE_CATEGORIES,
    label: "Caste Categories",
    children: <CasteCategoriesContainer />,
  },

  {
    key: MARITAL_STATUS,
    label: "Marital Statuses",
    children: <MaritalStatusContainer />,
  },
];

const EmployeeMastersContainer: React.FC = () => {
  return (
    <AntdFlex vertical gap={20} className="flex-1 ovf-y">
      <AntdFlex justify="space-between" align="center">
        <AntdFlex>
          <AntdTypography.Title level={5} className="fw-bold">
            {translator("employeeMasters.title")}
          </AntdTypography.Title>
          <Breadcrumb
            className="ml-1 pt-0.25"
            style={{ fontSize: "12px" }}
            items={[
              {
                title: translator("employee.employeeRecord.parentTitle"),
              },
              {
                title: translator("employeeFormFields.settingTitle"),
              },
              {
                title: (
                  <AntdTypography.Text className="fs-3" style={{ color: "blue" }}>
                    {translator("employeeMasters.title")}
                  </AntdTypography.Text>
                ),
              },
            ]}
          />
        </AntdFlex>
      </AntdFlex>
      <AntdFlex className="flex-1 ovf-y flex-column rs-page-content">
        <AntdFlex className="flex-column p-rel mh100 ovf-y">
          <CustomTabs items={items} className="rs-tab-level1 rs-tab-level-with-top-body-margin" />
        </AntdFlex>
      </AntdFlex>
    </AntdFlex>
  );
};

export default EmployeeMastersContainer;
