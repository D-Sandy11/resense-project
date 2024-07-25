import React from "react";
import { useLocation } from "react-router-dom";

import { AntdFlex, AntdTooltip, AntdTypography } from "@/core/AntdWrappers";
import { InfoCircleOutlined } from "@/core/AntdIconsWrappers";

import ErpCoordinatorsListing from "../containers/ErpCoordinatorListing";
// TODO: will be uncommented once academic coordinator type is created at backend
// import AcademicCoordinatorTypes from "./AcademicCoordinatorTypes";

import CustomTabs from "@/shared/CustomTab";
import UnderDevelopmentPage from "@/shared/UnderDevelopmentPage";

import translator from "@/i18n/translator";

import { COORDINATOR_TYPE_ROUTE } from "../constants";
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
      label: translator("erpCoordinator.overallERPCoordinator"),
      children: <ErpCoordinatorsListing />,
    },
    {
      key: ACADEMIC_ERP_COORDINATOR_ROUTE,
      label: translator("erpCoordinator.academicERPCoordinator"),
      children: <UnderDevelopmentPage />,
    },
    {
      key: OFFICE_ERP_COORDINATOR_ROUTE,
      label: translator("erpCoordinator.officeERPCoordinator"),
      children: <ErpCoordinatorsListing />,
    },
  ];

  const location = useLocation();
  const currentPath: string = location.pathname.split("/").pop() ?? "";

  return (
    <>
      {currentPath === COORDINATOR_TYPE_ROUTE ? (
        // TODO: will be uncommented once academic coordinator type is created at backend
        // <AcademicCoordinatorTypes />
        <>Academic Coordinator Types</>
      ) : (
        <AntdFlex vertical gap={16} className="flex-1 ovf-y">
          <AntdFlex justify="space-between" className="rs-sub-page-head">
            <AntdFlex gap="small" align="center">
              <Title level={5} className="fw-bold">
                {translator("erpCoordinator.erpCoordinators")}
              </Title>
              <AntdTooltip placement="topLeft" title={translator("erpCoordinator.tooltip")}>
                <InfoCircleOutlined />
              </AntdTooltip>
            </AntdFlex>
          </AntdFlex>
          <AntdFlex className="flex-1 ovf-y flex-column rs-page-content">
            <AntdFlex className="flex-column bg-light p-rel">
              <CustomTabs items={erpCoordinatorTypesTabItems} />
            </AntdFlex>
          </AntdFlex>
        </AntdFlex>
      )}
    </>
  );
};

export default ErpCoordinatorsTabComponent;
