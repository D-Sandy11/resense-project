import React from "react";

import { AntdFlex, Typography } from "@/core/AntdWrappers";

import UpdateApprovalFormComponent from "./UpdateApprovalForm";
import CustomModal from "@/shared/CustomModal";
import { CustomTable } from "@/shared/CustomTable";

import translator from "@/i18n/translator";

import { IApprovalList } from "@/features/Settings/ApprovalBasedModule/ApprovalBasedModule";

import { approvalBasedColumns } from "@/features/Settings/ApprovalBasedModule/utils";

const { Title } = Typography;

const ApprovalBasedModuleComponent: React.FC<IApprovalList> = ({
  isModalOpen,
  approvalListData,
  approvalBasedData,
  positionDetails,
  form,
  employeeDetails,
  handleEdit,
  handleSave,
  handleCancel,
  attributesData,
}) => {
  const flag = attributesData?.to_set;
  const name = approvalListData?.data?.attributes.name;
  console.log("attributesData", approvalListData);
  console.log("isModalOpen", isModalOpen);
  return (
    <AntdFlex vertical gap={16} className="flex-1 ovf-y">
      <AntdFlex justify="space-between" className="rs-sub-page-head">
        <Title level={5} className="fw-bold">
          {translator("settings.menuOptions.approvalBasedModule")}
        </Title>
      </AntdFlex>
      <AntdFlex vertical gap="middle" className="flex-1 ovf-y">
        <CustomTable
          className="table-with-heading"
          isPagination={false}
          dataSource={approvalBasedData}
          columns={approvalBasedColumns(handleEdit)}
        />
      </AntdFlex>
      <CustomModal
        title={
          flag
            ? // want to print attribute in my approvalListData name
              translator("settings.approvalBasedModule.setText") +
              name +
              translator("settings.approvalBasedModule.processText")
            : translator("settings.approvalBasedModule.editText") +
              name +
              translator("settings.approvalBasedModule.processText")
        }
        isOpen={isModalOpen}
        closable={false}
        footer={null}
        width={700}
        primaryButtonText={translator("settings.approvalBasedModule.saveBtn")}
        cancelText={translator("settings.approvalBasedModule.cancelBtn")}
        handleOnCancel={handleCancel}
        handlePrimaryButtonClick={form.submit}
        className="rs-org-modal rs-org-modal-md"
      >
        <UpdateApprovalFormComponent
          form={form}
          handleSubmit={handleSave}
          approvalListData={approvalListData}
          employeeDetails={employeeDetails}
          positionDetails={positionDetails}
        />
      </CustomModal>
    </AntdFlex>
  );
};

export default ApprovalBasedModuleComponent;
