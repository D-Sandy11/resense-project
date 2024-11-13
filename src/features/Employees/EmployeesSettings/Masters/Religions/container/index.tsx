import React, { useState } from "react";
import { useAppDispatch } from "@/redux/reduxHooks";

import ReligionsComponent from "@/features/Employees/EmployeesSettings/Masters/Religions/component/index";
import { AntdForm, UploadChangeParam, UploadFile } from "@/core/AntdWrappers";

import {
  IErrorResponse,
  IReligionResponse,
  IReligionsPayload,
} from "@/features/Employees/EmployeesSettings/Masters/Religions/Religions";

import religionsApi, {
  useCreateReligionsMutation,
  useFetchReligionsQuery,
  useImportBulkReligionDataMutation,
  useLazyDownloadBulkCreateReligionTemplateQuery,
  useUploadBulkReligionsDataMutation,
  useDownloadReligionsReportMutation,
} from "@/features/Employees/EmployeesSettings/Masters/Religions/api";

import { IBulkUploadResponse } from "@/features/Employees/EmployeesSettings/Masters/Salutations/Salutations";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import {
  downloadFile,
  generateFilenameWithDate,
} from "@/features/Employees/EmployeesSettings/Masters/Designation/utils";

const { RELIGIONS } = API_TAG_TYPES;

const ReligionsContainer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();
  const dispatch = useAppDispatch();

  // Pagination state
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);

  // Search state
  const [searchTerm, setSearchTerm] = useState<string>("");

  // table change function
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

  const [bulkReligionResponse, setBulkReligionResponse] = useState<IBulkUploadResponse | null>(null);
  const [formData, setFormData] = useState<FormData | null>(null);

  const [triggerDownload] = useLazyDownloadBulkCreateReligionTemplateQuery();
  const [uploadFile] = useUploadBulkReligionsDataMutation();
  const [importReligionMutation] = useImportBulkReligionDataMutation();
  const [downloadReligionsReport] = useDownloadReligionsReportMutation();

  const applySearch = (religionData: IReligionResponse[]) => {
    return religionData.filter((item: IReligionResponse) => {
      const matchesSearch = item.attributes.name.toLowerCase().includes(searchTerm);
      return matchesSearch;
    });
  };

  const [createReligions] = useCreateReligionsMutation();
  const { data } = useFetchReligionsQuery();

  const religionsData = data?.data;
  const filteredData = religionsData ? applySearch(religionsData) : [];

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

  const handleFormSubmit = async (values: IReligionsPayload) => {
    const response = await createReligions(values);

    if (response?.data?.success) {
      toggleModalOpen();
      form.resetFields();
      dispatch(religionsApi.util.invalidateTags([RELIGIONS]));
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
      const response = await downloadReligionsReport().unwrap(); // .unwrap() extracts the actual response
      const fileName = "Religions Report";
      downloadFile(response, fileName);
    } catch (error) {
      console.error("Error downloading the report:", error);
    }
  };

  // handle on import bulk employees
  const handleOnImportSubmit = async () => {
    if (formData) {
      const response = await importReligionMutation(formData);
      if (response?.data?.success) {
        setIsBulkCreateStep1(true);
        toggleBulkCreateModal();
        setBulkReligionResponse(null);
      }
    }
  };

  const handleOnDownload = async () => {
    const response = await triggerDownload().unwrap();
    // Create a Blob URL and download the file
    const url = window.URL.createObjectURL(new Blob([response]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", generateFilenameWithDate("Religions Template"));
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
        setBulkReligionResponse(response?.data);
      }
    }
  };

  const handleBulkCreateCancel = () => {
    toggleBulkCreateModal();
    setIsBulkCreateStep1(true);
    setBulkReligionResponse(null);
  };

  return (
    <ReligionsComponent
      form={form}
      toggleModalOpen={toggleModalOpen}
      isModalOpen={isModalOpen}
      handleOnCancel={handleOnCancel}
      handleFormSubmit={handleFormSubmit}
      religionsData={paginatedData || []}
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
      bulkReligionResponse={bulkReligionResponse}
      toggleBulkCreateModal={toggleBulkCreateModal}
      handleOnImportSubmit={handleOnImportSubmit}
      isBulkCreateModalOpen={isBulkCreateModalOpen}
      isBulkCreateStep1={isBulkCreateStep1}
      handleOnDownloadReport={handleOnDownloadReport}
    />
  );
};

export default ReligionsContainer;
