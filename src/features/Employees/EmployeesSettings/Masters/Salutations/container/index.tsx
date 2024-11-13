import React, { useState } from "react";

import { AntdForm, UploadChangeParam, UploadFile } from "@/core/AntdWrappers";

import SalutationsComponent from "@/features/Employees/EmployeesSettings/Masters/Salutations/component/index";

import {
  useCreateSalutationsMutation,
  useDownloadSalutationsReportMutation,
  useFetchSalutationsQuery,
  useImportBulkSalutationDataMutation,
  useLazyDownloadBulkSalutationCreateTemplateQuery,
  useUploadBulkSalutationsDataMutation,
} from "@/features/Employees/EmployeesSettings/Masters/Salutations/api";

import {
  IBulkUploadResponse,
  IErrorResponse,
  ISalutationResponse,
  ISalutationsPayload,
} from "@/features/Employees/EmployeesSettings/Masters/Salutations/Salutations";

import {
  downloadFile,
  generateFilenameWithDate,
} from "@/features/Employees/EmployeesSettings/Masters/Designation/utils";

const SalutationsContainer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();

  // Pagination state
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);

  // Search state
  const [searchTerm, setSearchTerm] = useState<string>("");

  // bulk statuses
  const [isBulkCreateModalOpen, setIsBulkCreateModalOpen] = useState(false);
  const toggleBulkCreateModal = () => setIsBulkCreateModalOpen(!isBulkCreateModalOpen);

  const [isBulkCreateStep1, setIsBulkCreateStep1] = useState(true);
  const handleBulkCreateSelectedStep = () => setIsBulkCreateStep1(!isBulkCreateStep1);

  const [bulkSalutationResponse, setBulkSalutationResponse] = useState<IBulkUploadResponse | null>(null);
  const [formData, setFormData] = useState<FormData | null>(null);

  const [triggerDownload] = useLazyDownloadBulkSalutationCreateTemplateQuery();
  const [uploadFile] = useUploadBulkSalutationsDataMutation();
  const [importSalutationMutation] = useImportBulkSalutationDataMutation();
  const [downloadSalutationsReport] = useDownloadSalutationsReportMutation();

  // table change function
  const handleTableChange = (pagination: { current?: number; pageSize?: number }) => {
    if (pagination.current) {
      setCurrentPage(pagination.current);
    }
    if (pagination.pageSize) {
      setPageSize(pagination.pageSize);
    }
  };

  const applySearch = (salutationData: ISalutationResponse[]) => {
    return salutationData.filter((item: ISalutationResponse) => {
      const matchesSearch = item.attributes.name.toLowerCase().includes(searchTerm);
      return matchesSearch;
    });
  };

  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const [createSalutations] = useCreateSalutationsMutation();
  const { data } = useFetchSalutationsQuery();

  const fetchSalutationsData = data?.data;

  const filteredData = fetchSalutationsData ? applySearch(fetchSalutationsData) : [];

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
    const salutations = form.getFieldValue("salutations") || [];
    form.setFieldsValue({
      salutations: [...salutations, ""],
    });
  };

  const removeField = (fieldKey: number) => {
    const salutations: string[] = form.getFieldValue("salutations");
    const filteredSalutations = salutations.filter((_, index) => index !== fieldKey);
    form.setFieldsValue({ salutations: filteredSalutations });
  };

  const handleFormSubmit = async (values: ISalutationsPayload) => {
    const response = await createSalutations(values);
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
      const response = await downloadSalutationsReport().unwrap(); // .unwrap() extracts the actual response
      const fileName = "Salutations Report";
      downloadFile(response, fileName);
    } catch (error) {
      console.error("Error downloading the report:", error);
    }
  };

  const handleOnImportSubmit = async () => {
    if (formData) {
      const response = await importSalutationMutation(formData);
      if (response?.data?.success) {
        setIsBulkCreateStep1(true);
        toggleBulkCreateModal();
        setBulkSalutationResponse(null);
      }
    }
  };

  const handleOnDownload = async () => {
    const response = await triggerDownload().unwrap();
    // Create a Blob URL and download the file
    const url = window.URL.createObjectURL(new Blob([response]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", generateFilenameWithDate("Salutations Template"));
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
        setBulkSalutationResponse(response?.data);
      }
    }
  };

  const handleBulkCreateCancel = () => {
    toggleBulkCreateModal();
    setIsBulkCreateStep1(true);
    setBulkSalutationResponse(null);
  };

  return (
    <SalutationsComponent
      form={form}
      toggleModalOpen={toggleModalOpen}
      isModalOpen={isModalOpen}
      handleOnCancel={handleOnCancel}
      removeField={removeField}
      addNewField={addNewField}
      handleFormSubmit={handleFormSubmit}
      fetchSalutationsData={paginatedData || []}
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
      bulkSalutationResponse={bulkSalutationResponse}
      toggleBulkCreateModal={toggleBulkCreateModal}
      handleOnImportSubmit={handleOnImportSubmit}
      isBulkCreateModalOpen={isBulkCreateModalOpen}
      isBulkCreateStep1={isBulkCreateStep1}
      handleOnDownloadReport={handleOnDownloadReport}
    />
  );
};

export default SalutationsContainer;
