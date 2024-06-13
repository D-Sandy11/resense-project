import React, { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { FormikProps } from "formik";

import { AntdButton, AntdFlex, AntdTypography, UploadChangeParam, UploadFile } from "@/core/AntdWrappers";
import { UserOutlined } from "@/core/AntdIconsWrappers";
import CustomModal from "@/shared/CustomModal";
import CustomSpinner from "@/shared/CustomSpinner";
import { CustomTable } from "@/shared/CustomTable";

import translator from "@/i18n/translator";
import { academicErpCoordinatorColumns, erpCoordinatorTypes, overallAndOfficeErpCoordinatorColumns } from "../utils";
import ErpCoordinatorModalComponent from "./ErpCoordinatorModalComponent";
import { ACADEMIC_ROUTES } from "@/utils/constants/routeConstants";
import AcademicCoordinatorTypes from "./AcademicCoordinatorTypes";
import { ACADEMIC } from "../constants";

import AccessRightsTable from "@/shared/AccessRightsTable/AccessRightsTable";
import { useGetErpCoordinatorsListQuery } from "../api";
import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import { IFileElement } from "@/shared/DigitalOceanDocsUtils/Components/FilesList";
import { IAddFormValues } from "../containers/ErpCoordinatorListing";

// ---------------------------------------------------------------------------------------------------------------

const { Title } = AntdTypography;

const { COORDINATOR_TYPE } = ACADEMIC_ROUTES;

interface IErpCoordinatorsListingComponent {
  filesListArray: IFileElement[];
  formik: FormikProps<IAddFormValues>;
  currentErpCoordinatorType: string;
  handleDocumentsClick: (erpCoordinatorUid: string) => void;
  handleDownloadFile: (filePath: string) => void;
  handleUploadFile: (info: UploadChangeParam<UploadFile<File>>, erpCoordinatorUid: string) => void;
  handleDeleteFile: (filePath: string, documentUid: string) => void;
  isAddErpCoordinatorModalOpen: boolean;
  handleOnCancel: () => void;
  handleAddCoordinator: () => void;
  currentPath: string;
}

const ErpCoordinatorsListingComponent: React.FC<IErpCoordinatorsListingComponent> = ({
  filesListArray,
  formik,
  currentErpCoordinatorType,
  handleDocumentsClick,
  handleDownloadFile,
  handleUploadFile,
  handleDeleteFile,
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
    isLoading: erpCoordinatorsListLoading,
    refetch: refetchErpCoordinatorsListApi,
  } = useGetErpCoordinatorsListQuery({
    erp_coordinator_type: currentErpCoordinatorType || "",
    org_uid,
  });

  useEffect(() => {
    refetchErpCoordinatorsListApi();
  }, [currentErpCoordinatorType]);

  // ---------------------------------------------------------------------------------------------------------------

  const currentErpCoordinatorDisplayValue = erpCoordinatorTypes.find((type) => type.label === currentPath)?.value;

  return (
    <AntdFlex vertical gap="middle" className="flex-1 ovf-y p-1">
      <AntdFlex justify="space-between" gap="middle" className="">
        <AntdFlex>
          <Title level={5} className="fw-bold">
            {translator(`${currentErpCoordinatorDisplayValue}`)} {translator("erpCoordinator.coordinators")}
          </Title>
        </AntdFlex>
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
        {erpCoordinatorsListLoading ? (
          <CustomSpinner />
        ) : (
          <CustomTable
            className="wp100"
            dataSource={erpCoordinatorsList?.data || []}
            columns={
              currentPath === ACADEMIC
                ? academicErpCoordinatorColumns(
                    handleDocumentsClick,
                    handleDownloadFile,
                    handleUploadFile,
                    handleDeleteFile,
                    filesListArray ? filesListArray : [],
                  )
                : overallAndOfficeErpCoordinatorColumns(
                    handleDocumentsClick,
                    handleDownloadFile,
                    handleUploadFile,
                    handleDeleteFile,
                    filesListArray ? filesListArray : [],
                  )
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
          <ErpCoordinatorModalComponent formik={formik} erpCoordinatorType={currentPath} />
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
          <AccessRightsTable />
        </CustomModal>
      )}

      {/* Academic coordinator type route */}
      <AntdFlex vertical gap="middle" className="flex-1">
        <Routes>
          <Route index element={<Navigate to={""} replace />} />
          <Route path={COORDINATOR_TYPE} element={<AcademicCoordinatorTypes />} />
          <Route path="*" element={<Navigate to={""} replace />} />
        </Routes>
      </AntdFlex>
    </AntdFlex>
  );
};

export default ErpCoordinatorsListingComponent;
