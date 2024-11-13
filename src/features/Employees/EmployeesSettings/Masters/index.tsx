import React from "react";
import { Route, Routes, useNavigate } from "react-router-dom";

import GenderContainer from "@/features/Employees/EmployeesSettings/Masters/Genders/containers/index";
import DesignationContainer from "@/features/Employees/EmployeesSettings/Masters/Designation/containers/index";
import AppointmentTypesContainer from "@/features/Employees/EmployeesSettings/Masters/AppointmentTypes/containers/index";

import { AntdCard, AntdFlex, AntdTypography } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

import { EMPLOYEES_ROUTES } from "@/utils/constants/routeConstants";
import SalutationsContainer from "@/features/Employees/EmployeesSettings/Masters/Salutations/container";
import MaritalStatusContainer from "@/features/Employees/EmployeesSettings/Masters/MaritalStatus/container";
import MotherTonguesContainer from "@/features/Employees/EmployeesSettings/Masters/MotherTongues/container";
import ReligionsContainer from "@/features/Employees/EmployeesSettings/Masters/Religions/container";
import CasteCategoriesContainer from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/container";
import CastesContainer from "@/features/Employees/EmployeesSettings/Masters/Castes/container";
import EmployeeNumberSeriesContainer from "@/features/Employees/EmployeesSettings/Masters/EmployeeNumberSeries/container";
import CustomListWithSearch from "@/features/Academics/ProgramManagement/CurriculumScheme/component/CustomListWithSearch";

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

const transformedItems = items.map(({ key, label }) => ({
  value: key,
  label: label,
}));

const EmployeeMastersContainer: React.FC = () => {
  const navigate = useNavigate();

  // Update route
  const handleListingDataClick = (key: string) => {
    navigate(`${key}`);
  };

  return (
    <AntdFlex vertical gap={20} className="flex-1 ovf-y">
      <AntdFlex justify="space-between" align="center">
        <AntdTypography.Title level={5} className="fw-bold">
          {translator("employeeMasters.title")}
        </AntdTypography.Title>
      </AntdFlex>

      <AntdFlex className="flex-1 ovf-y flex-column rs-page-content">
        <AntdFlex className="p-rel mh100 ovf-y">
          {/* One component for showing the list items with search box */}
          <CustomListWithSearch
            year={transformedItems}
            title={translator("employeeMasters.title")}
            onYearClick={handleListingDataClick}
            defaultSelectedYear={GENDER}
          />

          {/* In the card, we will have routes which will be rendered 
              based on the selected item from Custom List with search
          */}
          <AntdCard className="rs-ord-add-card mx-1">
            <Routes>
              <Route path={GENDER} element={<GenderContainer />} />
              <Route path={EMPLOYEE_NUMBER_SERIES} element={<EmployeeNumberSeriesContainer />} />
              <Route path={DESIGNATION} element={<DesignationContainer />} />
              <Route path={APPOINTMENT_TYPE} element={<AppointmentTypesContainer />} />
              <Route path={SALUTATIONS} element={<SalutationsContainer />} />
              <Route path={MOTHER_TONGUES} element={<MotherTonguesContainer />} />
              <Route path={RELIGIONS} element={<ReligionsContainer />} />
              <Route path={CASTES} element={<CastesContainer />} />
              <Route path={CASTE_CATEGORIES} element={<CasteCategoriesContainer />} />
              <Route path={MARITAL_STATUS} element={<MaritalStatusContainer />} />
            </Routes>
          </AntdCard>
        </AntdFlex>
      </AntdFlex>
    </AntdFlex>
  );
};

export default EmployeeMastersContainer;
