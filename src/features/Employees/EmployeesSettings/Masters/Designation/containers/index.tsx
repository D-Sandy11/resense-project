import React, { useEffect, useState } from "react";
import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

import DesignationComponent from "@/features/Employees/EmployeesSettings/Masters/Designation/components/index";

import {
  useAddDesignationMutation,
  useListDesignationQuery,
  useUpdateDesignationOrderMutation,
  useLazyDownloadBulkDesignationCreateTemplateQuery,
  useUploadBulkDesignationDataMutation,
  useImportBulkDesignationDataMutation,
  useDownloadDesignationsReportMutation,
} from "@/features/Employees/EmployeesSettings/Masters/Designation/api";
import employeeApi from "@/features/Employees/EmployeesRecords/api";
import { useAppDispatch } from "@/redux/reduxHooks";

import {
  IDataType,
  IDesignationData,
  IDesignationPayload,
  IErrorResponse,
} from "@/features/Employees/EmployeesSettings/Masters/employee_masters";
import { IBulkUploadResponse } from "@/features/Employees/EmployeesSettings/Masters/Salutations/Salutations";
import { AntdForm, UploadChangeParam, UploadFile } from "@/core/AntdWrappers";

const DesignationContainer: React.FC = () => {
  const dispatch = useAppDispatch();
  const {
    data: {
      attributes: { org_uid },
    },
  } = useAppSelector((state: RootState) => state.login);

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

  const [bulkDesignationResponse, setBulkDesignationResponse] = useState<IBulkUploadResponse | null>(null);
  const [formData, setFormData] = useState<FormData | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();
  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const [data, setData] = useState<IDataType[]>();
  const [isReordering, setIsReordering] = useState(false);
  const toggleReordering = () => setIsReordering(!isReordering);

  const [addDesignationMutation] = useAddDesignationMutation();
  const [updateDesignationOrderMutation] = useUpdateDesignationOrderMutation();
  const [triggerDownload] = useLazyDownloadBulkDesignationCreateTemplateQuery();
  const [uploadFile] = useUploadBulkDesignationDataMutation();
  const [importDesignationMutation] = useImportBulkDesignationDataMutation();
  const [downloadDesignationsReport] = useDownloadDesignationsReportMutation();

  const [reload, setReload] = useState(false);

  const { data: fetchDesignation, isLoading, refetch: refetchData } = useListDesignationQuery();

  // table change function
  const handleTableChange = (pagination: { current?: number; pageSize?: number }) => {
    if (pagination.current) {
      setCurrentPage(pagination.current);
    }
    if (pagination.pageSize) {
      setPageSize(pagination.pageSize);
    }
  };

  const applySearch = (designationData: IDesignationData[]) => {
    return designationData.filter((item: IDesignationData) => {
      const matchesSearch = item.attributes.designation.toLowerCase().includes(searchTerm);
      return matchesSearch;
    });
  };

  const fetchDesignationsData = fetchDesignation?.data;

  const filteredData = fetchDesignationsData ? applySearch(fetchDesignationsData) : [];

  // Paginate Filtered Data
  const paginatedData = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const totalFiltered = filteredData.length;

  // Handle search input change
  const handleOnSearch = (value: string) => {
    setSearchTerm(value.toLowerCase());
    setCurrentPage(1);
  };

  const handleFormSubmit = async (values: IDesignationPayload) => {
    const response = await addDesignationMutation(values);

    const { data } = response;

    if (data?.success) {
      toggleModalOpen();
      form.resetFields();
      dispatch(employeeApi.util.invalidateTags(["employeeDropdownList"]));
    } else {
      const error = response.error as IErrorResponse;

      const fieldErrors = Object.entries(error.data).map(([field, errorMessages]) => ({
        name: field,
        errors: Array.isArray(errorMessages) ? errorMessages : [errorMessages as string],
      }));
      form.setFields(fieldErrors);
    }
  };

  const handleRowReorder = (reorderedData: IDataType[]) => {
    setData(reorderedData);
    setSearchTerm("");
  };

  const handleReorderButtonClick = () => {
    toggleReordering();
  };

  const handleDoneButtonClick = async () => {
    if (data) {
      const uids = data.map((item) => item.key);
      const response = await updateDesignationOrderMutation({
        designation: {
          uids: uids,
        },
      });

      const { data: responseData } = response;
      if (responseData?.success) {
        toggleReordering();
        setSearchTerm("");
      }
    }
  };

  const handleCancelButtonClick = () => {
    setIsReordering(false);
    setReload((prev) => !prev);
    setSearchTerm("");
  };

  const handleOnCancel = () => {
    toggleModalOpen();
    form.resetFields();
  };

  // Bulk operations
  const handleOnDownloadReport = async () => {
    try {
      const response = await downloadDesignationsReport().unwrap(); // .unwrap() extracts the actual response
      const blob = new Blob([response], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }); // Adjust the type based on your file type

      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;

      a.download = "Designations Report.xlsx"; // Specify the file name and extension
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
      const response = await importDesignationMutation(formData);
      if (response?.data?.success) {
        setIsBulkCreateStep1(true);
        toggleBulkCreateModal();
        setBulkDesignationResponse(null);
      }
    }
  };

  const handleOnDownload = async () => {
    const response = await triggerDownload().unwrap();
    // Create a Blob URL and download the file
    const url = window.URL.createObjectURL(new Blob([response]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "Designations.xlsx");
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
        setBulkDesignationResponse(response?.data);
      }
    }
  };

  const handleBulkCreateCancel = () => {
    toggleBulkCreateModal();
    setIsBulkCreateStep1(true);
    setBulkDesignationResponse(null);
  };

  useEffect(() => {
    refetchData();
  }, [org_uid]);

  useEffect(() => {
    const transformedData: IDataType[] = fetchDesignation?.data.map((item: IDesignationData) => ({
      key: item?.attributes?.uid,
      designation: item?.attributes?.designation,
    }));
    setData(transformedData);
  }, [fetchDesignation?.data, reload]);

  return (
    <DesignationComponent
      form={form}
      data={data || []}
      dataSource={fetchDesignation?.data || []}
      isModalOpen={isModalOpen}
      toggleModalOpen={toggleModalOpen}
      handleFormSubmit={handleFormSubmit}
      isReordering={isReordering}
      isLoading={isLoading}
      handleRowReorder={handleRowReorder}
      handleReorderButtonClick={handleReorderButtonClick}
      handleDoneButtonClick={handleDoneButtonClick}
      handleCancelButtonClick={handleCancelButtonClick}
      handleOnCancel={handleOnCancel}
      //
      fetchDesignationsData={paginatedData || []}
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
      bulkDesignationResponse={bulkDesignationResponse}
      toggleBulkCreateModal={toggleBulkCreateModal}
      handleOnImportSubmit={handleOnImportSubmit}
      isBulkCreateModalOpen={isBulkCreateModalOpen}
      isBulkCreateStep1={isBulkCreateStep1}
      handleOnDownloadReport={handleOnDownloadReport}
    />
  );
};

export default DesignationContainer;
