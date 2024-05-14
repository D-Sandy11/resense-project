import React from "react";
import { FormikProps } from "formik";

import { AntdButton, AntdFlex, AntdTooltip, AntdTypography } from "@/core/AntdWrappers";
import { InfoCircleOutlined } from "@/core/AntdIconsWrappers";
import AdminModalBody from "@/features/Settings/Admins/components/AdminModalBody";
import CustomModal from "@/shared/CustomModal";
import { CustomTable } from "@/shared/CustomTable";
import adminColumns from "@/features/Settings/Admins/utils";

import { IFormValues, IAdminItem } from "@/features/Settings/Admins/admins";
import translator from "@/i18n/translator";

interface IAdminsComponent {
  toggleAddAdmin: () => void;
  isModalOpen: boolean;
  handleOnCancel: () => void;
  formik: FormikProps<IFormValues>;
  adminListData: Array<IAdminItem> | undefined;
  isLoading: boolean;
  minimunActiveCount: number | undefined;
}

const AdminsComponent: React.FC<IAdminsComponent> = ({
  toggleAddAdmin,
  isModalOpen,
  handleOnCancel,
  formik,
  adminListData,
  isLoading,
  minimunActiveCount,
}) => {
  return (
    <AntdFlex vertical gap="middle">
      <AntdFlex justify="space-between">
        <AntdFlex gap="small">
          <AntdTypography.Title level={4}>{translator("settings.admins.title")}</AntdTypography.Title>
          <AntdTooltip placement="right" title={translator("settings.admins.infoText")}>
            <InfoCircleOutlined />
          </AntdTooltip>
        </AntdFlex>
        <AntdButton onClick={toggleAddAdmin} type="primary">
          {translator("settings.admins.modalTitle.add")}
        </AntdButton>
      </AntdFlex>
      <AntdFlex>
        <CustomTable
          isLoading={isLoading}
          dataSource={adminListData || []}
          columns={adminColumns(minimunActiveCount)}
        />
      </AntdFlex>

      <CustomModal
        title={translator("settings.admins.modalTitle.add")}
        isOpen={isModalOpen}
        closable={false}
        footer={null}
        width={500}
        primaryButtonText={translator("settings.admins.buttons.add")}
        cancelText={translator("settings.admins.cancelButtonText")}
        handlePrimaryButtonClick={formik.handleSubmit}
        isPrimaryButtonDisabled={!(formik.isValid && formik.dirty)}
        handleOnCancel={handleOnCancel}
      >
        <AdminModalBody formik={formik} />
      </CustomModal>
    </AntdFlex>
  );
};

export default AdminsComponent;
