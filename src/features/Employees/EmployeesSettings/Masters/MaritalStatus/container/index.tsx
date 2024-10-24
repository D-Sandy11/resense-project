import React, { useState } from "react";

import { AntdForm } from "@/core/AntdWrappers";
import {
  IErrorResponse,
  IMaritalStatusPayload,
  IMaritalStatusResponse,
} from "@/features/Employees/EmployeesSettings/Masters/MaritalStatus/MaritalStatus";
import MaritalStatusComponent from "@/features/Employees/EmployeesSettings/Masters/MaritalStatus/component";
import { useCreateMaritalStatusesMutation, useFetchMaritalStatusesQuery } from "../api";

const MaritalStatusContainer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();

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

  const applySearch = (maritalStatusData: IMaritalStatusResponse[]) => {
    return maritalStatusData.filter((item: IMaritalStatusResponse) => {
      const matchesSearch = item.attributes.name.toLowerCase().includes(searchTerm);
      return matchesSearch;
    });
  };

  const [createMaritalStatuses] = useCreateMaritalStatusesMutation();
  const { data } = useFetchMaritalStatusesQuery();
  const maritalStatusData = data?.data;

  const filteredData = maritalStatusData ? applySearch(maritalStatusData) : [];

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

  const handleFormSubmit = async (values: IMaritalStatusPayload) => {
    console.log("Submitted values:", values);
    const response = await createMaritalStatuses(values);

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

  // // Handle search input change
  // const handleOnSearch = (value: string) => {
  //   setSearchTerm(value.toLowerCase());
  // };

  return (
    <MaritalStatusComponent
      form={form}
      toggleModalOpen={toggleModalOpen}
      isModalOpen={isModalOpen}
      handleOnCancel={handleOnCancel}
      handleFormSubmit={handleFormSubmit}
      maritalStatusData={paginatedData || []}
      length={totalFiltered}
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
      pageSize={pageSize}
      setPageSize={setPageSize}
      handleTableChange={handleTableChange}
      handleOnSearch={handleOnSearch}
    />
  );
};

export default MaritalStatusContainer;
