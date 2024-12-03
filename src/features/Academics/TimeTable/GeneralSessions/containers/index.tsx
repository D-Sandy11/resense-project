import { useState } from "react";
import dayjs from "dayjs";

import GeneralSessionsComponent from "../components";

import { AntdForm, AntdMenu, UploadChangeParam, UploadFile } from "@/core/AntdWrappers";
import { IErrorResponse } from "@/features/Settings/settings";
import {
  useCreateGeneralSessionMutation,
  useDownloadReportMutation,
  useGetSessionsQuery,
  useImportBulkGeneralSessionDataMutation,
  useLazyDownloadBulkCreateTemplateQuery,
  useUploadBulkEmployeeDataMutation,
} from "../api";

import {
  IAttributes,
  IBulkUploadResponse,
  IFormValues,
  IGeneralSessionCreateRequest,
  IResponseData,
} from "../GeneralSession";
import translator from "@/i18n/translator";

const GeneralSessionsContainer = () => {
  const { data, isLoading } = useGetSessionsQuery();
  const [createGeneralSession] = useCreateGeneralSessionMutation();
  const [downloadReport] = useDownloadReportMutation();
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);
  const [isModalOpen, setIsModalOpen] = useState(false);
  // Search state
  const [searchTerm, setSearchTerm] = useState<string>("");

  // Filter State
  const [filters, setFilters] = useState<Record<string, string[]>>({});
  const [form] = AntdForm.useForm();

  const toggleModal = () => setIsModalOpen(!isModalOpen);

  // bulk statuses
  const [isBulkCreateModalOpen, setIsBulkCreateModalOpen] = useState(false);
  const toggleBulkCreateModal = () => setIsBulkCreateModalOpen(!isBulkCreateModalOpen);

  const [isBulkCreateStep1, setIsBulkCreateStep1] = useState(true);
  const handleBulkCreateSelectedStep = () => setIsBulkCreateStep1(!isBulkCreateStep1);

  const [bulkEmployeeResponse, setBulkEmployeeResponse] = useState<IBulkUploadResponse | null>(null);
  const [formData, setFormData] = useState<FormData | null>(null);

  const [triggerDownload] = useLazyDownloadBulkCreateTemplateQuery();
  const [uploadFileMutation] = useUploadBulkEmployeeDataMutation();
  const [importBulkEmployeesMutation] = useImportBulkGeneralSessionDataMutation();
  const handleTableChange = (
    pagination: { current: number; pageSize: number },
    newFilters: Record<string, string[]>,
  ) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
    setFilters(newFilters);
  };

  const applyFilters = (data: IResponseData[]) => {
    return data.filter((item: IResponseData) => {
      const matchesSearch = item.attributes.name.toLowerCase().includes(searchTerm);
      const matchesFilters = Object.keys(filters).every((key) => {
        if (!filters[key] || filters[key].length === 0) return true;
        const value = item.attributes[key as keyof IAttributes];
        return filters[key].includes(String(value));
      });
      return matchesSearch && matchesFilters;
    });
  };

  const filteredData = data ? applyFilters(data.data as IResponseData[]) : [];

  // Paginate Filtered Data
  const paginatedData = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  // Handle search input change
  const handleOnSearch = (value: string) => {
    setCurrentPage(1); //avoiding a bug
    setSearchTerm(value.toLowerCase());
  };

  const handleOnCancel = () => {
    toggleModal();
    form.resetFields();
  };

  const transformFormDataForApi = (formValues: IFormValues) => {
    return {
      general_sessions: formValues,
    };
  };

  const handleOnCreateSubmit = async (values: { name: string }) => {
    const payload = transformFormDataForApi(values);
    const response = await createGeneralSession(payload as IGeneralSessionCreateRequest);
    if (response?.data?.success) {
      toggleModal();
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

  // need to change the approach
  const handleOnDownloadReport = async () => {
    try {
      // Call the mutation to download the report
      const response = await downloadReport().unwrap(); // .unwrap() extracts the actual response
      // If the response is a blob, process it for download
      const blob = new Blob([response], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }); // Adjust the type based on your file type

      // Create a URL for the blob object
      const url = window.URL.createObjectURL(blob);
      const today = dayjs().format("DD-MM-YYYY");

      // Create a temporary <a> element to trigger the download
      const a = document.createElement("a");
      a.href = url;

      // You can dynamically set the file name, or it can come from the backend as well
      a.download = `General Session Report - ${today}.xlsx`; // Specify the file name and extension

      // Append the <a> element to the body (necessary for some browsers)
      document.body.appendChild(a);

      // Trigger the download by programmatically clicking the <a> element
      a.click();

      // Clean up by removing the <a> element and revoking the blob URL
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading the report:", error);
    }
  };
  // Bulk operations
  // handle on import bulk employees
  const handleOnImportSubmit = async () => {
    if (formData) {
      const response = await importBulkEmployeesMutation(formData);
      if (response?.data?.success) {
        setIsBulkCreateStep1(true);
        toggleBulkCreateModal();
        setBulkEmployeeResponse(null);
      }
    }
  };

  const handleBulkCreateCancel = () => {
    toggleBulkCreateModal();
    setIsBulkCreateStep1(true);
    setBulkEmployeeResponse(null);
  };

  const handleOnDownload = async () => {
    const response = await triggerDownload().unwrap();
    // Create a Blob URL and download the file
    const url = window.URL.createObjectURL(new Blob([response]));
    const link = document.createElement("a");
    link.href = url;
    const today = dayjs().format("DD-MM-YYYY");
    link.setAttribute("download", `General Session Template - ${today} .xlsx`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const handleUpload = async (info: UploadChangeParam<UploadFile<File>>) => {
    const file = info.fileList[0]?.originFileObj;
    if (file) {
      setIsBulkCreateStep1(false);
      const formDataObj = new FormData();
      formDataObj?.append("file", file);
      setFormData(formDataObj);
      const response: { data?: IBulkUploadResponse | void; error?: unknown } = await uploadFileMutation(formDataObj);
      if (response?.data?.success) {
        setBulkEmployeeResponse(response?.data);
      }
    }
  };

  const menuData = (
    <AntdMenu>
      <AntdMenu.Item key="1" onClick={toggleBulkCreateModal}>
        {translator("timetable.button.bulkImport")}
      </AntdMenu.Item>
      {/* TODO: Add Bulk Update Employees */}
    </AntdMenu>
  );

  return (
    <GeneralSessionsComponent
      form={form}
      data={paginatedData}
      handleOnSearch={handleOnSearch}
      toggleModal={toggleModal}
      isModalOpen={isModalOpen}
      handleOnDownloadReport={handleOnDownloadReport}
      setCurrentPage={setCurrentPage}
      setPageSize={setPageSize}
      handleTableChange={handleTableChange}
      handleFormSubmit={handleOnCreateSubmit}
      handleOnCancel={handleOnCancel}
      isLoading={isLoading}
      totalRecords={filteredData?.length}
      pageSize={pageSize}
      isBulkCreateModalOpen={isBulkCreateModalOpen}
      handleOnImportSubmit={handleOnImportSubmit}
      toggleBulkCreateModal={toggleBulkCreateModal}
      bulkEmployeeResponse={bulkEmployeeResponse}
      handleBulkCreateCancel={handleBulkCreateCancel}
      isBulkCreateStep1={isBulkCreateStep1}
      handleOnDownload={handleOnDownload}
      handleFileUpload={handleUpload}
      handleBulkCreateSelectedStep={handleBulkCreateSelectedStep}
      menuData={menuData}
    />
  );
};

export default GeneralSessionsContainer;
