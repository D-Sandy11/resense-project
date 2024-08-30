/* eslint-disable @typescript-eslint/no-explicit-any */

import React from "react";
import { AntdFlex, Typography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import { CustomTable } from "@/shared/CustomTable";
import { approvalBasedColumns } from "../utils";
import CustomModal from "@/shared/CustomModal";
import UpdateApprovalFormComponent from "./UpdateApprovalForm";
import { IApprovalList } from "../ApprovalBasedModule";

const { Title } = Typography;

const ApprovalBasedModuleComponent: React.FC<IApprovalList | any> = ({
  isModalOpen,
  approvalListData,
  approvalBasedData,
  positionDetails,
  form,
  employeeDetails,
  handleEdit,
  handleSave,
  handleCancel,
}) => {
  const flag = approvalListData?.data?.attributes?.to_set;
  console.log("approvalListData in component", approvalListData);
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
            ? "Set " + approvalListData?.data?.attributes?.name + " Process"
            : "Edit " + approvalListData?.data?.attributes?.name + " Process"
        }
        isOpen={isModalOpen}
        closable={false}
        footer={null}
        width={700}
        primaryButtonText="Save"
        cancelText="Cancel"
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
