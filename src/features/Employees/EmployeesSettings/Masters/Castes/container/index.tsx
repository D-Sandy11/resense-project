import React, { useState } from "react";

import CastesComponent from "@/features/Employees/EmployeesSettings/Masters/Castes/component/index";
import { AntdForm, UploadChangeParam, UploadFile } from "@/core/AntdWrappers";

import {
  useCreateCastesMutation,
  useFetchCastesQuery,
  useImportBulkCastesDataMutation,
  useLazyDownloadBulkCasteCreateTemplateQuery,
  useUploadBulkCastesDataMutation,
  useDownloadCastesReportMutation,
} from "@/features/Employees/EmployeesSettings/Masters/Castes/api";

import religionsApi, {
  useFetchReligionsForCastesQuery,
} from "@/features/Employees/EmployeesSettings/Masters/Religions/api";

import {
  ICasteResponse,
  ICastesPayload,
  IErrorResponse,
} from "@/features/Employees/EmployeesSettings/Masters/Castes/Castes";
import { IBulkUploadResponse } from "@/features/Employees/EmployeesSettings/Masters/Salutations/Salutations";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";

import { useAppDispatch } from "@/redux/reduxHooks";
import {
  downloadFile,
  generateFilenameWithDate,
} from "@/features/Employees/EmployeesSettings/Masters/Designation/utils";

const { RELIGIONS } = API_TAG_TYPES;

const CastesContainer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();

  // Pagination state
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);

  // Search state
  const [searchTerm, setSearchTerm] = useState<string>("");

  // Filter State
  const [filters, setFilters] = useState<Record<string, string[]>>({});

  // bulk statuses
  const [isBulkCreateModalOpen, setIsBulkCreateModalOpen] = useState(false);
  const toggleBulkCreateModal = () => setIsBulkCreateModalOpen(!isBulkCreateModalOpen);

  const [isBulkCreateStep1, setIsBulkCreateStep1] = useState(true);
  const handleBulkCreateSelectedStep = () => setIsBulkCreateStep1(!isBulkCreateStep1);

  const [bulkCastesResponse, setBulkCastesResponse] = useState<IBulkUploadResponse | null>(null);
  const [formData, setFormData] = useState<FormData | null>(null);

  const [triggerDownload] = useLazyDownloadBulkCasteCreateTemplateQuery();
  const [uploadFile] = useUploadBulkCastesDataMutation();
  const [importCastesMutation] = useImportBulkCastesDataMutation();
  const [downloadCastesMutation] = useDownloadCastesReportMutation();

  // table change
  const handleTableChange = (
    pagination: { current?: number; pageSize?: number },
    newFilters: Record<string, string[]>,
  ) => {
    if (pagination.current) {
      setCurrentPage(pagination.current);
    }
    if (pagination.pageSize) {
      setPageSize(pagination.pageSize);
    }
    setFilters(newFilters);
  };

  // apply search
  const applySearchAndFilters = (castesData: ICasteResponse[]) => {
    return castesData.filter((item: ICasteResponse) => {
      const matchesSearch = item.attributes.name.toLowerCase().includes(searchTerm);

      const matchesFilters = Object.keys(filters).every((key) => {
        if (!filters[key] || filters[key].length === 0) return true;
        const value = item.attributes[key as keyof ICasteResponse["attributes"]];
        return filters[key].includes(String(value));
      });
      return matchesSearch && matchesFilters;
    });
  };

  const [createCastes] = useCreateCastesMutation();
  const { data } = useFetchCastesQuery();
  const { data: religionsData } = useFetchReligionsForCastesQuery();

  const religionsValueLabelData = religionsData?.data.religion_list;

  const castesData = data?.data;

  const filteredData = castesData ? applySearchAndFilters(castesData) : [];

  // Paginate Filtered Data
  const paginatedData = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const totalFiltered = filteredData.length;

  const dispatch = useAppDispatch();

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

  const handleFormSubmit = async (values: ICastesPayload) => {
    const response = await createCastes(values);

    if (response?.data?.success) {
      toggleModalOpen();
      dispatch(religionsApi.util.invalidateTags([RELIGIONS]));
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
      const response = await downloadCastesMutation().unwrap(); // .unwrap() extracts the actual response
      const fileName = "Castes Report";
      downloadFile(response, fileName);
    } catch (error) {
      console.error("Error downloading the report:", error);
    }
  };

  const handleOnImportSubmit = async () => {
    if (formData) {
      const response = await importCastesMutation(formData);
      if (response?.data?.success) {
        setIsBulkCreateStep1(true);
        toggleBulkCreateModal();
        setBulkCastesResponse(null);
      }
    }
  };

  const handleOnDownload = async () => {
    const response = await triggerDownload().unwrap();
    // Create a Blob URL and download the file
    const url = window.URL.createObjectURL(new Blob([response]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", generateFilenameWithDate("Castes Template"));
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
        setBulkCastesResponse(response?.data);
      }
    }
  };

  const handleBulkCreateCancel = () => {
    toggleBulkCreateModal();
    setIsBulkCreateStep1(true);
    setBulkCastesResponse(null);
  };

  return (
    <CastesComponent
      form={form}
      toggleModalOpen={toggleModalOpen}
      isModalOpen={isModalOpen}
      handleOnCancel={handleOnCancel}
      handleFormSubmit={handleFormSubmit}
      religionsValueLabelData={religionsValueLabelData}
      castesData={paginatedData || []}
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
      bulkCastesResponse={bulkCastesResponse}
      toggleBulkCreateModal={toggleBulkCreateModal}
      handleOnImportSubmit={handleOnImportSubmit}
      isBulkCreateModalOpen={isBulkCreateModalOpen}
      isBulkCreateStep1={isBulkCreateStep1}
      handleOnDownloadReport={handleOnDownloadReport}
    />
  );
};

export default CastesContainer;
