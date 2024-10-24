import React from "react";

import CustomPreviewAndImportDataModalBody from "@/shared/CustomPreviewAndImportDataModalBody";

import { AntdFlex, Steps } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

import { IBulkCreatePreviewAndImportDataModal } from "@/features/Employees/EmployeesRecords/employeeRecord";
import { RIGHT } from "@/features/Employees/EmployeesRecords/constants";

const BulkCreatePreviewAndImportDataModal: React.FC<IBulkCreatePreviewAndImportDataModal> = ({
  tableColumns,
  bulkEmployeeResponse,
  handleFileUpload,
}) => {
  const remarkColumn = {
    title: translator("employee.employeeRecord.columnTitle.remark"),
    dataIndex: ["remark"],
    key: "remarks",
    fixed: RIGHT,
    render: (text: string[] | string) => {
      if (Array.isArray(text)) {
        return text.length > 0 ? text.join(", ") : "_";
      }
      return text || "_";
    },
  };

  const filteredTableColumns = tableColumns.concat(remarkColumn);

  return (
    <AntdFlex vertical={true} gap={"middle"}>
      <AntdFlex className="rs-org-steps-wrap rs-org-fixed-steps bg-light">
        <Steps
          className="rs-org-steps align-center"
          size="small"
          current={1}
          items={[
            { title: translator("employee.employeeRecord.modal.downloadAndUploadStep") },
            { title: translator("employee.employeeRecord.modal.previewAndImportStep") },
          ]}
        />
      </AntdFlex>
      <AntdFlex className="pt-3.5">
        <CustomPreviewAndImportDataModalBody
          filteredColumns={filteredTableColumns}
          data={bulkEmployeeResponse}
          handleFileUpload={handleFileUpload}
        />
      </AntdFlex>
    </AntdFlex>
  );
};

export default BulkCreatePreviewAndImportDataModal;
