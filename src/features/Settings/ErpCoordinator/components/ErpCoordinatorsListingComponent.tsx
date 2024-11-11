/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import ErpCoordinatorModal from "../containers/ErpCoordinatorModal";

import { AntdButton, AntdFlex, AntdTypography } from "@/core/AntdWrappers";
import { UserOutlined } from "@/core/AntdIconsWrappers";
import CustomModal from "@/shared/CustomModal";
import CustomSpinner from "@/shared/CustomSpinner";
import { CustomTable } from "@/shared/CustomTable";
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
import AcademicCordinatorModalBody from "../AcademicCoordinatorType/components/AcademicCordinatorModalBody";
import {
  useCreateAccessRightsMutation,
  useGetAccessRightsQuery,
  useUpdateAccessRightsMutation,
} from "@/shared/AccessRightsTable/api";
import {
  AccessRight,
  formatAccessRightsToApiData,
  transformAccessRightsData,
} from "@/shared/AccessRightsTable/FormatAccessRights";
import { skipToken } from "@reduxjs/toolkit/query";
import { humanizeText } from "@/utils/textUtils";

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
    // refetch: refetchErpCoordinatorsListApi,
  } = useGetErpCoordinatorsListQuery(
    currentErpCoordinatorType && org_uid
      ? {
          erp_coordinator_type: currentErpCoordinatorType || "academic_coordinator",
          org_uid,
        }
      : skipToken,
  );

  // useEffect(() => {
  //   debugger
  //   refetchErpCoordinatorsListApi();
  // }, [currentErpCoordinatorType]);

  // ---------------------------------------------------------------------------------------------------------------

  const currentErpCoordinatorDisplayValue = erpCoordinatorTypes.find((type) => type.label === currentPath)?.value;

  const [formattedAccessRights, setFormattedAccessRights] = useState<any>();

  const [updateAccessRights] = useUpdateAccessRightsMutation();
  const [createAccessRights] = useCreateAccessRightsMutation();

  const { data: erpCoordinatorAccessRights } = useGetAccessRightsQuery(
    erpCoordinatorsList?.data[0]
      ? {
          resourceable_id: erpCoordinatorsList?.data[0]?.attributes?.position_uid,
          resourceable_type: "Position",
        }
      : skipToken,
  );

  useEffect(() => {
    if (erpCoordinatorAccessRights?.data) {
      setFormattedAccessRights(transformAccessRightsData(erpCoordinatorAccessRights.data));
    }
  }, [erpCoordinatorAccessRights]);

  const [accessRightsData, setAccessRightsData] = useState<AccessRight[]>([]);
  const user_type = erpCoordinatorAccessRights?.data?.[0]?.attributes?.user_type;

  const getAccessRightsData = (data: any) => {
    setAccessRightsData(data);
  };

  const handleOnAccessRigthsSubmit = async () => {
    if (user_type === "Employee") {
      const accessRightsApiData = formatAccessRightsToApiData(
        accessRightsData,
        erpCoordinatorsList?.data[0]?.attributes?.position_uid,
        "Position",
      );
      if (accessRightsApiData?.access_rights) {
        const updatedAccessRightsApiData = {
          ...accessRightsApiData,
          access_rights: accessRightsApiData.access_rights.map((record: any) => ({
            ...record,
            uid: null, // Set the uid field to null for each record
          })),
        };
        const response = await createAccessRights(updatedAccessRightsApiData);

        if (response?.data?.success) {
          toggleAccessRightsModal();
        }
      }
    } else {
      const accessRightsApiData = formatAccessRightsToApiData(
        accessRightsData,
        erpCoordinatorsList?.data[0]?.attributes?.position_uid,
        "Position",
      );

      const updateResponse = await updateAccessRights(accessRightsApiData);

      if (updateResponse?.data?.success) {
        toggleAccessRightsModal();
      }
    }
  };

  return (
    <AntdFlex vertical gap="middle" className="flex-1 ovf-y p-1">
      <AntdFlex justify="space-between" gap="middle" align="center">
        <Text className="fs-5 fw-bold">
          {translator(`${currentErpCoordinatorDisplayValue}`)} {translator("erpCoordinator.erpCoordinators")}
        </Text>
        <AntdFlex>
          <AntdFlex gap={10}>
            {currentPath !== ACADEMIC && (
              <AntdButton
                type="primary"
                ghost
                icon={<UserOutlined />}
                onClick={handleAccessRightsClick}
                disabled={erpCoordinatorsList?.data?.length === 0}
              >
                {translator("accessRights.accessRights")}
              </AntdButton>
            )}
            <AntdButton onClick={handleAddCoordinator} type="primary">
              {translator("erpCoordinator.modal.add")}
              {translator(`${currentErpCoordinatorDisplayValue}`)} {translator("erpCoordinator.erpCoordinators")}
            </AntdButton>
          </AntdFlex>
        </AntdFlex>
      </AntdFlex>
      <AntdFlex className="flex-1 ovf-y">
        {isErpCoordinatorsListLoading ? (
          <CustomSpinner />
        ) : (
          <CustomTable
            className="rs-org-table rs-org-scroll-table"
            scroll={{ x: true, y: "true" }}
            dataSource={erpCoordinatorsList?.data || []}
            columns={
              (currentPath === ACADEMIC
                ? academicErpCoordinatorColumns()
                : overallAndOfficeErpCoordinatorColumns()) as any
            }
            isPagination={false}
            footer={() => (
              <AntdFlex align="center" gap={10}>
                <div title={humanizeText("")} className="status _green"></div>
                <AntdTypography>{translator("settings.status.active")}</AntdTypography>

                <div title={humanizeText("")} className="status _red"></div>
                <AntdTypography>{translator("settings.status.inactive")}</AntdTypography>
              </AntdFlex>
            )}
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
          <ErpCoordinatorModal
            formik={formik}
            erpCoordinatorType={currentPath}
            erpCoordinatorsList={erpCoordinatorsList}
          />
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
          primaryButtonText={translator("modal.update")}
          cancelText={translator("modal.cancelButtonText")}
          handlePrimaryButtonClick={handleOnAccessRigthsSubmit}
          handleOnCancel={toggleAccessRightsModal}
          className="full-screen-modal"
        >
          <AcademicCordinatorModalBody
            accessRigthsData={formattedAccessRights}
            getAccessRightsData={getAccessRightsData}
            erpCoordinatorType={currentPath}
            type="create"
            formik={formik}
          />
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
