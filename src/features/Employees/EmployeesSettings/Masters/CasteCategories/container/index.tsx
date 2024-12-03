import React, { useState } from "react";

import CasteCategoriesComponent from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/component/index";

import { AntdForm, UploadChangeParam, UploadFile } from "@/core/AntdWrappers";

import {
  ICasteCategoriesPayload,
  ICasteCategoryResponse,
  IErrorResponse,
} from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/CasteCategories";

import {
  useCreateCasteCategoriesMutation,
  useFetchCasteCategoriesQuery,
  useImportBulkCasteCategoriesDataMutation,
  useLazyDownloadBulkCasteCategoriesCreateTemplateQuery,
  useUploadBulkCasteCategoriesDataMutation,
  useDownloadCasteCategoriesReportMutation,
} from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/api";

import { IBulkUploadResponse } from "@/features/Employees/EmployeesSettings/Masters/Salutations/Salutations";
import {
  downloadFile,
  generateFilenameWithDate,
} from "@/features/Employees/EmployeesSettings/Masters/Designation/utils";

const CasteCategoriesContainer: React.FC = () => {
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

  const [bulkCasteCategoriesResponse, setBulkCasteCategoriesResponse] = useState<IBulkUploadResponse | null>(null);
  const [formData, setFormData] = useState<FormData | null>(null);

  const [triggerDownload] = useLazyDownloadBulkCasteCategoriesCreateTemplateQuery();
  const [uploadFile] = useUploadBulkCasteCategoriesDataMutation();
  const [importCasteCategoriesMutation] = useImportBulkCasteCategoriesDataMutation();
  const [downloadCasteCategories] = useDownloadCasteCategoriesReportMutation();

  // table change function
  const handleTableChange = (pagination: { current?: number; pageSize?: number }) => {
    if (pagination.current) {
      setCurrentPage(pagination.current);
    }
    if (pagination.pageSize) {
      setPageSize(pagination.pageSize);
    }
  };

  const applySearch = (religionData: ICasteCategoryResponse[]) => {
    return religionData.filter((item: ICasteCategoryResponse) => {
      const matchesSearch = item.attributes.name.toLowerCase().includes(searchTerm);
      return matchesSearch;
    });
  };

  const [createCasteCategories] = useCreateCasteCategoriesMutation();
  const { data } = useFetchCasteCategoriesQuery();
  const casteCategoriesData = data?.data;

  const filteredData = casteCategoriesData ? applySearch(casteCategoriesData) : [];

  // Paginate Filtered Data
  const paginatedData = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const totalFiltered = filteredData.length;

  // Handle search input change
  const handleOnSearch = (value: string) => {
    setSearchTerm(value.toLowerCase());
    setCurrentPage(1);
  };

  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const handleOnCancel = () => {
    toggleModalOpen();
    form.resetFields();
  };

  const handleFormSubmit = async (values: ICasteCategoriesPayload) => {
    const response = await createCasteCategories(values);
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
      const response = await downloadCasteCategories().unwrap(); // .unwrap() extracts the actual response
      const fileName = "Caste Categories Report";
      downloadFile(response, fileName);
    } catch (error) {
      console.error("Error downloading the report:", error);
    }
  };

  // handle on import bulk employees
  const handleOnImportSubmit = async () => {
    if (formData) {
      const response = await importCasteCategoriesMutation(formData);
      if (response?.data?.success) {
        setIsBulkCreateStep1(true);
        toggleBulkCreateModal();
        setBulkCasteCategoriesResponse(null);
      }
    }
  };

  const handleOnDownload = async () => {
    const response = await triggerDownload().unwrap();
    // Create a Blob URL and download the file
    const url = window.URL.createObjectURL(new Blob([response]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", generateFilenameWithDate("Caste Categories Template"));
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
        setBulkCasteCategoriesResponse(response?.data);
      }
    }
  };

  const handleBulkCreateCancel = () => {
    toggleBulkCreateModal();
    setIsBulkCreateStep1(true);
    setBulkCasteCategoriesResponse(null);
  };

  return (
    <CasteCategoriesComponent
      form={form}
      toggleModalOpen={toggleModalOpen}
      isModalOpen={isModalOpen}
      handleOnCancel={handleOnCancel}
      handleFormSubmit={handleFormSubmit}
      casteCategoriesData={paginatedData || []}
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
      bulkCasteCategoriesResponse={bulkCasteCategoriesResponse}
      toggleBulkCreateModal={toggleBulkCreateModal}
      handleOnImportSubmit={handleOnImportSubmit}
      isBulkCreateModalOpen={isBulkCreateModalOpen}
      isBulkCreateStep1={isBulkCreateStep1}
      handleOnDownloadReport={handleOnDownloadReport}
    />
  );
};

export default CasteCategoriesContainer;
