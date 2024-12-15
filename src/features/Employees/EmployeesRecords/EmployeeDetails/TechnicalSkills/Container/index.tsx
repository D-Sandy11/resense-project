import { useState } from "react";

import {
  AntdButton,
  AntdCol,
  AntdFlex,
  AntdRow,
  AntdTypography,
  UploadChangeParam,
  UploadFile,
} from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import { CustomTable } from "@/shared/CustomTable";
import { tableColumns, technicalSkillsColumns } from "../utils";

import {
  useFetchTechnicalSkillsDataQuery,
  useLazyDownloadBulkTechnicalSkillCreateTemplateQuery,
  useLazyDownloadBulkTechnicalSkillsQuery,
  useUploadBulkTechnicalSkillsDataMutation,
  useImportBulkTechnicalSkillsDataMutation,
} from "../../api";

import { DiffOutlined, DownloadOutlined } from "@/core/AntdIconsWrappers";
import {
  downloadFile,
  generateFilenameWithDate,
} from "@/features/Employees/EmployeesSettings/Masters/Designation/utils";
import { useParams } from "react-router-dom";
import CustomModal from "@/shared/CustomModal";
import { IBulkUploadResponse } from "../../../employeeRecord";
import BulkCreateUploadAndInstructionsModal from "@/features/Employees/EmployeesSettings/Masters/Salutations/component/BulkCreateUploadAndInstructionsModal";
import BulkCreatePreviewAndImportDataModal from "@/features/Employees/EmployeesSettings/Masters/Salutations/component/BulkCreateAndPreview";
import TechnicalSkillActionPopOver from "./TechnicalSkillActionPopover";

export default function TechnicalSkillContainer() {
  const { uid } = useParams<{ uid: string }>();

  const [isOpenTechnicalSkillModal, openTechnicalSkillModal] = useState(false);

  // bulk statuses
  const [isBulkCreateModalOpen, setIsBulkCreateModalOpen] = useState(false);
  const toggleBulkCreateModal = () => setIsBulkCreateModalOpen(!isBulkCreateModalOpen);

  const [isBulkCreateStep1, setIsBulkCreateStep1] = useState(true);
  const handleBulkCreateSelectedStep = () => setIsBulkCreateStep1(!isBulkCreateStep1);

  const [bulkTechnicalSkillResponse, setBulkTechnicalSkillResponse] = useState<IBulkUploadResponse | null>(null);
  const [formData, setFormData] = useState<FormData | null>(null);

  const [uploadFile] = useUploadBulkTechnicalSkillsDataMutation();
  const [importTechnicalSkillMutation] = useImportBulkTechnicalSkillsDataMutation();

  const { data } = useFetchTechnicalSkillsDataQuery({ employee_uid: uid });

  const [triggerDownload] = useLazyDownloadBulkTechnicalSkillsQuery();
  const [downloadTemplate] = useLazyDownloadBulkTechnicalSkillCreateTemplateQuery();

  const handleOnDownloadReport = async () => {
    try {
      const response = await triggerDownload({ employee_uid: uid }).unwrap();
      const fileName = "Technical Skills Report";
      downloadFile(response, fileName);
    } catch (error) {
      console.error("Error downloading the report:", error);
    }
  };

  const handleOnDownload = async () => {
    const response = await downloadTemplate().unwrap();
    // Create a Blob URL and download the file
    const url = window.URL.createObjectURL(new Blob([response]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", generateFilenameWithDate("Technical Skill Template"));
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  // Bulk upload and import handling start
  const handleOnImportSubmit = async () => {
    if (formData && uid) {
      const response = await importTechnicalSkillMutation({
        formData: formData,
        employee_uid: uid,
      });
      if (response?.data?.success) {
        setIsBulkCreateStep1(true);
        toggleBulkCreateModal();
        setBulkTechnicalSkillResponse(null);
      }
    }
  };

  const handleFileUpload = async (info: UploadChangeParam<UploadFile<File>>) => {
    const file = info.fileList[0]?.originFileObj;
    if (file && uid) {
      setIsBulkCreateStep1(false);
      const formDataObj = new FormData();
      formDataObj?.append("file", file);
      setFormData(formDataObj);
      const response: { data?: IBulkUploadResponse | void; error?: unknown } = await uploadFile({
        formData: formDataObj,
        employee_uid: uid,
      });
      if (response?.data?.success) {
        setBulkTechnicalSkillResponse(response?.data);
      }
    }
  };

  const handleBulkCreateCancel = () => {
    toggleBulkCreateModal();
    setIsBulkCreateStep1(true);
    setBulkTechnicalSkillResponse(null);
  };

  return (
    <AntdFlex vertical gap="middle" className="flex-1 ovf-y p-1">
      <AntdFlex justify="space-between">
        <AntdRow>
          <AntdCol className="mr-1">
            <AntdFlex gap="small" align="center">
              <AntdTypography.Text className="fs-5 fw-bold">
                {translator("employee.technicalSkill.technicalSkill")}
              </AntdTypography.Text>
            </AntdFlex>
          </AntdCol>
        </AntdRow>
        <AntdFlex gap="small" align="center">
          {/* Bulk download button */}
          <AntdButton type="link" icon={<DownloadOutlined />} onClick={handleOnDownloadReport}>
            {translator("employee.technicalSkill.downloadReportButton")}
          </AntdButton>
          {/* Import button */}
          <AntdButton type="link" icon={<DiffOutlined />} onClick={toggleBulkCreateModal}>
            {translator("employee.technicalSkill.importButton")}
          </AntdButton>
          {/* Create button */}
          <AntdButton type="primary" onClick={() => openTechnicalSkillModal(true)}>
            {translator("employee.technicalSkill.createButton")}
          </AntdButton>
        </AntdFlex>
      </AntdFlex>
      <AntdFlex justify="space-between" className="flex-1 ovf-y">
        {/* Skills Table */}
        <CustomTable isPagination={false} dataSource={data?.data || []} columns={technicalSkillsColumns()} />
      </AntdFlex>
      {/* Create Modal */}
      {isOpenTechnicalSkillModal && (
        <TechnicalSkillActionPopOver
          isCreateTechnicalSkill={isOpenTechnicalSkillModal}
          openTechnicalSkillModal={openTechnicalSkillModal}
        />
      )}
      {isBulkCreateModalOpen && (
        <CustomModal
          className="full-screen-modal"
          title={translator("employee.technicalSkill.createBulkTechnicalSkillsTitle")}
          isOpen={isBulkCreateModalOpen}
          footer={null}
          closable={true}
          primaryButtonText={translator("employee.technicalSkill.importButton")}
          cancelText={translator("employee.technicalSkill.cancelButton")}
          handlePrimaryButtonClick={handleOnImportSubmit}
          isPrimaryButtonDisabled={!bulkTechnicalSkillResponse?.can_import}
          handleOnCancel={handleBulkCreateCancel}
        >
          {isBulkCreateStep1 ? (
            <BulkCreateUploadAndInstructionsModal
              handleOnDownload={handleOnDownload}
              handleFileUpload={handleFileUpload}
            />
          ) : (
            <BulkCreatePreviewAndImportDataModal
              tableColumns={tableColumns}
              handleFileUpload={handleFileUpload}
              bulkEmployeeResponse={bulkTechnicalSkillResponse}
              handleBulkCreateSelectedStep={handleBulkCreateSelectedStep}
            />
          )}
        </CustomModal>
      )}
    </AntdFlex>
  );
}
