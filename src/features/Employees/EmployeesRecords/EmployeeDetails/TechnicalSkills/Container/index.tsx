import { useState } from "react";

import { UploadChangeParam, UploadFile } from "@/core/AntdWrappers";

import {
  useFetchTechnicalSkillsDataQuery,
  useLazyDownloadBulkTechnicalSkillCreateTemplateQuery,
  useLazyDownloadBulkTechnicalSkillsQuery,
  useUploadBulkTechnicalSkillsDataMutation,
  useImportBulkTechnicalSkillsDataMutation,
} from "../../api";

import {
  downloadFile,
  generateFilenameWithDate,
} from "@/features/Employees/EmployeesSettings/Masters/Designation/utils";
import { useParams } from "react-router-dom";
import { IBulkUploadResponse } from "../../../employeeRecord";

import TechnicalSkillComponent from "../Component";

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
    <TechnicalSkillComponent
      handleBulkCreateCancel={handleBulkCreateCancel}
      handleFileUpload={handleFileUpload}
      handleOnImportSubmit={handleOnImportSubmit}
      handleOnDownload={handleOnDownload}
      handleOnDownloadReport={handleOnDownloadReport}
      data={data?.data || []}
      bulkTechnicalSkillResponse={bulkTechnicalSkillResponse}
      handleBulkCreateSelectedStep={handleBulkCreateSelectedStep}
      openTechnicalSkillModal={openTechnicalSkillModal}
      isOpenTechnicalSkillModal={isOpenTechnicalSkillModal}
      toggleBulkCreateModal={toggleBulkCreateModal}
      isBulkCreateModalOpen={isBulkCreateModalOpen}
      isBulkCreateStep1={isBulkCreateStep1}
    />
  );
}
