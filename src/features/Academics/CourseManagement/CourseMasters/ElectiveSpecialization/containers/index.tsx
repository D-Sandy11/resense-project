import React, { useEffect, useState, useRef } from "react";

import ElectiveSpecializationComponent from "@/features/Academics/CourseManagement/CourseMasters/ElectiveSpecialization/components/index";

import {
  useAddElectiveSpecializationMutation,
  useListElectiveSpecializationQuery,
  useLazyDownloadBulkElectiveSpecializationCreateTemplateQuery,
  useUploadBulkElectiveSpecializationDataMutation,
  useImportBulkElectiveSpecializationDataMutation,
  useDownloadElectiveSpecializationsReportMutation,
} from "@/features/Academics/CourseManagement/CourseMasters/ElectiveSpecialization/api";

import {
  IElectiveSpecializationData,
  IElectiveSpecializationPayload,
  ISubFaculty,
} from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";
import { IBulkUploadResponse } from "@/features/Employees/EmployeesRecords/employeeRecord";

import { AntdForm, UploadChangeParam, UploadFile } from "@/core/AntdWrappers";

const ElectiveSpecializationContainer: React.FC = () => {
  const [selectedSubFacultyLabel, setSelectedSubFacultyLabel] = useState<string>("");
  const [selectedSubFacultyValue, setSelectedSubFacultyValue] = useState<string>("");

  const { data: fetchElectiveSpecializationData } = useListElectiveSpecializationQuery(
    selectedSubFacultyValue ? { subfaculty_key: selectedSubFacultyValue } : {},
  );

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

  const [bulkElectiveSpecializationResponse, setBulkElectiveSpecializationResponse] =
    useState<IBulkUploadResponse | null>(null);
  const [formData, setFormData] = useState<FormData | null>(null);

  const [triggerDownload] = useLazyDownloadBulkElectiveSpecializationCreateTemplateQuery();
  const [uploadFile] = useUploadBulkElectiveSpecializationDataMutation();
  const [importElectiveSpecializationMutation] = useImportBulkElectiveSpecializationDataMutation();
  const [downloadElectiveSpecializationsReport] = useDownloadElectiveSpecializationsReportMutation();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();
  const [addElectiveSpecializationMutation] = useAddElectiveSpecializationMutation();

  const initialFetchHandled = useRef(false);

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

  const applySearch = (electiveSpecializationData: IElectiveSpecializationData[]) => {
    return electiveSpecializationData.filter((item: IElectiveSpecializationData) => {
      const matchesSearch = item.attributes.name.toLowerCase().includes(searchTerm);
      return matchesSearch;
    });
  };

  const electiveSpecializationAllData = fetchElectiveSpecializationData?.data;

  const filteredData = electiveSpecializationAllData ? applySearch(electiveSpecializationAllData) : [];

  // Paginate Filtered Data
  const paginatedData = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const totalFiltered = filteredData.length;

  // Handle search input change
  const handleOnSearch = (value: string) => {
    setSearchTerm(value.toLowerCase());
    setCurrentPage(1);
  };

  const handleFormSubmit = async (values: IElectiveSpecializationPayload) => {
    const response = await addElectiveSpecializationMutation(values);
    if (response.data?.success) {
      toggleModalOpen();
      form.resetFields();
      form.setFieldsValue({ elective_specializations: [""] });
    }
  };

  // Bulk operations
  const handleOnDownloadReport = async () => {
    try {
      const response = await downloadElectiveSpecializationsReport({
        sub_facultykey: selectedSubFacultyValue,
      }).unwrap(); // .unwrap() extracts the actual response
      const blob = new Blob([response], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }); // Adjust the type based on your file type

      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;

      a.download = "Elective Specializations Report.xlsx"; // Specify the file name and extension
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
      const response = await importElectiveSpecializationMutation({
        formData: formData,
        subfaculty_key: selectedSubFacultyValue,
      });
      if (response?.data?.success) {
        setIsBulkCreateStep1(true);
        toggleBulkCreateModal();
        setBulkElectiveSpecializationResponse(null);
      }
    }
  };

  const handleOnDownload = async () => {
    const response = await triggerDownload().unwrap();
    // Create a Blob URL and download the file
    const url = window.URL.createObjectURL(new Blob([response]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "ElectiveSpecializations.xlsx");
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
      const response: { data?: IBulkUploadResponse | void; error?: unknown } = await uploadFile({
        formData: formDataObj,
        subfaculty_key: selectedSubFacultyValue,
      });
      if (response?.data?.success) {
        setBulkElectiveSpecializationResponse(response?.data);
      }
    }
  };

  const handleBulkCreateCancel = () => {
    toggleBulkCreateModal();
    setIsBulkCreateStep1(true);
    setBulkElectiveSpecializationResponse(null);
  };

  const handleOnCancel = () => {
    toggleModalOpen();
    form.resetFields();
    form.setFieldsValue({ elective_specializations: [""] });
  };

  const handleSubfacultyChange = (value: string, option: ISubFaculty) => {
    setSelectedSubFacultyLabel(option.label);
    setSelectedSubFacultyValue(value);
  };

  useEffect(() => {
    if (
      fetchElectiveSpecializationData?.sub_faculties &&
      !initialFetchHandled.current &&
      fetchElectiveSpecializationData?.sub_faculties?.length > 0
    ) {
      const firstSubFaculty = fetchElectiveSpecializationData.sub_faculties[0];
      setSelectedSubFacultyLabel(firstSubFaculty.label);
      setSelectedSubFacultyValue(firstSubFaculty.value);
      initialFetchHandled.current = true;
    }
  }, [fetchElectiveSpecializationData]);

  return (
    <ElectiveSpecializationComponent
      form={form}
      isModalOpen={isModalOpen}
      sub_faculties={fetchElectiveSpecializationData?.sub_faculties || []}
      dataSource={fetchElectiveSpecializationData?.data || []}
      toggleModalOpen={toggleModalOpen}
      handleFormSubmit={handleFormSubmit}
      handleOnCancel={handleOnCancel}
      handleSubfacultyChange={handleSubfacultyChange}
      selectedSubFacultyLabel={selectedSubFacultyLabel}
      selectedSubFacultyValue={selectedSubFacultyValue}
      handleOnDownload={handleOnDownload}
      fetchElectiveSpecializationsData={paginatedData || []}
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
      bulkElectiveSpecializationResponse={bulkElectiveSpecializationResponse}
      toggleBulkCreateModal={toggleBulkCreateModal}
      handleOnImportSubmit={handleOnImportSubmit}
      isBulkCreateModalOpen={isBulkCreateModalOpen}
      isBulkCreateStep1={isBulkCreateStep1}
      handleOnDownloadReport={handleOnDownloadReport}
    />
  );
};

export default ElectiveSpecializationContainer;
