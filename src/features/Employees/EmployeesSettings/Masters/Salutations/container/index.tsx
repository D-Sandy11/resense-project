import React, { useState } from "react";
import SalutationsComponent from "@/features/Employees/EmployeesSettings/Masters/Salutations/component/index";
import { AntdForm } from "@/core/AntdWrappers";
import {
  IErrorResponse,
  ISalutationResponse,
  ISalutationsPayload,
} from "@/features/Employees/EmployeesSettings/Masters/Salutations/Salutations";
import { useCreateSalutationsMutation, useFetchSalutationsQuery } from "../api";

const SalutationsContainer: React.FC = () => {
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

  const applySearch = (salutationData: ISalutationResponse[]) => {
    return salutationData.filter((item: ISalutationResponse) => {
      const matchesSearch = item.attributes.name.toLowerCase().includes(searchTerm);
      return matchesSearch;
    });
  };

  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const [createSalutations] = useCreateSalutationsMutation();
  const { data } = useFetchSalutationsQuery();

  const fetchSalutationsData = data?.data;

  const filteredData = fetchSalutationsData ? applySearch(fetchSalutationsData) : [];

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
    const salutations = form.getFieldValue("salutations") || [];
    form.setFieldsValue({
      salutations: [...salutations, ""],
    });
  };

  const removeField = (fieldKey: number) => {
    const salutations: string[] = form.getFieldValue("salutations");
    const filteredSalutations = salutations.filter((_, index) => index !== fieldKey);
    form.setFieldsValue({ salutations: filteredSalutations });
  };

  const handleFormSubmit = async (values: ISalutationsPayload) => {
    const response = await createSalutations(values);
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
    <SalutationsComponent
      form={form}
      toggleModalOpen={toggleModalOpen}
      isModalOpen={isModalOpen}
      handleOnCancel={handleOnCancel}
      removeField={removeField}
      addNewField={addNewField}
      handleFormSubmit={handleFormSubmit}
      fetchSalutationsData={paginatedData || []}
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

export default SalutationsContainer;
