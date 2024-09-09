/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import ErpCoordinatorModal from "../containers/ErpCoordinatorModal";

import { AntdButton, AntdFlex, AntdTypography } from "@/core/AntdWrappers";
import { UserOutlined } from "@/core/AntdIconsWrappers";
import CustomModal from "@/shared/CustomModal";
import CustomSpinner from "@/shared/CustomSpinner";
import { CustomTable } from "@/shared/CustomTable";
import UnderDevelopmentPage from "@/shared/UnderDevelopmentPage";
// TODO: will be use after merging access rights feature
// import AccessRightsTable from "@/shared/AccessRightsTable/AccessRightsTable";

import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import translator from "@/i18n/translator";
import { useGetErpCoordinatorsListQuery } from "../api";

import { academicErpCoordinatorColumns, erpCoordinatorTypes, overallAndOfficeErpCoordinatorColumns } from "../utils";

// TODO: will be uncommented once academic coordinator type is created at backend
// import { ACADEMIC_ROUTES } from "@/utils/constants/routeConstants";
// import AcademicCoordinatorTypes from "./AcademicCoordinatorTypes";
import { ACADEMIC } from "../constants";

// ---------------------------------------------------------------------------------------------------------------

const { Text } = AntdTypography;

// TODO: will be use after merging access rights feature
// const { COORDINATOR_TYPE } = ACADEMIC_ROUTES;

interface IErpCoordinatorsListingComponent {
  // formik: FormikProps<IAddErpCoordinatorFormValues>;
  formik: any;
  currentErpCoordinatorType: string;
  isAddErpCoordinatorModalOpen: boolean;
  handleOnCancel: () => void;
  handleAddCoordinator: () => void;
  currentPath: string;
}

const ErpCoordinatorsListingComponent: React.FC<IErpCoordinatorsListingComponent> = ({
  formik,
  currentErpCoordinatorType,
  isAddErpCoordinatorModalOpen,
  handleOnCancel,
  handleAddCoordinator,
  currentPath,
}) => {
  // ---------------------------------------------------------------------------------------------------------------

  // Access Rights

  const [isAccessRightsModalOpen, setIsAccessRightsModalOpen] = useState(false);

  const toggleAccessRightsModal = () => setIsAccessRightsModalOpen(!isAccessRightsModalOpen);

  const handleAccessRightsClick = () => {
    toggleAccessRightsModal();
  };

  // ---------------------------------------------------------------------------------------------------------------

  // Erp coordinators listing api

  const {
    data: {
      attributes: { org_uid },
    },
  } = useAppSelector((state: RootState) => state.login);

  const {
    data: erpCoordinatorsList,
    isLoading: isErpCoordinatorsListLoading,
    refetch: refetchErpCoordinatorsListApi,
  } = useGetErpCoordinatorsListQuery({
    erp_coordinator_type: currentErpCoordinatorType || "",
    org_uid,
  });

  console.log(" inside erp list component erpCoordinatorsList", erpCoordinatorsList);

  useEffect(() => {
    refetchErpCoordinatorsListApi();
  }, [currentErpCoordinatorType]);

  // ---------------------------------------------------------------------------------------------------------------

  const currentErpCoordinatorDisplayValue = erpCoordinatorTypes.find((type) => type.label === currentPath)?.value;

  return (
    <AntdFlex vertical gap="middle" className="flex-1 ovf-y p-1">
      <AntdFlex justify="space-between" gap="middle" align="center">
        <Text className="fs-5 fw-bold">
          {translator(`${currentErpCoordinatorDisplayValue}`)} {translator("erpCoordinator.coordinators")}
        </Text>
        <AntdFlex>
          <AntdFlex gap={10}>
            {currentPath !== ACADEMIC && (
              <AntdButton type="primary" ghost icon={<UserOutlined />} onClick={handleAccessRightsClick}>
                {translator("accessRights.accessRights")}
              </AntdButton>
            )}
            <AntdButton onClick={handleAddCoordinator} type="primary">
              {translator("erpCoordinator.modal.add")}
              {translator(`${currentErpCoordinatorDisplayValue}`)} {translator("erpCoordinator.coordinator")}
            </AntdButton>
          </AntdFlex>
        </AntdFlex>
      </AntdFlex>
      <AntdFlex>
        {isErpCoordinatorsListLoading ? (
          <CustomSpinner />
        ) : (
          <CustomTable
            className="wp100"
            dataSource={erpCoordinatorsList?.data || []}
            columns={
              (currentPath === ACADEMIC
                ? academicErpCoordinatorColumns()
                : overallAndOfficeErpCoordinatorColumns()) as any
            }
            isPagination={false}
          />
        )}
      </AntdFlex>

      {/* Add Erp Coordinator Modal */}
      {isAddErpCoordinatorModalOpen && (
        <CustomModal
          title={`${translator("erpCoordinator.modal.add")} ${translator(`${currentErpCoordinatorDisplayValue}`)} ${translator("erpCoordinator.coordinator")}`}
          isOpen={isAddErpCoordinatorModalOpen}
          closable={false}
          footer={null}
          width={500}
          primaryButtonText={translator("modal.add")}
          cancelText={translator("modal.cancelButtonText")}
          handlePrimaryButtonClick={formik.handleSubmit}
          handleOnCancel={handleOnCancel}
          className="rs-org-modal rs-org-modal-md"
        >
          <ErpCoordinatorModal formik={formik} erpCoordinatorType={currentPath} />
        </CustomModal>
      )}

      {/* Access Rights Modal */}
      {isAccessRightsModalOpen && (
        <CustomModal
          title={`${translator(`${currentErpCoordinatorDisplayValue}`)} ${translator("erpCoordinator.modal.editModalSuffix")} ${translator("accessRights.accessRights")}`}
          isOpen={isAccessRightsModalOpen}
          closable={false}
          footer={null}
          width={500}
          primaryButtonText={translator("modal.add")}
          cancelText={translator("modal.cancelButtonText")}
          handlePrimaryButtonClick={() => {}}
          handleOnCancel={toggleAccessRightsModal}
          className="full-screen-modal"
        >
          {/* TODO: will be uncommented on merging access rights PR */}
          {/* <AccessRightsTable /> */}
          <UnderDevelopmentPage />
        </CustomModal>
      )}

      {/* Academic coordinator type route */}
      <AntdFlex vertical gap="middle" className="flex-1">
        <Routes>
          <Route index element={<Navigate to={""} replace />} />
          {/* TODO: will be uncommented once academic coordinator type is created at backend */}
          {/* <Route path={COORDINATOR_TYPE} element={<AcademicCoordinatorTypes />} /> */}
          <Route path="*" element={<Navigate to={""} replace />} />
        </Routes>
      </AntdFlex>
    </AntdFlex>
  );
};

export default ErpCoordinatorsListingComponent;
