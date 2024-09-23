import React from "react";

import AcademicCordinatorModalBody from "./AcademicCordinatorModalBody";

import CustomModal from "@/shared/CustomModal";
import { CustomTable } from "@/shared/CustomTable";
import { AntdButton, AntdFlex, Typography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

import { columns } from "@/features/Settings/ErpCoordinator/AcademicCoordinatorType/utils";

import { IAcademicCoordinatorProps } from "@/features/Settings/ErpCoordinator/ErpCoordinator";

import { ArrowLeftOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { ERP_COORDINATOR_ROUTES, SETTINGS_ROUTES } from "@/utils/constants/routeConstants";

const { Title, Text } = Typography;
const { ERP_COORDINATOR } = SETTINGS_ROUTES;
const { ACADEMIC } = ERP_COORDINATOR_ROUTES;

const CreateCoordinatorTypeForm: React.FC<IAcademicCoordinatorProps> = ({
  formik,
  isModalOpen,
  dataSource,
  toggleModalOpen,
  handleFormSubmit,
  handleOnCancel,
  accessRigthsData,
  getAccessRightsData,
}) => {
  const navigate = useNavigate();
  return (
    <AntdFlex vertical gap={16} className="flex-1 ovf-y">
      <AntdFlex justify="space-between" className="rs-sub-page-head">
        <AntdFlex>
          <AntdButton type="link" className="p-0 mr-1">
            <ArrowLeftOutlined onClick={() => navigate(ERP_COORDINATOR + ACADEMIC)} />
          </AntdButton>
          <Title level={5} className="fw-bold">
            <Text className="fw-normal">{translator("erpCoordinator.erpCoordinator")}</Text>
            {" > "} {translator("erpCoordinator.academicCoordinatorType")}
          </Title>
        </AntdFlex>
        <AntdButton type="primary" onClick={toggleModalOpen}>
          {translator("modal.create")} {translator("erpCoordinator.academicCoordinatorType")}
        </AntdButton>
      </AntdFlex>

      <AntdFlex className="flex-1">
        <CustomTable dataSource={dataSource} columns={columns} isPagination={false} className="wp100" />
        <CustomModal
          title={`${translator("modal.create")} ${translator("erpCoordinator.academicCoordinatorType")}`}
          isOpen={isModalOpen}
          closable={false}
          footer={null}
          primaryButtonText={translator("modal.create")}
          cancelText={translator("modal.cancelButtonText")}
          handlePrimaryButtonClick={handleFormSubmit}
          isPrimaryButtonDisabled={!(formik.isValid && formik.dirty)}
          handleOnCancel={handleOnCancel}
          className="full-screen-modal"
        >
          <AcademicCordinatorModalBody
            type="create"
            formik={formik}
            accessRigthsData={accessRigthsData}
            getAccessRightsData={getAccessRightsData}
            selectedAction="Create"
          />
        </CustomModal>
      </AntdFlex>
    </AntdFlex>
  );
};

export default CreateCoordinatorTypeForm;
