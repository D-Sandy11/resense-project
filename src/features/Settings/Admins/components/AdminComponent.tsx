import React from "react";
import { FormikProps } from "formik";

import CustomModal from "@/shared/CustomModal";
import AdminModalBody from "@/features/Settings/Admins/components/AdminModalBody";
import { CustomTable } from "@/shared/CustomTable";
import { AntdButton, AntdCol, AntdFlex, AntdRow, AntdTooltip, AntdTypography } from "@/core/AntdWrappers";
import { InfoCircleOutlined } from "@/core/AntdIconsWrappers";

import adminColumns, { adminData } from "@/features/Settings/Admins/utils";
import translator from "@/i18n/translator";

interface IAdminsComponent {
  toggleAddAdmin: () => void;
  isModalOpen: boolean;
  handleFormSubmit: () => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  formik: FormikProps<any>;
}

const AdminsComponent: React.FC<IAdminsComponent> = ({ toggleAddAdmin, isModalOpen, handleFormSubmit, formik }) => {
  return (
    <AntdFlex vertical gap="middle">
      <AntdRow>
        <AntdCol span={4}>
          <AntdFlex gap="small">
            <AntdTypography.Title level={4}>{translator("settings.admins.title")}</AntdTypography.Title>
            <AntdTooltip placement="topLeft" title={translator("settings.admins.infoText")}>
              <InfoCircleOutlined />
            </AntdTooltip>
          </AntdFlex>
        </AntdCol>
        <AntdCol span={20}>
          <AntdFlex justify="end">
            <AntdButton onClick={toggleAddAdmin} type="primary">
              {translator("settings.admins.addAdmin")}
            </AntdButton>
          </AntdFlex>
        </AntdCol>
      </AntdRow>
      <AntdRow>
        <CustomTable dataSource={adminData} columns={adminColumns} isPagination={false} />
      </AntdRow>

      <CustomModal
        title={translator("settings.admins.addAdmin")}
        isOpen={isModalOpen}
        closable={false}
        footer={null}
        width={500}
        primaryButtonText={translator("settings.admins.modal.add")}
        cancelText={translator("settings.admins.cancelButtonText")}
        handlePrimaryButtonClick={handleFormSubmit}
        handleOnCancel={toggleAddAdmin}
      >
        <AdminModalBody
          handleChange={formik.handleChange}
          values={formik.values}
          errors={formik.errors}
          touched={formik.touched}
        />
      </CustomModal>
    </AntdFlex>
  );
};

export default AdminsComponent;
