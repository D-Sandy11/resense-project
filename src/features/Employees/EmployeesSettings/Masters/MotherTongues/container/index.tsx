import React, { useState } from "react";
import MotherTonguesComponent from "@/features/Employees/EmployeesSettings/Masters/MotherTongues/component/index";
import { AntdForm } from "@/core/AntdWrappers";
import {
  IErrorResponse,
  IMotherTongueResponse,
  IMotherTonguesPayload,
} from "@/features/Employees/EmployeesSettings/Masters/MotherTongues/MotherTongues";
import { useCreateMotherTonguesMutation, useFetchMotherTonguesQuery } from "../api";

const MotherTonguesContainer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();

  // Pagination state
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);

  // Search state
  const [searchTerm, setSearchTerm] = useState<string>("");

  // table change
  const handleTableChange = (pagination: { current?: number; pageSize?: number }) => {
    if (pagination.current) {
      setCurrentPage(pagination.current);
    }
    if (pagination.pageSize) {
      setPageSize(pagination.pageSize);
    }
  };

  // apply search
  const applySearch = (salutationData: IMotherTongueResponse[]) => {
    return salutationData.filter((item: IMotherTongueResponse) => {
      const matchesSearch = item.attributes.name.toLowerCase().includes(searchTerm);
      return matchesSearch;
    });
  };

  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);
  const [createMotherTongues] = useCreateMotherTonguesMutation();
  const { data } = useFetchMotherTonguesQuery();
  const motherTongues = data?.data || [];

  const filteredData = motherTongues ? applySearch(motherTongues) : [];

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

  const addNewField = () => {
    const motherTongues = form.getFieldValue("mother_tongues") || [];
    form.setFieldsValue({
      mother_tongues: [...motherTongues, ""],
    });
  };

  const removeField = (fieldKey: number) => {
    const motherTongues: string[] = form.getFieldValue("mother_tongues");
    const filteredMotherTongues = motherTongues.filter((_, index) => index !== fieldKey);
    form.setFieldsValue({ mother_tongues: filteredMotherTongues });
  };

  const handleFormSubmit = async (values: IMotherTonguesPayload) => {
    const response = await createMotherTongues(values);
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

  return (
    <MotherTonguesComponent
      form={form}
      toggleModalOpen={toggleModalOpen}
      isModalOpen={isModalOpen}
      handleOnCancel={handleOnCancel}
      removeField={removeField}
      addNewField={addNewField}
      handleFormSubmit={handleFormSubmit}
      motherTonguesData={paginatedData || []}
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

export default MotherTonguesContainer;
