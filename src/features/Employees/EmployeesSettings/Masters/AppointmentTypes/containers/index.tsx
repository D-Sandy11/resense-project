import React, { useEffect, useState } from "react";
import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import { useAppDispatch } from "@/redux/reduxHooks";

import AppointmentTypesComponent from "@/features/Employees/EmployeesSettings/Masters/AppointmentTypes/components";
import {
  useAddAppointmentTypeMutation,
  useDownloadAppointmentTypesReportMutation,
  useImportBulkAppointmentTypeDataMutation,
  useLazyDownloadBulkAppointmentTypeCreateTemplateQuery,
  useListAppointmentTypeQuery,
  useUploadBulkAppointmentTypeDataMutation,
} from "@/features/Employees/EmployeesSettings/Masters/AppointmentTypes/api";
import employeeApi from "@/features/Employees/EmployeesRecords/api";

import {
  IAppointmentData,
  IAppointmentType,
  IBulkUploadResponse,
  IErrorResponse,
} from "@/features/Employees/EmployeesSettings/Masters/employee_masters";

import { AntdForm, UploadChangeParam, UploadFile } from "@/core/AntdWrappers";

const AppointmentTypesContainer: React.FC = () => {
  const dispatch = useAppDispatch();
  const {
    data: {
      attributes: { org_uid },
    },
  } = useAppSelector((state: RootState) => state.login);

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

  const [bulkAppointmentTypeResponse, setBulkAppointmentTypeResponse] = useState<IBulkUploadResponse | null>(null);
  const [formData, setFormData] = useState<FormData | null>(null);

  const [addAppointmentTypeMutation] = useAddAppointmentTypeMutation();
  const [triggerDownload] = useLazyDownloadBulkAppointmentTypeCreateTemplateQuery();
  const [uploadFile] = useUploadBulkAppointmentTypeDataMutation();
  const [importAppointmentTypeMutation] = useImportBulkAppointmentTypeDataMutation();
  const [downloadAppointmentTypesReport] = useDownloadAppointmentTypesReportMutation();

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

  const applySearch = (salutationData: IAppointmentData[]) => {
    return salutationData.filter((item: IAppointmentData) => {
      const matchesSearch = item.attributes.appt_type.toLowerCase().includes(searchTerm);
      return matchesSearch;
    });
  };

  const { data: fetchAppointmentData, isLoading, refetch: refetchData } = useListAppointmentTypeQuery();

  const fetchAppointmentsData = fetchAppointmentData?.data;

  const filteredData = fetchAppointmentsData ? applySearch(fetchAppointmentsData) : [];

  // Paginate Filtered Data
  const paginatedData = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const totalFiltered = filteredData.length;

  // Handle search input change
  const handleOnSearch = (value: string) => {
    setSearchTerm(value.toLowerCase());
    setCurrentPage(1);
  };

  useEffect(() => {
    refetchData();
  }, [org_uid]);

  const handleFormSubmit = async (values: { appointment_types: IAppointmentType[] }) => {
    const response = await addAppointmentTypeMutation({ appointment_type: values });
    const { data } = response;

    if (data?.success) {
      toggleModalOpen();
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

  const handleOnCancel = () => {
    toggleModalOpen();
    form.resetFields();
  };

  // Bulk operations
  const handleOnDownloadReport = async () => {
    try {
      const response = await downloadAppointmentTypesReport().unwrap();
      const blob = new Blob([response], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }); // Adjust the type based on your file type

      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;

      a.download = "Appointment Types Report.xlsx";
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
      const response = await importAppointmentTypeMutation(formData);
      if (response?.data?.success) {
        setIsBulkCreateStep1(true);
        toggleBulkCreateModal();
        setBulkAppointmentTypeResponse(null);
      }
    }
  };

  const handleOnDownload = async () => {
    const response = await triggerDownload().unwrap();
    // Create a Blob URL and download the file
    const url = window.URL.createObjectURL(new Blob([response]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "Appointment Types.xlsx");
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
        setBulkAppointmentTypeResponse(response?.data);
      }
    }
  };

  const handleBulkCreateCancel = () => {
    toggleBulkCreateModal();
    setIsBulkCreateStep1(true);
    setBulkAppointmentTypeResponse(null);
  };

  return (
    <AppointmentTypesComponent
      form={form}
      isModalOpen={isModalOpen}
      dataSource={fetchAppointmentData?.data || []}
      toggleModalOpen={toggleModalOpen}
      handleFormSubmit={handleFormSubmit}
      handleOnCancel={handleOnCancel}
      isLoading={isLoading}
      fetchAppointmentData={paginatedData || []}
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
      bulkAppointmentTypeResponse={bulkAppointmentTypeResponse}
      toggleBulkCreateModal={toggleBulkCreateModal}
      handleOnImportSubmit={handleOnImportSubmit}
      isBulkCreateModalOpen={isBulkCreateModalOpen}
      isBulkCreateStep1={isBulkCreateStep1}
      handleOnDownloadReport={handleOnDownloadReport}
    />
  );
};

export default AppointmentTypesContainer;
