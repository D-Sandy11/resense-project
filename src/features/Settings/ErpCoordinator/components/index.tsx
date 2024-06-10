import React from "react";
import { useLocation } from "react-router-dom";

import { AntdFlex, AntdTooltip, AntdTypography } from "@/core/AntdWrappers";
import { InfoCircleOutlined } from "@/core/AntdIconsWrappers";

import ErpCoordinatorsListingComponent from "./ErpCoordinatorsListingComponent";
import AcademicCoordinatorTypes from "./AcademicCoordinatorTypes";

import CustomTabs from "@/shared/CustomTab";

import translator from "@/i18n/translator";

import { ERP_COORDINATOR_ROUTES } from "@/utils/constants/routeConstants";

const { Title } = AntdTypography;

const {
  OVERALL: OVERALL_ERP_COORDINATOR_ROUTE,
  ACADEMIC: ACADEMIC_ERP_COORDINATOR_ROUTE,
  OFFICE: OFFICE_ERP_COORDINATOR_ROUTE,
} = ERP_COORDINATOR_ROUTES;

const ErpCoordinatorsTabComponent: React.FC = () => {
  const erpCoordinatorTypesTabItems = [
    {
      key: OVERALL_ERP_COORDINATOR_ROUTE,
      label: "Overall ERP Coordinator",
      children: <ErpCoordinatorsListingComponent />,
    },
    {
      key: ACADEMIC_ERP_COORDINATOR_ROUTE,
      label: "Academic ERP Coordinator",
      children: <ErpCoordinatorsListingComponent />,
    },
    {
      key: OFFICE_ERP_COORDINATOR_ROUTE,
      label: "Office ERP Coordinator",
      children: <ErpCoordinatorsListingComponent />,
    },
  ];

  const location = useLocation();
  const currentPath: string = location.pathname.split("/").pop() ?? "";

  return (
    <>
      {currentPath === "coordinator-type" ? (
        <AcademicCoordinatorTypes />
      ) : (
        <AntdFlex vertical gap="middle" className="flex-1 px-1">
          <AntdFlex justify="space-between">
            <AntdFlex gap="small">
              <Title level={4}>{translator("erpCoordinatorerpCoordinators")}</Title>
              <AntdTooltip
                placement="topLeft"
                title="Only BluNode Coordinators and Admins will be able to raise tickets"
              >
                <InfoCircleOutlined />
              </AntdTooltip>
            </AntdFlex>
          </AntdFlex>
          <CustomTabs items={erpCoordinatorTypesTabItems} />
        </AntdFlex>
      )}
    </>
  );
};

export default ErpCoordinatorsTabComponent;
