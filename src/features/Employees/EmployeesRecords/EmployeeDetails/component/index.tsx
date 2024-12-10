import React, { lazy, Suspense } from "react";

import { useNavigate } from "react-router-dom";

import EmployeeDisplayInformationContainer from "../../DisplayInformation/container";
// import EmployeeBasicDetailsContainer from "../BasicDetails/container";

import CustomTabs from "@/shared/CustomTab";
import { ArrowLeftOutlined } from "@/core/AntdIconsWrappers";
import { AntdButton, AntdFlex, AntdTypography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import CustomSpinner from "@/shared/CustomSpinner";
// import EmployeePersonalDetailsContainer from "../PersonalDetails/container";

const { Title } = AntdTypography;
const LazyEmployeeBasicDetailsContainer = lazy(() => import("../BasicDetails/container"));
const LazyEmployeePersonalDetailsContainer = lazy(() => import("../PersonalDetails/container"));
const LazyEmployeeAddressContainer = lazy(() => import("../Address/container"));
const LazyTechnicalSkillContainer = lazy(() => import("../TechnicalSkills/Container"));

const EmployeeDetailsComponent: React.FC = () => {
  const navigate = useNavigate();

  const handleBackClick = () => {
    navigate("/employees/employee-records"); // Go back to the last page
  };

  const tabItems = [
    {
      key: "basicDetailsTab",
      label: translator("employee.basicDetails.basicDetailsTab"),
      children: (
        <>
          <Suspense fallback={<CustomSpinner />}>
            <LazyEmployeeBasicDetailsContainer />
          </Suspense>
        </>
      ),
      // <LazyEmployeeBasicDetailsContainer />,
    },
    {
      key: "personalDetailsTab",
      label: translator("employee.basicDetails.personalDetailsTab"),
      // children: <LazyEmployeePersonalDetailsContainer />,
      children: (
        <>
          <Suspense fallback={<CustomSpinner />}>
            <LazyEmployeePersonalDetailsContainer />
          </Suspense>
        </>
      ),
    },
    {
      key: "addressTab",
      label: translator("employee.address.addressTab"),
      children: (
        <>
          <Suspense fallback={<CustomSpinner />}>
            <LazyEmployeeAddressContainer />
          </Suspense>
        </>
      ),
    },
    {
      key: "technicalSkillTab",
      label: translator("employee.technicalSkill.technicalSkill"),
      children: (
        <>
          <Suspense fallback={<CustomSpinner />}>
            <LazyTechnicalSkillContainer />
          </Suspense>
        </>
      ),
    },
  ];

  return (
    <AntdFlex vertical className="flex-1 ovf-y">
      <AntdFlex align="center" justify="space-between">
        <AntdFlex align="center" gap={10}>
          <AntdButton icon={<ArrowLeftOutlined />} onClick={handleBackClick} type="link" />
          <Title level={5} className="fw-bold">
            {translator("employee.basicDetails.employeeDetails")}
          </Title>
        </AntdFlex>
      </AntdFlex>

      <AntdFlex>
        <EmployeeDisplayInformationContainer />
      </AntdFlex>

      {/* Active - Inactive Tabs */}
      <AntdFlex vertical className="flex-1 ovf-y my-0.5 px-0.375 px-1">
        <CustomTabs className="rs-tab-level1 rs-tab-level-with-top-body-margin" items={tabItems} />
      </AntdFlex>
    </AntdFlex>
  );
};

export default EmployeeDetailsComponent;
