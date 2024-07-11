import React from "react";

import DesignationModalBody from "@/features/Employees/EmployeesSettings/Masters/Designation/components/DesignationModalBody";

import { AntdButton, AntdFlex, AntdTypography } from "@/core/AntdWrappers";
import CustomModal from "@/shared/CustomModal";
import translator from "@/i18n/translator";
import CustomDraggableRowTable from "@/shared/CustomDraggableRowsTable";
import { CustomTable } from "@/shared/CustomTable";

import { reorderColumns, designationColumn } from "@/features/Employees/EmployeesSettings/Masters/Designation/utils";

import { IDataType, IDesignationProps } from "@/features/Employees/EmployeesSettings/Masters/employee_masters";

const DesignationComponent: React.FC<IDesignationProps> = ({
  formik,
  isModalOpen,
  data,
  toggleModalOpen,
  dataSource,
  handleFormSubmit,
  isReordering,
  handleCancelButtonClick,
  handleDoneButtonClick,
  handleReorderButtonClick,
  handleRowReorder,
  handleOnCancel,
}) => {
  return (
    <AntdFlex vertical gap="large" className="flex-1 ovf-y px-1 py-1.5">
      <AntdFlex justify="space-between">
        <AntdFlex gap="small">
          <AntdTypography.Title level={4}>{translator("employeeMasters.designation.title")}</AntdTypography.Title>
        </AntdFlex>
        <AntdFlex gap="middle">
          {!isReordering ? (
            <>
              <AntdButton onClick={handleReorderButtonClick} type="primary" ghost>
                {translator("employeeMasters.designation.reOrder")}
              </AntdButton>
              <AntdButton onClick={toggleModalOpen} type="primary">
                {translator("employeeMasters.designation.addDesignationButton")}
              </AntdButton>
            </>
          ) : (
            <>
              <AntdButton onClick={handleCancelButtonClick} type="primary" ghost>
                {translator("employeeMasters.designation.cancel")}
              </AntdButton>
              <AntdButton onClick={handleDoneButtonClick} type="primary">
                {translator("employeeMasters.designation.doneButton")}
              </AntdButton>
            </>
          )}
        </AntdFlex>
      </AntdFlex>
      <AntdFlex className="flex-1 ovf-y">
        {!isReordering ? (
          <CustomTable dataSource={dataSource} columns={designationColumn()} isPagination={false} className="wp100" />
        ) : (
          <CustomDraggableRowTable<IDataType>
            data={data}
            columns={reorderColumns}
            rowKey="key"
            onRowReorder={handleRowReorder}
          />
        )}
      </AntdFlex>
      <CustomModal
        title={translator("employeeMasters.designation.createTitle")}
        isOpen={isModalOpen}
        closable={false}
        footer={null}
        width={700}
        primaryButtonText={translator("employeeMasters.createButton")}
        cancelText={translator("employeeMasters.cancelButton")}
        handlePrimaryButtonClick={handleFormSubmit}
        handleOnCancel={handleOnCancel}
        isPrimaryButtonDisabled={!(formik.isValid && formik.dirty)}
        className="rs-org-modal rs-org-modal-md"
      >
        <DesignationModalBody formik={formik} />
      </CustomModal>
    </AntdFlex>
  );
};

export default DesignationComponent;
