import React from "react";
import { FormikProps } from "formik";

import { AntdButton, AntdFlex, AntdTooltip, AntdTypography, Typography } from "@/core/AntdWrappers";
import { InfoCircleOutlined } from "@/core/AntdIconsWrappers";
import AdminModalBody from "@/features/Settings/Admins/components/AdminModalBody";
import CustomModal from "@/shared/CustomModal";
import { CustomTable } from "@/shared/CustomTable";

import adminColumns from "@/features/Settings/Admins/utils";
import translator from "@/i18n/translator";

import { themeConfig } from "@/ThemeConfig";
import { humanizeText } from "@/utils/textUtils";

import { IAdminItem, IFormValues } from "@/features/Settings/Admins/admins";

const { Title } = Typography;

interface IAdminsComponent {
  toggleAddAdmin: () => void;
  isModalOpen: boolean;
  handleOnCancel: () => void;
  formik: FormikProps<IFormValues>;
  adminListData: Array<IAdminItem> | undefined;
  isLoading: boolean;
  activeAdminCount: number | undefined;
}

const AdminsComponent: React.FC<IAdminsComponent> = ({
  toggleAddAdmin,
  isModalOpen,
  handleOnCancel,
  formik,
  adminListData,
  isLoading,
  activeAdminCount,
}) => {
  return (
    <AntdFlex vertical gap={16} className="flex-1 ovf-y">
      <AntdFlex justify="space-between" className="rs-sub-page-head">
        <AntdFlex gap="small" align="center">
          <Title level={5} className="fw-bold">
            {translator("settings.admins.title")}
          </Title>
          <AntdTooltip placement="right" title={translator("settings.admins.infoText")}>
            <InfoCircleOutlined style={{ color: themeConfig.token.secondaryGrey }} />
          </AntdTooltip>
        </AntdFlex>
        <AntdButton onClick={toggleAddAdmin} type="primary">
          {translator("settings.admins.modalTitle.add")}
        </AntdButton>
      </AntdFlex>
      <AntdFlex className="rs-page-content flex-1 ovf-y flex-column">
        <AntdFlex className="flex-1 ovf-y">
          <AntdFlex className="flex-column p-rel flex-1 ovf-y">
            <CustomTable
              isLoading={isLoading}
              dataSource={adminListData || []}
              columns={adminColumns(activeAdminCount)}
              footer={() => <AntdFlex align="center" gap={10}>
              <div title={humanizeText("")} className="status _green"></div>
              <AntdTypography>{translator("settings.status.active")}</AntdTypography>

              <div title={humanizeText("")} className="status _yellow"></div>
              <AntdTypography>{translator("settings.status.invitationExpired")}</AntdTypography>

              <div title={humanizeText("")} className="status _red"></div>
              <AntdTypography>{translator("settings.status.inactive")}</AntdTypography>
              </AntdFlex> }
            />
          </AntdFlex>
        </AntdFlex>
      </AntdFlex>

      <CustomModal
        title={translator("settings.admins.modalTitle.add")}
        isOpen={isModalOpen}
        closable={false}
        footer={null}
        className="rs-org-modal rs-org-modal-sm"
        primaryButtonText={translator("modal.add")}
        cancelText={translator("modal.cancelButtonText")}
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
