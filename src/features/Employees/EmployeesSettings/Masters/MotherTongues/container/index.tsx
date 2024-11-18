import React, { useState } from "react";
import MotherTonguesComponent from "@/features/Employees/EmployeesSettings/Masters/MotherTongues/component/index";
import { AntdForm, UploadChangeParam, UploadFile } from "@/core/AntdWrappers";
import {
  IErrorResponse,
  IMotherTongueResponse,
  IMotherTonguesPayload,
} from "@/features/Employees/EmployeesSettings/Masters/MotherTongues/MotherTongues";
import {
  useCreateMotherTonguesMutation,
  useDownloadMotherTonguesReportMutation,
  useFetchMotherTonguesQuery,
  useImportBulkMotherTongueDataMutation,
  useLazyDownloadBulkCreateTemplateQuery,
  useUploadBulkMotherTonguesDataMutation,
} from "@/features/Employees/EmployeesSettings/Masters/MotherTongues/api";
import { IBulkUploadResponse } from "@/features/Employees/EmployeesSettings/Masters/Salutations/Salutations";
import {
  downloadFile,
  generateFilenameWithDate,
} from "@/features/Employees/EmployeesSettings/Masters/Designation/utils";

const MotherTonguesContainer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();

  // Pagination state
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);

  // Search state
  const [searchTerm, setSearchTerm] = useState<string>("");

  // table change
  const handleTableChange = (pagination: { current?: number; pageSize?: number }) => {
    if (pagination.current) {
      setCurrentPage(pagination.current);
    }
    if (pagination.pageSize) {
      setPageSize(pagination.pageSize);
    }
  };

  // bulk statuses
  const [isBulkCreateModalOpen, setIsBulkCreateModalOpen] = useState(false);
  const toggleBulkCreateModal = () => setIsBulkCreateModalOpen(!isBulkCreateModalOpen);

  const [isBulkCreateStep1, setIsBulkCreateStep1] = useState(true);
  const handleBulkCreateSelectedStep = () => setIsBulkCreateStep1(!isBulkCreateStep1);

  const [bulkMotherTongueResponse, setBulkMotherTongueResponse] = useState<IBulkUploadResponse | null>(null);
  const [formData, setFormData] = useState<FormData | null>(null);

  const [triggerDownload] = useLazyDownloadBulkCreateTemplateQuery();
  const [uploadFile] = useUploadBulkMotherTonguesDataMutation();
  const [importMotherTongueMutation] = useImportBulkMotherTongueDataMutation();
  const [downloadMotherTonguesReport] = useDownloadMotherTonguesReportMutation();

  // apply search
  const applySearch = (motherTonguesData: IMotherTongueResponse[]) => {
    return motherTonguesData.filter((item: IMotherTongueResponse) => {
      const matchesSearch = item.attributes.name.toLowerCase().includes(searchTerm);
      return matchesSearch;
    });
  };

  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);
  const [createMotherTongues] = useCreateMotherTonguesMutation();
  const { data } = useFetchMotherTonguesQuery();
  const motherTongues = data?.data || [];

  const filteredData = motherTongues ? applySearch(motherTongues) : [];

  // Paginate Filtered Data
  const paginatedData = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const totalFiltered = filteredData.length;

  // Handle search input change
  const handleOnSearch = (value: string) => {
    setSearchTerm(value.toLowerCase());
    setCurrentPage(1);
  };

  const handleOnCancel = () => {
    toggleModalOpen();
    form.resetFields();
  };

  const addNewField = () => {
    const motherTongues = form.getFieldValue("mother_tongues") || [];
    form.setFieldsValue({
      mother_tongues: [...motherTongues, ""],
    });
  };

  const removeField = (fieldKey: number) => {
    const motherTongues: string[] = form.getFieldValue("mother_tongues");
    const filteredMotherTongues = motherTongues.filter((_, index) => index !== fieldKey);
    form.setFieldsValue({ mother_tongues: filteredMotherTongues });
  };

  const handleFormSubmit = async (values: IMotherTonguesPayload) => {
    const response = await createMotherTongues(values);
    if (response?.data?.success) {
      toggleModalOpen();
      form.resetFields();
    } else {
      const error = response.error as IErrorResponse;

      const fieldErrors = Object.entries(error.data).map(([field, errorMessages]) => ({
        name: field,
        errors: Array.isArray(errorMessages) ? errorMessages : [errorMessages as string],
      }));
      form.setFields(fieldErrors);
    }
  };

  // Bulk operations
  const handleOnDownloadReport = async () => {
    try {
      const response = await downloadMotherTonguesReport().unwrap(); // .unwrap() extracts the actual response
      const fileName = "Mother Tongues Report";
      downloadFile(response, fileName);
    } catch (error) {
      console.error("Error downloading the report:", error);
    }
  };
  const handleOnImportSubmit = async () => {
    if (formData) {
      const response = await importMotherTongueMutation(formData);
      if (response?.data?.success) {
        setIsBulkCreateStep1(true);
        toggleBulkCreateModal();
        setBulkMotherTongueResponse(null);
      }
    }
  };

  const handleOnDownload = async () => {
    const response = await triggerDownload().unwrap();
    // Create a Blob URL and download the file
    const url = window.URL.createObjectURL(new Blob([response]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", generateFilenameWithDate("Mother Tongues Template"));
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const handleFileUpload = async (info: UploadChangeParam<UploadFile<File>>) => {
    const file = info.fileList[0]?.originFileObj;
    if (file) {
      setIsBulkCreateStep1(false);
      const formDataObj = new FormData();
      formDataObj?.append("file", file);
      setFormData(formDataObj);
      const response: { data?: IBulkUploadResponse | void; error?: unknown } = await uploadFile(formDataObj);
      if (response?.data?.success) {
        setBulkMotherTongueResponse(response?.data);
      }
    }
  };

  const handleBulkCreateCancel = () => {
    toggleBulkCreateModal();
    setIsBulkCreateStep1(true);
    setBulkMotherTongueResponse(null);
  };

  return (
    <MotherTonguesComponent
      form={form}
      toggleModalOpen={toggleModalOpen}
      isModalOpen={isModalOpen}
      handleOnCancel={handleOnCancel}
      removeField={removeField}
      addNewField={addNewField}
      handleFormSubmit={handleFormSubmit}
      motherTonguesData={paginatedData || []}
      length={totalFiltered}
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
      pageSize={pageSize}
      setPageSize={setPageSize}
      handleTableChange={handleTableChange}
      handleOnSearch={handleOnSearch}
      handleBulkCreateSelectedStep={handleBulkCreateSelectedStep}
      handleOnDownload={handleOnDownload}
      handleFileUpload={handleFileUpload}
      handleBulkCreateCancel={handleBulkCreateCancel}
      bulkMotherTongueResponse={bulkMotherTongueResponse}
      toggleBulkCreateModal={toggleBulkCreateModal}
      handleOnImportSubmit={handleOnImportSubmit}
      isBulkCreateModalOpen={isBulkCreateModalOpen}
      isBulkCreateStep1={isBulkCreateStep1}
      handleOnDownloadReport={handleOnDownloadReport}
    />
  );
};

export default MotherTonguesContainer;
