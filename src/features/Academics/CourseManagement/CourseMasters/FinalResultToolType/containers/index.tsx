import React, { useState } from "react";

import ResultToolTypeComponent from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/components/index";

import { AntdForm, UploadChangeParam, UploadFile } from "@/core/AntdWrappers";
import {
  useListResultToolTypeQuery,
  useAddResultToolTypeMutation,
  useLazyDownloadBulkFinalResultToolTypeCreateTemplateQuery,
  useUploadBulkFinalResultToolTypeDataMutation,
  useImportBulkFinalResultToolTypeDataMutation,
  useDownloadFinalResultToolTypesReportMutation,
} from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/api";

import {
  IErrorResponse,
  IResultToolTypeData,
  IResultToolTypePayload,
} from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";
import { IBulkUploadResponse } from "@/features/Employees/EmployeesRecords/employeeRecord";

const FinalResultToolTypeContainer: React.FC = () => {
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

  const [bulkFinalResultToolTypeResponse, setBulkFinalResultToolTypeResponse] = useState<IBulkUploadResponse | null>(
    null,
  );
  const [formData, setFormData] = useState<FormData | null>(null);

  const [addResultToolTypeMutation] = useAddResultToolTypeMutation();
  const [triggerDownload] = useLazyDownloadBulkFinalResultToolTypeCreateTemplateQuery();
  const [uploadFile] = useUploadBulkFinalResultToolTypeDataMutation();
  const [importFinalResultToolTypeMutation] = useImportBulkFinalResultToolTypeDataMutation();
  const [downloadFinalResultToolTypesReport] = useDownloadFinalResultToolTypesReportMutation();

  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  // table change function
  const handleTableChange = (pagination: { current?: number; pageSize?: number }) => {
    if (pagination.current) {
      setCurrentPage(pagination.current);
    }
    if (pagination.pageSize) {
      setPageSize(pagination.pageSize);
    }
  };

  const applySearch = (finalResultToolTypeData: IResultToolTypeData[]) => {
    return finalResultToolTypeData.filter((item: IResultToolTypeData) => {
      const matchesSearch = item.attributes.name.toLowerCase().includes(searchTerm);
      return matchesSearch;
    });
  };

  const { data: fetchResultToolTypeData } = useListResultToolTypeQuery();

  const resultToolTypeData = fetchResultToolTypeData?.data;

  const filteredData = resultToolTypeData ? applySearch(resultToolTypeData) : [];

  // Paginate Filtered Data
  const paginatedData = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const totalFiltered = filteredData.length;

  // Handle search input change
  const handleOnSearch = (value: string) => {
    setSearchTerm(value.toLowerCase());
    setCurrentPage(1);
  };

  const handleFormSubmit = async (values: IResultToolTypePayload) => {
    const response = await addResultToolTypeMutation(values);
    if (response.data?.success) {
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
      const response = await downloadFinalResultToolTypesReport().unwrap(); // .unwrap() extracts the actual response
      const blob = new Blob([response], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }); // Adjust the type based on your file type

      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;

      a.download = "Final Result Tool Type Report.xlsx"; // Specify the file name and extension
      document.body.appendChild(a);
      a.click();

      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading the report:", error);
    }
  };

  const handleOnImportSubmit = async () => {
    if (formData) {
      const response = await importFinalResultToolTypeMutation(formData);
      if (response?.data?.success) {
        setIsBulkCreateStep1(true);
        toggleBulkCreateModal();
        setBulkFinalResultToolTypeResponse(null);
      }
    }
  };

  const handleOnDownload = async () => {
    const response = await triggerDownload().unwrap();
    // Create a Blob URL and download the file
    const url = window.URL.createObjectURL(new Blob([response]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "FinalResultToolTypes.xlsx");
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
        setBulkFinalResultToolTypeResponse(response?.data);
      }
    }
  };

  const handleBulkCreateCancel = () => {
    toggleBulkCreateModal();
    setIsBulkCreateStep1(true);
    setBulkFinalResultToolTypeResponse(null);
  };

  const handleOnCancel = () => {
    toggleModalOpen();
    form.resetFields();
  };

  return (
    <ResultToolTypeComponent
      form={form}
      isModalOpen={isModalOpen}
      dataSource={fetchResultToolTypeData?.data || []}
      toggleModalOpen={toggleModalOpen}
      handleFormSubmit={handleFormSubmit}
      handleOnCancel={handleOnCancel}
      handleOnDownload={handleOnDownload}
      fetchFinalResultToolTypesData={paginatedData || []}
      length={totalFiltered}
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
      pageSize={pageSize}
      setPageSize={setPageSize}
      handleTableChange={handleTableChange}
      handleOnSearch={handleOnSearch}
      handleBulkCreateSelectedStep={handleBulkCreateSelectedStep}
      handleFileUpload={handleFileUpload}
      handleBulkCreateCancel={handleBulkCreateCancel}
      bulkFinalResultToolTypeResponse={bulkFinalResultToolTypeResponse}
      toggleBulkCreateModal={toggleBulkCreateModal}
      handleOnImportSubmit={handleOnImportSubmit}
      isBulkCreateModalOpen={isBulkCreateModalOpen}
      isBulkCreateStep1={isBulkCreateStep1}
      handleOnDownloadReport={handleOnDownloadReport}
    />
  );
};

export default FinalResultToolTypeContainer;
