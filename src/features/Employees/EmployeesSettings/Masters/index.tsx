import React from "react";
import { Route, Routes, useNavigate } from "react-router-dom";

import GenderContainer from "@/features/Employees/EmployeesSettings/Masters/Genders/containers/index";
import DesignationContainer from "@/features/Employees/EmployeesSettings/Masters/Designation/containers/index";
import AppointmentTypesContainer from "@/features/Employees/EmployeesSettings/Masters/AppointmentTypes/containers/index";

import { AntdFlex, AntdTypography, Breadcrumb, AntdCard } from "@/core/AntdWrappers";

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

const EmployeeMastersContainer: React.FC = () => {
  const employeeItems = () => [
    {
      key: GENDER,
      value: GENDER,
      label: translator("employeeMasters.gender.title"),
    },
    {
      key: EMPLOYEE_NUMBER_SERIES,
      value: EMPLOYEE_NUMBER_SERIES,
      label: translator("employeeMasters.employeeNumberSeries.title"),
    },
    {
      key: DESIGNATION,
      value: DESIGNATION,
      label: translator("employeeMasters.designation.title"),
    },

    {
      key: APPOINTMENT_TYPE,
      value: APPOINTMENT_TYPE,
      label: translator("employeeMasters.appointments.title"),
    },

    {
      key: SALUTATIONS,
      value: SALUTATIONS,
      label: translator("employeeMasters.salutations.title"),
    },

    {
      key: MOTHER_TONGUES,
      value: MOTHER_TONGUES,
      label: translator("employeeMasters.motherTongues.title"),
    },

    {
      key: RELIGIONS,
      value: RELIGIONS,
      label: translator("employeeMasters.religions.title"),
    },

    {
      key: CASTES,
      value: CASTES,
      label: translator("employeeMasters.castes.title"),
    },

    {
      key: CASTE_CATEGORIES,
      value: CASTE_CATEGORIES,
      label: translator("employeeMasters.casteCategories.title"),
    },

    {
      key: MARITAL_STATUS,
      label: translator("employeeMasters.maritalStatus.title"),
      value: MARITAL_STATUS,
    },
  ];

  const navigate = useNavigate();

  // Update route
  const handleListingDataClick = (key: string) => {
    navigate(`${key}`);
  };

  return (
    <AntdFlex vertical className="flex-1 ovf-y">
      <AntdFlex vertical gap={20} className="ovf-y">
        <AntdFlex justify="space-between" align="center">
          <AntdFlex>
            <AntdTypography.Title level={5} className="fw-bold pb-1">
              {translator("employeeMasters.title")}
            </AntdTypography.Title>
            <Breadcrumb
              className="ml-1 pt-0.25 fs-3"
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
      </AntdFlex>

      <AntdFlex className="ovf-y rs-page-content">
        {/* <AntdFlex className="p-rel mh100 ovf-y"> */}
        {/* One component for showing the list items with search box */}
        <CustomListWithSearch
          year={employeeItems()}
          title={translator("employeeMasters.title")}
          onYearClick={handleListingDataClick}
          defaultSelectedYear={GENDER}
        />

        {/* In the card, we will have routes which will be rendered 
              based on the selected item from Custom List with search
          */}

        <AntdCard className="rs-ord-add-card-custom flex-1 ovf-y mx-1 mr-10">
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
  );
};

export default EmployeeMastersContainer;
