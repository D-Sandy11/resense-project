import React, { useEffect, useState, useRef } from "react";

import CourseCategoriesComponent from "@/features/Academics/CourseManagement/CourseMasters/CourseCategory/components/index";

import {
  useListCourseCategoriesQuery,
  useAddCourseCategoryMutation,
  useLazyDownloadBulkCourseCategoryCreateTemplateQuery,
  useUploadBulkCourseCategoryDataMutation,
  useImportBulkCourseCategoryDataMutation,
  useDownloadCourseCategoriesReportMutation,
} from "@/features/Academics/CourseManagement/CourseMasters/CourseCategory/api";
import { AntdForm, UploadChangeParam, UploadFile } from "@/core/AntdWrappers";

import {
  ICourseCategoriesPayload,
  ICourseCategoryData,
  ISubFaculty,
} from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";
import { IBulkUploadResponse } from "@/features/Employees/EmployeesRecords/employeeRecord";

const CourseCategoriesContainer: React.FC = () => {
  const [selectedSubFacultyLabel, setSelectedSubFacultyLabel] = useState<string>("");
  const [selectedSubFacultyValue, setSelectedSubFacultyValue] = useState<string>("");

  const { data: fetchCourseCategoryData } = useListCourseCategoriesQuery(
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

  const [bulkCourseCategoryResponse, setBulkCourseCategoryResponse] = useState<IBulkUploadResponse | null>(null);
  const [formData, setFormData] = useState<FormData | null>(null);

  const [triggerDownload] = useLazyDownloadBulkCourseCategoryCreateTemplateQuery();
  const [uploadFile] = useUploadBulkCourseCategoryDataMutation();
  const [importCourseCategoryMutation] = useImportBulkCourseCategoryDataMutation();
  const [downloadCourseCategoriesReport] = useDownloadCourseCategoriesReportMutation();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();
  const [addCourseCategoryMutation] = useAddCourseCategoryMutation();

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

  const applySearch = (courseCategoriesData: ICourseCategoryData[]) => {
    return courseCategoriesData.filter((item: ICourseCategoryData) => {
      const matchesSearch = item.attributes.name.toLowerCase().includes(searchTerm);
      return matchesSearch;
    });
  };

  const courseCategoriesAllData = fetchCourseCategoryData?.data;

  const filteredData = courseCategoriesAllData ? applySearch(courseCategoriesAllData) : [];

  // Paginate Filtered Data
  const paginatedData = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const totalFiltered = filteredData.length;

  // Handle search input change
  const handleOnSearch = (value: string) => {
    setSearchTerm(value.toLowerCase());
    setCurrentPage(1);
  };

  const handleFormSubmit = async (values: ICourseCategoriesPayload) => {
    const response = await addCourseCategoryMutation(values);
    if (response.data?.success) {
      toggleModalOpen();
      form.resetFields();
    }
  };

  const handleOnCancel = () => {
    toggleModalOpen();
    form.resetFields();
  };

  const handleSubfacultyChange = (value: string, option: ISubFaculty) => {
    form.setFieldValue("subfaculty_key", value);
    setSelectedSubFacultyLabel(option.label);
    setSelectedSubFacultyValue(option.value);
  };

  // Bulk operations
  const handleOnDownloadReport = async () => {
    try {
      const response = await downloadCourseCategoriesReport({
        sub_facultykey: selectedSubFacultyValue,
      }).unwrap(); // .unwrap() extracts the actual response
      const blob = new Blob([response], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }); // Adjust the type based on your file type

      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;

      a.download = "Course Categories Report.xlsx"; // Specify the file name and extension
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
      const response = await importCourseCategoryMutation({
        formData: formData,
        subfaculty_key: selectedSubFacultyValue,
      });
      if (response?.data?.success) {
        setIsBulkCreateStep1(true);
        toggleBulkCreateModal();
        setBulkCourseCategoryResponse(null);
      }
    }
  };

  const handleOnDownload = async () => {
    const response = await triggerDownload().unwrap();
    // Create a Blob URL and download the file
    const url = window.URL.createObjectURL(new Blob([response]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "CourseCategories.xlsx");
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
        setBulkCourseCategoryResponse(response?.data);
      }
    }
  };

  const handleBulkCreateCancel = () => {
    toggleBulkCreateModal();
    setIsBulkCreateStep1(true);
    setBulkCourseCategoryResponse(null);
  };

  useEffect(() => {
    if (
      fetchCourseCategoryData?.sub_faculties &&
      !initialFetchHandled.current &&
      fetchCourseCategoryData?.sub_faculties?.length > 0
    ) {
      const firstSubFaculty = fetchCourseCategoryData.sub_faculties[0];
      setSelectedSubFacultyLabel(firstSubFaculty.label);
      setSelectedSubFacultyValue(firstSubFaculty.value);
      initialFetchHandled.current = true;
    }
  }, [fetchCourseCategoryData]);

  return (
    <CourseCategoriesComponent
      form={form}
      isModalOpen={isModalOpen}
      sub_faculties={fetchCourseCategoryData?.sub_faculties || []}
      dataSource={fetchCourseCategoryData?.data || []}
      toggleModalOpen={toggleModalOpen}
      handleFormSubmit={handleFormSubmit}
      handleOnCancel={handleOnCancel}
      handleSubfacultyChange={handleSubfacultyChange}
      selectedSubFacultyLabel={selectedSubFacultyLabel}
      selectedSubFacultyValue={selectedSubFacultyValue}
      handleOnDownload={handleOnDownload}
      fetchCourseCategoriesData={paginatedData || []}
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
      bulkCourseCategoryResponse={bulkCourseCategoryResponse}
      toggleBulkCreateModal={toggleBulkCreateModal}
      handleOnImportSubmit={handleOnImportSubmit}
      isBulkCreateModalOpen={isBulkCreateModalOpen}
      isBulkCreateStep1={isBulkCreateStep1}
      handleOnDownloadReport={handleOnDownloadReport}
    />
  );
};

export default CourseCategoriesContainer;
