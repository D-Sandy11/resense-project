import React, { useState } from "react";
import { TablePaginationConfig, UploadFile } from "antd";

import { AntdButton, AntdFlex, AntdTypography, AntdUpload, UploadChangeParam } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable/index";
import translator from "@/i18n/translator";

import { IColumn } from "@/features/Settings/EducationalUnit/educational";
import { IBulkUploadEmployeeData, IBulkUploadResponse } from "@/features/Employees/EmployeesRecords/employeeRecord";

interface ICustomPreviewAndImportDataModalBody {
  filteredColumns: IColumn[];
  data: IBulkUploadResponse;
  handleFileUpload: (file: UploadChangeParam<UploadFile<File>>) => void;
}

interface IPaginationState {
  current: number;
  pageSize: number;
}

const CustomPreviewAndImportDataModalBody: React.FC<ICustomPreviewAndImportDataModalBody> = ({
  data,
  filteredColumns,
  handleFileUpload,
}) => {
  const [pagination, setPagination] = useState<IPaginationState>({
    current: 1,
    pageSize: 10,
  });

  const handleTableChange = (pagination: TablePaginationConfig) => {
    setPagination({
      current: pagination.current || 1,
      pageSize: pagination.pageSize || 10,
    });
  };

  return (
    <AntdFlex vertical gap={20} className="flex-1 ovf-y pt-0.25 px-0.75">
      {!data?.can_import && (
        <AntdFlex className="mb-0.25" gap={12}>
          <AntdTypography.Text className="p-0.5" style={{ backgroundColor: "var(--we-peep)" }}>
            {translator("customPreviewAndImport.modal.errorText")}
          </AntdTypography.Text>
          <AntdUpload
            className="mt-0.25"
            accept=".xlsx,.xls"
            beforeUpload={() => false}
            onChange={handleFileUpload}
            maxCount={1}
          >
            <AntdButton type="primary">{translator("customPreviewAndImport.modal.reUploadButton")}</AntdButton>
          </AntdUpload>
        </AntdFlex>
      )}

      <AntdFlex className="flex-1 ovf-auto">
        <CustomTable
          scroll={{ x: true }}
          isPagination={{
            showQuickJumper: true,
            current: pagination.current,
            pageSize: pagination.pageSize,
            showSizeChanger: true,
            onChange: (page, pageSize) => {
              setPagination({ current: page, pageSize });
            },
          }}
          dataSource={data?.data}
          columns={filteredColumns}
          rowClassName={(record: IBulkUploadEmployeeData) => {
            return record?.is_remarked ? "selected-row" : "";
          }}
          onChange={handleTableChange}
          className="rs-org-scroll-table"
        />
      </AntdFlex>
    </AntdFlex>
  );
};

export default CustomPreviewAndImportDataModalBody;
