import React, { useState } from "react";

import { AntdForm } from "@/core/AntdWrappers";

import EmployeeNumberSeriesComponent from "@/features/Employees/EmployeesSettings/Masters/EmployeeNumberSeries/component";

import {
  useCreateEmployeeNumberSeriesMutation,
  useFetchEmployeeNumberSeriesQuery,
} from "@/features/Employees/EmployeesSettings/Masters/EmployeeNumberSeries/api";

import {
  ICreateEmployeeNumberSeriesRequest,
  IEmployeeNumberSeriesResponse,
  IErrorResponse,
} from "@/features/Employees/EmployeesSettings/Masters/EmployeeNumberSeries/EmployeeNumberSeries";

import { ACTIVE, INACTIVE } from "@/features/Employees/EmployeesSettings/Masters/EmployeeNumberSeries/constants";

const EmployeeNumberSeriesContainer: React.FC = () => {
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

  const applySearch = (employeeNumberSeriesData: IEmployeeNumberSeriesResponse[]) => {
    return employeeNumberSeriesData.filter((item: IEmployeeNumberSeriesResponse) => {
      const matchesSearch = item.attributes.name.toLowerCase().includes(searchTerm);
      return matchesSearch;
    });
  };

  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const [createEmployeeNumberSeries] = useCreateEmployeeNumberSeriesMutation();
  const { data } = useFetchEmployeeNumberSeriesQuery();

  const employeeNumberSeriesData = data?.data;

  const filteredData = employeeNumberSeriesData ? applySearch(employeeNumberSeriesData) : [];

  // Paginate Filtered Data
  const paginatedData = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const totalFiltered = filteredData.length;

  // Handle search input change
  const handleOnSearch = (value: string) => {
    setSearchTerm(value.toLowerCase());
    setCurrentPage(1);
  };

  const handleOnCancel = () => {
    toggleModalOpen();
    form.resetFields();
  };

  const handleFormSubmit = async (values: ICreateEmployeeNumberSeriesRequest) => {
    const transformedValues = {
      ...values,
      status: values.status ? ACTIVE : INACTIVE,
      prefix: values.prefix || "",
      description: values.description || "",
    };

    const response = await createEmployeeNumberSeries(transformedValues);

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

    // Handle form submission logic here
  };

  return (
    <EmployeeNumberSeriesComponent
      form={form}
      toggleModalOpen={toggleModalOpen}
      isModalOpen={isModalOpen}
      handleOnCancel={handleOnCancel}
      handleFormSubmit={handleFormSubmit}
      employeeNumberSeriesData={paginatedData || []}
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

export default EmployeeNumberSeriesContainer;
